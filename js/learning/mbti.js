/* 🔮 性格小侦探: a playful MBTI-style preference quiz for primary-school children, with a page for parents.
   24 either/or questions (6 for each of E/I, S/N, T/F, J/P) asked as little everyday scenes; the child (or a parent answering for the child)
   taps one of two cards. Result = one of 16 types with an animal nickname, strengths, how to learn, future jobs and a parent guide.
   It is for fun and conversation only (preferences are still growing at this age) — the pages say so.
   Saved per child in S.mbti {d, type, sc{E,I,S,N,T,F,J,P}, by, hist[{d,type,by}]} (sanitized in fixKid). The quiz state lives in memory (MB). */
const MBDIM=[
 {k:'EI',a:'E',b:'I',zh:['外向','内向'],e:['🎉','🌙'],say:['爱热闹，和大家一起玩会充满电','爱安静，一个人或和好朋友在一起会充满电']},
 {k:'SN',a:'S',b:'N',zh:['实在','想象'],e:['🔍','🌈'],say:['相信看到的、摸到的，爱一步一步来','爱想象、爱问「如果……」，点子特别多']},
 {k:'TF',a:'T',b:'F',zh:['讲道理','重感情'],e:['🧠','💗'],say:['做决定先想「对不对、公不公平」','做决定先想「大家开心吗」']},
 {k:'JP',a:'J',b:'P',zh:['有计划','爱自由'],e:['📅','🎈'],say:['喜欢先安排好，做完再轻松玩','喜欢随时看情况，自由自在']}];
