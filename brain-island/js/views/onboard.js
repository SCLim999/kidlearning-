/* First visit: pick a language, a nickname (never a real name), an animal avatar and an age band. Saved on this device only. */
function vOnboard() {
  const d = BI.draft || (BI.draft = { nick: '', avatar: AVATARS[0], age: '6-8', err: '' });
  return `<main class="onboard">
    <div class="ob-hero">${ollie(120)}<h1>${T('app.name')}</h1><p class="tag">${T('app.tagline')}</p></div>
    <section class="card ob-card" aria-labelledby="ob-h">
      <h2 id="ob-h">${T('ob.title')}</h2>
      <div class="field"><span class="flabel">${T('lang.choose')}</span>${langSelect('big')}</div>
      <label class="field" for="nick"><span class="flabel">${T('ob.nick')}</span>
        <input id="nick" maxlength="12" autocomplete="off" value="${esc(d.nick)}" placeholder="${T('ob.nickHint')}" aria-describedby="nick-note">
        <small id="nick-note" class="note">🔒 ${T('ob.nickSafe')}</small></label>
      <div class="field"><span class="flabel">${T('ob.avatar')}</span><div class="avatars" role="radiogroup" aria-label="${T('ob.avatar')}">${AVATARS.map(a => `<button class="av${d.avatar === a ? ' on' : ''}" data-act="obava" data-v="${a}" role="radio" aria-checked="${d.avatar === a}">${a}</button>`).join('')}</div></div>
      <div class="field"><span class="flabel">${T('ob.age')}</span><div class="ages" role="radiogroup" aria-label="${T('ob.age')}">${AGES.map(a => `<button class="age${d.age === a ? ' on' : ''}" data-act="obage" data-v="${a}" role="radio" aria-checked="${d.age === a}"><b>${T('age.' + a)}</b><small>${T(rankKey(a))}</small></button>`).join('')}</div></div>
      ${d.err ? `<p class="err" role="alert">${esc(d.err)}</p>` : ''}
      <button class="btn big brand" data-act="obstart">${T('ob.start')} ▶</button>
    </section></main>`;
}
function obStart() {
  const d = BI.draft, nick = (document.getElementById('nick') || {}).value || '';
  d.nick = nick.trim();
  if (!NICK_RE.test(d.nick)) { d.err = t('ob.nickErr'); render(); const el = document.getElementById('nick'); if (el) el.focus(); return; }
  BI.save.player = { nick: d.nick, avatar: d.avatar, age: d.age }; save(); BI.draft = null; location.hash = '#/dashboard'; render();
}
