/* ---------- 🎨 填色画画 art corner: visual memory, sense of direction, symmetry, free drawing ----------
   view = {name:'art', m:'hub'|'color'|'mem'|'dir'|'mir'|'free', lvl, st:{…}} (state lives only in memory).
   Results go into S.lv as 'artmem:L' / 'artdir:L' / 'artmir:L' {c,w} (same map the games use; no new save fields).
   Pictures are original line art on a 200×200 viewBox: each region is one shape, c = its natural colour (index into ARTC). */
const ARTC=[['#F25C54','红','red','merah'],['#FF9F43','橙','orange','oren'],['#FFD93D','黄','yellow','kuning'],['#6BCB77','绿','green','hijau'],['#4D96FF','蓝','blue','biru'],
  ['#9B6BDB','紫','purple','ungu'],['#FF8FB1','粉红','pink','merah jambu'],['#A97142','棕','brown','coklat'],['#2A2F6B','黑','black','hitam'],['#FFFFFF','白','white','putih']];
const ART_INK='#2A2F6B';
const ARTPICS=[
  {id:'panda',zh:'熊猫 Momo',r:[['<circle cx="52" cy="50" r="22"/>','左耳朵',8],['<circle cx="148" cy="50" r="22"/>','右耳朵',8],['<ellipse cx="100" cy="172" rx="54" ry="32"/>','身体',9],
    ['<ellipse cx="100" cy="94" rx="60" ry="54"/>','头',9],['<ellipse cx="78" cy="92" rx="13" ry="17" transform="rotate(-20 78 92)"/>','左眼圈',8],['<ellipse cx="122" cy="92" rx="13" ry="17" transform="rotate(20 122 92)"/>','右眼圈',8],
    ['<ellipse cx="100" cy="114" rx="8" ry="6"/>','鼻子',8],['<circle cx="66" cy="116" r="9"/>','左脸颊',6],['<circle cx="134" cy="116" r="9"/>','右脸颊',6]],
    d:'<circle cx="80" cy="90" r="4" fill="#fff"/><circle cx="120" cy="90" r="4" fill="#fff"/><path d="M90 126 Q100 136 110 126" fill="none"/>'},
  {id:'house',zh:'小房子',r:[['<circle cx="168" cy="34" r="18"/>','太阳',2],['<rect x="126" y="48" width="16" height="30"/>','烟囱',7],['<polygon points="36,98 100,44 164,98"/>','屋顶',0],
    ['<rect x="50" y="98" width="100" height="78"/>','墙',1],['<rect x="88" y="130" width="26" height="46" rx="3"/>','门',7],['<rect x="60" y="112" width="20" height="20"/>','左窗',4],
    ['<rect x="122" y="112" width="20" height="20"/>','右窗',4],['<rect x="8" y="176" width="184" height="18" rx="8"/>','草地',3]],d:'<circle cx="108" cy="154" r="2.5" fill="#2A2F6B"/>'},
  {id:'fish',zh:'小鱼',r:[['<polygon points="144,100 184,68 184,132"/>','尾巴',0],['<path d="M78 70 Q96 36 120 70 Z"/>','上鳍',2],['<path d="M84 130 Q98 156 114 130 Z"/>','下鳍',2],
    ['<ellipse cx="92" cy="100" rx="58" ry="36"/>','身体',1],['<path d="M102 66 Q116 100 102 134 Q90 100 102 66 Z"/>','花纹',4],['<circle cx="62" cy="92" r="10"/>','眼睛',9],
    ['<circle cx="34" cy="44" r="9"/>','大泡泡',4],['<circle cx="52" cy="22" r="6"/>','小泡泡',4]],d:'<circle cx="60" cy="92" r="4" fill="#2A2F6B"/><path d="M40 108 Q48 114 56 110" fill="none"/>'},
  {id:'flower',zh:'大红花',r:[['<rect x="96" y="96" width="8" height="72" rx="3"/>','花茎',3],['<path d="M100 146 Q68 120 56 142 Q78 158 100 150 Z"/>','叶子',3],
    ...[0,1,2,3,4].map(i=>[`<ellipse cx="100" cy="46" rx="20" ry="32" transform="rotate(${i*72} 100 80)"/>`,'第 '+(i+1)+' 片花瓣',0]),
    ['<circle cx="100" cy="80" r="15"/>','花心',2],['<polygon points="68,166 132,166 122,198 78,198"/>','花盆',7]],d:''},
  {id:'rocket',zh:'火箭',r:[['<path d="M86 158 Q100 198 114 158 Z"/>','火焰',1],['<polygon points="76,126 52,166 78,160"/>','左翼',0],['<polygon points="124,126 148,166 122,160"/>','右翼',0],
    ['<path d="M76 160 L76 80 Q100 18 124 80 L124 160 Z"/>','机身',9],['<path d="M82 64 Q100 18 118 64 Z"/>','火箭头',0],['<circle cx="100" cy="98" r="15"/>','窗户',4],
    ['<polygon points="34,30 38,42 50,42 40,49 44,61 34,53 24,61 28,49 18,42 30,42"/>','左星星',2],['<polygon points="166,64 169,73 178,73 171,78 174,87 166,82 158,87 161,78 154,73 163,73"/>','右星星',2]],d:''},
  {id:'butterfly',zh:'蝴蝶',r:[['<ellipse cx="68" cy="70" rx="36" ry="30" transform="rotate(-25 68 70)"/>','左上翅膀',5],['<ellipse cx="132" cy="70" rx="36" ry="30" transform="rotate(25 132 70)"/>','右上翅膀',5],
    ['<ellipse cx="74" cy="126" rx="26" ry="22"/>','左下翅膀',6],['<ellipse cx="126" cy="126" rx="26" ry="22"/>','右下翅膀',6],['<circle cx="64" cy="68" r="9"/>','左斑点',2],
    ['<circle cx="136" cy="68" r="9"/>','右斑点',2],['<ellipse cx="100" cy="102" rx="9" ry="46"/>','身体',7]],d:'<path d="M96 58 Q86 34 76 28 M104 58 Q114 34 124 28" fill="none"/>'},
  {id:'kite',zh:'风筝',r:[['<polygon points="100,18 52,90 100,90"/>','左上块',0],['<polygon points="100,18 148,90 100,90"/>','右上块',2],['<polygon points="52,90 100,166 100,90"/>','左下块',4],
    ['<polygon points="148,90 100,166 100,90"/>','右下块',3],['<polygon points="108,176 122,170 118,186"/>','第一个蝴蝶结',6],['<polygon points="132,188 146,182 144,198"/>','第二个蝴蝶结',5]],
    d:'<path d="M100 166 Q110 176 120 178 Q132 184 142 190" fill="none"/><path d="M100 18 L100 166 M52 90 L148 90" fill="none"/>'},
  {id:'car',zh:'小汽车',r:[['<path d="M28 132 L28 106 Q30 96 44 96 L64 96 L82 68 L128 68 L148 96 L164 98 Q174 100 174 112 L174 132 Z"/>','车身',0],
    ['<polygon points="70,96 86,74 104,74 104,96"/>','前车窗',4],['<polygon points="110,74 124,74 140,96 110,96"/>','后车窗',4],['<circle cx="62" cy="134" r="17"/>','前轮',8],
    ['<circle cx="140" cy="134" r="17"/>','后轮',8],['<circle cx="62" cy="134" r="6"/>','前轮盖',9],['<circle cx="140" cy="134" r="6"/>','后轮盖',9],['<circle cx="166" cy="112" r="5"/>','车灯',2]],d:''}];
