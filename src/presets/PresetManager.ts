import { EventBus } from "../app/EventBus.js";
import { BuiltInPresetFactory } from "./BuiltInPresetFactory.js";
import { PresetDefinition } from "./PresetDefinition.js";

export class PresetManager {
  private readonly presets = new Map<string, PresetDefinition>();

  constructor(private readonly eventBus?: EventBus) {
    for (const preset of new BuiltInPresetFactory().createAll()) {
      this.registerPreset(preset);
    }
  }

  receive(message: { data?: unknown; payload?: unknown }): void {
    const payload = message.payload ?? message.data;
    if (typeof payload === "string") {
      this.getPreset(payload);
    }
  }

  registerPreset(preset: PresetDefinition): void {
    this.presets.set(preset.id, preset);
  }

  loadPreset(id: string): PresetDefinition | undefined {
    const preset = this.getPreset(id);
    if (preset?.project) {
      this.eventBus?.publish({ type: "PROJECT_LOADED", payload: preset.project });
    }

    return preset;
  }

  getPreset(id: string): PresetDefinition | undefined {
    return this.presets.get(id);
  }

  listPresets(): PresetDefinition[] {
    return [...this.presets.values()];
  }
}
