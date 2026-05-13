import { InputManager } from "../input/InputManager.js";
import { PhysicsWorld } from "../physics/world/PhysicsWorld.js";
import { PresetManager } from "../presets/PresetManager.js";
import { RenderManager } from "../rendering/RenderManager.js";
import { ExperimentState } from "./ExperimentState.js";
import { Message } from "./Message.js";
import { MessageReceiver } from "./MessageReceiver.js";
import { MessageTypes } from "./MessageTypes.js";
import { SystemState } from "./SystemState.js";

export interface ModuleReferences {
  physicsWorld?: PhysicsWorld;
  renderManager?: RenderManager;
  inputManager?: InputManager;
  presetManager?: PresetManager;
}

export class GlobalManager {
  private static instance: GlobalManager | undefined;

  private readonly receivers = new Map<string, Set<MessageReceiver>>();
  private systemState = SystemState.Idle;
  private experimentState = ExperimentState.Normal;
  private modules: ModuleReferences = {};

  private constructor() {}

  static getInstance(): GlobalManager {
    if (!GlobalManager.instance) {
      GlobalManager.instance = new GlobalManager();
    }

    return GlobalManager.instance;
  }

  registerModuleReferences(modules: ModuleReferences): void {
    this.modules = { ...this.modules, ...modules };
  }

  initialize(): void {
    this.registerDefaultReceivers();
  }

  registerReceiver(messageType: string, receiver: MessageReceiver): void {
    const receivers = this.receivers.get(messageType) ?? new Set<MessageReceiver>();
    receivers.add(receiver);
    this.receivers.set(messageType, receivers);
  }

  unregisterReceiver(messageType: string, receiver: MessageReceiver): void {
    this.receivers.get(messageType)?.delete(receiver);
  }

  dispatch(message: Message): void {
    if (message.type === MessageTypes.SetSystemState) {
      this.setSystemState(message.data as SystemState);
      return;
    }

    if (message.type === MessageTypes.ExperimentStateChanged) {
      this.setExperimentState(message.data as ExperimentState);
    }

    const receivers = this.receivers.get(message.type);
    receivers?.forEach((receiver) => receiver.receive(message));
  }

  update(frameTime: number): void {
    if (this.systemState !== SystemState.Running) {
      return;
    }

    this.modules.physicsWorld?.update(frameTime);

    const snapshot = this.modules.physicsWorld?.createRenderSnapshot();
    if (snapshot) {
      this.modules.renderManager?.updateSnapshot(snapshot);
    }
  }

  getSystemState(): SystemState {
    return this.systemState;
  }

  getExperimentState(): ExperimentState {
    return this.experimentState;
  }

  setSystemState(state: SystemState): void {
    this.systemState = state;
  }

  setExperimentState(state: ExperimentState): void {
    this.experimentState = state;
  }

  canModifyExperiment(): boolean {
    return this.systemState === SystemState.Idle || this.systemState === SystemState.Paused;
  }

  private registerDefaultReceivers(): void {
    const { physicsWorld, renderManager, inputManager, presetManager } = this.modules;

    if (physicsWorld) {
      this.registerReceiver(MessageTypes.SetMagneticField, physicsWorld);
      this.registerReceiver(MessageTypes.SetElectricField, physicsWorld);
      this.registerReceiver(MessageTypes.AddParticle, physicsWorld);
      this.registerReceiver(MessageTypes.ResetPhysics, physicsWorld);
    }

    if (renderManager) {
      this.registerReceiver(MessageTypes.RenderSnapshotUpdated, renderManager);
    }

    if (inputManager) {
      this.registerReceiver(MessageTypes.InputChanged, inputManager);
    }

    if (presetManager) {
      this.registerReceiver(MessageTypes.LoadPreset, presetManager);
    }
  }
}
