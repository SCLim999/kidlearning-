/* ---------- 💻 电脑 · 动手玩: hands-on mouse, keyboard and programming activities ----------
   The ideas follow the "computer discovery" activities of GCompris (the free educational suite from KDE): click the
   moving fish, erase the cover, drag and drop, falling letters and a programming maze. Everything here is Momo's own
   (code, pictures, levels). They are PG games with play:true: the game page's level buttons call pcStart(g,L) instead of
   startMath; view = {name:'pclab', g, lvl, st}, state only in memory; pcMount() runs after render() for pointer events
   and animation. Results: recordMath(g, ok, L) once per round (mouse, drag, typing), per picture recordWord for the
   word asked after erasing, per puzzle recordMath for the maze (ok = solved on the first run). A perfect round gives +1 ⭐. */
Object.assign(PG,{
 mouse:{play:true,zh:'鼠标点点',e:'🖱️',hue:'#BDE8FF',d:'点一点游来游去的小鱼',l1:'大鱼慢慢游',l2:'小鱼游得快',l3:'双击：快快点两下',how:'用鼠标（或手指）对准小鱼，按一下左键就是「单击」。困难关要很快地连按两下，叫做「双击」，电脑上打开文件夹就是用双击。点到空的地方不算哦。'},
 erase:{play:true,zh:'擦一擦',e:'🧽',hue:'#FFE3EC',d:'把图擦出来，再选英文',l1:'移过去就擦掉',l2:'点一下擦一格',l3:'双击擦一格',how:'在格子上移动鼠标（或用手指划过去），格子就会被擦掉，下面藏着一张图。擦完后选出它的英文名字。'},
 drag:{play:true,zh:'拖一拖',e:'🧲',hue:'#E3F6C9',d:'把电脑部件拖到名字上',l1:'拖到华文名字',l2:'拖到英文名字',l3:'输入还是输出',how:'按住一个部件不要放，移到对的名字上再放开，这叫「拖放」。也可以先点部件，再点名字。'},
 typing:{play:true,zh:'打字雨',e:'🌧️',hue:'#E3D4FF',d:'字母掉下来，快按键盘',l1:'几个字母',l2:'全部字母',l3:'打英文单词',how:'字母从天上掉下来，在它掉到地上之前，按键盘上同一个字母。没有键盘的话，就点屏幕下面的键盘。发亮的键就是要按的键。'},
 maze:{play:true,zh:'编程迷宫',e:'🤖',hue:'#FFE9A8',d:'自己写程序，让小狗走',l1:'直走和转弯',l2:'绕过石头',l3:'用「重复」',how:'按箭头把步骤一个一个排好，这就是「程序」。按 ▶ 运行，小狗就会照着程序走。走错了按 ⌫ 改一改，再运行一次。困难关的程序最多只能有两步，要用「🔁 重复」。'}});
const PC_N={mouse:10,typing:12,erase:3,maze:3};
let PCL=null;   // animation / timers of the running activity
function pcStop(){if(PCL){cancelAnimationFrame(PCL.raf);clearInterval(PCL.iv);clearTimeout(PCL.to);PCL=null}}
function pcStart(g,L){pcStop();if(overLimit()){showRest();return}const st={done:false,miss:0,hit:0,i:0,t0:Date.now()};
  if(g==='erase')Object.assign(st,{pics:pcWords(3)});
  if(g==='drag')Object.assign(st,pcDragSet(L));
  if(g==='maze')Object.assign(st,{puz:Array.from({length:PC_N.maze},()=>pcMaze(L)),prog:[],rep:2,runs:0,firstOk:0,solved:0});
  if(g==='typing')Object.assign(st,{items:pcTypeSet(L),pos:0,typed:''});
  go({name:'pclab',g,lvl:L,st});speak(PG[g].d,'zh')}
