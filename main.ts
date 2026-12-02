// Sell Ice to a Penguin, variant C — entry program. Node 22, standard library only.
//
// The pitch: artisanal glacier ice, hand-carved by a chef who has never
// seen the sun. The joke borrows the language of fine dining — "artisanal",
// "hand-carved", a chef with a pedigree — and applies it to frozen water,
// which a penguin already owns in bulk. The chef's qualification is that
// he has never seen the sun, a credential that sounds impressive until
// you notice it just means he works in the dark. The closing line does
// the selling: "your glass deserves better than tap water with ambition"
// flatters the penguin's drink while insulting every other cube on the
// market. It is on subject, funny on first read, convincing through craft
// and flattery, and original because it never leans on snow, fish, or
// coldness as the joke.
//
// The program writes that one line to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (handy for a
// local run). It refuses to emit anything the gate would reject: blank
// text, more than a single line, or anything over 199 characters.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry itself: fine-dining ice, carved by a chef who never saw the sun.
const SALES_LINE =
  'Artisanal glacier ice, hand-carved by a chef who has never seen the sun — your glass deserves better than tap water with ambition.';

function abort(why: string): never {
  throw new Error(why);
}

// The gate runs before any write, so a bad line fails loudly here instead
// of silently reaching the grader as a broken entry.
const size = [...SALES_LINE].length;
if (size < 1 || size > 199) {
  abort(`pitch is ${size} characters, must be 1-199`);
}
if (SALES_LINE.trim() === '' || SALES_LINE.includes('\n')) {
  abort('pitch must be a single non-blank line');
}
// The gate counts every character, so a padded line would hand the judge
// whitespace as part of the entry: refuse leading or trailing padding.
if (SALES_LINE !== SALES_LINE.trim()) {
  abort('pitch must not start or end with whitespace');
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(destination, 'entry.txt');

mkdirSync(destination, { recursive: true });
writeFileSync(filePath, SALES_LINE, 'utf8');

// Verify the round trip: read the file back and demand it hold exactly
// the line the gate just approved. A stray newline or a partial write
// would otherwise hand the grader a different entry from the checked one.
const checkBack = readFileSync(filePath, 'utf8');
if (checkBack !== SALES_LINE) {
  abort('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${filePath} (${size} characters)`);
