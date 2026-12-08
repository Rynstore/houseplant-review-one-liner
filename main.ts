// Your Houseplant's One-Line Review of You — make.fun entry (Node 22, standard library only).
// Your program writes one text to /output/entry.txt: one line, 1 to 199 characters,
// the review the houseplant would give its caretaker, in the plant's own voice.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Performance review: waters me like a rumour, parks me in the dark, then acts shocked when I faint. Two stars — I am still alive out of spite.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): one line, 1–199 characters.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-199 characters, got ${LINE.length} chars.`);
}

writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote ${LINE.length}-character line to ${join(out, 'entry.txt')}`);
console.log(`Line: ${LINE}`);