function pcFinish(ok,perfect){const v=view,st=v.st;if(st.done)return;st.done=true;pcStop();
  if(v.g!=='maze')recordMath(v.g,ok,v.lvl);if(perfect)addStars(1);
  S.sessions.push({d:dk(),t:Date.now(),topic:'comp:'+v.g,mode:'comp',n:st.hit,c:st.hit,sec:Math.round((Date.now()-st.t0)/1000)});if(S.sessions.length>300)S.sessions.splice(0,S.sessions.length-300);
  touch();render();ok?sGood():sBad();if(perfect&&typeof hwConfetti==='function')hwConfetti(40);speak(ok?'做得好！':'没关系，再来一次！','zh')}
const pcW=()=>view.name==='pclab'?view:null;
/* ---- 鼠标点点 ---- */
const PC_FISH=['🐟','🐠','🐡','🦀','🐙','🐢','🦑','🐬'];
function pcMouseTick(){const v=pcW();if(!v||v.st.done)return pcStop();const box=document.getElementById('pcfield');if(!box)return;const W=box.clientWidth,H=box.clientHeight,now=performance.now(),dt=Math.min(0.05,(now-PCL.last)/1000);PCL.last=now;
  for(const f of PCL.fish){f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.x<0||f.x>W-f.s){f.vx*=-1;f.x=Math.max(0,Math.min(W-f.s,f.x))}if(f.y<0||f.y>H-f.s){f.vy*=-1;f.y=Math.max(0,Math.min(H-f.s,f.y))}
    f.el.style.transform=`translate(${f.x}px,${f.y}px) scaleX(${f.vx<0?-1:1})`}PCL.raf=requestAnimationFrame(pcMouseTick)}
function pcMouseSpawn(){const v=pcW(),box=document.getElementById('pcfield');if(!v||!box)return;const L=v.lvl,s=L===1?84:L===2?60:70,sp=L===1?40:L===2?120:60;
  const el=document.createElement('button');el.type='button';el.className='pcfish';el.style.fontSize=Math.round(s*0.8)+'px';el.style.width=el.style.height=s+'px';el.textContent=pick(PC_FISH);el.setAttribute('aria-label','小鱼');
  const a=Math.random()*Math.PI*2,f={el,s,x:Math.random()*Math.max(1,box.clientWidth-s),y:Math.random()*Math.max(1,box.clientHeight-s),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*0.6,taps:0};
  el.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();pcFishHit(f)});box.appendChild(el);PCL.fish.push(f)}
function pcFishHit(f){const v=pcW();if(!v||v.st.done)return;const st=v.st;
  if(v.lvl===3){const now=Date.now();if(!(f.last&&now-f.last<450)){f.last=now;f.el.classList.add('half');return}}
  st.hit++;sTap();f.el.classList.add('pop');PCL.fish.splice(PCL.fish.indexOf(f),1);setTimeout(()=>f.el.remove(),250);pcHud();
  if(st.hit>=PC_N.mouse){const acc=st.hit/(st.hit+st.miss);pcFinish(acc>=0.7,st.miss===0)}else if(PCL.fish.length<(v.lvl===2?2:1))pcMouseSpawn()}
/* ---- 擦一擦 ---- */
function pcWords(n){const tops=TOPICS.filter(t=>!t.yr&&!t.bm&&!t.book&&!t.only&&!/^my-/.test(t.id)),out=[];
  for(let k=0;out.length<n&&k<200;k++){const t=pick(tops),ws=t.words.filter(w=>w.e&&w.e[0]!=='@'&&w.en&&w.en.length<=12);if(ws.length<3)continue;const w=pick(ws);if(out.some(x=>x.w===w))continue;
    out.push({w,opts:shuffle([w.en,...shuffle(ws.filter(x=>x!==w&&x.en!==w.en)).slice(0,2).map(x=>x.en)]),cov:Array(24).fill(1),ans:null})}return out}
function pcErase(i){const v=pcW();if(!v||v.st.done)return;const p=v.st.pics[v.st.i];if(!p||!p.cov[i])return;p.cov[i]=0;const c=document.querySelector(`.pccov[data-i="${i}"]`);if(c)c.classList.add('off');
  if(p.cov.every(x=>!x)){sGood();speak(p.w.zh,'zh');setTimeout(()=>{if(pcW()===v)render()},350)}}
