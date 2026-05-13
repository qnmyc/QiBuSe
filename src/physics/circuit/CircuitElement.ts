export abstract class CircuitElement {
  constructor(
    public readonly nodeA: number,
    public readonly nodeB: number,
    public readonly name = "",
  ) {}

  abstract getCurrent(voltageAcross: number): number;

  isSource(): boolean {
    return false;
  }

  getEMF(): number {
    return 0;
  }
}
