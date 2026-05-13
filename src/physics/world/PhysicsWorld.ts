import { ExperimentState } from "../../global/ExperimentState.js";
import { Message } from "../../global/Message.js";
import { MessageReceiver } from "../../global/MessageReceiver.js";
import { MessageTypes } from "../../global/MessageTypes.js";
import { DerivedQuantityCalculator } from "../analysis/DerivedQuantityCalculator.js";
import { CircuitElement } from "../circuit/CircuitElement.js";
import { CircuitSolver } from "../circuit/CircuitSolver.js";
import { DataRecorder } from "../data/DataRecorder.js";
import { ErrorDetector } from "../errors/ErrorDetector.js";
import { Integrator } from "../integration/Integrator.js";
import { Vec3 } from "../math/Vec3.js";
import { ChargedParticle } from "../objects/ChargedParticle.js";
import { Field } from "../objects/Field.js";
import { MetalBar } from "../objects/MetalBar.js";
import { MovingBody } from "../objects/MovingBody.js";
import { RailSystem } from "../objects/RailSystem.js";
import { UniformElectricField } from "../objects/UniformElectricField.js";
import { UniformMagneticField } from "../objects/UniformMagneticField.js";
import { PhysicsRenderSnapshot } from "./PhysicsRenderSnapshot.js";
import { TimeStepper } from "./TimeStepper.js";

export class PhysicsWorld implements MessageReceiver {
  readonly particles: ChargedParticle[] = [];
  readonly metalBars: MetalBar[] = [];
  readonly railSystems: RailSystem[] = [];
  readonly fields: Field[] = [];
  readonly circuitElements: CircuitElement[] = [];
  readonly timeStepper = new TimeStepper(1 / 120);
  readonly dataRecorder = new DataRecorder();
  readonly circuitSolver = new CircuitSolver();

  experimentState = ExperimentState.Normal;

  receive(message: Message): void {
    switch (message.type) {
      case MessageTypes.SetMagneticField:
        this.setUniformMagneticField(this.readVector(message.data));
        break;
      case MessageTypes.SetElectricField:
        this.setUniformElectricField(this.readVector(message.data));
        break;
      case MessageTypes.AddParticle:
        this.addParticle(message.data as ChargedParticle);
        break;
      case MessageTypes.ResetPhysics:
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
    for (const bar of this.metalBars) {
      bar.updateInducedEMF();
    }

    let circuitCurrent = 0;
    try {
      this.circuitSolver.solve(this.circuitElements);
      this.experimentState = ErrorDetector.checkCircuit(this.circuitElements);
    } catch {
      this.experimentState = ExperimentState.CircuitShort;
    }

    for (const bar of this.metalBars) {
      circuitCurrent = this.circuitSolver.getCurrentThrough(bar.myCircuitElement);
      const ampereForce = bar.rail.barDirection
        .multiplyScalar(circuitCurrent * bar.effectiveLength)
        .cross(bar.rail.getMagneticFieldAt(bar.position));
      bar.setExternalForce(ampereForce);
    }

    const bodies = this.getBodies();
    for (const body of bodies) {
      body.prepareStep();
      for (const field of this.fields) {
        body.addForce(field.getForceOn(body));
      }
      Integrator.semiImplicitEuler(body, this.timeStepper.dt);
    }

    for (const bar of this.metalBars) {
      bar.applyRailConstraint();
      const barState = ErrorDetector.checkMetalBarOnRail(bar);
      if (barState !== ExperimentState.Normal) {
        this.experimentState = barState;
      }
    }

    this.recordDerivedQuantities(circuitCurrent);
  }

  private recordDerivedQuantities(circuitCurrent: number): void {
    const values: Record<string, number> = {};

    for (const body of this.getBodies()) {
      const derived = DerivedQuantityCalculator.calculateForBody(body, this.fields, circuitCurrent);
      for (const [key, value] of Object.entries(derived)) {
        values[`${body.name}.${key}`] = value;
      }
    }

    this.dataRecorder.record(this.timeStepper.simTime, values);
  }

  private getBodies(): MovingBody[] {
    return [...this.particles, ...this.metalBars];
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
