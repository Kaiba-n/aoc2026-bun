const input = await Bun.file("inputs/day03.txt").text();

function parseGrid(input: string): string[][] {
  return input.trim().split("\n").map((line) => [...line.trim()]);
}

function isTree(grid: string[][], r: number, c: number): boolean {
  return r >= 0 && c >= 0 && r < grid.length && c < grid[0].length && grid[r][c] === "#";
}

function part1(input: string): number {
  const grid = parseGrid(input);
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!isTree(grid, r, c)) continue;
      for (let s = 1; r + s < rows && c + s < cols; s++) {
        if (isTree(grid, r, c + s) && isTree(grid, r + s, c) && isTree(grid, r + s, c + s)) {
          count++;
        }
      }
    }
  }

  return count;
}

function part2(input: string): number {
  const grid = parseGrid(input);
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!isTree(grid, r, c)) continue;
      for (let a = 0; a < rows; a++) {
        for (let b = 1; b < cols; b++) {
          if (
            isTree(grid, r + a, c + b) &&
            isTree(grid, r + a + b, c + b - a) &&
            isTree(grid, r + b, c - a)
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));