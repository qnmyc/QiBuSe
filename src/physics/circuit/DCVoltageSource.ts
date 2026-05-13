import { CircuitElement } from "./CircuitElement.js";

export class DCVoltageSource extends CircuitElement {
  constructor(
    nodeA: number,
    nodeB: number,
    public emf: number,
    name = "",
  ) {
    super(nodeA, nodeB, name);
  }

  getCurrent(): number {
    return 0;
  }

  isSource(): boolean {
    return true;
  }

  getEMF(): number {
    return this.emf;
  }

  setEMF(emf: number): void {
    this.emf = emf;
  }
}
