import { MigrationPipeline } from "../shared/serialization/MigrationPipeline.js";
import { ProjectDocument } from "./ProjectDocument.js";

export class ProjectDocumentMigrator {
  private readonly pipeline: MigrationPipeline;

  constructor(latestVersion = 1) {
    this.pipeline = new MigrationPipeline(latestVersion, {});
  }

  migrate(document: unknown): ProjectDocument {
    return this.pipeline.migrate(document) as ProjectDocument;
  }
}
