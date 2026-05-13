export class Vec3 {
  constructor(
    public x = 0,
    public y = 0,
    public z = 0,
  ) {}

  static zero(): Vec3 {
    return new Vec3(0, 0, 0);
  }

  static lerp(from: Vec3, to: Vec3, t: number): Vec3 {
    return from.multiplyScalar(1 - t).add(to.multiplyScalar(t));
  }

  clone(): Vec3 {
    return new Vec3(this.x, this.y, this.z);
  }

  set(x: number, y: number, z: number): this {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  copy(vector: Vec3): this {
    this.x = vector.x;
    this.y = vector.y;
    this.z = vector.z;
    return this;
  }

  add(vector: Vec3): Vec3 {
    return new Vec3(this.x + vector.x, this.y + vector.y, this.z + vector.z);
  }

  subtract(vector: Vec3): Vec3 {
    return new Vec3(this.x - vector.x, this.y - vector.y, this.z - vector.z);
  }

  multiplyScalar(scalar: number): Vec3 {
    return new Vec3(this.x * scalar, this.y * scalar, this.z * scalar);
  }

  negate(): Vec3 {
    return new Vec3(-this.x, -this.y, -this.z);
  }

  dot(vector: Vec3): number {
    return this.x * vector.x + this.y * vector.y + this.z * vector.z;
  }

  cross(vector: Vec3): Vec3 {
    return new Vec3(
      this.y * vector.z - this.z * vector.y,
      this.z * vector.x - this.x * vector.z,
      this.x * vector.y - this.y * vector.x,
    );
  }

  length(): number {
    return Math.sqrt(this.lengthSq());
  }

  lengthSq(): number {
    return this.dot(this);
  }

  normalized(): Vec3 {
    const length = this.length();
    return length === 0 ? Vec3.zero() : this.multiplyScalar(1 / length);
  }

  normalize(): this {
    const length = this.length();
    if (length !== 0) {
      this.x /= length;
      this.y /= length;
      this.z /= length;
    }

    return this;
  }

  toArray(): [number, number, number] {
    return [this.x, this.y, this.z];
  }

  toString(): string {
    return `Vec3(${this.x}, ${this.y}, ${this.z})`;
  }
}
