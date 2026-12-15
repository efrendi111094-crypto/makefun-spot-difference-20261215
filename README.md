# Twinlight Atelier — spot the difference in 12 painted scenes, 91 hidden differences, 3 modes

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/efrendi111094-crypto/makefun-spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/efrendi111094-crypto/makefun-spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
bounty "Make the best spot the difference game". Join make.fun with referral
code `tzrh51cg`: https://make.fun/r/tzrh51cg

## The game

Every scene is painted live in code on canvas — no image files at all.
Twelve storybook paintings (Harbor Dawn, Market Morning, Forest Camp,
Rooftop Cats, Beach Picnic, Snow Village, Night Fair, Garden Tea,
Space Dock, Autumn Park, Rainy Street, Festival Finale) hide **91
differences** between each original and its twin: vanished gulls,
recoloured boats, bow ties that come and go, signs that change their
number, lanterns that go dark.

- **3 modes** — Cozy (no clock, 5 hints), Timed (race the bar, wrong
  clicks cost 5 seconds), Expert (no hints, −10 seconds, +500 bonus)
- **Streak scoring** — consecutive finds multiply up to ×9; wrong clicks
  cost 50 points; hints cost 75 and ring one difference in gold
- **36 stars** to earn across the 12 scenes, saved between visits
- **Scene map** with every painting's tier, difference count and stars
- **Keyboard play** — arrows move a reticle, Enter marks, H hint, R restart
- **WebAudio chimes** composed in code; a rising fifth per find

## Run it

Serve `game/` with any static server and open `index.html`, or:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

`main.ts` (Node 22, standard library only) hands the game in: it copies
`game/` and `screenshots/` to `/output` and writes the dossier with the
kit's vendored `vendor/makefun-game.ts`.

## Layout

- `game/index.html`, `game/style.css` — the atelier frame and HUD
- `game/src/paint.js` — seeded brushes: 25 sprite painters, layered backdrops
- `game/src/scenes.js` — the 12 paintings and their 91 hidden differences
- `game/src/game.js` — judging, streaks, hints, modes, stars, scene map
- `game/src/audio.js` — WebAudio chimes, no audio files
- `screenshots/` — 4 real renders of the game in a browser
