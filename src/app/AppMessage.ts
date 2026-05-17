import { ExperimentState } from "./ExperimentState.js";
import { SystemState } from "./SystemState.js";
import { SelectionState } from "../editor/SelectionState.js";
import { ProjectDocument } from "../scene/ProjectDocument.js";
import { SceneObject, SceneObjectPatch } from "../scene/objects/SceneObject.js";
import { PhysicsRenderSnapshot } from "../physics/world/PhysicsRenderSnapshot.js";

export type AppMessage =
  | { type: "PROJECT_LOADED"; payload: ProjectDocument }
  | { type: "SCENE_OBJECT_ADDED"; payload: SceneObject }
  | { type: "SCENE_OBJECT_UPDATED"; payload: SceneObjectPatch }
  | { type: "SCENE_OBJECT_REMOVED"; payload: { id: string } }
  | { type: "SELECTION_CHANGED"; payload: SelectionState }
  | { type: "SIMULATION_START_REQUESTED" }
  | { type: "SIMULATION_PAUSE_REQUESTED" }
  | { type: "SIMULATION_RESUME_REQUESTED" }
  | { type: "SIMULATION_STOP_REQUESTED" }
  | { type: "SIMULATION_STEP_REQUESTED"; payload: { steps: number } }
  | { type: "SYSTEM_STATE_CHANGED"; payload: SystemState }
  | { type: "EXPERIMENT_STATE_CHANGED"; payload: ExperimentState }
  | { type: "PHYSICS_SNAPSHOT_UPDATED"; payload: PhysicsRenderSnapshot };

export type AppMessageType = AppMessage["type"];
export type AppMessageOf<TType extends AppMessageType> = Extract<AppMessage, { type: TType }>;
