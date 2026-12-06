/* 1000 以内的整数 (SJKC 二年级数学 第 1 单元): moving pictures for the place3 game, its question types and the 🎬 动画课 on its game page.
   Pictures follow the textbook: 骨牌 rows of 100, 纸星星 (hundreds and tens), 数线 with arrows, reading numbers in 华文, 数位 cards, 算盘, talking digits (463, 850 ↔ 805).
   A question only animates when it is first shown (not after a hint or a wrong pick); everything is still under prefers-reduced-motion. */
const ZHD='零一二三四五六七八九';
function zhNum(n){if(n===1000)return'一千';if(n===0)return'零';const h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10;let s='';
  if(h){s=ZHD[h]+'百';if(t)s+=ZHD[t]+'十';else if(o)s+='零';if(o)s+=ZHD[o];return s}
  if(t){s=(t===1?'':ZHD[t])+'十';if(o)s+=ZHD[o];return s}return ZHD[o]}
const PVN=['千位','百位','十位','个位'];
const pvName=(s,i)=>PVN[4-s.length+i];
const pvVal=(s,i)=>+s[i]*10**(s.length-1-i);
const p1kD=(i,step)=>`--d:${(i*(step||.12)).toFixed(2)}s`;
const p1kFresh=q=>!(q.done||q.hint||(q.wrongIdx&&q.wrongIdx.length));
function p1kQ(o){const q=Object.assign({},o);q.html=h=>`<div class="p1k${p1kFresh(q)?' an':''}">${o.view(h)}</div>`;delete q.view;return q}
const p1kHint=t=>`<div class="hintbox">💡 ${t}</div>`;
/* ---- pictures ---- */
const p1kDom=(n,lab,step)=>`<div class="dom">${Array.from({length:n},(_,i)=>`<div class="dcol"><i class="pa grow" style="${p1kD(i,step)};--c:var(--dm${i%5+1})"></i>${lab?`<b class="pa" style="${p1kD(i+2,step)}">${(i+1)*100}</b>`:'<b>&nbsp;</b>'}</div>`).join('')}</div>`;
const p1kStrip=k=>`<span class="tens s${k%5+1}">★★★★★★★★★★</span>`;
function p1kStars(h,t,o,lab,step){let i=0,run=0;const it=(inner,add)=>{run+=add;return`<span class="sg pa" style="${p1kD(i++,step)}">${inner}${lab?`<small>${run}</small>`:''}</span>`};
  return`<div class="stars">${Array.from({length:h},()=>it(`<span class="hund">${Array.from({length:10},(_,k)=>p1kStrip(k)).join('')}</span>`,100)).join('')}${Array.from({length:t},(_,k)=>it(p1kStrip(k),10)).join('')}${Array.from({length:o},()=>it('<span class="one">★</span>',1)).join('')}</div>`}
function p1kLine(a,arrows,step){const span=400,x0=18,x1=322,X=v=>(x0+(v-a)*(x1-x0)/span).toFixed(1);let t='';
  for(let v=a;v<=a+span;v+=10){const big=v%100===0;t+=`<line x1="${X(v)}" x2="${X(v)}" y1="${big?52:56}" y2="${big?72:68}" stroke="var(--ink)" stroke-width="${big?2.2:1.2}"/>`+(big?`<text x="${X(v)}" y="92" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">${v}</text>`:'')}
  const ar=arrows.map((r,i)=>`<g class="pa drop" style="${p1kD(i,step||.35)}"><path d="M${X(r.v)-7} 24 h14 v10 h6 l-13 14 l-13 -14 h6z" fill="${r.c||'var(--dm4)'}" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>${r.lab?`<text x="${X(r.v)}" y="16" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${r.lab}</text>`:''}</g>`).join('');
  return`<svg class="nline" viewBox="0 0 340 100" role="img" aria-label="数线 ${a} 到 ${a+span}"><path d="M6 62 H334 M14 56 l-8 6 l8 6 M326 56 l8 6 l-8 6" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>${t}${ar}</svg>`}
