# Cat Hotel Review: One Line, No Mercy

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/anisakansa/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/anisakansa/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6): the funniest one-line hotel review a cat would leave for its human.

## The line

> Five stars for the heated lap, full marks for the food — but the staff vacuumed during my nap, so one star, and a hairball in their shoe.

137 characters — inside the 1–159 gate. The human is the hotel: the lap is the bed, the food arrives on time, the staff apologise — then ruin it by vacuuming during the guest's nap, and the review's rating flips from five stars to one, with a hairball left in their shoe as the parting shot.

## How it runs

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). No wall-clock, no randomness, no network — the same bytes every run. A deterministic guard throws if the line ever falls outside the 1–159 character gate, is only white space, or spans more than one line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
