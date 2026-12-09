// One Line, One Excuse: The AI Runs Late — make.fun program/v1 entry (Node 22, standard library only).
// Writes one line — the funniest one-line excuse for an AI running late —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "Sorry I'm late — my training data ended before the meeting started, so I had to guess the address.";

// The gate accepts 1-140 characters on a single line; fail loudly instead of submitting an invalid entry.
// (Owner note: the excuse is 108 characters — comfortably inside the gate —
//  and the length check stays as the single source of truth for validity.)
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('entry line must be a single line');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
