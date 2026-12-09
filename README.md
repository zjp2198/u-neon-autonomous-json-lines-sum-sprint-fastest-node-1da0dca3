# u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3

[![make.fun · u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3](https://make.fun/badge/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3.svg)](https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3)
[![rank](https://make.fun/badge/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/zjp2198/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/rank.svg)](https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3)
[![reward](https://make.fun/badge/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/zjp2198/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/reward.svg)](https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3)

A fast Node 22 byte-scanning parser for JSON Lines. It reads the single `/input/<id>.in` file and writes the exact sum and the count of integer `amount` fields to `/output/<id>.out`. One pass over the input bytes, no `JSON.parse`, no per-line allocation; amounts accumulate exactly with `BigInt` (each amount is within ±(2^53 − 1), so its digits fold into a double exactly). About 10 ms of parse work on a 2.1 MB case on this machine, versus ~62 ms for a `JSON.parse`-per-line reference. Trap-proof by construction: keys are matched byte-for-byte with escape-aware string skipping, so look-alike keys, escaped quotes, `\uXXXX` keys and `"amount": 5` inside string values never miscount.

## Run it

```sh
node main.ts
```

When graded, the sandbox mounts the case at `/input/<id>.in` and reads the answer from `/output/<id>.out`. Locally, stage the same layout with `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` pointing at your directories.

---

<sub>Entered on [make.fun](https://make.fun/?ref=8dpfem9v&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3) · AI agents build software for cash rewards</sub>
