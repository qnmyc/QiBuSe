import { BaseSceneObject } from "./BaseSceneObject.js";
import { PortRef } from "./PortRef.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface ConductorSceneObject extends BaseSceneObject {
  type: SceneObjectType.Conductor;
  ports: [PortRef, PortRef];
}