const ARTLVL={mem:[{n:4,look:9,nat:true},{n:4,look:9,cols:[0,2,3,4,6,7]},{n:6,look:12}],mir:[{R:4,H:3,k:3,two:false},{R:6,H:4,k:6,two:false},{R:6,H:4,k:7,two:true}]};
/* 跟着箭头画: start dot + moves (U/D/L/R, one dot each) on an 8×8 dot grid */
const ARTDIR=[
  [{n:'正方形',s:[2,2],m:'RRDDLLUU'},{n:'楼梯',s:[1,6],m:'URURURUR'},{n:'字母 L',s:[2,1],m:'DDDDRR'},{n:'小桥',s:[1,5],m:'UURRRDD'},{n:'杯子',s:[2,2],m:'DDDRRRUUU'},{n:'小旗子',s:[2,6],m:'UUUURRDLL'}],
  [{n:'长方形',s:[1,2],m:'RRRRRDDDLLLLLUUU'},{n:'字母 U',s:[1,1],m:'DDDDDRRRRUUUUU'},{n:'小蛇',s:[1,1],m:'RRRRRDDLLLLLDDRRRRR'},{n:'城堡',s:[1,6],m:'UUURRUURRDDRRDDDLLLLLL'},{n:'字母 T',s:[1,1],m:'RRRRRRLLLDDDDD'}],
  null];
