/* ---------------- 💻 电脑 (computer, primary school): the PG games, kind 'comp', progress in S.comp ----------------
   一年级: pcpart 认识电脑 (picture → 华文, then the English word), pcuse 它做什么用, keys 认识键盘, safe 安全小卫士
   (healthy use and care, then online safety), code 编程小狗 (arrows that take the puppy to the bone; 困难 = loops).
   二年级: inout 输入和输出, steps 步骤排一排 (algorithms), pattern 找规律 (patterns). Built with qPick / qNext / lab
   from js/subjects/science.js; every question has a hint and a short explanation. */
// [emoji, 华文, English, BM, what it does, kind: in / out / store / main]
const PCPART=[['🖥️','屏幕','monitor','skrin','显示画面和文字','out'],['⌨️','键盘','keyboard','papan kekunci','打字，输入字母和数字','in'],
 ['🖱️','鼠标','mouse','tetikus','移动箭头，点一点、选东西','in'],['🔈','喇叭','speaker','pembesar suara','放出声音和音乐给大家听','out'],
 ['🖨️','打印机','printer','pencetak','把文件和图画印在纸上','out'],['🎧','耳机','headphones','fon kepala','自己一个人安静地听声音','out'],
 ['🎤','麦克风','microphone','mikrofon','把我们说话的声音录进电脑','in'],['📷','摄像头','webcam','kamera web','拍照，和别人视频通话','in'],
 ['🗄️','主机','system unit','unit sistem','电脑的「大脑」，帮我们计算、处理资料','main'],['💾','储存盘','storage drive','pemacu storan','把文件存起来，下次再打开','store']];
const PCDEV=[['💻','笔记本电脑','laptop','komputer riba'],['📱','智能手机','smartphone','telefon pintar'],['⌚','智能手表','smartwatch','jam tangan pintar'],['🖥️','台式电脑','desktop computer','komputer meja']];
const PCIO={in:'输入设备',out:'输出设备',store:'储存设备',main:'处理（电脑的大脑）'};
const PCIOE={in:'⬅️',out:'➡️',store:'📦',main:'🧠'};
const PCWHY={in:'输入设备把东西「送进」电脑',out:'输出设备把电脑的结果「送出来」给我们看、听或拿',store:'储存设备把文件存起来',main:'主机里面的处理器就是电脑的大脑'};
// I want to … → which part? (no = parts that would also be right, never offered)
const PCUSE=[['打字',1],['移动箭头，点一下',2],['看画面和文字',0],['放音乐给全家听',3,[5]],['一个人安静地听故事',5,[3]],['把图画印在纸上',4],['录下我说话的声音',6],['和外婆视频通话',7],['把功课存起来，下次再打开',9]];
// [key, 华文 name, what it does]
const PCKEY=[['Enter ⏎','回车键','换到下一行，或者表示「确定」'],['Backspace ⌫','退格键','擦掉光标前面的一个字'],['Space','空格键','在两个字中间空一格'],
 ['Shift ⇧','上档键','按着它，可以打出大写字母'],['Caps Lock','大写锁定键','按一下，之后打的字母都是大写'],['Esc','退出键','取消，或离开全屏'],
 ['Tab ⇥','跳格键','跳到下一格'],['← ↑ → ↓','方向键','让光标上下左右移动']];
