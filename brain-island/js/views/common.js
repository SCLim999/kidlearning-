/* Shared pieces of every screen: the top bar (logo, navigation, player chip, language selector), the language
   selector itself, stat chips and progress bars. Views are template-string functions returning HTML. */
function langSelect(cls) {
  return `<div class="langsel ${cls || ''}" role="group" aria-label="${T('lang.choose')}">${LANGS.map(l => `<button class="lang${I18N.lang === l.id ? ' on' : ''}" data-act="lang" data-v="${l.id}" aria-pressed="${I18N.lang === l.id}" lang="${l.html}" title="${esc(l.label)}">${esc(l.short)}</button>`).join('')}</div>`;
}
function topBar(active) {
  const p = BI.save.player;
  if (!p) return `<header class="top"><a class="logo" href="#/" aria-label="${T('app.name')}">${ollie(44)}<span>${T('app.name')}</span></a><span></span><div class="top-r">${langSelect()}${cloudOn() ? `<a class="grown" href="#/account" aria-label="${T('nav.grownups')}">🔐</a>` : ''}</div></header>`;
  const tabs = [['dashboard', '🏠', 'nav.home'], ['map', '🗺️', 'nav.map'], ['myisland', '🏝️', 'nav.myisland'], ['badges', '🏅', 'nav.badges']];
  return `<header class="top">
    <a class="logo" href="#/dashboard" aria-label="${T('app.name')}">${ollie(44)}<span>${T('app.name')}</span></a>
    <nav class="tabs" aria-label="${T('nav.label')}">${tabs.map(([id, e, k]) => `<a class="tab${active === id ? ' on' : ''}" href="#/${id}" ${active === id ? 'aria-current="page"' : ''}><span aria-hidden="true">${e}</span><b>${T(k)}</b></a>`).join('')}</nav>
    <div class="top-r">${momoAll() ? `<a class="grown momo-link" href="../index.html" aria-label="${T('momo.back')}" title="${T('momo.back')}">🐼</a>` : ''}${langSelect()}${cloudOn() ? `<a class="grown" href="#/account" aria-label="${T('nav.grownups')}" title="${T('nav.grownups')}">🔐</a>` : ''}<a class="me" href="#/profile" aria-label="${T('nav.profile')}"><span class="ava">${avatarHtml(30)}</span><b>${esc(p.nick)}</b></a></div>
  </header>`;
}
function statChip(icon, val, label, cls) { return `<div class="chip ${cls || ''}"><span class="ci" aria-hidden="true">${icon}</span><b>${esc(val)}</b><small>${esc(label)}</small></div>`; }
function bar(pct, cls, label) { const p = clamp(Math.round(pct), 0, 100); return `<div class="pbar ${cls || ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"${label ? ` aria-label="${esc(label)}"` : ''}><i style="width:${p}%"></i></div>`; }
function starsRow(n, max) { let s = ''; for (let i = 0; i < max; i++) s += `<span class="st${i < n ? ' on' : ''}" aria-hidden="true">★</span>`; return `<span class="stars" aria-label="${esc(n + ' / ' + max)}">${s}</span>`; }
function speech(text, who) { return `<div class="speech"><div class="who">${who || ollie(64)}</div><p class="bub">${text}</p></div>`; }
