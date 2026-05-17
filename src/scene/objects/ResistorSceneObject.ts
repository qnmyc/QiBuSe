import { BaseSceneObject } from "./BaseSceneObject.js";
import { PortRef } from "./PortRef.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface ResistorSceneObject extends BaseSceneObject {
  type: SceneObjectType.Resistor;
  resistance: number;
  ports: [PortRef, PortRef];
}
