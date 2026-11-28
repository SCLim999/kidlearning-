/* Island details: the guide's introduction, the skills practised there, its games with their best stars per level,
   and what the island still has to give. Games of later phases are shown as "coming soon" and cannot be pressed. */
function vIsland(id) {
  const is = islandById(id); if (!is) return vMap();
  if (islandOpen(is) && !BI.save.seen.includes(is.id)) { BI.save.seen.push(is.id); save(); }
  const tr = islandTrophy(is);
  const open = islandOpen(is), st = islandStars(is), mx = islandMax(is), name = esc(t('island.' + is.id + '.name'));
  return topBar('map') + `<main class="page island-page" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">
    <a class="back" href="#/map">⬅ ${T('nav.map')}</a>
    <section class="card isl-hero"><div class="isl-art" aria-hidden="true"><svg viewBox="-150 -120 300 230">${islandSvg(is, 0, 0, { open: true }).replace('data-act="island"', '').replace('role="button" tabindex="0"', '')}</svg></div>
      <div class="isl-txt"><h1>${is.icon} ${name}</h1><p class="pill skill-pill">${T(is.skill)}</p>
        ${speech(T('island.' + is.id + '.intro'), `<span class="guide" aria-hidden="true">${is.guide}</span>`)}
        ${open && is.games.every(id => gameById(id).phase <= 2) ? `<p class="trophy-line">${tr ? TROPHY[tr].e + ' ' + T('trophy.' + tr) : '🏆'}${tr < 3 ? ' · ' + T('ach.nextTrophy', { level: t('level.' + LEVELS[tr]), gems: TROPHY[tr + 1].gems }) : ''}</p>` : ''}
        ${open ? `<div class="isl-prog">${bar(100 * st / mx, 'isbar', t('map.progress', { a: st, b: mx }))}<b>⭐ ${st} / ${mx}</b></div>` : `<p class="lockmsg">🔒 ${T('island.locked', { n: is.unlock, have: BI.save.stars })}</p>`}</div></section>
    ${open ? `<a class="btn big brand hunt-btn" href="#/explore/${is.id}">🧭 ${T('hunt.enter')} <small>${T('hunt.today', { a: huntDay(is.id).f.length, b: 3 })}</small></a>` : ''}
    <h2 class="sec-h">🎮 ${T('island.games')}</h2>
    <div class="game-grid">${is.games.map(gid => { const g = gameById(gid), rec = BI.save.games[gid], ready = PLAYABLE(gid);
      return `<article class="card game-card${ready && open ? '' : ' soon'}">
        <div class="g-ic" aria-hidden="true">${g.icon}</div><h3>${T('game.' + gid + '.name')}</h3><p>${T('game.' + gid + '.desc')}</p>
        <div class="g-skills">${g.skills.map(k => `<span class="pill">${T(k)}</span>`).join('')}</div>
        <div class="g-levels">${LEVELS.map(l => `<div><small>${T('level.' + l)}</small>${starsRow(rec ? rec.best[l] : 0, 3)}</div>`).join('')}</div>
        ${ready && open ? `<a class="btn brand" href="#/play/${gid}">▶ ${T('island.play')}</a>` : `<button class="btn" disabled aria-disabled="true">${open ? '🛠️ ' + T('island.soon') : '🔒 ' + T('island.lockedShort')}</button>`}
      </article>`; }).join('')}</div>
  </main>`;
}
