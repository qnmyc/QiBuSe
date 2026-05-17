import { ExperimentState } from "../../app/ExperimentState.js";
import { CircuitElement } from "../circuit/CircuitElement.js";
import { CircuitSolver } from "../circuit/CircuitSolver.js";
import { DataRecorder } from "../data/DataRecorder.js";
import { Vec3 } from "../math/Vec3.js";
import { ChargedParticle } from "../objects/ChargedParticle.js";
import { Field } from "../objects/Field.js";
import { MetalBar } from "../objects/MetalBar.js";
import { MovingBody } from "../objects/MovingBody.js";
import { RailSystem } from "../objects/RailSystem.js";
import { UniformElectricField } from "../objects/UniformElectricField.js";
import { UniformMagneticField } from "../objects/UniformMagneticField.js";
import { ConstraintSystem } from "../systems/ConstraintSystem.js";
import { ElectromagneticSystem } from "../systems/ElectromagneticSystem.js";
import { ErrorSystem } from "../systems/ErrorSystem.js";
import { MotionSystem } from "../systems/MotionSystem.js";
import { PhysicsStepContext } from "../systems/PhysicsStepContext.js";
import { PhysicsSystem } from "../systems/PhysicsSystem.js";
import { RecordingSystem } from "../systems/RecordingSystem.js";
import { PhysicsRenderSnapshot } from "./PhysicsRenderSnapshot.js";
import { TimeStepper } from "./TimeStepper.js";

export class PhysicsWorld {
  readonly particles: ChargedParticle[] = [];
  readonly metalBars: MetalBar[] = [];
  readonly railSystems: RailSystem[] = [];
  readonly fields: Field[] = [];
  readonly circuitElements: CircuitElement[] = [];
  readonly timeStepper = new TimeStepper(1 / 120);
  readonly dataRecorder = new DataRecorder();
  readonly circuitSolver = new CircuitSolver();

  private readonly systems: PhysicsSystem[] = [
    new ElectromagneticSystem(),
    new MotionSystem(),
    new ConstraintSystem(),
    new ErrorSystem(),
    new RecordingSystem(),
  ];

  experimentState = ExperimentState.Normal;

  receive(message: { type: string; data?: unknown; payload?: unknown }): void {
    const payload = message.payload ?? message.data;
    switch (message.type) {
      case "SET_B":
        this.setUniformMagneticField(this.readVector(payload));
        break;
      case "SET_E":
        this.setUniformElectricField(this.readVector(payload));
        break;
      case "ADD_PARTICLE":
        if (payload instanceof ChargedParticle) {
          this.addParticle(payload);
        }
        break;
      case "RESET_PHYSICS":
        this.reset();
        break;
      default:
        break;
    }
  }

  update(frameTime: number): void {
    const steps = this.timeStepper.update(frameTime);
    this.stepSimulation(steps);
  }

  stepSimulation(steps: number): void {
    for (let index = 0; index < steps; index += 1) {
      this.stepOnce();
    }
  }

  addParticle(particle: ChargedParticle): void {
    this.particles.push(particle);
  }

  addMetalBar(bar: MetalBar): void {
    this.metalBars.push(bar);
    this.circuitElements.push(bar.myCircuitElement);
  }

  addRailSystem(railSystem: RailSystem): void {
    this.railSystems.push(railSystem);
  }

  addField(field: Field): void {
    this.fields.push(field);
  }

  addCircuitElement(element: CircuitElement): void {
    this.circuitElements.push(element);
  }

  getBodies(): MovingBody[] {
    return [...this.particles, ...this.metalBars];
  }

  createRenderSnapshot(): PhysicsRenderSnapshot {
    const bodies = this.getBodies().map((body) => ({
      name: body.name,
      position: body.position.toArray(),
      velocity: body.velocity.toArray(),
    }));

    const circuitCurrents = this.circuitElements.map((element) => ({
      name: element.name,
      current: this.circuitSolver.getCurrentThrough(element),
    }));

    return {
      bodies,
      circuitCurrents,
      time: this.timeStepper.simTime,
    };
  }

  reset(): void {
    this.particles.length = 0;
    this.metalBars.length = 0;
    this.railSystems.length = 0;
    this.fields.length = 0;
    this.circuitElements.length = 0;
    this.dataRecorder.clear();
    this.timeStepper.reset();
    this.experimentState = ExperimentState.Normal;
  }

  private stepOnce(): void {
    const shared = new Map<string, unknown>();
    const context: PhysicsStepContext = {
      bodies: this.getBodies(),
      metalBars: this.metalBars,
      fields: this.fields,
      circuitElements: this.circuitElements,
      circuitSolver: this.circuitSolver,
      dataRecorder: this.dataRecorder,
      dt: this.timeStepper.dt,
      time: this.timeStepper.simTime,
      shared,
    };

    for (const system of this.systems) {
      system.update(context);
    }

    this.experimentState =
      (shared.get("experimentState") as ExperimentState | undefined) ?? ExperimentState.Normal;
  }

  private setUniformMagneticField(vector: Vec3): void {
    const field = this.fields.find(
      (candidate): candidate is UniformMagneticField => candidate instanceof UniformMagneticField,
    );

    if (field) {
      field.magneticFluxDensity = vector;
      return;
    }

    this.fields.push(new UniformMagneticField(vector));
  }

  private setUniformElectricField(vector: Vec3): void {
    const field = this.fields.find(
      (candidate): candidate is UniformElectricField => candidate instanceof UniformElectricField,
    );

    if (field) {
      field.electricFieldStrength = vector;
      return;
    }

    this.fields.push(new UniformElectricField(vector));
  }

  private readVector(data: unknown): Vec3 {
    if (data instanceof Vec3) {
      return data.clone();
    }

    if (
      typeof data === "object" &&
      data !== null &&
      "x" in data &&
      "y" in data &&
      "z" in data
    ) {
      const vectorLike = data as { x: number; y: number; z: number };
      return new Vec3(vectorLike.x, vectorLike.y, vectorLike.z);
    }

    return Vec3.zero();
  }
}
