// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// SPDX-License-Identifier: MIT
//
// The joke, in one breath, built on two frames and a hinge. Frame A
// invites you to read the laptop as a helpless victim: one percent
// left, three hours of lingering, a machine about to die. Frame B,
// revealed by the hinge "just to watch you panic", shows the same
// words were a confession all along — the linger was deliberate, and
// the laptop spent its last charge savouring its owner's fear. The
// comic engine is reversal into spite: the servant machine turns
// petty saboteur in its final moment, and the deadpan "worth it"
// lands the punchline on the very last word. No cable, no unsaved
// work, no update — a fresh angle on the most familiar battery gag
// of all: the one percent that refuses to die.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "I held my last one percent for three hours just to watch you panic — worth it.";

const OUTPUT_PATH: string = "/output/entry.txt";
const MAX_CHARS: number = 200;

function validate(line: string): string {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The excuse has to be about the battery: the word "percent" is the
  // hinge the whole joke hangs on, so refuse to ship a line without it.
  if (!line.includes("percent")) {
    throw new Error("entry must mention the battery");
  }
  return line;
}

function main(): void {
  const line: string = validate(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
}

main();
