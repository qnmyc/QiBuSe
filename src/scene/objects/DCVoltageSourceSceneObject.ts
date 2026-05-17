import { BaseSceneObject } from "./BaseSceneObject.js";
import { PortRef } from "./PortRef.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface DCVoltageSourceSceneObject extends BaseSceneObject {
  type: SceneObjectType.DCVoltageSource;
  emf: number;
  ports: [PortRef, PortRef];
}
