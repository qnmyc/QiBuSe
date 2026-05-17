import { createDefaultTransform } from "../../shared/Transform.js";
import { Vec3Data } from "../../shared/Vec3Data.js";
import { ConductorSceneObject } from "./ConductorSceneObject.js";
import { DCVoltageSourceSceneObject } from "./DCVoltageSourceSceneObject.js";
import { MetalBarSceneObject } from "./MetalBarSceneObject.js";
import { ParticleSceneObject } from "./ParticleSceneObject.js";
import { PortRef } from "./PortRef.js";
import { RailSceneObject } from "./RailSceneObject.js";
import { ResistorSceneObject } from "./ResistorSceneObject.js";
import { SceneObjectType } from "./SceneObjectType.js";
import { UniformElectricFieldSceneObject } from "./UniformElectricFieldSceneObject.js";
import { UniformMagneticFieldSceneObject } from "./UniformMagneticFieldSceneObject.js";

export class SceneObjectFactory {
  createParticle(id: string, name = "带电粒子"): ParticleSceneObject {
    return {
      id,
      type: SceneObjectType.Particle,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      mass: 1,
      charge: 1,
      initialVelocity: this.zero(),
    };
  }

  createResistor(id: string, ports: [PortRef, PortRef], resistance = 10, name = "电阻"): ResistorSceneObject {
    return {
      id,
      type: SceneObjectType.Resistor,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      resistance,
      ports,
    };
  }

  createConductor(id: string, ports: [PortRef, PortRef], name = "导线"): ConductorSceneObject {
    return {
      id,
      type: SceneObjectType.Conductor,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      ports,
    };
  }

  createDCVoltageSource(
    id: string,
    ports: [PortRef, PortRef],
    emf = 1.5,
    name = "直流电源",
  ): DCVoltageSourceSceneObject {
    return {
      id,
      type: SceneObjectType.DCVoltageSource,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      emf,
      ports,
    };
  }

  createRail(id: string, name = "导轨"): RailSceneObject {
    return {
      id,
      type: SceneObjectType.Rail,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      startPoint: { x: 0, y: 0, z: 0 },
      endPoint: { x: 1, y: 0, z: 0 },
      barDirection: { x: 0, y: 1, z: 0 },
      barLength: 1,
      railResistance: 0,
      magneticField: { x: 0, y: 0, z: 1 },
    };
  }

  createMetalBar(
    id: string,
    railObjectId: string,
    ports: [PortRef, PortRef],
    name = "金属棒",
  ): MetalBarSceneObject {
    return {
      id,
      type: SceneObjectType.MetalBar,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      railObjectId,
      mass: 1,
      initialVelocity: this.zero(),
      ports,
    };
  }

  createUniformElectricField(id: string, name = "匀强电场"): UniformElectricFieldSceneObject {
    return {
      id,
      type: SceneObjectType.UniformElectricField,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      electricFieldStrength: { x: 1, y: 0, z: 0 },
    };
  }

  createUniformMagneticField(id: string, name = "匀强磁场"): UniformMagneticFieldSceneObject {
    return {
      id,
      type: SceneObjectType.UniformMagneticField,
      name,
      enabled: true,
      transform: createDefaultTransform(),
      magneticFluxDensity: { x: 0, y: 0, z: 1 },
    };
  }

  private zero(): Vec3Data {
    return { x: 0, y: 0, z: 0 };
  }
}
