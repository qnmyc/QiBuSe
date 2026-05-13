import { Vec3 } from "../math/Vec3.js";

export interface AccelerationFunction {
  evaluate(position: Vec3, velocity: Vec3, time: number): Vec3;
}