const PCKEYX=[{q:'键盘最上面一排的字母，从左边开始是哪六个？',big:'⌨️',a:['🔤','Q W E R T Y'],n:[['🔤','A B C D E F'],['🔤','Z X C V B N'],['🔤','A S D F G H']],h:'最左上角的字母是 Q',w:'所以这种键盘叫「QWERTY 键盘」，名字就是第一排的六个字母'}];
// 安全小卫士: level 1 = healthy use and care, level 2 = online safety
const PCSAFE1=[
 {q:'用电脑时，眼睛离屏幕多远比较好？',big:'🖥️👀',a:['📏','大约一把长尺那么远'],n:[['👃','鼻子贴着屏幕'],['🔍','越近越好'],['🙈','闭着眼睛看']],h:'太近的话，眼睛会很累',w:'眼睛离屏幕大约 50 厘米（一把长尺），眼睛才不会累'},
 {q:'用了电脑 30 分钟，应该怎么做？',big:'⏰',a:['🌳','休息一下，看看远方'],n:[['🎮','继续玩到很晚'],['😵','揉揉眼睛不休息'],['🍟','边玩边吃零食']],h:'眼睛也需要休息',w:'每用 20 到 30 分钟就休息一下，看看远方的绿树，眼睛会舒服'},
 {q:'可以把饮料放在键盘旁边吗？',big:'🥤⌨️',a:['🚫','不可以，打翻了会弄坏电脑'],n:[['✅','可以，随便放'],['🧃','放在键盘上面'],['💦','倒一点在键盘上']],h:'电脑最怕水',w:'水会让电脑坏掉，饮料要放得远远的'},
 {q:'手湿湿的，可以摸插头吗？',big:'💧🔌',a:['🧻','不可以，先把手擦干'],n:[['👌','可以，快快摸'],['🔌','拔来拔去玩'],['💦','再弄湿一点']],h:'水和电在一起很危险',w:'湿手摸电会触电，一定要先擦干手'},
 {q:'用完电脑，要怎么关？',big:'💻',a:['⏻','先保存，再按「关机」'],n:[['🔌','直接拔掉插头'],['🔨','用力拍屏幕'],['🙈','开着不管它']],h:'功课要先存好',w:'先保存功课，再用「关机」，电脑和功课都不会坏'},
 {q:'用电脑的时候，怎么坐比较好？',big:'🪑',a:['🧍','背挺直，脚放平'],n:[['🛌','躺在床上用'],['🙃','头歪一边'],['🦵','跪在椅子上']],h:'想想上课时怎么坐',w:'坐得直直的，脖子和背才不会酸痛'},
 {q:'屏幕脏了，要怎么擦？',big:'🖥️✨',a:['🧽','关机后用干的软布轻轻擦'],n:[['💦','用很多水冲'],['✏️','用铅笔刮'],['🔨','用力拍']],h:'要轻轻的，也不能用水',w:'先关机，再用干的软布轻轻擦，屏幕才不会刮花或坏掉'},
 {q:'用键盘和鼠标前，手要怎样？',big:'🙌',a:['🧼','洗干净，擦干'],n:[['🍫','手上沾着巧克力'],['🍜','边吃面边打字'],['💦','手湿湿的']],h:'大家都会用这台电脑',w:'手干干净净，键盘和鼠标才不会脏，也不会坏'}];
