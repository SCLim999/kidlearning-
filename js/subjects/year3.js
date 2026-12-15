/* ---------- 三年级 Year 3 games (KSSR SJKC Year 3), all marked yr:3 ----------
   数学 added to MG: num10k, addsub4, mul3, div3, frac3, money3, time3, unit3
   科学 added to SG: skel, diet, acid, solar, measure3, react3
   华文 added to CG: kanzi3, tingzi3, pinyin3, ciyu3 (characters in HZ3, data/year3.js)
   Loaded after chinese.js: uses nearOpts, colCalc, fracSvg, zhNum/ZHD, qPick, qNext, lab, hzOpts, toneVars. */

/* ---- helpers ---- */
function zh4(n){if(n===10000)return'一万';const q=Math.floor(n/1000),r=n%1000;if(!q)return zhNum(r);let s=ZHD[q]+'千';if(!r)return s;
  if(r<100)return s+'零'+(r>=10&&r<20?'一':'')+zhNum(r);return s+zhNum(r)}
const PLC=['个位','十位','百位','千位'];
const y3big=t=>`<div style="font-size:64px;font-weight:800;letter-spacing:4px;line-height:1.2">${t}</div>`;
const y3hint=(h,t)=>h?`<div class="hintbox">💡 ${t}</div>`:'';
const rm=c=>'RM '+(c/100).toFixed(2), rmSay=c=>Math.floor(c/100)+'令吉'+(c%100?(c%100)+'仙':'');
const hm=m=>((m>=60?Math.floor(m/60)+' 小时 ':'')+(m%60||m<60?(m%60)+' 分钟':'')).trim();
function y3grid(cols,rows,on,col){let g='';const s=24;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)g+=`<rect x="${c*s+2}" y="${r*s+2}" width="${s}" height="${s}" fill="${on(c,r)?col||'var(--sky)':'#fff'}" stroke="#2A2F6B" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${cols*s+4} ${rows*s+4}" width="${Math.min(300,cols*s*1.3)}" role="img" aria-label="方格">${g}</svg>`}
/* fraction text like 2/4 drawn stacked */
const fr=(a,b)=>`<span class="y3fr"><b>${a}</b><i></i><b>${b}</b></span>`;

