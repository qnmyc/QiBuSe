import { Vec3Data } from "../../shared/Vec3Data.js";
import { BaseSceneObject } from "./BaseSceneObject.js";
import { PortRef } from "./PortRef.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface MetalBarSceneObject extends BaseSceneObject {
  type: SceneObjectType.MetalBar;
  railObjectId: string;
  mass: number;
  initialVelocity: Vec3Data;
  effectiveLength?: number;
  ports: [PortRef, PortRef];
}
