const input = await Bun.file("inputs/day04.txt").text();

function works(chars: string[], p: number): boolean {
  const slots: string[] = new Array(p).fill("?");

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === "?") continue;
    const slot = i % p;
    if (slots[slot] === "?") {
      slots[slot] = c;
    } else if (slots[slot] !== c) {
      return false;
    }
  }

  return true;
}

function minInstructions(chars: string[]): number {
  for (let p = 1; p <= chars.length; p++) {
    if (works(chars, p)) return p;
  }
  return chars.length;
}

function part1(input: string): number {
  let total = 0;
  for (const line of input.trim().split("\n")) {
    total += minInstructions([...line.trim()]);
  }
  return total;
}

function part2(input: string): number {
  const chars = [...input.replace(/\s/g, "")]; // remove all whitespace, including newlines
  return minInstructions(chars);
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));