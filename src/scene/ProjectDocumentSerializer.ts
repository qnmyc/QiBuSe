import { ProjectDocument } from "./ProjectDocument.js";
import { ProjectDocumentMigrator } from "./ProjectDocumentMigrator.js";
import { ProjectDocumentValidator } from "./ProjectDocumentValidator.js";

export class ProjectDocumentSerializer {
  constructor(
    private readonly migrator = new ProjectDocumentMigrator(),
    private readonly validator = new ProjectDocumentValidator(),
  ) {}

  serialize(document: ProjectDocument): string {
    return JSON.stringify(document, null, 2);
  }

  deserialize(json: string): ProjectDocument {
    const raw = JSON.parse(json) as unknown;
    const document = this.migrator.migrate(raw);
    const issues = this.validator.validate(document);
    if (issues.length > 0) {
      throw new Error(`Project document validation failed: ${issues.map((issue) => issue.code).join(", ")}.`);
    }

    return document;
  }
}
