import { PhysicsWorld } from "../physics/world/PhysicsWorld.js";
import { BuildIssue } from "./BuildIssue.js";
import { ScenePhysicsMapping } from "./ScenePhysicsMapping.js";

export interface SceneBuildResult {
  ok: boolean;
  physicsWorld?: PhysicsWorld;
  warnings: BuildIssue[];
  errors: BuildIssue[];
  mappings: ScenePhysicsMapping;
}
