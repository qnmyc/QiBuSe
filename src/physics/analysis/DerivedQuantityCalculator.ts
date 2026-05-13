import { Field } from "../objects/Field.js";
import { ChargedParticle } from "../objects/ChargedParticle.js";
import { MetalBar } from "../objects/MetalBar.js";
import { MovingBody } from "../objects/MovingBody.js";
import { UniformMagneticField } from "../objects/UniformMagneticField.js";

export class DerivedQuantityCalculator {
  static calculateForBody(
    body: MovingBody,
    fields: Field[],
    circuitCurrent = 0,
  ): Record<string, number> {
    const values: Record<string, number> = {
      speed: body.velocity.length(),
      kineticEnergy: 0.5 * body.mass * body.velocity.lengthSq(),
    };

    if (body instanceof ChargedParticle) {
      Object.assign(values, this.calculateForParticle(body, fields));
    }

    if (body instanceof MetalBar) {
      Object.assign(values, this.calculateForMetalBar(body, circuitCurrent));
    }

    return values;
  }

  private static calculateForParticle(
    particle: ChargedParticle,
    fields: Field[],
  ): Record<string, number> {
    const magneticField = fields.find(
      (field): field is UniformMagneticField => field instanceof UniformMagneticField,
    );

    if (!magneticField || particle.charge === 0) {
      return {};
    }

    const magneticStrength = magneticField.magneticFluxDensity.length();
    if (magneticStrength === 0) {
      return {};
    }

    return {
      gyrationRadius:
        (particle.mass * particle.velocity.length()) / (Math.abs(particle.charge) * magneticStrength),
    };
  }

  private static calculateForMetalBar(bar: MetalBar, circuitCurrent: number): Record<string, number> {
    return {
      inducedEMF: bar.inducedEMF,
      electricPower: bar.inducedEMF * circuitCurrent,
    };
  }
}
