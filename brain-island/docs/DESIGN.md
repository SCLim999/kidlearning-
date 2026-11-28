# Brain Island visual design system

The direction is a sunny cartoon ocean world. Each island has its own colour and an animal guide. The main buttons have a chunky, toy-like feel, and the cards are soft and rounded. Reading areas stay plain and calm. The style should feel like a children's adventure game, not a school system.

All values live in `css/tokens.css`. Every colour has a night value for dark mode.

## Colour

| Role | Token | Day | Use |
|---|---|---|---|
| Ocean | `--ocean` / `--ocean-deep` | #4CC3E6 / #2A9BC9 | map sea, island shadows |
| Sand / grass | `--sand`, `--grass` (+ `-side`) | #F9E2A8 / #8ED36B | island top and its 2.5D side band |
| Wood | `--wood`, `--wood-dark` | #C98B52 / #93602F | bridges |
| Paper / card | `--paper`, `--card`, `--soft` | #FFF9EF / #FFF / #F2F7FC | page, cards, quiet areas |
| Text | `--ink`, `--muted` | #26324B / #66708A | all text |
| Brand | `--brand` | #FF8A3D | main action, current tab |
| Rewards | `--star`, `--gem`, `--energy`, `--xp` | #FFC531 / #4FA3FF / #3DD68C / #9B6BFF | stars, gems, Brain Energy, XP |
| Islands | `--is-<id>` + `--is-<id>-soft` | math #FF9F43 · memory #4CBF7A · logic #8E6CE0 · visual #3FA9F5 · focus #FF6B6B · creative #F368B0 | island identity: card tint, sign border, progress bar |

Text is always `--ink` on light fills, with 4.5:1 contrast or better. Island colours are used for borders, bars and tints, never behind long text.

## Type

- **Display:** Fredoka for headings, buttons and map signs.
- **Body:** Nunito, 700 weight by default.
- **Chinese:** PingFang SC, Noto Sans SC or Microsoft YaHei.
- **Scale:** 14 · 16 · 18 (body) · 22 · 30 · 40.
- Question text in the games will be 28–40.

## Shape and depth

| Element | Rule |
|---|---|
| Radii | 14, 20 or 28 |
| Main buttons | 3 px ink outline and a solid 5 px bottom edge (`--lift`); the edge presses down 4 px on tap (`--lift-press`) |
| Cards | 2 px light border and a soft drop shadow (`--card-shadow`) |
| Islands | 2.5D: a shadow in the sea, a sand side band, a sand top, a grass top tinted with the island colour, a decoration, the guide in a ring and a wooden-style name sign |

## Spacing

Steps of 4: 4 · 8 · 12 · 16 · 24 · 32. Touch targets are at least 44 px, and most are 52–64 px.

## Characters

- **Ollie the owl** (purple, gold crown) is the guide of the whole game. Ollie is an original SVG in `js/views/art.js` and has a happy mood and a thinking mood.
- **Island guides:**

  | Island | Guide |
  |---|---|
  | Math | 🦊 Fox |
  | Memory | 🐘 Elephant |
  | Logic | 🦉 Owl |
  | Visual | 🐙 Octopus |
  | Focus | 🦅 Eagle |
  | Creative | 🦜 Parrot |

  The guides are emoji for now; Phase 5 can draw them.

## Motion

Motion is gentle and slow, and only on the map: the player pin bobs, the next island's guide bobs, and the boat, clouds, balloon, whale and lighthouse beam drift. Everything stops under `prefers-reduced-motion`.

## Layout

| Width | Layout |
|---|---|
| Phone (< 480 px) | Top bar with icon tabs, one-column cards |
| Tablet (< 860 px) | Two-row top bar, two-column grids |
| Desktop | Content up to 1180 px wide |

The world map has two drawings. Below 700 px it uses a tall 600 × 1040 layout, where the islands zigzag upward and the name signs are 1.22× larger. Wider screens get a wide 1180 × 620 zigzag.
