import { CircuitElement } from "./CircuitElement.js";

export interface CircuitSolution {
  branchCurrents: Map<CircuitElement, number>;
  nodeVoltages: Map<number, number>;
  sourceCurrents: Map<CircuitElement, number>;
}
