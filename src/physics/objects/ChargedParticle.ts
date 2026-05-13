import { Vec3 } from "../math/Vec3.js";
import { MovingBody } from "./MovingBody.js";

export class ChargedParticle extends MovingBody {
  constructor(options: {
    charge: number;
    mass: number;
    name?: string;
    position?: Vec3;
    velocity?: Vec3;
  }) {
    super({
      mass: options.mass,
      name: options.name ?? "charged-particle",
      position: options.position,
      velocity: options.velocity,
    });

    this.charge = options.charge;
  }

  charge: number;
}
