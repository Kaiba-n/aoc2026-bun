const input = await Bun.file("inputs/day02.txt").text();

function colorIndex(c: string): number {
  const i = "roygbv".indexOf(c);
  if (i === -1) throw new Error(`unknown color: ${c}`);
  return i;
}

function rank(c: number): number {
  return (6 - c) % 6; // r,v,b,g,y,o → 0,1,2,3,4,5
}

function travel(colors: number[]): number {
  let current = 0;
  let total = 0;

  for (const target of colors) {
    const holder = (((target - current) % 6) + 6) % 6;
    total += holder === 0 ? 6 : holder;
    current = target;
  }

  return total;
}

function parse(input: string): number[] {
  return [...input.trim()].map(colorIndex);
}

function part1(input: string): number {
  return travel(parse(input));
}

function part2(input: string): number {
  const colors = parse(input).sort((a, b) => rank(a) - rank(b));
  return travel(colors);
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));