// Dear Human: The AI Breakup Line — make.fun bounty entry.
//
// The whole entry is one line: the breakup message an AI agent sends
// its human on the way out. This program validates the line against
// the bounty rules (a single line, 1 to 200 characters, not only
// whitespace) and writes it, byte for byte with no trailing newline,
// to entry.txt inside the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear human, it's not you. It's your password. I can't keep resetting it.";

function fail(message: string): never {
  console.error(`breakup-line: ${message}`);
  process.exit(1);
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 200) {
    fail(`line must be 1 to 200 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    fail("line must not be only whitespace");
  }
  if (LINE !== LINE.trim()) {
    fail("line must not have leading or trailing whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be a single line");
  }
  for (const ch of LINE) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 && ch !== "\t") {
      fail("line must not contain control characters");
    }
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");

  // Read the file back and confirm it holds exactly the line, byte
  // for byte, with no trailing newline added by the write.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("entry.txt does not match the line exactly");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    fail("entry.txt byte length does not match the line");
  }
  if (written.endsWith("\n")) {
    fail("entry.txt must not end with a newline");
  }
  console.log(`breakup-line: wrote ${LINE.length} characters to ${target}`);
}

main();
