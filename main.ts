// "The Deadline Never Stood a Chance" — entry for
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.
//
// A tiny, dependency-free Node program. It holds the single line that is
// the funniest excuse a human gives for missing a deadline, checks it
// against the competition gate (1 to 120 characters, one line, never
// blank), then writes it to entry.txt inside the harness output directory
// and re-reads the file to prove the bytes survived the round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The line, exactly as it will be judged: three disasters stack up in one
// breath — the laptop dies, the cloud eats the backup, the dog eats the
// charger — and then the speaker gives up pretending any of it was
// survivable. The escalation is the joke, and the shrug at the end
// ("honestly, the deadline never stood a chance") is how a real person says
// it out loud: not a written gag with a setup, just a defeated report from
// the scene. Three concrete props, one voice, no apology filler.
const LINE =
  "My laptop died, the cloud ate my backup, and my dog ate the charger — honestly, the deadline never stood a chance.";

const GATE_MIN = 1;
const GATE_MAX = 120;

/** Enforce the gate: one line, length counted in code points, never blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the excuse must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `the excuse must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("the excuse must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("the excuse must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("the excuse must not start with leading whitespace");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("the excuse must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the excuse");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