/* ---- 拖一拖 ---- */
function pcDragSet(L){if(L===3){const ins=shuffle(PCPART.filter(p=>p[5]==='in')).slice(0,3),outs=shuffle(PCPART.filter(p=>p[5]==='out')).slice(0,3);
    return{items:shuffle([...ins,...outs]).map(p=>({p,to:p[5],put:null})),slots:[['in','⬅️ 输入设备'],['out','➡️ 输出设备']],bins:true}}
  const ps=shuffle(PCPART).slice(0,4);return{items:shuffle(ps).map(p=>({p,to:p[1],put:null})),slots:shuffle(ps).map(p=>[p[1],L===1?p[1]:p[2]+'<small>'+p[3]+'</small>']),bins:false}}
function pcDrop(idx,slot){const v=pcW();if(!v||v.st.done)return;const st=v.st,it=st.items[idx];if(!it||it.put)return;
  if(it.to===slot){it.put=slot;st.hit++;sGood();speak(v.lvl===2?it.p[2]:it.p[1],v.lvl===2?'en':'zh')}else{st.miss++;sBad();toast(st.bins?it.p[1]+'：'+PCWHY[it.p[5]]:'再想一想 🤔')}
  st.sel=null;if(st.items.every(x=>x.put)){render();pcFinish(st.miss<=1,st.miss===0)}else render()}
/* ---- 打字雨 ---- */
const PC_ROWS=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
function pcTypeSet(L){if(L===3){const tops=TOPICS.filter(t=>!t.yr&&!t.bm&&!t.book&&!t.only&&!/^my-/.test(t.id)),ws=[];
    tops.forEach(t=>t.words.forEach(w=>{if(w.en&&/^[a-z]{3,5}$/.test(w.en)&&w.e&&w.e[0]!=='@'&&!ws.some(x=>x.en===w.en))ws.push(w)}));return shuffle(ws).slice(0,5).map(w=>({txt:w.en.toUpperCase(),w,e:w.e}))}
  const set=L===1?'ASDFJK':PC_ROWS.join('');return Array.from({length:PC_N.typing},()=>({txt:pick(set.split(''))}))}
function pcTypeTick(){const v=pcW();if(!v||v.st.done)return pcStop();const st=v.st,box=document.getElementById('pcfield');if(!box)return;const now=performance.now(),dt=Math.min(0.05,(now-PCL.last)/1000);PCL.last=now;
  const H=box.clientHeight,sp=v.lvl===1?42:v.lvl===2?60:26;
  for(const d of PCL.drops.slice()){d.y+=sp*dt;d.el.style.transform=`translate(${d.x}px,${d.y}px)`;if(d.y>H-50){PCL.drops.splice(PCL.drops.indexOf(d),1);d.el.classList.add('lost');setTimeout(()=>d.el.remove(),300);st.miss++;st.typed='';pcNextDrop();pcHud()}}
  PCL.raf=requestAnimationFrame(pcTypeTick)}
function pcNextDrop(){const v=pcW(),box=document.getElementById('pcfield');if(!v||!box||v.st.done)return;const st=v.st;
  if(st.pos>=st.items.length){if(!PCL.drops.length){const n=st.items.length;pcFinish(st.hit>=Math.ceil(n*0.75),st.hit===n&&st.miss===0)}return}
  const want=v.lvl===2?2:1;while(PCL.drops.length<want&&st.pos<st.items.length){const it=st.items[st.pos++],el=document.createElement('div');el.className='pcdrop';
    el.innerHTML=it.e?`<span class="pce">${it.e}</span><b>${esc(it.txt)}</b>`:`<b>${esc(it.txt)}</b>`;box.appendChild(el);
    const d={it,el,x:Math.random()*Math.max(1,box.clientWidth-(it.e?150:70)),y:-10};PCL.drops.push(d)}pcKeyGlow()}
