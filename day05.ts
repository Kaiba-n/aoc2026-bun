const input = await Bun.file("inputs/day05.txt").text();

type Button =
  | { kind: "append"; a: string }
  | { kind: "mul"; a: number }
  | { kind: "div"; a: number }
  | { kind: "replace"; a: string; b: string }
  | { kind: "oct" }
  | { kind: "bksp" };

function parseButton(token: string): Button {
  const inner = token.slice(1, -1);
  if (inner === "oct") return { kind: "oct" };
  if (inner === "bksp") return { kind: "bksp" };
  if (inner.startsWith("*")) return { kind: "mul", a: Number(inner.slice(1)) };
  if (inner.startsWith("/")) return { kind: "div", a: Number(inner.slice(1)) };
  if (inner.includes("->")) {
    const [a, b] = inner.split("->");
    return { kind: "replace", a, b };
  }
  return { kind: "append", a: inner };
}

function parseButtons(input: string): Button[] {
  return input.trim().split(/\s+/).map(parseButton);
}

function press(value: number, button: Button): number {
  const s = String(value);
  switch (button.kind) {
    case "append":
      return value === 0 ? Number(button.a) : Number(s + button.a);
    case "mul":
      return value * button.a;
    case "div":
      return Math.floor(value / button.a);
    case "replace":
      return Number(s.replaceAll(button.a, button.b));
    case "oct":
      return Number(value.toString(8));
    case "bksp":
      return s.length === 1 ? 0 : Number(s.slice(0, -1));
  }
}

function pressCapped(value: number, button: Button): number {
  const result = press(value, button);
  return result > 9999 ? value : result;
}

function explore(
  buttons: Button[],
  step: (value: number, button: Button) => number,
  maxPresses = Infinity,
): Set<number> {
  const reached = new Set([0]);
  let frontier = [0];

  for (let i = 0; i < maxPresses && frontier.length > 0; i++) {
    const next: number[] = [];
    for (const value of frontier) {
      for (const button of buttons) {
        const result = step(value, button);
        if (!reached.has(result)) {
          reached.add(result);
          next.push(result);
        }
      }
    }
    frontier = next;
  }

  return reached;
}

function sum(values: Set<number>): number {
  let total = 0;
  for (const v of values) total += v;
  return total;
}

function part1(input: string): number {
  return sum(explore(parseButtons(input), press, 3));
}

function part2(input: string): number {
  return sum(explore(parseButtons(input), pressCapped));
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));