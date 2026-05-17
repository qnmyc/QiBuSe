import { EditCommand } from "../input/EditCommand.js";

export interface EditHistoryEntry {
  command: EditCommand;
  inverse: EditCommand;
  timestamp: string;
}