function p1kAbacus(n,rods,lab){const s=String(n).padStart(rods,'0'),W=rods*46+16,bead=(x,y,dy,k)=>`<ellipse class="${dy?'pa slide':''}" style="${dy?`--dy:${dy}px;${p1kD(k,.12)}`:''}" cx="${x}" cy="${y}" rx="17" ry="6.5" fill="#FAFAFA" stroke="var(--ink)" stroke-width="1.6"/>`;let g='',k=0;
  [...s].forEach((c,i)=>{const d=+c,x=31+i*46;g+=`<line x1="${x}" x2="${x}" y1="10" y2="142" stroke="#8D6E63" stroke-width="3"/>`;
    g+=d>=5?bead(x,41,-19,k++):bead(x,22,0);
    for(let b=0;b<4;b++){const rest=135-(3-b)*13.5;g+=b<d%5?bead(x,57+b*13.5,rest-(57+b*13.5),k++):bead(x,rest,0)}
    if(lab)g+=`<text x="${x}" y="167" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${pvName(s,i)}</text>`});
  return`<svg class="abacus" viewBox="0 0 ${W} ${lab?174:152}" role="img" aria-label="算盘"><rect x="4" y="4" width="${W-8}" height="144" rx="8" fill="none" stroke="#6D4C41" stroke-width="7"/>${g}<rect x="6" y="46" width="${W-12}" height="5" fill="#6D4C41"/></svg>`}
