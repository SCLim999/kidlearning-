/* 二年级数学 第 1 单元（续）: 估算 (est3) and 十位和百位近似值 (round3) — loaded after numseq1k.js (adds to MG and N1KLES).
   Textbook pages 32–33 (估算: 多于还是少于, 大约有多少; 一罐珠子占了一半 → 大约 400 颗) and 36–39
   (近似值: 628 在 620 和 630 之间 → 630; 看个位数; 274 → 270; 四舍五入法: 小于 5 不进位, 5 或大于 5 进位; 百位近似值 628 → 600, 650 → 700, 274 → 300). */
const E1KC=['#E53935','#FDD835','#43A047','#1E88E5','#8E24AA','#FB8C00'];
/* a jar filled with `rows` rows of beads (6 per row, at most 12 rows) */
const e1kJar=(rows,top,sub)=>`<div class="jarw"><svg class="jar" viewBox="0 0 80 112" role="img" aria-label="罐子"><rect x="8" y="10" width="64" height="98" rx="9" fill="#F3F8FF" stroke="#607D8B" stroke-width="3"/><rect x="6" y="3" width="68" height="9" rx="3" fill="#90A4AE" stroke="#546E7A" stroke-width="2"/>${Array.from({length:rows},(_,r)=>`<g class="pa" style="${p1kD(r,.09)}">${Array.from({length:6},(_,i)=>`<ellipse cx="${(17+i*9.2+(r%2)*3).toFixed(1)}" cy="${(102-r*7.6).toFixed(1)}" rx="4.3" ry="3.2" fill="${E1KC[(i+r*2)%6]}" stroke="#333" stroke-width=".6"/>`).join('')}</g>`).join('')}</svg><b>${top}</b>${sub?`<small>${sub}</small>`:''}</div>`;
/* a stack of paper: `units` slabs */
const e1kStack=(units,top,sub)=>`<div class="jarw"><svg class="stk" viewBox="0 0 80 ${units*10+22}" role="img" aria-label="一叠纸">${Array.from({length:units},(_,r)=>`<g class="pa" style="${p1kD(r,.12)}"><rect x="10" y="${(units-1-r)*10+14}" width="56" height="9" rx="1.5" fill="${['#64B5F6','#81C784','#FFD54F','#E57373','#BA68C8','#4DB6AC','#FF8A65','#A1887F'][r%8]}" stroke="#2A2F6B" stroke-width="1.4"/><path d="M66 ${(units-1-r)*10+14} l8 -5 v9 l-8 5z" fill="rgba(0,0,0,.18)" stroke="#2A2F6B" stroke-width="1"/></g>`).join('')}</svg><b>${top}</b>${sub?`<small>${sub}</small>`:''}</div>`;
const E1KT={
 cup:L=>{const a=rnd(4,8),far=L===1?rnd(3,5):rnd(1,2),up=Math.random()<.5,b=Math.max(1,Math.min(12,up?a+far:a-far)),ref=a*25+rnd(-2,2)*5,more=b>a;
   return p1kQ({title:`左边罐子里有 ${ref} 个。右边罐子里的数目，是多于还是少于 ${ref} 个？`,say:`左边罐子里有${ref}个。右边罐子里的数目，是多于还是少于${ref}个？`,view:h=>`<div class="jars">${e1kJar(a,ref+' 个')}${e1kJar(b,'？')}</div>`+(h?p1kHint('两个罐子一样大，装得越高，数目越多'):''),ans:more?'多于':'少于',
    opts:['多于','少于'].map(v=>({v,l:v+(v==='多于'?' >':' <')})),explain:`右边${more?'装得比左边高':'装得比左边矮'}，所以比 ${ref} 个<b>${more?'多':'少'}</b>，是${more?'多于':'少于'} ${ref} 个。`,sayAns:more?'多于':'少于'})},
 jar:L=>{const u=L===3?pick([25,25,75]):50,a=pick(L===1?[2,4,6]:[2,3,4,6]),b=L===1?a*2:rnd(2,12);const bb=b===a?(a>6?a-1:a+1):b,N=a*u,ans=bb*u;
   return p1kQ({title:`左边罐子有 ${N} 颗珠子。右边罐子大约有多少颗？`,say:`左边罐子有${N}颗珠子。右边罐子大约有多少颗？`,view:h=>`<div class="jars">${e1kJar(a,N+' 颗')}${e1kJar(bb,'？')}</div>`+(h?p1kHint(`左边 ${a} 行是 ${N} 颗，一行大约 ${u} 颗。右边有 ${bb} 行`):''),ans,opts:nearOpts(ans,u,12*u,[u,u*2,u*3]),
    explain:`一行大约 ${N} ÷ ${a} = ${u} 颗，右边 ${bb} 行：${bb} × ${u} = <b>${ans}</b>，大约有 ${ans} 颗。`,sayAns:`大约有${ans}颗`})},
 stack:L=>{const u=L===3?pick([25,50,100]):50,a=L===1?pick([2,4]):rnd(2,4);let b=L===1?(Math.random()<.5?a*2:a/2):rnd(1,8);if(b===a)b=a+1;const N=a*u,ans=b*u;
   return p1kQ({title:`蓝色那叠纸有 ${N} 张。另一叠大约有多少张纸？`,say:`蓝色那叠纸有${N}张。另一叠大约有多少张纸？`,view:h=>`<div class="jars">${e1kStack(a,N+' 张')}${e1kStack(b,'？')}</div>`+(h?p1kHint(`一格是 ${N} ÷ ${a} = ${u} 张，数一数另一叠有几格`):''),ans,opts:nearOpts(ans,u,1000,[u,u*2,u*3]),
    explain:`一格 ${u} 张，另一叠有 ${b} 格：${b} × ${u} = <b>${ans}</b>，大约有 ${ans} 张。`,sayAns:`大约有${ans}张`})}
};
const E1KL={1:['cup','cup','stack','jar'],2:['jar','stack','cup','jar'],3:['jar','stack','jar','cup']};
/* ---- 近似值 ---- */
const r1k=(n,u)=>Math.round(n/u)*u;
/* a number line from lo to hi with the middle marked and an arrow at n */
function r1kRange(lo,hi,n,near){const X=v=>(24+(v-lo)*(292/(hi-lo))).toFixed(1),mid=(lo+hi)/2;
  const tk=v=>`<line x1="${X(v)}" x2="${X(v)}" y1="50" y2="68" stroke="var(--ink)" stroke-width="2.4"/><text x="${X(v)}" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">${v}</text>`;
  return`<svg class="nline" viewBox="0 0 340 96" role="img" aria-label="${n} 在 ${lo} 和 ${hi} 之间"><path d="M14 59 H326" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>${tk(lo)}${tk(mid)}${tk(hi)}${near!=null?`<circle class="pa" style="${p1kD(3,.5)}" cx="${X(near)}" cy="59" r="15" fill="none" stroke="var(--good)" stroke-width="3.5"/>`:''}<g class="pa drop" style="${p1kD(1,.4)}"><path d="M${X(n)-7} 10 h14 v9 h6 l-13 14 l-13 -14 h6z" fill="var(--dm4)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><text x="${X(n)}" y="8" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">${n}</text></g></svg>`}
