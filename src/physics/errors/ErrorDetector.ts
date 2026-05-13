import { ExperimentState } from "../../global/ExperimentState.js";
import { CircuitElement } from "../circuit/CircuitElement.js";
import { Conductor } from "../circuit/Conductor.js";
import { DCVoltageSource } from "../circuit/DCVoltageSource.js";
import { UnionFind } from "../circuit/UnionFind.js";
import { MetalBar } from "../objects/MetalBar.js";

export class ErrorDetector {
  static checkCircuit(elements: CircuitElement[]): ExperimentState {
    if (elements.length === 0) {
      return ExperimentState.CircuitOpen;
    }

    const nodes = [...new Set(elements.flatMap((element) => [element.nodeA, element.nodeB]))];
    const unionFind = new UnionFind(nodes);

    for (const element of elements) {
      if (element instanceof Conductor) {
        unionFind.union(element.nodeA, element.nodeB);
      }
    }

    for (const element of elements) {
      if (element instanceof DCVoltageSource && unionFind.find(element.nodeA) === unionFind.find(element.nodeB)) {
        return ExperimentState.CircuitShort;
      }
    }

    const graph = new Map<number, Set<number>>();
    for (const node of nodes) {
      graph.set(node, new Set<number>());
    }

    for (const element of elements) {
      graph.get(element.nodeA)?.add(element.nodeB);
      graph.get(element.nodeB)?.add(element.nodeA);
    }

    const visited = new Set<number>();
    const stack = [nodes[0]];

    while (stack.length > 0) {
      const node = stack.pop();
      if (node === undefined || visited.has(node)) {
        continue;
      }

      visited.add(node);
      graph.get(node)?.forEach((next) => stack.push(next));
    }

    return visited.size === nodes.length ? ExperimentState.Normal : ExperimentState.CircuitOpen;
  }

  static checkMetalBarOnRail(bar: MetalBar): ExperimentState {
    return bar.onRail ? ExperimentState.Normal : ExperimentState.MetalBarOffRail;
  }
}
