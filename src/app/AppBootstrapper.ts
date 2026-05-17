import { PickingService } from "../editor/PickingService.js";
import { SelectionSystem } from "../editor/SelectionSystem.js";
import { SpatialQuery } from "../editor/SpatialQuery.js";
import { InputManager } from "../input/InputManager.js";
import { PresetManager } from "../presets/PresetManager.js";
import { RenderManager } from "../rendering/RenderManager.js";
import { SceneBuilder } from "../scene/SceneBuilder.js";
import { SceneManager } from "../scene/SceneManager.js";
import { AppContext } from "./AppContext.js";
import { AppStateMachine } from "./AppStateMachine.js";
import { EventBus } from "./EventBus.js";
import { GlobalFacade } from "./GlobalFacade.js";
import { RuntimeCoordinator } from "./RuntimeCoordinator.js";
import { SystemState } from "./SystemState.js";

export class AppBootstrapper {
  bootstrap(): AppContext {
    const eventBus = new EventBus();
    const stateMachine = new AppStateMachine();
    const sceneManager = new SceneManager();
    const sceneBuilder = new SceneBuilder();
    const runtimeCoordinator = new RuntimeCoordinator(eventBus, stateMachine, sceneManager, sceneBuilder);
    const renderManager = new RenderManager(eventBus);
    const spatialQuery = new SpatialQuery();
    const pickingService = new PickingService(spatialQuery);
    const selectionSystem = new SelectionSystem(eventBus);
    const inputManager = new InputManager(eventBus, sceneManager, selectionSystem, pickingService);
    const presetManager = new PresetManager(eventBus);
    const globalFacade = new GlobalFacade(eventBus, stateMachine, runtimeCoordinator);

    this.registerCoreHandlers(eventBus, runtimeCoordinator);
    this.registerSceneHandlers(eventBus, sceneManager);
    stateMachine.transitionTo(SystemState.Editing);
    eventBus.publish({ type: "SYSTEM_STATE_CHANGED", payload: stateMachine.getState() });

    return {
      eventBus,
      stateMachine,
      sceneManager,
      sceneBuilder,
      runtimeCoordinator,
      renderManager,
      inputManager,
      presetManager,
      selectionSystem,
      spatialQuery,
      pickingService,
      globalFacade,
    };
  }

  private registerCoreHandlers(eventBus: EventBus, runtimeCoordinator: RuntimeCoordinator): void {
    eventBus.subscribe("SIMULATION_START_REQUESTED", () => runtimeCoordinator.start());
    eventBus.subscribe("SIMULATION_PAUSE_REQUESTED", () => runtimeCoordinator.pause());
    eventBus.subscribe("SIMULATION_RESUME_REQUESTED", () => runtimeCoordinator.resume());
    eventBus.subscribe("SIMULATION_STOP_REQUESTED", () => runtimeCoordinator.stop());
  }

  private registerSceneHandlers(eventBus: EventBus, sceneManager: SceneManager): void {
    eventBus.subscribe("PROJECT_LOADED", (message) => sceneManager.loadDocument(message.payload));
  }
}
