import { PhysicsRenderSnapshot } from "../physics/world/PhysicsRenderSnapshot.js";

export interface ChartRenderer {
  draw(snapshot: PhysicsRenderSnapshot): void;
}