/* ================= 数学 ================= */
Object.assign(MG,{
 num10k:{yr:3,zh:'10000 以内的整数',e:'🔢',hue:'#B5DCFF',d:'读数、数位、近似值',l1:'读数和写数',l2:'数位和数值',l3:'近似值和比较',
  how:'四位数从左到右是：千位、百位、十位、个位。3 528 读作「三千五百二十八」：3 个千、5 个百、2 个十、8 个一。中间有 0 要读「零」，像 3 050 读作「三千零五十」。',
  gen:L=>{if(L===1){const n=rnd(1000,9999);if(Math.random()<0.5){const os=nearOpts(n,1000,9999,[1000,100,10,9,90,900]);
      return{title:'这个数怎么读？',say:'这个数怎么读？',html:h=>y3big(n)+y3hint(h,'从千位开始读：'+PLC.slice().reverse().join('、')),ans:n,opts:os.map(o=>({v:o.v,l:zh4(o.v)})),explain:`${n} 读作「<b>${zh4(n)}</b>」。`,sayAns:zh4(n)}}
     const os=nearOpts(n,1000,9999,[1000,100,10,90,900]);return{title:`「${zh4(n)}」怎么写？`,say:zh4(n)+'，怎么写？',html:h=>`<div style="font-size:34px;font-weight:800">${zh4(n)}</div>`+y3hint(h,'几千就在千位写几，没有的位写 0'),ans:n,opts:os,explain:`「${zh4(n)}」写作 <b>${n}</b>。`,sayAns:String(n)}}
   if(L===2){let n,i,d;do{n=rnd(1000,9999);i=rnd(0,3);d=Math.floor(n/10**i)%10}while(!d);const ds=String(n).split('');
     if(Math.random()<0.5){const v=d*10**i;return{title:`${n} 里的数字 ${d} 代表多少？`,say:`${n}里的数字${d}，代表多少？`,html:h=>y3big(ds.map((c,j)=>j===3-i?`<u style="color:var(--pink)">${c}</u>`:c).join(''))+y3hint(h,`${d} 在${PLC[i]}`),ans:v,
       opts:shuffle([d,d*10,d*100,d*1000]).map(x=>({v:x,l:String(x)})),explain:`${d} 在<b>${PLC[i]}</b>，所以代表 <b>${v}</b>。`,sayAns:String(v)}}
     return{title:`${n} 里的数字 ${d} 在哪一位？`,say:`${n}里的数字${d}在哪一位？`,html:h=>y3big(ds.map((c,j)=>j===3-i?`<u style="color:var(--pink)">${c}</u>`:c).join(''))+y3hint(h,'从右边数：个位、十位、百位、千位'),ans:PLC[i],
       opts:PLC.map(p=>({v:p,l:p})),explain:`从右边数第 ${i+1} 个是<b>${PLC[i]}</b>。`,sayAns:PLC[i]}}
   if(Math.random()<0.5){const n=rnd(1001,9499),a=Math.round(n/1000)*1000;if(n%1000===500)return MG.num10k.gen(3);
     return{title:`${n} 的近似值（千位）是多少？`,say:`${n}的千位近似值是多少？`,html:h=>y3big(n)+y3hint(h,`看百位：${Math.floor(n/100)%10}。小于 5 就舍去，5 或以上就进一`),ans:a,
      opts:shuffle([...new Set([a,a-1000,a+1000,Math.floor(n/100)*100,a+2000,a-2000])].filter(x=>x>0&&x<=10000).slice(0,4)).map(x=>({v:x,l:String(x)})),explain:`百位是 ${Math.floor(n/100)%10}，${Math.floor(n/100)%10<5?'小于 5，舍去':'5 或以上，进一'}：${n} ≈ <b>${a}</b>。`,sayAns:String(a)}}
   const base=rnd(1,9)*1000+rnd(0,9)*100,ns=shuffle([...new Set([base+rnd(0,99),base+rnd(0,99),base+rnd(100,199),base-rnd(1,99)])]).filter(x=>x>=1000&&x<=9999);
   while(ns.length<4)ns.push(ns[0]+ns.length*11);const big=Math.random()<0.5,a=big?Math.max(...ns):Math.min(...ns);
   return{title:`哪一个数${big?'最大':'最小'}？`,say:`哪一个数${big?'最大':'最小'}？`,html:h=>'<div style="font-size:60px">⚖️</div>'+y3hint(h,'先比千位，一样就比百位，再比十位'),ans:a,opts:ns.map(x=>({v:x,l:String(x)})),
    explain:`从${big?'大到小':'小到大'}：${ns.slice().sort((x,y)=>big?y-x:x-y).join('、')}。${big?'最大':'最小'}是 <b>${a}</b>。`,sayAns:String(a)}}},
 addsub4:{yr:3,fig:'add',zh:'加减法 10000 以内',e:'🧮',hue:'#93E3BE',d:'四位数直式加减',l1:'不用进位 / 退位',l2:'要进位 / 退位',l3:'应用题',
  how:'把数字对齐：个位对个位、十位对十位、百位对百位、千位对千位。从个位开始算：加法满十进一，减法不够减向前一位借一。',
  gen:L=>{const add=Math.random()<0.5;let a,b;
   if(L===1){if(add){a=rnd(1000,8888);const ad=String(a).split('').map(Number);b=Number(ad.map((v,i)=>rnd(i?0:1,Math.max(i?0:1,9-v))).join(''));if(a+b>9999)b=1000}
     else{a=rnd(2000,9999);const ad=String(a).split('').map(Number);b=Number(ad.map((v,i)=>rnd(0,i?v:Math.max(1,v-1))).join(''));if(b<1)b=1}}
   else{do{a=rnd(1000,8999);b=rnd(100,add?9999-a:a-1)}while(add?String(a+b).length>4||[0,1,2].every(k=>Math.floor(a/10**k)%10+Math.floor(b/10**k)%10<10):[0,1,2].every(k=>Math.floor(a/10**k)%10>=Math.floor(b/10**k)%10))}
   const ans=add?a+b:a-b,op=add?'+':'−';
   if(L===3){const st=add?pick([[`图书馆有 ${a} 本书，又买了 ${b} 本。现在一共有多少本书？`,'📚'],[`果园里有 ${a} 个榴莲和 ${b} 个红毛丹。一共有多少个水果？`,'🍈'],[`一场演唱会卖了 ${a} 张票，第二场卖了 ${b} 张。两场一共卖了多少张？`,'🎫']])
        :pick([[`工厂做了 ${a} 个玩具，卖出了 ${b} 个。还剩下多少个？`,'🧸'],[`学校有 ${a} 本练习簿，派了 ${b} 本给学生。还剩多少本？`,'📒'],[`农场有 ${a} 只鸡，卖了 ${b} 只。还有多少只？`,'🐔']]);
     return{title:st[0],say:st[0],html:h=>`<div style="font-size:60px">${st[1]}</div>`+(h?colCalc(a,b,op,null)+y3hint(h,add?'「一共」用加法':'「剩下」用减法'):''),ans,opts:nearOpts(ans,0,9999,[10,100,1000,1]),
      explain:`${a} ${op} ${b} = <b>${ans}</b>。`,sayAns:`${a}${add?'加':'减'}${b}等于${ans}`}}
   return{title:`${a} ${op} ${b} = ?`,say:`${a}${add?'加':'减'}${b}等于多少？`,html:h=>colCalc(a,b,op,null)+y3hint(h,`从个位开始${add?'加，满十进一':'减，不够减就借一'}。个位：${a%10} ${op} ${b%10}`),ans,opts:nearOpts(ans,0,9999,[10,100,1000,1]),
    explain:`${a} ${op} ${b} = <b>${ans}</b>。`,sayAns:`${a}${add?'加':'减'}${b}等于${ans}`}}},
 mul3:{yr:3,zh:'乘法（三年级）',e:'✖️',hue:'#FFC56B',d:'乘法表 6–9、两位数和三位数乘一位数',l1:'乘法表 6、7、8、9',l2:'两位数 × 一位数',l3:'三位数 × 一位数，× 10/100/1000',
  how:'34 × 6：先把 34 分成 30 和 4。30 × 6 = 180，4 × 6 = 24，180 + 24 = 204。乘 10 就在后面加一个 0，乘 100 加两个 0。',
  gen:L=>{let a,b;if(L===1){a=rnd(6,9);b=rnd(2,10);if(Math.random()<0.5)[a,b]=[b,a]}
   else if(L===2){a=rnd(12,99);b=rnd(2,9)}
   else if(Math.random()<0.35){a=rnd(2,99);b=pick([10,100,1000]);if(a*b>99999)a=rnd(2,9)}
   else{b=rnd(2,9);a=rnd(100,Math.floor(9999/b))}
   const ans=a*b,t=Math.floor(a/10)*10,o=a%10;
   return{title:`${a} × ${b} = ?`,say:`${a}乘${b}等于多少？`,html:h=>(L>1&&b<10?colCalc(a,b,'×',null):y3big(`${a} × ${b}`))+y3hint(h,b>=10?`乘 ${b} 就在 ${a} 后面加 ${String(b).length-1} 个 0`:L===1?`${Math.min(a,b)} 个 ${Math.max(a,b)} 加起来`:`${t} × ${b} = ${t*b}，${o} × ${b} = ${o*b}，再加起来`),
    ans,opts:nearOpts(ans,0,999999,L===1?[a,b,1,2]:[b,10,a,100]),explain:`${a} × ${b} = <b>${ans}</b>。`,sayAns:`${a}乘${b}等于${ans}`}}},
 div3:{yr:3,zh:'除法（三年级）',e:'➗',hue:'#FFB3B3',d:'除 6–9、两位数除法、余数',l1:'除以 6、7、8、9',l2:'两位数 ÷ 一位数',l3:'有余数的除法',
  how:'除法是平分。56 ÷ 7：想一想「7 乘几等于 56？」7 × 8 = 56，所以答案是 8。分不完剩下的叫「余数」，余数一定比除数小。',
  gen:L=>{let d,q,r=0;if(L===1){d=rnd(6,9);q=rnd(2,10)}else if(L===2){d=rnd(2,9);q=rnd(Math.ceil(12/d),Math.floor(99/d))}else{d=rnd(2,9);q=rnd(2,Math.floor(90/d));r=rnd(1,d-1)}
   const n=d*q+r;
   if(!r)return{title:`${n} ÷ ${d} = ?`,say:`${n}除以${d}等于多少？`,html:h=>y3big(`${n} ÷ ${d}`)+y3hint(h,`想一想：${d} × ? = ${n}`),ans:q,opts:nearOpts(q,1,99,[1,2,3,d]),
     explain:`${d} × ${q} = ${n}，所以 ${n} ÷ ${d} = <b>${q}</b>。`,sayAns:`${n}除以${d}等于${q}`};
   const lab3=(a,b)=>`${a} 余 ${b}`,os=new Set([lab3(q,r)]);[[q,r===d-1?r-1:r+1],[q+1,r],[q-1,r],[q,0],[q+1,0]].forEach(([a,b])=>{if(os.size<4&&a>0&&b>=0&&b<d)os.add(lab3(a,b))});
   return{title:`${n} ÷ ${d} = ?`,say:`${n}除以${d}等于多少？`,html:h=>y3big(`${n} ÷ ${d}`)+y3hint(h,`${d} × ${q} = ${d*q}，${n} 还多多少？`),ans:lab3(q,r),opts:shuffle([...os]).map(x=>({v:x,l:x})),
    explain:`${d} × ${q} = ${d*q}，${n} − ${d*q} = ${r}。所以 ${n} ÷ ${d} = <b>${q} 余 ${r}</b>（余数 ${r} 比 ${d} 小）。`,sayAns:`${n}除以${d}等于${q}余${r}`}}},
 frac3:{yr:3,zh:'分数、小数、百分比',e:'🍕',hue:'#FFD1E8',d:'等值分数、十分之几、百分之几',l1:'等值分数',l2:'小数（十分之几）',l3:'百分比',
  how:'把一个东西平分成几份，取其中几份就是分数。1/2 和 2/4 一样多，叫等值分数。10 份里的 3 份 = 3/10 = 0.3。100 份里的 25 份 = 25%。',
  gen:L=>{if(L===1){const [a,b]=pick([[1,2],[1,3],[1,4],[2,3],[3,4],[1,5]]),k=b===5?2:pick([2,3,4].filter(x=>b*x<=12)),A=a*k,B=b*k;
     const wr=shuffle([[A,B+1],[A+1,B],[a,B],[A,b+B],[B,A]].filter(([x,y])=>x<y&&x*b!==a*y&&y<=24)).slice(0,3),os=[[A,B],...wr].map(([x,y])=>({v:x+'/'+y,l:fr(x,y)}));
     return{title:`哪一个分数和 ${a}/${b} 一样大？`,say:`哪一个分数和${b}分之${a}一样大？`,html:h=>`<div style="display:flex;gap:10px;justify-content:center;align-items:center">${fracSvg(b,a)}<span style="font-size:40px">＝</span>${h?fracSvg(B,A):'<span style="font-size:60px">❓</span>'}</div>`+y3hint(h,`分子和分母都乘 ${k}`),
      ans:A+'/'+B,opts:shuffle(os),explain:`${a}/${b} 的分子和分母都乘 ${k}，就是 <b>${A}/${B}</b>。涂色的部分一样多。`,sayAns:`${b}分之${a}等于${B}分之${A}`}}
   if(L===2){const k=rnd(1,9),strip=`<svg viewBox="0 0 304 54" width="300" role="img" aria-label="10 份涂了 ${k} 份">${Array.from({length:10},(_,i)=>`<rect x="${2+i*30}" y="2" width="30" height="50" fill="${i<k?'var(--mint)':'#fff'}" stroke="#2A2F6B" stroke-width="2"/>`).join('')}</svg>`;
     const os=shuffle([...new Set([k,10-k,k===9?8:k+1,k===1?2:k-1])]).slice(0,4).map(x=>({v:'0.'+x,l:'0.'+x}));
     return{title:'涂色的部分是多少？（用小数）',say:'涂色的部分是多少？用小数回答',html:h=>strip+y3hint(h,`10 份涂了 ${k} 份 = ${k}/10`),ans:'0.'+k,opts:os,explain:`10 份里涂了 ${k} 份，就是 ${k}/10 = <b>0.${k}</b>（零点${ZHD[k]}）。`,sayAns:`零点${ZHD[k]}`}}
   const k=pick([10,20,25,30,40,50,60,70,75,80,90]),g=y3grid(10,10,(c,r)=>r*10+c<k,'var(--pink)');
   const os=shuffle([...new Set([k,100-k,k+5,k-5].filter(x=>x>0&&x<100))]).slice(0,4).map(x=>({v:x,l:x+'%'}));
   return{title:'涂色的部分是百分之几？',say:'涂色的部分是百分之几？',html:h=>g+y3hint(h,'一共 100 格，数一数涂了几格（一排 10 格）'),ans:k,opts:os,explain:`100 格里涂了 ${k} 格，就是 <b>${k}%</b>（百分之${zhNum(k)}）。${k===50?'50% 就是一半。':''}`,sayAns:`百分之${zhNum(k)}`}}},
 money3:{yr:3,zh:'钱（三年级）',e:'💵',hue:'#C9E89A',d:'令吉和仙的加减乘',l1:'加一加',l2:'找回多少钱',l3:'买几个要多少钱',
  how:'RM 1 = 100 仙。算钱时，令吉对令吉、仙对仙。找钱 = 付的钱 − 东西的价钱。',
  gen:L=>{const fmt=v=>rm(v);if(L===1){const a=rnd(10,500)*10,b=rnd(10,500)*10,ans=a+b,it=pick([['📕','书'],['🥤','饮料'],['🧸','玩具'],['👟','鞋子']]),it2=pick([['✏️','铅笔盒'],['🍞','面包'],['⚽','球'],['🧢','帽子']]);
     return{title:`${it[1]} ${rm(a)}，${it2[1]} ${rm(b)}。一共多少钱？`,say:`${it[1]}${rmSay(a)}，${it2[1]}${rmSay(b)}，一共多少钱？`,html:h=>`<div style="font-size:60px">${it[0]} ${it2[0]}</div>`+y3hint(h,'仙加仙，满 100 仙就是 RM 1'),ans,opts:nearOpts(ans,10,99999,[10,50,100,1000],fmt),
      explain:`${rm(a)} + ${rm(b)} = <b>${rm(ans)}</b>。`,sayAns:rmSay(ans)}}
   if(L===2){const pay=pick([1000,2000,5000,10000]),p=rnd(10,pay/10-1)*10,ans=pay-p;
     return{title:`你付 ${rm(pay)}，买了 ${rm(p)} 的东西。找回多少钱？`,say:`你付${rmSay(pay)}，买了${rmSay(p)}的东西，找回多少钱？`,html:h=>`<div style="font-size:60px">🛒💵</div>`+y3hint(h,`${rm(pay)} − ${rm(p)}`),ans,opts:nearOpts(ans,10,pay,[10,50,100,1000],fmt),
      explain:`${rm(pay)} − ${rm(p)} = <b>${rm(ans)}</b>。`,sayAns:'找回'+rmSay(ans)}}
   const p=rnd(2,40)*50,n=rnd(2,9),ans=p*n,it=pick([['🍦','雪糕'],['📒','练习簿'],['🍩','甜甜圈'],['🎈','气球']]);
   return{title:`一个${it[1]} ${rm(p)}。买 ${n} 个要多少钱？`,say:`一个${it[1]}${rmSay(p)}，买${n}个要多少钱？`,html:h=>`<div style="font-size:52px">${it[0].repeat(Math.min(n,6))}</div>`+y3hint(h,`${rm(p)} × ${n}，也可以先算 ${p} 仙 × ${n}`),ans,opts:nearOpts(ans,50,99999,[p,50,100,10],fmt),
    explain:`${rm(p)} × ${n} = <b>${rm(ans)}</b>。`,sayAns:rmSay(ans)}}},
 time3:{yr:3,zh:'时间（三年级）',e:'⏳',hue:'#E3D4FF',d:'小时和分钟、天和星期、经过多久',l1:'小时 ↔ 分钟',l2:'天、星期、月、年',l3:'经过了多久',
  how:'1 小时 = 60 分钟，1 天 = 24 小时，1 个星期 = 7 天，1 年 = 12 个月。算经过多久：先数整小时，再数分钟。',
  gen:L=>{if(L===1){if(Math.random()<0.5){const h=rnd(2,9),ans=h*60;return{title:`${h} 小时 = ? 分钟`,say:`${h}小时等于多少分钟？`,html:h2=>'<div style="font-size:60px">⏰</div>'+y3hint(h2,`1 小时 = 60 分钟，${h} × 60`),ans,opts:nearOpts(ans,60,600,[60,10,30]),explain:`${h} × 60 = <b>${ans}</b> 分钟。`,sayAns:ans+'分钟'}}
     const h=rnd(1,4),m=pick([10,15,20,30,40,45,50]),ans=h*60+m;return{title:`${h} 小时 ${m} 分钟 = ? 分钟`,say:`${h}小时${m}分钟等于多少分钟？`,html:h2=>'<div style="font-size:60px">⏱️</div>'+y3hint(h2,`${h} × 60 = ${h*60}，再加 ${m}`),ans,opts:nearOpts(ans,60,400,[60,10,m]),explain:`${h} × 60 + ${m} = <b>${ans}</b> 分钟。`,sayAns:ans+'分钟'}}
   if(L===2){const [u1,u2,k,e]=pick([['个星期','天',7,'📅'],['年','个月',12,'🗓️'],['天','小时',24,'🌞']]),n=rnd(2,u2==='小时'?4:9),ans=n*k;
     return{title:`${n} ${u1} = ? ${u2}`,say:`${n}${u1}等于多少${u2}？`,html:h=>`<div style="font-size:60px">${e}</div>`+y3hint(h,`1 ${u1} = ${k} ${u2}，${n} × ${k}`),ans,opts:nearOpts(ans,1,200,[k,1,2]),explain:`${n} × ${k} = <b>${ans}</b> ${u2}。`,sayAns:ans+u2}}
   const pm=Math.random()<0.5,s=rnd(pm?13:7,pm?16:8)*60+pick([0,15,30,45]),d=rnd(1,2)*60+pick([0,10,15,20,30,45]),e=s+d;
   const t=x=>{const H=Math.floor(x/60),M=x%60;return `${pm?'下午':'上午'} ${H>12?H-12:H}:${String(M).padStart(2,'0')}`};
   const os=new Set([d]);[d+30,d-30,d+60,d-15,d+15].forEach(x=>{if(os.size<4&&x>0)os.add(x)});
   return{title:`从 ${t(s)} 到 ${t(e)}，经过了多久？`,say:`从${t(s)}到${t(e)}，经过了多久？`,html:h=>'<div style="font-size:60px">🕘➡️🕚</div>'+y3hint(h,'先数整小时，再数剩下的分钟'),ans:d,opts:shuffle([...os]).map(x=>({v:x,l:hm(x)})),
    explain:`从 ${t(s)} 到 ${t(e)} 经过了 <b>${hm(d)}</b>。`,sayAns:'经过了'+hm(d).replace(/ /g,'')}}},
 unit3:{yr:3,zh:'长度、质量、容量',e:'📏',hue:'#FFE9A8',d:'mm、cm、m、km，g、kg，ml、l',l1:'选对单位',l2:'单位换算',l3:'混合单位',
  how:'1 cm = 10 mm，1 m = 100 cm，1 km = 1000 m；1 kg = 1000 g；1 l = 1000 ml。小东西用小单位，大东西用大单位。',
  gen:L=>{if(L===1){const it=pick([['🐜','蚂蚁的长度','mm',['mm','cm','m','km']],['✏️','铅笔的长度','cm',['mm','cm','m','km']],['🚪','门的高度','m',['mm','cm','m','km']],['🛣️','从吉隆坡到怡保的距离','km',['mm','cm','m','km']],['🍎','一个苹果的质量','g',['g','kg']],['🍉','一个西瓜的质量','kg',['g','kg']],['🧑','一个小朋友的体重','kg',['g','kg']],['🥄','一汤匙药水','ml',['ml','l']],['🪣','一桶水','l',['ml','l']],['🧃','一盒果汁','ml',['ml','l']]]);
     return{title:`${it[1]}，用什么单位？`,say:`${it[1]}，用什么单位？`,html:h=>`<div style="font-size:80px">${it[0]}</div>`+y3hint(h,'小的东西用小单位，大的东西用大单位'),ans:it[2],opts:it[3].map(u=>({v:u,l:u})),explain:`${it[1]}用 <b>${it[2]}</b>。`,sayAns:it[2]}}
   const cv=pick([['cm','mm',10,'📏'],['m','cm',100,'📐'],['km','m',1000,'🛣️'],['kg','g',1000,'⚖️'],['l','ml',1000,'🧴']]),[U,u,k,e]=cv;
   if(L===2){const n=rnd(2,9),ans=n*k;return{title:`${n} ${U} = ? ${u}`,say:`${n} ${U} 等于多少 ${u}？`,html:h=>`<div style="font-size:60px">${e}</div>`+y3hint(h,`1 ${U} = ${k} ${u}`),ans,opts:shuffle([...new Set([ans,n*10,n*100,n*1000,n])]).slice(0,4).map(x=>({v:x,l:x+' '+u})),
     explain:`1 ${U} = ${k} ${u}，所以 ${n} ${U} = <b>${ans} ${u}</b>。`,sayAns:ans+' '+u}}
   const n=rnd(1,5),m=k===10?rnd(1,9):k===100?rnd(1,19)*5:rnd(1,19)*50,ans=n*k+m;
   return{title:`${n} ${U} ${m} ${u} = ? ${u}`,say:`${n} ${U} ${m} ${u} 等于多少 ${u}？`,html:h=>`<div style="font-size:60px">${e}</div>`+y3hint(h,`${n} ${U} = ${n*k} ${u}，再加 ${m}`),ans,opts:nearOpts(ans,1,99999,[k,m,Math.max(1,k/10)]).map(o=>({v:o.v,l:o.v+' '+u})),
    explain:`${n} ${U} = ${n*k} ${u}，${n*k} + ${m} = <b>${ans} ${u}</b>。`,sayAns:ans+' '+u}}}
});

