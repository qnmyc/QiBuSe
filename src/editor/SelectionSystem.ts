import { EventBus } from "../app/EventBus.js";
import { SelectionState, createEmptySelectionState } from "./SelectionState.js";

export class SelectionSystem {
  private state: SelectionState = createEmptySelectionState();

  constructor(private readonly eventBus?: EventBus) {}

  getState(): SelectionState {
    return {
      selectedObjectIds: [...this.state.selectedObjectIds],
      primaryObjectId: this.state.primaryObjectId,
      hoveredObjectId: this.state.hoveredObjectId,
    };
  }

  selectOnly(objectId: string): void {
    this.setState({
      selectedObjectIds: [objectId],
      primaryObjectId: objectId,
      hoveredObjectId: this.state.hoveredObjectId,
    });
  }

  toggle(objectId: string): void {
    const selected = new Set(this.state.selectedObjectIds);
    if (selected.has(objectId)) {
      selected.delete(objectId);
    } else {
      selected.add(objectId);
    }

    const selectedObjectIds = [...selected];
    this.setState({
      selectedObjectIds,
      primaryObjectId: selectedObjectIds[0],
      hoveredObjectId: this.state.hoveredObjectId,
    });
  }

  clear(): void {
    this.setState({
      selectedObjectIds: [],
      hoveredObjectId: this.state.hoveredObjectId,
    });
  }

  setHovered(objectId: string | undefined): void {
    this.setState({
      ...this.state,
      hoveredObjectId: objectId,
    });
  }

  private setState(state: SelectionState): void {
    this.state = state;
    this.eventBus?.publish({
      type: "SELECTION_CHANGED",
      payload: this.getState(),
    });
  }
}
