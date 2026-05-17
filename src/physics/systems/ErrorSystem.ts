import { ExperimentState } from "../../app/ExperimentState.js";
import { ErrorDetector } from "../errors/ErrorDetector.js";
import { PhysicsStepContext } from "./PhysicsStepContext.js";
import { PhysicsSystem } from "./PhysicsSystem.js";

export class ErrorSystem implements PhysicsSystem {
  update(context: PhysicsStepContext): void {
    let state = (context.shared.get("experimentState") as ExperimentState | undefined) ?? ExperimentState.Normal;

    for (const bar of context.metalBars) {
      const barState = ErrorDetector.checkMetalBarOnRail(bar);
      if (barState !== ExperimentState.Normal) {
        state = barState;
      }
    }

    context.shared.set("experimentState", state);
  }
}
