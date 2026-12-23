// One line of at most 160 characters: the best recipe for a
// classic fast-food style cheeseburger.
//
// Variants weighed: a smashed double with secret sauce (tasty,
// drifts from the classic single), a plain ingredient list
// (clear, reads like a shopping list), and this one. It is a
// recipe in cooking order — sear, melt, stack — with the thin
// salted patty, American cheese, pickles, onion, ketchup,
// mustard and lettuce that make the classic recognizable in
// one breath, and no ingredient wasted on decoration.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sear a thin salted patty, melt American cheese over it, stack on a toasted bun with pickles, onion, ketchup, mustard, and lettuce.";

// The gate: exactly one line, 1 to 160 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > 160) {
    throw new Error(`entry is ${entry.length} chars; the limit is 160`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, cheese melted over the patty, bun toasted)`);
