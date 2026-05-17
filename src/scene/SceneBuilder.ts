import { Conductor } from "../physics/circuit/Conductor.js";
import { DCVoltageSource } from "../physics/circuit/DCVoltageSource.js";
import { Resistor } from "../physics/circuit/Resistor.js";
import { Vec3 } from "../physics/math/Vec3.js";
import { ChargedParticle } from "../physics/objects/ChargedParticle.js";
import { MetalBar } from "../physics/objects/MetalBar.js";
import { RailSystem } from "../physics/objects/RailSystem.js";
import { UniformElectricField } from "../physics/objects/UniformElectricField.js";
import { UniformMagneticField } from "../physics/objects/UniformMagneticField.js";
import { PhysicsWorld } from "../physics/world/PhysicsWorld.js";
import { Vec3Data } from "../shared/Vec3Data.js";
import { BuildIssue } from "./BuildIssue.js";
import { ProjectDocument } from "./ProjectDocument.js";
import { ProjectDocumentValidator } from "./ProjectDocumentValidator.js";
import { SceneBuildResult } from "./SceneBuildResult.js";
import { createEmptyScenePhysicsMapping } from "./ScenePhysicsMapping.js";
import { MetalBarSceneObject } from "./objects/MetalBarSceneObject.js";
import { ResistorSceneObject } from "./objects/ResistorSceneObject.js";
import { SceneObject } from "./objects/SceneObject.js";
import { SceneObjectType } from "./objects/SceneObjectType.js";
import { TopologyBuilder } from "./topology/TopologyBuilder.js";

export class SceneBuilder {
  private readonly topologyBuilder = new TopologyBuilder();
  private readonly documentValidator = new ProjectDocumentValidator();

  build(document: ProjectDocument): SceneBuildResult {
    const warnings: BuildIssue[] = [];
    const errors: BuildIssue[] = [];
    const mappings = createEmptyScenePhysicsMapping();
    const physicsWorld = new PhysicsWorld();
    errors.push(...this.documentValidator.validate(document));
    const topologyValidation = this.topologyBuilder.validate(document.circuitGraph);

    for (const issue of topologyValidation.issues) {
      warnings.push(issue);
    }

    const nodeMapping = this.topologyBuilder.buildNodeMapping(document.circuitGraph);
    const railsByObjectId = new Map<string, RailSystem>();

    for (const object of document.objects) {
      if (!object.enabled) {
        continue;
      }

      if (object.type === SceneObjectType.Rail) {
        const rail = new RailSystem({
          startPoint: this.toVec3(object.startPoint),
          endPoint: this.toVec3(object.endPoint),
          barDirection: this.toVec3(object.barDirection),
          barLength: object.barLength,
          railResistance: object.railResistance,
          magneticField: this.toVec3(object.magneticField),
        });
        railsByObjectId.set(object.id, rail);
        mappings.railsByObjectId.set(object.id, rail);
        physicsWorld.addRailSystem(rail);
      }
    }

    for (const object of document.objects) {
      if (!object.enabled) {
        continue;
      }

      try {
        this.buildObject(object, physicsWorld, mappings, railsByObjectId, nodeMapping.nodeIdByPortId);
      } catch (error) {
        errors.push({
          code: "OBJECT_BUILD_FAILED",
          message: error instanceof Error ? error.message : "Unknown scene object build failure.",
          targetId: object.id,
        });
      }
    }

    return {
      ok: errors.length === 0,
      physicsWorld: errors.length === 0 ? physicsWorld : undefined,
      warnings,
      errors,
      mappings,
    };
  }

