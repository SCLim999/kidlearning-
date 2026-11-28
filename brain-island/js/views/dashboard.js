/* Student dashboard: who I am (avatar, rank, level, XP), my rewards, where to go next, today's goal, every island's progress, badges. */
const DAILY_GOAL = 3;
function nextIsland() { return ISLANDS.find(is => islandOpen(is) && islandStars(is) < islandMax(is)) || ISLANDS[0]; }
function vDashboard() {
  const s = BI.save, p = s.player, lv = levelOf(s.xp), span = levelSpan(lv), nx = nextIsland(), goal = goalToday(), en = energyToday();
  const earned = BADGES.filter(b => s.badges.includes(b.id)).length;
  return topBar('dashboard') + `<main class="page dash">
    <section class="card hero-card" aria-label="${T('dash.me')}">
      <div class="big-ava" aria-hidden="true">${esc(p.avatar)}</div>
      <div class="hero-txt"><h1>${T('dash.hello', { nick: esc(p.nick) })}</h1>
        <p class="rank"><span class="pill rank-pill">${T(rankKey(p.age))}</span> <span class="pill lv-pill">${T('dash.level', { n: lv })}</span></p>
        <div class="xp"><span>${T('dash.xp')}</span>${bar(100 * (s.xp - span.lo) / (span.hi - span.lo), 'xpbar', t('dash.xpLabel', { a: s.xp - span.lo, b: span.hi - span.lo }))}<small>${T('dash.toNext', { n: span.hi - s.xp })}</small></div></div>
    </section>
    <section class="chips" aria-label="${T('dash.rewards')}">
      ${statChip('⭐', s.stars, t('rew.stars'), 'c-star')}${statChip('💎', s.gems, t('rew.gems'), 'c-gem')}
      <div class="chip c-energy"><span class="ci" aria-hidden="true">⚡</span><b>${en}</b><small>${T('rew.energy')}</small>${bar(en, 'enbar', t('rew.energy'))}</div>
      ${statChip('🏅', earned + ' / ' + BADGES.length, t('rew.badges'), 'c-badge')}
    </section>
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
    <section aria-labelledby="isl-h"><h2 id="isl-h" class="sec-h">🏝️ ${T('dash.islands')}</h2>
      <div class="isl-grid">${ISLANDS.map(is => { const open = islandOpen(is), st = islandStars(is), mx = islandMax(is);
        return `<a class="isl-card${open ? '' : ' locked'}" href="#/island/${is.id}" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">
          <span class="ic" aria-hidden="true">${open ? is.icon : '🔒'}</span><b>${T('island.' + is.id + '.name')}</b><small>${T(is.skill)}</small>
          ${open ? bar(100 * st / mx, 'isbar', t('map.progress', { a: st, b: mx })) + `<small class="cnt">⭐ ${st} / ${mx}</small>` : `<small class="cnt need">${T('map.needStars', { n: is.unlock })}</small>`}</a>`; }).join('')}</div></section>
    <section aria-labelledby="bd-h"><h2 id="bd-h" class="sec-h">🏅 ${T('dash.badges')}</h2>
      <div class="badge-row">${BADGES.map(b => badgeTile(b)).join('')}</div><a class="more" href="#/badges">${T('dash.allBadges')} ▶</a></section>
  </main>`;
}
function badgeTile(b) { const got = BI.save.badges.includes(b.id); return `<div class="badge${got ? ' got' : ''}"><span aria-hidden="true">${got ? b.icon : '❔'}</span><b>${T('badge.' + b.id + '.name')}</b><small>${T('badge.' + b.id + '.how')}</small></div>`; }
function vBadges() {
  return topBar('badges') + `<main class="page"><h1 class="page-h">🏅 ${T('nav.badges')}</h1>${speech(T('badges.say'))}<div class="badge-grid">${BADGES.map(badgeTile).join('')}</div></main>`;
}
