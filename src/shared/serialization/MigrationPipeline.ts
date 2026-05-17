import { Migration } from "./Migration.js";
import { SchemaVersioned } from "./SchemaVersioned.js";

export class MigrationPipeline {
  constructor(
    private readonly latestVersion: number,
    private readonly migrations: Record<number, Migration>,
  ) {}

  migrate(document: unknown): unknown {
    const versioned = this.readVersioned(document);
    let current: unknown = document;
    let version = versioned.schemaVersion;

    while (version < this.latestVersion) {
      const migration = this.migrations[version];
      if (!migration) {
        throw new Error(`Missing migration from schema version ${version}.`);
      }

      current = migration(current);
      version = this.readVersioned(current).schemaVersion;
    }

    return current;
  }

  private readVersioned(document: unknown): SchemaVersioned {
    if (
      typeof document !== "object" ||
      document === null ||
      !("schemaVersion" in document) ||
      typeof (document as SchemaVersioned).schemaVersion !== "number"
    ) {
      throw new Error("Document is missing a numeric schemaVersion.");
    }

    return document as SchemaVersioned;
  }
}
