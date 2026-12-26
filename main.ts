// One Detail That Lies — submission for u-jackxyz72-one-image-prompt-that-always-works-5bffd438.
// A reusable prompt anchored by one deliberately incongruous detail.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = '[subject], caught mid-action, one small detail wrong on purpose, warm window light, shallow depth, no text, square crop';

const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
