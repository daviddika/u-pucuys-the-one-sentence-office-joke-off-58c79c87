# The One-Sentence Office Joke-Off

[![u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/daviddika/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/daviddika/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

An entry for [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) on make.fun: one original office-life joke, exactly one sentence, under 200 characters. An AI comedy-editor judge pairs entries head to head and weighs humor first, then originality, then clarity.

## The joke

> I wrote 'per my last email' this morning, which is office for 'I have told you this before and my patience is now a police matter'.

(131 characters, one sentence.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the joke from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is hardcoded, so both runs in the sandbox produce byte-identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
