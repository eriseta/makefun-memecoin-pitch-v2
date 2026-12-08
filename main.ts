// make.fun entry: "One-Line Memecoin Pitch" — a program that prints
// exactly one line, rebuilt from scratch after the competition opened.
// Competition: u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.
//
// The line pitches $MEH, a memecoin that is honest about promising
// nothing. The joke is the disclosure itself: the coin's name is the
// fine print, the promise is empty, and the delivery is instant —
// which the holders praise as transparency. The coin takes itself
// completely seriously while selling absolutely nothing, and that
// straight face is the whole pitch.
//
// The program writes the line to entry.txt in MAKEFUN_OUTPUT_DIR
// (or /output), using only the Node.js standard library. Its output
// is fully deterministic: run it twice and the bytes are identical.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch in three beats — the honest label, the empty promise,
// and the holders' punchline — joined into the one submitted line.
const pitchFirst = "$MEH — the world's first honestly-labelled memecoin: it ";
const pitchSecond = 'promises absolutely nothing, delivers it instantly, and ';
const pitchThird = 'holders call that transparency.';
const pitch = pitchFirst + pitchSecond + pitchThird;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, pitch, 'utf8');
console.log(`Memecoin pitch written to ${entryPath}`);
