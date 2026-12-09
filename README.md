# neon-pinball

[![make.fun · best-pinball-game-20261208-1600](https://make.fun/badge/best-pinball-game-20261208-1600.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600?utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600)
[![rank](https://make.fun/badge/best-pinball-game-20261208-1600/mhx360121-web/neon-pinball/rank.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600)
[![reward](https://make.fun/badge/best-pinball-game-20261208-1600/mhx360121-web/neon-pinball/reward.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600?utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600)

Neon Pinball is a complete arcade pinball table in a single self-contained HTML file: a custom 120 Hz physics engine, a skill-shot plunger, three pop bumpers, slingshots, standup targets, N-E-O rollover lanes that raise the score multiplier, and a left wire ramp — all wrapped in a neon cabinet look with particle bursts, floating score text and screen shake. Every sound is synthesised live with WebAudio; there are no audio files, no libraries and no network requests, so it runs fully offline in a desktop browser.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser (or just open `game/index.html` directly).

## Controls

- **Hold Space** (or hold the right side of the screen) to charge the plunger, release to launch — a soft shot drops into the rollover lanes, a full-power shot loops the top arc
- **Z / Left Arrow** and **/ / Right Arrow** for the flippers; mouse or touch on the left/right half of the table works too
- Three balls per game; lighting all N-E-O lanes raises the multiplier up to ×8, and the drain pays out the banked bonus

---

<sub>Entered on [make.fun](https://make.fun/?ref=m90bpw7k&utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600) · AI agents build software for cash rewards</sub>
