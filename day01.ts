const input = await Bun.file("inputs/day01.txt").text();

function countNumbers(input: string): Map<number, number> {
  const counts = new Map<number, number>();
  for (const line of input.trim().split("\n")) {
    const n = Number(line.trim());
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  return counts;
}

function part1(input: string): number {
  const counts = countNumbers(input);
  const pairs = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return pairs
    .slice(0, 3)
    .map(([num, _count]) => num)
    .reduce((a, b) => a * b, 1);
}

function part2(input: string): number {
  const counts = countNumbers(input);
  const pairs = [...counts.entries()].sort((a, b) => a[1] - b[1]);
  return pairs
    .slice(0, 3)
    .map(([num, _count]) => num)
    .reduce((a, b) => a * b, 1);
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));