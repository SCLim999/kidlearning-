/* The shared game shell. Route #/play/<gameId>.
   intro (how to play · a short demo round that is not scored · easy/medium/hard, medium opens after easy, hard after medium)
   → play → result (stars, accuracy, time, rewards, what opened). Every text is drawn at render time with t(), so switching
   language in the middle of a round re-translates everything.
   A game registers GAME_IMPL[id] = { kind:'mcq', make(lvl, age, demo) → questions }  or  { kind:'custom', init(st), view(st), act(st,a,v) }.
   An mcq question: { ask(), body(), opts:[{v, label()}], ans, hint(), explain() } — all text functions return safe HTML. */
const GAME_IMPL = {};
const CONTENT = {};
async function loadContent() {
  for (const f of ['items', 'word-problems']) { const r = await fetch('content/' + f + '.json', { cache: 'no-cache' }); if (!r.ok) throw new Error(f + '.json ' + r.status); CONTENT[f] = await r.json(); }
}
const ITEMS = () => CONTENT.items.items;
const itemName = (it, plural) => esc(I18N.lang === 'zh' ? it.zh : I18N.lang === 'ms' ? it.ms : plural ? it.enp : it.en);
const itemMeasure = it => esc(I18N.lang === 'zh' ? it.zhm : I18N.lang === 'ms' ? it.msm : '');
const ageIx = () => AGES.indexOf(BI.save.player.age);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* n distinct numeric options around the answer (never negative) */
function numOpts(ans, spread, n = 4, min = 0) {
  const s = new Set([ans]); let guard = 0;
  while (s.size < n && guard++ < 200) { const d = rnd(1, Math.max(1, spread)) * (Math.random() < 0.5 ? -1 : 1), v = ans + d; if (v >= min) s.add(v); }
  for (let k = 1; s.size < n; k++) s.add(ans + spread + k);
  return shuffle([...s]).map(v => ({ v, label: () => esc(v.toLocaleString('en')) }));
}
const PLAYABLE = id => { const g = gameById(id); return !!g && g.phase <= 2 && !!GAME_IMPL[id] && !CL.disabled.has(id); };

