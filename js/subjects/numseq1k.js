/* 二年级数学 第 1 单元（续）: 比较数目、排列数目 (cmp3) and 数列 (skip3) — loaded after math.js because it adds to MG; uses the p1k helpers of place1k.js.
   Textbook pages: 比较数目 (514 比 462 大, 475 比 482 小, 大于 / 小于, 328 大于 326), 排列数目 (128, 228, 328, 428: 最小 … 最大),
   数列 (一个一个、两个两个、四个四个、八个八个、三个三个、六个六个、九个九个 顺序和逆序地数, 数目会越来越大 / 小). */
const N1KA=v=>`<span class="nbub pa" style="--d:0s">${v}</span>`;
const n1kSwitch=(a,b)=>a>b?'大于':'小于';
/* two rows of base-ten blocks, labelled with the number */
const n1kBlocks=(a,b)=>[a,b].map((n,i)=>{const [h,t,o]=dg(n);return`<div class="cmprow"><b class="cmpn">${n}</b>${p1kBase(h,t,o,.07+i*.02)}</div>`}).join('');
/* place-value comparison table: the first column that differs glows */
function n1kCmpTable(a,b){const w=3,A=String(a).padStart(w,' '),B=String(b).padStart(w,' ');let d=-1;for(let i=0;i<w;i++)if(A[i]!==B[i]){d=i;break}
  const row=s=>[...s].map((c,i)=>`<td class="${i===d?'hot':''}">${c===' '?'':c}</td>`).join('');
  return`<table class="pvt cmpt"><tr><th></th>${['百位','十位','个位'].map(x=>`<th>${x}</th>`).join('')}</tr><tr><th>${a}</th>${row(A)}</tr><tr><th>${b}</th>${row(B)}</tr></table>`+(d>=0?`<div class="zh" style="font-size:15px">先比${['百位','十位','个位'][d]}：${A[d]} ${+A[d]>+B[d]?'大于':'小于'} ${B[d]}</div>`:'')}
/* stepping stones with hops: s, s+k, … (k may be negative); blank = index to hide */
function n1kStones(s,k,n,blank,step){const W=340,x=i=>(26+i*(288/n)).toFixed(1);let g='';
  for(let i=0;i<=n;i++){const v=s+i*k;g+=`<g class="pa" style="${p1kD(i,step||.4)}"><ellipse cx="${x(i)}" cy="78" rx="${Math.min(22,130/n)}" ry="10" fill="#C9A66B" stroke="#6D4C41" stroke-width="2"/><text x="${x(i)}" y="102" text-anchor="middle" font-size="${n>6?12:14}" font-weight="800" fill="${i===blank?'var(--bad)':'var(--ink)'}">${i===blank?'?':v}</text></g>`;
    if(i<n)g+=`<path class="pa draw" pathLength="1" style="${p1kD(i+.6,step||.4)}" d="M${x(i)} 66 Q${((+x(i)+ +x(i+1))/2).toFixed(1)} ${24} ${x(i+1)} 66" fill="none" stroke="${k>0?'var(--dm2)':'var(--dm4)'}" stroke-width="2.4" stroke-linecap="round"/>`}
  g+=`<text class="pa" style="${p1kD(0,.1)}" x="${x(0)}" y="52" text-anchor="middle" font-size="22">🐵</text>`;
  return`<svg class="nline" viewBox="0 0 ${W} 112" role="img" aria-label="${s} ${k>0?'顺序':'逆序'}地数，每次 ${Math.abs(k)}">${g}</svg>`}
