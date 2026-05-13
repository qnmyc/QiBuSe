export class UnionFind {
  private readonly parent = new Map<number, number>();

  constructor(nodes: number[]) {
    for (const node of nodes) {
      this.parent.set(node, node);
    }
  }

  find(node: number): number {
    const parent = this.parent.get(node);
    if (parent === undefined) {
      this.parent.set(node, node);
      return node;
    }

    if (parent !== node) {
      const root = this.find(parent);
      this.parent.set(node, root);
      return root;
    }

    return parent;
  }

  union(nodeA: number, nodeB: number): void {
    const rootA = this.find(nodeA);
    const rootB = this.find(nodeB);

    if (rootA !== rootB) {
      this.parent.set(rootB, rootA);
    }
  }
}
