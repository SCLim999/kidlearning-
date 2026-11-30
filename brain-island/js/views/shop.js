/* 🏝️ My Island: the child's own island to decorate, the gem shop (avatar accessories + decorations) and the wardrobe.
   Route #/myisland. Placing and moving decorations is free; buying uses gems earned by playing. */
function avatarHtml(size, s) {
  s = s || BI.save; const w = s.wear, acc = sl => { const a = ACCESSORIES.find(x => x.id === w[sl]); return a ? `<span class="acc acc-${sl}" aria-hidden="true">${a.e}</span>` : ''; };
  return `<span class="avx" style="--sz:${size}px"><span class="ave">${esc(s.player.avatar)}</span>${acc('hat')}${acc('face')}${acc('hand')}</span>`;
}
const MY_ZOOM = [1, 1.5, 2, 3];
/* after each draw of #/myisland: keep the zoomed island scrolled where the child left it (tapping a spot redraws the page) */
function myMount() {
  const box = document.querySelector('.isle-zoom'), my = BI.my; if (!box || !my) return;
  if (my.zoom > 1) { if (my.sx == null) { my.sx = (box.scrollWidth - box.clientWidth) / 2; my.sy = (box.scrollHeight - box.clientHeight) / 2; } box.scrollLeft = my.sx; box.scrollTop = my.sy; }
  document.documentElement.classList.toggle('bi-lock', !!my.full);
  if (my.full) { const f = document.querySelector('.my-isle.full .zfull'); if (f && !document.activeElement.closest('.my-isle')) f.focus({ preventScroll: true }); }
  box.addEventListener('scroll', () => { my.sx = box.scrollLeft; my.sy = box.scrollTop; }, { passive: true });
}
/* full screen: the island card covers the whole page (the picker opens inside it); where the browser allows, the page also
   goes into real full screen (not on iPhone). Esc, ✕ or leaving the page ends it. */
function myFull(on) {
  const my = BI.my || (BI.my = { tab: 'decor', slot: -1 }), d = document, fsEl = d.fullscreenElement || d.webkitFullscreenElement;
  my.full = !!on; my.sx = my.sy = null;
  try { if (on && !fsEl) { const el = d.documentElement, rq = el.requestFullscreen || el.webkitRequestFullscreen; if (rq) { const pr = rq.call(el); if (pr && pr.catch) pr.catch(() => {}); } }
    else if (!on && fsEl) { const ex = d.exitFullscreen || d.webkitExitFullscreen; if (ex) { const pr = ex.call(d); if (pr && pr.catch) pr.catch(() => {}); } } } catch (e) {}
  if (!on) d.documentElement.classList.remove('bi-lock');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && BI.my && BI.my.full && route().page === 'myisland') { myFull(false); render(); } });
