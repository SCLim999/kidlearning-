/* 🌉 Logic Bridge: cross the river one step at a time. Each step has 2–3 planks; only one follows the bridge's rule
   ("even numbers", "bigger than 12", "animals", "even AND bigger than 10" …). A wrong plank wobbles and the rule is shown again —
   nothing is lost, but that step no longer counts as first-try. Bridges per round: 4 / 5 / 5, steps per bridge: 3 / 4 / 5,
   planks per step: 2 / 3 / 3 (demo: one bridge of 2 steps). Score = steps right first time. */
const LB_RULES = [ // [id, made for age band ≥, level ≥, test(value), number range or item category]
  { id: 'even', a: 0, l: 0, num: [1, 20], ok: v => v % 2 === 0 },
  { id: 'odd', a: 0, l: 0, num: [1, 20], ok: v => v % 2 === 1 },
  { id: 'animal', a: 0, l: 0, cat: 'animal' },
  { id: 'fruit', a: 0, l: 0, cat: 'fruit' },
  { id: 'gt', a: 0, l: 1, num: [1, 30], arg: () => rnd(8, 20), ok: (v, n) => v > n },
  { id: 'lt', a: 0, l: 1, num: [1, 30], arg: () => rnd(8, 20), ok: (v, n) => v < n },
  { id: 'mult', a: 1, l: 0, num: [2, 60], arg: () => pick([3, 4, 5, 10]), ok: (v, n) => v % n === 0 },
  { id: 'between', a: 1, l: 1, num: [1, 50], arg: () => { const x = rnd(5, 30); return [x, x + rnd(5, 10)]; }, ok: (v, n) => v > n[0] && v < n[1] },
  { id: 'evenGt', a: 1, l: 2, num: [1, 40], arg: () => rnd(10, 25), ok: (v, n) => v % 2 === 0 && v > n },
  { id: 'notMult', a: 2, l: 1, num: [2, 60], arg: () => pick([3, 4, 5]), ok: (v, n) => v % n !== 0 },
  { id: 'digitSum', a: 2, l: 2, num: [10, 99], arg: () => rnd(6, 12), ok: (v, n) => Math.floor(v / 10) + v % 10 === n }
];
GAME_IMPL.logicBridge = {
  kind: 'custom',
  init(st, demo) {
    const L = LEVELS.indexOf(st.lvl), age = ageIx();
    st.bridges = demo ? 1 : [4, 5, 5][L]; st.steps = demo ? 2 : [3, 4, 5][L]; st.planks = demo ? 2 : [2, 3, 3][L];
    st.pool = LB_RULES.filter(r => r.a <= age && r.l <= L); st.total = st.bridges * st.steps; st.b = 0; st.correct = 0; st.done = 0; lbNewBridge(st);
  },
  view(st) {
    const r = st.rule, ruleTxt = T('lb.rule.' + r.id, lbArgs(st)), crossed = st.pos >= st.steps;
    return `<div class="coach">${ollie(64, st.wob != null ? 'happy' : 'think')}<div class="bub" aria-live="polite">${crossed ? T('lb.crossed') : st.wob != null ? T('lb.wobble', { rule: ruleTxt }) : T('lb.ask', { rule: ruleTxt })}<small>${T('lb.bridge', { a: st.b + 1, b: st.bridges })}</small></div></div>
      <div class="river" aria-label="${T('lb.riverLabel')}"><div class="bank far">🏝️ ${T('lb.goal')}</div>
      ${st.rows.map((row, i) => i < st.pos ? `<div class="brow done">${row.map((p, k) => k === st.chosen[i] ? `<span class="plank fixed">${lbShow(p)}</span>` : '<span class="plank gone"></span>').join('')}</div>`
        : i === st.pos && !crossed ? `<div class="brow now">${row.map((p, k) => `<button class="plank${st.wob === k ? ' wob' : ''}${st.tried.includes(k) ? ' tried' : ''}" data-act="lbpick" data-v="${k}" ${st.tried.includes(k) ? 'disabled' : ''}>${lbShow(p)}</button>`).join('')}</div>`
        : `<div class="brow later">${row.map(() => '<span class="plank fog">?</span>').join('')}</div>`).reverse().join('')}
      <div class="bank near">${esc(BI.save.player.avatar)} ${T('lb.start')}</div></div>
      <div class="row-btns">${crossed ? `<button class="btn big brand" data-act="lbnext" autofocus>${st.b + 1 < st.bridges ? T('lb.nextBridge') + ' ▶' : T('play.finish') + ' 🎉'}</button>` : ''}</div>`;
  },
  act(st, a, v) {
    if (a === 'lbnext' && st.pos >= st.steps) { st.b++; if (st.b >= st.bridges) finishRound(st, st.correct, st.total); else { lbNewBridge(st); render(); } return true; }
    if (a !== 'lbpick' || st.pos >= st.steps) return a === 'lbpick' || a === 'lbnext';
    const k = +v, row = st.rows[st.pos]; if (!row[k] || st.tried.includes(k)) return true;
    if (lbOk(st, row[k])) { if (!st.tried.length) st.correct++; st.chosen[st.pos] = k; st.pos++; st.done++; st.tried = []; st.wob = null; sfx(st.pos >= st.steps ? 'good' : 'step'); }
    else { st.tried.push(k); st.wob = k; sfx('oops'); }
    render(); return true;
  }
};
function lbArgs(st) { const n = st.arg; return Array.isArray(n) ? { a: n[0], b: n[1] } : { n }; }
function lbOk(st, p) { const r = st.rule; return r.cat ? p.cat === r.cat : r.ok(p, st.arg); }
function lbShow(p) { return typeof p === 'object' ? `<span class="emo">${p.e}</span><small>${itemName(p, false)}</small>` : `<b>${p}</b>`; }
function lbNewBridge(st) {
  st.rule = pick(st.pool); st.arg = st.rule.arg ? st.rule.arg() : null; st.pos = 0; st.chosen = []; st.tried = []; st.wob = null; st.rows = [];
  for (let s = 0; s < st.steps; s++) {
    let good, bad = []; let guard = 0;
    if (st.rule.cat) { const its = ITEMS(); good = pick(its.filter(x => x.cat === st.rule.cat)); bad = shuffle(its.filter(x => x.cat !== st.rule.cat)).slice(0, st.planks - 1); }
    else { const [lo, hi] = st.rule.num, test = v => st.rule.ok(v, st.arg);
      do { good = rnd(lo, hi); } while (!test(good) && guard++ < 500);
      while (bad.length < st.planks - 1 && guard++ < 1500) { const v = rnd(lo, hi); if (!test(v) && !bad.includes(v)) bad.push(v); } }
    st.rows.push(shuffle([good, ...bad]));
  }
}