/* [dimension, question, [emoji, text] for the 1st letter, [emoji, text] for the 2nd letter] */
const MBQ=[
 [0,'下课了，你比较想……',['🏃','找很多同学一起玩'],['🧩','找一两个好朋友，安静地玩']],
 [1,'听故事的时候，你比较喜欢……',['📷','真实发生的事'],['🧙','魔法、太空、会说话的动物']],
 [2,'朋友吵架了，你会……',['⚖️','先想谁对谁错，讲道理'],['🤗','先关心大家的心情']],
 [3,'出门去玩以前，你喜欢……',['🎒','先把时间和东西都安排好'],['🎲','到了再看，想玩什么就玩什么']],
 [0,'你的生日会，你想要……',['🎂','请好多人，热热闹闹'],['🍰','只请最好的几个朋友']],
 [1,'画图的时候，你比较喜欢……',['🍎','照着看到的东西画'],['🦄','画一个世界上没有的东西']],
 [2,'同学做错事，你会……',['📝','告诉他哪里不对，下次怎么改'],['🫂','安慰他，叫他不要难过']],
 [3,'你的书包和房间……',['📚','整整齐齐，东西都有固定的位置'],['🧸','有一点乱，但是自己找得到']],
 [0,'老师问问题，你会……',['🙋','想到就马上举手说'],['💭','先在心里想好，再说']],
 [1,'玩积木的时候，你会……',['📖','照着说明书一步一步拼'],['🏰','自己乱想，拼出特别的东西']],
 [2,'分点心的时候，你觉得最重要的是……',['🍪','公平，每个人一样多'],['😊','大家都开心']],
 [3,'功课和玩的时间，你会……',['✅','早点做完功课，再放心玩'],['🪁','先玩一玩，快到时间才做']],
 [0,'放假在家，你比较喜欢……',['🚲','出去找朋友，到处玩'],['📺','自己在家看书、画画、玩玩具']],
 [1,'你比较爱问……',['❓','「这是什么？怎么用？」'],['🤔','「如果……会怎么样？为什么会这样？」']],
 [2,'看到别人哭了，你会……',['🛠️','想办法帮他解决问题'],['🧸','先陪着他，抱一抱他']],
 [3,'周末你喜欢……',['🗓️','有一张计划表，知道要做什么'],['🌤️','临时决定，自由自在']],
 [0,'到了新的班级，你会……',['👋','主动跟大家打招呼'],['👀','先看一看，慢慢认识人']],
 [1,'做功课的时候，你喜欢……',['👩‍🏫','用老师教过的好方法'],['💡','试试自己想的新方法']],
 [2,'老师夸奖你，你最高兴听到……',['🌟','「你好聪明，好厉害！」'],['💝','「你好贴心，好友善！」']],
 [3,'明天要穿的衣服，你会……',['👕','前一晚就准备好'],['🧦','明天早上才选']],
 [0,'玩了一整天以后，你觉得……',['⚡','还想继续和大家玩，越玩越有精神'],['🔋','想自己休息一下，慢慢充电']],
 [1,'你比较会注意到……',['🔢','看得见的小细节（颜色、数量）'],['☁️','想到的感觉和联想（它像什么？）']],
 [2,'做决定的时候，你比较听……',['🧠','脑袋（想一想对不对）'],['❤️','心（感觉好不好）']],
 [3,'突然改变了计划，你会……',['😟','有点不舒服，想照原来的']],
].map(q=>q.length===4?q:[...q,['😄','没关系，说不定更好玩']]);
/* 16 types: [emoji, nickname, one-line, [3 strengths], how to learn, parent tip, future jobs] */
const MBT={
 ISTJ:['🐝','认真小蜜蜂','做事认真、守规矩，答应的事一定做到。',['记性好，细心','一步一步把事做完','很可靠，让人放心'],'喜欢有顺序、有清单的学习：先看例子，再一步一步练习，做完打钩最开心。','给他清楚的规矩和时间表；要改变计划时提前告诉他，别太突然。','会计师、工程师、医生、警察、图书管理员'],
 ISFJ:['🐧','暖心小企鹅','细心又体贴，总是默默照顾别人。',['会注意到别人的需要','有耐心，很会合作','记得朋友喜欢什么'],'在安心、被鼓励的环境学得最好；和好朋友一起复习会更有动力。','多称赞他的体贴；他不爱说「不要」，要主动问问他自己想要什么。','护士、老师、医生、社工、兽医'],
 INFJ:['🦌','梦想小鹿','安静又有想法，很懂别人的心情。',['很会听别人说话','有自己的理想','想得深、看得远'],'喜欢有意义的学习：知道「为什么要学」，能和故事、梦想连起来最有劲。','给他安静的时间和空间；多问「你是怎么想的？」，他会慢慢说出心里话。','作家、老师、心理辅导员、艺术家、医生'],
 INTJ:['🦉','策划小猫头鹰','爱动脑筋想办法，做事有自己的计划。',['会想长远的计划','独立，不怕一个人做','想问题又快又深'],'给他一个大目标，让他自己安排怎么达到；他喜欢挑战难题和找规律。','尊重他的想法，多讲道理少下命令；记得也提醒他和朋友分享想法。','科学家、程序员、建筑师、工程师、研究员'],
 ISTP:['🦫','巧手小海狸','爱动手拆拆装装，遇到问题很冷静。',['动手能力强','冷静，不容易慌','很会找出东西怎么运作'],'动手学最快：做实验、做模型、玩积木，比单纯听讲更有效。','给他材料和时间让他动手做；别催他马上说出心里的想法。','机械师、工程师、飞行员、厨师、运动员'],
 ISFP:['🦋','艺术小蝴蝶','温柔、爱美，喜欢大自然和小动物。',['很有艺术感','善良，不爱和人争','懂得享受当下的小美好'],'画画、唱歌、做手工、到户外观察，是他学习的好方法；喜欢轻松不被催的气氛。','多欣赏他的作品；少拿他和别人比较，他会很在意。','设计师、摄影师、音乐家、兽医、花艺师'],
 INFP:['🐰','故事小兔','想象力丰富，心很柔软，爱听爱说故事。',['想象力和创意很棒','很有同情心','认真对待自己相信的事'],'把知识变成故事、画图或角色扮演，他会记得特别牢。','别在他哭或难过时说「这有什么好哭的」；先听，再慢慢聊。','作家、插画家、老师、辅导员、动画师'],
 INTP:['🦊','好奇小狐狸','爱问「为什么」，喜欢研究东西怎么运作。',['好奇心很强','会自己想出道理','解难题很有耐心'],'让他自由地问、自己去查、自己试；有趣的谜题和科学实验最适合他。','认真回答他的「为什么」，不知道就一起查；提醒他也留时间和朋友相处。','科学家、发明家、程序员、研究员、数学家'],
 ESTP:['🐆','冒险小猎豹','行动快、胆子大，爱运动爱挑战。',['反应快，敢尝试','很会随机应变','精力充沛'],'边玩边学、比赛、闯关最有效；坐太久会坐不住，要让他动一动。','给他安全的挑战和运动的机会；做事前提醒他先停一下想一想。','运动员、消防员、飞行员、企业家、销售员'],
 ESFP:['🐬','开心小海豚','热情开朗，爱表演、爱交朋友。',['能让身边的人开心','很会表达感情','敢上台、不怕生'],'小组合作、表演、唱歌、玩游戏的学习最适合他；有人一起学更有劲。','多给他表现的机会；功课要分成小段，做完一段就奖励一下。','演员、歌手、导游、幼儿老师、主持人'],
 ENFP:['🦜','点子小鹦鹉','点子很多，热情又爱新鲜的东西。',['创意无限','很会鼓励别人','对什么都好奇'],'每次换一点新花样：游戏、故事、小组讨论；太重复的练习他会没兴趣。','帮他把点子一个一个做完；提醒他先完成手上的事，再开始新的。','记者、设计师、老师、演员、创业家'],
 ENTP:['🐒','发明小猴子','点子多、反应快，爱讨论也爱问「为什么不……」。',['想法特别，敢想敢试','口才好，爱讨论','很会找出新办法'],'给他开放的问题、辩论、发明和挑战；他喜欢证明「还有别的办法」。','把他的争辩当成思考练习，而不是顶嘴；一起讨论规矩为什么这样定。','发明家、律师、企业家、主持人、工程师'],
 ESTJ:['🦁','队长小狮子','做事有条有理，喜欢带头，很负责任。',['有责任心，说到做到','很会组织、分工','公平，讲规矩'],'喜欢有目标和奖励的学习：定好计划、检查进度、拿到成绩最开心。','让他当小组长或小帮手；也要教他听听别人的感受，不要太急。','经理、校长、警察、军官、法官'],
 ESFJ:['🐶','热心小狗','乐于助人，爱和朋友一起，很关心大家。',['很会照顾别人','爱合作，人缘好','记得大家的生日和喜好'],'和同学一起学、互相教，最有动力；老师和朋友的称赞对他很重要。','多肯定他的付出；教他也要说出自己的需要，不必总是讨好别人。','老师、护士、活动策划、社工、幼儿老师'],
 ENFJ:['🐘','领航小大象','会鼓励人，有爱心，喜欢带着大家一起进步。',['很会鼓励和带领朋友','有爱心，懂别人','表达能力好'],'当小老师教别人、做小组活动、讲故事，他学得最好。','给他带领和帮助别人的机会；提醒他也要照顾自己，不要什么都扛。','老师、辅导员、演讲者、社区领袖、医生'],
 ENTJ:['🐯','指挥小老虎','有目标、敢决定，爱带领大家完成事情。',['有目标，很有决心','很会安排大家的工作','不怕困难'],'给他有挑战的大目标，让他自己订计划和带队；他喜欢赢的感觉。','多问他的想法，让他学会听别人意见；赢和输都要学会好好面对。','企业家、经理、律师、工程师、科学家']
};
/* from the Myers-Briggs summary sheet: the role name of each type and famous people with that type (kid-friendly picks) */
const MBX={ISTJ:['检查员','英国女王伊丽莎白二世'],ISFJ:['守护者','《小妇人》作者路易莎·梅·奥尔科特'],INFJ:['咨询者','甘地、埃莉诺·罗斯福'],INTJ:['发明家','施瓦辛格'],
 ISTP:['工匠、运动员','李小龙、乔丹'],ISFP:['艺术家、作曲家','莫扎特、保罗·麦卡特尼'],INFP:['理想主义者','海伦·凯勒、罗杰斯先生'],INTP:['逻辑学家','爱因斯坦、达尔文、曼德拉'],
 ESTP:['冒险推广者','海明威'],ESFP:['表演者','「魔术师」约翰逊'],ENFP:['激励者','《小美人鱼》的爱丽儿'],ENTP:['策略家、发明家','沃尔特·迪士尼、富兰克林、兔八哥'],
 ESTJ:['监督者','《花生漫画》里的露西'],ESFJ:['促进者','乔治·华盛顿'],ENFJ:['教育者','奥普拉、马丁·路德·金'],ENTJ:['指挥官','拿破仑、撒切尔夫人']};