const r1kNum=(unit,L)=>{let n;do{n=rnd(101,unit===10?999:990);const d=unit===10?n%10:Math.floor(n/10)%10;if(unit===100&&n%100===0)continue;if(unit===10&&n%10===0)continue;if(L===1&&d===5)continue;if(L===1&&unit===10&&n%10===0)continue;if(L===1&&Math.floor(n/100)!==Math.floor(r1k(n,unit)/100)&&unit===10&&Math.random()<.8)continue;if(L===3&&Math.random()<.5&&(unit===10?(n%100<90||n%10<5):(n<850||Math.floor(n/10)%10<5)))continue;break}while(true);return n};
const r1kWhy=(n,unit)=>{const d=unit===10?n%10:Math.floor(n/10)%10,lo=Math.floor(n/unit)*unit,nm=unit===10?'个位':'十位';return`${nm}数是 ${d}，${d>=5?'5 或大于 5，进位':'小于 5，不进位'}。${n} 的${unit===10?'十':'百'}位近似值是 <b>${r1k(n,unit)}</b>。`};
const R1KT={
 near10:L=>{const n=r1kNum(10,L),ans=r1k(n,10),lo=Math.floor(n/10)*10,hi=lo+10;
   return p1kQ({title:`${n} 的十位近似值是多少？`,say:`${n}的十位近似值是多少？`,view:h=>r1kRange(lo,hi,n)+(h?p1kHint(`${n} 在 ${lo} 和 ${hi} 之间，看个位数 ${n%10}：小于 5 不进位，5 或大于 5 进位`):''),ans,opts:p1kOpts(ans,[lo,hi,lo-10,hi+10,Math.floor(n/100)*100].filter(v=>v>=0&&v<=1000),k=>ans+(ans<980?k*10:-k*10)).map(v=>({v,l:String(v)})),
    explain:r1kRange(lo,hi,n,ans)+r1kWhy(n,10),sayAns:`十位近似值是${ans}`})},
 near100:L=>{const n=r1kNum(100,L),ans=r1k(n,100),lo=Math.floor(n/100)*100,hi=lo+100;
   return p1kQ({title:`${n} 的百位近似值是多少？`,say:`${n}的百位近似值是多少？`,view:h=>r1kRange(lo,hi,n)+(h?p1kHint(`${n} 在 ${lo} 和 ${hi} 之间，看十位数 ${Math.floor(n/10)%10}：小于 5 不进位，5 或大于 5 进位`):''),ans,opts:p1kOpts(ans,[lo,hi,lo-100,hi+100,Math.round(n/10)*10].filter(v=>v>=0&&v<=1000),k=>ans+(ans<900?k*100:-k*100)).map(v=>({v,l:String(v)})),
    explain:r1kRange(lo,hi,n,ans)+r1kWhy(n,100),sayAns:`百位近似值是${ans}`})},
 carry:L=>{const ten=Math.random()<.5,n=r1kNum(ten?10:100,L===1?1:2),d=ten?n%10:Math.floor(n/10)%10,idx=ten?2:1,yes=d>=5;
   return p1kQ({title:`求${ten?'十':'百'}位近似值：看${ten?'个':'十'}位的 ${d}，要进位吗？`,say:`求${ten?'十':'百'}位近似值，看${ten?'个':'十'}位的${d}，要进位吗？`,view:h=>p1kFace(String(n),idx)+(h?p1kHint('小于 5，不进位；5 或大于 5，进位'):''),ans:yes?'要进位':'不进位',
    opts:['不进位','要进位'].map(v=>({v,l:v})),explain:`${d} ${d>=5?'是 5 或大于 5':'小于 5'}，${yes?'进位':'不进位'}：${n} → <b>${r1k(n,ten?10:100)}</b>`,sayAns:yes?'要进位':'不进位'})},
 bet:L=>{const ten=L===1||Math.random()<.5,u=ten?10:100,n=r1kNum(u,2),lo=Math.floor(n/u)*u,hi=lo+u,ans=`${lo} 和 ${hi}`,vs=p1kOpts(ans,[`${lo-u} 和 ${lo}`,`${hi} 和 ${hi+u}`,`${lo-u} 和 ${hi}`,`${lo} 和 ${hi+u}`],k=>`${lo+k*u} 和 ${hi+k*u}`);
   return p1kQ({title:`${n} 在哪两个整${ten?'十':'百'}数之间？`,say:`${n}在哪两个整${ten?'十':'百'}数之间？`,view:h=>r1kRange(lo,hi,n)+(h?p1kHint(`${ten?'十':'百'}位不变，比 ${n} 小的整${ten?'十':'百'}数在左边，比 ${n} 大的在右边`):''),ans,opts:vs.map(v=>({v,l:`<span class="zhopt">${v}</span>`})),
    explain:r1kRange(lo,hi,n)+`${n} 在 <b>${lo}</b> 和 <b>${hi}</b> 之间`,sayAns:`在${lo}和${hi}之间`})}
};
const R1KL={1:['bet','near10','carry','near10'],2:['near10','near100','carry','bet','near100'],3:['near10','near100','near10','near100','carry']};
/* ---- 🎬 动画课 ---- */
const rDigits=(n,hot)=>[...String(n)].map((c,i)=>i===hot?`<u>${c}</u>`:c).join('');
const rRow=(n,hot,to,why,k)=>`<div class="rrow pa" style="${p1kD(k,1.4)}"><span class="rn">${rDigits(n,hot)}</span><span class="ra">⇨</span><b class="rt">${to}</b><em>${why}</em></div>`;
Object.assign(N1KLES,{
 est3:{title:'估算',steps:[
  {t:'估一估',say:'估算，就是大约有多少。左边罐子有二百颗珠子，占了罐子的一半。右边是整个罐子，大约有四百颗珠子。',html:()=>`<div class="jars">${e1kJar(6,'200 颗')}${e1kJar(12,'大约 400 颗')}</div>`,txt:'200 颗占了罐子的一半，整罐大约有 <b>400</b> 颗。'},
  {t:'大约有多少张纸？',say:'蓝色这叠纸有三百张，绿色大约是蓝色的三分之二，大约二百张，黄色大约是蓝色的一倍半，大约四百五十张。',html:()=>`<div class="jars">${e1kStack(3,'300 张')}${e1kStack(2,'大约 200 张')}${e1kStack(5,'大约 500 张')}</div>`,txt:'一格是 100 张。2 格大约 <b>200</b> 张，5 格大约 <b>500</b> 张。'},
  {t:'多于还是少于',say:'左边罐子里有二百二十五个。右边的罐子装得比较高，所以多于二百二十五个。装得比较矮，就少于二百二十五个。',html:()=>`<div class="jars">${e1kJar(6,'225 个')}${e1kJar(9,'多于 225 个')}${e1kJar(3,'少于 225 个')}</div>`,txt:'装得比较高，<b>多于</b> 225 个；装得比较矮，<b>少于</b> 225 个。'}]},
 round3:{title:'十位和百位近似值',steps:[
  {t:'十位近似值',say:'六百二十八，在六百二十和六百三十之间。六百二十八比较接近六百三十，所以六百二十八的十位近似值是六百三十。',html:()=>r1kRange(620,630,628,630),txt:'628 在 620 和 630 之间，比较接近 630。628 的十位近似值是 <b>630</b>。'},
  {t:'274 和 625',say:'二百七十四，在二百七十和二百八十之间。比较接近二百七十，所以十位近似值是二百七十。六百二十五，正好在中间，要进位，是六百三十。',html:()=>r1kRange(270,280,274,270)+r1kRange(620,630,625,630),txt:'274 → <b>270</b>。625 正好在中间，进位，是 <b>630</b>。'},
  {t:'四舍五入法：看个位数',say:'四舍五入法，看个位数。二百七十四，个位是四，小于五，不进位，二百七十。六百二十五，五或大于五，进位，六百三十。六百二十八，也是进位，六百三十。',html:()=>rRow(274,2,270,'小于 5，不进位',0)+rRow(625,2,630,'5 或大于 5，进位',1)+rRow(628,2,630,'5 或大于 5，进位',2),txt:'看<b>个位数</b>：小于 5 不进位；5 或大于 5 进位。'},
  {t:'百位近似值：看十位数',say:'求百位近似值，看十位数。六百二十八，十位是二，小于五，不进位，六百。六百五十，十位是五，进位，七百。二百七十四，十位是七，进位，三百。',html:()=>rRow(628,1,600,'小于 5，不进位',0)+rRow(650,1,700,'5 或大于 5，进位',1)+rRow(274,1,300,'5 或大于 5，进位',2),txt:'看<b>十位数</b>：628 → <b>600</b>，650 → <b>700</b>，274 → <b>300</b>。'},
  {t:'496 的近似值',say:'四百九十六的十位近似值是多少？个位是六，大于五，进位，九个十加一个十，是十个十，再进位，所以是五百。',html:()=>r1kRange(490,500,496,500)+rRow(496,2,500,'个位 6 大于 5，进位',0),txt:'个位 6 大于 5，进位：490 → 500。496 的十位近似值是 <b>500</b>。'}]}});
MG.est3={yr:2,zh:'估算',e:'🫙',hue:'#FFE0A3',d:'大约有多少？多于还是少于？',l1:'多于还是少于，一半和一倍',l2:'数一数行数，大约有多少',l3:'更不整齐的数',how:'估算就是「大约有多少」，不用一个一个数。先看一份有多少（比如这罐是一半，有 200 颗），再想想整罐是几份，就能估出大约有多少。装得比较高的，数目比较多；比较矮的，数目比较少。',extra:()=>n1kLesson('est3'),gen:L=>n1kGen(E1KT,E1KL,L)};
MG.round3={yr:2,zh:'十位和百位近似值',e:'🎯',hue:'#FFC9C9',d:'四舍五入：接近哪个整十、整百数',l1:'在哪两个整十数之间，看个位数',l2:'十位和百位近似值',l3:'接近 1000 的数、要不要进位',how:'近似值就是「差不多是多少」。求十位近似值，看<b>个位数</b>；求百位近似值，看<b>十位数</b>。小于 5，不进位（四舍）；5 或大于 5，进位（五入）。628 的十位近似值是 630，百位近似值是 600。',extra:()=>n1kLesson('round3'),gen:L=>n1kGen(R1KT,R1KL,L)};
