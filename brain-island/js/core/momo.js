/* Bridge to Momo (the app one folder up, same website, so the same localStorage). The contract both apps keep:
   · same child   : Brain Island follows Momo's current child (localStorage 'momo-learn.v1' → ALL.cur / ALL.kids[cur].name, .avatar).
                    Each Momo child has its own Brain Island save: the active one lives in 'brain-island.v1' (save.momoKid = Momo's
                    child id), the others wait in 'brain-island.k.<id>'. Switching child in Momo switches it here too.
   · rewards      : every finished Brain Island round puts its stars into 'momo-bridge.v1' {inbox:[{id, kid, stars, t}]};
                    Momo adds them to that child's stars and bamboo and counts them in kid.fromBI.
                    Momo's own stars (stars − fromBI, so nothing goes round in a circle) help open islands here: 1 bonus ⭐ per 10.
   · one login    : both apps keep the grown-up's session in the same key 'momo-sb' (see cloud.js).
   Nothing here runs when there is no Momo data (Brain Island on its own still works). */
const MOMO_KEY = 'momo-learn.v1', BRIDGE_KEY = 'momo-bridge.v1', KID_RE = /^[\w-]{1,40}$/;
function momoAll() { try { const a = JSON.parse(lsGet(MOMO_KEY) || 'null'); return a && a.kids && typeof a.kids === 'object' ? a : null; } catch (e) { return null; } }
/* Momo's current child, cleaned: {id, name, avatar, own} — own = Momo stars not earned here */
function momoKid() {
  const a = momoAll(); if (!a || !KID_RE.test(String(a.cur)) || !own(a.kids, a.cur)) return null; const k = a.kids[a.cur] || {};
  const name = String(k.name || '').trim().slice(0, 12); if (!name) return null;
  return { id: String(a.cur), name: NICK_RE.test(name) ? name : name.replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 12) || 'Momo', avatar: AVATARS.includes(k.avatar) ? k.avatar : AVATARS[0], own: Math.max(0, Math.floor(num(k.stars)) - Math.floor(num(k.fromBI))) };
}
function momoBonus() { const k = BI.save && BI.save.momoKid ? momoKid() : null; return k && k.id === BI.save.momoKid ? Math.floor(k.own / 10) : 0; }
/* line Brain Island up with Momo's current child; returns true when the active child changed */
function followMomo() {
  const k = momoKid(); if (!k) return false;
  const s = BI.save;
  if (s.momoKid === k.id) { if (s.player && s.player.nick !== k.name && !s.nickOwn) { s.player.nick = NICK_RE.test(k.name) ? k.name : s.player.nick; save(); } return false; }
  if (s.player && !s.momoKid) { s.momoKid = k.id; save(); return true; }           // first meeting: this save is that child's
  if (s.player && s.momoKid) lsSet('brain-island.k.' + s.momoKid, JSON.stringify(s)); // put the other child's save away
  let next = null; try { next = JSON.parse(lsGet('brain-island.k.' + k.id) || 'null'); } catch (e) { next = null; }
  BI.save = normalize(next);
  if (!BI.save.player) BI.save.player = { nick: NICK_RE.test(k.name) ? k.name : 'Momo', avatar: k.avatar, age: '6-8' };
  BI.save.momoKid = k.id; save(); BI.play = null;
  return true;
}
/* stars from a finished round go to the same child in Momo (bamboo for the panda too) */
function sendToMomo(stars) {
  const kid = BI.save.momoKid; if (!kid || !momoAll() || !(stars > 0)) return;
  let b = null; try { b = JSON.parse(lsGet(BRIDGE_KEY) || 'null'); } catch (e) { b = null; }
  const inbox = b && Array.isArray(b.inbox) ? b.inbox.slice(-200) : [];
  inbox.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), kid, stars: clamp(Math.floor(stars), 1, 3), t: Date.now() });
  lsSet(BRIDGE_KEY, JSON.stringify({ inbox }));
}
