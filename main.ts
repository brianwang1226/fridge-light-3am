import { writeFileSync, mkdirSync } from "node:fs";

// Spoken by the fridge light at 3 a.m. Setup (six cold dumplings, one
// "just tasting") + reversal (breakfast blames the cat; the light saw
// all six). Concrete leftover, mumbled excuse, named blame, short turn.
const line = "3 a.m. Six cold dumplings, one 'just tasting.' Breakfast blames the cat. I was on. I saw all six.";

// Guard: the judge reads /output/entry.txt (1-160 chars). Fail loudly
// instead of submitting an empty or over-long line.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${line.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