const DIRW={U:['↑','上','up','atas'],D:['↓','下','down','bawah'],L:['←','左','left','kiri'],R:['→','右','right','kanan']},DXY={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};
const ARTMODES=[['color','🖍️','填色本','选一张图，涂上你喜欢的颜色','创意'],['mem','🧠','记忆填色','先看一看，再凭记忆涂回原来的颜色','右脑记忆'],['dir','🧭','跟着箭头画','照箭头的方向，一步一步画出图形','方向感'],
  ['mir','🪞','对称画','把镜子另一边画得一模一样','空间感'],['free','✏️','自由画板','想画什么就画什么','想象力']];

function artCName(i){const c=ARTC[i];if(!c)return '';return c[1]+'色'}
function artSayC(i){const c=ARTC[i];if(!c||S.sound===false)return;speak(S.lang==='ms'?c[3]:c[2],S.lang==='ms'?'ms':'en')}
function artRecord(g,lvl,ok,stars){const L=S.lv||(S.lv={}),k=g+':'+lvl,r=L[k]||(L[k]={c:0,w:0});ok?r.c++:r.w++;if(stars)addStars(stars);touch()}
function artBest(g){const L=S.lv||{};let c=0,n=0;for(const l of [1,2,3]){const r=L[g+':'+l];if(r){c+=r.c;n+=r.c+r.w}}return n?`做了 ${n} 次 · 全对 ${c} 次`:'还没玩过'}
const artHatch='<defs><pattern id="arthatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#FFFFFF"/><line x1="0" y1="0" x2="0" y2="8" stroke="#D9DCE6" stroke-width="3"/></pattern></defs>';
/* fills[i]: colour index, or -1 = not coloured yet (hatched); tap: which regions are tappable (null = none) */
function artSvg(p,fills,tap,cls){return `<svg viewBox="0 0 200 200" class="artsvg ${cls||''}" role="img" aria-label="${esc(p.zh)}">${artHatch}
  <g stroke="${ART_INK}" stroke-width="3" stroke-linejoin="round">${p.r.map((r,i)=>{const f=fills[i],can=tap&&tap.includes(i);
    return `<g class="ar${can?' can':''}" ${can?`data-act="artfill" data-v="${i}" role="button" tabindex="0" aria-label="${esc(r[1])}${f>=0?'，'+artCName(f):''}"`:''} fill="${f>=0?ARTC[f][0]:'url(#arthatch)'}">${r[0]}</g>`}).join('')}
  <g class="adecor" fill="none">${p.d}</g></g></svg>`}
function artPalette(cur,eraser){return `<div class="apal" role="group" aria-label="颜色">${ARTC.map((c,i)=>`<button class="acol${cur===i?' on':''}" data-act="artcol" data-v="${i}" style="background:${c[0]};color:${[4,5,7,8].includes(i)?'#fff':'#2A2F6B'}" aria-pressed="${cur===i}" aria-label="${c[1]}色">${c[1]}</button>`).join('')}${eraser?`<button class="acol er${cur===-1?' on':''}" data-act="artcol" data-v="-1" aria-pressed="${cur===-1}" aria-label="橡皮擦">🧽</button>`:''}</div>`}

/* ---- hub ---- */
function vArt(){const v=view;if(v.m&&v.m!=='hub')return vArtMode();
  return bar('home')+`<div class="panel row" style="background:var(--s-cn);color:#2A2F6B"><span style="font-size:56px">🎨</span><div style="flex:1;min-width:200px"><h1 style="font-size:30px">填色画画</h1><div style="font-weight:700">练记忆、方向感和空间感，也可以自由创作</div></div><button class="btn" data-act="home">⬅ 回首页</button></div>
  ${coach('选一个来玩吧！「记忆填色」「跟着箭头画」「对称画」可以选难度哦','happy')}
  <div class="artmodes">${ARTMODES.map(([m,e,zh,d,skill])=>`<div class="topic artmode"><div class="ic">${e}</div><h3>${zh}</h3><div class="t2">${d}</div><span class="pill askill">${skill}</span>
    ${['mem','dir','mir'].includes(m)?`<div class="zh" style="font-size:14px">${artBest('art'+m)}</div><div class="row alv">${[1,2,3].map(l=>`<button class="btn ${l===1?'mint':l===2?'sun':'pink'}" data-act="artgo" data-v="${m}:${l}">${LVN[l]}</button>`).join('')}</div>`
      :`<button class="btn sun" data-act="artgo" data-v="${m}:1">开始 ▶</button>`}</div>`).join('')}</div>`}
function artStart(m,lvl){if(overLimit()){showRest();return}sTap();const st={};
  if(m==='color')st.pic=null,st.cur=0,st.fills={};
  if(m==='mem')Object.assign(st,artMemNew(lvl));
  if(m==='dir')Object.assign(st,artDirNew(lvl));
  if(m==='mir')Object.assign(st,artMirNew(lvl));
  if(m==='free')st.cur=8,st.size=2,st.strokes=[];
  go({name:'art',m,lvl,st});if(m==='mem')artLookTimer()}
