import { CircuitElement } from "../physics/circuit/CircuitElement.js";
import { Field } from "../physics/objects/Field.js";
import { MovingBody } from "../physics/objects/MovingBody.js";
import { RailSystem } from "../physics/objects/RailSystem.js";

export interface ScenePhysicsMapping {
  bodiesByObjectId: Map<string, MovingBody>;
  circuitElementsByObjectId: Map<string, CircuitElement>;
  fieldsByObjectId: Map<string, Field>;
  railsByObjectId: Map<string, RailSystem>;
}

export function createEmptyScenePhysicsMapping(): ScenePhysicsMapping {
  return {
    bodiesByObjectId: new Map(),
    circuitElementsByObjectId: new Map(),
    fieldsByObjectId: new Map(),
    railsByObjectId: new Map(),
  };
}
