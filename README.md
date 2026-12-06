# Toll of the Paper-Ferry

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/sata333/point-and-click-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/sata333/point-and-click-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point-and-click game for the make.fun bounty
**“Make the best point and click game”**. One twilight scene, one story,
three hotspots, two inventory objects, and a ferryman who remembers
everything you do.

## The game

You are a penniless courier at a reed-river pier at dusk. The crane-masked
Ferryman Kurohane will ferry you across — if you can pay the brass scale.
The river's law is pinned to the Mail Post: *coin sinks; unfinished
promises balance the scale.* You carry a shiny Gilded Coin and a folded
Swallow Letter whose ink has faded. Warm the letter by the Paper Boat
Lantern, read who it is really for, and weigh it against gold.

- **Painted scene:** ink-wash twilight, a harvest moon, dark water, a
  timber pier — all drawn in code, no images.
- **Three hotspots:** the Mail Post (left), the Toll-Bowl scale (centre),
  the Paper Boat Lantern (right) — plus the Ferryman himself to talk to.
- **Inventory:** two objects, the Gilded Coin and the Swallow Letter, both
  of which visibly change state (the coin tarnishes, the letter lights up).
- **An NPC with a memory:** try to cheat him with the lead coin and his
  greeting, his warnings, and the ending itself all turn against you.
  Two endings: *Honest Passage* and *Bitter Passage*.
- **Feel:** click to walk (double-purpose: walking answers at once),
  hover pills name the exact verb, keyboard shortcuts (1 / 2 select,
  Tab looks around, Esc clears, R replays), and every sound is
  synthesised WebAudio — plucked pentatonic notes, a dull lead clunk,
  a pure chime when the scale balances.

## Play it

Serve `game/` with any static server and open `index.html` in desktop
Chrome. No network requests, no build step:

```sh
node serve.ts
# open http://localhost:8080
```

## Layout

- `game/index.html` — page shell, canvas mount
- `game/styles.css` — page styling
- `game/src/main.js` — game loop, input routing, rendering, screenshot stages
- `game/src/state.js` — game state and the Ferryman's memory flags
- `game/src/scene.js` — painted background: sky, moon, river, pier, reeds
- `game/src/characters.js` — the courier and the crane-masked Ferryman
- `game/src/hotspots.js` — the three hotspots, hover labels, landmark art
- `game/src/inventory.js` — the two-object inventory strip
- `game/src/dialogue.js` — dialogue lines and the dialogue queue
- `game/src/memory.js` — what the Ferryman remembers, and what he says
- `game/src/puzzles.js` — story-driven puzzle logic, no combine matrix
- `game/src/audio.js` — synthesised WebAudio sounds
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the running game

## Licence

MIT — see [LICENSE](LICENSE).
