import { GlobalManager } from "./global/GlobalManager.js";
import { InputManager } from "./input/InputManager.js";
import { PhysicsWorld } from "./physics/world/PhysicsWorld.js";
import { PresetManager } from "./presets/PresetManager.js";
import { RenderManager } from "./rendering/RenderManager.js";

const globalManager = GlobalManager.getInstance();

const physicsWorld = new PhysicsWorld();
const renderManager = new RenderManager();
const inputManager = new InputManager();
const presetManager = new PresetManager();

globalManager.registerModuleReferences({
  physicsWorld,
  renderManager,
  inputManager,
  presetManager,
});

globalManager.initialize();

export { globalManager };