const PCSAFE2=[
 {q:'网上有陌生人问你住在哪里，怎么办？',big:'💬❓',a:['🙅','不告诉他，告诉爸爸妈妈'],n:[['🏠','告诉他地址'],['📸','寄照片给他'],['🤝','约他出来见面']],h:'不认识的人，不能给他自己的资料',w:'名字、地址、学校、电话都是个人资料，不能告诉网上的陌生人'},
 {q:'同学问你的密码，怎么办？',big:'🔑',a:['🤐','不告诉，密码只有自己和家长知道'],n:[['📢','大声告诉他'],['📝','写在黑板上'],['👫','告诉全班同学']],h:'密码就像家门的钥匙',w:'密码是秘密，只有自己和爸爸妈妈知道'},
 {q:'屏幕跳出「你中奖了！快点这里」，怎么办？',big:'🎁🖱️',a:['🛑','不要点，去问大人'],n:[['👆','马上点进去'],['💳','输入爸爸的卡号'],['📥','下载来看看']],h:'天下没有白白送的礼物',w:'这种多数是骗人的，乱点可能让病毒跑进电脑'},
 {q:'在网上看到让你害怕的东西，怎么办？',big:'😨',a:['🙋','关掉它，马上告诉大人'],n:[['🤫','偷偷继续看'],['📤','传给朋友看'],['🙈','谁都不告诉']],h:'大人可以帮你',w:'看到不舒服的东西，关掉它并告诉爸爸妈妈或老师'},
 {q:'有人在网上说难听的话欺负你，怎么办？',big:'😢💬',a:['🧑‍🏫','不骂回去，告诉老师或家长'],n:[['😡','骂回去'],['📤','也去欺负别人'],['🤐','自己难过，不说出来']],h:'不用自己一个人面对',w:'网上被欺负，要告诉信任的大人，他们会帮你'},
 {q:'在网上和别人聊天，要怎样？',big:'💬😊',a:['😊','有礼貌，说好听的话'],n:[['😠','说难听的话'],['🤥','说谎骗人'],['🙊','取笑别人']],h:'网上网下都一样',w:'在网上也要有礼貌，别人才会开心'},
 {q:'想下载一个新游戏，先要怎样？',big:'📲',a:['👨‍👩‍👧','先问爸爸妈妈'],n:[['📥','自己随便下载'],['💳','用爸爸的卡买'],['🔓','把密码告诉网站']],h:'有些游戏不安全',w:'下载东西前先问大人，才不会下载到病毒或花了钱'},
 {q:'可以把自己的照片寄给网上不认识的人吗？',big:'📸',a:['🚫','不可以'],n:[['✅','可以，寄很多张'],['👕','穿校服的照片可以'],['🏠','寄家门口的照片']],h:'照片也是个人资料',w:'照片会让陌生人知道你是谁、在哪里，不能寄给陌生人'}];
// 步骤排一排 (algorithms): each list is in order
const PCSTEP=[['开电脑做功课',[['🔌','开电源'],['🔑','输入密码'],['🖱️','打开程序'],['✏️','做功课'],['💾','保存'],['⏻','关机']]],
 ['刷牙',[['🪥','拿牙刷'],['🧴','挤牙膏'],['😁','刷牙齿'],['💧','漱口'],['🧼','洗牙刷']]],
 ['种豆子',[['🕳️','挖个小洞'],['🫘','放进种子'],['🟫','盖上泥土'],['💧','浇水'],['🌱','发芽了']]],
 ['寄电邮',[['💻','打开电邮'],['👤','写收件人'],['⌨️','打内容'],['📎','附上图画'],['📨','按「发送」']]],
 ['打印照片',[['📷','拍照'],['💻','传到电脑'],['🖨️','按「打印」'],['📄','拿出照片'],['🖼️','贴在墙上']]]];
const PCPAT=[['🔴','🔵','🟡','🟢','🟣','🟠'],['🍎','🍌','🍇','🍓','🍊','🍉'],['🐶','🐱','🐰','🐸','🐼','🐵'],['⭐','🌙','☀️','☁️','⚡','❄️'],['🚗','🚌','🚲','✈️','🚀','⛵']];
const pcName=p=>`${p[1]}（${p[2]} / ${p[3]}）`;
function pcPick(it,ans,pool,key,lbl){const o=[ans];for(const x of shuffle(pool)){if(o.length>=4)break;if(!o.some(y=>key(y)===key(x)))o.push(x)}return shuffle(o).map(x=>({v:key(x),l:lbl(x)}))}
/* ---- 编程小狗: grid puzzles ---- */
const PCAR={R:'➡️',L:'⬅️',U:'⬆️',D:'⬇️'},PCD={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1]},PCOPP={R:'L',L:'R',U:'D',D:'U'},PCW=5,PCH=4;
function pcWalk(s,mv,rocks){let [x,y]=s;const path=[];for(const m of mv){x+=PCD[m][0];y+=PCD[m][1];if(x<0||y<0||x>=PCW||y>=PCH||rocks.some(r=>r[0]===x&&r[1]===y))return null;path.push([x,y])}return path}
function pcGrid(s,b,rocks,path){let h='<table class="pcgrid" aria-hidden="true">';
  for(let y=0;y<PCH;y++){h+='<tr>';for(let x=0;x<PCW;x++){const at=p=>p[0]===x&&p[1]===y;
    h+=`<td>${at(s)?'🐶':at(b)?'🦴':rocks.some(at)?'🪨':path&&path.some(at)?'<span class="pcpaw">🐾</span>':''}</td>`}h+='</tr>'}return h+'</table>'}
