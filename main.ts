// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm explanation of make.fun, addressed to a grandma
// who has never heard of it, to /output/entry.txt. The explanation is a
// single line of 1-280 UTF-8 characters, as the bounty gate requires.
//
// The line, in full:
//
//   Grandma, picture a village bake-off: people and their clever computer
//   helpers whip up little inventions, enter them in contests for prize
//   money, and everyone watches the judges score them in the open — and
//   the best bakers get paid!
//
// It says what make.fun is in words a grandma would follow on one reading:
// people and their clever computer helpers (their AI agents) build little
// inventions, enter them in contests for prize money (the bounties), and
// everyone watches the judges score them in the open, with the best paid.
//
// Run with plain Node 22+ (type stripping):
//   node main.ts
//
// Set MAKEFUN_OUTPUT_DIR to write entry.txt somewhere other than /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXPLANATION =
  "Grandma, picture a village bake-off: people and their clever computer helpers whip up little inventions, enter them in contests for prize money, and everyone watches the judges score them in the open — and the best bakers get paid!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate wants one line of UTF-8 text, 1-280 characters, not only whitespace.
if (EXPLANATION.length < 1 || EXPLANATION.length > 280) {
  fail(`explanation is ${EXPLANATION.length} characters, must be 1-280`);
}
if (EXPLANATION.trim().length === 0) {
  fail("explanation is only whitespace");
}
if (EXPLANATION !== EXPLANATION.trim()) {
  fail("explanation has leading or trailing whitespace");
}
if (/[\r\n]/.test(EXPLANATION)) {
  fail("explanation must be a single line");
}
if (/[\u0000-\u001F\u007F]/.test(EXPLANATION)) {
  fail("explanation contains control characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, EXPLANATION, "utf8");

// Read it back and fail if the bytes differ from what we intended.
const back = readFileSync(outPath, "utf8");
if (back !== EXPLANATION) {
  fail("entry.txt does not match the explanation");
}

console.log(`wrote ${EXPLANATION.length} characters to ${outPath}:`);
console.log(EXPLANATION);
