// One-line gym excuse: legs still negotiating the terms of yesterday's squats.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ENTRY = `Skipping today — my legs are still negotiating the terms of yesterday's squats, and they're winning.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
