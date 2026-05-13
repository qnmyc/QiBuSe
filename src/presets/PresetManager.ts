import { Message } from "../global/Message.js";
import { MessageReceiver } from "../global/MessageReceiver.js";
import { PresetDefinition } from "./PresetDefinition.js";

export class PresetManager implements MessageReceiver {
  private readonly presets = new Map<string, PresetDefinition>();

  receive(message: Message): void {
    if (typeof message.data === "string") {
      this.getPreset(message.data);
    }
  }

  registerPreset(preset: PresetDefinition): void {
    this.presets.set(preset.id, preset);
  }

  getPreset(id: string): PresetDefinition | undefined {
    return this.presets.get(id);
  }

  listPresets(): PresetDefinition[] {
    return [...this.presets.values()];
  }
}
