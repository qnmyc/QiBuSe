import { CircuitEdge } from "./CircuitEdge.js";
import { CircuitNode } from "./CircuitNode.js";
import { CircuitPort } from "./CircuitPort.js";

export interface CircuitTopologyGraph {
  nodes: CircuitNode[];
  ports: CircuitPort[];
  edges: CircuitEdge[];
}
