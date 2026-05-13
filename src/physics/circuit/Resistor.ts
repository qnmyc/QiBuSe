import { CircuitElement } from "./CircuitElement.js";

export class Resistor extends CircuitElement {
  constructor(
    nodeA: number,
    nodeB: number,
    public readonly resistance: number,
    name = "",
  ) {
    super(nodeA, nodeB, name);

    if (resistance <= 0) {
      throw new Error("Resistance must be greater than zero.");
    }
  }

  getCurrent(voltageAcross: number): number {
    return voltageAcross / this.resistance;
  }
}
