import { Vec3 } from "../math/Vec3.js";
import { ChargedParticle } from "./ChargedParticle.js";
import { Field } from "./Field.js";
import { MovingBody } from "./MovingBody.js";

export class UniformMagneticField extends Field {
  constructor(
    public magneticFluxDensity: Vec3,
    name = "uniform-magnetic-field",
  ) {
    super(name);
  }

  getForceOn(body: MovingBody): Vec3 {
    if (!(body instanceof ChargedParticle)) {
      return Vec3.zero();
    }

    return body.velocity.cross(this.magneticFluxDensity).multiplyScalar(body.charge);
  }
}
