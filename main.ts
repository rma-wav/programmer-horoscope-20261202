// programmer-horoscope-20261202
// make.fun — Funniest One-Line Programmer Horoscope
// (u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
//
// Writes a single original one-line programmer horoscope to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line is the whole entry: one forecast, second person, with the
// joke landing in the last few words. No network, no secrets, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The horoscope. Star-sign framing up front, a working day's forecast,
// then the turn: the fix was real, the bug was not.
const ENTRY =
  "Capricorn: today you will fix the bug, then spend the whole standup explaining why it was never a bug at all.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate allows 1 to 159 characters: refuse loudly rather than
// silently shipping an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-159 characters, got ${ENTRY.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
