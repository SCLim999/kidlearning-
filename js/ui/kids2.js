/* ---------- Momo Kids 2.0 — presentation layer ----------
   The 3D-storybook look: hand-drawn scene pictures for each learning world (K2ART), the home page (hwHome),
   the 🎮 游戏乐园 hub (vGames), the 🎁 我的收藏 page (vCollect) and the bottom navigation dock (k2Dock, drawn by bar()).
   Only presentation: every tile opens an existing feature through its existing data-act. Styles in css/kids2.css.
   Loaded after happy.js (uses hwNow, hwGreet, hwDay, HW_DAILY, hwBadges, hwProgress, pandaDressed…). */

/* scene pictures, viewBox 0 0 160 110; soft "clay" shading with a light top and a darker base */
const K2INK='#24336B';
const K2ART={
 en:`<ellipse cx="80" cy="100" rx="70" ry="9" fill="#8DE3B1"/><rect x="38" y="44" width="84" height="54" rx="6" fill="#FFE3EC" stroke="${K2INK}" stroke-width="3"/>
  <rect x="26" y="30" width="24" height="68" rx="5" fill="#B4E5FF" stroke="${K2INK}" stroke-width="3"/><rect x="110" y="30" width="24" height="68" rx="5" fill="#B4E5FF" stroke="${K2INK}" stroke-width="3"/>
  <path d="M22 32 L38 8 L54 32Z M106 32 L122 8 L138 32Z" fill="#FF9EAD" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/><path d="M58 46 L80 18 L102 46Z" fill="#B9A5F5" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M38 8 V0 L48 3 L38 6 M122 8 V0 L132 3 L122 6" stroke="${K2INK}" stroke-width="2" fill="#FFD95A"/><path d="M68 98 V74 a12 12 0 0 1 24 0 V98Z" fill="#FFD95A" stroke="${K2INK}" stroke-width="3"/>
  <rect x="50" y="54" width="60" height="14" rx="7" fill="#fff" stroke="${K2INK}" stroke-width="2.5"/><text x="80" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="${K2INK}" font-family="sans-serif">A B C</text>
  <rect x="33" y="46" width="10" height="12" rx="3" fill="#fff" stroke="${K2INK}" stroke-width="2"/><rect x="117" y="46" width="10" height="12" rx="3" fill="#fff" stroke="${K2INK}" stroke-width="2"/>`,
 ms:`<ellipse cx="80" cy="102" rx="72" ry="8" fill="#8DE3B1"/><g stroke="${K2INK}" stroke-width="3"><path d="M44 98V74M62 98V74M98 98V74M116 98V74" /></g>
  <rect x="36" y="56" width="88" height="22" rx="3" fill="#E9B97A" stroke="${K2INK}" stroke-width="3"/><path d="M28 58 L80 22 L132 58Z" fill="#C9763C" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52 44 L80 25 L108 44" stroke="#F2C26B" stroke-width="3" fill="none"/><rect x="72" y="60" width="16" height="18" fill="#8A5A2B" stroke="${K2INK}" stroke-width="2.5"/><rect x="46" y="61" width="16" height="10" fill="#FFF3D1" stroke="${K2INK}" stroke-width="2.5"/><rect x="98" y="61" width="16" height="10" fill="#FFF3D1" stroke="${K2INK}" stroke-width="2.5"/>
  <path d="M72 78 l-6 20 h28 l-6 -20" fill="#E9B97A" stroke="${K2INK}" stroke-width="2.5"/><path d="M146 98 C146 70 142 50 138 34" stroke="#8A5A2B" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M138 34 c-14 -8 -24 0 -28 6 c10 -4 18 -4 28 -6z M138 34 c12 -12 22 -8 26 -2 c-10 -2 -18 0 -26 2z M138 34 c-4 -14 4 -22 10 -24 c-4 8 -4 16 -10 24z" fill="#4CC98A" stroke="${K2INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <g transform="translate(20 86)"><circle r="7" fill="#F2495C" stroke="#9E1028" stroke-width="2"/><circle r="2.5" fill="#FFD95A"/></g>`,
 math:`<ellipse cx="80" cy="104" rx="40" ry="5" fill="#65C7F7" opacity=".35"/><path d="M22 66 C30 52 130 52 138 66 C130 92 102 100 80 100 C58 100 30 92 22 66Z" fill="#C9A26B" stroke="${K2INK}" stroke-width="3"/>
  <ellipse cx="80" cy="64" rx="58" ry="14" fill="#8DE3B1" stroke="${K2INK}" stroke-width="3"/>
  <rect x="38" y="34" width="24" height="26" rx="6" fill="#65C7F7" stroke="${K2INK}" stroke-width="3"/><text x="50" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="sans-serif">1</text>
  <rect x="68" y="20" width="24" height="26" rx="6" fill="#FF9EAD" stroke="${K2INK}" stroke-width="3" transform="rotate(-6 80 33)"/><text x="80" y="40" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="sans-serif" transform="rotate(-6 80 33)">2</text>
  <rect x="98" y="34" width="24" height="26" rx="6" fill="#FFD95A" stroke="${K2INK}" stroke-width="3" transform="rotate(5 110 47)"/><text x="110" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="${K2INK}" font-family="sans-serif" transform="rotate(5 110 47)">3</text>
  <g fill="#fff" stroke="${K2INK}" stroke-width="2.5"><ellipse cx="18" cy="34" rx="14" ry="8"/><ellipse cx="142" cy="24" rx="14" ry="8"/></g><text x="136" y="78" font-size="18" font-weight="800" fill="${K2INK}" font-family="sans-serif">+</text><text x="18" y="80" font-size="18" font-weight="800" fill="${K2INK}" font-family="sans-serif">×</text>`,
 sci:`<ellipse cx="80" cy="102" rx="74" ry="8" fill="#8DE3B1"/><path d="M34 98V64" stroke="#8A5A2B" stroke-width="6"/><circle cx="34" cy="50" r="22" fill="#4CC98A" stroke="${K2INK}" stroke-width="3"/><circle cx="26" cy="44" r="6" fill="#8DE3B1"/>
  <path d="M126 98V58" stroke="#8A5A2B" stroke-width="6"/><path d="M126 18 L148 62 H104Z" fill="#2FAF74" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M68 98 V84 h24 V98" fill="#FFF3D1" stroke="${K2INK}" stroke-width="3"/><path d="M58 86 a22 16 0 0 1 44 0Z" fill="#FF6B6B" stroke="${K2INK}" stroke-width="3"/><circle cx="72" cy="78" r="3.5" fill="#fff"/><circle cx="88" cy="76" r="3" fill="#fff"/>
  <path d="M74 20 v18 l-12 22 a6 6 0 0 0 5 9 h26 a6 6 0 0 0 5 -9 l-12 -22 v-18z" fill="#E9F8FF" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round" transform="translate(0 -12) scale(1)"/><path d="M64 50 h32 l5 9 a6 6 0 0 1 -5 9 h-26 a6 6 0 0 1 -5 -9z" fill="#B9A5F5" transform="translate(0 -12)"/>
  <circle cx="76" cy="40" r="2.5" fill="#B9A5F5"/><circle cx="84" cy="30" r="2" fill="#B9A5F5"/><g transform="translate(108 80)"><path d="M0 0 q6 -10 12 0 q-6 6 -12 0z" fill="#FFD95A" stroke="${K2INK}" stroke-width="2"/></g>`,
 cn:`<ellipse cx="80" cy="102" rx="70" ry="8" fill="#8DE3B1"/><rect x="50" y="72" width="60" height="28" fill="#FF6B6B" stroke="${K2INK}" stroke-width="3"/><path d="M36 74 Q80 60 124 74 L116 64 H44Z" fill="#2FAF74" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="58" y="46" width="44" height="20" fill="#FF6B6B" stroke="${K2INK}" stroke-width="3"/><path d="M42 48 Q80 34 118 48 L110 38 H50Z" fill="#2FAF74" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M60 30 Q80 20 100 30 L80 12Z" fill="#2FAF74" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/><rect x="72" y="80" width="16" height="20" rx="8" fill="#8A5A2B" stroke="${K2INK}" stroke-width="2.5"/>
  <g stroke="${K2INK}" stroke-width="2"><path d="M30 40v8M130 40v8"/><ellipse cx="30" cy="56" rx="8" ry="10" fill="#FF4D5E"/><ellipse cx="130" cy="56" rx="8" ry="10" fill="#FF4D5E"/></g><path d="M30 66v6M130 66v6" stroke="#FFD95A" stroke-width="3"/>
  <rect x="66" y="49" width="28" height="14" rx="2" fill="#FFD95A" stroke="${K2INK}" stroke-width="2"/><text x="80" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#9E1028">学</text>`,
 world:`<circle cx="80" cy="58" r="40" fill="#65C7F7" stroke="${K2INK}" stroke-width="3"/><path d="M52 34 c10 -4 18 2 16 10 c-2 8 -14 6 -16 14 c-2 6 -10 4 -12 -2 c-2 -10 4 -18 12 -22z M90 26 c12 2 22 10 26 22 c-8 -2 -12 4 -18 2 c-8 -2 -6 -12 -14 -14 c-4 -2 0 -10 6 -10z M84 70 c10 -4 20 0 22 8 c-4 10 -16 16 -24 12 c-4 -6 -6 -16 2 -20z" fill="#8DE3B1" stroke="${K2INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="80" cy="58" rx="62" ry="16" fill="none" stroke="#FFD95A" stroke-width="3" stroke-dasharray="6 6" transform="rotate(-14 80 58)"/><g transform="translate(130 30) rotate(20)"><path d="M-12 0 h20 l6 -4 v8 l-6 -4z M-2 0 l-6 -9 h4 l8 9 l-8 9 h-4z" fill="#fff" stroke="${K2INK}" stroke-width="2" stroke-linejoin="round"/></g>
  <path d="M40 104 h80" stroke="#8DE3B1" stroke-width="8" stroke-linecap="round"/>`,
 story:`<path d="M20 34 Q50 24 80 36 Q110 24 140 34 V96 Q110 86 80 98 Q50 86 20 96Z" fill="#fff" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/><path d="M80 36 V98" stroke="${K2INK}" stroke-width="3"/>
  <path d="M30 70 a50 50 0 0 1 100 0" fill="none" stroke="#FF9EAD" stroke-width="6"/><path d="M38 70 a42 42 0 0 1 84 0" fill="none" stroke="#FFD95A" stroke-width="6"/><path d="M46 70 a34 34 0 0 1 68 0" fill="none" stroke="#8DE3B1" stroke-width="6"/><path d="M54 70 a26 26 0 0 1 52 0" fill="none" stroke="#65C7F7" stroke-width="6"/>`,
 create:`<path d="M80 18C46 18 22 40 22 66c0 22 18 34 38 32 12-1 10-12 18-14 10-3 24 4 36-6 14-14 6-60-34-60z" fill="#FFF3D1" stroke="${K2INK}" stroke-width="3"/><circle cx="52" cy="46" r="8" fill="#FF9EAD" stroke="${K2INK}" stroke-width="2.5"/><circle cx="78" cy="36" r="8" fill="#FFD95A" stroke="${K2INK}" stroke-width="2.5"/><circle cx="104" cy="46" r="8" fill="#65C7F7" stroke="${K2INK}" stroke-width="2.5"/><circle cx="46" cy="72" r="8" fill="#8DE3B1" stroke="${K2INK}" stroke-width="2.5"/><path d="M118 104 l22 -48 8 4 -16 50z" fill="#B9A5F5" stroke="${K2INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
 brain:`<path d="M80 22c-12-12-38-6-38 16-12 4-14 22-2 30-4 16 14 26 24 20 4 10 26 10 30 0 12 6 28-4 24-20 12-8 10-26-2-30 0-22-26-28-36-16z" fill="#FFB6C8" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/><path d="M80 24v66M60 46c8 0 12 8 20 8M100 46c-8 0-12 8-20 8M62 70c6-1 12 6 18 6M98 70c-6-1-12 6-18 6" stroke="${K2INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="134" cy="22" r="10" fill="#FFD95A" stroke="${K2INK}" stroke-width="2.5"/>`,
 pet:`<ellipse cx="80" cy="102" rx="70" ry="8" fill="#8DE3B1"/><path d="M36 100V56 L80 24 L124 56V100Z" fill="#FFE3EC" stroke="${K2INK}" stroke-width="3" stroke-linejoin="round"/><path d="M28 60 L80 20 L132 60" stroke="#FF9EAD" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M68 100V78a12 12 0 0 1 24 0V100Z" fill="#B4E5FF" stroke="${K2INK}" stroke-width="3"/><g stroke="#2FAF74" stroke-width="5" stroke-linecap="round"><path d="M144 100V40M18 100V50"/></g><g fill="#8DE3B1" stroke="${K2INK}" stroke-width="2"><path d="M144 50 q12 -6 14 4 q-8 0 -14 -4z M18 60 q-12 -6 -14 4 q8 0 14 -4z"/></g>`,
 games:`<rect x="24" y="40" width="112" height="52" rx="26" fill="#B9A5F5" stroke="${K2INK}" stroke-width="3"/><path d="M52 56v20M42 66h20" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="104" cy="58" r="7" fill="#FFD95A" stroke="${K2INK}" stroke-width="2.5"/><circle cx="118" cy="72" r="7" fill="#FF9EAD" stroke="${K2INK}" stroke-width="2.5"/><circle cx="92" cy="74" r="6" fill="#8DE3B1" stroke="${K2INK}" stroke-width="2.5"/><path d="M60 28 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#FFD95A" stroke="${K2INK}" stroke-width="2" stroke-linejoin="round"/>`};
