import { writeFileSync, mkdirSync } from "node:fs";

// Spoken by the fridge light at 3 a.m. Setup (six cold dumplings, one
// "just tasting") + reversal (breakfast blames the cat; the light saw
// all six). Concrete leftover, mumbled excuse, named blame, short turn.
const line = "3 a.m. Six cold dumplings, one 'just tasting.' Breakfast blames the cat. I was on. I saw all six.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
