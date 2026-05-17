import { ProjectMetadata } from "./ProjectMetadata.js";
import { RecordingConfig } from "./RecordingConfig.js";
import { CircuitTopologyGraph } from "./topology/CircuitTopologyGraph.js";
import { SceneObject } from "./objects/SceneObject.js";
import { ViewConfig } from "./ViewConfig.js";

export interface ProjectDocument {
  schemaVersion: number;
  id: string;
  name: string;
  objects: SceneObject[];
  circuitGraph: CircuitTopologyGraph;
  recordingConfig: RecordingConfig;
  viewConfig: ViewConfig;
  metadata: ProjectMetadata;
}

export function createEmptyProjectDocument(name = "未命名工程"): ProjectDocument {
  const now = new Date().toISOString();

  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    name,
    objects: [],
    circuitGraph: {
      nodes: [],
      ports: [],
      edges: [],
    },
    recordingConfig: {
      enabled: true,
      variableKeys: [],
    },
    viewConfig: {
      cameraPosition: { x: 0, y: 0, z: 10 },
      cameraTarget: { x: 0, y: 0, z: 0 },
      visibleObjectIds: [],
    },
    metadata: {
      createdAt: now,
      updatedAt: now,
    },
  };
}
