// The Deadline Never Stood a Chance
// A tiny, dependency-free emitter for a make.fun one-liner entry.
//
// The whole job of this program is deliberately boring:
//   1. Hold one fixed excuse line as a constant.
//   2. Prove the line passes the competition gate.
//   3. Prove the output is deterministic (same bytes, twice).
//   4. Write those exact bytes to entry.txt and read them back.
// Boring is good here — boring means reproducible, every single run.

import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The entry itself. One line, no trailing newline in the constant:
// the file and stdout rendering are handled explicitly below.
const ENTRY_TEXT =
  "My laptop died, the cloud ate my backup, and my dog ate the charger — honestly, the deadline never stood a chance.";

// --- Gate checks -----------------------------------------------------------

// Count Unicode code points (not UTF-16 code units), so characters
// outside the BMP would still be measured the way the gate measures them.
function codePointLength(text: string): number {
  return [...text].length;
}

// True when the string contains a C0/C1 control character or DEL.
// The em dash and ordinary punctuation are fine; controls are not.
function hasControlCharacter(text: string): boolean {
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 0x20 || (cp >= 0x7f && cp <= 0x9f)) return true;
  }
  return false;
}

// Validate the entry against every rule the gate cares about.
// Throws with a specific message on the first failed rule.
function validateEntry(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const points = codePointLength(text);
  if (points < 1 || points > 120) {
    throw new Error(`entry must be 1-120 code points, got ${points}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not have trailing whitespace");
  }
  if (hasControlCharacter(text)) {
    throw new Error("entry must not contain control characters");
  }
}

// --- Determinism proof -----------------------------------------------------

// Write the text into two brand-new temp directories and compare the
// resulting files byte for byte. If they differ, something about the
// environment is leaking into the output — and we want to know now.
function proveDeterminism(text: string): void {
  const expected = Buffer.from(text, "utf8");
  const snapshots: Buffer[] = [];

  for (let i = 0; i < 2; i++) {
    const dir = mkdtempSync(join(tmpdir(), "deadline-excuse-"));
    const file = join(dir, "entry.txt");
    writeFileSync(file, expected);
    snapshots.push(readFileSync(file));
  }

  if (!snapshots[0].equals(snapshots[1])) {
    throw new Error("determinism check failed: two runs produced different bytes");
  }
  if (!snapshots[0].equals(expected)) {
    throw new Error("determinism check failed: file bytes differ from the constant");
  }
}

// --- Main ------------------------------------------------------------------

function main(): void {
  validateEntry(ENTRY_TEXT);
  proveDeterminism(ENTRY_TEXT);

  // Resolve the output directory the same way the harness does:
  // an explicit environment override, falling back to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  const bytes = Buffer.from(ENTRY_TEXT, "utf8");
  writeFileSync(target, bytes);

  // Read back what actually landed on disk and verify it, rather than
  // trusting that the write did what we asked.
  const onDisk = readFileSync(target);
  if (!onDisk.equals(bytes)) {
    throw new Error("verification failed: entry.txt does not match the entry text");
  }

  // The excuse goes to stdout; bookkeeping goes to stderr so that
  // anything capturing stdout gets the pure one-liner.
  console.log(ENTRY_TEXT);
  console.error(
    `ok: wrote ${onDisk.length} bytes (${codePointLength(ENTRY_TEXT)} code points) to ${target}`,
  );
}

main();
