import { AppMessage, AppMessageOf, AppMessageType } from "./AppMessage.js";

export type EventHandler<TMessage extends AppMessage = AppMessage> = (message: TMessage) => void;

export class EventBus {
  private readonly handlers = new Map<AppMessageType, Set<EventHandler>>();

  subscribe<TType extends AppMessageType>(
    type: TType,
    handler: EventHandler<AppMessageOf<TType>>,
  ): () => void {
    const handlers = this.handlers.get(type) ?? new Set<EventHandler>();
    handlers.add(handler as EventHandler);
    this.handlers.set(type, handlers);

    return () => this.unsubscribe(type, handler);
  }

  unsubscribe<TType extends AppMessageType>(
    type: TType,
    handler: EventHandler<AppMessageOf<TType>>,
  ): void {
    this.handlers.get(type)?.delete(handler as EventHandler);
  }

  publish(message: AppMessage): void {
    this.handlers.get(message.type)?.forEach((handler) => handler(message));
  }
}
