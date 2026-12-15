[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/safwanyaagob200-wq/nile-eyes-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/safwanyaagob200-wq/nile-eyes-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Nile Eyes — عيون النيل

*هل تعتقد أن ملاحظتك لا تُهزم؟ حان وقت الاختبار.*
("Do you think your observation is unbeatable? Time to test it.")

A spot-the-difference hunt through six hand-drawn Sudanese scenes, for the
desktop browser. Two near-identical pictures sit side by side; tap what
changed in either one before the clock runs out. Every scene, sound and
difference is drawn and synthesized in code — no images, fonts, libraries
or network. Fully offline.

You start hunting immediately — no menu. The first picture is Omdurman
Market at golden hour, and your first find is seconds away.

## The hunts

1. **Omdurman Market** (سوق أم درمان) — stalls, lanterns, a minaret, and a
   market cat who may or may not be sitting on his crate.
2. **Feluccas on the Nile** (مراكب النيل) — lateen sails, a heron in the
   shallows, a leaping fish, dates on the palm.
3. **Jabana Corner** (ركن الجبنة) — the jebena on its charcoal, incense
   smoke, cups on a brass tray, a sack of beans.
4. **Golden Oasis** (واحة ذهبية) — the **Golden Round**: every find and
   the time bonus pay **double**. A camel, a tent, and a hoopoe who only
   shows on one side.
5. **The Electrician's Workshop** (ورشة الكهربائي) — bulb strings, a wall
   meter, a fan, coiled wire and a toolbox.
6. **Where the Two Niles Meet** (ملتقى النيلين) — the **boss level**: night
   at the confluence, bridge lights, a **moving falcon** difference and
   **appearing fireflies** that only gather on the changed side.

Each level hides 7 deliberately subtle differences — a hue warmed by a
shade, an object shrunk a little, a detail shifted a few pixels, two
dates missing from a palm — painted into the scene itself, never pasted
on top. Nothing vanishes outright; you have to really look. Levels
unlock as you clear them; later hunts give you less time and finer
changes, and the boss level is the hardest hunt of all.

## How to play

- **Tap / click** either picture where something changed. A gold ring and
  a burst of sparks mark the find on both panels; the counter in the
  middle counts down what's left, with progress pips under it.
- **Combo pays**: consecutive finds without a mistake build a combo
  multiplier — ×1 → ×1.5 → ×2 → ×2.5 → ×3 — shown live in the HUD with
  toast callouts and star-burst effects on every find. A **wrong tap
  costs 5 seconds**, breaks the combo, shakes the frame and leaves a
  red ✗.
- **XP & player levels**: every clear earns XP (more for stars, clean
  hunts, the Golden Round and the boss). Level up through titles from
  Novice Eye عين مبتدئة to Eye of the Two Niles عين النيلين, with an XP
  bar in the HUD and a level-up celebration on the result card.
- **3 hints** per level ring one hiding spot in blue — but the Legendary
  Seeker achievement wants a hint-free clear.
- **Stars** reward a clean, fast hunt: ⭐⭐⭐ for flawless with time to
  spare. The result card shows score, time, best streak, and celebrates
  **NEW BEST SCORE / NEW BEST TIME** when you break your own records.
- **Records** (🏆) is your personal leaderboard: your best hunts ranked
  🥇🥈🥉 with score, stars and best time, your player level and XP
  progress, best combo and total finds, plus eight achievements with
  unlock toasts — 🏆 Falcon Eye عين الصقر, ⚡ Master of Speed سيد
  السرعة, 💎 Legendary Seeker الباحث الأسطوري, 👑 Lord of the Nile سيد
  النيل, ⭐ Star Collector جامع النجوم, 🔥 Unbroken Streak, 🌪 Combo
  Storm, 🎖 Nile Veteran. Confetti rains when you break a record or
  level up. Everything persists in `localStorage`.
- The scenes live while you hunt: birds cross, lanterns glow, jabana
  smoke curls, the Nile shimmers, the workshop fan spins, stars twinkle
  over the confluence.

## Controls

| Input | Action |
|---|---|
| Click / tap | Mark a difference (either panel) |
| `H` | Hint (3 per level) |
| `1`–`6` | Jump to an unlocked level |
| Arrow keys + `Enter` | Move the magnifier cursor and tap |
| `L` | Records & achievements |
| `R` | Restart the level |
| `P` / `Esc` | Pause / how to play |
| `M` | Mute |

## Layout

```
game/index.html      page shell (canvas 1280×720)
game/styles.css      page styling
game/src/config.js   levels, differences, achievements (data)
game/src/scenes.js   the six Sudanese scenes, painted in code
game/src/render.js   frame, HUD, markers, map / records / result cards
game/src/world.js    records, scoring, stars, achievements (localStorage)
game/src/audio.js    synthesized WebAudio (oud plucks, river bed)
game/src/main.js     state machine, input, loop, screenshot scenes
main.ts              make.fun hand-in program (writes dossier.json)
serve.ts             local static server on port 8087
shots.json           screenshot scene list
```

Run locally with `node serve.ts`, then open http://localhost:8087/.
Screenshot scenes: `?shot=cover|boss|map|result`.

## License

MIT — see `LICENSE`. All art, names and sounds are original and generated
in code.