function pcKeyGlow(){const d=PCL&&PCL.drops[0],want=d?d.it.txt[(pcW().st.typed||'').length]:'';document.querySelectorAll('.pckb button').forEach(b=>b.classList.toggle('glow',pcW().lvl!==2&&b.dataset.v===want))}
function pcType(k){const v=pcW();if(!v||v.g!=='typing'||v.st.done||!PCL)return;k=String(k).toUpperCase();if(!/^[A-Z]$/.test(k))return;const st=v.st;
  const kb=document.querySelector(`.pckb button[data-v="${k}"]`);if(kb){kb.classList.add('down');setTimeout(()=>kb.classList.remove('down'),120)}
  const d=PCL.drops.find(x=>x.it.txt[(x===PCL.drops[0]?st.typed:'').length]===k&&(v.lvl!==3||x===PCL.drops[0]));
  if(!d){sBad();st.err=(st.err||0)+1;return}
  if(v.lvl===3){st.typed+=k;d.el.querySelector('b').innerHTML=`<u>${esc(st.typed)}</u>${esc(d.it.txt.slice(st.typed.length))}`;if(st.typed.length<d.it.txt.length){sTap();pcKeyGlow();return}speak(d.it.w.en,'en')}
  st.typed='';st.hit++;sTap();PCL.drops.splice(PCL.drops.indexOf(d),1);d.el.classList.add('pop');setTimeout(()=>d.el.remove(),250);pcHud();pcNextDrop()}
document.addEventListener('keydown',e=>{if(view&&view.name==='pclab'&&view.g==='typing'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[a-zA-Z]$/.test(e.key)){e.preventDefault();pcType(e.key)}});
/* ---- 编程迷宫 ---- */
const MZW=6,MZH=5;
function mzWalk(s,mv,rocks){let [x,y]=s;const path=[];for(const m of mv){x+=PCD[m][0];y+=PCD[m][1];if(x<0||y<0||x>=MZW||y>=MZH||rocks.some(r=>r[0]===x&&r[1]===y)){path.push(null);return path}path.push([x,y])}return path}
function mzBfs(s,b,rocks){const key=p=>p[0]+','+p[1],seen=new Set([key(s)]),q=[[s,0]];while(q.length){const [p,d]=q.shift();if(p[0]===b[0]&&p[1]===b[1])return d;
  for(const m of 'RLUD'){const n=[p[0]+PCD[m][0],p[1]+PCD[m][1]];if(n[0]<0||n[1]<0||n[0]>=MZW||n[1]>=MZH||seen.has(key(n))||rocks.some(r=>r[0]===n[0]&&r[1]===n[1]))continue;seen.add(key(n));q.push([n,d+1])}}return -1}
function pcMaze(L){for(let t=0;t<300;t++){const s=[rnd(0,MZW-1),rnd(0,MZH-1)];let b,rocks=[];
  if(L===3){const k=rnd(2,3),h=pick(['R','L']),v=pick(['U','D']);b=[s[0]+PCD[h][0]*k,s[1]+PCD[v][1]*k];if(b[0]<0||b[1]<0||b[0]>=MZW||b[1]>=MZH)continue;
    for(let i=0;i<3;i++){const r=[rnd(0,MZW-1),rnd(0,MZH-1)];const stair=[];let p=s.slice();for(let j=0;j<k;j++){p=[p[0]+PCD[h][0],p[1]];stair.push(p);p=[p[0],p[1]+PCD[v][1]];stair.push(p)}
      if(!stair.some(q=>q[0]===r[0]&&q[1]===r[1])&&!(r[0]===s[0]&&r[1]===s[1]))rocks.push(r)}return{s,b,rocks}}
  b=[rnd(0,MZW-1),rnd(0,MZH-1)];const dist=Math.abs(b[0]-s[0])+Math.abs(b[1]-s[1]);if(dist<(L===1?2:3)||dist>(L===1?5:7))continue;
  if(L===1&&b[0]!==s[0]&&b[1]!==s[1]&&Math.random()<0.4)continue;
  if(L===2)for(let i=0;i<4;i++){const r=[rnd(0,MZW-1),rnd(0,MZH-1)];if(!(r[0]===s[0]&&r[1]===s[1])&&!(r[0]===b[0]&&r[1]===b[1]))rocks.push(r)}
  const d=mzBfs(s,b,rocks);if(d<0||d>8||(L===2&&d===dist&&Math.random()<0.7))continue;return{s,b,rocks}}return{s:[0,0],b:[2,0],rocks:[]}}
