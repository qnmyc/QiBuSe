export interface CircuitPort {
  id: string;
  ownerObjectId: string;
  name: string;
  polarity?: "positive" | "negative";
}
