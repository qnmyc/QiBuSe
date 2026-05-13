export interface PhysicsRenderSnapshot {
  bodies: Array<{
    name: string;
    position: [number, number, number];
    velocity: [number, number, number];
  }>;
  circuitCurrents: Array<{
    name: string;
    current: number;
  }>;
  time: number;
}