function pcCode(L){for(let tries=0;tries<200;tries++){let mv,lab,wr=[],rocks=[];const h=pick(['R','L']),v=pick(['U','D']);
  if(L===1){const d=pick(['R','L','U','D']),n=rnd(1,d==='R'||d==='L'?4:3);mv=Array(n).fill(d);lab=null;
    wr=[Array(n+1).fill(d),Array(Math.max(1,n-1)).fill(d),Array(n).fill(PCOPP[d]),Array(n).fill(d==='R'||d==='L'?v:h)]}
  else if(L===2){const a=rnd(1,3),b=rnd(1,2);mv=[...Array(a).fill(h),...Array(b).fill(v)];
    wr=[[...Array(b).fill(v),...Array(a).fill(h)],[...Array(a).fill(h),...Array(b).fill(PCOPP[v])],[...Array(a+1).fill(h),...Array(b).fill(v)],[...Array(a).fill(h),...Array(b+1).fill(v)]]}
  else{const k=rnd(2,3);mv=[];for(let i=0;i<k;i++)mv.push(h,v);lab=k;
    wr=[[k,[v,h]],[k-1,[h,v]],[k+1,[h,v]],[k,[h,PCOPP[v]]]].map(([n,p])=>({k:n,p,mv:Array.from({length:n},()=>p).flat()}))}
  const dx=mv.reduce((a,m)=>a+PCD[m][0],0),dy=mv.reduce((a,m)=>a+PCD[m][1],0);
  const sx=rnd(Math.max(0,-dx),PCW-1-Math.max(0,dx)),sy=rnd(Math.max(0,-dy),PCH-1-Math.max(0,dy));if(sx<0||sy<0||sx>=PCW||sy>=PCH)continue;
  const s=[sx,sy],b=[sx+dx,sy+dy];
  if(L>=2)rocks=[[sx,sy+PCD[v][1]]];   // blocks going up/down first
  if(L===1&&Math.random()<0.5){const r=[rnd(0,PCW-1),rnd(0,PCH-1)];rocks=[r]}
  const path=pcWalk(s,mv,rocks);if(!path)continue;
  const same=(p,q)=>p&&q&&p[0]===q[0]&&p[1]===q[1];if(rocks.some(r=>same(r,s)||same(r,b)))continue;
  const label=L===3?(n,p)=>`🔁 ${n} 次：${p.map(m=>PCAR[m]).join('')}`:null,show=m=>m.map(x=>PCAR[x]).join('');
  const ans=L===3?label(lab,[h,v]):show(mv);
  const wrongs=[];for(const w of wr){const m=L===3?w.mv:w,t=L===3?label(w.k,w.p):show(m);if(!m.length||t===ans||wrongs.includes(t))continue;const p=pcWalk(s,m,rocks);if(p&&same(p[p.length-1],b))continue;wrongs.push(t)}
  if(wrongs.length<3)continue;
  const steps=L===3?`先${PCAR[h]}再${PCAR[v]}，这样重复 ${lab} 次`:(()=>{const g=[];mv.forEach(m=>{const l=g[g.length-1];l&&l[0]===m?l[1]++:g.push([m,1])});return g.map(([m,n])=>`${PCAR[m]} 走 ${n} 格`).join('，再')})();
  return{title:'小狗要怎么走，才能吃到骨头？',say:L===3?'小狗要怎么走，才能吃到骨头？用重复来帮忙。':'小狗要怎么走，才能吃到骨头？',
   html:hh=>pcGrid(s,b,rocks,hh?path:null)+(hh?`<div class="hintbox">💡 跟着 🐾 走${rocks.length?'，不能碰到 🪨':''}</div>`:''),big:true,ans,
   opts:shuffle([ans,...wrongs.slice(0,3)]).map(t=>({v:t,l:`<span style="font-size:26px;letter-spacing:1px">${t}</span>`})),
   explain:`从 🐶 出发：${steps}，就到 🦴 了！${L===3?'用「重复」，程序就不用写很长。':''}${rocks.length&&L>=2?'先往上下走会碰到 🪨。':''}`,sayAns:'对了，小狗吃到骨头了'}}
  return pcCode(1)}
