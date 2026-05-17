import { CircuitNodeMapping } from "./CircuitNodeMapping.js";
import { CircuitTopologyGraph } from "./CircuitTopologyGraph.js";
import { TopologyValidationIssue } from "./TopologyValidationIssue.js";
import { TopologyValidationResult } from "./TopologyValidationResult.js";

export class TopologyBuilder {
  validate(graph: CircuitTopologyGraph): TopologyValidationResult {
    const issues: TopologyValidationIssue[] = [];
    const nodeIds = new Set(graph.nodes.map((node) => node.id));
    const portIds = new Set(graph.ports.map((port) => port.id));
    const connectedPorts = new Set<string>();

    for (const edge of graph.edges) {
      if (!portIds.has(edge.fromPortId)) {
        issues.push({
          code: "UNKNOWN_PORT",
          message: `Circuit edge references an unknown port: ${edge.fromPortId}.`,
          targetId: edge.id,
        });
      }

      if (!nodeIds.has(edge.toNodeId)) {
        issues.push({
          code: "UNKNOWN_NODE",
          message: `Circuit edge references an unknown node: ${edge.toNodeId}.`,
          targetId: edge.id,
        });
      }

      if (connectedPorts.has(edge.fromPortId)) {
        issues.push({
          code: "DUPLICATE_PORT_CONNECTION",
          message: `Circuit port is connected more than once: ${edge.fromPortId}.`,
          targetId: edge.fromPortId,
        });
      }

      connectedPorts.add(edge.fromPortId);
    }

    for (const port of graph.ports) {
      if (!connectedPorts.has(port.id)) {
        issues.push({
          code: "FLOATING_PORT",
          message: `Circuit port is not connected: ${port.id}.`,
          targetId: port.id,
        });
      }
    }

    return {
      ok: issues.length === 0,
      issues,
    };
  }

  buildNodeMapping(graph: CircuitTopologyGraph): CircuitNodeMapping {
    const numericNodeBySceneNodeId = new Map<string, number>();
    graph.nodes.forEach((node, index) => numericNodeBySceneNodeId.set(node.id, index));

    const nodeIdByPortId = new Map<string, number>();
    for (const edge of graph.edges) {
      const numericNode = numericNodeBySceneNodeId.get(edge.toNodeId);
      if (numericNode !== undefined) {
        nodeIdByPortId.set(edge.fromPortId, numericNode);
      }
    }

    return {
      nodeIdByPortId,
      numericNodeBySceneNodeId,
    };
  }
}