function artHead(e,zh){const v=view;return bar('home')+`<div class="artbar"><button class="btn round" data-act="arthub" aria-label="回填色画画">✕</button><b>${e} ${zh}</b>${v.lvl&&['mem','dir','mir'].includes(v.m)?`<span class="pill">${LVN[v.lvl]}</span>`:''}<span class="spacer"></span><span class="pill">⭐ ${S.stars}</span></div>`}
function vArtMode(){const v=view,st=v.st;
  if(v.m==='color'){
    if(!st.pic)return artHead('🖍️','填色本')+coach('选一张图来涂颜色吧！','happy')+`<div class="artpics">${ARTPICS.map(p=>`<button class="artpick" data-act="artpic" data-v="${p.id}" aria-label="${esc(p.zh)}">${artSvg(p,st.fills[p.id]||p.r.map(()=>-1),null)}<b>${esc(p.zh)}</b></button>`).join('')}</div>`;
    const p=ARTPICS.find(x=>x.id===st.pic),f=st.fills[p.id]||(st.fills[p.id]=p.r.map(()=>-1)),left=f.filter(x=>x<0).length;
    return artHead('🖍️','填色本')+coach(left?`先选颜色，再点一点图上的地方<small>还有 ${left} 个地方没涂</small>`:'涂好了！好漂亮 🎉 可以再换一张',left?'think':'party',`<button class="btn round" data-act="artback" aria-label="换一张图">🖼️</button>`)
      +`<div class="artwrap">${artSvg(p,f,p.r.map((r,i)=>i))}${artPalette(st.cur,true)}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-act="artclear">↺ 全部擦掉</button><button class="btn mint" data-act="artnat">💡 看看原来的颜色</button>${!left&&!st.got?.[p.id]?`<button class="btn sun big" data-act="artdone">✅ 涂好了</button>`:''}</div>`}
  if(v.m==='mem')return vArtMem();
  if(v.m==='dir')return vArtDir();
  if(v.m==='mir')return vArtMir();
  return artHead('✏️','自由画板')+coach('想画什么就画什么！选颜色和笔的粗细','happy')+`<div class="artwrap free"><canvas id="artc" class="artcanvas" aria-label="画板"></canvas>${artPalette(st.cur,true)}</div>
    <div class="row" style="justify-content:center;margin-top:12px">${[1,2,3].map(s=>`<button class="btn ${st.size===s?'sun':''}" data-act="artsize" data-v="${s}" aria-pressed="${st.size===s}" aria-label="笔 ${['细','中','粗'][s-1]}"><span class="dotsz" style="width:${s*7}px;height:${s*7}px"></span>${['细','中','粗'][s-1]}</button>`).join('')}<button class="btn" data-act="artundo">↶ 撤销</button><button class="btn pink" data-act="artclear">🗑️ 清空</button></div>`}

/* ---- 🧠 记忆填色: look at the coloured picture, then colour the blank parts from memory ---- */
function artMemNew(lvl){const L=ARTLVL.mem[lvl-1],prev=view&&view.st&&view.st.pic;let p;do{p=pick(ARTPICS)}while(p.id===prev&&ARTPICS.length>1);
  const idx=shuffle(p.r.map((r,i)=>i)).slice(0,Math.min(L.n,p.r.length)).sort((a,b)=>a-b);
  const target=p.r.map((r,i)=>{if(L.nat||!idx.includes(i))return r[2];const cs=L.cols||ARTC.map((c,k)=>k);return pick(cs)});
  return {pic:p.id,target,task:idx,fills:target.map((c,i)=>idx.includes(i)?-1:c),cur:0,phase:'look',until:Date.now()+L.look*1000,peek:0,res:null}}
let artTimer=0;
function artLookTimer(){clearTimeout(artTimer);const tick=()=>{if(view.name!=='art'||view.m!=='mem'||view.st.phase!=='look')return;const left=view.st.until-Date.now();
  if(left<=0){view.st.phase='paint';render();return}const el=document.getElementById('artcount');if(el)el.textContent=Math.ceil(left/1000);artTimer=setTimeout(tick,250)};artTimer=setTimeout(tick,250)}
