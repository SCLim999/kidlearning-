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
  setTimeout(()=>{hwCheer(m,perfect?'celebrate':'excited');if(perfect||(v.earned||0)>=3)hwConfetti(perfect?60:30)},350)}

function hwProgress(){const d=S.days[dk()]||{stars:0},g=S.goal||10,pct=Math.min(100,Math.round(100*d.stars/g)),B=hwBadges(),n=B.filter(b=>b.ok).length,st=streak(),acts=(S.sessions||[]).length;
  return `<section class="hwprog"><h2>⭐ My Progress <span class="hzh">我的学习进度</span></h2>
  <div class="hwstats"><div><b>${d.stars}<small>/${g}</small></b><span>今天的星星</span></div><div><b>🔥 ${st}</b><span>连续学习（天）</span></div><div><b>⭐ ${S.stars}</b><span>星星收藏</span></div><div><b>${acts}</b><span>完成的活动</span></div></div>
  <div class="hwbar big" role="progressbar" aria-valuemin="0" aria-valuemax="${g}" aria-valuenow="${Math.min(g,d.stars)}"><i style="width:${pct}%"></i></div>
  <p class="hzh" style="margin:4px 0 10px">${pct>=100?'今天的目标完成啦！🎉':'今天的目标：'+g+' 颗星，还差 '+(g-d.stars)+' 颗'}</p>
  <h3>🏅 Achievements <span class="hzh">${n} / ${B.length}</span></h3>
  <div class="hwbadges">${B.map(b=>`<div class="hwbadge ${b.ok?'on':'off'}" title="${esc(b.t)}"><span class="be">${b.ok?b.e:'🔒'}</span><b>${esc(b.t)}</b><small>${b.ok?'✅ '+esc(b.zh):b.have+' / '+b.need+' '+b.unit}</small></div>`).join('')}</div></section>`}
/* the home page itself (hwHome) is drawn by js/ui/kids2.js */
