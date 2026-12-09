/* 🎣 Momo 钓鱼乐 (fishing/, a copy of github.com/SCLim999/fishing123 with a learning layer, see fishing/README.md).
   Free, but counts as learning time: openFishing() checks the daily limit, writes a question pack from this child's
   Year 1 words, maths and 华文 characters ('momo-fish-pack') and a pass ('momo-fish-pass' {kid,until}: the time left today, else 45 min)
   that the fishing page checks. The page writes every first answer and the minutes played into 'momo-fish-inbox'
   {list:[{id,kid,t, r:{k:'w',lang,t,w,ok} | r:{k:'m',g,l,ok} | secs}]}; applyFish() turns them into recordWord /
   recordMath results (which give the stars) and day seconds. Everything from storage is checked against the real
   topics and games first. */
const FISH_PACK='momo-fish-pack',FISH_PASS='momo-fish-pass',FISH_INBOX='momo-fish-inbox',FISH_MIN=45,FISH_MATH=['add','sub','count','kanzi'];
function fishWords(lang,n){const out=[],tops=TOPICS.filter(t=>!t.yr&&!t.bm&&!t.book&&!t.only&&!/^my-/.test(t.id));
  for(let tries=0;out.length<n&&tries<n*20;tries++){const t=pick(tops),ws=t.words.filter(w=>w[lang]&&w.e&&w.e[0]!=='@'&&w[lang].length<=16);if(ws.length<4)continue;
    const w=pick(ws);if(out.some(q=>q.t===t.id&&q.w===(w.k||w.en)))continue;
    const o=shuffle(ws.filter(x=>x!==w&&x[lang]!==w[lang]).map(x=>x[lang])).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);if(o.length<3)continue;
    out.push({k:'w',lang,t:t.id,w:w.k||w.en,e:w.e,p:w.zh,a:w[lang],o})}
  return out}
function fishMath(L){const out=[],near=(a,lo,hi)=>shuffle([a-2,a-1,a+1,a+2,a+3].filter(v=>v>=lo&&v<=hi&&v!==a)).slice(0,3).map(String),max=L===1?10:20;
  for(let i=0;i<4;i++){const a=rnd(1,L===1?9:12),b=rnd(1,Math.min(10,max-a)),s=a+b;out.push({k:'m',g:'add',l:L,p:`${a} + ${b} = ?`,say:`${a}加${b}等于几？`,a:String(s),o:near(s,0,max)})}
  for(let i=0;i<4;i++){const a=L===1?rnd(2,10):rnd(11,20),b=rnd(1,L===1?a-1:Math.min(10,a-1)),r=a-b;out.push({k:'m',g:'sub',l:L,p:`${a} − ${b} = ?`,say:`${a}减${b}等于几？`,a:String(r),o:near(r,0,max)})}
  for(let i=0;i<3;i++){const n=rnd(3,L===1?8:12),e=pick(OBJ0);out.push({k:'m',g:'count',l:L,e:e.repeat(n),p:'一共有几个？',say:'数一数，一共有几个？',a:String(n),o:near(n,1,20)})}
  return out}
/* 华文: picture + pinyin + word → pick the character (recorded as the 看图识字 game kanzi; 容易 = first 24 characters) */
function fishHz(n){const L=Math.min(2,recLevel('kanzi')),set=HZ.slice(0,L===1?24:HZ.length),out=[];
  for(const [c,py,e,word] of shuffle(set).slice(0,n)){const o=shuffle(set.filter(x=>x[0]!==c&&x[2]!==e)).slice(0,3).map(x=>x[0]);
    out.push({k:'m',g:'kanzi',l:L,e,p:py+' · 「'+word+'」的哪个字？',say:word+'，'+word+'的'+c,a:c,o})}
  return out}
function fishPack(){const L=Math.min(2,recLevel('add'));
  return{v:1,kid:ALL.cur,made:Date.now(),qs:shuffle([...fishWords('en',7),...fishWords('ms',5),...fishMath(L),...fishHz(5)])}}
function openFishing(){if(overLimit()){showRest();return}
  const left=S.limit>0?(S.limit+((S.days[dk()]||{}).extra||0))*60-todaySecs():FISH_MIN*60;
  try{localStorage.setItem(FISH_PACK,JSON.stringify(fishPack()));
    localStorage.setItem(FISH_PASS,JSON.stringify({kid:ALL.cur,until:Date.now()+Math.max(60,Math.min(FISH_MIN*60,left))*1000}))}catch(e){toast('打不开钓鱼游戏：浏览器存储满了');return}
  location.href='fishing/index.html'}
/* returns the stars the current child got */
function applyFish(){let box=null;try{box=JSON.parse(localStorage.getItem(FISH_INBOX)||'null')}catch(e){}
  const list=box&&Array.isArray(box.list)?box.list:[];if(!list.length)return 0;
  const keep=[],own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),S0=S,seen=new Set();let got=0;
  try{for(const x of list.slice(-500)){if(!x||typeof x!=='object'||typeof x.kid!=='string')continue;
    if(typeof x.id==='string'){if(seen.has(x.id))continue;seen.add(x.id)}
    if(!own(ALL.kids,x.kid)){if(Date.now()-(+x.t||0)<30*864e5)keep.push(x);continue}
    S=ALL.kids[x.kid];
    if(x.secs!=null){const s=Math.min(600,Math.max(0,Math.round(+x.secs||0)));if(s){const d=dayRec();d.secs=(d.secs||0)+s;touch()}continue}
    const r=x.r;if(!r||typeof r!=='object')continue;const ok=r.ok===true;
    if(r.k==='w'&&(r.lang==='en'||r.lang==='ms')){const t=TOPICS.find(t=>t.id===r.t&&!/^my-/.test(t.id)),w=t&&t.words.find(w=>(w.k||w.en)===r.w);if(w){recordWord(w,ok,r.lang);if(ok&&S===S0)got++}}
    else if(r.k==='m'&&FISH_MATH.includes(r.g)&&GAME(r.g)){const l=Math.min(3,Math.max(1,Math.round(+r.l||1)));recordMath(r.g,ok,l);if(ok&&S===S0)got++}}}
  finally{S=S0}
  try{localStorage.setItem(FISH_INBOX,JSON.stringify({list:keep.slice(-200)}))}catch(e){}return got}
