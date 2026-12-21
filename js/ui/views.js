/* ---------------- views ---------------- */
let view={name:S.name?'home':'setup'};
let G=null;
/* 全屏: Chrome/Edge/Android + iPad Safari (webkit prefix); iPhone Safari has no page fullscreen, so the button hides there */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsOK=()=>{const d=document.documentElement;return !!(d.requestFullscreen||d.webkitRequestFullscreen)};
let fsOff=false; // the child left fullscreen with the button: stop auto-entering this visit
function fsSet(on){const d=document.documentElement;try{const p=on?(d.requestFullscreen||d.webkitRequestFullscreen).call(d):(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(p&&p.catch)p.catch(()=>{})}catch(e){}}
['fullscreenchange','webkitfullscreenchange'].forEach(e=>document.addEventListener(e,()=>view.name==='game'&&render()));
function go(v){view=v;if(v.name==='game'&&!fsOff&&fsOK()&&!fsEl())fsSet(true);render();window.scrollTo(0,0)}

function bar(active){
  return `<div class="bar k2top">
    <button class="who" data-act="kids" aria-label="切换孩子"><div class="ava">${esc(S.avatar)}</div><div>${esc(S.name)}${Object.keys(ALL.kids).length>1?' <span class="zh" style="font-size:14px">⇄</span>':''}</div><span class="pill">⭐ ${S.stars}</span><span class="pill" style="background:var(--mint)">🎋 ${S.bamboo||0}</span></button>
    <div class="tabs">
      <button class="btn round ${active==='settings'?'on':''}" data-act="settings" aria-label="家长设置（需要家长密码）">⚙️</button>
    </div></div>`+k2Dock(active)}

function vSetup(){
  const sel=view.ava||(view.newKid?'🐰':S.avatar)||'🐼';
  return `<div class="setup panel">
    <div class="wiggle" style="display:inline-block">${panda(130)}</div>
    <h1 style="font-size:34px;margin-top:8px">你好！我是熊猫 Momo</h1>
    <p class="zh" style="margin:4px 0 0">Hello! Hai! 华小一年级，我们一起学英文和国文吧～</p>
    <input id="nm" maxlength="16" placeholder="你叫什么名字？" value="${esc(view.nm||(view.newKid?'':S.name)||'')}" autocomplete="off">
    <div style="font-weight:700">选一个你喜欢的头像</div>
    <div class="avas">${AVAS.map(a=>`<button data-act="ava" data-v="${a}" class="${a===sel?'on':''}" aria-label="头像 ${a}">${a}</button>`).join('')}</div>
    <div class="row" style="justify-content:center">${view.newKid?'<button class="btn big" data-act="kids">⬅ 返回</button>':''}<button class="btn sun big" data-act="start">开始学习 🚀</button></div>
  </div>`}
function vKids(){
  return bar('')+`<div class="panel"><h2>谁要学习？</h2><div class="kids">${Object.entries(ALL.kids).map(([id,k])=>`<button class="btn kid ${id===ALL.cur?'sun':''}" data-act="pickkid" data-v="${id}"><span class="ke">${esc(k.avatar)}</span><b>${esc(k.name||'?')}</b><span>⭐ ${k.stars}</span></button>`).join('')}
    <button class="btn kid" data-act="addkid"><span class="ke">➕</span><b>添加孩子</b><span class="zh">兄弟姐妹各有自己的记录</span></button></div></div>`}

const SUBJS=[{k:'en',e:'🔤',zh:'英文',d:'English',hue:'var(--s-en)'},{k:'ms',e:'🇲🇾',zh:'国文',d:'Bahasa Melayu',hue:'var(--s-ms)'},{k:'math',e:'🔢',zh:'数学',d:'一年级 至 三年级',hue:'var(--s-math)'},{k:'sci',e:'🔬',zh:'科学',d:'一年级 至 三年级',hue:'var(--s-sci)'},{k:'cn',e:'🀄',zh:'华文',d:'一年级 至 三年级',hue:'var(--s-cn)'},{k:'world',e:'🌍',zh:'环游世界',d:'国旗 · 首都 · 动物 · 地标',hue:'var(--s-world)',extra:true},{k:'comp',e:'💻',zh:'电脑',d:'一年级 · 二年级',hue:'var(--s-comp)',extra:true}];
const curSubj=()=>S.subj==='lang'?S.lang:S.subj;
function subjProg(k){if(k==='en'||k==='ms')return '学会 '+mastered(k)+' 个词';const st=S[k]||{};const c=Object.values(st).reduce((a,r)=>a+(r.c||0),0);return c?'答对 '+c+' 题':'还没玩过'}
function vHome(){
  const lim=S.limit?`<p class="zh k2lim">⏱️ 今天 ${Math.round(todaySecs()/60)} / ${S.limit+((S.days[dk()]||{}).extra||0)} 分钟</p>`:'';
  return bar('home')+lim+hwHome(curSubj())}
/* 英文/国文 topic page: tabs for 一年级 / 二年级 / 课本 / 图解词典 / 学校词表; the dictionary is split into themes */
const LTABS=[['y1','📗 一年级',t=>!t.yr&&!t.custom&&!t.book&&!t.bm],['y2','📘 二年级',t=>t.yr===2],['y3','📒 三年级',t=>t.yr===3],['bm','📕 课本',t=>t.bm],['book','📙 图解词典',t=>t.book],['my','📝 学校词表',t=>t.custom]];
const BOOKG=[['🙋 我和家人',['face','party','living1','living2','hobby1','hobby2','study1','study2','costume','tradgames','values','music']],['🏫 学校和运动',['school1','school2','sports','sportgear']],['🏙️ 地方和职业',['hotel','pharmacy','police','firestation','uniform','jobs1','jobs2','urban','places2','longhouse','station1','station2','klbuild','places3']],['🚗 交通工具',['land','seaair','kltransit','signs1','signs2']],['🌿 大自然',['season','plant1','plant2','habitat','fish','fish2','fruit1','fruit2','taste']],['🔬 科学和科技',['sciact','materials','ai','robot']],['🔤 语文',['opp1','opp2','months','idioms']],['📕 DK 图解词典（中英）',['dkbody','dkhand','dkfamily','dkpeople','dkfeel','dkcelebrate','dkclothes','dkaccess','dkhair','dkhealth','dkhouse','dkliving','dkkitchen','dkcook','dkbed','dkbath','dkbaby','dkclean','dktools','dkgarden','dkgtools']],['🍱 DK 图解词典 · 食物',['dqmeat','dqfish','dqveg1','dqveg2','dqveg3','dqfruit1','dqfruit2','dqnuts','dqgrain','dqspice','dqjar','dqdairy','dqbread','dqcake','dqsweet','dqdrink','dqtea','dqbreak','dqdinner','dqfast','dqcafe']],['🏙️ DK 图解词典 · 生活和学习',['dqemerg','dqpost','dqshop','dqshops','dqflower','dqgardenv','dqschool','dqsubj','dqshape','dqmaths','dqlab','dqoffice','dqcomp','dqmedia']],['🚗 DK 图解词典 · 交通和工作',['drfarm','dranimal','drbuild','drjobs1','drjobs2','drroad','drbus','drcar1','drcar2','drcartype','drbike','drtrain','drplane','drairport','drship','drport']],['⚽ DK 图解词典 · 运动和休闲',['drsoccer','drballv','drball','drtennis','drathl','drcombat','drswim','drsail','drhorse','drfishing','drsnow','drsport','drfit','drtheatre','drorch','drrock','drtour','droutdoor','drbeach','drcamp','drhome']],['🌍 DK 图解词典 · 大自然和动物',['dsspace','dsearth','dsland','dsweather','dsgem','dsmammal','dsbird','dssea','dsbug','dstree']],['🕒 DK 图解词典 · 城镇、手工和时间',['dsgames','dsart','dssew','dstown','dsbuild','dstime','dscal','dsorder','dsmeasure']]];
function ltabGet(){try{const v=JSON.parse(localStorage.getItem('momo-ltab')||'{}')[L()];if(LTABS.some(x=>x[0]===v))return v}catch(e){}return 'y1'}
function ltabSet(v){try{const o=JSON.parse(localStorage.getItem('momo-ltab')||'{}');o[L()]=v;localStorage.setItem('momo-ltab',JSON.stringify(o))}catch(e){}LTAB_MEM[L()]=v}
const LTAB_MEM={};
function vSubject(){const x=SUBJS.find(y=>y.k===curSubj())||SUBJS[0];
  return bar('home')+`
  ${(()=>{const w=K2SUB.find(y=>y.k===x.k);return `<section class="k2band subhead t-${x.k}"><span class="k2bart">${K2ART[x.k]?k2Scene(x.k,150):`<span class="se2">${x.e}</span>`}</span><div><h1>${w?w.zh:x.zh}</h1><p>${w?w.en:''}${x.d&&!(w&&w.en.startsWith(x.d))?(w?' · ':'')+x.d:''}</p></div><button class="btn big k2back" data-act="home">⬅ 换科目</button></section>`})()}
  ${S.subj!=='lang'?'':(()=>{const ri=reviewInfo(),nw=ri.weak.length,nd=ri.due.length;return nw+nd?`<div class="panel row"><span style="font-size:44px">🔁</span><div style="flex:1"><b style="font-size:22px">今日复习</b><div class="zh">${[nw?nw+' 个词还没完全学会':'',nd?nd+' 个学会的词该复习了，免得忘记':''].filter(Boolean).join('，')}。</div></div><button class="btn sun" data-act="play" data-v="review">开始复习 ▶</button></div>`:''})()}
  <p class="zh" style="text-align:center;margin:0 0 12px">点一个${S.subj==='lang'?'主题':'游戏'}开始吧！</p>
  ${S.subj==='world'?`<div class="panel row" style="justify-content:center;gap:16px"><span style="font-size:48px">🌏</span><div style="flex:1;min-width:200px"><b style="font-size:22px">3D 地球 · World Explorer</b><div class="zh">转地球、看 52 个国家、世界历史、搭建工坊、漫游世界……（这里玩的不算星星）</div></div><a class="btn sun big" href="world/index.html" style="text-decoration:none">打开 ▶</a></div>`:''}
  <div class="grid">${S.subj==="math"?mathCards():S.subj==="sci"?sciCards():S.subj==="cn"?cnCards():S.subj==="world"?worldCards():S.subj==="comp"?pcCards():(()=>{const tc=t=>{const m=mastered(L(),t.id),n=t.words.length,nm=/[一-鿿]/.test(t.zh)?t.zh.replace(/\s+[A-Za-z][^一-鿿]*$/,''):t.zh;
    return `<button class="topic" style="background:${t.hue}" data-act="topic" data-v="${t.id}">
      <div class="ic">${esc(t.icon)}</div><h3>${esc(nm)}</h3><div class="t2">${esc(t[L()]||t.en)}</div>${t.bm&&t.tag?`<span class="tag">${esc(t.tag.replace('Super Minds 1 · ','Super Minds '))}</span>`:''}
      <div class="foot"><div class="meter"><i style="width:${m*100/n}%"></i></div><div class="cnt">${m===n?'🏅 全部学会！':'学会 '+m+' / '+n}</div></div></button>`};const ts=TOPICS.filter(t=>!t.only||t.only===L());
    const tabs=LTABS.map(([k,h,f])=>[k,h,ts.filter(f)]).filter(([k,,xs])=>xs.length||k==='my'),cur=LTAB_MEM[L()]||ltabGet(),tab=tabs.find(x=>x[0]===cur)||tabs[0];
    const head=`<div class="ltabs" role="tablist">${tabs.map(([k,h,xs])=>`<button class="btn ${k===tab[0]?'sun':''}" role="tab" aria-selected="${k===tab[0]}" data-act="ltab" data-v="${k}">${h}<small>${xs.length}</small></button>`).join('')}</div>`;
    let body;if(tab[0]==='book'){const seen=new Set();body=BOOKG.map(([h,ids])=>[h,ids.map(id=>tab[2].find(t=>t.id===id)).filter(Boolean)]).map(([h,xs])=>{xs.forEach(t=>seen.add(t.id));return[h,xs]});const rest=tab[2].filter(t=>!seen.has(t.id));if(rest.length)body.push(['📚 其他',rest]);body=groups(body,tc)}
    else body=tab[2].map(tc).join('')+(tab[0]==='my'?`<button class="topic add" data-act="cl" data-v="${(S.custom||[]).length?'':'new'}"><div class="ic">📝</div><h3>学校词表</h3><div class="t2">家长输入本周要学的词</div><div class="cnt">➕ 新增 / 编辑</div></button>`:'');
    return `</div>${head}<div class="grid tidy">${body}`})()}</div>`}

function vTopic(){
  const t=T(view.topic);if(!t){view={name:'home'};return vHome()}
  return bar('home')+`
  <div class="panel row" style="background:${t.hue};color:#2A2F6B">
    <div style="font-size:72px;line-height:1">${esc(t.icon)}</div>
    <div><h1 style="font-size:36px">${esc(t.zh)}</h1><div style="font-weight:700">${esc(t.en)} · ${esc(t.ms)}</div>${t.tag?`<span class="tag">${esc(t.tag)}</span>`:''}</div>
    <div class="spacer"></div>${t.custom?`<button class="btn" data-act="cl" data-v="${t.custom}">✏️ 编辑词表</button>`:''}<button class="btn" data-act="subjpage">⬅ 返回</button>
  </div>
  <div class="modes">${Object.entries(MODES).filter(([k])=>k!=='review'&&k!=='boss'&&k!=='math'&&k!=='sci'&&(k!=='sent'||t.sent)).map(([k,m])=>`<button class="btn mode" data-act="play" data-v="${k}"><span class="e">${m.e}</span><b>${m.zh} · ${m.t[L()]}</b><span>${m.d}</span></button>`).join('')}</div>
  <div class="panel" style="margin-top:18px"><h2>这个主题的单词 <span class="zh" style="font-size:16px">点一下听发音</span></h2>
    <div class="chips">${t.words.map(w=>{const s=wstat(L(),w);return `<button class="chip" data-act="say" data-v="${esc(w[L()])}">${ico(w)} ${esc(w[L()])}${S.showZh||!w.e?' <span class="zh">'+esc(w.zh)+'</span>':''}${s.c>=MASTER?' 🏅':''}</button>`}).join('')}</div></div>`}