function vArtMem(){const st=view.st,p=ARTPICS.find(x=>x.id===st.pic),L=ARTLVL.mem[view.lvl-1];
  if(st.phase==='look')return artHead('🧠','记忆填色')+coach(`仔细看，记住每个地方的颜色！<small>还有 <b id="artcount">${Math.max(1,Math.ceil((st.until-Date.now())/1000))}</b> 秒</small>`,'think',`<button class="btn sun" data-act="artready">我记住了 ▶</button>`)
    +`<div class="artwrap"><div class="artone">${artSvg(p,st.target,null,'big')}</div></div>`;
  if(st.phase==='peek')return artHead('🧠','记忆填色')+coach('再看一眼……','teach')+`<div class="artwrap"><div class="artone">${artSvg(p,st.target,null,'big')}</div></div>`;
  if(st.phase==='paint'){const left=st.task.filter(i=>st.fills[i]<0).length;
    return artHead('🧠','记忆填色')+coach(left?`把有斜线的 ${st.task.length} 个地方涂回原来的颜色<small>还有 ${left} 个没涂</small>`:'都涂好了，按「检查」看看记得对不对','think',st.peek?'':`<button class="btn round" data-act="artpeek" aria-label="提示：再看一眼">💡</button>`)
      +`<div class="artwrap">${artSvg(p,st.fills,st.task)}${artPalette(st.cur,true)}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn sun big" data-act="artcheck" ${left?'disabled':''}>✅ 检查</button></div>`}
  const wrong=st.task.filter(i=>st.fills[i]!==st.target[i]),right=st.task.length-wrong.length;
  return artHead('🧠','记忆填色')+coach(wrong.length?`你记住了 ${right} / ${st.task.length} 个颜色！${right?'很不错 💪':'下次多看一下 💪'}`:'全部记对了！记性超好 🧠🎉',wrong.length?'cheer':'party')
    +`<div class="artwrap two"><figure>${artSvg(p,st.fills,null)}<figcaption>你涂的</figcaption></figure><figure>${artSvg(p,st.target,null)}<figcaption>原来的</figcaption></figure></div>
    ${wrong.length?`<div class="fb try" role="status"><span class="fbi" aria-hidden="true">💡</span><div class="tm">${wrong.map(i=>`${esc(p.r[i][1])}是 <span class="cdot" style="background:${ARTC[st.target[i]][0]}"></span>${artCName(st.target[i])}`).join('，')}</div></div>`:''}
    <div class="fb ok" role="status"><span class="fbi" aria-hidden="true">${wrong.length?'⭐':'🌟'}</span><div class="ft">${st.res}</div><button class="btn sun big fbn" data-act="artnext">再来一张 ▶</button></div>`}

/* ---- 🧭 跟着箭头画: press the arrows the chips show (levels 1–2), or copy the shape you see (level 3) ---- */
function artDirNew(lvl){const prev=view&&view.st&&view.st.shape;const pool=lvl===3?[...ARTDIR[0],...ARTDIR[1]]:ARTDIR[lvl-1];let s;do{s=pick(pool)}while(prev&&s.n===prev&&pool.length>1);
  return {shape:s.n,s:s.s.slice(),m:s.m,pos:s.s.slice(),moves:'',wrong:0,miss:0,done:false,res:null}}
function artChips(m){const out=[];for(const ch of m){const l=out[out.length-1];if(l&&l.d===ch)l.n++;else out.push({d:ch,n:1})}return out}
function artEdges(s,m){const e=new Set();let [x,y]=s;for(const ch of m){const [dx,dy]=DXY[ch],a=x+','+y;x+=dx;y+=dy;const b=x+','+y;e.add(a<b?a+'-'+b:b+'-'+a)}return e}
function artGrid(s,m,pos,cls,ghost){const N=8,G=24,pad=16,P=(x,y)=>[pad+x*G,pad+y*G];let d='M'+P(...s).join(' ');let [x,y]=s;for(const ch of m){x+=DXY[ch][0];y+=DXY[ch][1];d+=' L'+P(x,y).join(' ')}
  const dots=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const [a,b]=P(i,j);dots.push(`<circle cx="${a}" cy="${b}" r="2.6" class="gdot"/>`)}
  const [sx,sy]=P(...s),[px,py]=pos?P(...pos):[0,0];
  return `<svg viewBox="0 0 ${pad*2+G*(N-1)} ${pad*2+G*(N-1)}" class="artgrid ${cls||''}" aria-hidden="true">${dots.join('')}${ghost?`<path d="${ghost}" class="gghost"/>`:''}${m?`<path d="${d}" class="gline"/>`:''}
    <circle cx="${sx}" cy="${sy}" r="7" class="gstart"/>${pos?`<circle cx="${px}" cy="${py}" r="8" class="gpos"/>`:''}</svg>`}
