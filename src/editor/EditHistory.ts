import { EditCommand } from "../input/EditCommand.js";
import { EditHistoryEntry } from "./EditHistoryEntry.js";

export class EditHistory {
  private readonly undoStack: EditHistoryEntry[] = [];
  private readonly redoStack: EditHistoryEntry[] = [];

  push(command: EditCommand, inverse: EditCommand): void {
    this.undoStack.push({
      command,
      inverse,
      timestamp: new Date().toISOString(),
    });
    this.redoStack.length = 0;
  }

  undo(): EditCommand | undefined {
    const entry = this.undoStack.pop();
    if (!entry) {
      return undefined;
    }

    this.redoStack.push(entry);
    return entry.inverse;
  }

  redo(): EditCommand | undefined {
    const entry = this.redoStack.pop();
    if (!entry) {
      return undefined;
    }

    this.undoStack.push(entry);
    return entry.command;
  }

  clear(): void {
    this.undoStack.length = 0;
    this.redoStack.length = 0;
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  canRedo(): boolean {
    return this.redoStack.length > 0;
  }
}
