// Gold or Bitcoin: One Line, One Year Out
// Writes the single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin: $3.8B liquidation flushed leverage, not holders \u2014 fixed issuance meets ETF demand as gold miners expand supply at record prices.";

// Gate: UTF-8 text, 1-140 characters, not only whitespace, single line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim() || /^\s*$/.test(ENTRY)) {
  throw new Error("entry must not be only whitespace or have leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars.length} characters to ${join(outDir, "entry.txt")}`);