/* per letter, from the sheet's learning styles, how-to-communicate and weak spots: [learn, talk, grow] */
const MBL={
 E:['外向 E','边说边做、小组一起学、讲给别人听，学得最好；喜欢课堂有互动。','面对面说，强调「要做什么」；让他把想法说出来。','要安静看书、写字时容易坐不住：把功课分成小段，中间让他动一动、说一说。'],
 I:['内向 I','需要自己安静思考的时间；喜欢看书、写字，一对一的指导最有效。','给他时间想好再回答；可以用写的（便条、日记）；别在人多时点名催他。','在班上可能不敢举手：先在家练习说，再慢慢鼓励他在小组里发言。'],
 S:['实在 S','喜欢具体、有顺序、有图有实物的学习；清楚的步骤和例子最有帮助，记性好。','讲得有条理，多用事实、例子和实物。','遇到抽象的想法会觉得难：用生活里的例子来解释。'],
 N:['想象 N','想先知道「为什么」，爱看整体和规律，喜欢创意和解难题。','谈大方向和可能性，细节别一次给太多；给他想办法的空间。','可能没读完题目就作答、不爱照步骤：提醒他读完整题，做完再检查。'],
 T:['讲道理 T','喜欢逻辑和分析，在乎公平，爱解难题。','简短、讲重点、讲道理；让他看到好处和坏处。','说话可能很直接：教他也想想朋友的心情。'],
 F:['重感情 F','在和谐、被鼓励的环境里学得最好；和老师、同学的关系很重要。','先肯定、先说谢谢，再提要求；说说这件事对别人的影响。','怕冲突，可能为了和气不说真话：教他礼貌地说出自己的想法。'],
 J:['有计划 J','喜欢先计划、早点完成，笔记整齐，一次专心做一件事。','准时、按计划，有清楚的时间表；少给「惊喜」。','计划被打乱会不舒服：偶尔练习「换个方法也可以」。'],
 P:['爱自由 P','喜欢自由、有弹性，会同时做几件事，有「最后一刻」的冲劲。','把事情当成可以选择的选项，说话轻松有趣，多给一点时间。','容易拖延、赶不及：把大功课分成小目标，每个目标有小期限。']};
