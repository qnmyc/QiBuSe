import { Message } from "../global/Message.js";
import { MessageReceiver } from "../global/MessageReceiver.js";
import { PhysicsRenderSnapshot } from "../physics/world/PhysicsRenderSnapshot.js";

export class RenderManager implements MessageReceiver {
  private snapshot: PhysicsRenderSnapshot | undefined;

  receive(message: Message): void {
    if (message.data && typeof message.data === "object") {
      this.snapshot = message.data as PhysicsRenderSnapshot;
    }
  }

  updateSnapshot(snapshot: PhysicsRenderSnapshot): void {
    this.snapshot = snapshot;
  }

  getSnapshot(): PhysicsRenderSnapshot | undefined {
    return this.snapshot;
  }
}