const k2Scene=(k,w)=>`<svg class="k2scene" viewBox="0 0 160 110" width="${w||160}" aria-hidden="true" focusable="false">${K2ART[k]||K2ART.games}</svg>`;

/* the six learning worlds (home cards, subject banners, 学习世界 cards share these) */
const K2SUB=[
 {k:'en',act:'pick',zh:'英文王国',en:'English Kingdom',d:'单词、发音和句子',de:'Words, sounds and sentences'},
 {k:'ms',act:'pick',zh:'国文甘榜',en:'Bahasa Melayu Kampung',d:'马来文单词和句子',de:'Perkataan dan ayat'},
 {k:'math',act:'pick',zh:'数学岛',en:'Mathematics Island',d:'数字、计算和图形',de:'Numbers and puzzles'},
 {k:'sci',act:'pick',zh:'科学森林',en:'Science Forest',d:'动物、植物和实验',de:'Discover and explore'},
 {k:'cn',act:'pick',zh:'华文古镇',en:'Chinese Town',d:'生字、拼音和词语',de:'Characters and pinyin'},
 {k:'world',act:'world',zh:'环游世界',en:'World Explorer',d:'国旗、首都和地标',de:'Flags, capitals, landmarks'}];
/* progress of one world: [done, total, label] — words mastered for languages, games mastered (knowledge()) for the others */
function k2Prog(k,K){if(k==='en'||k==='ms'){const n=BASE.filter(t=>!t.only||t.only===k).reduce((a,t)=>a+t.words.length,0),m=mastered(k);return [m,n,`学会 ${m} / ${n} 个词`]}
  const x=K&&K[k];if(!x)return [0,1,'还没开始'];const n=x.kps.length,m=x.cnt.mast,s=x.started;return [m,n,s?`掌握 ${m} / ${n} · 玩过 ${s}`:`${n} 个游戏 · 还没开始`]}
