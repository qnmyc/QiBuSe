import { Message } from "../global/Message.js";
import { MessageReceiver } from "../global/MessageReceiver.js";
import { InputEventPayload } from "./InputEventPayload.js";
import { InputSource } from "./InputSource.js";

export class InputManager implements MessageReceiver {
  private readonly sources: InputSource[] = [];

  receive(message: Message): void {
    const payload = message.data as InputEventPayload | undefined;
    if (payload) {
      this.handleInput(payload);
    }
  }

  registerSource(source: InputSource): void {
    this.sources.push(source);
  }

  getSources(): readonly InputSource[] {
    return this.sources;
  }

  private handleInput(_payload: InputEventPayload): void {
    // Reserved for translating browser input into global messages.
  }
}