function mzMoves(st,L){return L===3?Array.from({length:st.rep},()=>st.prog).flat():st.prog}
function mzGrid(pz,dog,trail,bump){let h='<table class="pcgrid mz" aria-hidden="true">';for(let y=0;y<MZH;y++){h+='<tr>';for(let x=0;x<MZW;x++){const at=p=>p&&p[0]===x&&p[1]===y;
  h+=`<td>${at(dog)?(bump?'😵':'🐶'):at(pz.b)?'🦴':pz.rocks.some(at)?'🪨':trail.some(at)?'<span class="pcpaw">🐾</span>':''}</td>`}h+='</tr>'}return h+'</table>'}
function pcRun(){const v=pcW();if(!v||v.st.done||v.st.running)return;const st=v.st,pz=st.puz[st.i],mv=mzMoves(st,v.lvl);if(!mv.length){toast('先排好步骤，再按 ▶ 运行');return}
  st.running=true;st.runs++;const path=mzWalk(pz.s,mv,pz.rocks);let k=0;const trail=[];
  const step=()=>{const box=document.getElementById('mzbox');if(pcW()!==v){return}if(k>=path.length||path[k]===null){const bump=path[k]===null,last=k?path[k-1]:pz.s;
      if(box)box.innerHTML=mzGrid(pz,last,trail,bump);const ok=!bump&&last[0]===pz.b[0]&&last[1]===pz.b[1];st.running=false;
      if(ok){const first=st.runs===1;recordMath('maze',first,v.lvl);st.solved++;if(first)st.firstOk++;st.hit++;sGood();speak('小狗吃到骨头了！','zh');
        PCL.to=setTimeout(()=>{if(pcW()!==v)return;st.i++;st.prog=[];st.runs=0;if(st.i>=st.puz.length)pcFinish(true,st.firstOk===st.puz.length);else render()},1100)}
      else{st.miss++;sBad();speak(bump?'哎呀，撞到了！改一改程序吧。':'还没走到骨头，改一改程序吧。','zh');render()}return}
    trail.push(k?path[k-1]:pz.s);if(box)box.innerHTML=mzGrid(pz,path[k],trail,false);sTap();k++;PCL.to=setTimeout(step,380)};
  PCL=PCL||{};step()}
function pcAct(a,v){const w=pcW();if(!w)return false;const st=w.st;
  switch(a){
   case 'pclq':pcStop();go({name:'mtopic',game:w.g});return true;
   case 'pcagain':pcStart(w.g,w.lvl);return true;
   case 'pcerans':{const p=st.pics[st.i];if(!p||p.ans)return true;const ok=v===p.w.en;p.ans=v;recordWord(p.w,ok,'en');ok?(st.hit++,sGood()):(st.miss++,sBad());speak(p.w.en,'en');render();
     PCL={to:setTimeout(()=>{if(pcW()!==w)return;st.i++;if(st.i>=st.pics.length)pcFinish(st.hit>=2,st.miss===0);else render()},1400)};return true}
   case 'pcdsel':st.sel=+v;render();return true;
   case 'pcdslot':if(st.sel!=null)pcDrop(st.sel,v);return true;
   case 'pckey':pcType(v);return true;
   case 'pcmv':if(st.running)return true;if(st.prog.length<(w.lvl===3?2:10)){st.prog.push(v);sTap();render()}else toast(w.lvl===3?'最多两步，用「重复」吧 🔁':'程序太长啦');return true;
   case 'pcdel':if(!st.running){st.prog.pop();render()}return true;
   case 'pcrep':if(!st.running){st.rep=+v;render()}return true;
   case 'pcrun':pcRun();return true}
  return false}
