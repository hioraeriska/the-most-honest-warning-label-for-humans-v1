import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans:
// one warning label for the box of a human being. A single plain-text
// line, written deterministically to /output/entry.txt.
const LABEL =
  "WARNING: This human will clean the entire house to avoid one email, then call the email the hard part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