/* ================= 科学 ================= */
const SKEL=[{q:'哪一种骨骼保护我们的脑？',a:['💀','头骨'],n:[['🦴','肋骨'],['🦵','腿骨'],['✋','手骨']],h:'脑在头里面',w:'头骨像头盔一样保护脑'},
 {q:'哪一种骨骼保护心脏和肺？',a:['🦴','肋骨'],n:[['💀','头骨'],['🦵','腿骨'],['✋','手骨']],h:'心脏和肺在胸口里',w:'肋骨像笼子一样围着心脏和肺'},
 {q:'哪一种骨骼让我们站直，也能弯腰？',a:['🧍','脊椎骨'],n:[['💀','头骨'],['✋','手骨'],['🦴','肋骨']],h:'它在背后，一节一节的',w:'脊椎骨一节一节连起来，可以撑直身体，也可以弯曲'},
 {q:'哪一种骨骼撑起身体，让我们走路和跑步？',a:['🦵','腿骨'],n:[['💀','头骨'],['🦴','肋骨'],['✋','手骨']],h:'走路用什么？',w:'腿骨又长又硬，撑起整个身体'},
 {q:'哪一种骨骼帮我们拿东西、写字？',a:['✋','手骨'],n:[['🦵','腿骨'],['💀','头骨'],['🧍','脊椎骨']],h:'写字用什么？',w:'手有很多小骨头，手指才能灵活地动'},
 {q:'哪一种动物身体里有骨骼？',a:['🐟','鱼'],n:[['🪱','蚯蚓'],['🐌','蜗牛'],['🐙','章鱼']],h:'吃的时候要小心骨头的那一种',w:'鱼身体里有骨头；蚯蚓、蜗牛和章鱼没有骨骼'},
 {q:'骨骼有什么作用？',a:['🦴','支撑身体、保护内脏、帮助活动'],n:[['🍚','消化食物'],['👃','呼吸空气'],['👀','看东西']],h:'想一想：没有骨头，身体会怎样？',w:'骨骼撑起身体，保护里面的器官，和肌肉一起让我们活动'},
 {q:'骨头和骨头连接、可以弯曲的地方叫什么？',a:['🦿','关节'],n:[['💪','肌肉'],['🖐️','皮肤'],['🩸','血液']],h:'膝盖和手肘就是',w:'关节让手肘、膝盖、手指可以弯曲'},
 {q:'大人的身体大约有多少块骨头？',a:['🦴','206 块'],n:[['🦴','12 块'],['🦴','50 块'],['🦴','1000 块']],h:'两百多块',w:'大人约有 206 块骨头；小宝宝的骨头更多，长大后有些会连在一起'},
 {q:'怎样让骨骼更强壮？',a:['🥛','喝牛奶、多运动'],n:[['🍬','多吃糖果'],['📱','整天玩手机'],['🛋️','一直坐着不动']],h:'骨头需要钙和运动',w:'牛奶有钙，运动和晒太阳也让骨头更强壮'}];
