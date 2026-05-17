import { ConductorSceneObject } from "./ConductorSceneObject.js";
import { DCVoltageSourceSceneObject } from "./DCVoltageSourceSceneObject.js";
import { MetalBarSceneObject } from "./MetalBarSceneObject.js";
import { ParticleSceneObject } from "./ParticleSceneObject.js";
import { RailSceneObject } from "./RailSceneObject.js";
import { ResistorSceneObject } from "./ResistorSceneObject.js";
import { UniformElectricFieldSceneObject } from "./UniformElectricFieldSceneObject.js";
import { UniformMagneticFieldSceneObject } from "./UniformMagneticFieldSceneObject.js";

export type SceneObject =
  | ParticleSceneObject
  | ResistorSceneObject
  | ConductorSceneObject
  | DCVoltageSourceSceneObject
  | RailSceneObject
  | MetalBarSceneObject
  | UniformElectricFieldSceneObject
  | UniformMagneticFieldSceneObject;

export type SceneObjectPatch = {
  id: string;
  changes: Partial<SceneObject>;
};
