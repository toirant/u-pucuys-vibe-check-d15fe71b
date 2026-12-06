// main.ts — Vibe Check entry (u-pucuys-vibe-check-d15fe71b).
// One job: build the line, check it twice, file it in /output/entry.txt.
// The grader mounts /output; OUTPUT_DIR only exists so the same file can
// be run locally against a scratch directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildLine } from "./vibe.ts";
import { bouncer } from "./rope.ts";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const line = buildLine();

  // Second count at the door: buildLine already asked the bouncer once.
  bouncer(line);

  // Make the directory if needed, but never remove it: the grader mounts
  // it and runs this program as an unprivileged user.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
  console.log(`wrote ${line.length} chars to ${OUTPUT_FILE}`);
}

try {
  main();
} catch (error) {
  console.error(`vibe check failed: ${(error as Error).message}`);
  process.exit(1);
}
