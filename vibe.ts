// vibe.ts — assembles the one sentence this repo files as its vibe.
// Every clause names something real in this repo: main.ts, the bouncer
// in rope.ts, the 199-character limit, and entry.txt.

import { bouncer } from "./rope.ts";

const CLAUSES = [
  "main.ts writes one sentence,",
  "a bouncer counts it to 199 twice,",
  "and entry.txt files it as the vibe",
  "of a repo that only ever says one thing.",
];

export function buildLine(): string {
  const line = CLAUSES.join(" ");
  // First count at the door: main.ts asks the bouncer again before writing.
  bouncer(line);
  return line;
}
