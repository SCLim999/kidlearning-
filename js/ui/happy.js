/* Momo's Happy Learning World — bright home dashboard.
   Live Malaysia clock + daily greeting, six learning cards, progress and badges (all from real data in S), confetti.
   Loaded after views.js; vHome() calls hwHome(). No saved data of its own except localStorage `momo-badges-seen.<kid>`. */
const HW_TZ='Asia/Kuala_Lumpur';
const HW_DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const HW_DAILY=[['Get ready for another adventure!','准备好再来一次冒险吧！'],['Let\'s learn something new!','一起来学新东西吧！'],['You are doing great!','你做得很棒！'],['Keep exploring!','继续探索吧！'],['Learning is fun!','学习真好玩！'],['You are a superstar!','你是超级明星！'],['Let\'s play and discover!','一起玩，一起发现！']];
const HW_CHEER=['Great job!','You are amazing!','Keep trying!','Let\'s learn together!','Wonderful work!'];
let HW_FMT=null;
function hwFmt(){if(HW_FMT)return HW_FMT;
  try{HW_FMT={t:new Intl.DateTimeFormat('en-US',{timeZone:HW_TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}),
    d:new Intl.DateTimeFormat('en-GB',{timeZone:HW_TZ,weekday:'long',day:'numeric',month:'long',year:'numeric'}),
    h:new Intl.DateTimeFormat('en-US',{timeZone:HW_TZ,hour:'numeric',hourCycle:'h23'}),
    w:new Intl.DateTimeFormat('en-US',{timeZone:HW_TZ,weekday:'long'})}}catch(e){HW_FMT={}}
  return HW_FMT}
/* now in Asia/Kuala_Lumpur: {time:'07:30:25 PM', date:'Sunday, 6 December 2026', hour:0-23, wd:0-6} */
function hwNow(d){d=d||new Date();const f=hwFmt();
  if(!f.t){const h=d.getHours();return {time:d.toLocaleTimeString(),date:d.toDateString(),hour:h,wd:d.getDay()}}
  const p={};f.d.formatToParts(d).forEach(x=>p[x.type]=x.value);
  const hour=+f.h.formatToParts(d).find(x=>x.type==='hour').value%24;
  return {time:f.t.format(d),date:p.weekday+', '+p.day+' '+p.month+' '+p.year,hour,wd:Math.max(0,HW_DAYS.indexOf(f.w.format(d)))}}
function hwGreet(h){return h>=5&&h<12?['Good Morning!','早上好']:h>=12&&h<18?['Good Afternoon!','下午好']:['Good Evening!','晚上好']}
const hwDay=h=>h>=6&&h<18;
/* in-place update every second (only the clock nodes; nothing re-renders) */
function hwTick(){const t=document.getElementById('hwTime');if(!t||document.hidden)return;const n=hwNow(),g=hwGreet(n.hour);
  t.textContent=n.time;const q=(i,v)=>{const e=document.getElementById(i);if(e&&e.textContent!==v)e.textContent=v};
  q('hwDate',n.date);q('hwGreet',g[0]);q('hwGreetZh',g[1]);q('hwDaily',HW_DAILY[n.wd][0]);q('hwDailyZh',HW_DAILY[n.wd][1]);
  const s=document.getElementById('hwClock');if(s){const day=hwDay(n.hour);if(s.classList.contains('day')!==day){s.classList.toggle('day',day);s.classList.toggle('night',!day);const o=document.getElementById('hwOrb');if(o)o.textContent=day?'☀️':'🌙'}}}
setInterval(hwTick,1000);document.addEventListener('visibilitychange',hwTick);

