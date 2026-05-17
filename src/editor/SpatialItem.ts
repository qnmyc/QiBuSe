import { Vec3Data } from "../shared/Vec3Data.js";

export interface SpatialItem {
  id: string;
  position: Vec3Data;
  radius: number;
}
