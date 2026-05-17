import { ProjectDocument } from "../scene/ProjectDocument.js";
import { SceneObject } from "../scene/objects/SceneObject.js";

export type PresetKind = "component" | "sceneFragment" | "teachingCase" | "parameterTemplate" | "chartTemplate";

export interface PresetDefinition {
  schemaVersion: number;
  id: string;
  name: string;
  kind: PresetKind;
  description?: string;
  objects?: SceneObject[];
  project?: ProjectDocument;
  payload?: unknown;
}
