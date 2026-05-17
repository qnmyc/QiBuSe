import { DerivedQuantityCalculator } from "../analysis/DerivedQuantityCalculator.js";
import { PhysicsStepContext } from "./PhysicsStepContext.js";
import { PhysicsSystem } from "./PhysicsSystem.js";

export class RecordingSystem implements PhysicsSystem {
  update(context: PhysicsStepContext): void {
    const circuitCurrent = (context.shared.get("lastCircuitCurrent") as number | undefined) ?? 0;
    const values: Record<string, number> = {};

    for (const body of context.bodies) {
      const derived = DerivedQuantityCalculator.calculateForBody(body, context.fields, circuitCurrent);
      for (const [key, value] of Object.entries(derived)) {
        values[`${body.name}.${key}`] = value;
      }
    }

    context.dataRecorder.record(context.time, values);
  }
}
