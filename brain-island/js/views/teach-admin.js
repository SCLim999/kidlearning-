/* 🧑‍🏫 Teacher (#/teacher, #/teacher/<class>) and 🛠️ Admin (#/admin). A teacher sees only the children whose parent typed the
   class code. Admin sees totals, accounts and roles, and can switch games on or off — never children's saves. */
const PLAY_GAMES = () => GAMES.filter(g => g.phase <= 2);
function vTeacher(cid) {
  if (!gateOk()) return vGate('#/teacher' + (cid ? '/' + cid : ''));
  if (!CL.sb || !CL.profile) return vAccount();
  const g = BI.g, classes = need('classes', () => rest('bi_classes?select=id,name,code,created_at&teacher_id=eq.' + sbUid() + '&order=created_at'));
  if (classes === undefined) return topBar('') + `<main class="page">${loadingHtml()}</main>`;
  const c = cid && (classes || []).find(x => x.id === cid);
  if (c) return vClass(c);
  return topBar('') + `<main class="page"><a class="back" href="#/account">⬅ ${T('acc.title')}</a><h1 class="page-h">🧑‍🏫 ${T('nav.teacher')}</h1>
    ${(classes || []).length ? `<div class="kid-grid">${classes.map(k => `<a class="card kid-card cls" href="#/teacher/${k.id}"><span class="big-ic" aria-hidden="true">🏫</span><b>${esc(k.name)}</b><small>${T('tch.code')}: <code>${esc(k.code)}</code></small></a>`).join('')}</div>` : `<p class="note">${T('tch.none')}</p>`}
    <section class="card"><h2>➕ ${T('tch.new')}</h2><label class="field" for="tch-name"><span class="flabel">${T('tch.name')}</span><input id="tch-name" maxlength="40" placeholder="${T('tch.nameHint')}"></label>
      <button class="btn brand" data-act="tchnew" ${busyAttr()}>${T('tch.create')}</button></section>
    ${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}</main>`;
}
function vClass(c) {
  const g = BI.g, mem = need('mem:' + c.id, () => rest('bi_class_members?select=student_id,joined_at,bi_students(nickname,avatar,age_band)&class_id=eq.' + c.id + '&order=joined_at'));
  const ids = (mem || []).map(m => m.student_id).filter(x => UUID_RE.test(x));
  const rows = mem ? need('cres:' + c.id, () => ids.length ? rest('bi_game_results?select=student_id,game_id,level,correct,total,stars,played_at,bi_game_sessions(seconds)&student_id=in.(' + ids.join(',') + ')&order=played_at.desc&limit=5000') : Promise.resolve([])) : undefined;
  const asg = need('asg:' + c.id, () => rest('bi_assignments?select=id,game_id,level,due_on,note,created_at&class_id=eq.' + c.id + '&order=created_at.desc'));
  const per = mem && rows ? mem.map(m => { const rs = rows.filter(r => r.student_id === m.student_id), rep = reportOf(rs); return { m, rep }; }) : null;
  return topBar('') + `<main class="page"><a class="back" href="#/teacher">⬅ ${T('nav.teacher')}</a><h1 class="page-h">🏫 ${esc(c.name)}</h1>
    <section class="card code-card"><p>${T('tch.codeFor')}</p><p class="bigcode">${esc(c.code)}</p><p class="note">${T('tch.codeHow')}</p></section>
    <section class="card"><h2>👧 ${T('tch.students')}</h2>${per === null ? loadingHtml() : per.length ? `<div class="tbl"><table><thead><tr><th>${T('tch.child')}</th><th>${T('rep.rounds')}</th><th>${T('rep.accuracy')}</th><th>${T('rep.levelsDone')}</th><th>${T('tch.last')}</th><th></th></tr></thead><tbody>
      ${per.map(({ m, rep }) => `<tr><td>${esc(m.bi_students ? m.bi_students.avatar + ' ' + m.bi_students.nickname : '?')}</td><td>${rep.rounds}</td><td>${rep.acc == null ? '—' : rep.acc + '%'}</td><td>${rep.levels} / ${rep.levelsTotal}</td><td>${rep.last ? esc(rep.last.slice(0, 10)) : '—'}</td>
        <td><button class="btn small" data-act="tchremove" data-v="${m.student_id}" data-c="${c.id}">${T('tch.remove')}</button></td></tr>`).join('')}</tbody></table></div>` : `<p class="note">${T('tch.empty')}</p>`}</section>
    <section class="card"><h2>📊 ${T('tch.report')}</h2>${rows === undefined ? loadingHtml() : reportHtml(reportOf(rows || []))}</section>
    <section class="card"><h2>📌 ${T('tch.homework')}</h2>${asg === undefined ? loadingHtml() : (asg || []).length ? `<ul class="plain">${asg.map(x => { const done = per ? per.filter(p => (rows || []).some(r => r.student_id === p.m.student_id && r.game_id === x.game_id && r.level === x.level && r.played_at >= x.created_at)).length : 0;
        return `<li><b>${T('game.' + x.game_id + '.name')}</b> · ${T('level.' + x.level)}${x.due_on ? ' · ' + T('tch.due', { d: esc(x.due_on) }) : ''}${x.note ? ` — ${esc(x.note)}` : ''} <span class="pill">✅ ${done} / ${per ? per.length : 0}</span> <button class="btn small" data-act="tchundo" data-v="${x.id}" data-c="${c.id}">${T('tch.delete')}</button></li>`; }).join('')}</ul>` : `<p class="note">${T('tch.noHomework')}</p>`}
      <div class="hw-form"><label class="field" for="hw-game"><span class="flabel">${T('tch.game')}</span><select id="hw-game">${PLAY_GAMES().map(x => `<option value="${x.id}">${T('game.' + x.id + '.name')}</option>`).join('')}</select></label>
        <label class="field" for="hw-level"><span class="flabel">${T('tch.level')}</span><select id="hw-level">${LEVELS.map(l => `<option value="${l}">${T('level.' + l)}</option>`).join('')}</select></label>
        <label class="field" for="hw-due"><span class="flabel">${T('tch.dueDate')}</span><input id="hw-due" type="date"></label>
        <label class="field" for="hw-note"><span class="flabel">${T('tch.note')}</span><input id="hw-note" maxlength="200"></label></div>
      <button class="btn brand" data-act="tchset" data-v="${c.id}" ${busyAttr()}>📌 ${T('tch.setHomework')}</button></section>
    <section class="card danger"><button class="btn warn" data-act="tchdel" data-v="${c.id}" ${busyAttr()}>🗑️ ${T('tch.deleteClass')}</button></section>
    ${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}</main>`;
}
function vAdmin() {
  if (!gateOk()) return vGate('#/admin');
  if (!CL.sb || !CL.profile) return vAccount();
  if (CL.profile.role !== 'admin') return topBar('') + `<main class="page narrow"><section class="card"><p>${T('adm.only')}</p></section></main>`;
  const g = BI.g, st = need('stats', () => rpc('bi_admin_stats')), users = need('users', () => rpc('bi_admin_users')), games = need('games', () => rest('bi_games?select=id,island_id,phase,enabled&order=island_id'));
  const days = st ? Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5); const k = todayKey(d); return { label: k.slice(5), value: (st.byDay || {})[k] || 0 }; }) : [];
  return topBar('') + `<main class="page"><a class="back" href="#/account">⬅ ${T('acc.title')}</a><h1 class="page-h">🛠️ ${T('nav.admin')}</h1>
    <section class="card"><h2>📈 ${T('adm.stats')}</h2>${st === undefined ? loadingHtml() : st ? `<div class="res-tiles">${['parents', 'teachers', 'admins', 'students', 'classes', 'rounds', 'rounds7'].map(k => `<div class="rt"><b>${esc(st[k])}</b><small>${T('adm.' + k)}</small></div>`).join('')}</div>
      <h3 class="rep-h">${T('adm.byDay')}</h3>${barsSvg(days, Math.max(1, ...days.map(d => d.value)))}
      <h3 class="rep-h">${T('adm.byGame')}</h3>${barsSvg(PLAY_GAMES().map(x => ({ label: t('game.' + x.id + '.name'), value: (st.byGame || {})[x.id] || 0, color: `var(--is-${x.island})` })), Math.max(1, ...Object.values(st.byGame || {})))}` : ''}</section>
    <section class="card"><h2>🎮 ${T('adm.games')}</h2>${games === undefined ? loadingHtml() : `<div class="kid-grid">${(games || []).filter(x => gameById(x.id) && x.phase <= 2).map(x => `<div class="card kid-card"><span class="big-ic">${gameById(x.id).icon}</span><b>${T('game.' + x.id + '.name')}</b>
      <small>${x.phase <= 2 ? '' : T('island.soon')}</small><button class="btn ${x.enabled ? 'brand' : ''}" data-act="admgame" data-v="${x.id}" data-on="${x.enabled ? 0 : 1}" aria-pressed="${x.enabled}" ${busyAttr()}>${x.enabled ? '✅ ' + T('adm.on') : '⏸️ ' + T('adm.off')}</button></div>`).join('')}</div>`}</section>
    <section class="card"><h2>👥 ${T('adm.users')}</h2>${users === undefined ? loadingHtml() : `<div class="tbl"><table><thead><tr><th>${T('acc.displayName')}</th><th>${T('adm.role')}</th><th>${T('adm.children')}</th><th>${T('adm.classes')}</th><th>${T('adm.since')}</th></tr></thead><tbody>
      ${(users || []).map(u => `<tr><td>${esc(u.display_name || '—')}</td><td><div class="langsel seg">${['parent', 'teacher', 'admin'].map(r => `<button class="lang${u.role === r ? ' on' : ''}" data-act="admrole" data-v="${u.user_id}" data-r="${r}" aria-pressed="${u.role === r}" ${busyAttr()}>${T('role.' + r)}</button>`).join('')}</div></td><td>${esc(u.students)}</td><td>${esc(u.classes)}</td><td>${esc(String(u.created_at).slice(0, 10))}</td></tr>`).join('')}</tbody></table></div>`}</section>
    ${g.msg ? `<p class="err" role="alert">${esc(g.msg)}</p>` : ''}</main>`;
}
function teachAct(a, v, el) {
  const g = BI.g, val = id => ((document.getElementById(id) || {}).value || '').trim();
  switch (a) {
    case 'tchnew': { const name = val('tch-name'); if (!name) { g.msg = t('tch.nameNeeded'); render(); return true; } gAct(async () => { await rpc('bi_create_class', { p_name: name }); forget('classes'); }); return true; }
    case 'tchremove': { const c = el.dataset.c; if (UUID_RE.test(v) && UUID_RE.test(c) && confirm(t('tch.removeAsk'))) gAct(async () => { await rest('bi_class_members?class_id=eq.' + c + '&student_id=eq.' + v, { method: 'DELETE' }); forget('mem:' + c, 'cres:' + c); }); return true; }
    case 'tchset': { const game = val('hw-game'), level = val('hw-level'), due = val('hw-due'), note = val('hw-note').slice(0, 200);
      if (!PLAY_GAMES().some(x => x.id === game) || !LEVELS.includes(level) || (due && !/^\d{4}-\d{2}-\d{2}$/.test(due))) return true;
      gAct(async () => { await rest('bi_assignments', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: { class_id: v, game_id: game, level, due_on: due || null, note } }); forget('asg:' + v); }); return true; }
    case 'tchundo': { const c = el.dataset.c; if (/^\d+$/.test(v)) gAct(async () => { await rest('bi_assignments?id=eq.' + v, { method: 'DELETE' }); forget('asg:' + c); }); return true; }
    case 'tchdel': if (UUID_RE.test(v) && confirm(t('tch.deleteAsk'))) gAct(async () => { await rest('bi_classes?id=eq.' + v, { method: 'DELETE' }); forget('classes'); go('#/teacher'); }); return true;
    case 'admgame': if (gameById(v)) gAct(async () => { await rest('bi_games?id=eq.' + v, { method: 'PATCH', body: { enabled: el.dataset.on === '1' } }); forget('games'); await loadGameSwitches(); }); return true;
    case 'admrole': { const r = el.dataset.r; if (UUID_RE.test(v) && ['parent', 'teacher', 'admin'].includes(r)) gAct(async () => { await rpc('bi_admin_set_role', { p_user: v, p_role: r }); forget('users', 'stats'); }); return true; }
  }
  return false;
}
