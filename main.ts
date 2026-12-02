import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans:
// one warning label for the box of a human being. A single plain-text
// line, written deterministically to /output/entry.txt.
//
// The line follows the one-liner winners' pattern: a concrete, specific
// human habit up front, then a deadpan reversal in the tail — the
// procrastinator who does the hard chore to dodge the easy one, then
// calls the easy one hard. It stays inside the gate (1-180 chars,
// at most 25 words) and reads exactly like a printed warning label.
const LABEL =
  "WARNING: This human will clean the entire house to avoid one email, then call the email the hard part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
