import { PhysicsStepContext } from "./PhysicsStepContext.js";

export interface PhysicsSystem {
  update(context: PhysicsStepContext): void;
}
