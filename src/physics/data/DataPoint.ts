export class DataPoint {
  constructor(
    public readonly time: number,
    public readonly values: Record<string, number>,
  ) {}
}
