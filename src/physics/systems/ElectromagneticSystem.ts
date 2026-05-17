import { ExperimentState } from "../../app/ExperimentState.js";
import { ErrorDetector } from "../errors/ErrorDetector.js";
import { PhysicsStepContext } from "./PhysicsStepContext.js";
import { PhysicsSystem } from "./PhysicsSystem.js";

export class ElectromagneticSystem implements PhysicsSystem {
  update(context: PhysicsStepContext): void {
    for (const bar of context.metalBars) {
      bar.updateInducedEMF();
    }

    try {
      context.circuitSolver.solve(context.circuitElements);
      context.shared.set("experimentState", ErrorDetector.checkCircuit(context.circuitElements));
    } catch {
      context.shared.set("experimentState", ExperimentState.CircuitShort);
    }

    let lastCircuitCurrent = 0;
    for (const bar of context.metalBars) {
      const circuitCurrent = context.circuitSolver.getCurrentThrough(bar.myCircuitElement);
      lastCircuitCurrent = circuitCurrent;
      const ampereForce = bar.rail.barDirection
        .multiplyScalar(circuitCurrent * bar.effectiveLength)
        .cross(bar.rail.getMagneticFieldAt(bar.position));
      bar.setExternalForce(ampereForce);
    }

    context.shared.set("lastCircuitCurrent", lastCircuitCurrent);
  }
}
