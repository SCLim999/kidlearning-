/* Player data, saved on this device in localStorage 'brain-island.v1'. Only a nickname is stored (no real name, no birthday:
   just an age band). Everything read back goes through normalize(), so an old or edited save can never break the app.
   Phase 4 adds accounts (parent / teacher / admin) on a server; this shape is what gets uploaded then. */
const SAVE_KEY = 'brain-island.v1';
const AVATARS = ['🐼', '🦊', '🐯', '🐨', '🐰', '🐸', '🐧', '🦁', '🐙', '🦄', '🐢', '🐬'];
const AGES = ['6-8', '9-10', '11-12'];
const NICK_RE = /^[\p{L}\p{N} _-]{1,12}$/u;
function blankSave() {
  return { v: 1, player: null, xp: 0, stars: 0, gems: 0, energy: { day: '', pts: 0 }, games: {}, badges: [], goal: { day: '', played: 0 }, history: [], owned: [], wear: { hat: '', face: '', hand: '' }, myIsland: Array(MY_SLOTS).fill(''), trophies: {}, seen: ['math', 'memory'], hunts: {}, huntView: 'iso', created: Date.now(), updated: Date.now() };
}
function normalize(o) {
  const b = blankSave(); if (!o || typeof o !== 'object') return b;
  const p = o.player && typeof o.player === 'object' ? o.player : null;
  b.player = p && typeof p.nick === 'string' && NICK_RE.test(p.nick.trim()) ? { nick: p.nick.trim(), avatar: AVATARS.includes(p.avatar) ? p.avatar : AVATARS[0], age: AGES.includes(p.age) ? p.age : AGES[0] } : null;
  b.xp = Math.max(0, Math.floor(num(o.xp))); b.stars = Math.max(0, Math.floor(num(o.stars))); b.gems = Math.max(0, Math.floor(num(o.gems)));
  if (o.energy && typeof o.energy === 'object') b.energy = { day: typeof o.energy.day === 'string' ? o.energy.day.slice(0, 10) : '', pts: clamp(Math.floor(num(o.energy.pts)), 0, 100) };
  if (o.goal && typeof o.goal === 'object') b.goal = { day: typeof o.goal.day === 'string' ? o.goal.day.slice(0, 10) : '', played: clamp(Math.floor(num(o.goal.played)), 0, 99) };
  // games: { gameId: { best: {easy,medium,hard} stars 0–3, plays } } — only ids that exist
  if (o.games && typeof o.games === 'object') for (const id of Object.keys(o.games)) {
    if (!GAMES.some(g => g.id === id)) continue; const g = o.games[id] || {}, best = g.best || {};
    b.games[id] = { plays: Math.max(0, Math.floor(num(g.plays))), best: { easy: clamp(Math.floor(num(best.easy)), 0, 3), medium: clamp(Math.floor(num(best.medium)), 0, 3), hard: clamp(Math.floor(num(best.hard)), 0, 3) } };
  }
  if (Array.isArray(o.badges)) b.badges = o.badges.filter(x => typeof x === 'string' && BADGES.some(bd => bd.id === x)).slice(0, 100);
  if (Array.isArray(o.history)) b.history = o.history.filter(h => h && GAMES.some(g => g.id === h.g) && ['easy', 'medium', 'hard'].includes(h.l)).slice(-200)
    .map(h => ({ g: h.g, l: h.l, c: clamp(Math.floor(num(h.c)), 0, 99), n: clamp(Math.floor(num(h.n)), 0, 99), sec: clamp(Math.floor(num(h.sec)), 0, 36000), d: typeof h.d === 'string' ? h.d.slice(0, 10) : '', st: clamp(Math.floor(num(h.st)), 0, 3) }));
  // Phase 3: bought things, what the avatar wears, the child's own island, trophies already rewarded, islands already seen open
  const known = id => ACCESSORIES.some(a => a.id === id) || DECOR.some(d => d.id === id);
  if (Array.isArray(o.owned)) b.owned = [...new Set(o.owned.filter(x => typeof x === 'string' && known(x)))];
  if (o.wear && typeof o.wear === 'object') for (const sl of ACC_SLOTS) { const id = o.wear[sl], a = ACCESSORIES.find(x => x.id === id); b.wear[sl] = a && a.slot === sl && b.owned.includes(id) ? id : ''; }
  if (Array.isArray(o.myIsland)) b.myIsland = Array.from({ length: MY_SLOTS }, (_, i) => { const id = o.myIsland[i]; return DECOR.some(d => d.id === id) && b.owned.includes(id) ? id : ''; });
  if (o.trophies && typeof o.trophies === 'object') for (const is of ISLANDS) if (own(o.trophies, is.id)) b.trophies[is.id] = Math.min(clamp(Math.floor(num(o.trophies[is.id])), 0, 3), islandTrophy(is, b));
  if (Array.isArray(o.seen)) b.seen = [...new Set(['math', 'memory', ...o.seen.filter(x => ISLANDS.some(i => i.id === x))])];
  // 3D treasure hunts: today's opened chests per island, and the camera the child likes
  if (o.hunts && typeof o.hunts === 'object') for (const is of ISLANDS) { const h = own(o.hunts, is.id) ? o.hunts[is.id] : null; if (h && typeof h.d === 'string' && Array.isArray(h.f)) b.hunts[is.id] = { d: h.d.slice(0, 10), f: [...new Set(h.f.filter(i => Number.isInteger(i) && i >= 0 && i < 3))] }; }
  b.huntView = o.huntView === 'fp' ? 'fp' : 'iso';
  // bridge to Momo: which Momo child this save belongs to; nickOwn = the nickname was changed here, so Momo's name no longer overrides it
  if (typeof o.momoKid === 'string' && /^[\w-]{1,40}$/.test(o.momoKid)) b.momoKid = o.momoKid;
  if (o.nickOwn === true) b.nickOwn = true;
  // Phase 4: which child profile this device's explorer belongs to (set by a signed-in parent)
  if (o.link && typeof o.link === 'object' && UUID_RE.test(o.link.sid || '')) b.link = { sid: o.link.sid };
  // total stars always follow the best results (they cannot be edited up on their own)
  b.stars = Object.values(b.games).reduce((a, x) => a + x.best.easy + x.best.medium + x.best.hard, 0);
  b.created = num(o.created, Date.now()); b.updated = num(o.updated, Date.now());
  return b;
}
function loadSave() { let o = null; try { o = JSON.parse(lsGet(SAVE_KEY) || 'null'); } catch (e) { o = null; } return normalize(o); }
function save() { BI.save.updated = Date.now(); lsSet(SAVE_KEY, JSON.stringify(BI.save)); if (BI.save.link && typeof flushSoon === 'function') flushSoon(4000); }
/* ---- derived values ---- */
/* level n needs 60·n·(n−1)/2 XP in total: 0, 60, 180, 360, … (each level a little longer than the last) */
function levelOf(xp) { let n = 1; while (60 * n * (n + 1) / 2 <= xp) n++; return n; }
function levelSpan(n) { const lo = 60 * n * (n - 1) / 2, hi = 60 * n * (n + 1) / 2; return { lo, hi }; }
function rankKey(age) { return age === '11-12' ? 'rank.master' : age === '9-10' ? 'rank.adventurer' : 'rank.beginner'; }
/* Brain Energy is a daily practice meter (0–100). It fills as you play and never stops you from playing. */
function energyToday() { const e = BI.save.energy; return e.day === todayKey() ? e.pts : 0; }
function goalToday() { const g = BI.save.goal; return g.day === todayKey() ? g.played : 0; }
function gameStars(id) { const g = BI.save.games[id]; return g ? g.best.easy + g.best.medium + g.best.hard : 0; }
function islandStars(is) { return is.games.reduce((a, id) => a + gameStars(id), 0); }
function islandMax(is) { return is.games.length * 9; }
function islandOpen(is) { return BI.save.stars + momoBonus() >= is.unlock; }
