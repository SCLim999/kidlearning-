/* ➕ Math Adventure: + − × ÷ and short story problems (templates in content/word-problems.json, three languages).
   What is asked depends on the age band and the level; numbers stay small for 6–8. 8 questions (3 in the demo). */
const MA_PLAN = [ // per age band → per level: operations, number limit, how many story problems in a round
  [{ ops: ['add', 'sub'], max: 10, words: 1 }, { ops: ['add', 'sub'], max: 20, words: 2 }, { ops: ['add', 'sub', 'mul'], max: 50, words: 3, tables: [2, 5, 10] }],
  [{ ops: ['add', 'sub'], max: 100, words: 2 }, { ops: ['mul', 'div', 'add'], max: 100, words: 3, tables: [2, 3, 4, 5, 6, 7, 8, 9] }, { ops: ['mul', 'div', 'add', 'sub', 'two'], max: 100, words: 3, tables: [2, 3, 4, 5, 6, 7, 8, 9] }],
  [{ ops: ['add', 'sub'], max: 1000, words: 2 }, { ops: ['mul', 'div', 'sub'], max: 1000, words: 3, tables: [2, 3, 4, 5, 6, 7, 8, 9, 11, 12] }, { ops: ['mul', 'div', 'two', 'add'], max: 1000, words: 4, tables: [6, 7, 8, 9, 11, 12], big: true }]
];
const SIGN = { add: '+', sub: '−', mul: '×', div: '÷' };
GAME_IMPL.mathAdventure = {
  kind: 'mcq',
  make(lvl, age, demo) {
    const P = MA_PLAN[age][LEVELS.indexOf(lvl)], n = demo ? 3 : 8, qs = [];
    for (let i = 0; i < n; i++) { const op = P.ops[i % P.ops.length]; qs.push(maQuestion(op === 'two' && i >= n - P.words ? 'two' : op === 'two' ? 'add' : op, P, i >= n - P.words)); }
    return demo ? qs : shuffle(qs);
  }
};
function maNums(op, P) {
  const tb = P.tables || [2, 5, 10];
  if (op === 'add') { const a = rnd(1, P.max - 1), b = rnd(1, P.max - a); return [a, b, a + b]; }
  if (op === 'sub') { const a = rnd(2, P.max), b = rnd(1, a - 1); return [a, b, a - b]; }
  if (op === 'mul') { const a = P.big ? rnd(11, 25) : pick(tb), b = P.big ? rnd(2, 9) : rnd(2, 10); return [a, b, a * b]; }
  if (op === 'div') { const b = pick(tb), q = rnd(2, P.big ? 25 : 10); return [b * q, b, q]; }
  const a = rnd(5, Math.min(60, P.max / 2)), b = rnd(2, 20), c = rnd(1, a + b - 1); return [a, b, c, a + b - c]; // two steps
}
function maQuestion(op, P, word) {
  const nums = maNums(op, P), ans = nums[nums.length - 1], [a, b, c] = nums;
  const it = pick(ITEMS().filter(x => op === 'mul' || op === 'div' ? x.cat !== 'animal' : x.cat === 'fruit')), who = pick(CONTENT.items.names);
  const tpl = word || op === 'two' ? pick(CONTENT['word-problems'][op]) : null;
  const fill = s => esc(s).replace(/\{name\}/g, esc(who)).replace(/\{a\}/g, a).replace(/\{b\}/g, b).replace(/\{c\}/g, c).replace(/\{items\}/g, itemName(it, true)).replace(/\{item\}/g, itemName(it, false))
    .replace(/\{m\}/g, esc(I18N.lang === 'zh' ? it.zhm : I18N.lang === 'ms' ? it.msm : ''));
  const sum = op === 'two' ? `${a} + ${b} − ${c} = ${ans}` : `${a} ${SIGN[op]} ${b} = ${ans}`;
  return {
    ask: () => tpl ? T('ma.story') : T('ma.solve'),
    body: () => tpl ? `<p class="story"><span class="big-ic" aria-hidden="true">${it.e}</span>${fill(tpl[I18N.lang] || tpl.en)}</p>` : `<p class="sum">${a} ${SIGN[op]} ${b} = <span class="gap">?</span></p>`,
    opts: numOpts(ans, Math.max(2, Math.round(ans * 0.15)), 4, 0), ans,
    hint: () => T('ma.hint.' + op), explain: () => T('ma.ex', { sum })
  };
}
