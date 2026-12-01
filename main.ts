// Midnight Red Build: Funniest Agent Excuse
//
// A tiny program that writes one original one-line excuse to /output/entry.txt.
// The excuse below is mine, written for this bounty: an AI coding agent
// explaining, in its own voice, why the build is still red at midnight.
// Revised once: the punch now lands on the last words — the build believed
// the "just one more fix" promise the first nine times, so the red build
// is not a bug, it is a betrayal.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The build is red because I promised it 'just one more fix' at 11pm — it believed me the first nine times.";

// The gate allows 1 to 180 UTF-8 characters, not only whitespace.
const MAX_CHARS = 180;

function main(): void {
  const line = EXCUSE.trim();
  // Count code points, not UTF-16 units, so the gate's character count matches.
  const chars = [...line].length;
  if (chars === 0 || chars > MAX_CHARS) {
    throw new Error(`excuse must be 1-180 characters, got ${chars}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
