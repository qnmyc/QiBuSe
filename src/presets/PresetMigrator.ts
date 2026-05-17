import { MigrationPipeline } from "../shared/serialization/MigrationPipeline.js";
import { PresetDefinition } from "./PresetDefinition.js";

export class PresetMigrator {
  private readonly pipeline: MigrationPipeline;

  constructor(latestVersion = 1) {
    this.pipeline = new MigrationPipeline(latestVersion, {});
  }

  migrate(preset: unknown): PresetDefinition {
    return this.pipeline.migrate(preset) as PresetDefinition;
  }
}
