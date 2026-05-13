import { Vec3 } from "../math/Vec3.js";

export abstract class MovingBody {
  position: Vec3;
  velocity: Vec3;
  acceleration = Vec3.zero();
  netForce = Vec3.zero();
  active = true;

  constructor(options: {
    mass: number;
    name?: string;
    position?: Vec3;
    velocity?: Vec3;
  }) {
    if (options.mass <= 0) {
      throw new Error("Mass must be greater than zero.");
    }

    this.mass = options.mass;
    this.name = options.name ?? "";
    this.position = options.position?.clone() ?? Vec3.zero();
    this.velocity = options.velocity?.clone() ?? Vec3.zero();
  }

  readonly mass: number;
  readonly name: string;

  prepareStep(): void {
    this.netForce = Vec3.zero();
    this.acceleration = Vec3.zero();
  }

  addForce(force: Vec3): void {
    this.netForce = this.netForce.add(force);
  }

  applyAccelerationFromForce(): void {
    this.acceleration = this.netForce.multiplyScalar(1 / this.mass);
  }
}