/* ---- badges: every one is computed from saved progress ---- */
function hwBadges(){const k=S,K=(()=>{try{return knowledge(k)}catch(e){return null}})();
  const mathOk=Object.values(k.math||{}).reduce((a,r)=>a+(r&&r.c||0),0),en=mastered('en'),ms=mastered('ms'),bi=k.fromBI||0,st=streak();
  const B=(id,e,t,zh,have,need,unit)=>({id,e,t,zh,have:Math.min(have,need),need,unit,ok:have>=need});
  return [B('first','🌟','First Lesson Completed','完成第一课',(k.sessions||[]).length,1,'课'),
    B('en','🔤','English Explorer','英文小探险家',en,10,'个英文词'),
    B('ms','🇲🇾','Bahasa Melayu Star','国文小明星',ms,10,'个国文词'),
    B('math','🔢','Mathematics Champion','数学小冠军',mathOk,50,'题数学'),
    B('brain','🧠','Brain Game Master','脑力游戏大师',bi,10,'颗脑力岛星'),
    B('streak','🔥','3-Day Streak','连续学习 3 天',st,3,'天'),
    B('stars','⭐','Star Collector','星星收集家',k.stars||0,50,'颗星')]}
/* new badges since the last visit → confetti. First visit only records what is already earned (no fake celebration). */
function hwCheckBadges(){try{const key='momo-badges-seen.'+(ALL.cur||'k'),seen=localStorage.getItem(key),now=hwBadges().filter(b=>b.ok).map(b=>b.id);
  if(seen!==null){const old=seen?seen.split(','):[],nw=hwBadges().filter(b=>b.ok&&!old.includes(b.id));if(nw.length){setTimeout(()=>{hwConfetti(60);toast('🏅 新徽章：'+nw.map(b=>b.zh).join('、'))},600)}}
  localStorage.setItem(key,now.join(','))}catch(e){}}

/* ---- confetti + cheer bubble (CSS animation, removed after use; nothing when the child prefers reduced motion) ---- */
const hwCalm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function hwConfetti(n){if(hwCalm())return;const cols=['#65C7F7','#FFD95A','#8DE3B1','#FF9EAD','#B9A5F5'],box=document.createElement('div');box.className='hwconf';box.setAttribute('aria-hidden','true');
  for(let i=0;i<(n||40);i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=cols[i%5];s.style.setProperty('--dx',(Math.random()*160-80)+'px');s.style.animationDelay=Math.random()*.5+'s';s.style.animationDuration=1.6+Math.random()*1.2+'s';box.appendChild(s)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),3400)}
