import { Vec3 } from "../math/Vec3.js";

export class RailSystem {
  readonly constraintAxis: Vec3;
  readonly barDirection: Vec3;
  readonly length: number;

  constructor(options: {
    startPoint: Vec3;
    endPoint: Vec3;
    barDirection: Vec3;
    barLength: number;
    railResistance?: number;
    magneticField?: Vec3;
  }) {
    this.startPoint = options.startPoint.clone();
    this.endPoint = options.endPoint.clone();
    this.constraintAxis = this.endPoint.subtract(this.startPoint).normalized();
    this.length = this.endPoint.subtract(this.startPoint).length();
    this.startBound = 0;
    this.endBound = this.length;
    this.barDirection = options.barDirection.normalized();
    this.barLength = options.barLength;
    this.railResistance = options.railResistance ?? 0;
    this.magneticField = options.magneticField?.clone() ?? Vec3.zero();
  }

  startPoint: Vec3;
  endPoint: Vec3;
  startBound: number;
  endBound: number;
  barLength: number;
  railResistance: number;
  magneticField: Vec3;

  getMagneticFieldAt(_position?: Vec3): Vec3 {
    return this.magneticField.clone();
  }

  projectOntoRail(position: Vec3): Vec3 {
    const offset = position.subtract(this.startPoint);
    const distance = offset.dot(this.constraintAxis);
    return this.startPoint.add(this.constraintAxis.multiplyScalar(distance));
  }

  containsPosition(position: Vec3): boolean {
    const distance = position.subtract(this.startPoint).dot(this.constraintAxis);
    return distance >= this.startBound && distance <= this.endBound;
  }

  clampToBounds(position: Vec3): Vec3 {
    const distance = position.subtract(this.startPoint).dot(this.constraintAxis);
    const clamped = Math.min(this.endBound, Math.max(this.startBound, distance));
    return this.startPoint.add(this.constraintAxis.multiplyScalar(clamped));
  }
}
