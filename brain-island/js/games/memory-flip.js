/* 🃏 Memory Flip: turn two cards at a time and find the pairs. A found pair shows its name in the chosen language.
   Pairs by age band and level: 6–8 → 4 / 6 / 8, 9–10 → 6 / 8 / 10, 11–12 → 8 / 10 / 12 (demo: 2). Moves are counted, never timed.
   Stars: moves ≤ 1.6 × pairs → 3, ≤ 2.3 × pairs → 2, else 1. */
const MF_PAIRS = [[4, 6, 8], [6, 8, 10], [8, 10, 12]];
GAME_IMPL.memoryFlip = {
  kind: 'custom',
  init(st, demo) {
    const n = demo ? 2 : MF_PAIRS[ageIx()][LEVELS.indexOf(st.lvl)], its = shuffle(ITEMS()).slice(0, n);
    st.cards = shuffle([...its, ...its].map((it, i) => ({ it, k: i, up: false, done: false }))); st.pairs = n; st.moves = 0; st.open = []; st.lock = false; st.total = n; st.last = null;
  },
  view(st) {
    const found = st.cards.filter(c => c.done).length / 2, cols = st.cards.length <= 8 ? 4 : st.cards.length <= 16 ? 4 : st.cards.length <= 20 ? 5 : 6;
    return `<div class="coach">${ollie(64, st.last ? 'happy' : 'think')}<div class="bub" aria-live="polite">${st.last ? T('mf.found', { item: itemName(st.last, false) }) : T('mf.ask')}<small>${T('mf.moves', { n: st.moves })}</small></div></div>
      <div class="cards" style="--cols:${cols}">${st.cards.map((c, i) => `<button class="mcard${c.up || c.done ? ' up' : ''}${c.done ? ' done' : ''}" data-act="mflip" data-v="${i}" ${c.done ? 'disabled' : ''} aria-label="${c.up || c.done ? itemName(c.it, false) : T('mf.card', { n: i + 1 })}">
        ${c.up || c.done ? `<span class="ce">${c.it.e}</span>${c.done ? `<small>${itemName(c.it, false)}</small>` : ''}` : '<span class="cb" aria-hidden="true">🧠</span>'}</button>`).join('')}</div>
      <p class="note center">${T('mf.left', { n: st.pairs - found })}</p>`;
  },
  act(st, a, v) {
    if (a !== 'mflip' || st.lock) return a === 'mflip';
    const c = st.cards[+v]; if (!c || c.up || c.done) return true;
    c.up = true; st.open.push(c); sfx('flip');
    if (st.open.length === 2) {
      st.moves++; const [x, y] = st.open;
      if (x.it.id === y.it.id) { x.done = y.done = true; st.open = []; st.last = x.it; st.correct = st.cards.filter(q => q.done).length / 2; st.done = st.correct; sfx('good');
        if (st.correct === st.pairs) { const r = st.moves / st.pairs; setTimeout(() => finishRound(st, st.pairs, st.moves, r <= 1.6 ? 3 : r <= 2.3 ? 2 : 1), 700); } }
      else { st.lock = true; st.last = null; setTimeout(() => { if (BI.play !== st) return; x.up = y.up = false; st.open = []; st.lock = false; render(); }, 900); }
    }
    render(); return true;
  }
};