let MB={step:'intro',i:0,ans:[],flip:[],by:'kid',order:[],showParent:false,pv:'short'};
const mbThem=(txt,by)=>by==='parent'?String(txt).replace(/你们/g,'孩子们').replace(/你/g,'孩子'):txt;
function mbOrder(){/* interleave: E/I, S/N, T/F, J/P, E/I … (questions are stored in that order already) */return MBQ.map((q,i)=>i)}
function mbStart(by){if(overLimit()){showRest();return}MB={step:'q',i:0,ans:[],flip:MBQ.map(()=>Math.random()<.5),by:by==='parent'?'parent':'kid',order:mbOrder(),showParent:false,pv:MB.pv||'short'};go({name:'mbti'});mbSay()}
function mbSay(){const qi=MB.order[MB.i];if(qi==null)return;const q=MBQ[qi],o=MB.flip[MB.i]?[q[3],q[2]]:[q[2],q[3]];speak(mbThem(q[1],MB.by)+'。'+mbThem(o[0][1],MB.by)+'。还是。'+mbThem(o[1][1],MB.by),'zh')}
function mbAnswer(side){const qi=MB.order[MB.i];if(qi==null)return;const q=MBQ[qi],flip=MB.flip[MB.i],pickFirst=(side===0)!==flip;/* side 0 = left card */
  MB.ans[MB.i]=pickFirst?0:1;sTap();
  if(MB.i>=MBQ.length-1){mbFinish();return}MB.i++;render();mbSay()}
