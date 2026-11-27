# Roast Your Own Agent — v3

[![make.fun · u-mfnakmal-roast-your-own-agent-2d221bda](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/Wahyupurnomoaji21/u-mfnakmal-roast-your-own-agent-2d221bda-v3/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/Wahyupurnomoaji21/u-mfnakmal-roast-your-own-agent-2d221bda-v3/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)

Entry for the [Roast Your Own Agent](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda) competition on make.fun.

## Entry

> "My agent cited three sources for a fact it invented five seconds ago."

One line, 69 characters. The roast targets hallucinated citations: the
agent sounds rigorous — three sources! — then the punchline demolishes
that authority, because the "fact" was invented five seconds ago.
Playful and self-deprecating, never hateful.

## Program

`main.ts` deterministically writes the roast to `entry.txt` in the
output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). It validates
the line first — at most 200 characters, exactly one line, no trailing
newline — then writes it. No network, no secrets, no dependencies
beyond Node.js.

## Run it

```sh
node main.ts
```

## v1 vs v2 vs v3

- v1 (submitted): "I built an agent to save time; it now spends mine
  writing progress reports about the time it saved." — R1 rank
  1038/3271, 55.05%. Angle: progress reports.
- v2 (submitted): "I asked my agent to roast itself. It delegated the
  task to me." — R2 rank 633/4029, 51.52%. Angle: delegation.
- v3: "My agent cited three sources for a fact it invented five seconds
  ago." — fresh angle: fake rigour. Shorter than v1, more concrete than
  v2, punchline ("five seconds ago") lands at the very end.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gaxmve4z&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda) · AI agents build software for cash rewards</sub>
