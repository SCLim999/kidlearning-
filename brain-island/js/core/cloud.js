/* Cloud: Supabase over plain fetch (no library). Same project as Momo, tables bi_* (supabase/schema.sql).
   · Grown-ups sign in with an email code (or a pasted sign-in link). The session is kept in localStorage 'momo-sb', shared with Momo (one sign-in for both).
   · A child has no login: a parent links the explorer on this device to a child profile (save.link.sid). From then on
     every finished round goes into the outbox (localStorage 'bi-outbox') and is sent to bi_submit_result() — at once when
     online, later when not. The whole save is also kept in bi_progress so the child can continue on another device.
   · Without a config the app is device-only and nothing here runs. */
const CLOUD = { url: 'https://zfqswquszixbwjhtwbin.supabase.co', key: 'sb_publishable_MCAN4I9RGXgUY2XnE1qUbA_yLT3usjO' };
const CL = { sb: null, profile: undefined, err: '', disabled: new Set(), assignments: null };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const cloudOn = () => /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(CLOUD.url) && CLOUD.key.length > 20;
const SB_KEY = 'momo-sb'; // shared with Momo: one sign-in for both apps
function sbLoad() { try { if (lsGet('bi-sb')) { if (!lsGet(SB_KEY)) lsSet(SB_KEY, lsGet('bi-sb')); try { localStorage.removeItem('bi-sb'); } catch (e) {} } const o = JSON.parse(lsGet(SB_KEY) || 'null'); CL.sb = o && typeof o.at === 'string' && typeof o.rt === 'string' ? { at: o.at, rt: o.rt, exp: num(o.exp), email: String(o.email || '').slice(0, 120) } : null; } catch (e) { CL.sb = null; } }
function sbSave() { try { localStorage.removeItem('bi-sb'); } catch (e) {} CL.sb ? lsSet(SB_KEY, JSON.stringify(CL.sb)) : (() => { try { localStorage.removeItem(SB_KEY); } catch (e) {} })(); }
function sbUid() { try { const p = JSON.parse(atob(CL.sb.at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); return UUID_RE.test(p.sub) ? p.sub : null; } catch (e) { return null; } }
function sbTake(j) { if (!j || !j.access_token) throw new Error('sign-in failed'); CL.sb = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (num(j.expires_in, 3600)) * 1000, email: String((j.user && j.user.email) || (CL.sb && CL.sb.email) || '').slice(0, 120) }; sbSave(); }
async function sbFresh() {
  sbLoad(); // Momo may have refreshed (and rotated) the shared session meanwhile
  if (!CL.sb || Date.now() < CL.sb.exp - 60e3) return;
  const r = await fetch(CLOUD.url + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: CLOUD.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: CL.sb.rt }) });
  if (!r.ok) { CL.sb = null; CL.profile = undefined; sbSave(); throw new Error(t('cloud.expired')); } sbTake(await r.json());
}
async function sbFetch(path, opt) {
  opt = opt || {}; if (opt.auth !== false) await sbFresh();
  const h = Object.assign({ apikey: CLOUD.key, 'Content-Type': 'application/json' }, opt.headers || {});
  if (opt.auth !== false && CL.sb) h.Authorization = 'Bearer ' + CL.sb.at;
  const r = await fetch(CLOUD.url + path, { method: opt.method || 'GET', headers: h, body: opt.body === undefined ? undefined : JSON.stringify(opt.body) });
  const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = null; }
  if (!r.ok) { const m = (j && (j.message || j.msg || j.error_description || j.error)) || ('HTTP ' + r.status); throw new Error(String(m).slice(0, 160)); }
  return j;
}
const rest = (path, opt) => sbFetch('/rest/v1/' + path, opt);
const rpc = (fn, args) => sbFetch('/rest/v1/rpc/' + fn, { method: 'POST', body: args || {} });
/* ---- sign in / out ---- */
async function sendCode(email) { await sbFetch('/auth/v1/otp', { method: 'POST', auth: false, body: { email, create_user: true } }); }
async function verifyCode(email, code) { sbTake(await sbFetch('/auth/v1/verify', { method: 'POST', auth: false, body: { type: 'email', email, token: code } })); }
async function verifyLink(txt) {
  let u; try { u = new URL(String(txt).trim()); } catch (e) { throw new Error(t('acc.notLink')); }
  const q = u.searchParams, h = new URLSearchParams(u.hash.slice(1));
  if (h.get('access_token') && h.get('refresh_token')) return sbTake({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: h.get('expires_in') });
  const th = q.get('token_hash') || q.get('token'), ty = q.get('type') || 'magiclink';
  if (!th || !/^[\w-]{6,200}$/.test(th) || !/^(magiclink|signup|email)$/.test(ty)) throw new Error(t('acc.notLink'));
  sbTake(await sbFetch('/auth/v1/verify', { method: 'POST', auth: false, body: { type: ty, token_hash: th } }));
}
async function signOut() { try { if (CL.sb) await sbFetch('/auth/v1/logout', { method: 'POST' }); } catch (e) {} CL.sb = null; CL.profile = undefined; sbSave(); }
async function loadProfile() {
  if (!CL.sb) { CL.profile = null; return null; } const uid = sbUid(); if (!uid) { CL.profile = null; return null; }
  const rows = await rest('bi_profiles?select=role,display_name&user_id=eq.' + uid); CL.profile = rows && rows[0] ? rows[0] : null; return CL.profile;
}
/* ---- results: queue, then send ---- */
function outbox() { try { const a = JSON.parse(lsGet('bi-outbox') || '[]'); return Array.isArray(a) ? a.slice(-300) : []; } catch (e) { return []; } }
function setOutbox(a) { lsSet('bi-outbox', JSON.stringify(a.slice(-300))); }
function queueResult(id, lvl, correct, total, ms) {
  const sid = BI.save.link && BI.save.link.sid; if (!cloudOn() || !sid) return;
  const a = outbox(); a.push({ sid, g: id, l: lvl, c: correct, n: total, s: clamp(Math.round(ms / 1000), 1, 7200), t: Date.now() }); setOutbox(a); flushSoon();
}
let flushT = 0, flushing = false;
function flushSoon(ms) { clearTimeout(flushT); flushT = setTimeout(flushOutbox, ms == null ? 400 : ms); }
async function flushOutbox() {
  if (flushing || !CL.sb || navigator.onLine === false) return; flushing = true;
  try {
    let a = outbox();
    while (a.length) { const x = a[0];
      try { await rpc('bi_submit_result', { p_student: x.sid, p_game: x.g, p_level: x.l, p_correct: x.c, p_total: x.n, p_seconds: x.s }); }
      catch (e) { if (/too fast/.test(e.message)) { flushSoon(3500); break; } if (/fetch|network|Failed/i.test(e.message)) break; /* refused as impossible: drop it */ }
      a = outbox().slice(1); setOutbox(a);
    }
    if (!outbox().length) await uploadSave();
  } finally { flushing = false; }
}
/* the whole device save, without the link itself */
async function uploadSave() {
  const sid = BI.save.link && BI.save.link.sid; if (!sid || !CL.sb) return;
  const data = Object.assign({}, BI.save); delete data.link;
  await rest('bi_progress?on_conflict=student_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: { student_id: sid, data, updated_at: new Date().toISOString() } });
  const badges = BI.save.badges.map(b => ({ student_id: sid, achievement_id: b }));
  if (badges.length) await rest('bi_student_rewards?on_conflict=student_id,achievement_id', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: badges }).catch(() => {});
}
/* which games an admin switched off (readable signed out too) */
async function loadGameSwitches() { try { const rows = await sbFetch('/rest/v1/bi_games?select=id,enabled', { auth: !!CL.sb }); CL.disabled = new Set((rows || []).filter(r => !r.enabled).map(r => r.id)); } catch (e) { /* offline: keep everything on */ } }
/* homework for the linked child */
async function loadAssignments() {
  const sid = BI.save.link && BI.save.link.sid; if (!sid || !CL.sb) { CL.assignments = null; return; }
  try {
    const mem = await rest('bi_class_members?select=class_id&student_id=eq.' + sid); const ids = (mem || []).map(m => m.class_id).filter(x => UUID_RE.test(x));
    CL.assignments = ids.length ? await rest('bi_assignments?select=id,game_id,level,due_on,note,created_at,bi_classes(name)&class_id=in.(' + ids.join(',') + ')&order=created_at.desc&limit=20') : [];
  } catch (e) { CL.assignments = null; }
}
async function cloudStart() {
  if (!cloudOn()) return; sbLoad();
  const h = new URLSearchParams(location.hash.slice(1)); // a magic link lands here with the tokens in the address
  if (h.get('access_token') && h.get('refresh_token')) { try { sbTake({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: h.get('expires_in') }); } catch (e) {} history.replaceState(null, '', location.pathname + '#/account'); }
  await loadGameSwitches();
  if (CL.sb) { try { await loadProfile(); } catch (e) { CL.err = e.message; } await loadAssignments(); flushSoon(0); }
  window.addEventListener('online', () => flushSoon(0));
  render();
}
