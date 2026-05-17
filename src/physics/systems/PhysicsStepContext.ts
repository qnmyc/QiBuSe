import { CircuitElement } from "../circuit/CircuitElement.js";
import { CircuitSolver } from "../circuit/CircuitSolver.js";
import { DataRecorder } from "../data/DataRecorder.js";
import { Field } from "../objects/Field.js";
import { MetalBar } from "../objects/MetalBar.js";
import { MovingBody } from "../objects/MovingBody.js";

export interface PhysicsStepContext {
  bodies: MovingBody[];
  metalBars: MetalBar[];
  fields: Field[];
  circuitElements: CircuitElement[];
  circuitSolver: CircuitSolver;
  dataRecorder: DataRecorder;
  dt: number;
  time: number;
  shared: Map<string, unknown>;
}
