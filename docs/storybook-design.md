# Momo 绘本 (storybook) design system

The art direction is a hand-painted storybook cartoon with a clay-style UI and a soft 2.5D adventure world. The proposal and the sample screens were reviewed before this was built.

Momo the panda is unchanged: the same `panda()` drawing, the same seven moods and the same accessories.

## Where it lives

| Part | File |
|---|---|
| Skin tokens (day + night) and clay tweaks | `css/skins.css` → `[data-skin="story"]` |
| Skin list (story first) | `js/core/look.js` → `SKINS` |
| Default for a new child | `js/core/state.js` → `blank()` `skin:'story'`; an unknown skin falls back to `story` (`js/parent/wordlists.js`) |
| 2.5D map (island side band, sea shadow, wooden path, clay stops with stars, chest) | `js/games/worlds.js` → `vWorld`, `mapStars`, `NSTARS`; styles under `.wmap` in `css/app.css` |
| Momo mood animations | `pandaDressed()` adds `mo-<mood>`; keyframes `moBob`/`moTilt`/`moNod`/`moHop`/`moBreathe` in `css/app.css` |

Every other skin (积木, 蜡笔, 像素, 水墨, 糖果, 星空霓虹, 立体, 折纸, 彩绘玻璃) still works and can be picked in 设置 › 画风. A child who already chose a skin keeps it.

## Tokens

**Colours (day)**

| Role | Colour |
|---|---|
| paper `--bg` | `#FFF6E8` |
| card `--surface` | `#FFFFFF` |
| text `--ink` | `#2A2F6B` (Momo's navy) |
| muted text | `#6E6890` |
| soft outline `--edge` | `#E6D3B3` |
| butter `--sun` | `#FFDE85` |
| rose `--pink` | `#F8A9BA` |
| mint | `#9FE0BF` |
| sky | `#7FBDF0` |
| good | `#3FB57A` |
| bad | `#F07C7C` |

**Subject colours**

| Subject | Colour |
|---|---|
| English | sky `#A3CEF6` |
| 国文 | rose `#F8A9BA` |
| 数学 | butter `#FFDE85` |
| 科学 | mint `#9FE0BF` |
| 华文 | peach `#FFB894` |
| 环游世界 | lilac `#C9B9F3` |

**Map colours**

| Part | Colour |
|---|---|
| sea | `#A9DDF2` |
| land | `#BDE59E` |
| sand | `#F7E1AE` |
| side band `--w-side` | `#E2C384` |
| land side `--w-landside` | `#8FC573` |
| path `--w-path` | `#E9C98E` |

**Night storybook (dark mode):** paper `#211F3D`, card `#302E58`, text `#F4F0FF`, and every colour above muted.

**Shape**

| Token | Value |
|---|---|
| `--bw` | `0` (no hard outlines) |
| `--rb` | 22 px (buttons) |
| `--rp` | 30 px (panels) |

**Clay shadow `--shb`**: a soft drop, an inner dark bottom edge and an inner light top edge:

```
0 10px 18px -8px var(--clay-drop), inset 0 -6px 0 var(--clay-dark), inset 0 5px 0 var(--clay-light)
```

Pressed: `--shpress` and `translateY(3px)`. Panels: `--shp`, a soft lift.

**Type:** Baloo 2 plus the system Chinese fonts, unchanged.

| Role | Size |
|---|---|
| Questions | 30–42 |
| Answer cards | 26–30 |
| Momo's speech | 17–19 |
| Notes | 14–16 |

**Spacing:** steps of 4: 8, 12, 16, 24, 32.

## Rules

- Questions and text sit on plain white or near-white cards. Colour is for buttons, subjects, rewards and the map.
- There are no large gradients. The paper has two very soft corner washes.
- Motion is small: a 4 % bob, 4° tilt, a nod, or a little hop when celebrating. It all stops under `prefers-reduced-motion`.
- New colours are tokens, with a night value in both dark blocks.
