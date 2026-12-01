// The Useless Invention Pitch Tank — entry program.
//
// Writes the pitch, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 200 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The pitch: a machine that sorts socks and returns one per load.
// The joke lands in two beats — the sorter judges you back ("how much
// it dislikes you"), then the punchline makes the job itself pointless
// (one sock per load). Straight face throughout: it reads like a real
// product promise, which is what makes the uselessness funny to a
// pitch-panel investor.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The Automatic Sock Sorter: sorts your socks by colour, size, and how much it dislikes you — and returns exactly one sock per load, guaranteed.";

// The gate only accepts 1 to 200 characters of non-blank UTF-8 text.
// Enforce it here so a bad edit fails loudly instead of shipping
// an entry the scorer lists with 0.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`pitch line is ${LINE.length} chars; the gate wants 1-200`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