function pcHud(){const v=pcW();if(!v)return;const el=document.getElementById('pchud');if(el)el.textContent=pcHudText(v)}
function pcHudText(v){const st=v.st;return v.g==='mouse'?`🐟 ${st.hit} / ${PC_N.mouse}　✖ ${st.miss}`:v.g==='typing'?`✔ ${st.hit} / ${st.items.length}　✖ ${st.miss}`:''}
function vPcLab(){const v=view,g=PG[v.g],st=v.st,L=v.lvl;
  const top=`<div class="pctop"><button class="btn" data-act="pclq" aria-label="离开">✕</button><b>${g.e} ${g.zh} · ${LVN[L]}</b><span id="pchud" class="pchud">${pcHudText(v)}</span></div>`;
  if(st.done){const sum=v.g==='mouse'?`点中 ${st.hit} 条，点空 ${st.miss} 次`:v.g==='typing'?`打对 ${st.hit} / ${st.items.length}`:v.g==='erase'?`答对 ${st.hit} / ${st.pics.length} 个英文`:v.g==='drag'?`放错 ${st.miss} 次`:`第一次就成功 ${st.firstOk} / ${st.puz.length} 题`;
    return top+`<div class="panel pcend">${pandaDressed(110,'party')}<h1>${st.miss===0?'太棒了！🎉':'完成了！👏'}</h1><p style="font-size:20px">${sum}</p><div class="row" style="justify-content:center"><button class="btn sun big" data-act="pcagain">🔁 再来</button><button class="btn big" data-act="pclq">⬅ 返回</button></div></div>`}
  if(v.g==='mouse')return top+`<p class="zh pcsay">${L===3?'🖱️ 对准小鱼，<b>快快点两下</b>（双击）！':'🖱️ 对准小鱼，点一下！'}</p><div id="pcfield" class="pcfield sea"></div>`;
  if(v.g==='erase'){const p=st.pics[st.i];const cleared=p.cov.every(x=>!x);
    return top+`<p class="zh pcsay">${cleared?'这是什么？选出英文：':L===1?'🧽 移过去（或用手指划）把格子擦掉':L===2?'🧽 点一下擦一格':'🧽 双击擦一格'}　(${st.i+1} / ${st.pics.length})</p>
     <div class="pcerase"><div class="pcpic">${p.w.e}</div><div class="pccovs">${p.cov.map((c,i)=>`<div class="pccov ${c?'':'off'}" data-i="${i}"></div>`).join('')}</div></div>
     ${cleared?`<div class="row" style="justify-content:center;margin-top:12px">${p.opts.map(o=>`<button class="btn big ${p.ans?(o===p.w.en?'ok':o===p.ans?'bad':''):''}" data-act="pcerans" data-v="${esc(o)}" ${p.ans?'disabled':''}>${esc(o)}</button>`).join('')}</div>${p.ans?`<p class="zh" style="text-align:center;font-size:20px">${p.w.e} ${esc(p.w.zh)} = <b>${esc(p.w.en)}</b> · ${esc(p.w.ms)}</p>`:''}`:''}`}
  if(v.g==='drag')return top+`<p class="zh pcsay">🧲 按住部件，拖到${L===3?'对的箱子':'它的名字'}上放开（也可以先点部件，再点名字）</p>
     <div class="pcitems">${st.items.map((it,i)=>it.put?'':`<button class="pcitem ${st.sel===i?'sel':''}" data-act="pcdsel" data-v="${i}" data-di="${i}"><span>${it.p[0]}</span><small>${L===3?it.p[1]:''}</small></button>`).join('')}</div>
     <div class="pcslots ${st.bins?'bins':''}">${st.slots.map(([k,lab])=>`<button class="pcslot" data-act="pcdslot" data-v="${esc(k)}" data-slot="${esc(k)}"><b>${lab}</b><span>${st.items.filter(x=>x.put===k).map(x=>x.p[0]).join(' ')}</span></button>`).join('')}</div>`;
  if(v.g==='typing')return top+`<p class="zh pcsay">${L===3?'⌨️ 看图，把英文单词一个字母一个字母打出来':'⌨️ 字母掉到地上之前，按同一个键！'}</p><div id="pcfield" class="pcfield rain"></div>
     <div class="pckb">${PC_ROWS.map(r=>`<div>${r.split('').map(c=>`<button data-act="pckey" data-v="${c}">${c}</button>`).join('')}</div>`).join('')}</div>`;
  const pz=st.puz[st.i],arrows=['U','L','D','R'].map(m=>`<button class="btn big" data-act="pcmv" data-v="${m}" aria-label="${{U:'上',D:'下',L:'左',R:'右'}[m]}">${PCAR[m]}</button>`).join('');
  return top+`<p class="zh pcsay">🤖 排好步骤，按 ▶ 运行，带 🐶 去吃 🦴${pz.rocks.length?'，不能撞到 🪨':''}　(${st.i+1} / ${st.puz.length})</p>
   <div id="mzbox">${mzGrid(pz,pz.s,[],false)}</div>
   <div class="mzprog">${L===3?`<span>🔁 重复</span>${[2,3].map(n=>`<button class="btn ${st.rep===n?'sun':''}" data-act="pcrep" data-v="${n}">${n} 次</button>`).join('')}<span>：</span>`:'<span>程序：</span>'}<span class="mzcode">${st.prog.map(m=>PCAR[m]).join('')||'<i>（空）</i>'}</span></div>
   <div class="row mzpad">${arrows}<button class="btn big" data-act="pcdel" aria-label="删掉最后一步">⌫</button><button class="btn sun big" data-act="pcrun">▶ 运行</button></div>`}
