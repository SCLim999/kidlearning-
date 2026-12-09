# Momo 钓鱼乐 (fishing/)

A copy of [SCLim999/fishing123](https://github.com/SCLim999/fishing123) (commit 2587cb8, "Treasure Cove" arcade fishing),
with a learning layer for Momo. Opened from Momo's 「更多好玩的」 → 🎣 Momo 钓鱼乐.

- `index.html` is **generated**: edit `src/`, then run `node fishing/src/build.mjs` (no dependencies). It inlines
  `src/shared/catalog.mjs` and `src/client/*.js` (order: i18n, storage, momo, audio, art, engine, net, ui) and
  `src/client/styles.css` into `src/client/template.html`. The multiplayer server and worker of the original are not copied.
- `assets/bgm.mp3` — background music, loaded only when 🎵 is switched on: "Snap Crackle" by Aetheric (freetouse.com).

## Momo edits (all marked `momo-…`; keep them when re-copying)
- `momo-pass` (template): runs only with a pass from Momo (`localStorage['momo-fish-pass']` {kid, until}, written by
  `openFishing()` in `js/games/fishing.js` = the child's time left today, or 45 minutes with no limit); shows a ⏱️
  countdown, covers the game with 「时间到」 at the end and goes back to `../index.html`. 「🐼 回 Momo」 link in the HUD.
- `momo-offline`: no online play, rooms, cloud save or weekly board (`DEFAULT_SERVER = ""`, `apiFetch` refuses, the
  panels are hidden in CSS) — the page makes no outside requests.
- `momo-nolock`: the original password lock screen is gone.
- `momo-quiz` (`src/client/momo.js` + hooks in engine.js / ui.js): a question banner (🔊 reads it aloud) over the sky;
  fish near the hook line carry answer bubbles (always 1 right + 2 wrong, slowed down; hazards, power-ups, coins and
  struggle-sized fish never carry one). Landing the right fish = +150 points and the next question; a wrong one says
  「不是 … 哦」, two wrong make the right fish glow. Questions come from Momo (`momo-fish-pack`: Year 1 English and BM
  words with an emoji picture, add / subtract / count and 华文 characters (picture + pinyin + word) at the child's level); opened on its own it uses simple sums.
  Every first answer goes straight into `momo-fish-inbox` {list:[{id,kid,t,r|secs}]}, with the seconds played, so
  nothing is lost when the time runs out; Momo's `applyFish()` records them (stars come from `recordWord` / `recordMath`).
  The results screen shows 「答对 n 题 · 第一次就答对 f 题 → Momo ⭐ +f」.
- Name cards: the first catch of each species in a round shows a card with its picture and 华文 / English / BM name
  (`FISH_MS` holds the BM names), read aloud in all three.
- `momo-look`: pastel storybook colours, Momo the panda (with a straw hat) fishing from a peach-and-pink 竹子船 with a
  panda flag, title 「🐼 Momo 钓鱼乐」, Chinese first.
