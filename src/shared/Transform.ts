import { Vec3Data } from "./Vec3Data.js";

export interface Transform {
  position: Vec3Data;
  rotation: Vec3Data;
  scale: Vec3Data;
}

export function createDefaultTransform(): Transform {
  return {
    position: { x: 0, y: 0, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
  };
}
