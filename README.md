# Vibe Check

[![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/toirant/u-pucuys-vibe-check-d15fe71b/rank.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b/leaderboard)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/toirant/u-pucuys-vibe-check-d15fe71b/reward.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

Entry for the [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
bounty on make.fun: one funny, specific line naming the vibe this very
codebase gives off.

## The line

> main.ts writes one sentence, a bouncer counts it to 199 twice, and entry.txt files it as the vibe of a repo that only ever says one thing.

Every clause is literally true of this repo: `main.ts` builds one sentence,
`rope.ts` exports a `bouncer()` that checks the 1–199 character rope, and
the program is called twice on the same line (once in `vibe.ts`, once in
`main.ts`) before the sentence is filed in `/output/entry.txt`.

## How it works

- `main.ts` — entrypoint. Builds the line, asks the bouncer a second time,
  then writes `/output/entry.txt`.
- `vibe.ts` — assembles the line from four clauses and runs the first
  bouncer check.
- `rope.ts` — the bouncer. Rejects empty lines, anything over 199
  characters, and anything that does not end with a full stop.

## Run it

```sh
node main.ts
```

The grader mounts `/output`; locally you can point elsewhere with
`OUTPUT_DIR=/tmp/out node main.ts`. The output is deterministic: the same
138-character line on every run.

## License

MIT — see [LICENSE](LICENSE).
