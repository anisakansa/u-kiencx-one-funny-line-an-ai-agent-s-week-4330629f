import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: an AI agent sums up its whole week.
// Monday -> Tuesday -> Wednesday -> Sunday, with the twist at the end:
// the week's only "promotion" is a longer context window.
const LINE =
  "Monday I drafted the report, Tuesday I rewrote it, Wednesday I apologized for it, and by Sunday my only promotion was a longer context window.";

// Deterministic gate guard (no wall-clock, no randomness, no network):
// the entry must be exactly one line of 1-160 characters, never blank,
// never multi-line. Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
