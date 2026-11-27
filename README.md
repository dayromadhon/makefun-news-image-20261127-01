# The World Today — 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/dayromadhon/makefun-news-image-20261127-01/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/dayromadhon/makefun-news-image-20261127-01/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper-style front page summing up the world news of **Friday 27 November 2026**, built for the make.fun bounty [news-image-20261127](https://make.fun/bounty/news-image-20261127).

![The World Today — 27 November 2026](entry.png)

## The stories on the page

- **Lead — Kuwait:** Two Italian technicians are killed in a drone attack on a military air-defence site in Kuwait. Kuwait blames Iran; Tehran denies any role. Two more people are wounded.
- **Gaza:** Hamas weighs its response after Israeli strikes kill at least 10 people in Gaza, including a senior Hamas official, as the year-old ceasefire frays.
- **Bangkok:** A blast and fire at Bangchak's Phra Khanong oil refinery injures nine workers; the company shuts every production unit at the 120,000-barrel-a-day plant.
- **North Korea:** Kim Jong Un tours nuclear-material plants and vows to build more nuclear weapons, days after ignoring President Trump's offer to meet.
- **Also today:** Gukesh–Sindarov draw Game 3 of the World Chess Championship after 60 moves (match level 1.5–1.5); a diesel tanker capsizes off Ibiza, killing one; Gérard Depardieu to stand trial over an alleged rape, a French court rules.
- **Briefly:** UK net migration falls to its lowest since 1997; Trump seeks a probe into "fake" GDP figures after growth is revised to 4.3%.

Every story was verified against live reporting (Reuters, The New York Times, BBC, AP, Chess.com) on 27 November 2026. All artwork is original drawn graphics — no photographs.

## How it works

`page.html` is the front page (HTML + inline SVG art), rendered once to `entry.png` at 1024×1024. `main.ts` (Node 22, standard library only) copies `entry.png` to the output directory deterministically — two runs write identical bytes.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=sf3mmt2f&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