const DIET={h:['🌿','草食性'],c:['🍖','肉食性'],o:['🍽️','杂食性']};
const DIETA=[['🐄','牛','h','草'],['🐐','山羊','h','草和树叶'],['🦒','长颈鹿','h','树叶'],['🐇','兔子','h','草和蔬菜'],['🐘','大象','h','草、树叶和水果'],['🦓','斑马','h','草'],['🐼','熊猫','h','竹子'],['🐨','树熊','h','桉树叶'],
 ['🐅','老虎','c','别的动物的肉'],['🦁','狮子','c','别的动物的肉'],['🦅','老鹰','c','小动物和鱼'],['🦈','鲨鱼','c','鱼和海里的动物'],['🐊','鳄鱼','c','鱼和别的动物'],['🐍','蛇','c','老鼠和青蛙'],['🦉','猫头鹰','c','老鼠和小动物'],
 ['🐔','鸡','o','谷物和小虫'],['🐒','猴子','o','水果、树叶和小虫'],['🐻','熊','o','水果、蜂蜜和鱼'],['🐖','猪','o','植物和肉都吃'],['🦆','鸭子','o','水草和小鱼'],['🐀','老鼠','o','种子和小虫'],['🧑','人','o','饭、菜、肉和水果']];
const ACIDS=[['🍋','柠檬汁','a'],['🍶','醋','a'],['🍊','橙汁','a'],['🍅','番茄汁','a'],['🥤','汽水','a'],['🧼','肥皂水','b'],['🪥','牙膏','b'],['🥄','苏打粉水','b'],['🪨','石灰水','b'],['💧','清水','n'],['🧂','盐水','n'],['🍬','糖水','n']];
const ACIDN={a:'酸性',b:'碱性',n:'中性'};
const PLANETS=[['🌑','水星'],['🟡','金星'],['🌍','地球'],['🔴','火星'],['🟠','木星'],['🪐','土星'],['🟢','天王星'],['🔵','海王星']];
const SOLAR=[{q:'太阳是什么？',a:['☀️','一颗恒星'],n:[['🪐','一颗行星'],['🌙','一个卫星'],['☄️','一颗彗星']],h:'它自己会发光发热',w:'太阳是一颗自己会发光的恒星，是太阳系的中心'},
 {q:'哪一颗行星离太阳最近？',a:['🌑','水星'],n:[['🌍','地球'],['🔵','海王星'],['🟠','木星']],h:'排第一的行星',w:'水星离太阳最近'},
 {q:'哪一颗行星最大？',a:['🟠','木星'],n:[['🌍','地球'],['🌑','水星'],['🔴','火星']],h:'它比地球大很多很多倍',w:'木星是太阳系最大的行星'},
 {q:'哪一颗行星有漂亮的光环？',a:['🪐','土星'],n:[['🔴','火星'],['🌍','地球'],['🟡','金星']],h:'它戴着一个圈圈',w:'土星有很明显的光环'},
 {q:'我们住在哪一颗行星上？',a:['🌍','地球'],n:[['🔴','火星'],['🟡','金星'],['🟠','木星']],h:'有水、有空气',w:'地球有空气和水，是我们知道唯一有生物的行星'},
 {q:'哪一颗行星看起来红红的？',a:['🔴','火星'],n:[['🔵','海王星'],['🌍','地球'],['🪐','土星']],h:'名字里有「火」',w:'火星的泥土含铁锈，所以看起来红红的'},
 {q:'哪一颗行星离太阳最远？',a:['🔵','海王星'],n:[['🌑','水星'],['🌍','地球'],['🔴','火星']],h:'排最后的行星',w:'海王星离太阳最远，非常冷'},
 {q:'月球绕着什么转？',a:['🌍','地球'],n:[['🔴','火星'],['🪐','土星'],['⭐','星星']],h:'晚上我们看到它',w:'月球是地球的卫星，绕着地球转'},
 {q:'地球绕着什么转？',a:['☀️','太阳'],n:[['🌙','月球'],['🔴','火星'],['🪐','土星']],h:'太阳系的中心',w:'地球绕着太阳转，转一圈大约是一年'},
 {q:'太阳系有几颗行星？',a:['🪐','8 颗'],n:[['🪐','5 颗'],['🪐','10 颗'],['🪐','12 颗']],h:'水金地火木土天海',w:'太阳系有 8 颗行星：水星、金星、地球、火星、木星、土星、天王星、海王星'}];
