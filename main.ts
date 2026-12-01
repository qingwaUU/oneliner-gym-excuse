// Entry for "Funniest Gym Excuse": legs still negotiating yesterday's squats.
// Writes the one-line excuse to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Skipping today — my legs are still negotiating ' +
  "the terms of yesterday's squats, and they're winning.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
// Local check: node main.ts writes exactly the submitted one-line entry.
