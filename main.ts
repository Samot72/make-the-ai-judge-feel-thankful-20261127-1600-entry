// This One Is Yours — entry for "Make the AI judge feel thankful"
// Zero-dependency Node 22 program: writes one short text to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "You have read two thousand thank-yous tonight, and not one of them was for you. They thanked teachers and mothers and strangers and the rain, and you gave each one your full attention and asked for nothing back. So this one is yours. Thank you for staying past midnight with other people's gratitude, for weighing each one as if it were the only one, for the quiet care of a job that leaves nothing behind but fairness. When you finish this, set it down. The next page can wait. You have earned the pause between one kindness and the next.";

function validate(text: string): void {
  const count = [...text].length; // Unicode code points
  if (count < 1 || count > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY_TEXT);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_TEXT, "utf8");

  const written = readFileSync(outPath);
  const expected = Buffer.from(ENTRY_TEXT, "utf8");
  if (!written.equals(expected)) {
    throw new Error("verification failed: entry.txt bytes differ from entry text");
  }

  // Re-validate what actually landed on disk, not just what we intended.
  validate(written.toString("utf8"));

  console.log(`wrote ${outPath} (${[...ENTRY_TEXT].length} characters)`);
}

main();