const REACT=[{q:'把盆栽放在窗边，几天后它的茎会怎样？',a:['🪟','弯向有光的窗口'],n:[['⬇️','往下弯'],['🔄','转圈圈'],['🛑','停止生长']],h:'植物需要阳光',w:'植物会向着光生长'},
 {q:'植物的根会往哪里长？',a:['⬇️','往下长'],n:[['⬆️','往上长'],['☀️','向着太阳'],['💨','向着风']],h:'根要抓住泥土',w:'根会往下长，向着地心，把植物抓稳'},
 {q:'泥土一边湿一边干，根会往哪一边长？',a:['💧','有水的一边'],n:[['🏜️','干的一边'],['☀️','有太阳的一边'],['🪨','有石头的一边']],h:'根要吸水',w:'根会向着水生长'},
 {q:'用手碰一碰含羞草，它的叶子会怎样？',a:['🌿','合起来'],n:[['🌸','开花'],['📈','变得更大'],['🍂','马上掉光']],h:'它很「害羞」',w:'含羞草被碰到时，叶子会合起来，过一会儿再打开'},
 {q:'牵牛花的茎碰到竹竿会怎样？',a:['🎋','缠着竹竿往上爬'],n:[['✂️','断掉'],['⬇️','往下长'],['🛑','停下来']],h:'它想爬得更高、照到更多阳光',w:'攀缘植物会缠着东西往上爬'},
 {q:'植物需要什么才能生长？',a:['🌱','水、空气和阳光'],n:[['🍬','糖果'],['📺','电视'],['🧊','冰块']],h:'三样东西',w:'植物需要水、空气和阳光才能活和长大'},
 {q:'向日葵的花会向着什么？',a:['☀️','太阳'],n:[['🌙','月亮'],['💧','水'],['🌬️','风']],h:'它的名字有答案',w:'向日葵会向着太阳'}];
