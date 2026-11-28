# Brain Island implementation plan

## Architecture decision

The original brief asked for PHP 8, MySQL, Bootstrap and Phaser on cPanel. The project owner chose instead to use **the same architecture as Momo**, while keeping Brain Island an **independent product**:

| Brief | Brain Island | Why |
|---|---|---|
| HTML/CSS/ES6 | Same: plain scripts, no build step | Runs on GitHub Pages and on cPanel (just upload the files); nothing to compile, nothing running on a server |
| Bootstrap 5 | Own small CSS with design tokens | Smaller and fully on-brand; no framework to fight for the cartoon look |
| Phaser 3 | Plain JS with SVG/CSS for the six core games | The core games are tap-and-choose games that need no physics engine. If a later game needs Phaser, it is vendored as a local file (the CSP allows only this site) |
| PHP + MySQL | Phases 1–3 use device storage. Phase 4 adds accounts, roles and a database on **Supabase (Postgres)**, the same service Momo already uses: REST over HTTPS with row-level security | No server process to run. The tables in the brief map one-to-one to Postgres tables (below) |
| JSON translations | Same: `languages/{zh,en,ms}.json`; question banks in `content/` | |

If cPanel with PHP/MySQL is preferred later, only the storage layer (`js/core/store.js`, later `js/core/sync.js`) talks to the backend. The game, map and dashboard code would not change.

## Phases

1. **Foundation (done).** Project structure, design system, i18n with a language selector, local player profile (nickname, avatar, age band), student dashboard, interactive world map, island detail pages, badge gallery, profile page, validator.
2. **Core games (done).** A shared game shell (instructions, a demo round, easy/medium/hard, feedback, sound with a mute button, completion screen with stars, saving), then six games:
   - Number Quest
   - Math Adventure
   - Memory Flip
   - Sequence Hero
   - Pattern Detective
   - Logic Bridge

   Question banks go in `content/*.json` in three languages. Arithmetic and pattern questions are generated, with the difficulty set by the age band and level. There are no countdown timers by default.
3. **Gamification (done).** Stars, XP and levels, gems, Brain Energy (a daily meter that never blocks play), badges and trophies, island unlocking by stars (already wired: `unlock` in `islands.js`), avatar accessories, and island decoration bought with gems. There are no paid items and no loot boxes.
4. **Management and analytics (done)** (Supabase):
   - Parent sign-in by email code.
   - Child profiles linked to a parent.
   - Teacher classes and assignments.
   - An admin panel for games, questions, translations, islands and badges.
   - Reports as plain HTML/SVG charts (no library): accuracy, levels tried, attempts, response time, skills and trends.
5. **Expansion.** The other six games, drawn guide characters, richer animation, adaptive difficulty, and question generation with review by an admin before use.

## Phase 4 data model (Postgres, row-level security on every table)

| Table | Purpose |
|---|---|
| `profiles` (= users) | auth user + role (`student`, `parent`, `teacher`, `admin`), display name |
| `student_profiles` | nickname, avatar, age band, xp, stars, gems (no real name, no birthday) |
| `parent_links` | parent ↔ student, with consent timestamp |
| `classes`, `class_members` | teacher's classes and their students |
| `islands`, `games`, `game_levels` | the world (seeded from `islands.js`) |
| `questions`, `question_translations` | question banks, one row per language |
| `game_sessions`, `game_results` | each play: start/end time, answers, score |
| `student_progress` | best stars per game and level |
| `achievements`, `student_rewards` | badges and what each child has earned |
| `assignments` | games a teacher assigns to a class, with a due date |

Scores are checked on the server: a database function accepts a result only if it fits the session. The answer count must match the questions served, the time must be plausible, and the stars must follow from the score.

A teacher sees only students in their own classes. A parent sees only their linked children. There is no messaging between users.