const p1kFace=(s,hi,step)=>`<div class="dface">${[...s].map((c,i)=>`<span class="dch pa g${i%3+1}${i===hi?' hi':''}" style="${p1kD(i,step||.15)}"><i class="eyes"><b></b><b></b></i>${c}</span>`).join('')}</div>`;
function p1kTable(n){const s=String(n);return`<table class="pvt"><tr><td></td>${[...s].map(c=>`<td><b>${c}</b></td>`).join('')}</tr><tr><th>数位</th>${[...s].map((c,i)=>`<td>${pvName(s,i)}</td>`).join('')}</tr><tr><th>数值</th>${[...s].map((c,i)=>`<td>${pvVal(s,i)}</td>`).join('')}</tr></table>`}
const p1kBase=(h,t,o,step)=>`<div class="base">${Array.from({length:h},(_,i)=>`<i class="flat pa" style="${p1kD(i,step)}"></i>`).join('')}${Array.from({length:t},(_,i)=>`<i class="rod pa" style="${p1kD(h+i,step)}"></i>`).join('')}${Array.from({length:o},(_,i)=>`<i class="cube pa" style="${p1kD(h+t+i,step)}"></i>`).join('')}</div>`;
/* ---- question types ---- */
const p1kOpts=(ans,cands,fill)=>{const set=[ans];for(const c of shuffle(cands))if(set.length<4&&c!=null&&!set.includes(c))set.push(c);let k=1;while(set.length<4){const c=fill(k++);if(!set.includes(c))set.push(c)}return shuffle(set)};
const P1KT={
 dom:L=>{const n=rnd(2,10),ans=n*100;return p1kQ({title:'每排 100 个骨牌，一共有多少个？',say:'每排一百个骨牌，一共有多少个？',view:h=>p1kDom(n,h)+(h?p1kHint('一排一排地数：100、200、300……'):''),ans,
   opts:nearOpts(ans,100,1000,[100,200,10]),explain:`${Array.from({length:n},(_,i)=>(i+1)*100).join('、')}：${n} 排就是 <b>${ans}</b> 个`,sayAns:`${n}排，一共${ans}个`})},
 star:L=>{const h=rnd(1,4),t=rnd(1,9),ans=h*100+t*10,seq=[...Array.from({length:h},(_,i)=>(i+1)*100),...Array.from({length:t},(_,i)=>h*100+(i+1)*10)];
   return p1kQ({title:'一共有多少颗纸星星？',say:'一共有多少颗纸星星？',view:h2=>p1kStars(h,t,0,h2,.1)+`<div class="zh" style="font-size:15px">大方块 = 100 颗　一条 = 10 颗</div>`+(h2?p1kHint('先一百一百地数，再十个十个地数'):''),ans,
   opts:nearOpts(ans,100,990,[10,100,20]),explain:`${seq.join('、')}：一共 <b>${ans}</b> 颗（${zhNum(ans)}）`,sayAns:`一共${ans}颗`})},
 skip:L=>{const step=L===1?pick([100,10]):pick([10,1,1]);let a;if(step===100)a=rnd(1,5)*100;else if(step===10)a=rnd(10,95)*10;else a=rnd(1,9)*100-rnd(1,3);
   const seq=Array.from({length:5},(_,i)=>a+i*step),miss=rnd(1,4),ans=seq[miss],txt=seq.map((v,i)=>i===miss?'?':v).join('、');
   return p1kQ({title:txt,say:'接下来是什么数？想一想问号是多少。',view:h=>`<div class="bubbles">${seq.map((v,i)=>`<span class="nbub pa${i===miss?' q':''}" style="${p1kD(i,.15)}">${i===miss?'?':v}</span>`).join('')}</div>`+(h?p1kHint(`每次多 ${step}`):''),ans,
   opts:nearOpts(ans,0,1000,[step,step*2,step===100?10:100]),explain:`每次多 ${step}：${seq.join('、')}，问号是 <b>${ans}</b>`,sayAns:`问号是${ans}`})},
 blocks:L=>{const q=MG.place3.gen0(1);q.html=(f=>h=>`<div class="p1k">${f(h)}</div>`)(q.html);if(q.opts.length<4)q.opts=p1kOpts(q.ans,q.opts.map(o=>o.v),k=>q.ans+k*10<=999?q.ans+k*10:q.ans-k*10).map(v=>({v,l:String(v)}));return q},
 read:L=>{let n;if(L===1){n=rnd(1,9)*100+rnd(1,9)*10+rnd(1,9)}else{const h=rnd(1,9),r=rnd(0,3);n=r===0?h*100+rnd(1,9):r===1?h*100+rnd(1,9)*10:r===2?(Math.random()<0.3?1000:h*100):h*100+10+rnd(0,9)}
   const s=String(n),sw=[...new Set([+(s[0]+s[2]+s[1]),+(s[1]+s[0]+s[2]),n+10,n-10,n+100,n-100,n+1])].filter(v=>v>=100&&v<=1000&&v!==n);
   if(L>1&&Math.random()<0.5){const err=n<1000&&n%100<10&&n%10?[(Math.floor(n/100)*1000+n%10),Math.floor(n/100)*10+n%10]:[];
     const vs=p1kOpts(n,[...err,...sw],k=>n+k*10);
     return p1kQ({title:`<span class="zhnum">${zhNum(n)}</span>`,say:`${zhNum(n)}，写成数字是多少？`,view:h=>`<div class="zh">写成数字是多少？</div>`+(h?p1kHint(`${zhNum(n).includes('零')?'「零」表示那一位是 0。':''}先看几百，再看几十、几个`):''),ans:n,
      opts:vs.map(v=>({v,l:String(v)})),explain:p1kTable(n)+`${zhNum(n)} 写成 <b>${n}</b>`,sayAns:`${zhNum(n)}写成${n}`})}
   const ans=zhNum(n),wrong=[...sw.map(zhNum)];if(n<1000&&n%100<10&&n%10)wrong.unshift(ZHD[Math.floor(n/100)]+'百'+ZHD[n%10]);if(n%100>=10&&n%100<20&&n>100)wrong.unshift(ZHD[Math.floor(n/100)]+'百十'+(n%10?ZHD[n%10]:''));
   const vs=p1kOpts(ans,wrong,k=>zhNum(Math.min(999,n+k*11)));
   return p1kQ({title:`${n} 怎么读？`,say:'这个数要怎么读？',view:h=>p1kFace(s)+(h?p1kHint(n===1000?'1 在千位：一千':s[1]==='0'&&s[2]!=='0'?'中间的 0 要读「零」':s[2]==='0'?'最后的 0 不用读':'先读百位，再读十位、个位'):''),ans,
    opts:vs.map(v=>({v,l:`<span class="zhopt">${v}</span>`})),explain:`${n} 读作 <b>${ans}</b>`,sayAns:`${n}读作${ans}`})},
 line:L=>{const a=rnd(0,6)*100;let v;do{v=a+rnd(1,39)*10}while(v%100===0);const base=Math.floor(v/100)*100,k=(v-base)/10,words=L===3;
   const cands=[v+10,v-10,v+20,v-20,v+100,v-100,base+(10-k)*10].filter(x=>x>a&&x<a+400&&x!==v);
   const vs=p1kOpts(v,cands,j=>v+(j%2?1:-1)*(20+j*10));
   return p1kQ({title:`箭头指着哪个数？${words?'用文字选一选':''}`,say:'箭头指着哪个数？',view:h=>p1kLine(a,[{v,c:pick(['var(--dm4)','var(--dm2)','var(--dm3)'])}])+(h?p1kHint(`每一小格是 10。从 ${base} 开始，十个十个往后数`):''),ans:v,
    opts:vs.map(x=>({v:x,l:words?`<span class="zhopt">${zhNum(x)}</span>`:String(x)})),explain:`从 ${base} 往后数 ${k} 小格：${Array.from({length:k},(_,i)=>base+(i+1)*10).join('、')}，是 <b>${v}</b>（${zhNum(v)}）`,sayAns:`箭头指着${v}`})},
 place:L=>{let n;do{n=rnd(102,987)}while(new Set(String(n)).size<3||String(n).includes('0'));const s=String(n),i=rnd(0,2),ans=pvName(s,i);
   return p1kQ({title:`${n} 里发光的 ${s[i]}，数位是什么？`,say:`${n}里发光的${s[i]}，数位是什么？`,view:h=>p1kFace(s,i)+(h?p1kHint('从右边数起：个位、十位、百位、千位'):''),ans,
    opts:PVN.map(x=>({v:x,l:x})),explain:p1kTable(n)+`${s[i]} 在<b>${ans}</b>`,sayAns:`${s[i]}在${ans}`})},
 value:L=>{const zero=L>1&&Math.random()<(L===3?0.5:0.3);let n,i;
   if(zero){do{n=rnd(101,990)}while(!/0/.test(String(n).slice(1))||String(n).replace(/0/g,'').length<2);const s=String(n);i=s.lastIndexOf('0')}
   else{do{n=rnd(102,987)}while(new Set(String(n)).size<3||String(n).includes('0'));i=rnd(0,2)}
   const s=String(n),d=+s[i],ans=pvVal(s,i),vs=d?p1kOpts(ans,[d*100,d*10,d,d*100+d*10+d],k=>ans+k):[0,10,100,1].map(v=>v);
   return p1kQ({title:`${n} 里发光的 ${d}，数值是多少？`,say:`${n}里发光的${d}，数值是多少？`,view:h=>p1kFace(s,i)+(h?p1kHint(d?`${d} 在${pvName(s,i)}，有 ${d} 个${['百','十','一'][i]}`:'0 不管在哪一位，数值都是 0'):''),ans,
    opts:shuffle(vs).map(v=>({v,l:String(v)})),explain:p1kTable(n)+(d?`${d} 在${pvName(s,i)}，数值是 <b>${ans}</b>`:`0 在${pvName(s,i)}，数值还是 <b>0</b>。0 不管在哪一位，数值都是 0。`),sayAns:`${d}在${pvName(s,i)}，数值是${ans}`})},
 which1:L=>{const nz=()=>pick([0,2,3,4,5,6,7,8,9]),n2=()=>rnd(2,9),nums=[n2()*100+nz()*10+1,n2()*100+10+nz(),100+nz()*10+nz(),1000],vals=[1,10,100,1000],j=rnd(0,3),want=vals[j];
   return p1kQ({title:`哪一个数里，1 的数值是 ${want}？`,say:`哪一个数里，1的数值是${want}？`,view:h=>p1kFace('1')+(h?p1kHint('看 1 在哪一位：个位是 1，十位是 10，百位是 100，千位是 1000'):''),ans:nums[j],
    opts:shuffle(nums).map(v=>({v,l:String(v)})),explain:nums.map((v,k)=>`${v} 的 1 在${PVN[3-k]}，数值是 ${vals[k]}`).join('；')+`。所以是 <b>${nums[j]}</b>`,sayAns:`${nums[j]}里，1的数值是${want}`})},
 abacus:L=>{const rods=L===3?4:3,n=L===3&&Math.random()<0.25?1000:rnd(101,999),s=String(n).padStart(rods,'0');
   const alt=[...s].map((c,i)=>+c>=5?n-4*10**(rods-1-i):null),swp=n<1000?Math.floor(n/100)*100+(n%10)*10+Math.floor(n/10)%10:null;
   const cands=[...alt,swp,n+10,n-10,n+100,n-100,n+5,n-5].filter(x=>x&&x>0&&x<=1000&&x!==n);
   const vs=p1kOpts(n,cands,k=>n+k);
   return p1kQ({title:'算盘上是什么数？',say:'算盘上是什么数？',view:h=>p1kAbacus(n,rods,true)+(h?p1kHint('靠着横梁的珠子才算：上面一颗是 5，下面每颗是 1'):''),ans:n,
    opts:vs.map(v=>({v,l:String(v)})),explain:[...s].map((c,i)=>`${pvName(s,i)} ${c}`).join('，')+`，是 <b>${n}</b>`,sayAns:`算盘上是${n}`})},
 order:L=>{const slot=rnd(0,3),s='1000';
   return p1kQ({title:'空格里是什么数位？',say:'一千的数位，空格里是什么数位？',view:h=>`<div class="pvcards">${[...s].map((c,i)=>`<span class="pvc"><b>${c}</b><i class="pa${i===slot?' q':''}" style="${p1kD(i,.2)}">${i===slot?'?':PVN[i]}</i></span>`).join('')}</div>`+(h?p1kHint('从右边数起：个位、十位、百位、千位'):''),ans:PVN[slot],
    opts:PVN.map(x=>({v:x,l:x})),explain:`1000 从右边数起：个位、十位、百位、千位。空格是 <b>${PVN[slot]}</b>`,sayAns:`空格是${PVN[slot]}`})},
 cmp:L=>{let h,x;do{h=rnd(1,9);x=rnd(1,9)}while(h===x);const place=pick([1,2]),want=place===1?x*10:x,nums=[h*100+x*10,h*100+x,x*100+h*10,x*100+h],ans=place===1?nums[0]:nums[1];
   return p1kQ({title:`哪一个数里的 ${x}，数值是 ${want}？`,say:`哪一个数里的${x}，数值是${want}？`,view:h2=>`<div class="bubbles">${nums.map((v,i)=>`<span class="nbub pa" style="${p1kD(i,.15)}">${v}</span>`).join('')}</div>`+(h2?p1kHint(`数值是 ${want}，${x} 要在${place===1?'十位':'个位'}`):''),ans,
    opts:shuffle(nums).map(v=>({v,l:String(v)})),explain:p1kTable(ans)+`${ans} 的 ${x} 在${place===1?'十位':'个位'}，数值是 <b>${want}</b>`,sayAns:`${ans}里的${x}，数值是${want}`})}
};
const P1KL={1:['dom','star','skip','read','read','blocks'],2:['line','read','place','value','which1','abacus','skip'],3:['line','abacus','order','cmp','value','read','which1']};
const p1kGen=L=>P1KT[pick(P1KL[L]||P1KL[1])](L);
/* ---- 🎬 动画课 on the game page ---- */
let P1KI=0;
const P1KS=[
 {t:'数骨牌',say:'这里有十排骨牌，每排一百个。我们一起数：100、200、300、400、500、600、700、800、900、1000。一共有一千个骨牌！',
  html:()=>p1kDom(10,true,.55),txt:'每排 100 个，有 10 排。一百一百地数：100、200……<b>1000</b>，共有 <b>1000</b> 个骨牌。'},
 {t:'数纸星星',say:'一个大方块是一百颗纸星星，一条是十颗。100、110、120、130。有一百三十颗纸星星。200 读作二百。',
  html:()=>p1kStars(1,3,0,true,.7),txt:'100、110、120、130：有 <b>一百三十</b> 颗纸星星。'},
 {t:'数线',say:'数线上每一小格是十。橙色箭头指着150，一百五十。蓝色箭头指着360，三百六十。绿色箭头指着470，四百七十。',
  html:()=>p1kLine(100,[{v:150,c:'var(--dm4)',lab:'150 一百五十'},{v:360,c:'var(--dm2)',lab:'360 三百六十'},{v:470,c:'var(--dm3)',lab:'470 四百七十'}],1.4),txt:'每一小格是 10。箭头指着 150、360、470。'},
 {t:'读数字',say:'458，读作四百五十八。173，读作一百七十三。602，读作六百零二。中间的0，要读零。',
  html:()=>`<div class="readrows">${[458,173,602].map((n,i)=>`<div class="pa" style="${p1kD(i,1.2)}"><b>${n}</b> <span class="zhnum">${zhNum(n).replace('零','<em>零</em>')}</span></div>`).join('')}</div>`,txt:'中间的 0 要读「<b>零</b>」：602 读作六百零二。'},
 {t:'数位',say:'一个数从右边数起：个位、十位、百位、千位。1000有四个数位，1在千位。算盘上也是一样。',
  html:()=>`<div class="row2"><div class="pvcards">${[...'1000'].map((c,i)=>`<span class="pvc"><b>${c}</b><i class="pa drop" style="${p1kD(3-i,.6)}">${PVN[i]}</i></span>`).join('')}</div>${p1kAbacus(1000,4,true)}</div>`,txt:'从右边数起：<b>个位、十位、百位、千位</b>。'},
 {t:'数位和数值',say:'463的每个数字都有自己的数位和数值。4在百位，数值是400。6在十位，有6个十，数值是60。3在个位，有3个一，数值是3。',
  html:()=>`${p1kFace('463',-1,.2)}<div class="pvrows">${[[4,'百位',400,[4,0,0]],[6,'十位',60,[0,6,0]],[3,'个位',3,[0,0,3]]].map(([d,nm,v,b],i)=>`<div class="pa" style="${p1kD(i*4+2,.5)}"><span class="dch g${i+1} sm">${d}</span><span>${nm}，数值 <b>${v}</b></span>${p1kBase(b[0],b[1],b[2],0)}</div>`).join('')}</div>`,txt:'4 → <b>400</b>　6 → <b>60</b>　3 → <b>3</b>'},
 {t:'0 的数值',say:'850的5在十位，数值是50，0在个位，数值是0。把5和0互换位置，就变成805。0在十位，数值还是0。5在个位，数值是5。0不管在哪一位，数值都是0。',
  html:()=>`<div class="row2"><div>${p1kFace('850',-1,.1)}${p1kTable(850)}</div><div class="pa" style="--d:2.5s"><div class="dface"><span class="dch g1"><i class="eyes"><b></b><b></b></i>8</span><span class="dch g3 pa swap" style="--dx:-1.1em;--d:3s"><i class="eyes"><b></b><b></b></i>0</span><span class="dch g2 pa swap" style="--dx:1.1em;--d:3s"><i class="eyes"><b></b><b></b></i>5</span></div>${p1kTable(805)}</div></div>`,txt:'5 和 0 互换位置：850 → 805。<b>0 不管在哪一位，数值都是 0。</b>'},
 {t:'练一练',say:'106、1000、319、281里都有1，可是数值不一样。106的1在百位，是100。1000的1在千位，是1000。319的1在十位，是10。281的1在个位，是1。',
  html:()=>`<div class="ones4">${[[106,0,100],[1000,0,1000],[319,1,10],[281,2,1]].map(([n,i,v],k)=>`<div class="pa" style="${p1kD(k,1.5)}"><span class="n">${String(n).split('').map((c,j)=>j===i?`<em>${c}</em>`:c).join('')}</span><small>1 = <b>${v}</b></small></div>`).join('')}</div>`,txt:'四个 1 的数值不一样：<b>100、1000、10、1</b>。'}
];
function p1kLesson(){const i=Math.min(P1KI,P1KS.length-1),sc=P1KS[i],last=i===P1KS.length-1;
  return`<div class="panel lesson" style="margin-top:18px"><h2>🎬 动画课：1000 以内的整数</h2>
  <div class="lesbar"><b>${i+1} / ${P1KS.length}　${sc.t}</b><span class="lesdots">${P1KS.map((x,k)=>`<button class="${k===i?'on':''}" data-act="p1k" data-v="${k}" aria-label="第 ${k+1} 步：${x.t}"></button>`).join('')}</span></div>
  <div class="lesstage p1k an">${sc.html()}</div>
  <p class="lestxt">🐼 ${sc.txt}</p>
  <div class="lesnav"><button class="btn" data-act="p1k" data-v="prev" ${i?'':'disabled'}>◀ 上一步</button><button class="btn" data-act="p1k" data-v="say">🔊 再看一次</button><button class="btn sun" data-act="p1k" data-v="${last?'0':'next'}">${last?'🔁 从头看':'下一步 ▶'}</button></div></div>`}
function p1kAct(v){const n=P1KS.length;if(v==='next')P1KI=Math.min(n-1,P1KI+1);else if(v==='prev')P1KI=Math.max(0,P1KI-1);else if(v!=='say'){const k=+v;if(!(k>=0&&k<n))return;P1KI=k}
  render();speak(P1KS[P1KI].say,'zh')}