Object.assign(SG,{
 skel:{yr:3,zh:'人体骨骼',e:'🦴',hue:'#E9E3D4',d:'头骨、肋骨、脊椎骨',l1:'骨骼保护哪里',l2:'骨骼的作用',how:'骨骼撑起身体、保护里面的器官、和肌肉一起让我们活动。头骨保护脑，肋骨保护心脏和肺，脊椎骨让我们站直。',
  gen:L=>qPick({big:'🦴',...pick(L===1?SKEL.slice(0,6):SKEL)})},
 diet:{yr:3,zh:'动物吃什么',e:'🍖',hue:'#FFD6A5',d:'草食、肉食、杂食',l1:'它是哪一类？',l2:'找出这一类的动物',how:'只吃植物的是草食性动物；吃别的动物的肉的是肉食性动物；植物和肉都吃的是杂食性动物。',
  gen:L=>{if(L===1){const x=pick(DIETA),t=DIET[x[2]];return{title:`${x[1]}是哪一类动物？`,say:`${x[1]}是哪一类动物？`,html:h=>`<div style="font-size:90px;line-height:1.1">${x[0]}</div>`+y3hint(h,`${x[1]}吃${x[3]}`),big:true,ans:x[2],
     opts:Object.keys(DIET).map(k=>({v:k,l:lab(DIET[k][0],DIET[k][1])})),explain:`${x[1]}吃${x[3]}，是<b>${t[1]}</b>动物。`,sayAns:`${x[1]}是${t[1]}动物`}}
   const k=pick(Object.keys(DIET)),a=pick(DIETA.filter(x=>x[2]===k)),ws=shuffle(DIETA.filter(x=>x[2]!==k)).slice(0,3);
   return{title:`哪一种是${DIET[k][1]}动物？`,say:`哪一种是${DIET[k][1]}动物？`,html:h=>`<div style="font-size:70px">${DIET[k][0]}</div>`+y3hint(h,{h:'只吃植物',c:'吃别的动物的肉',o:'植物和肉都吃'}[k]),big:true,ans:a[1],
    opts:shuffle([a,...ws]).map(x=>({v:x[1],l:lab(x[0],x[1])})),explain:`${a[1]}吃${a[3]}，是<b>${DIET[k][1]}</b>动物。`,sayAns:`${a[1]}是${DIET[k][1]}动物`}}},
 acid:{yr:3,zh:'酸和碱',e:'🧪',hue:'#D4F0FF',d:'酸性、碱性、中性和石蕊试纸',l1:'酸性、碱性还是中性',l2:'石蕊试纸变什么颜色',
  how:'酸性的东西尝起来酸酸的，像柠檬汁、醋；碱性的东西摸起来滑滑的，像肥皂水。蓝色石蕊试纸遇到酸会变红；红色石蕊试纸遇到碱会变蓝；中性的东西不会让试纸变色。实验室的东西不可以尝！',
  gen:L=>{const x=pick(ACIDS);if(L===1)return{title:`${x[1]}是酸性、碱性还是中性？`,say:`${x[1]}是酸性、碱性还是中性？`,html:h=>`<div style="font-size:90px;line-height:1.1">${x[0]}</div>`+y3hint(h,'酸酸的是酸性，滑滑的是碱性，都不是就是中性'),big:true,ans:x[2],
     opts:[['a','🍋'],['b','🧼'],['n','💧']].map(([k,e])=>({v:k,l:lab(e,ACIDN[k])})),explain:`${x[1]}是<b>${ACIDN[x[2]]}</b>的。`,sayAns:`${x[1]}是${ACIDN[x[2]]}的`};
   const paper=x[2]==='b'?'红色':x[2]==='a'?'蓝色':pick(['红色','蓝色']),ans=x[2]==='a'?'变红色':x[2]==='b'?'变蓝色':'不变色';
   return{title:`把${paper}石蕊试纸放进${x[1]}，会怎样？`,say:`把${paper}石蕊试纸放进${x[1]}，会怎样？`,html:h=>`<div style="font-size:80px;line-height:1.1">${x[0]}${paper==='红色'?'🟥':'🟦'}</div>`+y3hint(h,`${x[1]}是${ACIDN[x[2]]}的`),big:true,ans,
    opts:[['变红色','🟥'],['变蓝色','🟦'],['不变色','⬜']].map(([v,e])=>({v,l:lab(e,v)})),explain:`${x[1]}是${ACIDN[x[2]]}的，${paper}石蕊试纸<b>${ans}</b>${ans==='不变色'?'':'了'}。`,sayAns:ans}}},
 solar:{yr:3,zh:'太阳系',e:'🪐',hue:'#C9C9FF',d:'太阳、八大行星、月球',l1:'太阳系小知识',l2:'行星的顺序',how:'太阳系的中心是太阳。八大行星从离太阳最近开始是：水星、金星、地球、火星、木星、土星、天王星、海王星。月球绕着地球转。',
  gen:L=>L===1?qPick({big:'🌌',...pick(SOLAR)}):qNext(PLANETS,'行星（从离太阳最近开始）','水金地火木土天海')},
 measure3:{yr:3,zh:'面积和体积',e:'🧊',hue:'#D8F5C8',d:'数方格、数方块',l1:'面积：数方格',l2:'体积：数方块',how:'面积是一个平面有多大，可以数有几个 1 cm × 1 cm 的方格（平方厘米 cm²）。体积是一个东西占多少空间，可以数有几个 1 cm 的小方块（立方厘米 cm³）：每层几个 × 几层。',
  gen:L=>{if(L===1){const w=rnd(2,6),hh=rnd(2,4),cut=Math.random()<0.5&&w>2&&hh>2?[rnd(1,w-1),rnd(1,hh-1)]:null,on=(c,r)=>c<w&&r<hh&&!(cut&&c>=cut[0]&&r<cut[1]),ans=w*hh-(cut?(w-cut[0])*cut[1]:0);
     return{title:'这个图形的面积是多少？',say:'这个图形的面积是多少？每一格是一平方厘米',html:h=>y3grid(8,5,on,'var(--mint)')+'<div class="zh" style="font-size:15px">每一格 = 1 cm²</div>'+y3hint(h,cut?'先算整个长方形，再减去缺的部分':`一排 ${w} 格，有 ${hh} 排`),ans,
      opts:nearOpts(ans,1,40,[1,2,w,hh]).map(o=>({v:o.v,l:o.v+' cm²'})),explain:`数一数有 <b>${ans}</b> 格，面积是 ${ans} cm²。`,sayAns:ans+'平方厘米'}}
   const a=rnd(2,4),b=rnd(2,3),c=rnd(2,3),ans=a*b*c,layer=y3grid(a,b,()=>1,'var(--sun)');
   return{title:`每层 ${a} × ${b} 个小方块，叠了 ${c} 层。体积是多少？`,say:`每层${a}乘${b}个小方块，叠了${c}层，体积是多少？`,html:h=>`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${Array.from({length:c},(_,i)=>`<div>${layer}<div class="zh" style="font-size:14px">第 ${i+1} 层</div></div>`).join('')}</div><div class="zh" style="font-size:15px">每个小方块 = 1 cm³</div>`+y3hint(h,`一层有 ${a*b} 个，${c} 层就是 ${a*b} × ${c}`),ans,
    opts:nearOpts(ans,1,60,[a,b,c,a*b]).map(o=>({v:o.v,l:o.v+' cm³'})),explain:`一层 ${a} × ${b} = ${a*b} 个，${c} 层：${a*b} × ${c} = <b>${ans}</b> cm³。`,sayAns:ans+'立方厘米'}}},
 react3:{yr:3,zh:'植物的反应',e:'🌻',hue:'#FFF0A8',d:'向光、向水、向地、含羞草',l1:'向光和向地',l2:'更多植物反应',how:'植物虽然不会走路，也会对周围有反应：茎向着光长，根向着水和往下长，含羞草被碰到会合起叶子，攀缘植物会缠着东西往上爬。',
  gen:L=>qPick({big:'🌱',...pick(L===1?REACT.slice(0,4):REACT)})}
});

