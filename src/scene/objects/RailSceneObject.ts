import { Vec3Data } from "../../shared/Vec3Data.js";
import { BaseSceneObject } from "./BaseSceneObject.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface RailSceneObject extends BaseSceneObject {
  type: SceneObjectType.Rail;
  startPoint: Vec3Data;
  endPoint: Vec3Data;
  barDirection: Vec3Data;
  barLength: number;
  railResistance: number;
  magneticField: Vec3Data;
}