const n1kChips=(arr,miss)=>`<div class="bubbles">${arr.map((v,i)=>`<span class="nbub pa${i===miss?' q':''}" style="${p1kD(i,.12)}">${i===miss?'?':v}</span>`).join('')}</div>`;
const n1kBags=(arr,sorted)=>`<div class="bags">${arr.map((n,i)=>`<div class="pa" style="${p1kD(i,.2)}"><span class="bag" style="font-size:${28+Math.round(n/1000*44)}px">🛍️</span><small>${n} 个</small>${sorted?`<em>${i===0?'最小':i===arr.length-1?'最大':''}</em>`:''}</div>`).join('')}</div>`;
const ZW=['','一个一个','两个两个','三个三个','四个四个','五个五个','六个六个','七个七个','八个八个','九个九个'];
ZW[10]='十个十个';ZW[100]='一百一百';
const n1kList=(arr,sp)=>arr.join(sp||'，');
/* pick k distinct numbers within a hundred-block apart */
const n1kTwo=(mode)=>{let a,b;
  if(mode==='h'){do{a=rnd(101,990);b=rnd(101,990)}while(Math.floor(a/100)===Math.floor(b/100))}
  else if(mode==='t'){const h=rnd(1,9);do{a=h*100+rnd(1,9)*10+rnd(0,9);b=h*100+rnd(1,9)*10+rnd(0,9)}while(Math.floor(a/10)===Math.floor(b/10)||a===b)}
  else if(mode==='o'){const h=rnd(1,9),t=rnd(0,9);do{a=h*100+t*10+rnd(0,9);b=h*100+t*10+rnd(0,9)}while(a===b)}
  else{a=rnd(10,99);b=rnd(101,999)}
  return Math.random()<.5?[a,b]:[b,a]};