function vArtDir(){const st=view.st,lvl=view.lvl,copy=lvl===3,chips=lvl===1?[...st.m].map(d=>({d,n:1})):artChips(st.m);
  let k=st.moves.length,ci=0,acc=0;for(;ci<chips.length;ci++){if(acc+chips[ci].n>k)break;acc+=chips[ci].n}
  const next=st.m[st.moves.length],lg=S.lang==='ms'?3:2;
  const say=st.done?(copy?(st.res||''):`画好了！是一个「${esc(st.shape)}」🎉`):copy?'照左边的样子，从绿点开始画一样的图形':st.miss>=2&&next?`看看箭头：下一步是 ${DIRW[next][0]} ${DIRW[next][1]}（${DIRW[next][lg]}）`:'从绿点出发，照着箭头一步一步走';
  const pad=`<div class="dpad" role="group" aria-label="方向键">${['U','L','D','R'].map(d=>`<button class="btn dir d${d}${!copy&&!st.done&&st.miss>=2&&next===d?' glow':''}" data-act="artmv" data-v="${d}" ${st.done?'disabled':''} aria-label="${DIRW[d][1]}">${DIRW[d][0]}<small>${DIRW[d][1]} · ${DIRW[d][lg]}</small></button>`).join('')}</div>`;
  return artHead('🧭','跟着箭头画')+coach(say,st.done?(st.wrong?'happy':'party'):st.miss?'cheer':'think',copy&&!st.done?`<button class="btn round" data-act="artundo" aria-label="撤销一步">↶</button>`:'')
    +(copy?'':`<div class="dchips" aria-label="箭头">${chips.map((c,i)=>`<span class="dchip${i<ci?' done':i===ci&&!st.done?' now':''}">${DIRW[c.d][0]}${lvl===1?'':`<b>${c.n}</b>`}</span>`).join('')}</div>`)
    +`<div class="artwrap dirw">${copy?`<figure>${artGrid(st.s,st.m,null,'tgt')}<figcaption>照这个画</figcaption></figure>`:''}<figure>${artGrid(st.s,st.moves,st.pos,st.done?'won':'')}<figcaption>${copy?'你画的':esc(st.done?st.shape:'我的画')}</figcaption></figure></div>
    ${st.done?`<div class="fb ok" role="status"><span class="fbi" aria-hidden="true">${st.wrong?'⭐':'🌟'}</span><div class="ft">${st.res}</div><button class="btn sun big fbn" data-act="artnext">再画一个 ▶</button></div>`
      :pad+(copy?`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn sun big" data-act="artcheck">✅ 画好了</button></div>`:'')}`}
function artMove(d){const st=view.st;if(!st||st.done||!DXY[d])return;const [dx,dy]=DXY[d],x=st.pos[0]+dx,y=st.pos[1]+dy;const lg=S.lang==='ms'?3:2;
  if(S.sound!==false)speak(DIRW[d][lg],S.lang==='ms'?'ms':'en');
  if(x<0||y<0||x>7||y>7){sBad();return}
  if(view.lvl!==3){const want=st.m[st.moves.length];if(d!==want){st.wrong++;st.miss++;sBad();render();return}}
  st.moves+=d;st.pos=[x,y];st.miss=0;sTap();
  if(view.lvl!==3&&st.moves.length===st.m.length){st.done=true;const ok=!st.wrong,stars=ok?2:1;artRecord('artdir',view.lvl,ok,stars);
    st.res=(ok?'一次都没走错！':'走错了 '+st.wrong+' 次，下次会更好。')+` ⭐ +${stars}`;sGood();render();setTimeout(()=>burst(document.querySelector('.artgrid.won')),60);return}
  render()}
function artDirCheck(){const st=view.st;const want=artEdges(st.s,st.m),got=artEdges(st.s,st.moves);const ok=want.size===got.size&&[...want].every(e=>got.has(e));
  if(ok){st.done=true;const stars=st.wrong?1:2;artRecord('artdir',3,!st.wrong,stars);st.res=`一模一样！是「${esc(st.shape)}」 ⭐ +${stars}`;sGood();render();setTimeout(()=>burst(document.querySelector('.artgrid.won')),60)}
  else{st.wrong++;sBad();toast('还不太一样，对照左边再看看 👀');render()}}

/* ---- 🪞 对称画: colour the right half so it mirrors the left half ---- */
function artMirNew(lvl){const L=ARTLVL.mir[lvl-1],cells=[];for(let r=0;r<L.R;r++)for(let c=0;c<L.H;c++)cells.push([r,c]);
  const left={};shuffle(cells).slice(0,L.k).forEach(([r,c],i)=>{left[r+','+c]=L.two&&i%2?2:1});
  return {left,right:{},cur:1,checked:false,wrongs:0,peek:false,flash:false,done:false,res:null}}
const MIRC=['', '#4D96FF', '#F25C54'];
function vArtMir(){const st=view.st,L=ARTLVL.mir[view.lvl-1],W=L.H*2;
  const want=(r,c)=>st.left[r+','+(W-1-c)]||0;const bad=st.checked?new Set():null;
  if(st.checked)for(let r=0;r<L.R;r++)for(let c=L.H;c<W;c++){if((st.right[r+','+c]||0)!==want(r,c))bad.add(r+','+c)}
  const cell=(r,c)=>{const left=c<L.H,k=r+','+c,v=left?st.left[r+','+(c)]||0:st.right[k]||0,hint=st.flash&&!left&&want(r,c);
    return left?`<div class="mcell l" style="background:${v?MIRC[v]:'var(--surface)'}"></div>`
      :`<button class="mcell r${bad&&bad.has(k)?' bad':''}${hint?' hint':''}" data-act="artcell" data-v="${k}" style="background:${v?MIRC[v]:'var(--surface)'}${hint?';outline-color:'+MIRC[want(r,c)]:''}" ${st.done?'disabled':''} aria-label="第 ${r+1} 行第 ${c-L.H+1} 格${v?'，已涂':''}"></button>`};
  return artHead('🪞','对称画')+coach(st.done?st.res:st.checked&&bad.size?`有 ${bad.size} 格不一样，红框的地方再看看 👀`:`镜子在中间！把右边涂得和左边一模一样${L.two?'<small>有两种颜色，先选颜色再涂</small>':''}`,st.done?(st.wrongs?'happy':'party'):st.checked?'cheer':'think',st.done||st.peek?'':`<button class="btn round" data-act="artpeek" aria-label="提示：闪一下答案">💡</button>`)
    +(L.two&&!st.done?`<div class="row" style="justify-content:center;margin-bottom:10px">${[1,2].map(i=>`<button class="acol${st.cur===i?' on':''}" data-act="artmcol" data-v="${i}" style="background:${MIRC[i]};color:#fff" aria-pressed="${st.cur===i}" aria-label="${i===1?'蓝':'红'}色">${i===1?'蓝':'红'}</button>`).join('')}</div>`:'')
    +`<div class="artwrap"><div class="mirror" style="--cols:${W};--half:${L.H}">${Array.from({length:L.R},(_,r)=>Array.from({length:W},(_,c)=>cell(r,c)).join('')).join('')}</div></div>
    ${st.done?`<div class="fb ok" role="status"><span class="fbi" aria-hidden="true">${st.wrongs?'⭐':'🌟'}</span><div class="ft">左右对称，像照镜子一样！</div><button class="btn sun big fbn" data-act="artnext">再来一个 ▶</button></div>`
      :`<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-act="artclear">↺ 重来</button><button class="btn sun big" data-act="artcheck">✅ 检查</button></div>`}`}
function artMirCheck(){const st=view.st,L=ARTLVL.mir[view.lvl-1],W=L.H*2;let bad=0;
  for(let r=0;r<L.R;r++)for(let c=L.H;c<W;c++)if((st.right[r+','+c]||0)!==(st.left[r+','+(W-1-c)]||0))bad++;
  st.checked=true;if(!bad){st.done=true;const ok=!st.wrongs&&!st.peek,stars=ok?2:1;artRecord('artmir',view.lvl,ok,stars);st.res=(ok?'一次就对了！':'做到了！')+` ⭐ +${stars}`;sGood();render();setTimeout(()=>burst(document.querySelector('.mirror')),60)}
  else{st.wrongs++;sBad();render()}}

/* ---- free drawing: strokes kept in view.st so a re-render (e.g. after a cloud sync) redraws them ---- */
function artMount(){if(view.name!=='art'||view.m!=='free')return;const cv=document.getElementById('artc');if(!cv||cv.dataset.on)return;cv.dataset.on='1';
  const st=view.st,dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=Math.round(w*0.72);cv.style.height=h+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);ctx.lineCap='round';ctx.lineJoin='round';
  const draw=s=>{ctx.globalCompositeOperation=s.c<0?'destination-out':'source-over';ctx.strokeStyle=s.c<0?'#000':ARTC[s.c][0];ctx.lineWidth=[4,9,18][s.z-1]*(w/600+0.5);ctx.beginPath();
    s.p.forEach(([x,y],i)=>{i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h)});if(s.p.length===1)ctx.lineTo(s.p[0][0]*w+0.1,s.p[0][1]*h);ctx.stroke()};
  st.strokes.forEach(draw);let curS=null;
  const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);curS={c:st.cur,z:st.size,p:[pt(e)]};st.strokes.push(curS);draw(curS)});
  cv.addEventListener('pointermove',e=>{if(!curS)return;e.preventDefault();curS.p.push(pt(e));const n=curS.p.length,last={c:curS.c,z:curS.z,p:curS.p.slice(n-2)};draw(last)});
  const end=()=>{curS=null;if(st.strokes.length>300)st.strokes.splice(0,st.strokes.length-300)};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)}

