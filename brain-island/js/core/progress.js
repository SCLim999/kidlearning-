/* Results and rewards. Every finished round calls recordResult(); nothing else changes stars, XP or gems.
   · stars for a round: finishing always gives 1 ⭐; 70 % first-try → 2 ⭐; 90 % → 3 ⭐ (games may pass their own 1–3).
   · the player's total stars = the sum of the best stars of every game and level (replaying can only raise it, never farm it);
     islands open on that total (islands.js `unlock`).
   · XP: 10 per finished round + 2 per first-try answer. Gems: 1 for every new best star. Brain Energy +15 a round (daily meter, max 100).
   · medium opens after easy is finished once, hard after medium (levelOpen).
   · history keeps the last 200 rounds (game, level, first-try right, total, seconds, day) for the Phase 4 reports. */
const LEVELS = ['easy', 'medium', 'hard'];
function starsFor(correct, total) { const r = total ? correct / total : 0; return r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1; }
function levelOpen(id, lvl) { const g = BI.save.games[id]; if (lvl === 'easy') return true; const prev = LEVELS[LEVELS.indexOf(lvl) - 1]; return !!g && g.best[prev] > 0; }
function recordResult(id, lvl, r) {
  const s = BI.save, g = s.games[id] || (s.games[id] = { plays: 0, best: { easy: 0, medium: 0, hard: 0 } });
  const stars = clamp(r.stars || starsFor(r.correct, r.total), 1, 3), before = g.best[lvl] || 0, beforeTotal = s.stars;
  const openBefore = ISLANDS.filter(islandOpen).map(i => i.id), badgesBefore = s.badges.slice();
  g.plays++; if (stars > before) g.best[lvl] = stars;
  s.stars = Object.values(s.games).reduce((a, x) => a + x.best.easy + x.best.medium + x.best.hard, 0);
  const xp = 10 + 2 * (r.correct || 0), gems = Math.max(0, stars - before);
  s.xp += xp; s.gems += gems;
  const today = todayKey();
  if (s.energy.day !== today) s.energy = { day: today, pts: 0 }; s.energy.pts = Math.min(100, s.energy.pts + 15);
  if (s.goal.day !== today) s.goal = { day: today, played: 0 }; s.goal.played = Math.min(99, s.goal.played + 1);
  s.history.push({ g: id, l: lvl, c: r.correct || 0, n: r.total || 0, sec: Math.round((r.ms || 0) / 1000), d: today, st: stars });
  if (s.history.length > 200) s.history = s.history.slice(-200);
  for (const b of BADGES) if (!s.badges.includes(b.id) && b.rule(s)) s.badges.push(b.id);
  save();
  return { stars, best: Math.max(before, stars), newBest: stars > before, xp, gems, starGain: s.stars - beforeTotal,
    newIslands: ISLANDS.filter(i => islandOpen(i) && !openBefore.includes(i.id)).map(i => i.id), newBadges: s.badges.filter(b => !badgesBefore.includes(b)),
    levelUp: levelOf(s.xp) > levelOf(s.xp - xp) ? levelOf(s.xp) : 0 };
}