function hwCheer(msg,mood){const old=document.querySelector('.hwcheer');if(old)old.remove();const d=document.createElement('div');d.className='hwcheer';d.setAttribute('role','status');
  d.innerHTML=`${panda(46,mood||'party')}<span>${esc(msg)}</span>`;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
/* after a finished round (view 'end'): Momo says something kind; confetti for a full score or a match */
function hwEnd(){const v=view;if(!v||v.name!=='end')return;const perfect=v.mode!=='learn'&&(v.mode==='match'||v.score===v.total);
  const m=perfect?'Wonderful work! 全对！':(v.total&&v.score/v.total>=.6)?'Great job! 做得好！':'Keep trying! 加油！';
  setTimeout(()=>{hwCheer(m,perfect?'party':'happy');if(perfect||(v.earned||0)>=3)hwConfetti(perfect?60:30)},350)}

/* hand-drawn card pictures (inline SVG, 100×100) */
const HW_ART={
 en:'<rect x="8" y="46" width="30" height="34" rx="7" fill="#FF9EAD" stroke="#24336B" stroke-width="3"/><text x="23" y="72" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">A</text><rect x="36" y="30" width="30" height="34" rx="7" fill="#FFD95A" stroke="#24336B" stroke-width="3" transform="rotate(-6 51 47)"/><text x="51" y="56" font-size="26" font-weight="800" text-anchor="middle" fill="#24336B" transform="rotate(-6 51 47)">B</text><rect x="62" y="48" width="30" height="34" rx="7" fill="#8DE3B1" stroke="#24336B" stroke-width="3" transform="rotate(7 77 65)"/><text x="77" y="74" font-size="26" font-weight="800" text-anchor="middle" fill="#24336B" transform="rotate(7 77 65)">C</text><circle cx="50" cy="16" r="9" fill="#E3263B" stroke="#24336B" stroke-width="3"/><path d="M50 8 q2 -6 7 -6" stroke="#24336B" stroke-width="3" fill="none" stroke-linecap="round"/>',
 ms:'<g transform="translate(50 52)"><g stroke="#9E1028" stroke-width="3" stroke-linejoin="round" fill="#F2495C"><ellipse rx="15" ry="26" cy="-22"/><ellipse rx="15" ry="26" cy="-22" transform="rotate(72)"/><ellipse rx="15" ry="26" cy="-22" transform="rotate(144)"/><ellipse rx="15" ry="26" cy="-22" transform="rotate(216)"/><ellipse rx="15" ry="26" cy="-22" transform="rotate(288)"/></g><circle r="9" fill="#FFD95A" stroke="#9E1028" stroke-width="3"/><path d="M0 0 L16 -22" stroke="#9E1028" stroke-width="3"/><circle cx="16" cy="-22" r="4" fill="#FFD95A" stroke="#9E1028" stroke-width="2"/></g>',
 math:'<rect x="6" y="40" width="30" height="36" rx="7" fill="#65C7F7" stroke="#24336B" stroke-width="3"/><text x="21" y="67" font-size="28" font-weight="800" text-anchor="middle" fill="#fff">1</text><rect x="38" y="24" width="30" height="36" rx="7" fill="#FF9EAD" stroke="#24336B" stroke-width="3" transform="rotate(-5 53 42)"/><text x="53" y="51" font-size="28" font-weight="800" text-anchor="middle" fill="#fff" transform="rotate(-5 53 42)">2</text><rect x="64" y="44" width="30" height="36" rx="7" fill="#8DE3B1" stroke="#24336B" stroke-width="3" transform="rotate(6 79 62)"/><text x="79" y="71" font-size="28" font-weight="800" text-anchor="middle" fill="#fff" transform="rotate(6 79 62)">3</text><circle cx="78" cy="18" r="12" fill="#FFD95A" stroke="#24336B" stroke-width="3"/><path d="M72 18h12M78 12v12" stroke="#24336B" stroke-width="3.5" stroke-linecap="round"/>',
 brain:'<path d="M50 20c-8-9-26-5-26 11-9 3-10 16-2 21-3 11 9 19 17 14 3 7 17 7 21 0 8 5 20-3 17-14 8-5 7-18-2-21 0-16-18-20-26-11z" fill="#FFB6C8" stroke="#24336B" stroke-width="3" stroke-linejoin="round"/><path d="M50 22v50M36 38c6 0 8 6 14 6M64 38c-6 0-8 6-14 6M38 56c5-1 8 4 12 4M62 56c-5-1-8 4-12 4" stroke="#24336B" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="82" cy="18" r="10" fill="#FFD95A" stroke="#24336B" stroke-width="3"/><path d="M78 29h8M80 33h4" stroke="#24336B" stroke-width="2.5" stroke-linecap="round"/>',
 art:'<path d="M50 14C26 14 8 30 8 52c0 18 14 30 30 28 9-1 8-10 14-12 8-3 18 4 28-6 10-12 4-48-30-48z" fill="#FFF3D1" stroke="#24336B" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="36" r="7" fill="#FF9EAD" stroke="#24336B" stroke-width="2.5"/><circle cx="50" cy="28" r="7" fill="#FFD95A" stroke="#24336B" stroke-width="2.5"/><circle cx="70" cy="36" r="7" fill="#65C7F7" stroke="#24336B" stroke-width="2.5"/><circle cx="26" cy="58" r="7" fill="#8DE3B1" stroke="#24336B" stroke-width="2.5"/><path d="M74 86l16-34 6 3-12 36z" fill="#B9A5F5" stroke="#24336B" stroke-width="2.5" stroke-linejoin="round"/>',
 worlds:'<ellipse cx="50" cy="82" rx="42" ry="12" fill="#65C7F7" opacity=".7"/><path d="M12 74c4-22 24-30 38-30s34 8 38 30c-12 8-64 8-76 0z" fill="#8DE3B1" stroke="#24336B" stroke-width="3" stroke-linejoin="round"/><path d="M50 62V28" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M50 30c-14-2-22 6-24 14 10-6 16-6 24-4zM50 30c14-2 22 6 24 14-10-6-16-6-24-4zM50 30c-6-10-2-18 4-22-2 8 0 14-4 22z" fill="#4CC98A" stroke="#24336B" stroke-width="2.5" stroke-linejoin="round"/><rect x="62" y="62" width="22" height="14" rx="3" fill="#FFD95A" stroke="#24336B" stroke-width="2.5"/><path d="M62 68h22" stroke="#24336B" stroke-width="2.5"/><rect x="71" y="66" width="4" height="5" fill="#24336B"/>'};
const hwSvg=k=>`<svg viewBox="0 0 100 100" width="104" height="104" aria-hidden="true" focusable="false">${HW_ART[k]}</svg>`;
/* ---- home pieces ---- */
function hwCards(){let K=null;try{K=knowledge(S)}catch(e){}
  const bar=(m,n)=>`<div class="hwbar" aria-hidden="true"><i style="width:${n?Math.round(100*m/n):0}%"></i></div>`;
  const wd=l=>{const n=BASE.filter(t=>!t.only||t.only===l).reduce((a,t)=>a+t.words.length,0);return [mastered(l),n]};
  const [en,enN]=wd('en'),[ms,msN]=wd('ms');const mg=K?K.math.cnt.mast:0,mgN=Object.keys(MG).length;
  const C=[['pick','en','en','','English','英文 · English','Words, sounds and sentences','单词、发音和句子','c-sky',bar(en,enN)+`<small>学会 ${en} / ${enN} 个词</small>`],
    ['pick','ms','ms','','Bahasa Melayu','国文 · Bahasa Melayu','Learn Malay words and sentences','马来文单词和句子','c-coral',bar(ms,msN)+`<small>学会 ${ms} / ${msN} 个词</small>`],
    ['pick','math','math','','Mathematics','数学','Numbers, shapes and puzzles','数字、图形和难题','c-sun',bar(mg,mgN)+`<small>掌握 ${mg} / ${mgN} 个游戏</small>`],
    ['brainisland','','brain','','Brain Games','脑力岛 · Brain Island','Logic, memory and thinking','逻辑、记忆和思考','c-lav',`<small>动脑小游戏</small>`],
    ['art','','art','','Learning Activities','填色画画','Colour, remember and draw','填色、记忆和画画','c-mint',`<small>记忆 · 方向 · 对称</small>`],
    ['worlds','','worlds','','Educational Games','学习世界','Islands, bosses and treasure hunts','小岛、魔王和寻宝','c-pink',`<small>5 个世界 · 知识魔王</small>`]];
  return `<div class="hwcards">${C.map(([a,v,e,e2,t,zh,d,dz,c,foot])=>`<button class="hwcard ${c}" data-act="${a}"${v?` data-v="${v}"`:''} aria-label="${esc(t)}"><span class="hwart">${hwSvg(e)}</span><h3>${t}</h3><span class="hzh">${zh}</span><p>${d}<br><span>${dz}</span></p>${foot}<span class="hwgo">Start Learning ▶</span></button>`).join('')}</div>`}
function hwProgress(){const d=S.days[dk()]||{stars:0},g=S.goal||10,pct=Math.min(100,Math.round(100*d.stars/g)),B=hwBadges(),n=B.filter(b=>b.ok).length,st=streak(),acts=(S.sessions||[]).length;
  return `<section class="hwprog"><h2>⭐ My Progress <span class="hzh">我的学习进度</span></h2>
  <div class="hwstats"><div><b>${d.stars}<small>/${g}</small></b><span>今天的星星</span></div><div><b>🔥 ${st}</b><span>连续学习（天）</span></div><div><b>⭐ ${S.stars}</b><span>星星收藏</span></div><div><b>${acts}</b><span>完成的活动</span></div></div>
  <div class="hwbar big" role="progressbar" aria-valuemin="0" aria-valuemax="${g}" aria-valuenow="${Math.min(g,d.stars)}"><i style="width:${pct}%"></i></div>
  <p class="hzh" style="margin:4px 0 10px">${pct>=100?'今天的目标完成啦！🎉':'今天的目标：'+g+' 颗星，还差 '+(g-d.stars)+' 颗'}</p>
  <h3>🏅 Achievements <span class="hzh">${n} / ${B.length}</span></h3>
  <div class="hwbadges">${B.map(b=>`<div class="hwbadge ${b.ok?'on':'off'}" title="${esc(b.t)}"><span class="be">${b.ok?b.e:'🔒'}</span><b>${esc(b.t)}</b><small>${b.ok?'✅ '+esc(b.zh):b.have+' / '+b.need+' '+b.unit}</small></div>`).join('')}</div></section>`}
function hwHome(last){const n=hwNow(),g=hwGreet(n.hour),dy=HW_DAILY[n.wd],day=hwDay(n.hour);
  const d=S.days[dk()]||{stars:0},goal=S.goal||10;
  const tip=happyNow()<35?['Momo is hungry! 🎋','Momo 肚子饿了，学习赚竹子来喂它吧']:d.stars>=goal?['Goal done! You are amazing!','今天的目标完成啦！']:d.stars>0?['Keep going, '+(goal-d.stars)+' more ⭐!','继续加油，还差 '+(goal-d.stars)+' 颗星！']:['Let\'s learn together!','今天想学什么呢？点一张卡片吧！'];
  return `<div class="hw">
  <section class="hwbanner"><span class="hwcloud c1" aria-hidden="true">☁️</span><span class="hwcloud c2" aria-hidden="true">☁️</span><span class="hwrain" aria-hidden="true">🌈</span>
    <button class="hwmomo" data-act="pet" aria-label="去 Momo 的家">${pandaDressed(104)}</button>
    <div class="hwtalk"><h1>Hello, ${esc(S.name)}! 🌈</h1><div class="hwsay"><button class="hwbub" data-act="hwsay" aria-label="听 Momo 说话"><b>Welcome to Momo's Happy Learning World!</b><span class="hzh">欢迎来到 Momo 的快乐学习世界！</span><span class="hwdaily"><span id="hwDaily">${dy[0]}</span> · <span id="hwDailyZh">${dy[1]}</span></span><span class="hwtip">${tip[0]} <small>${tip[1]}</small></span></button></div></div>
    <div id="hwClock" class="hwclock ${day?'day':'night'}" role="timer" aria-label="Malaysia time"><span id="hwOrb" class="hworb" aria-hidden="true">${day?'☀️':'🌙'}</span><span class="hwstar s1" aria-hidden="true">✨</span><span class="hwstar s2" aria-hidden="true">⭐</span><span class="hwcloud c3" aria-hidden="true">☁️</span>
      <div class="hwgreet"><span id="hwGreet">${g[0]}</span> <small id="hwGreetZh">${g[1]}</small></div><div id="hwTime" class="hwtime">${n.time}</div><div id="hwDate" class="hwdate">${n.date}</div><div class="hwtz">Malaysia · 马来西亚时间</div></div>
  </section>
  <h2 class="hwh">Choose your adventure! <span class="hzh">今天学什么？👇</span></h2>
  ${hwCards()}
  ${hwProgress()}
  <h2 class="hwh">All subjects <span class="hzh">所有科目 · 点花瓣</span></h2>
  <div class="hwflower">${flower(last)}</div>
  </div>`}
