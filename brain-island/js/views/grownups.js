/* 🔐 Grown-ups area: #/account (sign in, choose parent or teacher), #/parent[/<child>], #/teacher[/<class>], #/admin.
   A quick grown-up check (a times sum) guards it for 10 minutes so a child cannot wander in. Data comes from Supabase and
   is kept in BI.g (cleared on sign-out). Every screen works with the keyboard and in all three languages. */
BI.g = { gateUntil: 0, gq: null, step: 'email', email: '', msg: '', busy: false, data: {}, loading: {} };
function gateOk() { let s = 0; try { s = +sessionStorage.getItem('bi-gate') || 0; } catch (e) {} return Date.now() < Math.max(BI.g.gateUntil, s); }
function vGate(next) {
  const g = BI.g; if (!g.gq) { const a = 11 + Math.floor(Math.random() * 9), b = 3 + Math.floor(Math.random() * 7); g.gq = { a, b }; }
  return topBar('') + `<main class="page narrow"><section class="card gate"><h1>🔐 ${T('gate.title')}</h1><p>${T('gate.why')}</p>
    <label class="field" for="gate-in"><span class="flabel">${g.gq.a} × ${g.gq.b} = ?</span><input id="gate-in" inputmode="numeric" maxlength="4" autocomplete="off"></label>
    ${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}<button class="btn big brand" data-act="gate" data-v="${esc(next)}">${T('gate.go')}</button></section></main>`;
}
/* run an async action, show "working…" and any error, then redraw */
async function gAct(fn) { const g = BI.g; g.busy = true; g.msg = ''; render(); try { await fn(); } catch (e) { g.msg = cloudMsg(e); } g.busy = false; render(); }
function cloudMsg(e) { const m = String(e && e.message || e); return /fetch|network|Failed/i.test(m) ? t('cloud.offline') : m; }
/* fetch something once per visit; views call it and show "loading" until it arrives */
function need(key, loader) { const g = BI.g; if (key in g.data) return g.data[key]; if (!g.loading[key]) { g.loading[key] = true; loader().then(v => { g.data[key] = v; }).catch(e => { g.data[key] = null; g.msg = cloudMsg(e); }).finally(() => { g.loading[key] = false; render(); }); } return undefined; }
function forget(...keys) { keys.forEach(k => delete BI.g.data[k]); }
const loadingHtml = () => `<p class="note">⏳ ${T('cloud.loading')}</p>`;
const busyAttr = () => BI.g.busy ? 'disabled aria-busy="true"' : '';