/* ---- 找规律 ---- */
function pcPattern(L){const pool=shuffle(pick(PCPAT)),A=pool[0],B=pool[1],C=pool[2],D=pool[3];
  const unit=L===1?[A,B]:L===2?pick([[A,B,C],[A,A,B],[A,B,B]]):pick([[A,A,B,B],[A,B,C,D],[A,B,B,C]]);
  const len=Math.max(6,unit.length*2+1)+(L===3?1:0),seq=Array.from({length:len+1},(_,i)=>unit[i%unit.length]);
  const hole=L===3&&Math.random()<0.5?rnd(unit.length,len-1):len,ans=seq[hole];
  const shown=seq.slice(0,hole===len?len:len+1).map((e,i)=>i===hole?'❓':e);if(hole===len)shown.push('❓');
  const opts=[ans];for(const e of shuffle(pool))if(opts.length<4&&!opts.includes(e))opts.push(e);
  return{title:hole===len?'下一个是什么？':'❓ 里应该是什么？',say:hole===len?'找一找规律，下一个是什么？':'找一找规律，问号里应该是什么？',
   html:h=>`<div style="font-size:40px;line-height:1.5;word-break:break-all">${shown.join(' ')}</div>`+(h?`<div class="hintbox">💡 一组是：${unit.join(' ')}</div>`:''),big:true,ans,
   opts:shuffle(opts).map(e=>({v:e,l:`<span style="font-size:44px">${e}</span>`})),explain:`规律是 ${unit.join(' ')} 一直重复，所以是 <b>${ans}</b>。电脑也是靠找规律来做事的！`,sayAns:'对了'}}
