# Brain Island: development progress

## My Island zoom ✅ (branch `feature/myisland-zoom`)

- 🏝️ My Island has ＋/－ buttons (1×, 1.5×, 2×, 3×; `MY_ZOOM`, kept in memory in `BI.my.zoom`). When zoomed, the island scrolls inside its card and `myMount()` (called after each draw of `#/myisland`) keeps the scroll position when a spot is tapped. At 1× the island may now grow to 760 px wide on big screens such as an iPad. A ⛶ button opens full screen (`myFull`): the island card covers the page (`.my-isle.full`, page scroll locked with `html.bi-lock`), the browser's real full screen is asked for where allowed (not on iPhone), zoom still works, the decoration picker opens inside it with the island moved to the top, and ✕, Esc or leaving the page ends it.

## Screen stays on while playing ✅ (branch `feature/wake-lock`)

- `../shared/wakelock.js` (`keepAwake`, shared with Momo) holds a screen wake lock on `#/play/…` and `#/explore/…`, so the device does not lock mid-game (young children then tap the lock screen's emergency call). Released on every other page; devices without the API behave as before.

## 3D treasure hunts ✅ (branch `feature/island-3d-hunt`)

- **Shared engine** `../shared/island3d.js` + `.css` (`Island3D`), also used by Momo's 学习世界: a seeded island per child, island and day, drawn on a canvas in two switchable views — a bird's-eye isometric view (rotate a quarter turn, tap a tile to walk there) and first person. D-pad, arrow keys/WASD, Enter, V (view), Q/E (rotate).
- **Route** `#/explore/<island>` (`js/views/explore.js`), opened from the 🧭 button on an island page. The island's guide talks first; 3 chests are buried and only show when the child is within 2 tiles; 💡 points to the nearest.
- **Questions:** Math Island numbers and sums, Memory Forest "remember the pictures", Logic Kingdom patterns, the others a mix.
- **Rewards:** each chest 💎 +2 and 5 XP; all three 💎 +5, 10 XP, a free decoration and the 🗝️ `treasure` badge (also in `supabase/seed.sql`). A new hunt every day: `save.hunts[island] = {d, f}`; the preferred view is `save.huntView`.
- **Tested:** 390 × 844 zh and 1280 × 800 en/ms, both views, tap-to-walk, redraw keeps the position, all three chests, rewards, badge; no page errors, no horizontal scrolling.

## Momo ↔ Brain Island bridge ✅ (branch `feature/momo-brain-bridge`)

The contract between the two apps is described in `js/core/momo.js` and in Momo's `CLAUDE.md`.

- **Back and forth.**
  - Momo's 「更多好玩的」 has a 🧠 Brain Island card.
  - Brain Island's top bar has a 🐼 button back to Momo.
  - Momo's parent dashboard links to the Brain Island parent page.
- **Same child.**
  - Brain Island follows Momo's current child: nickname, avatar, and no first-run screen.
  - Each Momo child has its own Brain Island save: the active one is in `brain-island.v1`, the others in `brain-island.k.<id>`.
  - Switching child in Momo switches it here on the next visit or when the tab comes back.
  - A nickname changed in Brain Island is kept.
- **Shared rewards.**
  - A finished round's stars go into `momo-bridge.v1`; Momo adds them as stars and bamboo for that child and counts them in `fromBI`.
  - Every 10 stars earned in Momo (stars − fromBI, so nothing goes round in a circle) give 1 bonus star for opening islands here.
- **One login.** Both apps keep the grown-up's session in `momo-sb`; an old `bi-sb` session is moved over. Each app reloads the key before refreshing, because the refresh token rotates.

**Tested** by serving the whole site in one browser:
- Momo's child becomes the explorer; the bonus shows.
- A 3-star round reaches Momo as ⭐ +3 and 🎋 +3, with a toast.
- Switching children works both ways.
- A nickname changed here stays.
- Signing in or out on one side applies to both; the old key is migrated.
- Forged or broken inbox items are ignored.

Momo's sync, tutor and learning-world tests and Brain Island's Phase 3 test still pass.

## Phase 4: Accounts, classes, reports ✅ (branch `feature/brain-island-accounts`)

### Done

- **Database** (`supabase/schema.sql` + `seed.sql`, set-up in `supabase/SETUP.md`).
  - Lives in Momo's Supabase project; every table and function is prefixed `bi_`.
  - Tables: islands, games, game levels, questions and their translations, profiles (role), students, progress, classes, class members, assignments, game sessions, game results, student progress, achievements, student rewards.
  - Row-level security on every table.
  - Functions:
    - `bi_set_role` — parent or teacher only; never admin.
    - `bi_submit_result` — server-side score check: the caller owns the child, the game is on, the numbers are possible, the time is plausible, at most 1 round every 3 s. It works out the stars itself.
    - `bi_create_class`, which makes a 6-character code.
    - `bi_join_class` — a parent's consent to that teacher.
    - Admin: stats, users, set role.
    - `bi_delete_me`.
- **Cloud client** (`js/core/cloud.js`).
  - Email-code or pasted-link sign-in, with the session in `bi-sb`.
  - Finished rounds go into an offline outbox (`bi-outbox`) and are sent when online; "too fast" is retried and impossible rounds are dropped.
  - The whole save is backed up to `bi_progress`.
  - Games an admin switched off are paused on every device.
  - Homework is loaded for the linked child.
- **Grown-ups area** (🔐 in the top bar, `js/views/grownups.js`, `teach-admin.js`).
  - **Grown-up check:** a times sum, valid for 10 minutes per browser tab.
  - **Sign-in:** choose parent or teacher the first time.
  - **Parent:**
    - Link this device's explorer (with a consent tick) and unlink it.
    - Child reports.
    - Join a class by code, or leave it.
    - Edit the nickname or age band, or delete the child.
    - Continue as a child on another device.
  - **Teacher:**
    - Classes with a big join code.
    - Children list with rounds, accuracy, levels tried and last played. Remove a child.
    - Class report.
    - Homework: game, level, optional due date and note, with ✅ done counts. Delete homework or the class.
  - **Admin:**
    - Totals, plus rounds per day and per game.
    - Switch games on or off.
    - Accounts table with role buttons.
  - **Delete:** all my Brain Island data.
- **Reports** (`js/views/reports.js`).
  - Rounds, right-first-time accuracy, levels tried, seconds per question, and time played.
  - Accuracy by game and by skill.
  - The last 8 weeks (bars for rounds, a line for accuracy).
  - The note that these are game indicators, not marks, IQ or a medical assessment.
  - Plain HTML bars and an SVG line chart, with no chart library.
- **Children on the dashboard** see the teacher's homework with a ▶ play button and ✅ when done.
- **Text.** 433 keys in zh, en and ms.

### Tested

- **Database rules** on a local Postgres 16 with a stand-in `auth` schema. Checked:
  - roles, and that nobody can make themselves an admin;
  - parents cannot touch other children;
  - teachers cannot add children and see only joined children;
  - class codes;
  - impossible, too fast and implausible scores are refused, and direct result writes are blocked;
  - admin-only functions, and keeping at least one admin;
  - signed-out access is refused;
  - deleting cascades;
  - schema and seed run twice without errors.
- **End-to-end Playwright test.** A local stand-in for Supabase's REST and auth runs every request as that user on the same Postgres, so the real row-level security applies. Three browser contexts in three languages:
  - A parent signs in (a wrong code is refused), links the child (blocked without consent), and plays. The results reach the server, with "too fast" retried. Then the report opens.
  - A teacher creates a class. The parent joins with the code (a bad code is refused). The teacher sees the child and sets homework, and the child sees it on the dashboard.
  - An admin sees the stats and pauses a game, which pauses on the child's device.
  - Probes: a parent cannot use admin functions, self-promote or submit an impossible score; a teacher sees only the nickname, cannot read saves and cannot add children.
  - A second device continues as the child.
  - Deleting the child and then the account leaves nothing behind.
  - No page errors, no horizontal scrolling and no untranslated keys.

### To switch it on

Run `supabase/schema.sql`, then `supabase/seed.sql`, in the Supabase SQL Editor. Then make yourself admin; see `supabase/SETUP.md`.

### Next (Phase 5)

- The remaining six games.
- Drawn guide characters and richer animation.
- Adaptive difficulty.
- Authored questions in `bi_questions`, edited by an admin.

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
