export interface SelectionState {
  selectedObjectIds: string[];
  primaryObjectId?: string;
  hoveredObjectId?: string;
}

export function createEmptySelectionState(): SelectionState {
  return {
    selectedObjectIds: [],
  };
}