const twoOpts=(a,b)=>shuffle([a,b]).map(v=>({v,l:String(v)}));
const N1KT={
 blk:L=>{const [a,b]=n1kTwo('h'),big=Math.random()<.5,ans=big?Math.max(a,b):Math.min(a,b);
   return p1kQ({title:`哪一行的数目比较${big?'大':'小'}？`,say:`哪一行的数目比较${big?'大':'小'}？`,view:h=>n1kBlocks(a,b)+(h?p1kHint('先看大方块（百）：百多的数目比较大'):''),ans,opts:twoOpts(a,b),
    explain:`${Math.floor(ans/100)*100} 比 ${Math.floor((a+b-ans)/100)*100} ${big?'大':'小'}，所以 <b>${ans}</b> 比 ${a+b-ans} ${big?'大':'小'}。`,sayAns:`${ans}比较${big?'大':'小'}`})},
 sym:L=>{const mode=L===1?'h':L===2?pick(['t','h','x']):pick(['o','t','o','x']);let [a,b]=n1kTwo(mode);const eq=L===3&&Math.random()<.2;
   if(eq)b=a;const left=eq?zhNum(a):a,ans=eq?'一样大':a>b?'大于':'小于';
   return p1kQ({title:`${eq?`<span class="zhnum" style="font-size:30px">${left}</span>`:a}　○　${b}`,say:eq?`${left}和${b}，谁大谁小？`:`${a}和${b}，谁大谁小？`,view:h=>(eq?'':n1kCmpTable(a,b))+(h?p1kHint(eq?'把文字读成数字，再比一比':`先比百位，一样就比十位，再比个位`):''),ans,
    opts:['大于','小于','一样大'].map(v=>({v,l:v+(v==='大于'?' >':v==='小于'?' <':' =')})),explain:eq?`${left} 就是 ${b}，所以<b>一样大</b>`:n1kCmpTable(a,b)+`${a} <b>${ans}</b> ${b}`,sayAns:eq?'一样大':`${a}${ans}${b}`})},
 pick:L=>{const mode=L===1?'h':L===2?pick(['t','x']):pick(['o','t','x']),[a,b]=n1kTwo(mode),big=Math.random()<.5,ans=big?Math.max(a,b):Math.min(a,b),w=a+b-ans;
   return p1kQ({title:`${a} 和 ${b}，哪个数目比较${big?'大':'小'}？`,say:`${a}和${b}，哪个数目比较${big?'大':'小'}？`,view:h=>n1kCmpTable(a,b)+(h?p1kHint('从最左边的数位比起，一样大就比下一位'):''),ans,opts:twoOpts(a,b),
    explain:n1kCmpTable(a,b)+`${ans} 比 ${w} ${big?'大':'小'}`,sayAns:`${ans}比较${big?'大':'小'}`})},
 enough:L=>{const g=rnd(300,700),d=pick([-18,-7,-3,3,7,12,20]),cups=g+d+(L===1?pick([-60,60]):0),ok=cups>=g,a=cups,b=g;
   return p1kQ({title:`准备了 ${cups} 杯橙汁，有 ${g} 位嘉宾。橙汁够不够？`,say:`准备了${cups}杯橙汁，有${g}位嘉宾，橙汁够不够？`,view:h=>p1kLine(Math.floor(Math.min(cups,g)/100)*100,[{v:cups,c:'var(--dm4)'},{v:g,c:'var(--dm2)'}],.4)+`<div class="zh" style="font-size:16px"><b style="color:var(--dm4)">▼</b> 🥤 ${cups} 杯　<b style="color:var(--dm2)">▼</b> 🧑 ${g} 位</div>`+(h?p1kHint('数线越往右，数目越大。杯数要大于或等于人数才够'):''),ans:ok?'够':'不够',
    opts:['够','不够'].map(v=>({v,l:v})),explain:`${cups} ${cups>g?'大于':cups<g?'小于':'等于'} ${g}，所以橙汁<b>${ok?'够':'不够'}</b>给所有嘉宾喝。`,sayAns:ok?'够':'不够'})},
 order:L=>{const hs=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),same=L>1&&Math.random()<.7,t=rnd(0,9),o=rnd(0,9);let nums=same?hs.map(h=>h*100+t*10+o):hs.map(h=>h*100+rnd(0,9)*10+rnd(0,9));if(L===3&&Math.random()<.5){const h=rnd(1,8),tt=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,4);nums=tt.map(x=>h*100+x*10+o)}
   const up=Math.random()<.65,sorted=nums.slice().sort((p,q)=>p-q),asc=sorted,ans=(up?asc:asc.slice().reverse()).join('，');
   const wrong=[(up?asc.slice().reverse():asc).join('，'),shuffle(nums).join('，'),[asc[1],asc[0],asc[2],asc[3]].join('，'),[asc[0],asc[2],asc[1],asc[3]].join('，'),[asc[3],asc[1],asc[2],asc[0]].join('，')].filter(x=>x!==ans);
   const vs=p1kOpts(ans,wrong,k=>asc.map(v=>v+k).join('，'));
   return p1kQ({title:`${up?'从小到大':'从大到小'}排一排：${nums.join('，')}`,say:`${up?'从小到大':'从大到小'}，把这些数目排一排。`,view:h=>n1kBags(nums,false)+(h?p1kHint(up?'先比百位，找出最小的放最前面':'先比百位，找出最大的放最前面'):''),ans,
    opts:vs.map(v=>({v,l:`<span class="zhopt">${v}</span>`})),explain:n1kBags(up?asc:asc.slice().reverse(),true)+`${up?'从小到大':'从大到小'}：<b>${ans}</b>`,sayAns:`${up?'从小到大':'从大到小'}是${ans}`})},
 ext:L=>{const hs=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),t=rnd(0,9),o=rnd(0,9),nums=hs.map(h=>h*100+(L>1?t*10+o:rnd(0,9)*10+rnd(0,9))),big=Math.random()<.5,ans=big?Math.max(...nums):Math.min(...nums);
   return p1kQ({title:`哪一个最${big?'大':'小'}？`,say:`哪一个数目最${big?'大':'小'}？`,view:h=>n1kBags(nums,false)+(h?p1kHint('先比百位'+(L>1?'，百位不一样，一下就能比出来':'')):''),ans,opts:nums.map(v=>({v,l:String(v)})),
    explain:`从小到大：${nums.slice().sort((a,b)=>a-b).join('，')}。最${big?'大':'小'}的是 <b>${ans}</b>`,sayAns:`最${big?'大':'小'}的是${ans}`})},
 /* 数列 */
 fill:L=>{const ks=L===1?[1,2]:L===2?[2,4,8,3,6,5,10]:[3,6,9,4,8,5,10,100,7];let k=pick(ks),up=L===1?Math.random()<.7:Math.random()<.5,s;
   const n=5,span=(n-1)*k;s=up?rnd(L===3?100:101,990-span):rnd(110+span,L===1?399:999);if(L===3&&k<=10&&Math.random()<.3)s=up?rnd(1,9)*100-rnd(1,2)*k:s;
   const arr=Array.from({length:n},(_,i)=>s+(up?1:-1)*i*k),miss=rnd(1,3)+(Math.random()<.4?1:0),ans=arr[miss];
   return p1kQ({title:`${ZW[k]}${up?'顺序':'逆序'}地数：${arr.map((v,i)=>i===miss?'?':v).join('，')}`,say:`${ZW[k]}${up?'顺序':'逆序'}地数，问号是多少？`,view:h=>n1kChips(arr,miss)+(h?p1kHint(`${up?'顺序，每次多':'逆序，每次少'} ${k}`):''),ans,opts:nearOpts(ans,0,1000,[k,k*2,10,1]),
    explain:`${ZW[k]}${up?'顺序':'逆序'}地数，每次${up?'多':'少'} ${k}：${arr.join('，')}，问号是 <b>${ans}</b>`,sayAns:`问号是${ans}`})},
 hop:L=>{const k=L===1?pick([1,2]):pick(L===2?[2,4,8,3,6,5,10]:[2,4,8,3,6,5,10,100]),n=L===1?4:pick([3,4,5,6]),up=Math.random()<.65,s=up?rnd(101,Math.min(930,999-n*k)):rnd(Math.max(110,n*k+10),989),end=s+(up?1:-1)*n*k;
   return p1kQ({title:`从 ${s} 开始，${ZW[k]}${up?'顺序':'逆序'}地数，数 ${n} 次，数到几？`,say:`从${s}开始，${ZW[k]}${up?'顺序':'逆序'}地数，数${n}次，数到几？`,view:h=>n1kStones(s,up?k:-k,n,n,.45)+(h?p1kHint(`每跳一次${up?'加':'减'} ${k}：${Array.from({length:n},(_,i)=>s+(up?1:-1)*(i+1)*k).map((v,i)=>i===n-1?'?':v).join('，')}`):''),ans:end,
    opts:nearOpts(end,0,1000,[k,k*2,1,10]),explain:`${Array.from({length:n+1},(_,i)=>s+(up?1:-1)*i*k).join('，')}，数到 <b>${end}</b>`,sayAns:`数到${end}`})},
 gap:L=>{const k=L===1?pick([1,2]):pick(L===2?[2,4,8,3,6,9,5,10]:[2,4,8,3,6,9,5,10,100,7]),up=Math.random()<.6,s=(up?rnd(11,Math.floor((996-3*k)/10)):rnd(Math.ceil((3*k+4)/10)+1,90))*10-(Math.random()<.5?0:rnd(1,3)),arr=Array.from({length:4},(_,i)=>s+(up?1:-1)*i*k),ask=up?'多':'少';
   return p1kQ({title:`${arr.join('，')}　每次${ask}几？`,say:`${arr.join('，')}，每次${ask}几？`,view:h=>n1kStones(arr[0],up?k:-k,3,-1,.35)+(h?p1kHint(`看前两个数，差多少：${up?arr[1]+' − '+arr[0]:arr[0]+' − '+arr[1]}`):''),ans:k,opts:nearOpts(k,1,10,[1,2,3]),
    explain:`${up?arr[1]+' − '+arr[0]:arr[0]+' − '+arr[1]} = <b>${k}</b>，每次${ask} ${k}，是${ZW[k]}${up?'顺序':'逆序'}地数`,sayAns:`每次${ask}${k}`})},
 dir:L=>{const up=Math.random()<.5,k=pick([1,2,4,8,3,6,9,5,10]),big=up;
   return p1kQ({title:`${ZW[k]}${up?'顺序':'逆序'}地数，数目会越来越＿＿。`,say:`${ZW[k]}${up?'顺序':'逆序'}地数，数目会越来越大还是越来越小？`,view:h=>n1kStones(300,up?k:-k,4,-1,.3)+(h?p1kHint(up?'顺序地数，越数越多':'逆序地数，越数越少'):''),ans:big?'大':'小',opts:[{v:'大',l:'大'},{v:'小',l:'小'}],
    explain:`${up?'顺序':'逆序'}地数，每次${up?'多':'少'}，数目会越来越<b>${big?'大':'小'}</b>`,sayAns:`越来越${big?'大':'小'}`})},
 rule:L=>{const kind=pick(L===1?['up','down','rep2']:['up','down','rep2','rep3','up','down']);let arr,ans,wrong=[],fillf;
   const rnd3=()=>rnd(1,9)*100+rnd(1,9)*10+rnd(1,9);
   if(kind[0]==='r'){const m=kind==='rep2'?2:3,base=[];while(base.length<m){const v=rnd3();if(!base.includes(v))base.push(v)}arr=Array.from({length:6},(_,i)=>base[i%m]);ans=`重复 ${base.join('、')}`;const d=Math.abs(base[1]-base[0])||10;
     wrong=[`每次多 ${d}`,`每次少 ${d}`,`重复 ${rnd3()}、${rnd3()}`];fillf=j=>`每次多 ${d+j}`}
   else{const up=kind==='up',k=pick(L===1?[1,2,5,10]:[2,3,4,5,6,7,8,9,10,100]),span=5*k;const s0=up?rnd(101,Math.max(102,990-span)):rnd(Math.min(900,110+span),Math.max(111+span,985));arr=Array.from({length:6},(_,i)=>s0+(up?1:-1)*i*k);ans=`每次${up?'多':'少'} ${k}`;
     wrong=[`每次${up?'少':'多'} ${k}`,`每次${up?'多':'少'} ${k+1+(k>9?9:0)}`,`每次${up?'多':'少'} ${k>2?k-1:k+2}`,`重复 ${arr[0]}、${arr[1]}`];fillf=j=>`每次${up?'多':'少'} ${k*2+j}`}
   const vs=p1kOpts(ans,wrong,fillf);
   return p1kQ({title:`找规律：${arr.join('，')}`,say:'这个数列的规律是什么？',view:h=>n1kChips(arr,-1)+(h?p1kHint('看看每个数是重复出现，还是每次多一样的数、少一样的数'):''),ans,opts:vs.map(v=>({v,l:`<span class="zhopt">${v}</span>`})),
    explain:`${arr.join('，')}　规律：<b>${ans}</b>`,sayAns:ans})},
 rep:L=>{const m=pick([2,2,3]),base=[];while(base.length<m){const v=rnd(1,9)*100+rnd(1,9)*10+rnd(1,9);if(!base.includes(v))base.push(v)}
   const arr=Array.from({length:6},(_,i)=>base[i%m]),ans=base[5%m],vs=p1kOpts(ans,[...base,ans+100,ans-100,ans+10].filter(v=>v>100&&v<1000),k=>ans+(ans<900?k:-k));
   return p1kQ({title:`${arr.slice(0,5).join('，')}，？`,say:'重复的数列，问号是多少？',view:h=>n1kChips(arr,5)+(h?p1kHint(`规律：重复 ${base.join('、')}`):''),ans,opts:vs.map(v=>({v,l:String(v)})),explain:`规律是重复 ${base.join('、')}，所以问号是 <b>${ans}</b>`,sayAns:`问号是${ans}`})},
 times:L=>{const k=pick([3,6,9]),m=rnd(2,6),a=500+rnd(0,9)*10+rnd(5,9),e=a-k*m;
   return p1kQ({title:`从 ${a} 数到 ${e}，${ZW[k]}逆序地数，要数几次？`,say:`从${a}数到${e}，${ZW[k]}逆序地数，要数几次？`,view:h=>n1kStones(a,-k,m,-1,.3)+(h?p1kHint(`相差 ${a} − ${e} = ${a-e}，每次少 ${k}，${a-e} ÷ ${k}`):''),ans:m,opts:nearOpts(m,1,20,[1,2,m]),
    explain:`${a} − ${e} = ${a-e}，每次少 ${k}：${a-e} ÷ ${k} = <b>${m}</b> 次（${Array.from({length:m+1},(_,i)=>a-i*k).join('，')}）`,sayAns:`要数${m}次`})}
};
const N1KC={1:['blk','sym','sym','pick','ext','order'],2:['sym','pick','enough','order','ext','order'],3:['sym','pick','order','ext','enough','order']};
const N1KS={1:['fill','fill','hop','dir','gap','rep'],2:['fill','hop','gap','fill','dir','hop','rule','rep'],3:['fill','fill','hop','gap','times','dir','rule','rep']};
const n1kGen=(T,tab,L)=>T[pick(tab[L]||tab[1])](L);
/* 一百一百地数 chart (110 … 1000): the first column is the 100-step */
const n1kGrid=()=>`<table class="hgrid">${Array.from({length:9},(_,r)=>`<tr>${Array.from({length:10},(_,c)=>{const v=110+r*100+c*10;return`<td class="pa${c===0?' k':''}" style="${p1kD(r*10+c,.04)}">${v}</td>`}).join('')}</tr>`).join('')}</table>`;
/* ---- 🎬 动画课 for both games ---- */
const N1KI={};
const N1KLES={
 cmp3:{title:'比较和排列数目',steps:[
  {t:'比较数目',say:'苹果有514个，橙有462个。五个大方块是500，四个大方块是400。500比400大，所以514比462大。514大于462，苹果比较多。',html:()=>n1kBlocks(514,462),txt:'500 比 400 大，所以 <b>514 比 462 大</b>。514 <b>大于</b> 462。'},
  {t:'数线上比一比',say:'475杯橙汁，482位嘉宾。数线越往右，数目越大。475在482的左边，475比482小，橙汁不够。',html:()=>p1kLine(460,[{v:475,c:'var(--dm4)',lab:'475'},{v:482,c:'var(--dm2)',lab:'482'}],.6),txt:'数线越往右，数目越大。475 <b>小于</b> 482，橙汁<b>不够</b>。'},
  {t:'用数位表比一比',say:'328和326。百位都是3，十位都是2，一样大。再比个位，8大于6，所以328大于326。',html:()=>n1kCmpTable(328,326),txt:'百位、十位一样，再比个位：8 大于 6，所以 <b>328 大于 326</b>。'},
  {t:'排列数目',say:'228个，128个，428个，328个。比较百位的值，一百，二百，三百，四百。从小到大排列：128，228，328，428。128最小，428最大。',html:()=>n1kBags([128,228,328,428],true),txt:'从小到大：<b>128，228，328，428</b>。128 最小，428 最大。'}]},
 skip3:{title:'数列',steps:[
  {t:'一个一个地数',say:'一个一个地数，101，102，103，104，105，106。顺序地数，数目会越来越大。逆序地数，数目会越来越小。',html:()=>n1kStones(101,1,5,-1,.5),txt:'顺序地数，数目会越来越<b>大</b>。逆序地数，数目会越来越<b>小</b>。'},
  {t:'两个两个地数',say:'两个两个顺序地数，760，762，764，766，768，770，每次多二。',html:()=>n1kStones(760,2,6,-1,.4),txt:'每次多 2：760，762，764，766，768，770。'},
  {t:'四个四个、八个八个',say:'四个四个地数，760，764，768，772。八个八个地数，760，768，776。',html:()=>n1kStones(760,4,4,-1,.45)+n1kStones(760,8,2,-1,.6),txt:'四个四个多 4，八个八个多 8。'},
  {t:'逆序地数',say:'两个两个逆序地数，658，656，654，652，650。逆序地数，每次比原有数目少。',html:()=>n1kStones(658,-2,5,-1,.4),txt:'逆序地数，每次少 2：658，656，654，652，650。'},
  {t:'三个、六个、九个',say:'三个三个地数，927，930，933，936。六个六个地数，927，933，939，945。九个九个地数，927，936，945，954。',html:()=>n1kStones(927,3,4,-1,.35)+n1kStones(927,6,4,-1,.45)+n1kStones(927,9,3,-1,.55),txt:'三个三个多 3，六个六个多 6，九个九个多 9。'},
  {t:'五个五个、十个十个',say:'五个五个顺序地数，230，235，240，245，250。十个十个顺序地数，230，240，250，260。逆序地数，每次少五，少十。',html:()=>n1kStones(230,5,4,-1,.4)+n1kStones(270,-10,4,-1,.45),txt:'五个五个多 5，十个十个多 10；逆序就少 5、少 10。'},
  {t:'一百一百地数',say:'一百一百顺序地数，110，210，310，410，510，每次多一百。逆序地数，910，810，710，610，510，410，每次少一百。',html:()=>n1kStones(110,100,4,-1,.4)+n1kStones(910,-100,4,-1,.45),txt:'一百一百顺序地数，每次多 <b>100</b>；逆序地数，每次少 100。'},
  {t:'数字表',say:'这张表，横着看，是十个十个地数。竖着看，红色的这一列，是一百一百地数：110，210，310，一直到910。最后是1000。',html:()=>n1kGrid(),txt:'横着是十个十个地数，红色的一列是一百一百地数，最后是 <b>1000</b>。'},
  {t:'数列的规律',say:'数列有规律。重复248和148，就是248，148，248，148。一百一百顺序地数，114，214，314，414。每次多七，207，214，221，228，接下来是235，242。',html:()=>n1kChips([248,148,248,148,248,148],-1)+n1kChips([114,214,314,414,514],-1)+n1kStones(207,7,4,-1,.4),txt:'有的数列<b>重复</b>，有的每次多一样的数，如 207、214、221、228（每次多 7）。'}]}};
