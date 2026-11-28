# Brain Island 脑力岛 · Pulau Minda

An educational adventure game for primary-school children aged 6–12. It has six themed islands, each with mini-games for maths, memory, logic, visual thinking, attention and creativity.

It runs in three languages (简体中文 · English · Bahasa Melayu). The game is about learning through play: the rewards are encouraging, and no mechanic pressures or punishes the child. Results are indicators of game performance. They are not clinical assessments or IQ scores.

Brain Island is independent of Momo, the other app in this repository. It has its own folder, its own save (`brain-island.v1` in localStorage) and its own look. It uses the same architecture as Momo: static HTML, CSS and plain JavaScript files, with no build step and nothing to install on a server. It runs on GitHub Pages, on cPanel shared hosting (upload the folder) or on any web server.

Live (after merge): https://sclim999.github.io/kidlearning-/brain-island/

## Run it on Windows 11

The language files are loaded with `fetch`, so open the app through a small local web server, not by double-clicking `index.html`.

**Option A: Python** (installed from python.org or the Microsoft Store). In PowerShell:

```powershell
cd path\to\kidlearning-\brain-island
python -m http.server 8080
```

Then open http://localhost:8080 in Edge or Chrome.

**Option B: VS Code.** Install the *Live Server* extension, open the `brain-island` folder, right-click `index.html` and choose *Open with Live Server*.

**Option C: Node.js** (only needed for the checks). Run `npx serve brain-island`.

To test on a phone or tablet, connect it to the same Wi-Fi network. With Option A, open `http://<your-PC-IP>:8080` on the device. Windows may ask to allow Python through the firewall.

## Check before committing

```powershell
node brain-island/tools/check.mjs
```

This checks that every script parses and is loaded by `index.html`. It also checks that `zh`, `en` and `ms` have exactly the same keys, and that every translation key the code uses exists.

## Deploy

- **GitHub Pages:** merge to `main`; the folder is served at `/kidlearning-/brain-island/`.
- **cPanel:** upload the contents of `brain-island/` to a folder under `public_html` (File Manager or FTP). No PHP or database is needed for Phase 1. Make sure HTTPS is on.

## Folder layout

```
brain-island/
  index.html            entry page: CSP, fonts, the scripts in load order
  css/tokens.css        design tokens (colours, type, spacing, shadows; day + night)
  css/app.css           components and screens
  js/core/              util.js (helpers), i18n.js (languages), store.js (save + derived values)
  js/data/islands.js    islands, games, bridges, badges (text is i18n keys only)
  js/data/rewards.js    gem shop (accessories, decorations), island trophies
  js/views/             art.js (Ollie the owl, island drawings), common.js (top bar, language selector…),
                        onboard.js, dashboard.js (+ achievement gallery), map.js, island.js, profile.js, shop.js (My Island + gem shop)
  js/core/              … also sound.js (Web Audio effects + mute), numwords.js (numbers as words), progress.js (stars, XP, gems, badges)
  js/games/             shell.js (intro, practice, levels, question engine, results) + one file per game
  js/app.js             router (… #/play/<game>), (#/dashboard, #/map, #/island/<id>, #/badges, #/profile), click handler, start-up
  languages/            zh.json, en.json, ms.json: every piece of interface text
  content/              items.json (pictures + names in 3 languages), word-problems.json (story templates)
  assets/               (later) images and sounds
  js/core/cloud.js      Supabase sign-in, results outbox, save backup, homework, game switches
  js/views/             … grownups.js (grown-up check, sign-in, parent), teach-admin.js (teacher, admin), reports.js (charts)
  supabase/             schema.sql + seed.sql (run in Supabase SQL Editor) and SETUP.md
  tools/check.mjs       validator
  docs/                 PLAN.md, DESIGN.md
  DEVELOPMENT_PROGRESS.md
```
