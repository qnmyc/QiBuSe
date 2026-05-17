import { Integrator } from "../integration/Integrator.js";
import { PhysicsStepContext } from "./PhysicsStepContext.js";
import { PhysicsSystem } from "./PhysicsSystem.js";

export class MotionSystem implements PhysicsSystem {
  update(context: PhysicsStepContext): void {
    for (const body of context.bodies) {
      if (!body.active) {
        continue;
      }

      body.prepareStep();
      for (const field of context.fields) {
        body.addForce(field.getForceOn(body));
      }

      Integrator.semiImplicitEuler(body, context.dt);
    }
  }
}