function vAccount() {
  const g = BI.g;
  if (!cloudOn()) return topBar('') + `<main class="page narrow"><section class="card"><h1>🔐 ${T('acc.title')}</h1><p>${T('acc.noCloud')}</p></section></main>`;
  if (!gateOk()) return vGate('#/account');
  let body;
  if (!CL.sb) body = g.step === 'code'
    ? `<p>${T('acc.codeSent', { email: esc(g.email) })}</p><label class="field" for="acc-code"><span class="flabel">${T('acc.code')}</span><input id="acc-code" maxlength="2000" autocomplete="one-time-code" placeholder="123456"></label>
       <div class="row-btns"><button class="btn big brand" data-act="accverify" ${busyAttr()}>${T('acc.signIn')}</button><button class="btn" data-act="accback">${T('acc.otherEmail')}</button></div>`
    : `<p>${T('acc.why')}</p><label class="field" for="acc-email"><span class="flabel">${T('acc.email')}</span><input id="acc-email" type="email" maxlength="120" autocomplete="email" value="${esc(g.email)}"></label>
       <button class="btn big brand" data-act="accsend" ${busyAttr()}>${T('acc.sendCode')}</button><p class="note">🔒 ${T('acc.privacy')}</p>`;
  else if (CL.profile === undefined) { if (!g.loading.profile) { g.loading.profile = true; loadProfile().catch(e => { g.msg = cloudMsg(e); CL.profile = null; }).finally(() => { g.loading.profile = false; render(); }); } body = loadingHtml(); }
  else if (!CL.profile) body = `<p>${T('acc.chooseRole')}</p><div class="role-pick">${['parent', 'teacher'].map(r => `<button class="lvl-card role-${r}" data-act="accrole" data-v="${r}" ${busyAttr()}><span class="big-ic">${r === 'parent' ? '👨‍👩‍👧' : '🧑‍🏫'}</span><b>${T('role.' + r)}</b><small>${T('role.' + r + '.what')}</small></button>`).join('')}</div>
      <label class="field" for="acc-name"><span class="flabel">${T('acc.displayName')}</span><input id="acc-name" maxlength="40" autocomplete="off"></label>`;
  else { const r = CL.profile.role;
    body = `<p>${T('acc.signedInAs', { email: esc(CL.sb.email || '') })} · <span class="pill">${T('role.' + r)}</span></p>
      <div class="row-btns">${r === 'parent' || r === 'admin' ? `<a class="btn big brand" href="#/parent">👨‍👩‍👧 ${T('nav.parent')}</a>` : ''}${r === 'teacher' ? `<a class="btn big brand" href="#/teacher">🧑‍🏫 ${T('nav.teacher')}</a>` : ''}${r === 'admin' ? `<a class="btn big" href="#/admin">🛠️ ${T('nav.admin')}</a>` : ''}</div>
      <div class="row-btns"><button class="btn" data-act="accout">${T('acc.signOut')}</button><button class="btn warn" data-act="accdelete" ${busyAttr()}>${T('acc.deleteAll')}</button></div>`; }
  return topBar('') + `<main class="page narrow"><section class="card acc"><h1>🔐 ${T('acc.title')}</h1>${body}${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}</section></main>`;
}

