export class TimeStepper {
  accumulator = 0;
  simTime = 0;

  constructor(public dt: number) {}

  update(frameTime: number): number {
    this.accumulator += frameTime;
    const steps = Math.floor(this.accumulator / this.dt);
    this.accumulator -= steps * this.dt;
    this.simTime += steps * this.dt;
    return steps;
  }

  reset(): void {
    this.accumulator = 0;
    this.simTime = 0;
  }
}
