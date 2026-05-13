export class LinearSolver {
  static solve(matrix: number[][], rhs: number[]): number[] {
    const size = rhs.length;
    const augmented = matrix.map((row, rowIndex) => [...row, rhs[rowIndex]]);

    for (let pivot = 0; pivot < size; pivot += 1) {
      let bestRow = pivot;

      for (let row = pivot + 1; row < size; row += 1) {
        if (Math.abs(augmented[row][pivot]) > Math.abs(augmented[bestRow][pivot])) {
          bestRow = row;
        }
      }

      if (Math.abs(augmented[bestRow][pivot]) < 1e-12) {
        throw new Error("Circuit equation matrix is singular.");
      }

      [augmented[pivot], augmented[bestRow]] = [augmented[bestRow], augmented[pivot]];

      const pivotValue = augmented[pivot][pivot];
      for (let column = pivot; column <= size; column += 1) {
        augmented[pivot][column] /= pivotValue;
      }

      for (let row = 0; row < size; row += 1) {
        if (row === pivot) {
          continue;
        }

        const factor = augmented[row][pivot];
        for (let column = pivot; column <= size; column += 1) {
          augmented[row][column] -= factor * augmented[pivot][column];
        }
      }
    }

    return augmented.map((row) => row[size]);
  }
}
