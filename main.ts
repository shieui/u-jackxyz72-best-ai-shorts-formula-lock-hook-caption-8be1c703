import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A compact, repeatable AI Shorts formula, written fresh for this entry.
// Hook lock: the first two seconds (alarm, balance up, spoken line, open
// loop). Caption lock: word-by-word bold white, money and numbers in yellow,
// placed low. Retention lock: a second-by-second beat map with re-hooks and
// an ending that asks tomorrow's question. Applied beat by beat to the
// example Short "I Let My AI Farm a Testnet While I Slept".
const FORMULA =
  "0-2s: alarm 6am, balance up; VO 'My AI earned as I slept.' Loop: how? Caps word-by-word bold white, yellow $/nums, bottom. Beats 2-10: 02:00/03:30/05:00; 10-18 failure; 18-26 balance; 26-30 next Q. Rehook 10s,18s. CapCut+11Labs 1080x1920/30fps. Series: same locks, new result.";

// RULES.txt gate: /output/entry.txt must be 1-280 characters.
const MAX_CHARS = 280;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outputDir, "entry.txt");

if (FORMULA.trim().length === 0) {
  throw new Error("entry formula is empty");
}
if (FORMULA.length > MAX_CHARS) {
  throw new Error(
    `entry formula is ${FORMULA.length} characters, over the ${MAX_CHARS}-character cap`,
  );
}
if (/[\r\n]/.test(FORMULA)) {
  throw new Error("entry formula must be a single line");
}
// The formula must carry all three locks plus the series carry-over.
for (const part of ["0-2s", "Caps", "Beats", "Rehook", "Series"]) {
  if (!FORMULA.includes(part)) {
    throw new Error(`entry formula is missing its ${part} lock`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== FORMULA) {
  throw new Error(
    "verification failed: entry.txt does not match the formula byte-for-byte",
  );
}
console.log(`wrote ${FORMULA.length}-character entry to ${outPath}`);
