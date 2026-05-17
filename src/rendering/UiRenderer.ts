import { ExperimentState } from "../app/ExperimentState.js";
import { SystemState } from "../app/SystemState.js";

export interface UiRenderer {
  renderState(systemState: SystemState, experimentState: ExperimentState): void;
}
