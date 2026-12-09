# The Funniest Thing Your Phone Would Say

[![make.fun · u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/shusay12/makefun-u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/shusay12/makefun-u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

An entry for the make.fun bounty **"The Funniest Thing Your Phone Would Say"** — the funniest line a phone could say if it could talk, in the phone's own voice, one line long.

The line:

> "I've been on 1% for an hour. I'm not dying — I'm just the only one in this relationship with boundaries."

The joke is one clear idea: the phone treats its dying battery as a relationship — it has been clinging to 1% for an hour and frames its refusal to die as having boundaries, unlike its owner.

## Run

`main.ts` (Node 22, stdlib only, no network, no system calls) writes the line to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR` / `$OUTPUT_DIR` when set:

```sh
node main.ts
```

It self-checks the competition gate before writing: the entry must be UTF-8 text of 1 to 200 characters and not only white space.
