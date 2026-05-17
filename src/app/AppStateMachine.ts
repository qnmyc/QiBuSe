import { SystemState } from "./SystemState.js";

export class AppStateMachine {
  private state = SystemState.Idle;

  getState(): SystemState {
    return this.state;
  }

  canTransitionTo(nextState: SystemState): boolean {
    return this.allowedNextStates(this.state).includes(nextState);
  }

  transitionTo(nextState: SystemState): SystemState {
    if (!this.canTransitionTo(nextState)) {
      throw new Error(`Invalid system state transition: ${this.state} -> ${nextState}.`);
    }

    this.state = nextState;
    return this.state;
  }

  force(nextState: SystemState): SystemState {
    this.state = nextState;
    return this.state;
  }

  private allowedNextStates(state: SystemState): SystemState[] {
    switch (state) {
      case SystemState.Idle:
        return [SystemState.Editing, SystemState.Error];
      case SystemState.Editing:
        return [SystemState.Building, SystemState.Error];
      case SystemState.Building:
        return [SystemState.Running, SystemState.Editing, SystemState.Error];
      case SystemState.Running:
        return [SystemState.Paused, SystemState.Editing, SystemState.Error];
      case SystemState.Paused:
        return [SystemState.Running, SystemState.Editing, SystemState.Error];
      case SystemState.Error:
        return [SystemState.Editing, SystemState.Idle];
      default:
        return [];
    }
  }
}
