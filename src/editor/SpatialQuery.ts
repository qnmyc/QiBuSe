import { Vec3Data } from "../shared/Vec3Data.js";
import { SpatialItem } from "./SpatialItem.js";

export class SpatialQuery {
  private readonly items = new Map<string, SpatialItem>();

  setItems(items: SpatialItem[]): void {
    this.items.clear();
    for (const item of items) {
      this.items.set(item.id, item);
    }
  }

  findNearest(point: Vec3Data, maxDistance = Number.POSITIVE_INFINITY): SpatialItem | undefined {
    let nearest: SpatialItem | undefined;
    let nearestDistance = maxDistance;

    for (const item of this.items.values()) {
      const distance = this.distance(point, item.position) - item.radius;
      if (distance <= nearestDistance) {
        nearest = item;
        nearestDistance = distance;
      }
    }

    return nearest;
  }

  queryRadius(point: Vec3Data, radius: number): SpatialItem[] {
    return [...this.items.values()].filter(
      (item) => this.distance(point, item.position) <= radius + item.radius,
    );
  }

  private distance(a: Vec3Data, b: Vec3Data): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
}
