import { SceneSnapshot } from "../scene/SceneSnapshot.js";
import { PickRequest } from "./PickRequest.js";
import { PickResult } from "./PickResult.js";
import { SpatialQuery } from "./SpatialQuery.js";

export class PickingService {
  constructor(private readonly spatialQuery: SpatialQuery) {}

  pick(request: PickRequest, sceneSnapshot: SceneSnapshot): PickResult {
    const worldPoint = {
      x: request.screenX,
      y: request.screenY,
      z: 0,
    };

    this.spatialQuery.setItems(
      sceneSnapshot.document.objects.map((object) => ({
        id: object.id,
        position: object.transform.position,
        radius: 16,
      })),
    );

    const nearest = this.spatialQuery.findNearest(worldPoint, 16);
    if (!nearest) {
      return {};
    }

    return {
      objectId: nearest.id,
      hitPosition: nearest.position,
    };
  }
}
