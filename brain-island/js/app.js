/* Start-up, the hash router (#/dashboard, #/map, #/island/<id>, #/badges, #/profile) and the one delegated click handler. */
const app = document.getElementById('app');
function route() { const h = (location.hash || '').replace(/^#\/?/, ''); const [page, arg] = h.split('/'); return { page: page || 'dashboard', arg }; }
function render() {
  if (!I18N.ready) return;
  if (!BI.save.player) { app.innerHTML = vOnboard(); return; }
  const r = route(); BI.lastPortrait = MAP_PORTRAIT();
  app.innerHTML = r.page === 'map' ? vMap() : r.page === 'island' ? vIsland(r.arg) : r.page === 'badges' ? vBadges() : r.page === 'profile' ? vProfile() : vDashboard();
}
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const a = b.dataset.act, v = b.dataset.v;
  switch (a) {
    case 'lang': setLang(v); render(); break;
    case 'obava': if (AVATARS.includes(v)) { keepNick(); BI.draft.avatar = v; render(); } break;
    case 'obage': if (AGES.includes(v)) { keepNick(); BI.draft.age = v; render(); } break;
    case 'obstart': obStart(); break;
    case 'island': if (islandById(v)) go('#/island/' + v); break;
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
  const g = e.target.closest && e.target.closest('[data-act="island"]');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  if (e.key === 'Enter' && e.target.id === 'nick' && !BI.save.player) obStart();
});
window.addEventListener('hashchange', () => { BI.pdraft = null; render(); window.scrollTo(0, 0); });
window.addEventListener('resize', () => { if (route().page === 'map' && MAP_PORTRAIT() !== BI.lastPortrait) render(); });
window.addEventListener('storage', e => { if (e.key === SAVE_KEY) { BI.save = loadSave(); render(); } });
(async function boot() {
  try { await loadLanguages(); }
  catch (e) { app.innerHTML = `<main class="page"><div class="card"><h1>Brain Island</h1><p>The language files could not be loaded (${esc(e.message)}). Open this folder through a web server, e.g. <code>python -m http.server</code>, not by double-clicking index.html.</p></div></main>`; return; }
  BI.save = loadSave(); render();
})();
