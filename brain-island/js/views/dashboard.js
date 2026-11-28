/* Student dashboard: who I am (avatar, rank, level, XP), my rewards, where to go next, today's goal, every island's progress, badges. */
const DAILY_GOAL = 3;
function nextIsland() { return ISLANDS.find(is => islandOpen(is) && islandStars(is) < islandMax(is)) || ISLANDS[0]; }
function vDashboard() {
  const s = BI.save, p = s.player, lv = levelOf(s.xp), span = levelSpan(lv), nx = nextIsland(), goal = goalToday(), en = energyToday();
  const earned = BADGES.filter(b => s.badges.includes(b.id)).length;
  return topBar('dashboard') + `<main class="page dash">
    <section class="card hero-card" aria-label="${T('dash.me')}">
      <a class="big-ava" href="#/myisland" aria-label="${T('nav.myisland')}">${avatarHtml(78)}</a>
      <div class="hero-txt"><h1>${T('dash.hello', { nick: esc(p.nick) })}</h1>
        <p class="rank"><span class="pill rank-pill">${T(rankKey(p.age))}</span> <span class="pill lv-pill">${T('dash.level', { n: lv })}</span></p>
        <div class="xp"><span>${T('dash.xp')}</span>${bar(100 * (s.xp - span.lo) / (span.hi - span.lo), 'xpbar', t('dash.xpLabel', { a: s.xp - span.lo, b: span.hi - span.lo }))}<small>${T('dash.toNext', { n: span.hi - s.xp })}</small></div></div>
    </section>
    <section class="chips" aria-label="${T('dash.rewards')}">
      ${statChip('⭐', s.stars + (momoBonus() ? ' + ' + momoBonus() : ''), momoBonus() ? t('momo.bonus') : t('rew.stars'), 'c-star')}<a class="chip c-gem" href="#/myisland"><span class="ci" aria-hidden="true">💎</span><b>${s.gems}</b><small>${T('dash.spend')}</small></a>
      <div class="chip c-energy"><span class="ci" aria-hidden="true">⚡</span><b>${en}</b><small>${T('rew.energy')}</small>${bar(en, 'enbar', t('rew.energy'))}</div>
      ${statChip('🏅', earned + ' / ' + BADGES.length, t('rew.badges'), 'c-badge')}
    </section>
    ${s.momoKid ? `<p class="note momo-note">🐼 ${T('momo.linkNote')}</p>` : ''}
    <div class="dash-grid">
      <section class="card go-card" style="--ic:var(--is-${nx.id});--ics:var(--is-${nx.id}-soft)">
        ${speech(T('dash.goSay', { island: esc(t('island.' + nx.id + '.name')), guide: nx.guide }), ollie(70))}
        <a class="btn big brand" href="#/map">🗺️ ${T('dash.go')}</a>
      </section>
      <section class="card goal-card" aria-labelledby="goal-h">
        <h2 id="goal-h">🎯 ${T('dash.goal')}</h2>
        <p>${T('dash.goalText', { n: DAILY_GOAL })}</p>
        <div class="goal-dots" aria-label="${esc(goal + ' / ' + DAILY_GOAL)}">${Array.from({ length: DAILY_GOAL }, (_, i) => `<span class="gd${i < goal ? ' on' : ''}">${i < goal ? '✓' : i + 1}</span>`).join('')}</div>
        <small class="note">${T('dash.energyNote')}</small>
      </section>
    </div>
    ${CL.assignments && CL.assignments.length ? `<section class="card hw-card" aria-labelledby="hw-h"><h2 id="hw-h">📌 ${T('hw.title')}</h2><ul class="plain">${CL.assignments.slice(0, 6).map(x => { const g = gameById(x.game_id); if (!g) return '';
      const done = BI.save.history.some(h => h.g === x.game_id && h.l === x.level && h.d >= String(x.created_at).slice(0, 10));
      return `<li class="${done ? 'done' : ''}"><span aria-hidden="true">${done ? '✅' : g.icon}</span> <b>${T('game.' + g.id + '.name')}</b> · ${T('level.' + x.level)}${x.due_on ? ' · ' + T('tch.due', { d: esc(x.due_on) }) : ''}${x.note ? `<small>${esc(x.note)}</small>` : ''}${done ? '' : ` <a class="btn small brand" href="#/play/${g.id}">▶</a>`}</li>`; }).join('')}</ul><p class="note">${T('hw.from', { name: esc((CL.assignments[0].bi_classes || {}).name || '') })}</p></section>` : ''}
    <section aria-labelledby="isl-h"><h2 id="isl-h" class="sec-h">🏝️ ${T('dash.islands')}</h2>
      <div class="isl-grid">${ISLANDS.map(is => { const open = islandOpen(is), st = islandStars(is), mx = islandMax(is);
        return `<a class="isl-card${open ? '' : ' locked'}" href="#/island/${is.id}" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">
          <span class="ic" aria-hidden="true">${open ? is.icon : '🔒'}</span><b>${T('island.' + is.id + '.name')}</b><small>${T(is.skill)}</small>
          ${open ? bar(100 * st / mx, 'isbar', t('map.progress', { a: st, b: mx })) + `<small class="cnt">⭐ ${st} / ${mx}</small>` : `<small class="cnt need">${T('map.needStars', { n: is.unlock })}</small>`}</a>`; }).join('')}</div></section>
    <section aria-labelledby="bd-h"><h2 id="bd-h" class="sec-h">🏅 ${T('dash.badges')}</h2>
      <div class="badge-row">${BADGES.map(b => badgeTile(b)).join('')}</div><a class="more" href="#/badges">${T('dash.allBadges')} ▶</a></section>
  </main>`;
}
function badgeTile(b) { const got = BI.save.badges.includes(b.id); return `<button class="badge${got ? ' got' : ''}" data-act="badge" data-v="${b.id}" aria-label="${T('badge.' + b.id + '.name')}${got ? '' : ' — ' + T('ach.notYet')}"><span aria-hidden="true">${got ? b.icon : '❔'}</span><b>${T('badge.' + b.id + '.name')}</b><small>${T('badge.' + b.id + '.how')}</small></button>`; }
function trophyCard(is) {
  const tr = islandTrophy(is), next = tr < 3 ? LEVELS[tr] : null;
  return `<div class="trophy-card${tr ? ' got' : ''}" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)"><span class="tr-ic" aria-hidden="true">${tr ? TROPHY[tr].e : '🏆'}</span>
    <b>${T('island.' + is.id + '.name')}</b><small>${tr ? T('trophy.' + tr) : T('ach.noTrophy')}</small>
    ${next ? `<small class="next">${T('ach.nextTrophy', { level: t('level.' + next), gems: TROPHY[tr + 1].gems })}</small>` : `<small class="next">${T('ach.allGold')}</small>`}</div>`;
}
function vBadges() {
  const s = BI.save, open = BI.badgeOpen && BADGES.find(b => b.id === BI.badgeOpen), got = open && s.badges.includes(open.id);
  const playIs = ISLANDS.filter(is => is.games.every(id => gameById(id).phase <= 2));
  return topBar('badges') + `<main class="page"><h1 class="page-h">🏅 ${T('nav.badges')}</h1>${speech(T('badges.say'))}
    <section aria-labelledby="tr-h"><h2 id="tr-h" class="sec-h">🏆 ${T('ach.trophies')}</h2><div class="trophy-grid">${playIs.map(trophyCard).join('')}</div></section>
    <section aria-labelledby="bg-h"><h2 id="bg-h" class="sec-h">🎖️ ${T('ach.badges', { a: s.badges.length, b: BADGES.length })}</h2><div class="badge-grid">${BADGES.map(badgeTile).join('')}</div></section>
    ${open ? `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="bd-name"><div class="card badge-detail" tabindex="-1"><span class="bd-ic" aria-hidden="true">${got ? open.icon : '❔'}</span>
      <h2 id="bd-name">${T('badge.' + open.id + '.name')}</h2><p>${T('badge.' + open.id + '.how')}</p><p class="pill">${got ? '✅ ' + T('ach.have') : '💎 +' + BADGE_GEMS + ' · ' + T('ach.notYet')}</p>
      <button class="btn brand" data-act="badgeclose">${T('my.done')}</button></div></div>` : ''}</main>`;
}
