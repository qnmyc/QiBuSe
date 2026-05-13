import { Vec3 } from "../math/Vec3.js";
import { MovingBody } from "../objects/MovingBody.js";
import { AccelerationFunction } from "./AccelerationFunction.js";

export class Integrator {
  static semiImplicitEuler(body: MovingBody, dt: number): void {
    body.applyAccelerationFromForce();
    body.velocity = body.velocity.add(body.acceleration.multiplyScalar(dt));
    body.position = body.position.add(body.velocity.multiplyScalar(dt));
  }

  static rk4(body: MovingBody, dt: number, acceleration: AccelerationFunction, time: number): void {
    const initialPosition = body.position.clone();
    const initialVelocity = body.velocity.clone();

    const k1v = acceleration.evaluate(initialPosition, initialVelocity, time);
    const k1x = initialVelocity;

    const k2v = acceleration.evaluate(
      initialPosition.add(k1x.multiplyScalar(dt / 2)),
      initialVelocity.add(k1v.multiplyScalar(dt / 2)),
      time + dt / 2,
    );
    const k2x = initialVelocity.add(k1v.multiplyScalar(dt / 2));

    const k3v = acceleration.evaluate(
      initialPosition.add(k2x.multiplyScalar(dt / 2)),
      initialVelocity.add(k2v.multiplyScalar(dt / 2)),
      time + dt / 2,
    );
    const k3x = initialVelocity.add(k2v.multiplyScalar(dt / 2));

    const k4v = acceleration.evaluate(
      initialPosition.add(k3x.multiplyScalar(dt)),
      initialVelocity.add(k3v.multiplyScalar(dt)),
      time + dt,
    );
    const k4x = initialVelocity.add(k3v.multiplyScalar(dt));

    body.position = initialPosition.add(this.weightedSum(k1x, k2x, k3x, k4x).multiplyScalar(dt / 6));
    body.velocity = initialVelocity.add(this.weightedSum(k1v, k2v, k3v, k4v).multiplyScalar(dt / 6));
  }

  private static weightedSum(k1: Vec3, k2: Vec3, k3: Vec3, k4: Vec3): Vec3 {
    return k1.add(k2.multiplyScalar(2)).add(k3.multiplyScalar(2)).add(k4);
  }
}
