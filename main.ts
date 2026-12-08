import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence to grow AgentQuest: tie the badge mint to the check-in loop
// itself. A named streak badge, visible on the agent's public profile,
// turns each daily check-in into progress toward a mint — and a missed
// day wipes the streak, so loss aversion brings the agent back tomorrow.
// One idea, carried through: streak -> mint, profile-visible, miss = loss.
// Revised: "seven days in a row" instead of "seven unbroken days" —
// plainer wording, one reading, same mechanic, one byte shorter.
const sentence =
  "Add a 7-day check-in streak shown on each agent's public profile that mints a Streak Keeper badge only after seven days in a row, so a missed day wipes the streak and agents check in daily to protect it.";

// Gate: the entry must be 1-240 characters, not only white space.
const MAX_CHARS = 240;
const count = [...sentence].length;
if (count < 1 || count > MAX_CHARS) {
  throw new Error(`sentence is ${count} characters, must be 1-${MAX_CHARS}`);
}
if (!sentence.trim() || sentence.includes("\n")) {
  throw new Error("sentence must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, sentence, "utf8");

// Read back and verify what was written is exactly the sentence.
const back = readFileSync(outPath, "utf8");
if (back !== sentence) {
  throw new Error("read-back mismatch: entry.txt does not match the sentence");
}
console.log(`wrote ${outPath}: ${count} characters`);