function n1kLesson(key){const L=N1KLES[key],i=Math.min(N1KI[key]||0,L.steps.length-1),sc=L.steps[i],last=i===L.steps.length-1;
  return`<div class="panel lesson" style="margin-top:18px"><h2>🎬 动画课：${L.title}</h2>
  <div class="lesbar"><b>${i+1} / ${L.steps.length}　${sc.t}</b><span class="lesdots">${L.steps.map((x,k)=>`<button class="${k===i?'on':''}" data-act="n1k" data-v="${key}:${k}" aria-label="第 ${k+1} 步：${x.t}"></button>`).join('')}</span></div>
  <div class="lesstage p1k an">${sc.html()}</div><p class="lestxt">🐼 ${sc.txt}</p>
  <div class="lesnav"><button class="btn" data-act="n1k" data-v="${key}:prev" ${i?'':'disabled'}>◀ 上一步</button><button class="btn" data-act="n1k" data-v="${key}:say">🔊 再看一次</button><button class="btn sun" data-act="n1k" data-v="${key}:${last?'0':'next'}">${last?'🔁 从头看':'下一步 ▶'}</button></div></div>`}
function n1kAct(v){const [key,c]=String(v).split(':'),L=Object.prototype.hasOwnProperty.call(N1KLES,key)?N1KLES[key]:null;if(!L)return;const n=L.steps.length,cur=N1KI[key]||0;
  if(c==='next')N1KI[key]=Math.min(n-1,cur+1);else if(c==='prev')N1KI[key]=Math.max(0,cur-1);else if(c!=='say'){const k=+c;if(!(k>=0&&k<n))return;N1KI[key]=k}
  render();speak(L.steps[N1KI[key]||0].say,'zh')}