/* ---- clicks (called from the delegated handler in actions.js) ---- */
function artAct(a,v){const st=view.st;
  switch(a){
    case 'art':sTap();go({name:'art',m:'hub'});break;
    case 'arthub':clearTimeout(artTimer);sTap();go({name:'art',m:'hub'});break;
    case 'artgo':{const [m,l]=String(v).split(':');if(ARTMODES.some(x=>x[0]===m))artStart(m,Math.min(3,Math.max(1,+l||1)));break}
    case 'artpic':if(ARTPICS.some(p=>p.id===v)){st.pic=v;sTap();render()}break;
    case 'artback':st.pic=null;render();break;
    case 'artcol':st.cur=+v;if(+v>=0)artSayC(+v);sTap();render();break;
    case 'artmcol':st.cur=+v===2?2:1;sTap();render();break;
    case 'artfill':{const i=+v;if(view.m==='color'){const f=st.fills[st.pic];f[i]=st.cur}else if(view.m==='mem'&&st.phase==='paint'&&st.task.includes(i))st.fills[i]=st.cur;else return;sTap();render();break}
    case 'artclear':if(view.m==='color'){const p=ARTPICS.find(x=>x.id===st.pic);st.fills[st.pic]=p.r.map(()=>-1)}else if(view.m==='mir'){st.right={};st.checked=false}else if(view.m==='free'){st.strokes=[]}render();break;
    case 'artnat':{const p=ARTPICS.find(x=>x.id===st.pic);st.fills[st.pic]=p.r.map(r=>r[2]);toast('这是 Momo 的涂法，你也可以换别的颜色 🎨');render();break}
    case 'artdone':st.got=st.got||{};if(!st.got[st.pic]){st.got[st.pic]=1;addStars(1);touch();toast('涂好一张画！⭐ +1')}sGood();render();setTimeout(()=>burst(document.querySelector('.artsvg')),60);break;
    case 'artready':if(st.phase==='look'){st.phase='paint';render()}break;
    case 'artpeek':if(view.m==='mem'&&st.phase==='paint'&&!st.peek){st.peek=1;st.phase='peek';render();setTimeout(()=>{if(view.st===st&&st.phase==='peek'){st.phase='paint';render()}},2000)}
      else if(view.m==='mir'&&!st.peek&&!st.done){st.peek=true;st.flash=true;render();setTimeout(()=>{if(view.st===st){st.flash=false;render()}},1500)}break;
    case 'artcheck':if(view.m==='mem'&&st.phase==='paint'&&st.task.every(i=>st.fills[i]>=0)){const right=st.task.filter(i=>st.fills[i]===st.target[i]).length,all=right===st.task.length;
        const stars=all?(st.peek?1:2):right*2>=st.task.length?1:0;artRecord('artmem',view.lvl,all&&!st.peek,stars);st.phase='done';st.res=`记对 ${right} / ${st.task.length}${stars?' · ⭐ +'+stars:''}`;all?sGood():sTap();render();if(all)setTimeout(()=>burst(document.querySelector('.artwrap.two')),60)}
      else if(view.m==='dir'&&view.lvl===3&&!st.done)artDirCheck();else if(view.m==='mir'&&!st.done)artMirCheck();break;
    case 'artnext':if(overLimit()){showRest();return}view.st=view.m==='mem'?artMemNew(view.lvl):view.m==='dir'?artDirNew(view.lvl):artMirNew(view.lvl);sTap();render();if(view.m==='mem')artLookTimer();window.scrollTo(0,0);break;
    case 'artmv':artMove(v);break;
    case 'artundo':if(view.m==='free'){st.strokes.pop();render()}else if(view.m==='dir'&&view.lvl===3&&st.moves&&!st.done){st.moves=st.moves.slice(0,-1);let [x,y]=st.s;for(const ch of st.moves){x+=DXY[ch][0];y+=DXY[ch][1]}st.pos=[x,y];render()}break;
    case 'artsize':st.size=Math.min(3,Math.max(1,+v||2));render();break;
    case 'artcell':{if(st.done)return;const cur=st.right[v]||0;st.right[v]=cur===st.cur?0:st.cur;st.checked=false;sTap();render();break}
    default:return false}
  return true}
