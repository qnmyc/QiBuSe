import { Transform } from "../../shared/Transform.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface BaseSceneObject {
  id: string;
  type: SceneObjectType;
  name: string;
  enabled: boolean;
  transform: Transform;
  metadata?: Record<string, unknown>;
}