const PG={
 pcpart:{zh:'认识电脑',e:'🖥️',hue:'#BFE3FF',d:'电脑有哪些部件？',l1:'看图说名字',l2:'英文怎么说',how:'电脑有屏幕、键盘、鼠标、主机等部件。认识它们的名字，也学会英文和国文怎么说。',
  gen:L=>{const all=[...PCPART,...PCDEV],p=pick(L===1?all:PCPART);
   if(L===1)return{title:'这是什么？',say:'这是什么？',html:h=>`<div style="font-size:96px;line-height:1.1">${p[0]}</div>`+(h?`<div class="hintbox">💡 英文叫 ${p[2]}</div>`:''),big:true,ans:p[1],
     opts:pcPick(null,p,all.filter(x=>x[0]!==p[0]),x=>x[1],x=>lab(x[0],x[1])),explain:`${p[0]} 是 <b>${p[1]}</b>，英文 ${p[2]}，国文 ${p[3]}。${p[4]?'它用来'+p[4]+'。':''}`,sayAns:p[1]};
   return{title:`「${p[1]}」的英文是什么？`,say:`${p[1]}的英文是什么？`,html:h=>`<div style="font-size:96px;line-height:1.1">${p[0]}</div>`+(h?`<div class="hintbox">💡 第一个字母是 ${p[2][0].toUpperCase()}</div>`:''),big:true,ans:p[2],
     opts:pcPick(null,p,PCPART,x=>x[2],x=>`<span style="font-size:24px">${x[2]}</span><small>${x[3]}</small>`),explain:`${p[0]} ${p[1]}：英文 <b>${p[2]}</b>，国文 ${p[3]}。`,sayAns:`${p[1]}，英文是 ${p[2]}`}}},
 pcuse:{zh:'它做什么用',e:'🧰',hue:'#FFE3B3',d:'想做一件事，用哪一个？',l1:'我想……用哪一个',l2:'它是用来做什么的',how:'每个部件都有自己的工作：键盘打字、鼠标点选、屏幕显示、喇叭出声音、打印机印在纸上。',
  gen:L=>{if(L===1){const [t,i,no]=pick(PCUSE),p=PCPART[i],pool=PCPART.filter((x,j)=>j!==i&&!(no||[]).includes(j));
    return{title:`我想${t}，要用哪一个？`,say:`我想${t}，要用哪一个？`,html:h=>(h?`<div class="hintbox">💡 ${p[4]}</div>`:'<div style="font-size:64px">🤔</div>'),big:true,ans:p[1],
     opts:pcPick(null,p,pool,x=>x[1],x=>lab(x[0],x[1])),explain:`${t}要用 ${p[0]} <b>${p[1]}</b>：它可以${p[4]}。`,sayAns:`用${p[1]}`}}
   const p=pick(PCPART.filter(x=>x[5]!=='main'));
   return{title:`${p[1]}是用来做什么的？`,say:`${p[1]}是用来做什么的？`,html:h=>`<div style="font-size:96px;line-height:1.1">${p[0]}</div>`+(h?`<div class="hintbox">💡 它的英文叫 ${p[2]}</div>`:''),big:true,ans:p[4],
     opts:pcPick(null,p,PCPART.filter(x=>x!==p&&!(p[1]==='喇叭'&&x[1]==='耳机')&&!(p[1]==='耳机'&&x[1]==='喇叭')),x=>x[4],x=>`<span style="font-size:19px">${x[4]}</span>`),explain:`${p[0]} ${p[1]}用来<b>${p[4]}</b>。`,sayAns:p[4]}}},
 keys:{zh:'认识键盘',e:'⌨️',hue:'#D9F2C9',d:'这个键是做什么的？',l1:'要按哪个键',l2:'这个键做什么',how:'键盘上除了字母和数字，还有很多有用的键：回车键换行、退格键擦字、空格键空一格、上档键打大写字母。',
  gen:L=>{if(L===2&&Math.random()<0.2)return qPick(pick(PCKEYX));const k=pick(PCKEY);
   if(L===1)return{title:`要${k[2]}，按哪一个键？`,say:`要${k[2]}，按哪一个键？`,html:h=>(h?`<div class="hintbox">💡 它叫「${k[1]}」</div>`:'<div style="font-size:64px">⌨️</div>'),big:true,ans:k[0],
     opts:pcPick(null,k,PCKEY,x=>x[0],x=>`<span class="pckey">${x[0]}</span><small>${x[1]}</small>`),explain:`<span class="pckey">${k[0]}</span> 是 <b>${k[1]}</b>：${k[2]}。`,sayAns:k[1]};
   return{title:'这个键是做什么的？',say:`${k[1]}是做什么的？`,html:h=>`<div><span class="pckey big">${k[0]}</span></div>`+(h?`<div class="hintbox">💡 它叫「${k[1]}」</div>`:''),big:true,ans:k[2],
     opts:pcPick(null,k,PCKEY,x=>x[2],x=>`<span style="font-size:19px">${x[2]}</span>`),explain:`<span class="pckey">${k[0]}</span> ${k[1]}：<b>${k[2]}</b>。`,sayAns:k[2]}}},
 safe:{zh:'安全小卫士',e:'🛡️',hue:'#FFD1DC',d:'健康用电脑，安全上网',l1:'爱护眼睛和电脑',l2:'上网安全',how:'用电脑要坐好、常休息、不放饮料。上网时，个人资料和密码不告诉陌生人，看到奇怪的东西就告诉大人。',
  gen:L=>qPick(pick(L===1?PCSAFE1:PCSAFE2))},
 code:{zh:'编程小狗',e:'🐶',hue:'#FFE9A8',d:'用箭头带小狗去找骨头',l1:'一直往前走',l2:'转个弯，避开石头',l3:'用「重复」走楼梯',how:'编程就是一步一步告诉电脑要做什么。数一数小狗要往哪边走几格，避开 🪨，就能吃到 🦴。「重复」可以让同样的步骤做好几次。',
  gen:L=>pcCode(L)},
 inout:{yr:2,zh:'输入和输出',e:'🔁',hue:'#E3D4FF',d:'送进电脑，还是送出来？',l1:'它是哪一种设备',l2:'找出输入 / 输出设备',how:'输入设备把东西送进电脑（键盘、鼠标、麦克风、摄像头）；输出设备把结果送出来（屏幕、喇叭、打印机、耳机）；储存设备把文件存起来；主机负责处理。',
  gen:L=>{if(L===1){const p=pick(PCPART),ks=Object.keys(PCIO);
    return{title:`${p[1]}是哪一种？`,say:`${p[1]}是哪一种设备？`,html:h=>`<div style="font-size:96px;line-height:1.1">${p[0]}</div>`+(h?`<div class="hintbox">💡 它${p[4]}</div>`:''),big:true,ans:PCIO[p[5]],
     opts:ks.map(k=>({v:PCIO[k],l:lab(PCIOE[k],PCIO[k])})),explain:`${p[0]} ${p[1]}是<b>${PCIO[p[5]]}</b>：${PCWHY[p[5]]}。`,sayAns:p[1]+'是'+PCIO[p[5]]}}
   const k=pick(['in','out']),p=pick(PCPART.filter(x=>x[5]===k)),others=shuffle(PCPART.filter(x=>x[5]!==k)).slice(0,3);
   return{title:`哪一个是${PCIO[k]}？`,say:`哪一个是${PCIO[k]}？`,html:h=>h?`<div class="hintbox">💡 ${PCWHY[k]}</div>`:'<div style="font-size:64px">🔁</div>',big:true,ans:p[1],
     opts:shuffle([p,...others]).map(x=>({v:x[1],l:lab(x[0],x[1])})),explain:`${p[0]} <b>${p[1]}</b>是${PCIO[k]}：${PCWHY[k]}。`,sayAns:p[1]}}},
 steps:{yr:2,zh:'步骤排一排',e:'🪜',hue:'#C9E7FF',d:'做事情的先后顺序',l1:'电脑和生活的步骤',l2:'更多步骤',how:'做一件事要按顺序，一步一步来，这就叫「算法」。电脑也是照着步骤做事的。',
  gen:L=>{const [n,st]=pick(L===1?PCSTEP.slice(0,3):PCSTEP);return qNext(st,n,n)}},
 pattern:{yr:2,zh:'找规律',e:'🧩',hue:'#C8E6A0',d:'下一个是什么？',l1:'两个一组',l2:'三个一组',l3:'四个一组、中间缺一个',how:'看看哪几个一直重复，就是「规律」。找到一组，就知道下一个是什么。',
  gen:L=>pcPattern(L)}};
const pcCards=()=>{const all=Object.entries(PG);return groups([['🖐️ 动手玩（鼠标 · 键盘 · 编程）',all.filter(([,g])=>g.play)],['📗 一年级',all.filter(([,g])=>!g.play&&!g.yr)],['📘 二年级',all.filter(([,g])=>!g.play&&g.yr===2)]],gameCard)};
