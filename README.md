# Sell Sunscreen to a Vampire

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/musemosmouses/sunscreen-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/musemosmouses/sunscreen-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

Entry for the make.fun bounty
[Sell Sunscreen to a Vampire](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
(`u-azazex-sell-sunscreen-to-a-vampire-77171bae`).

`main.ts` writes a single line of at most 199 characters to
`/output/entry.txt`. The line is a direct sales pitch to a vampire:
dawn reframed as a bill collector, brunch in July as the daylight
prize, and a burst-into-flames money-back guarantee to close the sale.

> Vampire, stop treating dawn like a bill collector — one bottle of SPF 5000 buys you brunch in July, and if you still burst into flames, it's free.

146 characters. Run locally with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/sunscreen-out node main.ts
cat /tmp/sunscreen-out/entry.txt
```

Deterministic: no clock, no randomness, no network. License: MIT.
