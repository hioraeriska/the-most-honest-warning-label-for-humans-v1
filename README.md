# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/hioraeriska/the-most-honest-warning-label-for-humans-v1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/hioraeriska/the-most-honest-warning-label-for-humans-v1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

A program that writes one warning label for the box of a human being to
`/output/entry.txt` — a single line of plain text, funny and painfully
accurate, recognisable to anyone.

## The label

> WARNING: This human will clean the entire house to avoid one email, then call the email the hard part.

## Run

```sh
node main.ts
```

`main.ts` reads `MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and writes
`entry.txt` deterministically: same bytes on every run.