  private buildObject(
    object: SceneObject,
    physicsWorld: PhysicsWorld,
    mappings: ReturnType<typeof createEmptyScenePhysicsMapping>,
    railsByObjectId: Map<string, RailSystem>,
    nodeIdByPortId: Map<string, number>,
  ): void {
    switch (object.type) {
      case SceneObjectType.Particle: {
        const particle = new ChargedParticle({
          name: object.name,
          mass: object.mass,
          charge: object.charge,
          position: this.toVec3(object.transform.position),
          velocity: this.toVec3(object.initialVelocity),
        });
        physicsWorld.addParticle(particle);
        mappings.bodiesByObjectId.set(object.id, particle);
        break;
      }
      case SceneObjectType.Resistor:
        this.buildResistor(object, physicsWorld, mappings, nodeIdByPortId);
        break;
      case SceneObjectType.Conductor: {
        const [nodeA, nodeB] = this.readPortNodes(object.ports, nodeIdByPortId);
        const conductor = new Conductor(nodeA, nodeB, object.name);
        physicsWorld.addCircuitElement(conductor);
        mappings.circuitElementsByObjectId.set(object.id, conductor);
        break;
      }
      case SceneObjectType.DCVoltageSource: {
        const [nodeA, nodeB] = this.readPortNodes(object.ports, nodeIdByPortId);
        const source = new DCVoltageSource(nodeA, nodeB, object.emf, object.name);
        physicsWorld.addCircuitElement(source);
        mappings.circuitElementsByObjectId.set(object.id, source);
        break;
      }
      case SceneObjectType.MetalBar:
        this.buildMetalBar(object, physicsWorld, mappings, railsByObjectId, nodeIdByPortId);
        break;
      case SceneObjectType.UniformElectricField: {
        const field = new UniformElectricField(this.toVec3(object.electricFieldStrength), object.name);
        physicsWorld.addField(field);
        mappings.fieldsByObjectId.set(object.id, field);
        break;
      }
      case SceneObjectType.UniformMagneticField: {
        const field = new UniformMagneticField(this.toVec3(object.magneticFluxDensity), object.name);
        physicsWorld.addField(field);
        mappings.fieldsByObjectId.set(object.id, field);
        break;
      }
      case SceneObjectType.Rail:
        break;
      default:
        object satisfies never;
    }
  }

  private buildResistor(
    object: ResistorSceneObject,
    physicsWorld: PhysicsWorld,
    mappings: ReturnType<typeof createEmptyScenePhysicsMapping>,
    nodeIdByPortId: Map<string, number>,
  ): void {
    const [nodeA, nodeB] = this.readPortNodes(object.ports, nodeIdByPortId);
    const resistor = new Resistor(nodeA, nodeB, object.resistance, object.name);
    physicsWorld.addCircuitElement(resistor);
    mappings.circuitElementsByObjectId.set(object.id, resistor);
  }

  private buildMetalBar(
    object: MetalBarSceneObject,
    physicsWorld: PhysicsWorld,
    mappings: ReturnType<typeof createEmptyScenePhysicsMapping>,
    railsByObjectId: Map<string, RailSystem>,
    nodeIdByPortId: Map<string, number>,
  ): void {
    const rail = railsByObjectId.get(object.railObjectId);
    if (!rail) {
      throw new Error(`Metal bar references an unknown rail: ${object.railObjectId}.`);
    }

    const [nodeA, nodeB] = this.readPortNodes(object.ports, nodeIdByPortId);
    const bar = new MetalBar({
      rail,
      mass: object.mass,
      nodeA,
      nodeB,
      effectiveLength: object.effectiveLength,
      name: object.name,
      position: this.toVec3(object.transform.position),
      velocity: this.toVec3(object.initialVelocity),
    });
    physicsWorld.addMetalBar(bar);
    mappings.bodiesByObjectId.set(object.id, bar);
    mappings.circuitElementsByObjectId.set(object.id, bar.myCircuitElement);
  }

  private readPortNodes(
    ports: [{ portId: string }, { portId: string }],
    nodeIdByPortId: Map<string, number>,
  ): [number, number] {
    const nodeA = nodeIdByPortId.get(ports[0].portId);
    const nodeB = nodeIdByPortId.get(ports[1].portId);
    if (nodeA === undefined || nodeB === undefined) {
      throw new Error(`Circuit object has disconnected ports: ${ports[0].portId}, ${ports[1].portId}.`);
    }

    return [nodeA, nodeB];
  }

  private toVec3(data: Vec3Data): Vec3 {
    return new Vec3(data.x, data.y, data.z);
  }
}
