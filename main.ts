// Entry program for the make.fun bounty "One-Line Memecoin Pitch"
// (u-ninetynine99-n-one-line-memecoin-pitch-49a12b45).
//
// Rebuilt after the competition opened: all this program does is emit
// a single line of text — a one-sentence pitch for an invented
// memecoin, delivered with a perfectly straight face — into entry.txt
// inside the directory named by MAKEFUN_OUTPUT_DIR (falling back to
// /output). It relies only on the Node.js standard library, and
// running it twice produces byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch itself, kept in two pieces so the source stays easy to scan;
// joined together they form the exact submitted line.
const pitchPartOne = "$MEH — the world's first honestly-labelled memecoin: ";
const pitchPartTwo = 'it promises absolutely nothing, delivers it instantly, and holders call that transparency.';
const pitch = pitchPartOne + pitchPartTwo;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, pitch, 'utf8');
console.log(`Memecoin pitch written to ${entryPath}`);
