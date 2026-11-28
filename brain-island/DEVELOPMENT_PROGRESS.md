# Brain Island: development progress

## Phase 3: Gamification ✅ (branch `feature/brain-island-rewards`)

### Done

- **Gem shop** (`#/myisland`, `js/views/shop.js`, data in `js/data/rewards.js`).
  - 9 avatar accessories: hat, face and hand slots, 2–9 💎.
  - 12 island decorations, 2–10 💎.
  - Gems are only earned by playing (new best stars, trophies, badges). There is no money and no random boxes, and nothing bought can be lost.
  - Tapping an accessory you own puts it on or takes it off.
- **Avatar.** The explorer wears their accessories everywhere: top bar, dashboard, My Island, and the map pin (hat).
- **My Island.**
  - The child's own 2.5D island with 9 spots.
  - Tap a spot, choose a decoration you own, or empty the spot. Placing is free.
  - Works with the keyboard.
- **Island trophies.** Bronze, silver and gold, for finishing every game of an island on easy, medium and hard.
  - Each new trophy gives 💎 +3 / +5 / +8, once.
  - Shown on the island page with the next goal, on the map sign and in the achievement gallery.
- **Badges.** 13 in total (7 new): all six games, first Hard, first trophy, gold trophy, first accessory, first decoration, level 5.
  - Each new badge gives 💎 +2.
  - Tapping a badge opens its details.
- **Achievement gallery.** Trophies per island plus all badges.
- **Celebrations.**
  - Confetti on the result screen for 3 stars, a level-up, a new island or a new trophy (off with reduced motion).
  - A bouncing "NEW!" sign on a newly opened island until it is visited.
  - Stacked toasts for badges and purchases.
- **Save.** New fields `owned`, `wear`, `myIsland`, `trophies` and `seen`, all rebuilt by `normalize()`.
  - You can only wear and place things you own.
  - A remembered trophy can never be higher than the results that earn it.
- **Text.** 310 keys in zh, en and ms.

### Tested

Tested at 390 × 844 (zh), 820 × 1180 (ms) and 1280 × 800 (en):

- Earning a trophy and badges through real rounds.
- Buying, wearing and placing.
- Keyboard placement.
- Badge details.
- A tampered save.

There were no page errors, no horizontal scrolling and no untranslated keys.

### Next (Phase 4)

- Accounts: parent sign-in, linked children, teacher classes and assignments.
- Admin pages.
- Reports with charts.

The data model is in `docs/PLAN.md`.

## Phase 2: Core games ✅ (branch `feature/brain-island-games`)

### Done

- **Game shell** (`js/games/shell.js`, route `#/play/<game>`).
  - Intro screen: the island guide explains how to play, plus the skills practised.
  - A practice round that is never scored.
  - Easy, Medium and Hard: Medium opens after Easy is finished once, Hard after Medium. Each level shows its best stars.
  - Question engine:
    - The first wrong pick shows a hint.
    - The second shows the answer with the reason.
    - Every answer gets a short explanation.
  - Keys 1–4 choose an answer.
  - Progress bar, first-try counter, a language switch inside the game, and a 🔊/🔇 mute button (remembered).
  - No countdown clocks anywhere.
  - Leaving mid-round asks first.
- **Result screen.**
  - 1–3 stars: finishing always earns 1, 70% first-try earns 2, 90% earns 3. Memory Flip goes by moves.
  - First-try score, accuracy and time.
  - XP, gems and "new best".
  - Level-up, newly opened islands and new badges.
  - Buttons to play again, go to the next level, or go back to the island.
- **Rewards** (`js/core/progress.js`).
  - Total stars = the sum of the best stars per game and level, so replaying cannot farm stars. Islands open on this total.
  - XP: 10 per round + 2 per first-try answer.
  - Gems: 1 per new best star.
  - Brain Energy: +15 a round, a daily meter that never blocks play.
  - Daily goal: counts the rounds played today.
  - Badges are checked after every round.
  - The last 200 rounds are kept in `history` for the Phase 4 reports.
- **Sound** (`js/core/sound.js`). Web Audio tones, so there are no sound files and it works offline.
- **Content kept apart from logic.**
  - `content/items.json`: 30 animals, fruits and things with zh/en/ms names and measure words (量词 / penjodoh bilangan).
  - `content/word-problems.json`: story templates in three languages.
  - `js/core/numwords.js`: numbers as words in zh, en and ms.
- **The six games** (all questions are made fresh each round; ranges follow the age band and level):

  | Game | What it asks |
  |---|---|
  | 🔢 Number Quest | count pictures, read numbers written as words, what comes next, biggest/smallest, place value |
  | ➕ Math Adventure | + − × ÷ by age and level, plus story problems (two-step ones for older players) |
  | 🃏 Memory Flip | 4–12 pairs; found pairs show their name in the chosen language; moves counted, not timed |
  | 🔁 Sequence Hero | numbers and pictures light up in turn, then the child repeats them; the pad has 4 / 6 / 9 tiles; the sequence grows; one replay after a slip |
  | 🕵️ Pattern Detective | picture patterns (AB, ABB, ABC, AABB…) and number rules (+n, −n, ×2, alternating, squares); the gap moves on harder levels |
  | 🌉 Logic Bridge | cross a bridge plank by plank; each bridge has a rule (even, odd, animals, bigger than n, multiples, between, combined rules, digit sums); a wrong plank wobbles and shows the rule again |
- **Text.** 240 keys, the same in zh, en and ms.

### Tested

- **Playwright run:** every game was played as a practice round and at all three levels, mixing the three languages, with deliberate wrong answers. It ran three times:
  - age 6–8 on a 390 × 844 phone
  - age 9–10 on an 820 × 1180 tablet
  - age 11–12 on a 1280 × 800 desktop
- **Results:** stars, XP, gems, energy, the daily goal, badges, history and island unlocking were all checked. There were no page errors, no horizontal scrolling and no untranslated keys.
- **Bugs fixed during testing:**
  - Start-up could redraw before the save had loaded.
  - The first moment of each Sequence Hero round showed the wrong message.

### Next (Phase 3)

- Avatar accessories and island decoration bought with gems.
- Trophies for finishing islands.
- An animated level-up and island-unlock moment on the map.
- More badges, with a badge detail view.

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