/* ---------- parent ---------- */
function vParent(sid) {
  if (!gateOk()) return vGate('#/parent' + (sid ? '/' + sid : ''));
  if (!CL.sb || !CL.profile) return vAccount();
  const g = BI.g, kids = need('kids', () => rest('bi_students?select=id,nickname,avatar,age_band,created_at&parent_id=eq.' + sbUid() + '&order=created_at'));
  if (kids === undefined) return topBar('') + `<main class="page">${loadingHtml()}</main>`;
  const list = kids || [], linked = BI.save.link && BI.save.link.sid, kid = sid && list.find(k => k.id === sid);
  if (kid) return vChild(kid, linked);
  const p = BI.save.player, here = list.find(k => k.id === linked);
  return topBar('') + `<main class="page"><a class="back" href="#/account">⬅ ${T('acc.title')}</a><h1 class="page-h">👨‍👩‍👧 ${T('nav.parent')}</h1>
    <section class="card device-card"><h2>📱 ${T('par.thisDevice')}</h2>
      ${here ? `<p>${T('par.linked', { nick: esc(here.nickname) })}</p><button class="btn" data-act="parunlink">${T('par.unlink')}</button>`
        : p && p.nick ? `<p>${T('par.linkWhat', { nick: esc(p.nick) })}</p><label class="check"><input type="checkbox" id="par-consent"> ${T('par.consent')}</label>
          <button class="btn big brand" data-act="parlink" ${busyAttr()}>🔗 ${T('par.link', { nick: esc(p.nick) })}</button>` : `<p>${T('par.noExplorer')}</p>`}</section>
    <h2 class="sec-h">${T('par.children')}</h2>
    ${list.length ? `<div class="kid-grid">${list.map(k => `<article class="card kid-card"><span class="big-ic" aria-hidden="true">${esc(k.avatar)}</span><b>${esc(k.nickname)}</b><small>${T('age.' + k.age_band)}${k.id === linked ? ' · 📱 ' + T('par.onThis') : ''}</small>
      <div class="row-btns"><a class="btn brand" href="#/parent/${k.id}">📊 ${T('par.report')}</a>${k.id === linked ? '' : `<button class="btn" data-act="paruse" data-v="${k.id}" ${busyAttr()}>📲 ${T('par.useHere')}</button>`}</div></article>`).join('')}</div>`
      : `<p class="note">${T('par.none')}</p>`}
    ${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}</main>`;
}
function vChild(k, linked) {
  const g = BI.g, rows = need('res:' + k.id, () => rest('bi_game_results?select=game_id,level,correct,total,stars,played_at,bi_game_sessions(seconds)&student_id=eq.' + k.id + '&order=played_at.desc&limit=1000'));
  const cls = need('cls:' + k.id, () => rest('bi_class_members?select=class_id,joined_at,bi_classes(name,code)&student_id=eq.' + k.id));
  return topBar('') + `<main class="page"><a class="back" href="#/parent">⬅ ${T('nav.parent')}</a>
    <h1 class="page-h">${esc(k.avatar)} ${esc(k.nickname)}</h1>
    <section class="card"><h2>📊 ${T('rep.title')}</h2>${rows === undefined ? loadingHtml() : reportHtml(reportOf(rows))}</section>
    <section class="card"><h2>🏫 ${T('par.classes')}</h2>${cls === undefined ? loadingHtml() : (cls || []).length ? `<ul class="plain">${cls.map(c => `<li><b>${esc(c.bi_classes ? c.bi_classes.name : '')}</b> <button class="btn small" data-act="parleave" data-v="${c.class_id}" data-k="${k.id}">${T('par.leave')}</button></li>`).join('')}</ul>` : `<p class="note">${T('par.noClass')}</p>`}
      <label class="field" for="par-code"><span class="flabel">${T('par.joinCode')}</span><input id="par-code" maxlength="6" autocomplete="off" style="text-transform:uppercase" placeholder="ABC234"></label>
      <p class="note">${T('par.joinNote')}</p><button class="btn brand" data-act="parjoin" data-v="${k.id}" ${busyAttr()}>➕ ${T('par.join')}</button></section>
    <section class="card"><h2>✏️ ${T('par.edit')}</h2><label class="field" for="par-nick"><span class="flabel">${T('ob.nick')}</span><input id="par-nick" maxlength="12" value="${esc(k.nickname)}"></label>
      <div class="ages" role="radiogroup" aria-label="${T('ob.age')}">${AGES.map(a => `<button class="age${(g.editAge || k.age_band) === a ? ' on' : ''}" data-act="parage" data-v="${a}" role="radio" aria-checked="${(g.editAge || k.age_band) === a}"><b>${T('age.' + a)}</b></button>`).join('')}</div>
      <div class="row-btns"><button class="btn brand" data-act="parsave" data-v="${k.id}" ${busyAttr()}>💾 ${T('profile.save')}</button><button class="btn warn" data-act="pardel" data-v="${k.id}" ${busyAttr()}>🗑️ ${T('par.delete')}</button></div></section>
    ${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}</main>`;
}

