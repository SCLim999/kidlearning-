/* 🧭 3D treasure hunt on an island (route #/explore/<island>), drawn by the shared engine ../shared/island3d.js.
   A new hunt every day per island and per child: 3 buried chests, each opened by answering one of that island's questions
   (Math Island: numbers and sums; Memory Forest: remember the pictures; Logic Kingdom: patterns; the others: a mix).
   Rewards once per chest per day: 💎 +2 and 5 XP; all three: 💎 +5, a free decoration and the 🗝️ badge.
   State: save.hunts[island] = {d: day, f: [opened chest numbers]}; the camera the child likes is save.huntView. */
BI.hunt = null;
function huntDay(id) { const h = BI.save.hunts[id]; return h && h.d === todayKey() ? h : (BI.save.hunts[id] = { d: todayKey(), f: [] }); }
function cssVar(name, fb) { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return /^#[\da-f]{6}$/i.test(v) ? v : fb; }
const HUNT_DECOR = { math: '🔢', memory: '🌳', logic: '🏰', visual: '🔷', focus: '🗼', creative: '🎨' };
const HUNT_TREES = { math: ['🌴', '🌳'], memory: ['🌳', '🌲', '🌲'], logic: ['🌲', '🌳'], visual: ['🌵', '🌴'], focus: ['🌴', '🌳'], creative: ['🌸', '🌳', '🌴'] };
function huntQuestion(is) {
  const age = ageIx(), lvl = age === 0 ? 'easy' : 'medium';
  if (is.id === 'memory') { // remember the pictures, then pick the one that was there
    const its = shuffle(ITEMS()), shown = its.slice(0, 4 + age), other = its.slice(10, 13), ans = pick(shown);
    const opts = shuffle([ans, ...other]).map(it => ({ html: `<span class="emo">${it.e}</span>`, ok: it === ans }));
    return { peek: `<p>${T('hunt.memorise')}</p><div class="objs">${shown.map(it => `<span>${it.e}</span>`).join('')}</div>`, peekMs: 3500 - age * 300,
      prompt: `<p>${T('hunt.whichSeen')}</p>`, options: opts, hint: T('hunt.memHint'), explain: T('hunt.memEx', { item: itemName(ans, false) }) };
  }
  const gid = is.id === 'math' ? pick(['numberQuest', 'mathAdventure']) : is.id === 'logic' ? 'patternDetective' : pick(['numberQuest', 'patternDetective']);
  const q = GAME_IMPL[gid].make(lvl, age, true)[0];
  return { prompt: `<p>${q.ask()}</p>${q.body()}`, options: q.opts.map(o => ({ html: o.label(), ok: o.v === q.ans })), hint: q.hint ? q.hint() : '', explain: q.explain() };
}
function vExplore(id) {
  const is = islandById(id); if (!is || !islandOpen(is)) return vMap();
  return topBar('map') + `<main class="page explore-page" style="--ic:var(--is-${is.id});--ics:var(--is-${is.id}-soft)">
    <div class="ex-head"><a class="back" href="#/island/${is.id}">⬅ ${T('island.' + is.id + '.name')}</a><h1 class="page-h">🧭 ${T('hunt.title', { island: esc(t('island.' + is.id + '.name')) })}</h1></div>
    <div id="i3d-host" data-island="${is.id}"></div><p class="note">${T('hunt.keys')}</p></main>`;
}
/* called after every render(); keeps the same walk when the page is drawn again (language switch, a sync…) */
function huntMount() {
  const host = document.getElementById('i3d-host'); if (!host || !window.Island3D) return;
  const id = host.dataset.island, is = islandById(id), prev = BI.hunt && BI.hunt.id === id ? BI.hunt.inst.state : null;
  if (BI.hunt) { try { BI.hunt.inst.destroy(); } catch (e) {} }
  const h = huntDay(id), lab = k => t('hunt.' + k);
  const inst = Island3D.start(host, {
    seed: 'bi:' + (BI.save.momoKid || BI.save.created) + ':' + id + ':' + h.d, chests: 3, found: h.f.slice(), view: prev ? prev.view : BI.save.huntView === 'fp' ? 'fp' : 'iso', pos: prev ? { x: prev.x, y: prev.y, dir: prev.dir, rotT: prev.rotT } : null,
    theme: { sea: cssVar('--ocean', '#4CC3E6'), sea2: cssVar('--ocean-deep', '#2A9BC9'), sand: cssVar('--sand', '#F9E2A8'), sandSide: cssVar('--sand-side', '#E2BF73'),
      grass: cssVar('--grass', '#8ED36B'), grassSide: cssVar('--grass-side', '#5FB04A'), 
      sky1: '#9AD8F5', sky2: '#E6F6FF', trees: HUNT_TREES[id] || ['🌳'], props: ['🍄', '🪨', '🌼', '🐚'], landmark: HUNT_DECOR[id] || '🏝️' },
    guide: is.guide, avatar: BI.save.player.avatar, hat: (ACCESSORIES.find(a => a.id === BI.save.wear.hat) || {}).e || '',
    labels: { exit: lab('exit'), quest: lab('quest'), questDone: lab('questDone'), talk: lab('talk'), open: lab('open'), hint: lab('hint'), iso: lab('iso'), fp: lab('fp'),
      turnL: lab('turnL'), turnR: lab('turnR'), close: lab('close'), next: lab('next'), tryAgain: lab('tryAgain'), chestTitle: lab('chestTitle'), hiddenHint: lab('hiddenHint'), moveHelp: lab('keys'),
      intro: [t('hunt.intro1', { guide: is.guide, island: t('island.' + id + '.name') }), t('hunt.intro2'), t('hunt.intro3')], done: [t('hunt.done1'), t('hunt.done2')] },
    ask: () => huntQuestion(is),
    onAnswer: () => {},
    onChest: i => { const d = huntDay(id); if (d.f.includes(i)) return ''; d.f.push(i); BI.save.gems += 2; BI.save.xp += 5; const got = checkBadges(); save(); got.forEach(badgeToast); return T('hunt.chestRew'); },
    onAll: () => { const s = BI.save; s.gems += 5; s.xp += 10; const free = shuffle(DECOR.filter(d => !s.owned.includes(d.id)))[0]; if (free) s.owned.push(free.id);
      const got = checkBadges(); save(); got.forEach(badgeToast); sfx('win'); return T('hunt.allRew') + (free ? ' ' + T('hunt.freeDecor', { item: free.e + ' ' + t('decor.' + free.id) }) : ''); },
    onView: v => { BI.save.huntView = v; save(); }, onExit: () => go('#/island/' + id), sfx
  });
  BI.hunt = { id, inst };
}
function huntUnmount() { if (BI.hunt && !document.getElementById('i3d-host')) { try { BI.hunt.inst.destroy(); } catch (e) {} BI.hunt = null; } }
