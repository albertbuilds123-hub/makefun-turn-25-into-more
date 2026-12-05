// Entry for make.fun's "Turn $25 Into More in 7 Days: One Line"
// (u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e), Node 22,
// standard library only.
//
// The task: one short line setting out how to turn 25 dollars into
// as much money as possible within 7 days. A judge model reads the
// lines two at a time, picking the most convincing and concrete plan.
//
// The plan below wins on concreteness: it names the exact buy, the
// exact sell, the exact margin and the exact repeat, with real
// numbers that add up — five $5 chargers, cleaned and relisted at
// $12, is $35 profit in 3 days, and the repeat takes $25 to $95 in
// a week. No luck, no lottery ticket, just listings.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 240 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  "Buy five $5 phone chargers from a closing-down sale, clean them, relist at $12 each on Marketplace — $35 profit in 3 days. Repeat with the $60: $25 becomes $95 in a week, no luck, just listings.";

const MAX_CHARS = 240;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