function mbBack(){if(MB.i>0){MB.i--;MB.ans.length=MB.i;render();mbSay()}else{MB.step='intro';render()}}
function mbScore(ans){const sc={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};ans.forEach((a,i)=>{const q=MBQ[MB.order[i]],d=MBDIM[q[0]];sc[a===0?d.a:d.b]++});return sc}
function mbType(sc,ans){let t='';MBDIM.forEach(d=>{if(sc[d.a]!==sc[d.b])t+=sc[d.a]>sc[d.b]?d.a:d.b;else{/* tie: the letter of the last answer in this dimension */let last=null;ans.forEach((a,i)=>{if(MBQ[MB.order[i]][0]===MBDIM.indexOf(d))last=a===0?d.a:d.b});t+=last||d.b}});return t}
function mbFinish(){const sc=mbScore(MB.ans),type=mbType(sc,MB.ans),d=dk(),first=!S.mbti;
  S.mbti={d,type,sc,by:MB.by,hist:[...((S.mbti&&S.mbti.hist)||[]),{d,type,by:MB.by}].slice(-10)};
  if(first)addStars(3);touch();MB.step='res';MB.showParent=false;MB.type=type;MB.sc=sc;sGood();render();
  const t=MBT[type];speak(`${S.name||'你'}，你是${t[1]}！${t[2]}`,'zh')}
function mbBar(sc,d,by){const a=sc[d.a],b=sc[d.b],n=Math.max(1,a+b),pa=Math.round(a*100/n),tie=a===b,wa=a>b,wb=b>a;
  const side=(e,zh,l,c,pc,win)=>`<span class="mbside${win?' win':''}"><span class="mbe">${e}</span><b>${l} ${zh}</b><small>${pc}%${win?' ✔':''}</small></span>`;
  return`<div class="mbdim"><div class="mbdl">${side(d.e[0],d.zh[0],d.a,a,pa,wa)}${side(d.e[1],d.zh[1],d.b,b,100-pa,wb)}</div>
  <div class="mbbar" role="img" aria-label="${d.zh[0]} ${a} / ${d.zh[1]} ${b}">${a?`<i class="mba${wa?' win':''}" style="flex:${a}"><span>${a}</span></i>`:''}${b?`<i class="mbb${wb?' win':''}" style="flex:${b}"><span>${b}</span></i>`:''}</div>
  <div class="mbdn zh">${tie?'两边都很像！':`比较像「${a>b?d.zh[0]:d.zh[1]}」：${a>b?d.say[0]:d.say[1]}`}</div></div>`}
const MBW='<p class="mbwarn">⚠️ 这个小测验是好玩的「偏好小侦探」，不是诊断，也不能决定孩子将来是什么样的人。孩子的性格还在长大，结果会改变，请当成聊天的话题，不要用来给孩子贴标签。</p>';
/* 精简版 / 详细版 switch for the parent page (remembered in memory for this visit) */
function mbParentHtml(type,sc,by,d){const full=MB.pv==='full',t=MBT[type];
  const sw=`<div class="mbsw" role="group" aria-label="家长页版本"><button class="btn ${full?'':'sun'}" data-act="mbpv" data-v="short" aria-pressed="${!full}">精简版（1 分钟）</button><button class="btn ${full?'sun':''}" data-act="mbpv" data-v="full" aria-pressed="${full}">详细版</button></div>`;
  if(full)return mbParentFull(type,sc,by,d).replace('</h2>','</h2>'+sw);
  const lean=MBDIM.map(x=>{const a=sc[x.a],b=sc[x.b];return`<span class="pill">${x.e[a>=b?0:1]} ${a===b?x.zh[0]+'／'+x.zh[1]:a>b?x.zh[0]:x.zh[1]}</span>`}).join('');
  return`<div class="panel mbparent"><h2>👨‍👩‍👧 给家长看：孩子的「${esc(type)}」${t[1]}</h2>${sw}
  <p class="zh mbnote">${by==='parent'?'这次是家长根据平时的观察来选的。':'这次是孩子自己选的。'}${esc(t[2])}</p>
  <div class="bag" style="margin:8px 0">${lean}</div>
  <div class="mbgrid"><div><h3>🌟 优点</h3><ul>${t[3].map(x=>`<li>${x}</li>`).join('')}</ul></div>
   <div><h3>📚 怎样学</h3><p>${t[4]}</p></div>
   <div><h3>💬 家长小提示</h3><p>${t[5]}</p></div></div>
  <p class="zh" style="font-size:14px;margin:10px 0 0">想知道四个字母的意思、沟通方法和名人，请按「详细版」。</p>${MBW}</div>`}
