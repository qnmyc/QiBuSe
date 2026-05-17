import { BuildIssue } from "./BuildIssue.js";
import { ProjectDocument } from "./ProjectDocument.js";
import { SceneObjectType } from "./objects/SceneObjectType.js";

export class ProjectDocumentValidator {
  validate(document: ProjectDocument): BuildIssue[] {
    const issues: BuildIssue[] = [];

    if (!document.id) {
      issues.push({ code: "PROJECT_ID_MISSING", message: "Project document is missing an id." });
    }

    if (!document.name) {
      issues.push({ code: "PROJECT_NAME_MISSING", message: "Project document is missing a name." });
    }

    const objectIds = new Set<string>();
    for (const object of document.objects) {
      if (objectIds.has(object.id)) {
        issues.push({
          code: "DUPLICATE_OBJECT_ID",
          message: `Duplicate scene object id: ${object.id}.`,
          targetId: object.id,
        });
      }
      objectIds.add(object.id);

      if (!object.name) {
        issues.push({
          code: "OBJECT_NAME_MISSING",
          message: `Scene object is missing a name: ${object.id}.`,
          targetId: object.id,
        });
      }

      switch (object.type) {
        case SceneObjectType.Particle:
          if (object.mass <= 0) {
            issues.push({ code: "INVALID_MASS", message: "Particle mass must be greater than zero.", targetId: object.id });
          }
          break;
        case SceneObjectType.Resistor:
          if (object.resistance <= 0) {
            issues.push({ code: "INVALID_RESISTANCE", message: "Resistance must be greater than zero.", targetId: object.id });
          }
          break;
        case SceneObjectType.Rail:
          if (object.barLength <= 0) {
            issues.push({ code: "INVALID_BAR_LENGTH", message: "Rail bar length must be greater than zero.", targetId: object.id });
          }
          if (object.railResistance < 0) {
            issues.push({ code: "INVALID_RAIL_RESISTANCE", message: "Rail resistance cannot be negative.", targetId: object.id });
          }
          break;
        case SceneObjectType.MetalBar:
          if (object.mass <= 0) {
            issues.push({ code: "INVALID_MASS", message: "Metal bar mass must be greater than zero.", targetId: object.id });
          }
          break;
        default:
          break;
      }
    }

    const nodeIds = new Set<string>();
    for (const node of document.circuitGraph.nodes) {
      if (nodeIds.has(node.id)) {
        issues.push({
          code: "DUPLICATE_CIRCUIT_NODE_ID",
          message: `Duplicate circuit node id: ${node.id}.`,
          targetId: node.id,
        });
      }
      nodeIds.add(node.id);
    }

    const portIds = new Set<string>();
    for (const port of document.circuitGraph.ports) {
      if (portIds.has(port.id)) {
        issues.push({
          code: "DUPLICATE_CIRCUIT_PORT_ID",
          message: `Duplicate circuit port id: ${port.id}.`,
          targetId: port.id,
        });
      }
      portIds.add(port.id);

      if (!objectIds.has(port.ownerObjectId)) {
        issues.push({
          code: "PORT_OWNER_MISSING",
          message: `Circuit port references an unknown scene object: ${port.ownerObjectId}.`,
          targetId: port.id,
        });
      }
    }

    const edgeIds = new Set<string>();
    for (const edge of document.circuitGraph.edges) {
      if (edgeIds.has(edge.id)) {
        issues.push({
          code: "DUPLICATE_CIRCUIT_EDGE_ID",
          message: `Duplicate circuit edge id: ${edge.id}.`,
          targetId: edge.id,
        });
      }
      edgeIds.add(edge.id);

      if (!portIds.has(edge.fromPortId)) {
        issues.push({
          code: "EDGE_PORT_MISSING",
          message: `Circuit edge references an unknown port: ${edge.fromPortId}.`,
          targetId: edge.id,
        });
      }

      if (!nodeIds.has(edge.toNodeId)) {
        issues.push({
          code: "EDGE_NODE_MISSING",
          message: `Circuit edge references an unknown node: ${edge.toNodeId}.`,
          targetId: edge.id,
        });
      }
    }

    return issues;
  }
}