const k2Bar=(m,n)=>`<span class="k2bar" aria-hidden="true"><i style="width:${n?Math.max(m?4:0,Math.round(100*m/n)):0}%"></i></span>`;

/* ---- bottom navigation: 首页 · 学习世界 · 游戏 · 我的收藏 · Momo ---- */
const K2NAV=[['home','home','🏠','首页'],['worlds','worlds','🗺️','学习世界'],['games','games','🎮','游戏'],['collect','collect','🎁','我的收藏'],['pet','pet','🐼','Momo']];
const K2TAB={home:'home',subject:'home',topic:'home',mtopic:'home',worlds:'worlds',world:'worlds',create:'worlds',make:'worlds',hunt:'worlds',games:'games',map:'games',story:'games',storytell:'games',art:'games',tutor:'games',mbti:'games',mist:'games',test:'games',duel:'games',missions:'games',pclab:'games',collect:'collect',growth:'collect',album:'collect',print:'collect',pet:'pet'};
function k2Dock(){const a=K2TAB[view&&view.name]||'';
  return `<nav class="dock" aria-label="主菜单">${K2NAV.map(([id,act,e,t])=>`<button class="dk ${a===id?'on':''}" data-act="${act}" ${a===id?'aria-current="page"':''}><span class="dke" aria-hidden="true">${e}</span><b>${t}</b></button>`).join('')}</nav>`}

