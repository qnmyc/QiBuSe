import { PhysicsRenderSnapshot } from "../physics/world/PhysicsRenderSnapshot.js";

export interface SceneRenderer {
  draw(snapshot: PhysicsRenderSnapshot): void;
}
