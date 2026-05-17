import { EventBus } from "../app/EventBus.js";
import { PickingService } from "../editor/PickingService.js";
import { SelectionSystem } from "../editor/SelectionSystem.js";
import { SceneManager } from "../scene/SceneManager.js";
import { EditCommand } from "./EditCommand.js";
import { InputEventPayload } from "./InputEventPayload.js";
import { InputSource } from "./InputSource.js";

export class InputManager {
  private readonly sources: InputSource[] = [];

  constructor(
    private readonly eventBus?: EventBus,
    private readonly sceneManager?: SceneManager,
    private readonly selectionSystem?: SelectionSystem,
    private readonly pickingService?: PickingService,
  ) {}

  receive(message: { data?: unknown; payload?: unknown }): void {
    const payload = (message.payload ?? message.data) as InputEventPayload | undefined;
    if (payload) {
      this.handleInput(payload);
    }
  }

  registerSource(source: InputSource): void {
    this.sources.push(source);
  }

  getSources(): readonly InputSource[] {
    return this.sources;
  }

  execute(command: EditCommand): void {
    switch (command.type) {
      case "ADD_OBJECT":
        this.sceneManager?.addObject(command.object);
        this.eventBus?.publish({ type: "SCENE_OBJECT_ADDED", payload: command.object });
        break;
      case "UPDATE_OBJECT":
        this.sceneManager?.updateObject(command.patch);
        this.eventBus?.publish({ type: "SCENE_OBJECT_UPDATED", payload: command.patch });
        break;
      case "REMOVE_OBJECT":
        this.sceneManager?.removeObject(command.id);
        this.eventBus?.publish({ type: "SCENE_OBJECT_REMOVED", payload: { id: command.id } });
        break;
      case "SELECT_OBJECT":
        this.selectionSystem?.selectOnly(command.id);
        break;
      case "CLEAR_SELECTION":
        this.selectionSystem?.clear();
        break;
      default:
        command satisfies never;
    }
  }

  pickAt(screenX: number, screenY: number): void {
    if (!this.sceneManager || !this.pickingService || !this.selectionSystem) {
      return;
    }

    const result = this.pickingService.pick(
      { screenX, screenY },
      this.sceneManager.createSnapshot(),
    );

    if (result.objectId) {
      this.selectionSystem.selectOnly(result.objectId);
    } else {
      this.selectionSystem.clear();
    }
  }

  private handleInput(_payload: InputEventPayload): void {
    // Reserved for translating browser input into semantic edit commands.
  }
}