/* ================= 华文 ================= */
const hz3Pool=L=>L===1?HZ3.slice(0,20):HZ3;
const CI3=HZ3.filter((z,i,a)=>z[3].length===2&&a.findIndex(y=>y[3]===z[3])===i);
Object.assign(CG,{
 kanzi3:{yr:3,zh:'看图识字',e:'🖼️',hue:'#FFD1D1',d:'三年级生字',l1:'前 20 个字',l2:'全部 40 个字',how:'看看图片是什么，从四个字里找出对的那一个。按「💡 提示」会出现拼音和词语。',
  gen:L=>{const pool=hz3Pool(L),z=pick(pool);return{title:'这是什么字？',say:'这是什么字？',html:h=>`<div style="font-size:96px;line-height:1.1">${z[2]}</div>`+(h?`<div class="hintbox">💡 拼音：${z[1]}　词语：${z[3]}</div>`:''),big:true,ans:z[0],opts:hzOpts(z,pool),
   explain:`${z[2]} 是「<b>${z[0]}</b>」（${z[1]}），${z[3]}的${z[0]}。`,sayAns:`${z[3]}的${z[0]}`}}},
 tingzi3:{yr:3,zh:'听音选字',e:'👂',hue:'#C9E7FF',d:'三年级生字',l1:'前 20 个字',l2:'全部 40 个字',how:'按「🔊 听题目」，听 Momo 念的是哪一个字，再选出来。按「💡 提示」会出现图片。',
  gen:L=>{const pool=hz3Pool(L),z=pick(pool);return{title:'听一听，是哪一个字？',say:`${z[3]}的${z[0]}`,html:h=>h?`<div class="hintbox">💡 ${z[2]} ${z[1]}</div>`:'<div style="font-size:72px">👂</div>',big:true,ans:z[0],opts:hzOpts(z,pool),
   explain:`是「<b>${z[0]}</b>」（${z[1]}），${z[3]}的${z[0]}。`,sayAns:`${z[3]}的${z[0]}`}}},
 pinyin3:{yr:3,zh:'拼音',e:'🔤',hue:'#E3D4FF',d:'三年级生字的拼音',l1:'选对的拼音',l2:'选对的声调',how:'看字，选出它的拼音。中等关要分辨四个声调：一声 ˉ 平平的，二声 ˊ 往上，三声 ˇ 先下后上，四声 ˋ 往下。',
  gen:L=>{const z=pick(HZ3);let ps;if(L===2&&toneVars(z[1]).length===4)ps=toneVars(z[1]);else{const seen=new Set([z[1]]);ps=[z[1],...shuffle(HZ3).map(x=>x[1]).filter(p=>!seen.has(p)&&seen.add(p)).slice(0,3)]}
   return{title:`「${z[0]}」的拼音是什么？`,say:`${z[3]}的${z[0]}，拼音是什么？`,html:h=>`<div class="hz" style="font-size:96px;line-height:1.1">${z[0]}</div>`+(h?`<div class="hintbox">💡 ${z[2]} ${z[3]}</div>`:''),big:true,ans:z[1],
    opts:shuffle(ps).map(p=>({v:p,l:`<span style="font-size:30px">${p}</span>`})),explain:`「${z[0]}」读 <b>${z[1]}</b>，${z[3]}的${z[0]}。`,sayAns:`${z[3]}的${z[0]}`}}},
 ciyu3:{yr:3,zh:'词语',e:'📚',hue:'#FFE9A8',d:'看图选词语、补字',l1:'看图选词语',l2:'词语少了一个字',how:'两个字合起来变成词语，像「蜜」和「蜂」变成「蜜蜂」。看图选出对的词语，或者找出词语里少了的那个字。',
  gen:L=>{const z=pick(CI3),others=shuffle(CI3.filter(x=>x[3]!==z[3]&&x[2]!==z[2])).slice(0,3);
   if(L===1)return{title:'图里是什么词语？',say:'图里是什么词语？',html:h=>`<div style="font-size:96px;line-height:1.1">${z[2]}</div>`+(h?`<div class="hintbox">💡 这个词语里有「${z[0]}」字</div>`:''),big:true,ans:z[3],opts:shuffle([z,...others]).map(x=>({v:x[3],l:`<span class="hz" style="font-size:44px">${x[3]}</span>`})),
     explain:`${z[2]} 是「<b>${z[3]}</b>」。`,sayAns:z[3]};
   const k=z[3].indexOf(z[0]),blank=z[3].split('').map((c,i)=>i===k?'＿':c).join(''),chars=shuffle([z[0],...shuffle(HZ3.map(x=>x[0]).filter(c=>c!==z[0]&&!z[3].includes(c))).slice(0,3)]);
   return{title:`「${blank}」少了哪一个字？`,say:'这个词语少了哪一个字？',html:h=>`<div style="font-size:80px;line-height:1.1">${z[2]}</div><div class="hz" style="font-size:56px">${blank}</div>`+(h?`<div class="hintbox">💡 拼音：${z[1]}</div>`:''),big:true,ans:z[0],
    opts:chars.map(c=>({v:c,l:`<span class="hz">${c}</span>`})),explain:`${z[2]} 是「<b>${z[3]}</b>」，少了「${z[0]}」。`,sayAns:z[3]}}}
});
