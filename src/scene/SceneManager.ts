import { ProjectDocument, createEmptyProjectDocument } from "./ProjectDocument.js";
import { SceneSnapshot } from "./SceneSnapshot.js";
import { SceneObject, SceneObjectPatch } from "./objects/SceneObject.js";
import { EditHistory } from "../editor/EditHistory.js";

export class SceneManager {
  private document: ProjectDocument = createEmptyProjectDocument("高中物理电磁学实验系统");
  private readonly history = new EditHistory();

  getDocument(): ProjectDocument {
    return this.document;
  }

  loadDocument(document: ProjectDocument): void {
    this.document = this.touch(document);
    this.history.clear();
  }

  createSnapshot(): SceneSnapshot {
    return {
      document: this.document,
    };
  }

  addObject(object: SceneObject): void {
    this.document = this.touch({
      ...this.document,
      objects: [...this.document.objects, object],
    });
    this.history.push(
      { type: "ADD_OBJECT", object },
      { type: "REMOVE_OBJECT", id: object.id },
    );
  }

  updateObject(patch: SceneObjectPatch): void {
    const previous = this.document.objects.find((object) => object.id === patch.id);
    this.document = this.touch({
      ...this.document,
      objects: this.document.objects.map((object) =>
        object.id === patch.id ? ({ ...object, ...patch.changes } as SceneObject) : object,
      ),
    });

    if (previous) {
      this.history.push(
        { type: "UPDATE_OBJECT", patch },
        { type: "UPDATE_OBJECT", patch: { id: previous.id, changes: previous } },
      );
    }
  }

  removeObject(id: string): void {
    const removed = this.document.objects.find((object) => object.id === id);
    this.document = this.touch({
      ...this.document,
      objects: this.document.objects.filter((object) => object.id !== id),
      circuitGraph: {
        nodes: this.document.circuitGraph.nodes,
        ports: this.document.circuitGraph.ports.filter((port) => port.ownerObjectId !== id),
        edges: this.document.circuitGraph.edges.filter((edge) => {
          const port = this.document.circuitGraph.ports.find((candidate) => candidate.id === edge.fromPortId);
          return port?.ownerObjectId !== id;
        }),
      },
    });

    if (removed) {
      this.history.push(
        { type: "REMOVE_OBJECT", id },
        { type: "ADD_OBJECT", object: removed },
      );
    }
  }

  getHistory(): EditHistory {
    return this.history;
  }

  private touch(document: ProjectDocument): ProjectDocument {
    return {
      ...document,
      metadata: {
        ...document.metadata,
        updatedAt: new Date().toISOString(),
      },
    };
  }
}