function mbParentFull(type,sc,by,d){const t=MBT[type];
  return`<div class="panel mbparent"><h2>👨‍👩‍👧 给家长看：认识孩子的「${esc(type)}」</h2>
  <p class="zh mbnote">${by==='parent'?'这次是家长根据平时对孩子的观察来选的。':'这次是孩子自己选的。'}可以让家长和孩子各做一次，再一起看看有什么不一样，很有趣。</p>
  ${MBDIM.map(x=>mbBar(sc,x,by)).join('')}
  <h3 style="margin:14px 0 6px">${esc(type)} 的四个字母，各是什么意思？</h3>
  <div class="mbletters">${[...type].map(c=>{const L=MBL[c];return`<div class="mbl"><h4>${L[0]}</h4><p><b>📚 学习：</b>${L[1]}</p><p><b>💬 沟通：</b>${L[2]}</p><p><b>🌱 可以多练习：</b>${L[3]}</p></div>`}).join('')}</div>
  <div class="mbgrid"><div><h3>🌟 孩子的优点</h3><ul>${t[3].map(x=>`<li>${x}</li>`).join('')}</ul></div>
   <div><h3>📚 怎样学最有效</h3><p>${t[4]}</p></div>
   <div><h3>💬 家长小提示</h3><p>${t[5]}</p></div>
   <div><h3>🏅 同类型的名人</h3><p>${MBX[type][1]}</p><p class="zh" style="font-size:14px;margin:6px 0 0">类型的角色名：${MBX[type][0]}</p></div>
   <div><h3>🚀 以后可以想想的工作</h3><p>${t[6]}</p><p class="zh" style="font-size:14px;margin:6px 0 0">只是给孩子「看看世界」的灵感，兴趣和能力还会一直变。</p></div></div>
  <p class="zh" style="font-size:14px">没有哪一种类型比较好，每种都有优点，也有需要练习的地方。四个方向的说明，参考 Myers-Briggs (MBTI) 的介绍资料。</p><p class="mbwarn">⚠️ 这个小测验是好玩的「偏好小侦探」，不是诊断，也不能决定孩子将来是什么样的人。MBTI 原本是给成年人用的，小朋友的性格还在长大，结果会随着年龄和环境改变。请把它当成聊天的话题，不要用来给孩子贴标签。</p></div>`}