/* ---- home ---- */
function hwHome(last){const n=hwNow(),g=hwGreet(n.hour),dy=HW_DAILY[n.wd],day=hwDay(n.hour);let K=null;try{K=knowledge(S)}catch(e){}
  const d=S.days[dk()]||{stars:0},goal=S.goal||10,pct=Math.min(100,Math.round(100*d.stars/goal)),st=streak();
  const tip=happyNow()<35?['Momo 肚子饿了，学习赚竹子来喂它吧 🎋','mo-encourage']:d.stars>=goal?['今天的目标完成啦！你真棒！🎉','celebrate']:d.stars>0?[`继续加油，还差 ${goal-d.stars} 颗星！`,'encourage']:['今天想去哪里探险？点一张卡片吧！','wave'];
  const lastS=K2SUB.find(x=>x.k===last);
  return `<div class="k2">
  <section class="k2hero">
    <span class="k2deco" aria-hidden="true"><i class="cl c1">☁️</i><i class="cl c2">☁️</i><i class="cl c3">☁️</i><i class="sp s1">✨</i><i class="sp s2">⭐</i><i class="rb">🌈</i></span>
    <button class="k2momo" data-act="hwsay" aria-label="听 Momo 说话">${pandaDressed(132,tip[1].replace('mo-',''))}</button>
    <div class="k2hi">
      <div class="k2logo">Momo <span>Kids</span></div>
      <h1>你好，${esc(S.name)}！</h1>
      <div class="k2greet"><span id="hwGreet">${g[0]}</span> · <span id="hwGreetZh">${g[1]}</span></div>
      <button class="k2bub" data-act="hwsay" aria-label="听 Momo 说话">${tip[0]}<small><span id="hwDaily">${dy[0]}</span> · <span id="hwDailyZh">${dy[1]}</span></small></button>
    </div>
    <div class="k2side">
      <div class="k2ring" style="--p:${pct}" role="progressbar" aria-label="今天的星星" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(goal,d.stars)}"><b>${d.stars}<small>/${goal}</small></b><span>今天 ⭐</span></div>
      <div class="k2chips"><span class="k2chip c-coral">🔥 ${st} 天</span></div>
      <div id="hwClock" class="k2clock ${day?'day':'night'}" role="timer" aria-label="马来西亚时间"><span id="hwOrb" aria-hidden="true">${day?'☀️':'🌙'}</span><b id="hwTime">${n.time}</b><small id="hwDate">${n.date}</small></div>
    </div>
  </section>
  ${lastS&&S.sessions.length?`<button class="k2cont t-${lastS.k}" data-act="${lastS.act}" data-v="${lastS.k}"><span>${k2Scene(lastS.k,64)}</span><b>继续上次：${lastS.zh}</b><em>▶</em></button>`:''}
  <h2 class="k2h">选一个世界去探险 <small>Choose your adventure!</small></h2>
  <div class="k2cards">${K2SUB.map(x=>{const [m,t,txt]=k2Prog(x.k,K);return `<button class="k2card t-${x.k}" data-act="${x.act}" data-v="${x.k}" aria-label="${x.zh} ${x.en}">
    <span class="k2art">${k2Scene(x.k)}</span><h3>${x.zh}</h3><span class="k2en">${x.en}</span><p>${x.d}</p>${k2Bar(m,t)}<small class="k2pt">${txt}</small><span class="k2go">开始 ▶</span></button>`}).join('')}</div>
  <h2 class="k2h">更多冒险 <small>More fun</small></h2>
  <div class="k2more">${[['story','story','彩虹岛历险',STORY.filter(c=>stDone()[c.id]).length+' / 7 颗知识星'],['create','create','创作工坊',rpg().made.length+' 件作品'],['brainisland','brain','Brain Island','动脑小游戏'],['pet','pet','Momo 的家','喂食 · 装扮'],['games','games','游戏乐园','所有好玩的']].map(([a,k,t,s])=>`<button class="k2tile" data-act="${a}"><span>${k2Scene(k,92)}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>
  </div>`}

/* ---- 🎮 游戏乐园: every activity of the old 「更多好玩的」 grid, grouped ---- */
function k2Feats(){const wk=weekKeys(0),tt=(S.tests||[]).filter(x=>wk.includes(x.d)),mw=mistWords().length,mg=mistGames();
  return [['🏝️ 闯关冒险',[['worlds','🗺️','学习世界','5 个世界 · 知识魔王'],['story','📖','彩虹岛历险',STORY.filter(c=>stDone()[c.id]).length+' / 7 颗知识星'],['map','🧭','冒险地图',Math.min(advNext(),STATIONS.length)+' / '+STATIONS.length+' 站'],['brainisland','🧠','Brain Island','六个岛 · 动脑小游戏']]],
   ['🎲 好玩的游戏',[['fishing','🎣','Momo 钓鱼乐','钓答案 · 认识海洋朋友'],['art','🎨','填色画画','记忆 · 方向 · 对称'],['duel','⚔️','亲子对战','两人一起玩'],['malware','🛡️','病毒猎人',mhTicket()?'⏱️ 还可以玩':MH_COST+' 🎋 玩 '+MH_MIN+' 分钟'],['world','🌍','环游世界','国旗 · 首都 · 地标'],['comp','💻','电脑','认识电脑 · 编程小狗']]],
   ['📚 复习和测验',[['tutor','🧑‍🏫','Momo 小老师',tutorSummary()],['mist','📒','错题本',(mw+mg.length)?(mw+mg.reduce((a,x)=>a+x.n,0))+' 题要重做':'没有错题 🎉'],['test','📝','每周小测',tt.length?'本周 '+Math.max(...tt.map(x=>x.s))+' / 10':'本周还没测']]],
   ['🌟 生活和我',[['missions','🏠','生活任务','今天 '+missionState().done.length+' / 3'],['mbti','🔮','性格小侦探',S.mbti&&MBT[S.mbti.type]?MBT[S.mbti.type][1]:'24 题 · 认识自己'],['create','🛠️','创作工坊','积木屋 · 我的动物园 · 贺卡']]]]}
function vGames(){return bar('games')+`<div class="k2">
  <section class="k2band t-games"><span class="k2bart">${k2Scene('games',150)}</span><div><h1>游戏乐园</h1><p>闯关、动脑、复习，选一个玩吧！</p></div></section>
  ${k2Feats().map(([h,xs])=>`<h2 class="k2h">${h}</h2><div class="k2feats">${xs.map(([a,e,t,s])=>`<button class="k2feat" data-act="${a}"><span class="fe" aria-hidden="true">${e}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>`).join('')}
  </div>`}

/* ---- 🎁 我的收藏: what the child has earned (all computed from saved progress) ---- */
function vCollect(){const cr=WORLDS.reduce((a,W)=>{try{return a+worldState(W.id).crowns}catch(e){return a}},0),made=rpg().made.length,owned=(pet().owned||[]).length,stars=STORY.filter(c=>stDone()[c.id]).length;
  const T=[['⭐','星星',S.stars,'学习得到的'],['🎋','竹子',S.bamboo||0,'可以喂 Momo'],['🃏','卡片',cardCount(),'学会的词变卡片'],['👑','皇冠',cr,'打败知识魔王'],['🌈','知识星',stars+' / 7','彩虹岛历险'],['🎨','作品',made,'创作工坊']];
  return bar('collect')+`<div class="k2">
  <section class="k2band t-collect"><span class="k2bart">${pandaDressed(110,'celebrate')}</span><div><h1>我的收藏</h1><p>这些都是你认真学习得到的！</p></div></section>
  <div class="k2stats">${T.map(([e,t,v,s])=>`<div class="k2stat"><span aria-hidden="true">${e}</span><b>${v}</b><em>${t}</em><small>${s}</small></div>`).join('')}</div>
  <h2 class="k2h">打开看看 <small>Open</small></h2>
  <div class="k2feats">${[['album','📚','卡片册',cardCount()+' 张卡片'],['pet','🐼','Momo 的衣柜',owned+' 件宝贝'],['growth','🌳','成长树','看看我学会了什么'],['map','🧭','冒险地图','贴纸和关卡'],['story','📖','彩虹岛的画','涂过颜色的故事'],['create','🎨','我的作品',made+' 件'],['print','🖨️','贴纸表','打印出来贴星星']].map(([a,e,t,s])=>`<button class="k2feat" data-act="${a}"><span class="fe" aria-hidden="true">${e}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>
  <div class="hw">${hwProgress()}</div>
  </div>`}
