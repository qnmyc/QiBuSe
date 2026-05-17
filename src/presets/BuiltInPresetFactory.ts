import { createEmptyProjectDocument } from "../scene/ProjectDocument.js";
import { PresetDefinition } from "./PresetDefinition.js";

export class BuiltInPresetFactory {
  createAll(): PresetDefinition[] {
    return [
      this.createTeachingCase("mass-spectrometer", "质谱仪"),
      this.createTeachingCase("velocity-selector", "速度选择器"),
      this.createTeachingCase("cyclotron", "回旋加速器"),
      this.createTeachingCase("single-rail-generator", "单杆平直滑轨发电机"),
      this.createTeachingCase("single-rail-motor", "单杆平直滑轨电动机"),
    ];
  }

  private createTeachingCase(id: string, name: string): PresetDefinition {
    return {
      schemaVersion: 1,
      id,
      name,
      kind: "teachingCase",
      description: `${name} 的场景模板占位，等待具体对象参数设计后补全。`,
      project: createEmptyProjectDocument(name),
    };
  }
}