/* ---- the two games ---- */
MG.cmp3={yr:2,zh:'比较和排列数目',e:'⚖️',hue:'#FFD9A8',d:'谁大谁小，从小到大排一排',l1:'比百位：哪个比较大',l2:'比十位、个位，够不够',l3:'更接近的数、文字和数字，排四个数',how:'比较数目：先比百位，百位一样就比十位，再比个位。数线越往右，数目越大。「514 比 462 大」也可以说「514 大于 462」，「475 比 482 小」也就是「475 小于 482」。排列数目时，从小到大就是最小的排最前面。',extra:()=>n1kLesson('cmp3'),gen:L=>n1kGen(N1KT,N1KC,L)};
MG.skip3={yr:2,zh:'数列',e:'🐒',hue:'#C8E6A0',d:'一个一个、几个几个地数',l1:'一个一个、两个两个',l2:'四个、八个、三个、六个',l3:'逆序、九个九个、数几次',how:'数列就是照顺序一个一个数下去。顺序地数，数目越来越大；逆序地数，数目越来越小。两个两个地数，每次多 2（逆序就少 2）。四个四个、八个八个、三个三个、六个六个、九个九个都是这样。',extra:()=>n1kLesson('skip3'),gen:L=>n1kGen(N1KT,N1KS,L)};
