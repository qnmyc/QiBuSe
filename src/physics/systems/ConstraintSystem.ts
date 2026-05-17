import { PhysicsStepContext } from "./PhysicsStepContext.js";
import { PhysicsSystem } from "./PhysicsSystem.js";

export class ConstraintSystem implements PhysicsSystem {
  update(context: PhysicsStepContext): void {
    for (const bar of context.metalBars) {
      bar.applyRailConstraint();
    }
  }
}