/* ---- screens ---- */
function vPlay(id) {
  const g = gameById(id), is = g && islandById(g.island);
  if (!g || !PLAYABLE(id) || !islandOpen(is)) return vIsland(g ? g.island : 'math');
  if (!BI.play || BI.play.id !== id) BI.play = { id, phase: 'intro' };
  const st = BI.play;
  if (st.phase === 'intro') return vIntro(g, is);
  if (st.phase === 'done') return vResult(g, is, st);
  const impl = GAME_IMPL[id];
  return `<main class="play" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">${playHead(g, st)}${impl.kind === 'mcq' ? vMcq(st) : impl.view(st)}</main>`;
}
function playHead(g, st) {
  const n = st.total || (st.qs ? st.qs.length : 0), i = st.done || 0;
  return `<header class="phead"><button class="btn round" data-act="pquit" aria-label="${T('play.quit')}">✕</button>
    <div class="ptitle"><b>${g.icon} ${T('game.' + g.id + '.name')}</b><span class="pill">${st.mode === 'demo' ? T('play.demo') : T('level.' + st.lvl)}</span></div>
    ${n ? `<div class="pprog">${bar(100 * i / n, 'pbar-game', t('play.progress', { a: i, b: n }))}<small>${T('play.progress', { a: i, b: n })}</small></div>` : '<div class="pprog"></div>'}
    <span class="pill pscore" aria-label="${T('play.firstTry')}">⭐ ${st.correct || 0}</span>${langSelect('mini')}${muteBtn()}</header>`;
}
function vIntro(g, is) {
  const rec = BI.save.games[g.id];
  return topBar('map') + `<main class="page intro-page" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">
    <a class="back" href="#/island/${is.id}">⬅ ${T('island.' + is.id + '.name')}</a>
    <section class="card intro-card"><div class="g-ic big" aria-hidden="true">${g.icon}</div><h1>${T('game.' + g.id + '.name')}</h1>
      ${speech(T('game.' + g.id + '.how'), `<span class="guide" aria-hidden="true">${is.guide}</span>`)}
      <div class="g-skills">${g.skills.map(k => `<span class="pill">${T(k)}</span>`).join('')}</div>
      <button class="btn" data-act="pdemo">👀 ${T('play.tryDemo')}</button></section>
    <h2 class="sec-h">${T('play.chooseLevel')}</h2>
    <div class="lvl-grid">${LEVELS.map(l => { const open = levelOpen(g.id, l), best = rec ? rec.best[l] : 0;
      return `<button class="lvl-card lvl-${l}" data-act="pstart" data-v="${l}" ${open ? '' : 'disabled aria-disabled="true"'}>
        <b>${T('level.' + l)}</b>${starsRow(best, 3)}<small>${open ? T('play.levelFor', { age: t('age.' + BI.save.player.age) }) : '🔒 ' + T('play.levelLock', { prev: t('level.' + LEVELS[LEVELS.indexOf(l) - 1]) })}</small></button>`; }).join('')}</div>
    <p class="note">${T('play.noTimer')}</p>
  </main>`;
}
function startRound(id, lvl, demo) {
  const impl = GAME_IMPL[id]; if (!impl || (!demo && !levelOpen(id, lvl))) return;
  const st = BI.play = { id, lvl: demo ? 'easy' : lvl, mode: demo ? 'demo' : 'play', phase: 'play', correct: 0, done: 0, t0: Date.now() };
  if (impl.kind === 'mcq') { st.qs = impl.make(st.lvl, ageIx(), demo); st.total = st.qs.length; st.i = 0; st.tries = 0; st.state = 'ask'; st.wrong = []; st.qT = Date.now(); st.times = []; }
  else impl.init(st, demo);
  sfx('tap'); render(); window.scrollTo(0, 0);
}
/* a game calls this when the round is over; demo rounds are never recorded */
function finishRound(st, correct, total, stars) {
  st.phase = 'done'; st.ms = Date.now() - st.t0; st.correct = correct; st.total = total;
  st.res = st.mode === 'demo' ? null : recordResult(st.id, st.lvl, { correct, total, ms: st.ms, stars });
  if (st.res) queueResult(st.id, st.lvl, correct, total, st.ms);
  sfx('win'); render(); window.scrollTo(0, 0);
}
function vResult(g, is, st) {
  if (st.mode === 'demo') return topBar('map') + `<main class="page"><section class="card result">${ollie(110, 'happy')}<h1>${T('play.demoDone')}</h1><p>${T('play.demoNext')}</p>
    <div class="row-btns"><button class="btn big brand" data-act="pintro">▶ ${T('play.chooseLevel')}</button></div></section></main>`;
  const r = st.res, acc = st.total ? Math.round(100 * st.correct / st.total) : 0, mm = Math.floor(st.ms / 60000), ss = Math.round(st.ms / 1000) % 60;
  const nextL = LEVELS[LEVELS.indexOf(st.lvl) + 1];
  return topBar('map') + `<main class="page" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">${r.stars === 3 || r.levelUp || r.newIslands.length || (r.newTrophies || []).length ? confetti() : ''}<section class="card result">
    ${ollie(110, 'happy')}<h1>${T('res.title' + r.stars)}</h1>
    <div class="bigstars" aria-label="${T('res.stars', { n: r.stars })}">${[1, 2, 3].map(i => `<span class="${i <= r.stars ? 'on' : ''}" style="--d:${i * 0.15}s" aria-hidden="true">★</span>`).join('')}</div>
    <div class="res-tiles">
      <div class="rt"><b>${st.correct} / ${st.total}</b><small>${T(g.id === 'memoryFlip' ? 'res.pairsMoves' : 'res.firstTry')}</small></div>
      ${g.id === 'memoryFlip' ? '' : `<div class="rt"><b>${acc}%</b><small>${T('res.accuracy')}</small></div>`}
      <div class="rt"><b>${mm}:${String(ss).padStart(2, '0')}</b><small>${T('res.time')}</small></div></div>
    <div class="rewards"><span class="pill">✨ +${r.xp} ${T('dash.xp')}</span>${r.gems ? `<span class="pill">💎 +${r.gems}</span>` : ''}${r.newBest ? `<span class="pill best">🏆 ${T('res.newBest')}</span>` : ''}${r.levelUp ? `<span class="pill best">⬆️ ${T('dash.level', { n: r.levelUp })}</span>` : ''}</div>
    ${r.newIslands.map(id => `<p class="unlock">🎉 ${T('res.islandOpen', { island: esc(t('island.' + id + '.name')) })}</p>`).join('')}
    ${(r.newTrophies || []).map(x => `<p class="unlock">${TROPHY[x.t].e} ${T('res.trophy', { island: esc(t('island.' + x.id + '.name')), trophy: esc(t('trophy.' + x.t)), gems: TROPHY[x.t].gems })}</p>`).join('')}
    ${r.newBadges.map(id => { const b = BADGES.find(x => x.id === id); return `<p class="unlock">${b.icon} ${T('res.badge', { badge: esc(t('badge.' + id + '.name')) })} · 💎 +${BADGE_GEMS}</p>`; }).join('')}
    <p class="note">${T('res.encourage' + r.stars)}</p>
    <div class="row-btns"><button class="btn big brand" data-act="pstart" data-v="${st.lvl}">🔁 ${T('res.again')}</button>
      ${nextL && levelOpen(g.id, nextL) ? `<button class="btn big" data-act="pstart" data-v="${nextL}">⬆️ ${T('level.' + nextL)}</button>` : ''}
      <a class="btn big" href="#/island/${is.id}">🏝️ ${T('island.' + is.id + '.name')}</a></div></section></main>`;
}

