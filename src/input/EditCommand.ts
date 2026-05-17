import { SceneObject, SceneObjectPatch } from "../scene/objects/SceneObject.js";

export type EditCommand =
  | { type: "ADD_OBJECT"; object: SceneObject }
  | { type: "UPDATE_OBJECT"; patch: SceneObjectPatch }
  | { type: "REMOVE_OBJECT"; id: string }
  | { type: "SELECT_OBJECT"; id: string }
  | { type: "CLEAR_SELECTION" };