/* ---------- clicks ---------- */
function grownAct(a, v, el) {
  const g = BI.g, val = id => ((document.getElementById(id) || {}).value || '').trim();
  switch (a) {
    case 'gate': { const x = +val('gate-in'); if (g.gq && x === g.gq.a * g.gq.b) { g.gateUntil = Date.now() + 10 * 60e3; try { sessionStorage.setItem('bi-gate', String(g.gateUntil)); } catch (e) {} g.gq = null; g.msg = ''; if (/^#\/[\w/-]*$/.test(v || '')) go(v); else render(); } else { g.gq = null; g.msg = t('gate.wrong'); render(); } return true; }
    case 'accsend': { const em = val('acc-email').toLowerCase(); if (!/^[^\s@]{1,64}@[^\s@]{1,100}\.[a-z]{2,}$/.test(em)) { g.msg = t('acc.badEmail'); render(); return true; }
      g.email = em; gAct(async () => { await sendCode(em); g.step = 'code'; }); return true; }
    case 'accverify': { const raw = val('acc-code'), link = /^https:\/\//i.test(raw), code = raw.replace(/\s/g, '');
      if (!link && !/^\d{6,10}$/.test(code)) { g.msg = t('acc.badCode'); render(); return true; }
      gAct(async () => { if (link) await verifyLink(raw); else await verifyCode(g.email, code); g.step = 'email'; CL.profile = undefined; await loadProfile(); await loadAssignments(); flushSoon(0); }); return true; }
    case 'accback': g.step = 'email'; g.msg = ''; render(); return true;
    case 'accrole': if (v === 'parent' || v === 'teacher') gAct(async () => { await rpc('bi_set_role', { p_role: v, p_name: val('acc-name').slice(0, 40) }); await loadProfile(); }); return true;
    case 'accout': signOut().then(() => { g.data = {}; CL.assignments = null; render(); }); return true;
    case 'accdelete': if (confirm(t('acc.deleteAsk'))) gAct(async () => { await rpc('bi_delete_me'); if (BI.save.link) { delete BI.save.link; save(); } await signOut(); g.data = {}; }); return true;
    case 'parlink': { if (!document.getElementById('par-consent') || !document.getElementById('par-consent').checked) { g.msg = t('par.consentNeeded'); render(); return true; }
      const p = BI.save.player; gAct(async () => { const rows = await rest('bi_students', { method: 'POST', headers: { Prefer: 'return=representation' }, body: { parent_id: sbUid(), nickname: p.nick, avatar: p.avatar, age_band: p.age } });
        BI.save.link = { sid: rows[0].id }; save(); await uploadSave(); forget('kids'); }); return true; }
    case 'parunlink': if (confirm(t('par.unlinkAsk'))) { delete BI.save.link; save(); CL.assignments = null; render(); } return true;
    case 'paruse': if (UUID_RE.test(v) && confirm(t('par.useAsk'))) gAct(async () => { const r = await rest('bi_progress?select=data&student_id=eq.' + v);
        const data = r && r[0] ? normalize(r[0].data) : null; if (data && data.player) { BI.save = data; } else { const k = (g.data.kids || []).find(x => x.id === v); BI.save = blankSave(); BI.save.player = { nick: k.nickname, avatar: AVATARS.includes(k.avatar) ? k.avatar : AVATARS[0], age: k.age_band }; }
        BI.save.link = { sid: v }; save(); toast(t('par.usingNow', { nick: BI.save.player.nick })); await loadAssignments(); }); return true;
    case 'parjoin': { const code = val('par-code').toUpperCase(); if (!/^[A-Z2-9]{6}$/.test(code)) { g.msg = t('par.badCode'); render(); return true; }
      gAct(async () => { const name = await rpc('bi_join_class', { p_code: code, p_student: v }); toast(t('par.joined', { name })); forget('cls:' + v); if (BI.save.link && BI.save.link.sid === v) await loadAssignments(); }); return true; }
    case 'parleave': { const k = el.dataset.k; if (UUID_RE.test(v) && UUID_RE.test(k) && confirm(t('par.leaveAsk'))) gAct(async () => { await rest('bi_class_members?class_id=eq.' + v + '&student_id=eq.' + k, { method: 'DELETE' }); forget('cls:' + k); }); return true; }
    case 'parage': if (AGES.includes(v)) { g.editAge = v; render(); } return true;
    case 'parsave': { const nick = val('par-nick'); if (!NICK_RE.test(nick)) { g.msg = t('ob.nickErr'); render(); return true; }
      gAct(async () => { const body = { nickname: nick }; if (g.editAge) body.age_band = g.editAge; await rest('bi_students?id=eq.' + v, { method: 'PATCH', body }); g.editAge = null; forget('kids'); toast(t('profile.saved')); }); return true; }
    case 'pardel': if (UUID_RE.test(v) && confirm(t('par.deleteAsk'))) gAct(async () => { await rest('bi_students?id=eq.' + v, { method: 'DELETE' }); if (BI.save.link && BI.save.link.sid === v) { delete BI.save.link; save(); } forget('kids'); go('#/parent'); }); return true;
  }
  return teachAct(a, v, el);
}
