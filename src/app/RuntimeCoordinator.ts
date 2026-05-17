import { EventBus } from "./EventBus.js";
import { AppStateMachine } from "./AppStateMachine.js";
import { SystemState } from "./SystemState.js";
import { SceneManager } from "../scene/SceneManager.js";
import { SceneBuilder } from "../scene/SceneBuilder.js";
import { PhysicsWorld } from "../physics/world/PhysicsWorld.js";

export class RuntimeCoordinator {
  private physicsWorld: PhysicsWorld | undefined;

  constructor(
    private readonly eventBus: EventBus,
    private readonly stateMachine: AppStateMachine,
    private readonly sceneManager: SceneManager,
    private readonly sceneBuilder: SceneBuilder,
  ) {}

  start(): void {
    this.stateMachine.transitionTo(SystemState.Building);
    this.publishSystemState();

    const buildResult = this.sceneBuilder.build(this.sceneManager.getDocument());
    if (!buildResult.ok || !buildResult.physicsWorld) {
      this.stateMachine.transitionTo(SystemState.Error);
      this.publishSystemState();
      return;
    }

    this.physicsWorld = buildResult.physicsWorld;
    this.stateMachine.transitionTo(SystemState.Running);
    this.publishSystemState();
  }

  pause(): void {
    this.stateMachine.transitionTo(SystemState.Paused);
    this.publishSystemState();
  }

  resume(): void {
    this.stateMachine.transitionTo(SystemState.Running);
    this.publishSystemState();
  }

  stop(): void {
    this.physicsWorld = undefined;
    this.stateMachine.transitionTo(SystemState.Editing);
    this.publishSystemState();
  }

  update(frameTime: number): void {
    if (this.stateMachine.getState() !== SystemState.Running || !this.physicsWorld) {
      return;
    }

    this.physicsWorld.update(frameTime);
    this.eventBus.publish({
      type: "EXPERIMENT_STATE_CHANGED",
      payload: this.physicsWorld.experimentState,
    });
    this.eventBus.publish({
      type: "PHYSICS_SNAPSHOT_UPDATED",
      payload: this.physicsWorld.createRenderSnapshot(),
    });
  }

  getPhysicsWorld(): PhysicsWorld | undefined {
    return this.physicsWorld;
  }

  private publishSystemState(): void {
    this.eventBus.publish({
      type: "SYSTEM_STATE_CHANGED",
      payload: this.stateMachine.getState(),
    });
  }
}