function vMyIsland() {
  const s = BI.save, v = BI.my || (BI.my = { tab: 'decor', slot: -1 });
  const slotXY = i => { const r = Math.floor(i / 3), c = i % 3; return [150 + (c - r) * 48, 98 + (c + r) * 23]; };
  const z = MY_ZOOM.includes(v.zoom) ? v.zoom : 1;
  const isle = `<svg viewBox="0 0 300 260" class="myisle" style="--z:${z}" role="group" aria-label="${T('my.title')}">
    <ellipse cx="156" cy="196" rx="146" ry="46" class="i-shadow"/><ellipse cx="150" cy="168" rx="140" ry="62" class="i-side"/>
    <ellipse cx="150" cy="150" rx="140" ry="62" class="i-sand"/><ellipse cx="150" cy="146" rx="116" ry="50" class="i-grass-side"/><ellipse cx="150" cy="140" rx="116" ry="50" class="i-grass"/>
    ${s.myIsland.map((id, i) => { const [x, y] = slotXY(i), d = DECOR.find(q => q.id === id), on = v.slot === i;
      return `<g class="slot${on ? ' on' : ''}${d ? ' full' : ''}" data-act="myslot" data-v="${i}" role="button" tabindex="0" aria-label="${T('my.slot', { n: i + 1 })}${d ? '：' + T('decor.' + d.id) : ''}">
        <ellipse cx="${x}" cy="${y + 8}" rx="26" ry="11" class="pad"/>${d ? `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="40">${d.e}</text>` : `<text x="${x}" y="${y + 14}" text-anchor="middle" font-size="18" class="plus">+</text>`}</g>`; }).join('')}
    <g transform="translate(272,60)" class="flag" aria-hidden="true"><path d="M0 0 v70" stroke="#93602F" stroke-width="4"/><path d="M2 2 h34 l-8 10 l8 10 h-34 Z" fill="var(--brand)"/></g></svg>`;
  const ownedDecor = DECOR.filter(d => s.owned.includes(d.id));
  const picker = v.slot >= 0 ? `<section class="card picker" aria-labelledby="pk-h"><h2 id="pk-h">${T('my.pick', { n: v.slot + 1 })}</h2>
      ${ownedDecor.length ? `<div class="shop-grid small">${ownedDecor.map(d => `<button class="item own" data-act="myplace" data-v="${d.id}"><span class="ie">${d.e}</span><b>${T('decor.' + d.id)}</b></button>`).join('')}</div>` : `<p>${T('my.noneYet')}</p>`}
      <div class="row-btns">${s.myIsland[v.slot] ? `<button class="btn" data-act="myclear">🧹 ${T('my.clear')}</button>` : ''}<button class="btn" data-act="myclose">${T('my.done')}</button></div></section>` : '';
  const item = (it, kind) => { const own = s.owned.includes(it.id), wearing = kind === 'acc' && s.wear[it.slot] === it.id, can = s.gems >= it.price;
    return `<button class="item${own ? ' own' : ''}${wearing ? ' wearing' : ''}" data-act="${own ? (kind === 'acc' ? 'mywear' : 'myhint') : 'mybuy'}" data-v="${it.id}" ${!own && !can ? 'aria-disabled="true"' : ''}>
      <span class="ie">${it.e}</span><b>${T((kind === 'acc' ? 'acc.' : 'decor.') + it.id)}</b>
      <small>${own ? (kind === 'acc' ? T(wearing ? 'my.wearing' : 'my.wear') : T('my.owned')) : `💎 ${it.price}${can ? '' : ' · ' + T('my.needMore', { n: it.price - s.gems })}`}</small></button>`; };
  return topBar('myisland') + `<main class="page my-page">
    <div class="my-head"><h1 class="page-h">🏝️ ${T('my.title')}</h1><span class="pill gems">💎 ${s.gems} ${T('rew.gems')}</span></div>
    <div class="my-grid"><section class="card my-isle${v.full ? ' full' : ''}${v.full && v.slot >= 0 ? ' picking' : ''}${z > 1 ? ' z' : ''}"${v.full ? ` role="dialog" aria-modal="true" aria-label="${T('my.title')}"` : ''}><div class="zoom-bar" role="group" aria-label="${T('my.zoom')}">
        <button class="zbtn" data-act="myzoom" data-v="-1" aria-label="${T('my.zoomOut')}" ${z <= 1 ? 'disabled' : ''}>－</button><span class="zval" aria-live="polite">${z}×</span>
        <button class="zbtn" data-act="myzoom" data-v="1" aria-label="${T('my.zoomIn')}" ${z >= MY_ZOOM[MY_ZOOM.length - 1] ? 'disabled' : ''}>＋</button>
        <button class="zbtn zfull" data-act="myfull" aria-label="${T(v.full ? 'my.exitFull' : 'my.full')}" title="${T(v.full ? 'my.exitFull' : 'my.full')}">${v.full ? '✕' : '⛶'}</button></div>
      <div class="isle-zoom${z > 1 ? ' zoomed' : ''}">${isle}</div><p class="note center">${T('my.tapSlot')}</p>${v.full ? picker : ''}</section>
      <section class="card my-me"><div class="me-big">${avatarHtml(110)}</div><h2>${esc(s.player.nick)}</h2><p class="note">${T('my.meNote')}</p></section></div>
    ${v.full ? '' : picker}
    <section aria-labelledby="shop-h"><div class="shop-head"><h2 id="shop-h" class="sec-h">💎 ${T('my.shop')}</h2>
      <div class="langsel seg" role="tablist">${[['decor', '🌴'], ['acc', '🎩']].map(([k, e]) => `<button class="lang${v.tab === k ? ' on' : ''}" role="tab" aria-selected="${v.tab === k}" data-act="mytab" data-v="${k}">${e} ${T('my.tab.' + k)}</button>`).join('')}</div></div>
      <p class="note">${T('my.earnHow')}</p>
      ${v.tab === 'acc' ? ACC_SLOTS.map(sl => `<h3 class="slot-h">${T('my.slotName.' + sl)}</h3><div class="shop-grid">${ACCESSORIES.filter(a => a.slot === sl).map(a => item(a, 'acc')).join('')}</div>`).join('')
        : `<div class="shop-grid">${DECOR.map(d => item(d, 'decor')).join('')}</div>`}
    </section></main>`;
}
function myAct(a, v) {
  const s = BI.save, my = BI.my || (BI.my = { tab: 'decor', slot: -1 });
  switch (a) {
    case 'mytab': if (v === 'acc' || v === 'decor') { my.tab = v; render(); } return true;
    case 'myslot': { const i = +v; if (i >= 0 && i < MY_SLOTS) { my.slot = my.slot === i ? -1 : i; sfx('tap'); render(); const p = document.querySelector('.picker'); if (p) p.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' }); } return true; }
    case 'myplace': if (my.slot >= 0 && s.owned.includes(v) && DECOR.some(d => d.id === v)) { s.myIsland[my.slot] = v; const got = checkBadges(); save(); my.slot = -1; sfx('good'); render(); got.forEach(badgeToast); } return true;
    case 'myclear': if (my.slot >= 0) { s.myIsland[my.slot] = ''; save(); my.slot = -1; render(); } return true;
    case 'myclose': my.slot = -1; render(); return true;
    case 'myfull': myFull(!my.full); sfx('tap'); render(); return true;
    case 'myzoom': { const cur = MY_ZOOM.indexOf(my.zoom || 1), nx = MY_ZOOM[Math.max(0, Math.min(MY_ZOOM.length - 1, (cur < 0 ? 0 : cur) + Math.sign(+v || 0)))];
      if (nx !== (my.zoom || 1)) { my.zoom = nx; my.sx = my.sy = null; sfx('tap'); render(); } return true; }
    case 'mybuy': { const it = ACCESSORIES.find(x => x.id === v) || DECOR.find(x => x.id === v); if (!it) return true;
      if (s.gems < it.price) { sfx('oops'); toast(t('my.needMore', { n: it.price - s.gems })); return true; }
      const got = buyThing(v); if (got) { sfx('win'); toast(t('my.bought', { item: t((ACCESSORIES.includes(it) ? 'acc.' : 'decor.') + it.id) })); if (ACCESSORIES.includes(it)) { s.wear[it.slot] = it.id; save(); } render(); got.forEach(badgeToast); } return true; }
    case 'mywear': { const it = ACCESSORIES.find(x => x.id === v); if (it && s.owned.includes(v)) { s.wear[it.slot] = s.wear[it.slot] === v ? '' : v; save(); sfx('tap'); render(); } return true; }
    case 'myhint': toast(t('my.placeHint')); return true;
  }
  return false;
}
function badgeToast(id) { const b = BADGES.find(x => x.id === id); if (b) setTimeout(() => toast(b.icon + ' ' + t('res.badge', { badge: t('badge.' + id + '.name') }) + ' · 💎 +' + BADGE_GEMS), 600); }
