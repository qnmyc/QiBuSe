export class Message<TData = unknown> {
  constructor(
    public readonly type: string,
    public readonly data?: TData,
  ) {}
}
