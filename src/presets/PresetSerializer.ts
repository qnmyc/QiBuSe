import { PresetDefinition } from "./PresetDefinition.js";
import { PresetMigrator } from "./PresetMigrator.js";

export class PresetSerializer {
  constructor(private readonly migrator = new PresetMigrator()) {}

  serialize(preset: PresetDefinition): string {
    return JSON.stringify(preset, null, 2);
  }

  deserialize(json: string): PresetDefinition {
    return this.migrator.migrate(JSON.parse(json) as unknown);
  }
}
