import { PhysicsRenderSnapshot } from "../physics/world/PhysicsRenderSnapshot.js";

export interface CameraController {
  update(snapshot: PhysicsRenderSnapshot): void;
}
