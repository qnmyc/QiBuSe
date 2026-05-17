import { AppMessage } from "./AppMessage.js";
import { AppStateMachine } from "./AppStateMachine.js";
import { EventBus } from "./EventBus.js";
import { RuntimeCoordinator } from "./RuntimeCoordinator.js";
import { SystemState } from "./SystemState.js";

export class GlobalFacade {
  constructor(
    private readonly eventBus: EventBus,
    private readonly stateMachine: AppStateMachine,
    private readonly runtimeCoordinator: RuntimeCoordinator,
  ) {}

  dispatch(message: AppMessage): void {
    this.eventBus.publish(message);
  }

  start(): void {
    this.runtimeCoordinator.start();
  }

  pause(): void {
    this.runtimeCoordinator.pause();
  }

  resume(): void {
    this.runtimeCoordinator.resume();
  }

  stop(): void {
    this.runtimeCoordinator.stop();
  }

  update(frameTime: number): void {
    this.runtimeCoordinator.update(frameTime);
  }

  getState(): SystemState {
    return this.stateMachine.getState();
  }
}
