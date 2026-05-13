import { ExperimentState } from "../global/ExperimentState.js";
import { SystemState } from "../global/SystemState.js";

export interface UiRenderer {
  renderState(systemState: SystemState, experimentState: ExperimentState): void;
}
