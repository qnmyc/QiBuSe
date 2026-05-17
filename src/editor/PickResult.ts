import { Vec3Data } from "../shared/Vec3Data.js";

export interface PickResult {
  objectId?: string;
  portId?: string;
  hitPosition?: Vec3Data;
  distance?: number;
}
