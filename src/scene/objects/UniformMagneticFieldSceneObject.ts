import { Vec3Data } from "../../shared/Vec3Data.js";
import { BaseSceneObject } from "./BaseSceneObject.js";
import { FieldRegionData } from "./FieldRegionData.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface UniformMagneticFieldSceneObject extends BaseSceneObject {
  type: SceneObjectType.UniformMagneticField;
  magneticFluxDensity: Vec3Data;
  region?: FieldRegionData;
}
