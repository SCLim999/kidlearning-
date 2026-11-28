/* 🔢 Number Quest: count things, read numbers written as words, continue sequences, find the biggest/smallest, place value.
   Ranges grow with the age band (6–8 / 9–10 / 11–12) and the level. 8 questions (3 in the demo). */
const NQ_MAX = [[10, 20, 50], [50, 100, 1000], [100, 1000, 10000]];
GAME_IMPL.numberQuest = {
  kind: 'mcq',
  make(lvl, age, demo) {
    const L = LEVELS.indexOf(lvl), max = NQ_MAX[age][L], n = demo ? 3 : 8, qs = [];
    const kinds = ['count', 'read', 'next', 'compare', 'place'].filter(k => (k !== 'count' || max <= 50) && (k !== 'place' || max >= 100));
    for (let i = 0; i < n; i++) qs.push(NQ[kinds[i % kinds.length]](max, L, age));
    return demo ? qs : shuffle(qs);
  }
};
const NQ = {
  count(max) {
    const it = pick(ITEMS()), k = rnd(3, Math.min(max, 15));
    return { ask: () => T('nq.count', { item: itemName(it, true), m: itemMeasure(it) }), body: () => `<div class="objs" aria-label="${esc(k)}">${Array.from({ length: k }, () => `<span>${it.e}</span>`).join('')}</div>`,
      opts: numOpts(k, 2, 4, 1), ans: k, hint: () => T('nq.countHint'), explain: () => T('nq.countEx', { n: k, item: itemName(it, k !== 1), m: itemMeasure(it) }) };
  },
  read(max) {
    const k = rnd(Math.min(11, max), max);
    return { ask: () => T('nq.read'), body: () => `<p class="words">${esc(numWords(k, I18N.lang))}</p>`, opts: numOpts(k, k < 20 ? 3 : k < 200 ? 10 : 100, 4, 0), ans: k,
      hint: () => T('nq.readHint'), explain: () => T('nq.readEx', { w: esc(numWords(k, I18N.lang)), n: k }) };
  },
  next(max, L) {
    const step = pick(max <= 20 ? [1, 2] : max <= 100 ? [2, 5, 10] : max <= 1000 ? [5, 10, 50, 100] : [100, 250, 500, 1000]), down = L > 0 && Math.random() < 0.4;
    const len = 4, start = down ? rnd(step * (len + 1), max) : rnd(0, Math.max(0, max - step * (len + 1))), seq = Array.from({ length: len + 1 }, (_, i) => start + (down ? -1 : 1) * step * i);
    const ans = seq[len];
    return { ask: () => T('nq.next'), body: () => `<div class="seq">${seq.slice(0, len).map(v => `<span>${v.toLocaleString('en')}</span>`).join('')}<span class="gap">?</span></div>`,
      opts: numOpts(ans, step, 4, 0), ans, hint: () => T(down ? 'nq.nextHintDown' : 'nq.nextHintUp', { n: step }), explain: () => T(down ? 'nq.nextExDown' : 'nq.nextExUp', { n: step, a: ans.toLocaleString('en') }) };
  },
  compare(max) {
    const big = Math.random() < 0.5, s = new Set(); while (s.size < 4) s.add(rnd(0, max)); const vals = [...s], ans = big ? Math.max(...vals) : Math.min(...vals);
    return { ask: () => T(big ? 'nq.biggest' : 'nq.smallest'), body: () => `<p class="big-ic" aria-hidden="true">${big ? '🐘' : '🐭'}</p>`,
      opts: vals.map(v => ({ v, label: () => esc(v.toLocaleString('en')) })), ans, hint: () => T('nq.compareHint'), explain: () => T(big ? 'nq.biggestEx' : 'nq.smallestEx', { n: ans.toLocaleString('en') }) };
  },
  place(max) {
    const k = rnd(Math.min(100, max / 10), max - 1), s = String(k), places = ['ones', 'tens', 'hundreds', 'thousands'].slice(0, s.length), pl = pick(places), ix = places.indexOf(pl), d = +s[s.length - 1 - ix];
    const opts = shuffle([...new Set([d, ...s.split('').map(Number), (d + 1) % 10, (d + 5) % 10])].slice(0, 4)); if (!opts.includes(d)) opts[0] = d;
    return { ask: () => T('nq.place', { place: T('place.' + pl) }), body: () => `<p class="words num">${k.toLocaleString('en')}</p>`, opts: shuffle(opts).map(v => ({ v, label: () => String(v) })), ans: d,
      hint: () => T('nq.placeHint'), explain: () => T('nq.placeEx', { n: k.toLocaleString('en'), place: T('place.' + pl), d }) };
  }
};
