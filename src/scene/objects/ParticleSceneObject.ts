import { Vec3Data } from "../../shared/Vec3Data.js";
import { BaseSceneObject } from "./BaseSceneObject.js";
import { SceneObjectType } from "./SceneObjectType.js";

export interface ParticleSceneObject extends BaseSceneObject {
  type: SceneObjectType.Particle;
  mass: number;
  charge: number;
  initialVelocity: Vec3Data;
}
