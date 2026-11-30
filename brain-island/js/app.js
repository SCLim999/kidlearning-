/* Start-up, the hash router (#/dashboard, #/map, #/island/<id>, #/badges, #/profile) and the one delegated click handler. */
const app = document.getElementById('app');
function route() { const h = (location.hash || '').replace(/^#\/?/, ''); const [page, arg] = h.split('/'); return { page: page || 'dashboard', arg }; }
function render() {
  if (!I18N.ready || !BI.save) return;
  const r = route();
  if (!BI.save.player && !['account', 'parent', 'teacher', 'admin'].includes(r.page)) { app.innerHTML = vOnboard(); return; } BI.lastPortrait = MAP_PORTRAIT();
  app.innerHTML = r.page === 'account' ? vAccount() : r.page === 'parent' ? vParent(r.arg) : r.page === 'teacher' ? vTeacher(r.arg) : r.page === 'admin' ? vAdmin() : r.page === 'explore' ? vExplore(r.arg) : r.page === 'play' ? vPlay(r.arg) : r.page === 'map' ? vMap() : r.page === 'island' ? vIsland(r.arg) : r.page === 'myisland' ? vMyIsland() : r.page === 'badges' ? vBadges() : r.page === 'profile' ? vProfile() : vDashboard();
  if (r.page === 'explore') huntMount(); else huntUnmount();
  if (r.page === 'myisland') myMount(); else if (BI.my && BI.my.full) myFull(false);
  if (window.keepAwake) keepAwake(r.page === 'play' || r.page === 'explore'); // screen stays on while playing (../shared/wakelock.js)
}
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const a = b.dataset.act, v = b.dataset.v;
  if (playAct(a, v) || myAct(a, v) || grownAct(a, v, b)) return;
  switch (a) {
    case 'lang': setLang(v); render(); break;
    case 'obava': if (AVATARS.includes(v)) { keepNick(); BI.draft.avatar = v; render(); } break;
    case 'obage': if (AGES.includes(v)) { keepNick(); BI.draft.age = v; render(); } break;
    case 'obstart': obStart(); break;
    case 'island': if (islandById(v)) go('#/island/' + v); break;
    case 'badge': BI.badgeOpen = BADGES.some(b => b.id === v) ? v : null; render(); { const d = document.querySelector('.badge-detail'); if (d) d.focus(); } break;
    case 'badgeclose': BI.badgeOpen = null; render(); break;
    case 'pava': if (AVATARS.includes(v)) { keepNick(BI.pdraft); BI.pdraft.avatar = v; render(); } break;
    case 'page': if (AGES.includes(v)) { keepNick(BI.pdraft); BI.pdraft.age = v; render(); } break;
    case 'psave': profileSave(); break;
    case 'preset': if (confirm(t('profile.resetConfirm'))) { BI.save = blankSave(); save(); BI.pdraft = null; location.hash = ''; render(); } break;
  }
});
/* the nickname box keeps what was typed when another choice re-draws the form */
function keepNick(d) { d = d || BI.draft; const el = document.getElementById('nick'); if (d && el) d.nick = el.value; }
/* map islands are SVG groups with role=button: Enter / Space opens them */
app.addEventListener('keydown', e => {
  const g = e.target.closest && e.target.closest('svg [role="button"][data-act]');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  if (e.key === 'Enter' && e.target.id === 'nick' && !BI.save.player) obStart();
  const enterBtn = { 'gate-in': 'gate', 'acc-email': 'accsend', 'acc-code': 'accverify' }[e.target.id];
  if (e.key === 'Enter' && enterBtn) { const bb = app.querySelector(`[data-act="${enterBtn}"]`); if (bb) bb.click(); }
});
/* in a question game, keys 1–4 pick an answer (not while typing or with a button focused) */
document.addEventListener('keydown', e => {
  const st = BI.play; if (!st || st.phase !== 'play' || route().page !== 'play' || e.ctrlKey || e.metaKey || e.altKey || /^(input|textarea|select|button)$/i.test(e.target.tagName || '')) return;
  if (/^[1-9]$/.test(e.key)) { const b = app.querySelector(`[data-act="ans"][data-v="${+e.key - 1}"]:not([disabled])`); if (b) { e.preventDefault(); b.click(); } }
});
window.addEventListener('hashchange', () => { BI.pdraft = null; BI.my = null; BI.badgeOpen = null; BI.g.msg = ''; BI.g.editAge = null; if (route().page !== 'play') BI.play = null; render(); window.scrollTo(0, 0); });
window.addEventListener('resize', () => { if (route().page === 'map' && MAP_PORTRAIT() !== BI.lastPortrait) render(); });
window.addEventListener('storage', e => { if (e.key === SAVE_KEY) { BI.save = loadSave(); render(); } else if (e.key === MOMO_KEY && followMomo()) { toast(t('momo.switched', { nick: BI.save.player.nick })); render(); } else if (e.key === MOMO_KEY || e.key === 'momo-sb') render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && BI.save && followMomo()) { toast(t('momo.switched', { nick: BI.save.player.nick })); go('#/dashboard'); } });
(async function boot() {
  try { await loadLanguages(); await loadContent(); }
  catch (e) { app.innerHTML = `<main class="page"><div class="card"><h1>Brain Island</h1><p>The language files could not be loaded (${esc(e.message)}). Open this folder through a web server, e.g. <code>python -m http.server</code>, not by double-clicking index.html.</p></div></main>`; return; }
  BI.save = loadSave(); followMomo(); render();
  cloudStart();
})();
