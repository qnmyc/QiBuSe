import { DCVoltageSource } from "../circuit/DCVoltageSource.js";
import { Vec3 } from "../math/Vec3.js";
import { MovingBody } from "./MovingBody.js";
import { RailSystem } from "./RailSystem.js";

export class MetalBar extends MovingBody {
  readonly myCircuitElement: DCVoltageSource;

  effectiveLength: number;
  inducedEMF = 0;
  externalForce = Vec3.zero();
  onRail = true;

  constructor(options: {
    rail: RailSystem;
    mass: number;
    nodeA: number;
    nodeB: number;
    effectiveLength?: number;
    name?: string;
    position?: Vec3;
    velocity?: Vec3;
  }) {
    super({
      mass: options.mass,
      name: options.name ?? "metal-bar",
      position: options.position,
      velocity: options.velocity,
    });

    this.rail = options.rail;
    this.effectiveLength = options.effectiveLength ?? options.rail.barLength;
    this.myCircuitElement = new DCVoltageSource(options.nodeA, options.nodeB, 0, `${this.name}-induced-emf`);
  }

  rail: RailSystem;

  updateInducedEMF(): void {
    const magneticField = this.rail.getMagneticFieldAt(this.position);
    const lengthVector = this.rail.barDirection.multiplyScalar(this.effectiveLength);
    this.inducedEMF = this.velocity.cross(magneticField).dot(lengthVector);
    this.myCircuitElement.setEMF(this.inducedEMF);
  }

  setExternalForce(force: Vec3): void {
    this.externalForce = force;
  }

  prepareStep(): void {
    super.prepareStep();
    this.addForce(this.externalForce);
  }

  applyRailConstraint(): void {
    const constrained = this.rail.projectOntoRail(this.position);
    this.onRail = this.rail.containsPosition(constrained);
    this.position = this.rail.clampToBounds(constrained);
  }
}
