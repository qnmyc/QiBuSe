import { Vec3 } from "../math/Vec3.js";
import { ChargedParticle } from "./ChargedParticle.js";
import { Field } from "./Field.js";
import { MovingBody } from "./MovingBody.js";

export class UniformElectricField extends Field {
  constructor(
    public electricFieldStrength: Vec3,
    name = "uniform-electric-field",
  ) {
    super(name);
  }

  getForceOn(body: MovingBody): Vec3 {
    if (!(body instanceof ChargedParticle)) {
      return Vec3.zero();
    }

    return this.electricFieldStrength.multiplyScalar(body.charge);
  }
}
