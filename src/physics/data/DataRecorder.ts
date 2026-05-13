import { DataPoint } from "./DataPoint.js";

export class DataRecorder {
  private readonly points: DataPoint[] = [];

  record(time: number, values: Record<string, number>): void {
    this.points.push(new DataPoint(time, { ...values }));
  }

  getSeries(key: string): number[] {
    return this.points
      .map((point) => point.values[key])
      .filter((value): value is number => value !== undefined);
  }

  clear(): void {
    this.points.length = 0;
  }

  size(): number {
    return this.points.length;
  }

  getAll(): readonly DataPoint[] {
    return this.points;
  }
}
