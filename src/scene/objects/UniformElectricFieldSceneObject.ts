import { Vec3Data } from "../../shared/Vec3Data.js";
import { BaseSceneObject } from "./BaseSceneObject.js";
import { FieldRegionData } from "./FieldRegionData.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface UniformElectricFieldSceneObject extends BaseSceneObject {
  type: SceneObjectType.UniformElectricField;
  electricFieldStrength: Vec3Data;
  region?: FieldRegionData;
}
