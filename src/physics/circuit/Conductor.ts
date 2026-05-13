import { CircuitElement } from "./CircuitElement.js";

export class Conductor extends CircuitElement {
  getCurrent(voltageAcross: number): number {
    if (Math.abs(voltageAcross) > 1e-9) {
      throw new Error("Ideal conductor cannot have a voltage drop.");
    }

    return 0;
  }
}