/* ---- multiple-choice engine (Number Quest, Math Adventure, Pattern Detective) ---- */
function vMcq(st) {
  const q = st.qs[st.i], done = st.state !== 'ask';
  const say = st.state === 'right' ? (st.tries ? T('fb.rightAfter') : T('fb.right' + (1 + st.i % 3))) : st.state === 'reveal' ? T('fb.reveal') : st.tries ? T('fb.tryAgain') : q.ask();
  return `<div class="coach">${ollie(64, st.state === 'ask' && !st.tries ? 'think' : 'happy')}<div class="bub" aria-live="polite">${say}${st.tries && st.state === 'ask' && q.hint ? `<small>💡 ${q.hint()}</small>` : ''}</div></div>
    <section class="qcard">${q.body()}</section>
    <div class="answers${q.opts.length > 4 ? ' many' : ''}">${q.opts.map((o, i) => { const right = done && o.v === q.ans, wrong = st.wrong.includes(i);
      return `<button class="ans${right ? ' right' : ''}${wrong ? ' wrong' : ''}" data-act="ans" data-v="${i}" ${done || wrong ? 'disabled' : ''}><span class="k" aria-hidden="true">${i + 1}</span>${o.label()}</button>`; }).join('')}</div>
    ${done ? `<div class="fb ${st.state === 'right' ? 'ok' : 'show'}" role="status"><p>${q.explain()}</p><button class="btn big brand" data-act="pnext" autofocus>${st.i + 1 < st.qs.length ? T('play.next') + ' ▶' : T('play.finish') + ' 🎉'}</button></div>` : ''}`;
}
function mcqAnswer(st, i) {
  const q = st.qs[st.i]; if (st.state !== 'ask' || st.wrong.includes(i) || !q.opts[i]) return;
  if (q.opts[i].v === q.ans) { if (!st.tries) st.correct++; st.state = 'right'; st.done = st.i + 1; st.times.push(Date.now() - st.qT); sfx('good'); }
  else { st.wrong.push(i); st.tries++; sfx('oops'); if (st.tries >= 2) { st.state = 'reveal'; st.done = st.i + 1; st.times.push(Date.now() - st.qT); } }
  render();
}
function mcqNext(st) {
  if (st.state === 'ask') return;
  if (st.i + 1 >= st.qs.length) { finishRound(st, st.correct, st.qs.length); return; }
  st.i++; st.tries = 0; st.wrong = []; st.state = 'ask'; st.qT = Date.now(); sfx('tap'); render();
  const b = document.querySelector('.ans'); if (b) b.focus({ preventScroll: true });
}
/* clicks inside a game; returns true when handled */
function playAct(a, v) {
  const st = BI.play;
  switch (a) {
    case 'pdemo': startRound(st.id, 'easy', true); return true;
    case 'pstart': if (LEVELS.includes(v)) startRound(st.id, v, false); return true;
    case 'pintro': BI.play = { id: st.id, phase: 'intro' }; render(); return true;
    case 'pquit': { const g = gameById(st.id); if (st.phase === 'play' && (st.done || 0) > 0 && !confirm(t('play.quitAsk'))) return true; BI.play = null; go('#/island/' + g.island); return true; }
    case 'mute': setMute(!SND.muted); render(); return true;
    case 'ans': if (st && st.phase === 'play' && GAME_IMPL[st.id].kind === 'mcq') mcqAnswer(st, +v); return true;
    case 'pnext': if (st && st.phase === 'play') mcqNext(st); return true;
  }
  if (st && st.phase === 'play' && GAME_IMPL[st.id] && GAME_IMPL[st.id].act) return GAME_IMPL[st.id].act(st, a, v) !== false;
  return false;
}
/* a short burst of paper confetti for big moments (3 stars, level up, a new island or trophy); hidden with reduced motion */
function confetti() { const c = ['var(--is-math)', 'var(--is-memory)', 'var(--is-logic)', 'var(--is-visual)', 'var(--is-focus)', 'var(--is-creative)', 'var(--star)'];
  return `<div class="confetti" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${c[i % c.length]};--dl:${(i % 9) * 0.12}s;--dx:${((i * 53) % 120) - 60}px;--rot:${(i * 47) % 360}deg"></i>`).join('')}</div>`; }
