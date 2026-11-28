/* 🔁 Sequence Hero: watch the tiles light up one by one, then tap them in the same order. Rounds alternate numbers and pictures.
   6 rounds (demo: 1). Length grows by one every two rounds; the pad has 4 / 6 / 9 tiles by level. Showing is paced, answering is
   never timed. A slip replays the row once; a second slip shows the answer and goes on. Score = rounds right first time. */
const SH_BASE = [[3, 3, 4], [3, 4, 5], [4, 5, 6]], SH_PAD = [4, 6, 9];
GAME_IMPL.sequenceHero = {
  kind: 'custom',
  init(st, demo) { st.rounds = demo ? 1 : 6; st.total = st.rounds; st.r = 0; st.correct = 0; st.done = 0; shNewRound(st, demo); },
  view(st) {
    const say = st.ph === 'show' ? T('sh.watch') : st.ph === 'input' ? T(st.slips ? 'sh.again' : 'sh.yourTurn') : st.ph === 'right' ? T('sh.right') : T('sh.reveal');
    return `<div class="coach">${ollie(64, st.ph === 'show' ? 'think' : 'happy')}<div class="bub" aria-live="polite">${say}<small>${T('sh.round', { a: st.r + 1, b: st.rounds })} · ${T('sh.len', { n: st.seq.length })}</small></div></div>
      <div class="trail" aria-label="${esc(st.got.length + ' / ' + st.seq.length)}">${st.seq.map((_, i) => `<span class="${i < st.got.length ? 'on' : ''}${st.ph === 'reveal' ? ' rev' : ''}">${st.ph === 'reveal' || st.ph === 'right' ? st.pad[st.seq[i]] : i < st.got.length ? '✓' : ''}</span>`).join('')}</div>
      <div class="pad p${st.pad.length}">${st.pad.map((p, i) => `<button class="tile${st.lit === i ? ' lit' : ''}" data-act="shtap" data-v="${i}" ${st.ph === 'input' ? '' : 'disabled'} aria-label="${esc(String(p))}">${p}</button>`).join('')}</div>
      <div class="row-btns">${st.ph === 'right' || st.ph === 'reveal' ? `<button class="btn big brand" data-act="shnext" autofocus>${st.r + 1 < st.rounds ? T('play.next') + ' ▶' : T('play.finish') + ' 🎉'}</button>` : ''}</div>`;
  },
  act(st, a, v) {
    if (a === 'shnext' && (st.ph === 'right' || st.ph === 'reveal')) { st.r++; if (st.r >= st.rounds) finishRound(st, st.correct, st.rounds); else shNewRound(st); return true; }
    if (a !== 'shtap' || st.ph !== 'input') return a === 'shtap' || a === 'shnext';
    const i = +v, want = st.seq[st.got.length]; st.lit = i; setTimeout(() => { if (BI.play === st && st.lit === i) { st.lit = -1; render(); } }, 250);
    if (i === want) { st.got.push(i); sfx('step');
      if (st.got.length === st.seq.length) { if (!st.slips) st.correct++; st.done = st.r + 1; st.ph = 'right'; sfx('good'); } }
    else { st.slips++; sfx('oops'); if (st.slips >= 2) { st.ph = 'reveal'; st.done = st.r + 1; } else { st.got = []; render(); setTimeout(() => { if (BI.play === st) shPlay(st); }, 700); return true; } }
    render(); return true;
  }
};
function shNewRound(st, demo) {
  const L = LEVELS.indexOf(st.lvl), size = demo ? 4 : SH_PAD[L], len = demo ? 2 : SH_BASE[ageIx()][L] + Math.floor(st.r / 2);
  st.pad = st.r % 2 ? shuffle(ITEMS()).slice(0, size).map(x => x.e) : shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, size).sort((a, b) => a - b);
  st.seq = []; for (let i = 0; i < len; i++) { let k; do { k = rnd(0, size - 1); } while (i && k === st.seq[i - 1]); st.seq.push(k); }
  st.got = []; st.slips = 0; st.lit = -1; st.ph = 'show'; render(); setTimeout(() => { if (BI.play === st) shPlay(st); }, 600);
}
/* light the tiles one after another (slower on easy), then hand over to the child */
function shPlay(st) {
  const gap = [950, 850, 750][LEVELS.indexOf(st.lvl)]; st.ph = 'show'; st.got = []; let i = 0;
  const step = () => { if (BI.play !== st) return; if (i >= st.seq.length) { st.lit = -1; st.ph = 'input'; render(); return; }
    st.lit = st.seq[i]; sfx('step'); render(); setTimeout(() => { if (BI.play !== st) return; st.lit = -1; render(); i++; setTimeout(step, 200); }, gap - 200); };
  step();
}
