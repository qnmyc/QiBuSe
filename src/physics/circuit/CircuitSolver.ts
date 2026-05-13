import { Conductor } from "./Conductor.js";
import { CircuitElement } from "./CircuitElement.js";
import { CircuitSolution } from "./CircuitSolution.js";
import { DCVoltageSource } from "./DCVoltageSource.js";
import { LinearSolver } from "./LinearSolver.js";
import { Resistor } from "./Resistor.js";
import { UnionFind } from "./UnionFind.js";

export class CircuitSolver {
  private lastSolution: CircuitSolution = {
    branchCurrents: new Map<CircuitElement, number>(),
    nodeVoltages: new Map<number, number>(),
    sourceCurrents: new Map<CircuitElement, number>(),
  };

  solve(elements: CircuitElement[]): CircuitSolution {
    if (elements.length === 0) {
      this.lastSolution = {
        branchCurrents: new Map<CircuitElement, number>(),
        nodeVoltages: new Map<number, number>(),
        sourceCurrents: new Map<CircuitElement, number>(),
      };
      return this.lastSolution;
    }

    const rawNodes = this.collectRawNodes(elements);
    const unionFind = new UnionFind(rawNodes);

    for (const element of elements) {
      if (element instanceof Conductor) {
        unionFind.union(element.nodeA, element.nodeB);
      }
    }

    const equivalentNodes = [...new Set(rawNodes.map((node) => unionFind.find(node)))].sort((a, b) => a - b);
    const referenceNode = equivalentNodes[0];
    const voltageIndexByNode = new Map<number, number>();

    for (const node of equivalentNodes) {
      if (node !== referenceNode) {
        voltageIndexByNode.set(node, voltageIndexByNode.size);
      }
    }

    const sources = elements.filter((element): element is DCVoltageSource => element instanceof DCVoltageSource);
    const unknownCount = voltageIndexByNode.size + sources.length;
    const matrix = Array.from({ length: unknownCount }, () => Array(unknownCount).fill(0));
    const rhs = Array(unknownCount).fill(0);

    const addToVoltage = (rawNode: number, columnNode: number, amount: number): void => {
      const row = voltageIndexByNode.get(unionFind.find(rawNode));
      const column = voltageIndexByNode.get(unionFind.find(columnNode));
      if (row !== undefined && column !== undefined) {
        matrix[row][column] += amount;
      }
    };

    for (const element of elements) {
      if (element instanceof Resistor && !(element instanceof Conductor)) {
        const conductance = 1 / element.resistance;
        addToVoltage(element.nodeA, element.nodeA, conductance);
        addToVoltage(element.nodeA, element.nodeB, -conductance);
        addToVoltage(element.nodeB, element.nodeA, -conductance);
        addToVoltage(element.nodeB, element.nodeB, conductance);
      }
    }

    sources.forEach((source, sourceIndex) => {
      const currentIndex = voltageIndexByNode.size + sourceIndex;
      const nodeA = unionFind.find(source.nodeA);
      const nodeB = unionFind.find(source.nodeB);
      const rowA = voltageIndexByNode.get(nodeA);
      const rowB = voltageIndexByNode.get(nodeB);

      if (rowA !== undefined) {
        matrix[rowA][currentIndex] += 1;
      }

      if (rowB !== undefined) {
        matrix[rowB][currentIndex] -= 1;
      }

      if (rowA !== undefined) {
        matrix[currentIndex][rowA] += 1;
      }

      if (rowB !== undefined) {
        matrix[currentIndex][rowB] -= 1;
      }

      rhs[currentIndex] = source.getEMF();
    });

    const solutionVector = unknownCount === 0 ? [] : LinearSolver.solve(matrix, rhs);
    const nodeVoltages = new Map<number, number>();

    for (const rawNode of rawNodes) {
      const equivalentNode = unionFind.find(rawNode);
      const voltageIndex = voltageIndexByNode.get(equivalentNode);
      nodeVoltages.set(rawNode, voltageIndex === undefined ? 0 : solutionVector[voltageIndex]);
    }

    const branchCurrents = new Map<CircuitElement, number>();
    const sourceCurrents = new Map<CircuitElement, number>();

    for (const element of elements) {
      const voltageAcross = (nodeVoltages.get(element.nodeA) ?? 0) - (nodeVoltages.get(element.nodeB) ?? 0);
      if (element instanceof DCVoltageSource) {
        const sourceIndex = sources.indexOf(element);
        const current = solutionVector[voltageIndexByNode.size + sourceIndex] ?? 0;
        branchCurrents.set(element, current);
        sourceCurrents.set(element, current);
      } else if (element instanceof Conductor) {
        branchCurrents.set(element, 0);
      } else {
        branchCurrents.set(element, element.getCurrent(voltageAcross));
      }
    }

    this.lastSolution = { branchCurrents, nodeVoltages, sourceCurrents };
    return this.lastSolution;
  }

  getCurrentThrough(element: CircuitElement): number {
    return this.lastSolution.branchCurrents.get(element) ?? 0;
  }

  private collectRawNodes(elements: CircuitElement[]): number[] {
    return [...new Set(elements.flatMap((element) => [element.nodeA, element.nodeB]))].sort((a, b) => a - b);
  }
}
