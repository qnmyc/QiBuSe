import { EventBus } from "../app/EventBus.js";
import { ExperimentState } from "../app/ExperimentState.js";
import { SystemState } from "../app/SystemState.js";
import { SelectionState } from "../editor/SelectionState.js";
import { PhysicsRenderSnapshot } from "../physics/world/PhysicsRenderSnapshot.js";

export class RenderManager {
  private snapshot: PhysicsRenderSnapshot | undefined;
  private systemState = SystemState.Idle;
  private experimentState = ExperimentState.Normal;
  private selectionState: SelectionState = { selectedObjectIds: [] };

  constructor(eventBus?: EventBus) {
    eventBus?.subscribe("PHYSICS_SNAPSHOT_UPDATED", (message) => this.updateSnapshot(message.payload));
    eventBus?.subscribe("SYSTEM_STATE_CHANGED", (message) => {
      this.systemState = message.payload;
    });
    eventBus?.subscribe("EXPERIMENT_STATE_CHANGED", (message) => {
      this.experimentState = message.payload;
    });
    eventBus?.subscribe("SELECTION_CHANGED", (message) => {
      this.selectionState = message.payload;
    });
  }

  receive(message: { data?: unknown; payload?: unknown }): void {
    const payload = message.payload ?? message.data;
    if (payload && typeof payload === "object") {
      this.snapshot = payload as PhysicsRenderSnapshot;
    }
  }

  updateSnapshot(snapshot: PhysicsRenderSnapshot): void {
    this.snapshot = snapshot;
  }

  getSnapshot(): PhysicsRenderSnapshot | undefined {
    return this.snapshot;
  }

  getSystemState(): SystemState {
    return this.systemState;
  }

  getExperimentState(): ExperimentState {
    return this.experimentState;
  }

  getSelectionState(): SelectionState {
    return this.selectionState;
  }
}
