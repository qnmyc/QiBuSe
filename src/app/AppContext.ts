import { PickingService } from "../editor/PickingService.js";
import { SelectionSystem } from "../editor/SelectionSystem.js";
import { SpatialQuery } from "../editor/SpatialQuery.js";
import { InputManager } from "../input/InputManager.js";
import { PresetManager } from "../presets/PresetManager.js";
import { RenderManager } from "../rendering/RenderManager.js";
import { SceneBuilder } from "../scene/SceneBuilder.js";
import { SceneManager } from "../scene/SceneManager.js";
import { AppStateMachine } from "./AppStateMachine.js";
import { EventBus } from "./EventBus.js";
import { GlobalFacade } from "./GlobalFacade.js";
import { RuntimeCoordinator } from "./RuntimeCoordinator.js";

export interface AppContext {
  eventBus: EventBus;
  stateMachine: AppStateMachine;
  sceneManager: SceneManager;
  sceneBuilder: SceneBuilder;
  runtimeCoordinator: RuntimeCoordinator;
  renderManager: RenderManager;
  inputManager: InputManager;
  presetManager: PresetManager;
  selectionSystem: SelectionSystem;
  spatialQuery: SpatialQuery;
  pickingService: PickingService;
  globalFacade: GlobalFacade;
}
