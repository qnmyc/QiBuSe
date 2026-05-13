export const MessageTypes = {
  AddParticle: "ADD_PARTICLE",
  ExperimentStateChanged: "EXP_STATE_CHANGED",
  InputChanged: "INPUT_CHANGED",
  LoadPreset: "LOAD_PRESET",
  RenderSnapshotUpdated: "RENDER_SNAPSHOT_UPDATED",
  ResetPhysics: "RESET_PHYSICS",
  SetElectricField: "SET_E",
  SetMagneticField: "SET_B",
  SetSystemState: "SET_SYSTEM_STATE",
} as const;

export type MessageType = (typeof MessageTypes)[keyof typeof MessageTypes];
