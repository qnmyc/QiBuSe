import { Vec3 } from "../math/Vec3.js";
import { MovingBody } from "./MovingBody.js";

export abstract class Field {
  constructor(public readonly name = "") {}

  abstract getForceOn(body: MovingBody): Vec3;
}
