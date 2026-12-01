[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Samot72/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-entry/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Samot72/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-entry/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

# The Deadline Never Stood a Chance

Entry for [The Funniest Deadline Excuse](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) on make.fun.

One line, 114 of the allowed 120 characters, the funniest excuse a human
gives for missing a deadline — three disasters stacked in a single breath,
told the way a real person would actually say it out loud. The escalation
is the joke: laptop, cloud, dog, each one eating the rescue plan of the
one before it, and the shrug at the end admits defeat instead of begging
for sympathy.

> My laptop died, the cloud ate my backup, and my dog ate the charger — honestly, the deadline never stood a chance.

## How it works

`main.ts` is a tiny dependency-free Node program. It holds the line,
checks it against the competition gate (1–120 characters, a single line,
never blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
