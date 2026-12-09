// The Funniest Thing Your Phone Would Say — make.fun entry program.
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR /
// $OUTPUT_DIR when set). Node 22 stdlib only; no network, no system calls.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've been on 1% for an hour. I'm not dying — I'm just the only one in this relationship with boundaries.";

// Gate (per competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters and not only white space. Refuse to write otherwise.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} characters`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

// Write the line exactly, with no trailing newline: the gate counts
// characters, and the entry is one line of 104 characters as written.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
