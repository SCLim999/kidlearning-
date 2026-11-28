/* Reports for parents and teachers, worked out from bi_game_results rows ({game_id, level, correct, total, stars, played_at,
   bi_game_sessions:{seconds}}). These are signs of how the games went — not tests, IQ scores or clinical measures.
   Charts are small hand-made SVGs coloured from the tokens (no chart library, nothing loaded from elsewhere). */
const isMemory = g => g === 'memoryFlip';
function reportOf(rows) {
  rows = (rows || []).filter(r => gameById(r.game_id));
  const acc = rs => { const q = rs.filter(r => !isMemory(r.game_id)), c = q.reduce((a, r) => a + r.correct, 0), n = q.reduce((a, r) => a + r.total, 0); return n ? Math.round(100 * c / n) : null; };
  const secs = r => (r.bi_game_sessions && r.bi_game_sessions.seconds) || 0;
  const qn = rows.filter(r => !isMemory(r.game_id)).reduce((a, r) => a + r.total, 0), sec = rows.filter(r => !isMemory(r.game_id)).reduce((a, r) => a + secs(r), 0);
  const byGame = GAMES.filter(g => g.phase <= 2).map(g => { const rs = rows.filter(r => r.game_id === g.id); return { id: g.id, rounds: rs.length, acc: isMemory(g.id) ? (rs.length ? Math.round(100 * rs.reduce((a, r) => a + r.correct / r.total, 0) / rs.length) : null) : acc(rs), stars: Math.max(0, ...rs.map(r => r.stars)) }; });
  const skills = {}; for (const g of GAMES.filter(x => x.phase <= 2)) for (const k of g.skills) { const rs = rows.filter(r => r.game_id === g.id); (skills[k] = skills[k] || []).push(...rs); }
  const bySkill = Object.entries(skills).map(([k, rs]) => ({ k, rounds: rs.length, acc: acc(rs) })).filter(x => x.rounds && x.acc != null);
  const levels = new Set(rows.map(r => r.game_id + ':' + r.level)), total = GAMES.filter(g => g.phase <= 2).length * 3;
  // last 8 weeks, Monday-based
  const wk = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.getTime(); }, now = wk(Date.now());
  const weeks = Array.from({ length: 8 }, (_, i) => { const st = now - (7 - i) * 7 * 864e5, rs = rows.filter(r => wk(r.played_at) === st); return { st, rounds: rs.length, acc: acc(rs) }; });
  return { rounds: rows.length, acc: acc(rows), perQ: qn ? Math.round(sec / qn) : null, minutes: Math.round(rows.reduce((a, r) => a + secs(r), 0) / 60), levels: levels.size, levelsTotal: total, byGame, bySkill, weeks, last: rows[0] ? rows[0].played_at : null };
}
/* horizontal bars as plain HTML, so labels wrap and stay readable at every width */
function barsSvg(items, max, unit) {
  return `<div class="hbars" role="list">${items.map(it => { const v = it.value == null ? null : it.value, pct = v == null ? 0 : Math.max(v ? 2 : 0, 100 * v / (max || 1));
    return `<div class="hb" role="listitem"><span class="hb-l">${esc(it.label)}</span><span class="hb-track"><i style="width:${pct}%;background:${it.color || 'var(--brand)'}"></i></span><b class="hb-v">${v == null ? '—' : esc(v + (unit || ''))}</b></div>`; }).join('')}</div>`;
}
function weeksSvg(weeks) {
  const w = 520, H = 200, pl = 46, pb = 34, pt = 14, iw = w - pl - 12, ih = H - pb - pt, maxR = Math.max(4, ...weeks.map(x => x.rounds));
  const x = i => pl + iw * (i + 0.5) / weeks.length, bw = iw / weeks.length * 0.55;
  const pts = weeks.map((wk, i) => wk.acc == null ? null : [x(i), pt + ih * (1 - wk.acc / 100)]);
  let path = ''; pts.forEach((p, i) => { if (!p) return; path += (path && pts[i - 1] ? ' L' : ' M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); });
  const lab = d => { const dt = new Date(d); return (dt.getMonth() + 1) + '/' + dt.getDate(); };
  return `<svg class="chart" viewBox="0 0 ${w} ${H}" role="img" aria-label="${esc(weeks.map(wk => lab(wk.st) + ': ' + wk.rounds + ' ' + t('rep.rounds') + (wk.acc == null ? '' : ', ' + wk.acc + '%')).join('; '))}">
    ${[0, 50, 100].map(v => `<line x1="${pl}" x2="${w - 12}" y1="${pt + ih * (1 - v / 100)}" y2="${pt + ih * (1 - v / 100)}" class="ch-grid"/><text x="${pl - 6}" y="${pt + ih * (1 - v / 100) + 4}" text-anchor="end" class="ch-t">${v}%</text>`).join('')}
    ${weeks.map((wk, i) => `<rect x="${x(i) - bw / 2}" y="${pt + ih * (1 - wk.rounds / maxR)}" width="${bw}" height="${ih * wk.rounds / maxR}" rx="5" class="ch-bar"/><text x="${x(i)}" y="${H - 12}" text-anchor="middle" class="ch-t">${lab(wk.st)}</text>`).join('')}
    ${path ? `<path d="${path}" class="ch-line"/>${pts.map(p => p ? `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="ch-dot"/>` : '').join('')}` : ''}</svg>`;
}
function reportHtml(rep) {
  if (!rep.rounds) return `<p class="note">${T('rep.none')}</p>`;
  const tile = (v, k) => `<div class="rt"><b>${v == null ? '—' : esc(v)}</b><small>${T(k)}</small></div>`;
  return `<div class="res-tiles">${tile(rep.rounds, 'rep.rounds')}${tile(rep.acc == null ? null : rep.acc + '%', 'rep.accuracy')}${tile(rep.levels + ' / ' + rep.levelsTotal, 'rep.levelsDone')}${tile(rep.perQ == null ? null : rep.perQ + ' s', 'rep.perQ')}${tile(rep.minutes + ' min', 'rep.minutes')}</div>
    <h3 class="rep-h">${T('rep.byGame')}</h3>${barsSvg(rep.byGame.map(g => ({ label: t('game.' + g.id + '.name'), value: g.acc, color: `var(--is-${gameById(g.id).island})` })), 100, '%')}
    <p class="note">${T('rep.byGameNote')}</p>
    <h3 class="rep-h">${T('rep.bySkill')}</h3>${barsSvg(rep.bySkill.map(s => ({ label: t(s.k), value: s.acc })), 100, '%')}
    <h3 class="rep-h">${T('rep.weeks')}</h3>${weeksSvg(rep.weeks)}<p class="note">${T('rep.weeksNote')}</p>
    <p class="note disclaimer">ℹ️ ${T('rep.disclaimer')}</p>`;
}
