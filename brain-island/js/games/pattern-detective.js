/* 🕵️ Pattern Detective: find the rule in a row of numbers or pictures and choose the missing one.
   Easy: the missing item is at the end; medium and hard: anywhere. Number rules get harder with age and level. 8 questions (3 in the demo). */
const PD_SHAPES = ['🔴', '🔵', '🟡', '🟢', '🟣', '🔺', '⭐', '🔷', '🟠', '❤️'];
GAME_IMPL.patternDetective = {
  kind: 'mcq',
  make(lvl, age, demo) {
    const L = LEVELS.indexOf(lvl), n = demo ? 3 : 8, qs = [];
    for (let i = 0; i < n; i++) qs.push(i % 2 ? pdNumbers(L, age) : pdShapes(L, age));
    return demo ? qs : shuffle(qs);
  }
};
function pdGap(len, L) { return L === 0 ? len - 1 : rnd(Math.max(1, len - 4), len - 1); }
function pdShapes(L, age) {
  const units = [['A', 'B'], ['A', 'B', 'B'], ['A', 'A', 'B'], ['A', 'B', 'C'], ['A', 'A', 'B', 'B'], ['A', 'B', 'C', 'D']];
  const u = pick(units.slice(0, 2 + L + age)), sym = shuffle(PD_SHAPES).slice(0, 4), map = { A: sym[0], B: sym[1], C: sym[2], D: sym[3] };
  const len = Math.max(6, u.length * 2 + 1), row = Array.from({ length: len }, (_, i) => map[u[i % u.length]]), g = pdGap(len, L), ans = row[g];
  const opts = shuffle([...new Set([ans, ...sym])].slice(0, 4)); if (!opts.includes(ans)) opts[0] = ans;
  return { ask: () => T('pd.shape'), body: () => pdRow(row, g), opts: shuffle(opts).map(v => ({ v, label: () => `<span class="emo">${v}</span>` })), ans,
    hint: () => T('pd.shapeHint', { n: u.length }), explain: () => T('pd.shapeEx', { unit: u.map(k => map[k]).join(' ') }) };
}
function pdNumbers(L, age) {
  const lvl = L + age; let row, rule, ruleArgs = {}; const len = 6;
  const kind = pick(lvl <= 0 ? ['up'] : lvl === 1 ? ['up', 'down'] : lvl === 2 ? ['up', 'down', 'double'] : ['up', 'down', 'double', 'alt', 'square']);
  if (kind === 'up' || kind === 'down') { const k = pick(lvl < 2 ? [1, 2, 5, 10] : [3, 4, 6, 7, 9, 11, 25]), s = kind === 'up' ? rnd(0, 20) : rnd(k * len, k * len + 30); row = Array.from({ length: len }, (_, i) => s + (kind === 'up' ? k : -k) * i); rule = kind === 'up' ? 'pd.ruleUp' : 'pd.ruleDown'; ruleArgs = { n: k }; }
  else if (kind === 'double') { const s = rnd(1, 5); row = Array.from({ length: len }, (_, i) => s * 2 ** i); rule = 'pd.ruleDouble'; }
  else if (kind === 'alt') { const a = rnd(2, 6), b = rnd(1, 4), s = rnd(1, 10); row = [s]; for (let i = 1; i < len; i++) row.push(row[i - 1] + (i % 2 ? a : -b)); rule = 'pd.ruleAlt'; ruleArgs = { a, b }; }
  else { const s = rnd(1, 4); row = Array.from({ length: len }, (_, i) => (s + i) ** 2); rule = 'pd.ruleSquare'; }
  const g = pdGap(len, L), ans = row[g], step = Math.max(1, Math.abs((row[1] - row[0]) || 1));
  return { ask: () => T('pd.number'), body: () => pdRow(row.map(v => v.toLocaleString('en')), g), opts: numOpts(ans, step, 4, 0), ans,
    hint: () => T('pd.numberHint'), explain: () => T(rule, ruleArgs) };
}
function pdRow(row, g) { return `<div class="seq pattern">${row.map((v, i) => i === g ? '<span class="gap">?</span>' : `<span>${v}</span>`).join('')}</div>`; }
