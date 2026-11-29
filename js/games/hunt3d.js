/* 🧭 学习世界 3D 寻宝 (view {name:'hunt', w, ch}): every open chapter of a world is a small 3D island drawn by the shared engine
   shared/island3d.js (the same one Brain Island uses). Momo the panda is the guide; 3 chests are buried, each locked by a
   question from one of the chapter's stops (word stops: pick the right English/BM word for the picture; game stops: a question
   from that game at the recommended level). First-try answers go through recordWord / recordMath like every other game.
   A new hunt every day per chapter; each chest ⭐ +1 (and bamboo), all three ⭐ +3. State: S.rpg.hunt['world:chapter'] = {d, f}. */
let HUNT = null;
function huntRec(key) { const R = rpg(), H = R.hunt || (R.hunt = {}), h = H[key]; return h && h.d === dk() ? h : (H[key] = { d: dk(), f: [] }); }
function huntCss(name, fb) { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return /^#[\da-f]{6}$/i.test(v) ? v : fb; }
function startHunt(w, ch) { const c = worldState(w).chs[ch]; if (!c || !c.open) return; if (overLimit()) { showRest(); return; } sTap(); go({ name: 'hunt', w, ch }); }
function vHunt() {
  const W = WORLDS.find(x => x.id === view.w) || WORLDS[0], c = worldState(W.id).chs[view.ch]; if (!c) return vWorlds();
  return bar('home') + `<div class="panel row" style="background:var(--w-land);color:#2A2F6B"><span style="font-size:44px">🧭</span><div style="flex:1;min-width:180px"><h1 style="font-size:26px">${esc(W.zh)} · 第 ${view.ch + 1} 章 寻宝</h1>
    <div style="font-weight:700">找出岛上埋着的 3 个宝箱，答对题目就能打开</div></div><button class="btn" data-act="world" data-v="${W.id}">⬅ 回地图</button></div>
    <div id="i3d-host"></div><p class="zh" style="font-size:15px">方向键走路（俯视时也可以点岛上的地方），黄色按钮说话或开宝箱，💡 指出最近的宝箱，👁️ 切换俯视和第一人称。</p>`;
}
function huntQuestion(W, c, rec) {
  const nodes = c.nodes.filter(n => n.type === 'g' ? !!GAME(n.id) : T(n.id) && T(n.id).words.filter(x => x[n.lang]).length >= 4), n = pick(nodes.length ? nodes : c.nodes);
  if (n.type === 'w') {
    const t = T(n.id), ws = t.words.filter(x => x[n.lang]), w = pick(ws), opts = shuffle([w, ...shuffle(ws.filter(x => x !== w)).slice(0, 3)]);
    rec.fn = ok => recordWord(w, ok, n.lang);
    return { prompt: `<div style="font-size:72px;line-height:1.1">${pic(w)}</div>${S.showZh ? `<div class="helpzh">${esc(w.zh)}</div>` : ''}<p>哪一个是${n.lang === 'ms' ? '国文' : '英文'}？</p>`,
      options: opts.map(o => ({ html: esc(o[n.lang]), ok: o === w })), hint: '读一读每个词，想想图里是什么。', explain: `${ico(w)} <b>${esc(w[n.lang])}</b> = ${esc(w.zh)}` };
  }
  const l = Math.min(2, recLevel(n.id)), q = genL(GAME(n.id), l), labels = q.optsFn ? q.optsFn(false) : q.opts.map(o => o.l);
  rec.fn = ok => recordMath(n.id, ok, l);
  return { prompt: `<p>${q.title}</p><div class="mview">${q.html(false)}</div>`, options: q.opts.map((o, i) => ({ html: labels[i], ok: o.v === q.ans })), hint: '', explain: q.explain || '' };
}
function huntMount3d() {
  const host = document.getElementById('i3d-host'); if (!host || !window.Island3D) return;
  const W = WORLDS.find(x => x.id === view.w) || WORLDS[0], ci = view.ch, c = worldState(W.id).chs[ci], key = W.id + ':' + ci;
  const prev = HUNT && HUNT.key === key ? HUNT.inst.state : null; if (HUNT) { try { HUNT.inst.destroy(); } catch (e) {} }
  const h = huntRec(key), rec = {}, wear = (pet().wear || {}).hat, hat = wear ? (SHOP.find(s => s.id === wear) || {}).e : '';
  let view0 = 'iso'; try { view0 = localStorage.getItem('momo-hunt-view') === 'fp' ? 'fp' : 'iso'; } catch (e) {}
  const inst = Island3D.start(host, {
    seed: 'momo:' + ALL.cur + ':' + key + ':' + h.d, chests: 3, found: h.f.slice(), view: prev ? prev.view : view0, pos: prev ? { x: prev.x, y: prev.y, dir: prev.dir, rotT: prev.rotT } : null,
    theme: { sea: huntCss('--w-sea', '#7FD3F7'), sea2: '#3F9FCF', sand: huntCss('--w-sand', '#F6E3A8'), sandSide: huntCss('--w-side', '#D9BE7E'), grass: huntCss('--w-land', '#9ADB7A'), grassSide: huntCss('--w-landside', '#78BE5E'),
      sky1: '#9AD8F5', sky2: '#E6F6FF', trees: ['🌳', '🌲', '🌴'], props: W.decor.slice(1).concat(W.sea.slice(0, 1)), landmark: W.e },
    guide: '🐼', avatar: S.avatar || '🐼', hat: hat || '',
    labels: { exit: '离开', quest: '宝箱', questDone: '宝藏全部找到啦！', talk: '说话', open: '打开', hint: '指出最近的宝箱', iso: '俯视', fp: '第一人称', turnL: '向左转', turnR: '向右转',
      close: '好的', next: '继续', tryAgain: '不是这个，再试一次！', chestTitle: '上锁的宝箱！答对就能打开', hiddenHint: '附近还埋着宝箱，走近了才看得到。', moveHelp: '方向键走路，黄色按钮说话或开宝箱',
      intro: [`${esc(S.name)}，欢迎来到${esc(W.zh)}第 ${ci + 1} 章！`, '岛上埋了 3 个宝箱，要走近了才看得到。', `每个宝箱都有一道「${esc(c.lbl)}」的题锁着，答对就能打开。加油！`],
      done: ['今天这座岛的宝藏你全找到了，太厉害了！', '明天再来吧，我会把新的宝箱埋在新的地方。'] },
    ask: () => huntQuestion(W, c, rec),
    onAnswer: (i, first, ok) => { if (first && rec.fn) { rec.fn(ok); rec.fn = null; } },
    onChest: i => { const d = huntRec(key); if (d.f.includes(i)) return ''; d.f.push(i); addStars(1); touch(); return '⭐ +1　🎋 +1'; },
    onAll: () => { addStars(3); touch(); return '宝藏全部到手！⭐ +3　🎋 +3'; },
    onView: v => { try { localStorage.setItem('momo-hunt-view', v); } catch (e) {} },
    onExit: () => go({ name: 'world', w: W.id, ch: ci }),
    sfx: n => { if (n === 'good' || n === 'win') sGood(); else if (n === 'oops' || n === 'bump') sBad(); }
  });
  HUNT = { key, inst };
}
function huntUnmount3d() { if (HUNT && !document.getElementById('i3d-host')) { try { HUNT.inst.destroy(); } catch (e) {} HUNT = null; } }
