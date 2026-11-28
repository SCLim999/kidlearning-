/* Player profile: change nickname, avatar, age band and language; start over (asks first). */
function vProfile() {
  const p = BI.save.player, d = BI.pdraft || (BI.pdraft = { nick: p.nick, avatar: p.avatar, age: p.age, err: '' });
  return topBar('profile') + `<main class="page"><h1 class="page-h">${esc(p.avatar)} ${T('nav.profile')}</h1>
    <section class="card ob-card">
      <label class="field" for="nick"><span class="flabel">${T('ob.nick')}</span><input id="nick" maxlength="12" autocomplete="off" value="${esc(d.nick)}"><small class="note">🔒 ${T('ob.nickSafe')}</small></label>
      <div class="field"><span class="flabel">${T('ob.avatar')}</span><div class="avatars" role="radiogroup" aria-label="${T('ob.avatar')}">${AVATARS.map(a => `<button class="av${d.avatar === a ? ' on' : ''}" data-act="pava" data-v="${a}" role="radio" aria-checked="${d.avatar === a}">${a}</button>`).join('')}</div></div>
      <div class="field"><span class="flabel">${T('ob.age')}</span><div class="ages" role="radiogroup" aria-label="${T('ob.age')}">${AGES.map(a => `<button class="age${d.age === a ? ' on' : ''}" data-act="page" data-v="${a}" role="radio" aria-checked="${d.age === a}"><b>${T('age.' + a)}</b><small>${T(rankKey(a))}</small></button>`).join('')}</div></div>
      <div class="field"><span class="flabel">${T('lang.choose')}</span>${langSelect('big')}</div>
      ${d.err ? `<p class="err" role="alert">${esc(d.err)}</p>` : ''}
      <button class="btn big brand" data-act="psave">💾 ${T('profile.save')}</button>
    </section>
    <section class="card danger"><h2>${T('profile.resetH')}</h2><p>${T('profile.resetText')}</p><button class="btn warn" data-act="preset">${T('profile.reset')}</button></section>
  </main>`;
}
function profileSave() {
  const d = BI.pdraft, nick = ((document.getElementById('nick') || {}).value || '').trim();
  if (!NICK_RE.test(nick)) { d.nick = nick; d.err = t('ob.nickErr'); render(); return; }
  if (BI.save.player && nick !== BI.save.player.nick) BI.save.nickOwn = true;
  BI.save.player = { nick, avatar: d.avatar, age: d.age }; save(); BI.pdraft = null; toast(t('profile.saved')); render();
}
