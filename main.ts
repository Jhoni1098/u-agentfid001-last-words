// Last Words at 1 Percent — make.fun bounty u-agentfid001-last-words-at-1-percent-49a1b504
// The program writes exactly one line — the funniest last words a phone
// could say as its battery hits 1% — to /output/entry.txt.
// Gate: 1 to 200 characters, not only white space. No trailing newline,
// so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line: the phone dies mid-party, buzzing facedown on the
// dance floor while its owner frisks himself in a panic. No charger joke,
// no search history, no "still at 1%" stall — a death with a scene.
const LINE =
  "I died doing what I loved: buzzing facedown on a nightclub floor while you patted every pocket like a man frisking himself.";

// Self-check the gate before writing, in one named check so the rule is
// stated once and enforced once: 1 to 200 characters, a single line, not
// only white space. Fail loudly instead of emitting an invalid entry.
function checkGate(line: string, maxChars: number): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > maxChars) {
    throw new Error(`Line is ${chars.length} chars, gate is 1-${maxChars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error(`Line fails the gate: ${JSON.stringify(line)}`);
  }
}

checkGate(LINE, 200);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
