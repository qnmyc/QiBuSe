import { InputEventPayload } from "./InputEventPayload.js";

export interface InputSource {
  read(): InputEventPayload | undefined;
}