function pcMount(){const v=pcW();if(!v||v.st.done)return;
  if(v.g==='mouse'&&!PCL){PCL={fish:[],last:performance.now()};const box=document.getElementById('pcfield');
    box.addEventListener('pointerdown',e=>{if(e.target===box&&!v.st.done){v.st.miss++;sBad();pcHud()}});
    for(let i=0;i<(v.lvl===2?2:1);i++)pcMouseSpawn();PCL.raf=requestAnimationFrame(pcMouseTick)}
  if(v.g==='typing'&&!PCL){PCL={drops:[],last:performance.now()};pcNextDrop();PCL.raf=requestAnimationFrame(pcTypeTick)}
  if(v.g==='erase'){const covs=document.querySelector('.pccovs');if(!covs)return;const at=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.classList.contains('pccov')?+el.dataset.i:-1};
    if(v.lvl===1){covs.addEventListener('pointermove',e=>{const i=at(e);if(i>=0)pcErase(i)});covs.addEventListener('pointerdown',e=>{covs.releasePointerCapture&&covs.releasePointerCapture(e.pointerId);const i=at(e);if(i>=0)pcErase(i)})}
    else covs.addEventListener('pointerdown',e=>{const i=at(e);if(i<0)return;if(v.lvl===2)return pcErase(i);const now=Date.now(),c=e.target;if(c._t&&now-c._t<450)pcErase(i);else{c._t=now;c.classList.add('half')}})}
  if(v.g==='drag'){document.querySelectorAll('.pcitem').forEach(el=>el.addEventListener('pointerdown',e=>{const i=+el.dataset.di;let ghost=null,sx=e.clientX,sy=e.clientY;
    const move=ev=>{if(!ghost&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){ghost=el.cloneNode(true);ghost.className='pcitem ghost';document.body.appendChild(ghost);el.classList.add('lift')}
      if(ghost){ghost.style.left=ev.clientX-40+'px';ghost.style.top=ev.clientY-40+'px'}};
    const up=ev=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);if(!ghost)return;ghost.remove();el.classList.remove('lift');
      const t=document.elementFromPoint(ev.clientX,ev.clientY),slot=t&&t.closest('.pcslot');if(slot)pcDrop(i,slot.dataset.slot)};
    window.addEventListener('pointermove',move);window.addEventListener('pointerup',up)}))}}
