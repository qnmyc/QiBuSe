import { Message } from "./Message.js";

export interface MessageReceiver {
  receive(message: Message): void;
}
