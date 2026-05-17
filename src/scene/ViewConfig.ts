import { Vec3Data } from "../shared/Vec3Data.js";

export interface ViewConfig {
  cameraPosition: Vec3Data;
  cameraTarget: Vec3Data;
  visibleObjectIds: string[];
}
