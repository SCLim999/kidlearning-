# Brain Island: development progress

## Phase 1: Foundation ✅ (branch `feature/brain-island`)

### Done

- **Architecture.** Same as Momo: static files, plain scripts in load order, no build step. Works on GitHub Pages and cPanel. See `docs/PLAN.md`.
- **Design system** (`css/tokens.css`, `docs/DESIGN.md`).
  - Colour, type, spacing, radius and shadow tokens, with a night palette for dark mode.
  - A colour for each island.
  - Ollie the owl guide.
- **Languages.** 中文, English and Bahasa Melayu: 124 keys each in `languages/*.json`.
  - The language selector is on every screen and on the first-run form.
  - The choice is kept in localStorage `bi-lang`; the first visit follows the browser language.
  - A missing key falls back to English, and the validator fails if keys differ between languages.
- **First run.** The child picks a language, a nickname (1–12 letters or numbers, with a "not your real name" note), one of 12 animal avatars and an age band (6–8 Beginner Explorer, 9–10 Adventurer, 11–12 Master Explorer).
- **Save.** Stored on this device only (`brain-island.v1`). Every save is rebuilt through `normalize()`, so a damaged or edited save cannot break the app or inject markup.
- **Student dashboard.**
  - Avatar, nickname, rank, level and XP bar.
  - Stars, gems, a Brain Energy meter and badges.
  - A "where to go next" card with the next island's guide.
  - Today's goal: play 3 games.
  - Progress for all 6 islands, with locks showing the stars each needs.
  - A badge preview.
- **World map.** One interactive SVG.
  - Six 2.5D islands, each with its own decoration (number blocks, forest, castle, shapes, lighthouse, rainbow).
  - Wooden bridges, waves, clouds, a boat, a balloon and a whale.
  - The player pin stands on the island to visit next.
  - Locked islands are greyed out and show "Needs ⭐ n".
  - Wide and tall layouts. Keyboard: Tab to an island, Enter opens it.
- **Island page.** Guide introduction, skills, progress or lock message, and the island's two games with best stars per level. Games show "Coming soon" and cannot be pressed until Phase 2.
- **Badge gallery and profile page.** The profile page changes nickname, avatar, age band and language, and has a "Start over" button that asks first.
- **Checks.** `tools/check.mjs`.

### Tested

Tested with Playwright and headless Chromium, through a local web server:

- **Screen sizes:** 390 × 844, 820 × 1180 and 1280 × 800.
- **Languages:** every screen in zh, en and ms.
- **Dark mode:** checked.
- **First-run form:** an empty or invalid nickname is refused, and the typed nickname is kept when an avatar is picked.
- **Navigation:** the keyboard opens islands, and the language switch is remembered.
- **Profile:** saving works.
- **Damaged save:** a broken save falls back to the first-run form.
- **Result:** no page errors, no horizontal scrolling, and no untranslated keys shown.

### Next (Phase 2)

- A shared game shell, then Number Quest, Math Adventure, Memory Flip, Sequence Hero, Pattern Detective and Logic Bridge.
- Question banks in `content/`.
- Sounds with a mute button.
- Saving results into `games` in the save, which turns on stars, XP, gems, Brain Energy, the daily goal and island unlocking.