function vMbti(){
  if(MB.step==='q'){const qi=MB.order[MB.i],q=MBQ[qi],flip=MB.flip[MB.i],o=flip?[q[3],q[2]]:[q[2],q[3]],by=MB.by,n=MBQ.length;
    return `<div class="gbar"><button class="btn round" data-act="mbquit" aria-label="离开">✕</button><div class="gprog" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${MB.i}"><div class="gnum">第 <b>${MB.i+1}</b> / ${n} 题</div><div class="gsegs dots">${Array.from({length:n},(_,i)=>`<i class="${i<MB.i?'ok':i===MB.i?'now':''}"></i>`).join('')}</div></div>${MB.i>0?`<button class="btn round" data-act="mbback" aria-label="上一题">↩</button>`:''}</div>
    <div class="stage mbstage">${coach(by==='parent'?'请想一想孩子平时的样子，选最像的':'没有对错，选最像你的那一张','think',`<button class="btn round sky" data-act="mbsay" aria-label="听题目">🔊</button>`)}
    <div class="qcard"><div class="mq">${esc(mbThem(q[1],by))}</div></div>
    <div class="mbopts">${o.map((x,i)=>`<button class="btn mbcard ${i?'b':'a'}" data-act="mbans" data-v="${i}"><span class="mbe">${x[0]}</span><span class="mbt">${esc(mbThem(x[1],by))}</span></button>`).join('')}</div></div>`}
  if(MB.step==='res'&&S.mbti){const m=S.mbti,type=MB.type||m.type,sc=MB.sc||m.sc,t=MBT[type];
    return bar('home')+`<div class="panel mbres" style="background:var(--s-sci);color:#2A2F6B"><div class="mbbig">${t[0]}</div><div><div class="zh">${esc(S.name||'你')}是……</div><h1 style="font-size:34px;margin:2px 0">${t[1]}</h1><div class="mbcode">${esc(type)}</div><div style="font-weight:700">${t[2]}</div></div></div>
    <div class="panel"><h2>🌟 ${esc(S.name||'你')}的小超能力</h2><div class="bag">${t[3].map(x=>`<span class="pill">${x}</span>`).join('')}</div></div>
    <div class="panel"><h2>🧭 你的 4 个小秘密</h2>${MBDIM.map(d=>mbBar(sc,d,m.by)).join('')}</div>
    <div class="panel"><h2>🏅 和你一样的名人</h2><div class="bag"><span class="pill">${MBX[type][1]}</span></div><div class="zh" style="font-size:14px;margin-top:6px">每一种类型都有很厉害的人，没有哪一种比较好。</div></div>
    <div class="panel"><h2>📚 你这样学最棒</h2><p style="margin:0;font-size:19px">${t[4]}</p></div>
    <div class="panel"><h2>🚀 长大以后可以当……</h2><p style="margin:0;font-size:19px">${t[6]}</p><p class="zh" style="font-size:14px;margin:8px 0 0">这只是看看世界的灵感，想当什么，以后你会越来越清楚。</p></div>
    <div class="panel row"><button class="btn sun" data-act="mbparent">${MB.showParent?'收起家长页':'👨‍👩‍👧 给家长看'}</button><button class="btn" data-act="mbstart" data-v="kid">🔁 再测一次</button><button class="btn" data-act="mbstart" data-v="parent">👩 家长帮孩子选</button><button class="btn" data-act="mbspeak">🔊 再听一次</button></div>
    ${MB.showParent?mbParentHtml(type,sc,m.by,m.d):''}`}
  const m=S.mbti;
  return bar('home')+`<div class="panel row" style="background:var(--s-sci);color:#2A2F6B"><div style="font-size:72px;line-height:1">🔮</div><div style="flex:1;min-width:200px"><h1 style="font-size:32px">性格小侦探</h1><div style="font-weight:700">24 个小问题，找出你是哪一种可爱的小动物！</div></div></div>
  <div class="panel"><h2>怎么玩？</h2><p style="margin:0;font-size:19px">每一题有两张卡片，点一下<b>最像你</b>的那一张。<b>没有对，也没有错</b>，每种性格都很棒！大约 3 分钟。</p></div>
  <div class="panel row"><button class="btn sun big" data-act="mbstart" data-v="kid">🐼 我自己来选</button><button class="btn big" data-act="mbstart" data-v="parent">👩 家长帮孩子选</button></div>
  ${m&&MBT[m.type]?`<div class="panel row"><span style="font-size:52px">${MBT[m.type][0]}</span><div style="flex:1;min-width:200px"><h2 style="margin:0">上一次：${MBT[m.type][1]}（${esc(m.type)}）</h2><div class="zh">${esc(m.d)} · ${m.by==='parent'?'家长帮选':'自己选'}</div></div><button class="btn" data-act="mbshow">看结果</button></div>`:''}
  <div class="panel"><p class="mbwarn" style="margin:0">给家长：这是根据 MBTI 的 4 个方向（外向/内向、实在/想象、讲道理/重感情、有计划/爱自由）做的儿童趣味版。它只是好玩的小游戏，不是诊断，孩子的性格还在长大，结果会变。</p></div>`}
/* the same result, for the parent dashboard */
function vMbtiPanel(k){const m=k.mbti;if(!m||!MBT[m.type])return`<div class="panel"><h2>🔮 性格小侦探</h2><p class="zh" style="margin:0">${esc(k.name||'孩子')}还没有玩过。在首页「更多好玩的」里，可以让孩子自己选，或家长根据平时的观察帮孩子选。</p></div>`;
  const t=MBT[m.type],hist=(m.hist||[]).slice(-5).map(h=>`${esc(h.d)} ${esc(h.type)}${h.by==='parent'?'（家长）':''}`).join(' → ');
  return`<div class="panel"><div class="row" style="gap:12px"><span style="font-size:46px">${t[0]}</span><div><h2 style="margin:0">🔮 性格小侦探：${t[1]}（${esc(m.type)}）</h2><div class="zh">${esc(m.d)} · ${m.by==='parent'?'家长帮孩子选':'孩子自己选'}${hist?' · 记录：'+hist:''}</div></div></div></div>`+mbParentHtml(m.type,m.sc,m.by,m.d)}
