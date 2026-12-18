// One Line: The Worst Advice You Ever Actually Followed — one-line entry for make.fun.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets it to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const line =
  'Dad said "never pay for what you can do yourself" — three weekends, two flooded bathrooms, and my plumber charges a frequent-flooder fee.';

if (line.length === 0 || line.length > LIMIT || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-${LIMIT} characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
console.log(line);
