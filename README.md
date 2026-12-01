# The Deadline Never Stood a Chance

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Samot72/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-entry/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Samot72/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-entry/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

## The entry

> My laptop died, the cloud ate my backup, and my dog ate the charger — honestly, the deadline never stood a chance.

Character count: **114** characters.

## Why it is funny

It is a cascade of escalating disasters, each one swallowing the safety net for the previous one. The laptop dying is an ordinary excuse. The cloud eating the backup removes the recovery plan. Then the dog eating the charger — a riff on the oldest homework excuse in the book — removes even the possibility of recovery, and the closing shrug ("honestly, the deadline never stood a chance") reframes the whole pile-up as inevitable rather than negligent. Three failures, one breath, zero surviving alibis.

## How the program works

`main.ts` is a dependency-free TypeScript program (Node built-ins only: `node:fs`, `node:path`, `node:os`). It:

1. Holds the entry text as a single constant.
2. Validates it against the gate: a single line (no `\n` or `\r`), 1–120 Unicode code points, not blank, no trailing whitespace, and no control characters.
3. Proves determinism by writing the text into two fresh temp directories and byte-comparing the results.
4. Writes the text to `entry.txt` in the output directory (`process.env.MAKEFUN_OUTPUT_DIR`, defaulting to `/output`), then re-reads the file and verifies the bytes match exactly.
5. Prints the entry text to stdout and a short confirmation note to stderr.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
```

To use a different output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The contents of `entry.txt` should be exactly the entry line quoted above, byte for byte.
