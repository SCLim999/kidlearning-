/* ---- DK Chinese–English Visual Bilingual Dictionary, part 4 (book pages 272–311): more word topics for the 图解词典 tab ----
   Same rules as data/dk.js: English and Chinese exactly as printed, Malay added by us, words the app already has
   (including parts 1–3) left out, and within a topic no two words share a picture. Left out: the world map and
   country pages (the 环游世界 subject covers them), the particles/antonyms and phrase pages, scientific rock names,
   flowers and trees that do not grow here. Loaded after data/dk3.js and before data/topics.js, which appends DKT4
   to TOPICS; pictures without an emoji are drawn here into ICO (names start with ds). Uses DKS from data/dk.js;
   the time, calendar and ordinal-number topics have no sentences. */
(()=>{const L='stroke="#2A2F6B" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',T='stroke="#2A2F6B" stroke-width="1.5"',N='fill="none"';
const I={};
const O='#2A2F6B',RD='#E53935';
const tx=(e,x,y,s)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
const wd=(t,x,y,s,c)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" fill="${c||O}">${t}</text>`;
const st=s=>s===0?'':s||L;
const P=(d,c,s)=>`<path d="${d}" ${String(c).startsWith('fill=')?c:`fill="${c}"`} ${st(s)}/>`;
const S=(d,s)=>`<path d="${d}" ${N} ${s||L}/>`;
const K=(d,c,w)=>`<path d="${d}" ${N} stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const Rc=(x,y,w,h,c,rx,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx?` rx="${rx}"`:''} fill="${c}" ${st(s)}/>`;
const ci=(x,y,r,c,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${st(s)}/>`;
const el=(x,y,rx,ry,c,s,a)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${st(s)}${a?` transform="rotate(${a} ${x} ${y})"`:''}/>`;
const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||7}" fill="none" stroke="${RD}" stroke-width="3"/>`;
const rr=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${RD}" stroke-width="3"/>`;
const rot=(a,x,y,s)=>`<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
const job=(p,q)=>tx(p,25,32,40)+ci(47,47,12,'#FFF8E1')+tx(q,47,47.5,15);
const stars=[[6,8],[56,6],[50,54],[10,52],[30,4],[60,30]].map(([x,y])=>ci(x,y,1.2,'#FFF59D',0)).join('');
const night=`<rect width="64" height="64" rx="8" fill="#1A237E"/>`+stars;
const checker=(x,y,n,s,a,b)=>{let o='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)o+=`<rect x="${x+j*s}" y="${y+i*s}" width="${s}" height="${s}" fill="${(i+j)%2?b:a}"/>`;return o+`<rect x="${x}" y="${y}" width="${n*s}" height="${n*s}" fill="none" ${L}/>`};

// ---- games ----
const king=(c)=>Rc(16,52,32,6,c,2)+P('M21 52 l5 -26 h12 l5 26z',c)+Rc(21,22,22,5,c,2)+K('M32 6 v14 M26 11 h12',c==='#FFFFFF'?O:c,4);
const card=(x,y,a,inner)=>rot(a,x+11,y+15,Rc(x,y,22,30,'#FFFFFF',3)+(inner||''));
const hrt=(x,y,s)=>`<path d="M${x} ${y+s*.9} C${x-s*1.4} ${y} ${x-s*.7} ${y-s} ${x} ${y-s*.3} C${x+s*.7} ${y-s} ${x+s*1.4} ${y} ${x} ${y+s*.9}z" fill="#E53935"/>`;
const clb=(x,y,s)=>ci(x,y-s*.6,s*.5,'#212121',0)+ci(x-s*.6,y,s*.5,'#212121',0)+ci(x+s*.6,y,s*.5,'#212121',0)+P(`M${x} ${y} l${s*.4} ${s*1.1} h-${s*.8}z`,'#212121',0);
Object.assign(I,{
 chess:Array.from({length:32},(_,k)=>`<rect x="${4+(k%8)*7}" y="${34+Math.floor(k/8)*7}" width="7" height="7" fill="${(k%8+Math.floor(k/8))%2?'#8D6E63':'#FFE0B2'}"/>`).join('')+Rc(4,34,56,28,'none',0)+`<g transform="translate(4 2) scale(.55)">${king('#FFFFFF')}</g>`+`<g transform="translate(30 2) scale(.55)">${P('M14 58 h34 l-2 -8 q4 -20 -4 -32 q-8 -12 -20 -12 l-2 6 l-10 10 l2 7 l10 -2 q2 5 -8 18 l2 5z','#37474F')}</g>`,
 board:checker(4,4,8,7,'#FFE0B2','#8D6E63'),
 king:king('#FFFFFF'),
 queen:Rc(16,52,32,6,'#FFFFFF',2)+P('M21 52 l5 -24 h12 l5 24z','#FFFFFF')+P('M20 28 l-3 -16 l8 8 l7 -12 l7 12 l8 -8 l-3 16z','#FFFFFF')+[[17,11],[32,7],[47,11]].map(([x,y])=>ci(x,y,2.5,'#FFFFFF')).join(''),
 knight:P('M14 58 h34 l-2 -8 q4 -20 -4 -32 q-8 -12 -20 -12 l-2 6 l-10 10 l2 7 l10 -2 q2 5 -8 18 l2 5z','#FFFFFF')+ci(28,22,1.8,O,0)+K('M38 16 q4 12 4 30','#BDBDBD',2),
 draughts:checker(4,4,4,14,'#FFE0B2','#5D4037')+[[11,11,'#E53935'],[39,11,'#E53935'],[25,25,'#E53935'],[11,53,'#212121'],[39,53,'#212121'],[53,39,'#212121']].map(([x,y,c])=>ci(x,y,5,c)).join(''),
 counter:[['#E53935',46],['#1E88E5',40],['#FDD835',34],['#43A047',28]].map(([c,y])=>el(26,y,16,6,c)).join('')+el(48,48,10,4,'#AB47BC'),
 domino:rot(-12,22,32,Rc(12,8,20,44,'#FFFFFF',3)+S('M12 30 h20',T)+[[17,14],[27,24],[22,19],[17,36],[27,36],[17,46],[27,46]].map(([x,y])=>ci(x,y,2,O,0)).join(''))+rot(14,44,34,Rc(34,10,20,44,'#FFFFFF',3)+S('M34 32 h20',T)+[[44,21],[39,38],[49,48],[44,43]].map(([x,y])=>ci(x,y,2,O,0)).join('')),
 darts:[[0,'#E53935'],[14,'#1E88E5']].map(([d,c])=>`<g transform="translate(${d} ${d*.6})">${K('M10 46 L36 20','#90A4AE',2.5)}${P('M34 22 l8 -8 l-2 6z','#455A64',T)}${P('M10 46 l-6 -2 l4 -4z M10 46 l2 6 l4 -4z',c,T)}${Rc(22,30,8,4,'#37474F',2,'')}</g>`).join(''),
 bull:[[28,'#212121'],[22,'#FFF8E1'],[16,'#43A047'],[10,'#FFF8E1'],[5,'#E53935']].map(([r,c])=>ci(32,32,r,c,T)).join('')+ring(32,32,9),
 cards:card(8,16,-18,hrt(19,30,6))+card(21,12,0,clb(32,27,6))+card(34,16,18,hrt(45,30,6)),
 heart:Rc(14,6,36,52,'#FFFFFF',4)+hrt(32,32,13)+hrt(20,15,3)+hrt(44,49,3),
 club:Rc(14,6,36,52,'#FFFFFF',4)+clb(32,30,12)+clb(20,15,3),
 stamp:`<rect x="10" y="8" width="34" height="42" fill="#FFFFFF" stroke="#2A2F6B" stroke-width="3" stroke-dasharray="2 2"/>`+Rc(14,12,26,24,'#81D4FA',0,T)+tx('🦋',27,24,14)+wd('20 sen',27,43,6)+ci(46,44,10,'#E1F5FE',`stroke="#455A64" stroke-width="3"`)+K('M53 51 l7 7','#455A64',4),
 bgame:Rc(4,10,56,44,'#FFF59D',4)+[[8,14],[18,14],[28,14],[38,14],[48,14],[48,24],[48,34],[48,44],[38,44],[28,44],[18,44],[8,44],[8,34],[8,24]].map(([x,y],i)=>Rc(x,y,8,8,['#E53935','#1E88E5','#43A047','#FFB300'][i%4],1,T)).join('')+tx('🎲',30,30,14),
});
// ---- art ----
const blob=c=>P('M32 8 q12 0 16 10 q14 2 10 16 q8 12 -6 18 q-4 12 -20 6 q-14 6 -18 -8 q-12 -8 -2 -18 q-2 -14 12 -16 q2 -8 8 -8z',c)+ci(52,52,3,c,T)+ci(10,14,2.5,c,T);
Object.assign(I,{
 easel:K('M32 4 V20 M18 60 L28 14 M46 60 L36 14 M32 40 V60','#8D6E63',3.5)+Rc(12,14,40,28,'#FFFFFF')+P('M14 40 l10 -12 l8 8 l6 -6 l12 10z','#81C784',0)+ci(42,22,4,'#FFD54F',0)+Rc(10,40,44,4,'#A1887F',1,T),
 canvas:P('M10 10 h40 l6 6 v40 h-40 l-6 -6z','#E0E0E0')+Rc(10,10,40,40,'#FFFFFF')+S('M50 10 l6 6 v40 h-40 l-6 -6',T),
 oil:rot(-30,32,32,Rc(10,24,34,16,'#ECEFF1',3)+P('M44 26 h6 v12 h-6z','#455A64',T)+P('M10 24 l-4 4 v8 l4 4z','#CFD8DC',T)+Rc(16,28,20,8,'#1E88E5',1,0))+P('M50 18 q8 -6 10 2 q-2 6 -10 4z','#1E88E5',T)+rot(-30,32,52,Rc(12,46,26,10,'#ECEFF1',3)+Rc(16,48,14,6,'#E53935',1,0)),
 water:Rc(4,18,56,30,'#ECEFF1',4)+[0,1,2,3,4,5].map(i=>el(12+i*8,28,3.2,4,['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA'][i],T)).join('')+[0,1,2].map(i=>el(14+i*12,40,4,3.5,['#795548','#212121','#EC407A'][i],T)).join('')+K('M40 52 L60 30','#A1887F',3)+P('M58 32 l4 -6 l2 2z','#424242',0),
 pastel:[0,1,2,3,4].map(i=>rot(-20+i*10,32,40,Rc(28,14,8,34,['#F48FB1','#FFF176','#81D4FA','#A5D6A7','#CE93D8'][i],2))).join(''),
 sketch:Rc(8,8,48,48,'#FFFFFF',2)+`<path d="M18 46 V30 L30 20 L42 30 V46 Z M26 46 V36 h8 v10 M18 30 h24" fill="none" stroke="#757575" stroke-width="1.5" stroke-dasharray="3 1"/>`+K('M44 52 L58 38','#FFB300',4)+P('M44 52 l-3 4 l5 -1z','#5D4037',0),
 pad:Rc(10,10,44,48,'#FFFFFF',2)+Rc(10,10,44,10,'#1E88E5',2)+[16,22,28,34,40,46].map(x=>ci(x,10,2.5,'none',`stroke="#90A4AE" stroke-width="2"`)).join('')+S('M18 44 q8 -14 14 -4 t12 -8',T),
 ink:P('M18 26 h28 v26 q0 6 -6 6 h-16 q-6 0 -6 -6z','#263238')+Rc(24,16,16,10,'#455A64',1)+Rc(22,34,20,12,'#FFFFFF',0,T)+wd('INK',32,40,7)+P('M50 8 q6 8 0 12 q-6 -4 0 -12z','#283593',T),
 charcoal:[0,1,2].map(i=>rot(-30+i*20,32,34,Rc(28,10,7,40,'#212121',2,''))).join('')+el(44,56,10,3,'#616161',0),
 chisel:rot(-40,32,32,Rc(26,4,12,22,'#A1887F',3)+Rc(28,26,8,4,'#455A64',0,T)+P('M29 30 h6 v22 l-3 6 l-3 -6z','#B0BEC5')),
 mallet:rot(-30,32,32,K('M32 30 V60','#A1887F',5)+Rc(14,10,36,20,'#8D6E63',4)+S('M22 10 v20 M42 10 v20',T)),
 wheel:el(32,50,26,7,'#90A4AE')+Rc(6,50,52,6,'#78909C',0,T)+el(32,42,20,5,'#B0BEC5')+P('M22 40 q-4 -14 4 -24 h12 q8 10 4 24z','#D7835A')+el(32,16,6,2,'#A1572F',T)+K('M50 26 q6 4 2 12','#FFFFFF',2),
 clay:P('M12 46 q-4 -18 10 -24 q6 -10 18 -6 q14 2 14 18 q4 12 -6 16 h-30 q-8 0 -6 -4z','#D7835A')+ci(28,30,3,'#BF6B45',0)+ci(40,36,2.5,'#BF6B45',0)+Rc(6,48,52,6,'#8D6E63',2,T),
 glue:P('M18 22 h28 v32 q0 6 -6 6 h-16 q-6 0 -6 -6z','#FFFFFF')+P('M26 22 l3 -14 h6 l3 14z','#FF7043')+Rc(18,30,28,14,'#FFB300',0,T)+wd('GLUE',32,37,8)+P('M32 6 q-3 4 0 6 q3 -2 0 -6z','#ECEFF1',T),
 card:P('M6 20 L42 12 L58 22 L22 32z','#D7B98E')+P('M6 20 V36 L22 48 V32z M22 32 V48 L58 38 V22z','#C8A472')+S('M24 36 h0'+[0,1,2,3,4,5].map(i=>` M${26+i*5} ${46-i*1.3} v-12`).join(''),T),
 origami:P('M10 40 L32 28 L54 40 L32 46z','#F48FB1')+P('M32 28 L22 8 L28 32z','#EC407A')+P('M32 28 L46 10 L38 34z','#F06292')+P('M10 40 L4 30 L16 38z','#EC407A')+P('M54 40 L62 30 L50 36z','#EC407A'),
 collage:rot(-10,24,24,Rc(8,10,28,22,'#81D4FA',0))+rot(12,40,26,Rc(28,12,28,26,'#FFF176',0))+rot(-6,30,44,Rc(14,32,32,24,'#F8BBD0',0))+tx('⭐',40,24,10)+tx('🌸',30,44,12),
 pink:blob('#F48FB1'),grey:blob('#9E9E9E'),brown:blob('#8D6E63'),
});
// ---- sewing ----
Object.assign(I,{
 machine:P('M8 54 V28 q0 -14 14 -14 h28 q8 0 8 8 v32z','#FFFFFF')+Rc(4,52,56,8,'#78909C',2)+P('M20 30 h30 v22 h-30z','#FFFFFF',0)+Rc(20,30,30,22,'#E1F5FE',3,T)+Rc(46,22,8,6,'#455A64',1,T)+K('M46 22 V48','#90A4AE',2)+ci(56,26,5,'#E53935',T)+K('M26 20 v-10','#FFB300',3),
 pin:[0,14].map(d=>rot(-35+d,32,32,K('M32 10 V58','#90A4AE',2)+ci(32,10,5,['#E53935','#1E88E5'][d/14],T))).join(''),
 cushion:P('M10 38 q0 -18 22 -18 q22 0 22 18 q0 12 -22 12 q-22 0 -22 -12z','#E53935')+S('M32 20 q-6 14 0 30 M20 24 q-4 12 2 24 M44 24 q4 12 -2 24',T)+P('M26 20 l6 -8 l6 8z','#43A047',T)+[[18,12,'#FFD600'],[40,10,'#1E88E5'],[48,18,'#FFFFFF']].map(([x,y,c])=>K(`M${x} ${y} L${x+2} ${y+12}`,'#90A4AE',1.5)+ci(x,y,3,c,T)).join(''),
 thimble:P('M18 54 V26 q0 -16 14 -16 q14 0 14 16 v28z','#CFD8DC')+Rc(14,50,36,8,'#B0BEC5',3)+[[24,22],[30,18],[36,22],[40,30],[24,32],[32,30],[28,40],[36,40],[22,44],[42,44]].map(([x,y])=>ci(x,y,1.3,'#78909C',0)).join(''),
 bobbin:el(32,32,24,24,'#CFD8DC')+ci(32,32,16,'#1E88E5',T)+[12,10,8].map(r=>ci(32,32,r,'none',`stroke="#64B5F6" stroke-width="1"`)).join('')+ci(32,32,5,'#ECEFF1',T)+K('M48 30 L60 22','#1E88E5',1.5),
 pattern:Rc(6,8,52,48,'#FFF3E0',2)+`<path d="M14 16 h16 l4 8 v24 h-24 v-24z M38 18 h14 v28 h-14z" fill="none" stroke="#2A2F6B" stroke-width="1.6" stroke-dasharray="4 2"/>`+tx('✂️',48,52,9),
 dummy:K('M32 46 V60 M22 60 H42','#5D4037',3)+P('M22 6 q10 4 20 0 l2 10 q-4 10 0 16 q4 8 -2 14 h-20 q-6 -6 -2 -14 q4 -6 0 -16z','#F5DEB3')+Rc(28,2,8,5,'#5D4037',1,T)+`<path d="M26 20 q6 3 12 0" fill="none" stroke="#FF7043" stroke-width="2" stroke-dasharray="2 2"/>`,
 zip:Rc(18,4,28,56,'#1E88E5',2)+Array.from({length:9},(_,i)=>Rc(i%2?32:27,8+i*5,5,3,'#CFD8DC',0,0)).join('')+P('M26 46 h12 v6 h-12z','#B0BEC5',T)+Rc(30,52,4,8,'#90A4AE',1,T),
 kneedle:K('M10 56 L52 8 M54 56 L12 8','#B0BEC5',3)+ci(52,8,3.5,'#E53935',T)+ci(12,8,3.5,'#E53935',T)+P('M20 54 q-6 -6 4 -12 q12 -4 16 6 q2 10 -10 10z','#AB47BC'),
 knit:K('M6 14 L58 10 M6 22 L58 18','#B0BEC5',3)+P('M14 14 h36 v42 h-36z','#FF8A65')+Array.from({length:4},(_,r)=>Array.from({length:6},(_,c)=>`<path d="M${16+c*6} ${18+r*9} l3 6 l3 -6" fill="none" stroke="#E64A19" stroke-width="1.6"/>`).join('')).join(''),
 embroid:ci(32,32,24,'#FFF8E1',`stroke="#A1887F" stroke-width="5"`)+Rc(29,4,6,6,'#8D6E63',1,T)+[0,72,144,216,288].map(a=>rot(a,32,32,el(32,24,4,7,'#F06292',T))).join('')+ci(32,32,4,'#FFD54F',T)+K('M32 40 q-2 8 4 12 M30 46 q-6 -2 -8 2','#43A047',2),
 patch:[0,1,2].map(r=>[0,1,2].map(c=>Rc(6+c*17.3,6+r*17.3,17.3,17.3,['#E57373','#FFF176','#81D4FA','#A5D6A7','#CE93D8','#FFB74D','#F48FB1','#80CBC4','#BCAAA4'][r*3+c],0,T)).join('')).join('')+`<rect x="6" y="6" width="52" height="52" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="2 2"/>`,
 fabric:P('M6 24 q0 -10 10 -10 h36 v36 h-36 q-10 0 -10 -10z','#26A69A')+el(16,32,8,18,'#4DB6AC')+el(16,32,3,7,'#00796B',0)+P('M52 14 l6 6 v36 l-6 -6z','#00897B')+[22,30,38].map(x=>ci(x+14,24,1.8,'#FFFFFF',0)+ci(x+10,36,1.8,'#FFFFFF',0)).join(''),
 designer:job('👩','✂️'),
});
// ---- space ----
const pla=(c,x)=>night+ci(32,32,20,c)+(x||'');
Object.assign(I,{
 mercury:pla('#9E9E9E',[[24,24,4],[38,38,3],[40,22,2.5],[26,42,2]].map(([x,y,r])=>ci(x,y,r,'#757575',0)).join('')),
 venus:pla('#FFE082',`<path d="M14 26 q18 -6 36 2 M13 36 q18 6 38 -2" fill="none" stroke="#FFCA28" stroke-width="3"/>`),
 mars:pla('#E64A19',[[24,26,4],[38,36,3],[30,42,2]].map(([x,y,r])=>ci(x,y,r,'#BF360C',0)).join('')+el(32,13,5,2,'#FFFFFF',0)),
 jupiter:pla('#FFCC80',`<path d="M13 24 h38 M12 30 h40 M13 38 h38 M16 44 h32" stroke="#D7834A" stroke-width="3"/>`+el(40,38,5,3,'#E64A19',0)),
 uranus:pla('#80DEEA','')+el(32,32,4,28,'none',`stroke="#B2EBF2" stroke-width="2"`),
 neptune:pla('#3F51B5',`<path d="M14 28 q18 -4 36 0" fill="none" stroke="#7986CB" stroke-width="3"/>`+el(26,38,5,3,'#1A237E',0)),
 asteroid:night+P('M14 30 q2 -16 16 -18 q14 -4 20 8 q8 10 0 20 q-6 12 -20 10 q-18 0 -16 -20z','#8D6E63')+[[26,24,4],[40,30,3],[30,40,3.5]].map(([x,y,r])=>ci(x,y,r,'#6D4C41',T)).join(''),
 blackhole:night+el(32,32,28,10,'#FF9800',0)+el(32,32,22,7,'#FFCC80',0)+ci(32,32,12,'#000000',0)+el(32,32,28,10,'none',`stroke="#FFE0B2" stroke-width="1"`),
 planet:night+ci(32,32,16,'#AB47BC')+ci(26,26,4,'#CE93D8',0)+ci(50,14,5,'#E0E0E0',T),
 solar:night+ci(8,32,10,'#FFB300',0)+[[22,'#9E9E9E',2],[32,'#FFE082',2.5],[42,'#42A5F5',3],[52,'#E64A19',2.5],[60,'#FFCC80',3.5]].map(([x,c,r])=>`<path d="M8 ${32-(x-8)} a${x-8} ${x-8} 0 0 1 0 ${2*(x-8)}" fill="none" stroke="#5C6BC0" stroke-width="1"/>`+ci(x,32,r,c,0)).join(''),
 orbit:night+ci(32,32,8,'#FFB300',0)+el(32,32,26,14,'none',`stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3 3"`)+ci(55,25,4.5,'#42A5F5',0)+P('M10 42 l-4 -6 l7 0z','#FFFFFF',0),
 suit:P('M18 30 h28 l4 22 h-36z','#ECEFF1')+ci(32,20,13,'#ECEFF1')+el(32,21,8,6,'#FFB300',T)+Rc(26,34,12,10,'#90A4AE',1,T)+[[22,40],[42,40]].map(([x,y])=>P(`M${x-4} ${y-8} h8 v14 h-8z`,'#ECEFF1')).join('')+Rc(20,52,10,8,'#B0BEC5',2)+Rc(34,52,10,8,'#B0BEC5',2)+ci(30,38,1.5,'#E53935',0),
 station:night+Rc(26,26,12,12,'#ECEFF1')+K('M6 32 H58','#B0BEC5',2.5)+[[4,'#3949AB'],[44,'#3949AB']].map(([x,c])=>Rc(x,14,16,10,c,0,T)+Rc(x,40,16,10,c,0,T)).join('')+K('M12 24 v16 M52 24 v16','#B0BEC5',2),
 bino:Rc(10,22,18,30,'#37474F',6)+Rc(36,22,18,30,'#37474F',6)+Rc(26,26,12,10,'#455A64',2)+ci(19,48,6,'#4FC3F7',T)+ci(45,48,6,'#4FC3F7',T)+Rc(13,14,12,10,'#546E7A',2)+Rc(39,14,12,10,'#546E7A',2),
 launch:P('M0 58 h64 v6 h-64z','#90A4AE',0)+K('M44 58 V6 M52 58 V6 M44 14 L52 22 M52 14 L44 22 M44 30 L52 38 M52 30 L44 38 M44 46 L52 54','#E53935',2)+P('M24 46 V20 q0 -14 6 -18 q6 4 6 18 v26z','#FFFFFF')+P('M24 36 l-6 10 h6z M36 36 l6 10 h-6z','#E53935')+ci(30,22,3,'#4FC3F7',T)+P('M26 46 q4 10 8 0z','#FFB300',T)+K('M36 26 h8','#90A4AE',2),
 const:night+`<path d="M8 20 L20 18 L30 24 L40 26 L46 40 L60 38 L56 24 L40 26" fill="none" stroke="#90CAF9" stroke-width="1.2"/>`+[[8,20],[20,18],[30,24],[40,26],[46,40],[60,38],[56,24]].map(([x,y])=>ci(x,y,2.4,'#FFF59D',0)).join(''),
 lunar:P('M0 56 q32 -6 64 0 V64 H0z','#BDBDBD',0)+P('M22 18 h20 l4 10 h-28z','#ECEFF1')+P('M16 28 h32 v12 h-32z','#FFC107')+K('M18 40 L10 54 M46 40 L54 54 M26 40 L24 54 M38 40 L40 54','#90A4AE',2)+Rc(6,52,10,3,'#90A4AE',1,T)+Rc(48,52,10,3,'#90A4AE',1,T)+Rc(28,20,8,6,'#263238',1,T)+K('M32 18 v-8','#90A4AE',1.5),
});
// ---- the Earth and landscapes ----
const sky=(c)=>`<rect width="64" height="64" rx="8" fill="${c||'#B3E5FC'}"/>`;
const globe=x=>ci(32,32,26,'#42A5F5')+(x||'')+ci(32,32,26,'none');
const land='#66BB6A',sea2='#4FC3F7';
const pine=(x,y,s,c)=>P(`M${x} ${y-14*s} l${7*s} ${10*s} h-${3*s} l${5*s} ${7*s} h-${18*s} l${5*s} -${7*s} h-${3*s}z`,c||'#2E7D32',T)+Rc(x-1.5*s,y+3*s,3*s,4*s,'#6D4C41',0,0);
const rtree=(x,y,r,c)=>Rc(x-1.5,y,3,r,'#6D4C41',0,0)+ci(x,y,r,c||'#43A047',T);
Object.assign(I,{
 continent:globe(P('M18 16 q8 -6 16 -2 q6 4 2 10 q-4 4 2 10 q2 10 -6 14 q-6 0 -6 -8 q-2 -8 -8 -10 q-6 -4 0 -14z',land)+P('M44 36 q6 -2 8 4 q-2 6 -8 4z',land,T))+`<path d="M18 16 q8 -6 16 -2 q6 4 2 10 q-4 4 2 10 q2 10 -6 14 q-6 0 -6 -8 q-2 -8 -8 -10 q-6 -4 0 -14z" fill="none" stroke="${RD}" stroke-width="3"/>`,
 ocean:sky('#0288D1')+[14,26,38,50].map((y,i)=>`<path d="M${i%2?0:6} ${y} q6 -4 12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#B3E5FC" stroke-width="2"/>`).join('')+P('M0 0 h14 q-4 8 -14 8z','#81C784',0)+tx('🐋',44,44,12),
 penin:sky(sea2)+P('M0 0 H64 V16 Q48 16 44 24 Q42 44 32 52 Q24 50 22 30 Q18 16 0 18z',land),
 npole:globe(P('M10 22 q22 -18 44 0 q-22 -8 -44 0z','#FFFFFF',0)+P('M8 30 q24 -14 48 0 q-24 6 -48 0z','#E3F2FD',T))+K('M32 18 V2','#5D4037',2)+P('M32 2 l10 4 l-10 4z','#E53935',0)+tx('🐻‍❄️',46,44,12),
 equator:globe(P('M14 20 q8 -8 16 -4 q2 10 -6 14 q-8 0 -10 -10z M36 34 q8 -4 14 2 q-2 10 -10 12 q-6 -4 -4 -14z',land,T))+K('M6 32 H58','#E53935',3),
 lava:sky('#3E2723')+P('M20 0 h20 q-2 14 6 26 q10 14 6 26 q-4 12 -20 12 q-18 0 -18 -14 q0 -12 6 -22 q4 -14 0 -28z','#FF6F00',0)+P('M26 0 h8 q0 14 6 26 q6 14 -2 26 q-10 6 -14 -6 q0 -12 4 -22 q2 -12 -2 -24z','#FFD54F',0),
 crater:sky()+P('M0 64 L16 30 Q22 24 26 28 Q32 34 38 28 Q42 24 48 30 L64 64z','#8D6E63')+el(32,29,12,4,'#4E342E',T)+P('M26 28 q6 -8 12 0','none',`stroke="#FF7043" stroke-width="2"`)+K('M28 22 q-3 -6 2 -10 M36 20 q3 -6 -2 -10','#9E9E9E',2),
 quake:sky()+P('M0 40 L28 40 L24 48 L34 52 L30 64 H0z','#A1887F')+P('M36 40 H64 V64 H36 L40 54 L30 48 L34 42z','#A1887F')+P('M28 40 L24 48 L34 52 L30 64 H36 L40 54 L30 48 L34 40z','#3E2723',0)+rot(-12,18,30,Rc(8,22,18,16,'#FFCC80')+P('M6 22 L17 12 L28 22z','#E53935'))+K('M44 18 l-3 4 l3 4 M52 16 l-3 4 l3 4','#E53935',2),
 range:sky()+P('M-2 60 L14 26 L24 40 L34 14 L46 36 L54 24 L66 60z','#78909C')+P('M10 34 L14 26 L18 32z M30 22 L34 14 L38 22 L34 20z M51 29 L54 24 L57 30z','#FFFFFF',0)+P('M0 58 h64 v6 h-64z','#81C784',0),
 hill:sky()+P('M-4 64 Q14 26 34 44 Q48 30 68 50 V64z','#81C784')+P('M-4 64 Q20 46 40 56 Q54 50 68 58 V64z','#66BB6A',T)+rtree(46,34,4)+tx('🐑',20,46,9),
 valley:sky()+P('M0 14 L28 56 L0 64z M64 14 L36 56 L64 64z','#7CB342')+P('M0 64 L28 56 h8 L64 64z','#9CCC65',0)+K('M32 62 q-2 -4 0 -6','#42A5F5',3)+P('M-2 16 L10 4 L20 22z M66 16 L54 4 L44 22z','#90A4AE',T),
 river:`<rect width="64" height="64" rx="8" fill="#81C784"/>`+P('M20 0 h12 q-4 14 8 22 q14 10 2 24 q-8 8 -2 18 h-14 q-6 -12 2 -20 q10 -10 -2 -20 q-10 -10 -6 -24z','#29B6F6',0)+rtree(10,20,5)+rtree(52,50,5)+rtree(52,10,4),
 glacier:sky()+P('M-2 50 L12 10 L24 26 L32 8 L44 26 L54 12 L66 50z','#90A4AE')+P('M22 26 L32 8 L42 26 Q40 40 46 56 H18 Q24 40 22 26z','#E1F5FE')+S('M28 30 l4 6 M36 28 l-2 8 M30 44 l6 4',`stroke="#81D4FA" stroke-width="1.5"`)+P('M0 56 h64 v8 h-64z','#4FC3F7',0),
 cave:sky()+P('M0 64 V30 Q10 8 32 8 Q56 8 64 30 V64z','#8D6E63')+P('M18 64 Q18 30 32 30 Q46 30 46 64z','#3E2723')+P('M26 30 l2 6 l2 -6 M36 31 l1.5 5 l1.5 -5','#BCAAA4',0)+tx('🦇',32,44,10),
 plateau:sky()+P('M0 64 V52 L10 50 L14 24 H50 L54 50 L64 52 V64z','#D84315')+Rc(14,22,36,4,'#7CB342',1,0)+S('M18 30 h28 M16 40 h32',`stroke="#BF360C" stroke-width="1.5"`),
 plain:sky()+P('M0 40 H64 V64 H0z','#AED581',0)+K('M0 40 H64','#7CB342',2)+[[10,50],[30,56],[52,48],[20,44],[44,58]].map(([x,y])=>K(`M${x} ${y} l-2 -4 M${x} ${y} l2 -4`,'#558B2F',1.5)).join('')+ci(50,16,6,'#FFD54F',0)+tx('🐄',44,46,8),
 forest:sky()+pine(14,30,1,'#2E7D32')+pine(32,26,1.2,'#1B5E20')+pine(50,30,1,'#388E3C')+pine(22,48,1.1,'#43A047')+pine(42,50,1.1,'#2E7D32')+P('M0 58 h64 v6 h-64z','#558B2F',0),
 rainf:`<rect width="64" height="64" rx="8" fill="#1B5E20"/>`+[[10,14,10,'#2E7D32'],[30,10,12,'#388E3C'],[52,14,10,'#43A047'],[18,34,10,'#66BB6A'],[44,36,11,'#4CAF50']].map(([x,y,r,c])=>ci(x,y,r,c,T)).join('')+K('M20 20 q-4 20 4 44 M44 24 q4 20 -2 40','#5D4037',3)+K('M12 30 q2 10 -2 18','#81C784',1.5)+tx('🦜',32,46,11)+tx('🐒',50,52,10),
 swamp:sky('#C5E1A5')+P('M0 38 Q32 32 64 38 V64 H0z','#6D8B5E',0)+el(20,50,12,4,'#8BC34A',0)+el(46,56,10,3,'#8BC34A',0)+[8,12,52,56].map(x=>K(`M${x} 44 V24`,'#33691E',2)+el(x,22,1.8,5,'#5D4037',0)).join('')+tx('🐸',40,46,10)+rtree(52,14,6,'#558B2F'),
 meadow:sky()+P('M0 34 Q32 28 64 34 V64 H0z','#9CCC65',0)+[[10,44,'#F06292'],[24,52,'#FFEB3B'],[38,42,'#FFFFFF'],[50,54,'#BA68C8'],[56,40,'#FFEB3B'],[16,58,'#FFFFFF'],[32,58,'#F06292']].map(([x,y,c])=>K(`M${x} ${y} v6`,'#558B2F',1.5)+ci(x,y,2.6,c,T)).join('')+tx('🦋',30,22,10),
 fall:sky()+P('M0 64 V18 H24 V64z M40 64 V24 H64 V64z','#8D6E63')+P('M18 18 h18 v40 h-18z','#4FC3F7',0)+S('M22 20 v34 M28 20 v36 M33 22 v32',`stroke="#E1F5FE" stroke-width="2"`)+el(28,58,16,5,'#29B6F6',0)+ci(18,58,3,'#FFFFFF',0)+ci(38,56,3,'#FFFFFF',0)+P('M0 18 h24 l-2 -4 h-22z','#7CB342',0),
 lake:sky()+P('M-2 40 Q16 22 30 34 Q46 20 66 36 V64 H-2z','#81C784',0)+el(32,48,24,9,'#29B6F6')+S('M20 46 h8 M36 50 h10',`stroke="#E1F5FE" stroke-width="2"`)+tx('🦆',40,44,8)+pine(10,34,.6)+pine(56,36,.6),
 geyser:sky()+P('M0 50 Q32 44 64 50 V64 H0z','#A1887F',0)+P('M26 48 q-4 -30 6 -40 q10 10 6 40z','#E1F5FE')+ci(24,14,5,'#FFFFFF',T)+ci(40,12,6,'#FFFFFF',T)+ci(32,6,5,'#FFFFFF',T)+el(32,50,10,3,'#4FC3F7',T),
 cliff:sky()+P('M0 64 V14 H30 L36 22 L32 34 L40 46 L38 64z','#A1887F')+P('M0 14 H30 L32 18 H0z','#7CB342',0)+P('M36 50 Q50 46 64 50 V64 H38z','#29B6F6',0)+S('M10 26 l8 4 M14 40 l10 2 M28 32 l-6 6',`stroke="#795548" stroke-width="1.5"`)+tx('🕊️',50,20,10),
 reef:sky('#4FC3F7')+P('M0 54 Q32 48 64 54 V64 H0z','#FFE082',0)+K('M10 54 V40 M10 46 l-5 -6 M10 44 l5 -8','#FF7043',3.5)+K('M30 54 V36 M30 44 l-6 -8 M30 42 l6 -8','#EC407A',3.5)+P('M44 54 q0 -14 8 -14 q8 0 8 14z','#AB47BC')+S('M46 50 q6 -8 12 0',T)+tx('🐠',24,22,10)+tx('🐟',46,18,8),
});
// ---- weather ----
const cloud=(y,c)=>P(`M12 ${y+8} q-8 0 -8 -7 q0 -7 8 -7 q2 -10 12 -10 q8 0 12 6 q4 -4 10 -2 q8 2 8 10 q6 0 6 6 q0 4 -6 4z`,c||'#ECEFF1');
Object.assign(I,{
 frost:Rc(6,6,52,52,'#E1F5FE',4)+[[20,22,8],[42,18,6],[30,42,10],[50,46,5]].map(([x,y,r])=>[0,60,120].map(a=>rot(a,x,y,K(`M${x} ${y-r} V${y+r} M${x-2} ${y-r+2} L${x} ${y-r+4} L${x+2} ${y-r+2}`,'#4FC3F7',1.6))).join('')).join('')+S('M32 6 V58 M6 32 H58',`stroke="#FFFFFF" stroke-width="3"`),
 icicle:sky()+P('M0 8 H64 V18 H0z','#8D6E63')+P('M0 18 H64 V20 H0z','#FFFFFF',0)+[[6,30],[14,44],[22,34],[30,54],[38,38],[46,48],[54,32],[60,26]].map(([x,y],i)=>P(`M${x-4} 20 L${x} ${y} L${x+4} 20z`,'#E1F5FE',T)).join(''),
 hail:sky('#CFD8DC')+cloud(16,'#90A4AE')+[[14,34],[26,42],[38,36],[50,44],[20,52],[34,56],[46,56]].map(([x,y])=>ci(x,y,3.4,'#FFFFFF',T)).join(''),
 monsoon:sky('#90A4AE')+cloud(14,'#546E7A')+Array.from({length:9},(_,i)=>K(`M${8+i*6} ${30+i%3*3} l-6 14`,'#1E88E5',2)).join('')+P('M0 56 q16 -4 32 0 t32 0 V64 H0z','#4FC3F7',0),
 gale:sky()+K('M30 60 Q32 40 40 30','#6D4C41',4)+el(46,24,14,9,'#66BB6A',T,30)+K('M4 18 h22 q6 0 6 -5 M2 32 h16 M6 44 h20 q6 0 6 5','#FFFFFF',3)+S('M4 18 h22 q6 0 6 -5 M2 32 h16 M6 44 h20 q6 0 6 5',`stroke="#90A4AE" stroke-width="1"`)+tx('🍃',20,54,9),
});
// ---- rocks and gems ----
const gem=(c,d)=>P('M14 24 L22 12 H42 L50 24 L32 54z',c)+P('M14 24 H50 M22 12 L28 24 L32 54 L36 24 L42 12 M28 24 L32 12 L36 24',N,`stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1.4"`)+P('M14 24 L22 12 H42 L50 24 L32 54z',N)+P('M24 16 l4 6 h-6z','#FFFFFF',0)+(d||'');
Object.assign(I,{
 ruby:gem('#E53935'),sapphire:gem('#1E40AF'),topaz:gem('#FFB300'),
 emerald:Rc(14,14,36,36,'#2E7D32',4)+Rc(20,20,24,24,'#43A047',2,`stroke="#A5D6A7" stroke-width="1.4"`)+S('M14 14 L20 20 M50 14 L44 20 M14 50 L20 44 M50 50 L44 44',`stroke="#A5D6A7" stroke-width="1.4"`)+P('M24 24 l6 0 l-6 6z','#FFFFFF',0),
 amethyst:P('M8 56 h48 l-6 -8 h-36z','#9E9E9E')+[[16,24,8],[26,12,10],[38,18,9],[48,30,7]].map(([x,y,w])=>P(`M${x-w/2} 50 V${y+6} L${x} ${y} L${x+w/2} ${y+6} V50z`,'#9575CD')+S(`M${x} ${y} V50`,`stroke="#D1C4E9" stroke-width="1"`)).join(''),
 opal:el(32,32,22,16,'#E1F5FE')+el(26,28,8,5,'#F48FB1',0,-20)+el(38,36,8,5,'#80DEEA',0,20)+el(36,26,5,3,'#FFF59D',0)+el(26,38,5,3,'#A5D6A7',0)+el(32,32,22,16,'none'),
 jade:ci(32,32,24,'#66BB6A')+ci(32,32,8,'#E8F5E9')+ci(32,32,16,'none',`stroke="#A5D6A7" stroke-width="1.5"`)+K('M32 52 V62','#E53935',2),
 quartz:P('M10 58 h44 l-4 -6 h-36z','#BCAAA4')+[[22,18,10],[34,8,12],[46,22,9]].map(([x,y,w])=>P(`M${x-w/2} 52 V${y+8} L${x} ${y} L${x+w/2} ${y+8} V52z`,'#F5F5F5')+S(`M${x} ${y} V52`,`stroke="#B0BEC5" stroke-width="1"`)).join(''),
 coal:[[18,40,12],[40,42,13],[30,24,11],[50,26,8]].map(([x,y,r])=>P(`M${x-r} ${y} l${r*.4} -${r*.8} l${r} -${r*.2} l${r*.6} ${r} l-${r*.4} ${r*.8} l-${r} ${r*.1}z`,'#263238')).join('')+P('M26 20 l4 -1','none',`stroke="#90A4AE" stroke-width="1.5"`),
 marble:P('M6 22 L40 14 L58 22 V44 L24 52 L6 44z','#FAFAFA')+P('M6 22 L24 30 L58 22 M24 30 V52',N,T)+S('M10 26 q8 2 10 10 t4 12 M30 22 q6 6 16 2 M36 36 q6 4 6 12',`stroke="#90A4AE" stroke-width="1.2"`),
 copper:[0,1,2,3,4].map(i=>el(32,22+i*6,18,6,'none',`stroke="#D9773C" stroke-width="3"`)).join('')+K('M50 22 q8 -2 10 -10','#D9773C',3)+P('M8 52 l8 -6 l10 4 l-4 8z','#B87333'),
});
// ---- mammal parts and missing mammals ----
Object.assign(I,{
 sealion:sky('#B3E5FC')+P('M0 54 h64 v10 h-64z','#4FC3F7',0)+P('M18 56 q-6 -20 6 -32 q4 -14 14 -12 q8 2 6 10 q-2 4 -6 4 q-2 12 2 30z','#6D4C41')+ci(38,16,1.5,O,0)+P('M44 18 l6 1 l-6 2z','#3E2723',0)+P('M24 46 q-10 4 -14 10 h12z M34 50 q10 0 14 6 h-14z','#5D4037')+ci(46,10,4,'#FFFFFF',T),
 walrus:P('M6 56 q-2 -24 18 -30 q12 -14 26 -4 q8 8 4 20 q8 10 4 14z','#A1887F')+ci(38,26,2,O,0)+ci(48,26,2,O,0)+el(43,36,9,6,'#BCAAA4',T)+P('M38 40 l2 14 l2 -14z M45 40 l2 14 l2 -14z','#FFFDE7')+S('M36 34 l-6 -1 M36 36 l-6 1 M50 34 l6 -1 M50 36 l6 1',T),
 tusk:P('M8 12 q36 0 48 40 q-4 6 -8 2 q-12 -30 -40 -34z','#FFF8E1')+S('M16 16 q16 2 28 16',T),
 antler:K('M32 60 V40 M32 40 Q14 30 14 8 M14 22 Q6 18 4 10 M16 32 Q8 30 4 24 M32 40 Q50 30 50 8 M50 22 Q58 18 60 10 M48 32 Q56 30 60 24','#8D6E63',4),
 whisk:ci(32,34,20,'#FFB74D')+P('M14 24 L12 6 L26 16z M50 24 L52 6 L38 16z','#FFB74D')+ci(25,30,2.5,O,0)+ci(39,30,2.5,O,0)+P('M30 37 h4 l-2 3z','#F06292',0)+S('M4 36 h18 M4 44 l18 -4 M60 36 h-18 M60 44 l-18 -4',T)+ring(13,40,9)+ring(51,40,9),
 pouch:P('M18 60 q-8 -22 4 -40 q2 -14 12 -14 q10 0 10 10 q8 10 6 20 q2 12 -4 24z','#C8956D')+P('M18 6 l-2 -6 l6 4z','#C8956D')+ci(38,14,1.6,O,0)+P('M22 40 q12 6 24 0 q0 14 -12 16 q-12 -2 -12 -16z','#B07A52')+ci(34,38,5,'#C8956D',T)+ci(33,37,1,O,0)+ring(34,44,11),
});
// ---- birds ----
const twig=K('M4 50 H60','#795548',3.5);
const bird=(c,o)=>{o=o||{};return (o.perch===false?'':twig)+(o.tail||P('M40 36 l18 8 l-4 4z',o.tc||c))+el(30,34,14,10,c)+(o.belly?el(26,38,8,5,o.belly,0):'')+el(34,32,9,6,o.wc||c,T,-10)+ci(18,24,8,o.hc||c)+ci(16,22,1.6,O,0)+(o.beak||P('M10 24 l-6 2 l6 2z','#FF8F00',T))+(o.perch===false?'':K('M28 44 v6 M33 44 v6','#FF8F00',1.8))+(o.x||'')};
Object.assign(I,{
 canary:bird('#FFEB3B',{wc:'#FDD835'}),
 sparrow:bird('#A1887F',{wc:'#6D4C41',belly:'#EFEBE9',hc:'#8D6E63',x:P('M14 26 l6 4','none',`stroke="#3E2723" stroke-width="2"`)}),
 swallow:bird('#1A237E',{tail:P('M40 36 L62 30 L50 40 L62 50z','#1A237E'),belly:'#FFFFFF',x:ci(14,28,3,'#E64A19',0)}),
 crow:bird('#263238',{beak:P('M10 22 l-8 3 l8 3z','#37474F',T),wc:'#37474F'}),
 wood:K('M48 0 V64','#795548',8)+bird('#212121',{perch:false,tail:P('M38 40 l8 14 l4 -4z','#212121'),belly:'#FFFFFF',x:P('M12 18 q6 -6 12 0z','#E53935',0)+K('M38 42 l6 2 M38 30 l6 -2','#FF8F00',1.8),beak:P('M10 24 l-7 1 l7 2z','#424242',T)}).replace(/translate/,''),
 gull:bird('#FFFFFF',{wc:'#90A4AE',tc:'#37474F',beak:P('M10 23 l-7 2 l7 2z','#FFD600',T)}),
 cockatoo:bird('#FAFAFA',{x:P('M20 16 l-2 -12 l4 8 l2 -10 l2 12z','#FFEB3B',T),beak:P('M11 22 q-6 1 -5 6 q3 -2 5 0z','#424242',T)}),
 humming:tx('🌺',48,18,18)+K('M44 22 L54 18','#424242',1.5)+rot(-20,28,36,el(28,38,10,6,'#43A047')+ci(18,34,5,'#43A047')+ci(17,33,1.2,O,0)+K('M13 34 h-11','#424242',1.5)+P('M36 38 l10 4 l-8 2z','#2E7D32',T)+el(30,28,10,4,'#A5D6A7',T,-30)),
 stork:K('M28 44 V62 M34 44 V62','#E53935',2)+el(32,36,14,9,'#FFFFFF')+P('M38 32 q12 2 18 12 q-12 0 -18 -4z','#212121',T)+K('M22 32 Q16 22 18 12','#FFFFFF',5)+S('M22 32 Q16 22 18 12',T)+ci(18,10,5,'#FFFFFF')+P('M14 10 l-12 4 l12 0z','#E53935',T)+ci(17,9,1.2,O,0),
 pelican:`<path d="M0 56 h64 v8 h-64z" fill="#4FC3F7"/>`+el(36,42,18,11,'#FAFAFA')+el(40,40,10,6,'#ECEFF1',T,-10)+K('M26 36 Q20 26 22 16','#FAFAFA',6)+S('M26 36 Q20 26 22 16',T)+ci(22,14,6,'#FAFAFA')+P('M18 12 L2 18 L18 18z','#FFB300',T)+P('M18 18 L4 19 Q8 30 20 24z','#FFCC80',T)+ci(22,12,1.3,O,0),
 ostrich:K('M30 44 L26 62 M38 44 L42 62','#FFAB91',3)+el(36,36,16,11,'#212121')+P('M48 34 q10 -4 12 4 q-6 2 -12 0z','#FFFFFF',T)+K('M24 34 Q20 20 22 8','#FFAB91',4)+ci(22,8,4.5,'#FFAB91',T)+P('M18 8 l-6 2 l6 1z','#FF7043',T)+ci(21,7,1.2,O,0),
});
// ---- amphibians, reptiles, fish ----
Object.assign(I,{
 iguana:K('M50 40 Q62 44 60 56','#43A047',4)+el(36,38,16,8,'#66BB6A')+P('M20 30 q-12 0 -16 6 q4 6 16 4z','#66BB6A')+ci(14,33,1.5,O,0)+Array.from({length:8},(_,i)=>P(`M${18+i*4} ${30-(i<2?0:0)} l2 -6 l2 6z`,'#2E7D32',0)).join('')+K('M26 44 l-4 10 M44 44 l4 10','#43A047',3)+el(18,40,4,5,'#FFB74D',T),
 toad:el(32,40,22,14,'#8D6E63')+ci(22,28,6,'#8D6E63')+ci(42,28,6,'#8D6E63')+ci(22,27,3,'#FFD600',T)+ci(42,27,3,'#FFD600',T)+ci(22,27,1.5,O,0)+ci(42,27,1.5,O,0)+S('M22 42 q10 6 20 0',T)+[[18,46],[28,50],[40,48],[46,40],[16,38]].map(([x,y])=>ci(x,y,2,'#6D4C41',0)).join('')+P('M10 50 l-6 8 h10z M54 50 l6 8 h-10z','#8D6E63',T),
 tadpole:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+[[20,24,0],[44,42,1]].map(([x,y,f])=>K(`M${x+6} ${y} q8 ${f?6:-6} 16 0 q6 ${f?-4:4} 12 0`,'#37474F',3)+el(x,y,8,6,'#37474F',0)+ci(x-3,y-2,1.5,'#FFFFFF',0)).join(''),
 seahorse:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+P('M28 10 q12 0 12 10 q0 6 -6 10 q8 6 6 16 q-2 10 -10 12 q-8 2 -8 -6 q0 -6 6 -4 q4 0 4 -4 q0 -6 -8 -8 q-4 -2 -2 -10 l-8 -2 l2 -6 l8 2 q0 -10 4 -10z','#FFB300')+ci(32,16,1.6,O,0)+P('M40 32 l6 -2 l-4 6z','#FFCA28',T)+[22,28,34,40].map(y=>S(`M30 ${y} h6`,T)).join(''),
 ray:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+P('M32 10 L60 30 L32 42 L4 30z','#78909C')+K('M32 42 Q36 52 32 62','#546E7A',2.5)+ci(26,24,1.6,O,0)+ci(38,24,1.6,O,0)+[[22,30],[42,30],[32,34]].map(([x,y])=>ci(x,y,1.8,'#B0BEC5',0)).join(''),
 koi:`<rect width="64" height="64" rx="8" fill="#26A69A"/>`+P('M32 6 q12 10 8 32 q-2 8 -8 10 q-6 -2 -8 -10 q-4 -22 8 -32z','#FFFFFF')+P('M32 48 l-10 12 l10 -4 l10 4z','#FF7043',T)+P('M28 14 q8 -4 10 6 q-6 4 -10 -6z M26 28 q6 2 6 10 q-6 0 -6 -10z M36 32 q4 4 2 10 q-4 -4 -2 -10z','#FF5722',0)+P('M24 24 l-10 6 l10 2z M40 24 l10 6 l-10 2z','#FFFFFF',T)+ci(29,12,1.3,O,0)+ci(35,12,1.3,O,0),
});
// ---- small creatures ----
const wing=(x,y,rx,ry,a,c)=>el(x,y,rx,ry,c||'#E1F5FE',`stroke="#2A2F6B" stroke-width="1.2"`,a);
Object.assign(I,{
 termite:P('M8 60 Q14 30 24 20 Q30 6 36 18 Q48 30 56 60z','#BCAAA4')+[[24,40],[34,30],[40,46],[30,52]].map(([x,y])=>el(x,y,2.5,3.5,'#5D4037',0)).join('')+el(52,52,5,3,'#FFF3E0')+ci(46,52,3,'#D7A86E',T),
 wasp:wing(26,18,10,5,-30)+wing(36,18,10,5,30)+el(32,28,5,5,'#FDD835')+ci(32,20,5,'#212121')+el(32,44,8,13,'#FDD835')+[38,44,50].map(y=>Rc(24,y,16,3,'#212121',0,0)).join('')+P('M32 57 l-2 0 l2 5 l2 -5z','#212121',0)+K('M29 16 l-4 -8 M35 16 l4 -8','#212121',1.5),
 moth:P('M32 26 Q14 6 6 20 Q4 34 30 34z','#A1887F')+P('M32 26 Q50 6 58 20 Q60 34 34 34z','#A1887F')+P('M30 34 Q10 40 14 54 Q24 54 32 38z M34 34 Q54 40 50 54 Q40 54 32 38z','#8D6E63')+ci(18,22,4,'#FFF3E0',T)+ci(46,22,4,'#FFF3E0',T)+el(32,36,4,14,'#6D4C41')+K('M30 22 q-6 -8 -10 -10 M34 22 q6 -8 10 -10','#5D4037',1.5),
 cocoon:K('M8 8 H56','#795548',4)+K('M32 8 v6','#BDBDBD',1.5)+el(32,36,11,22,'#D7CCC8')+S('M22 26 q10 4 20 0 M21 36 q11 4 22 0 M22 46 q10 4 20 0',T)+P('M44 8 q8 -2 10 6 q-8 2 -10 -6z','#66BB6A',T),
 hopper:P('M10 38 q20 -12 46 -6 q2 4 -2 6 q-24 6 -44 0z','#7CB342')+ci(12,34,6,'#8BC34A')+ci(10,32,1.6,O,0)+K('M10 28 Q20 8 36 6 M12 28 Q26 14 42 14','#558B2F',1.2)+P('M30 34 L50 18 L54 22 L40 38z','#689F38',T)+K('M50 20 L56 44 M24 40 l-4 12 M30 40 l2 12','#558B2F',2),
 centi:Array.from({length:9},(_,i)=>{const x=10+i*5.5,y=34+Math.sin(i*0.9)*8;return K(`M${x} ${y} l-3 -8 M${x} ${y} l-3 8`,'#5D4037',1.5)+ci(x,y,4,'#E64A19',T)}).join('')+ci(7,30,4,'#BF360C',T)+K('M5 28 l-4 -6 M8 27 l1 -8','#5D4037',1.5),
 dragon:wing(20,22,14,4,-15,'#E1F5FE')+wing(44,22,14,4,15,'#E1F5FE')+wing(20,32,13,4,15,'#E1F5FE')+wing(44,32,13,4,-15,'#E1F5FE')+K('M32 30 V62','#1E88E5',5)+el(32,24,4,7,'#1E88E5',T)+ci(32,15,4.5,'#1565C0',T)+ci(30,14,1.5,'#B3E5FC',0)+ci(34,14,1.5,'#B3E5FC',0),
 slug:P('M6 48 q4 -14 22 -14 q20 0 30 14z','#FFB74D')+K('M12 38 l-4 -10 M16 36 l-1 -10','#FFB74D',2.5)+ci(8,28,2,'#5D4037',0)+ci(15,26,2,'#5D4037',0)+P('M30 36 q8 -2 14 6','none',`stroke="#F57C00" stroke-width="1.5"`)+`<path d="M58 50 h4" stroke="#E0E0E0" stroke-width="2"/>`,
 starfish:`<rect width="64" height="64" rx="8" fill="#FFE082"/>`+P(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?10:26;return (i?'L':'M')+(32+r*Math.cos(a)).toFixed(1)+' '+(34+r*Math.sin(a)).toFixed(1)}).join(' ')+'z','#FF7043')+[[32,18],[46,30],[40,46],[24,46],[18,30],[32,34]].map(([x,y])=>ci(x,y,1.6,'#FFCCBC',0)).join(''),
 jelly:`<rect width="64" height="64" rx="8" fill="#0D47A1"/>`+[18,26,34,42,50].map((x,i)=>K(`M${x} 30 q${i%2?4:-4} 8 0 14 q${i%2?-4:4} 8 0 14`,'#F8BBD0',2)).join('')+P('M10 32 q0 -24 22 -24 q22 0 22 24 q-6 -4 -11 0 q-5 -4 -11 0 q-5 -4 -11 0 q-6 -4 -11 0z','#F48FB1',`stroke="#FCE4EC" stroke-width="1.5"`)+ci(26,20,2,'#FCE4EC',0),
 antenna:el(32,46,16,14,'#5D4037')+ci(26,42,4,'#212121',T)+ci(38,42,4,'#212121',T)+K('M26 34 Q18 18 8 12 M38 34 Q46 18 56 12','#3E2723',2.5)+ring(12,16,8)+ring(52,16,8),
});
// ---- trees and flowers ----
const fl5=(x,y,r,c,cc)=>[0,72,144,216,288].map(a=>rot(a,x,y,el(x,y-r,r*.55,r*.8,c,T))).join('')+ci(x,y,r*.45,cc||'#FFD54F',T);
Object.assign(I,{
 branch:K('M2 54 Q30 40 62 14','#795548',5)+K('M30 40 Q34 24 46 18 M18 48 Q14 34 18 24','#795548',3)+[[44,16,30],[58,12,-20],[50,26,60],[18,22,-30],[32,30,10],[26,44,80]].map(([x,y,a])=>el(x,y,7,3.5,'#66BB6A',T,a)).join(''),
 twig:K('M10 54 L52 12 M34 30 L46 34 M24 40 L20 28','#8D6E63',2.5)+el(50,36,5,2.5,'#81C784',T,20)+el(19,25,5,2.5,'#81C784',T,-60)+ci(52,12,2,'#A5D6A7',T),
 bark:Rc(4,4,56,56,'#8D6E63',6)+[10,22,34,46].map((x,i)=>K(`M${x} 4 q${i%2?6:-6} 14 0 28 q${i%2?-6:6} 14 0 28`,'#5D4037',2.5)).join('')+el(30,32,5,7,'#4E342E',0),
 root:P('M0 34 H64 V64 H0z','#8D6E63',0)+P('M0 34 H64','none',`stroke="#5D4037" stroke-width="2"`)+Rc(26,0,12,36,'#795548',0,T)+K('M30 34 Q20 46 8 50 M34 34 Q44 48 58 50 M32 36 Q30 50 32 62 M28 38 Q18 56 14 62 M36 38 Q48 56 50 62','#D7CCC8',3)+ring(20,47,9),
 oak:P('M32 6 q6 2 4 8 q8 -2 8 6 q-6 2 -2 6 q8 0 6 8 q-8 0 -6 6 q4 6 -4 8 l-6 -4 l-6 4 q-8 -2 -4 -8 q2 -6 -6 -6 q-2 -8 6 -8 q4 -4 -2 -6 q0 -8 8 -6 q-2 -6 4 -8z','#7CB342')+K('M32 14 V50','#558B2F',1.5)+K('M32 50 V58','#795548',3)+el(48,50,6,7,'#A1887F')+P('M41 46 q7 -8 14 0z','#6D4C41'),
 willow:K('M32 62 V28','#6D4C41',5)+P('M14 28 q18 -26 36 0z','#9CCC65')+[10,16,22,28,36,42,48,54].map((x,i)=>K(`M${x+2} 24 q${x<32?-3:3} 14 ${x<32?-2:2} 30`,'#8BC34A',2.5)).join(''),
 berry:K('M32 4 Q34 16 30 26 M30 14 Q42 14 46 6','#558B2F',2)+el(44,8,6,3,'#66BB6A',T,-20)+[[22,34],[34,32],[28,44],[40,44],[18,46],[34,54],[22,56]].map(([x,y])=>ci(x,y,6,'#C62828')+ci(x-2,y-2,1.5,'#FFCDD2',0)).join(''),
 petal:K('M32 34 V62','#43A047',3)+fl5(32,24,12,'#F8BBD0')+ring(32,10,9)+rot(30,52,50,el(52,50,4,6,'#F8BBD0',T)),
 stalk:K('M14 56 Q30 40 44 18','#558B2F',3)+el(48,14,10,6,'#66BB6A',T,-40)+ring(30,38,9),
 poppy:K('M32 34 V62 M32 50 q-8 -2 -10 -8','#558B2F',3)+[0,90,180,270].map(a=>rot(a,32,24,el(32,14,10,9,'#E53935',T))).join('')+ci(32,24,5,'#212121',0),
 thistle:K('M32 32 V62','#558B2F',3)+P('M22 50 l-10 -4 l6 -2 l-4 -6 l8 4z M42 50 l10 -4 l-6 -2 l4 -6 l-8 4z','#7CB342',T)+P('M24 34 q8 10 16 0 q2 -8 -8 -8 q-10 0 -8 8z','#8BC34A')+S('M26 30 l12 6 M38 30 l-12 6',T)+Array.from({length:9},(_,i)=>K(`M${24+i*2} 26 L${20+i*3} 8`,'#AB47BC',2)).join(''),
});
// ---- town ----
const bld=(x,y,w,h,c,wc)=>Rc(x,y,w,h,c,1)+(()=>{let o='';for(let r=y+4;r<y+h-5;r+=7)for(let q=x+3;q<x+w-4;q+=6)o+=Rc(q,r,3.5,4,wc||'#FFF59D',0,0);return o})();
const road=`<rect width="64" height="64" rx="8" fill="#90A4AE"/>`;
Object.assign(I,{
 street:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+bld(2,8,16,34,'#EF9A9A')+bld(46,12,16,30,'#90CAF9')+P('M18 42 L28 26 H36 L46 42z','#B0BEC5',0)+P('M0 42 H64 V64 H0z','#616161',0)+`<path d="M32 46 V62" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 3"/>`+P('M0 42 h64 v3 h-64z','#E0E0E0',0)+tx('🚗',18,54,10),
 kerb:P('M0 0 H64 V30 H0z','#BDBDBD',0)+P('M0 30 H64 V36 H0z','#EEEEEE',T)+P('M0 36 H64 V64 H0z','#616161',0)+[8,24,40,56].map(x=>S(`M${x} 0 V30`,T)).join('')+S('M0 14 H64',T)+rr(2,27,60,12),
 corner:road+P('M0 0 H36 V36 H0z','#E0E0E0',0)+bld(2,2,30,30,'#FFCC80')+P('M36 0 v36 H0',N,`stroke="#FFFFFF" stroke-width="2"`)+K('M38 40 h20 M42 46 h20','#FFFFFF',0)+ring(36,36,9),
 inter:road+[[0,0],[40,0],[0,40],[40,40]].map(([x,y])=>Rc(x,y,24,24,'#81C784',x||y?0:0,0)).join('')+Rc(0,0,64,64,'none',8,0)+`<g stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 3"><path d="M32 0 V24 M32 40 V64 M0 32 H24 M40 32 H64"/></g>`+[26,30,34,38].map(x=>Rc(x-1,24,2,4,'#FFFFFF',0,0)).join(''),
 pave:P('M0 0 H64 V64 H0z','#E0E0E0',0)+Array.from({length:16},(_,i)=>Rc((i%4)*16,Math.floor(i/4)*16,16,16,i%2?'#EEEEEE':'#E0E0E0',0,T)).join('')+tx('🚶',32,30,26),
 flats:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+Rc(12,4,40,58,'#FFE0B2')+Array.from({length:6},(_,r)=>[0,1,2].map(c=>Rc(16+c*12,8+r*8,8,5,'#81D4FA',0,T)+K(`M${15+c*12} ${14+r*8} h10`,'#8D6E63',1.5)).join('')).join('')+Rc(28,54,8,8,'#8D6E63',0,T),
 alley:P('M0 0 L24 20 V52 L0 64z','#BCAAA4')+P('M64 0 L40 20 V52 L64 64z','#A1887F')+P('M24 20 H40 V52 H24z','#B3E5FC',0)+P('M0 64 L24 52 H40 L64 64z','#757575',0)+tx('🐈',32,56,8)+K('M6 20 l10 6 M6 34 l10 4','#8D6E63',2),
 sign:K('M32 24 V62','#455A64',3.5)+Rc(4,8,56,18,'#2E7D32',3,`stroke="#FFFFFF" stroke-width="2"`)+wd('Jalan Bunga',32,17.5,8,'#FFFFFF'),
 sky:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+bld(6,24,14,38,'#90A4AE','#E1F5FE')+bld(24,4,16,58,'#5C6BC0','#C5CAE9')+K('M32 4 V-4','#455A64',2)+bld(44,16,14,46,'#4DB6AC','#E0F2F1'),
 manhole:road+ci(32,32,24,'#616161')+ci(32,32,20,'#757575',T)+`<g stroke="#424242" stroke-width="2"><path d="M14 32 H50 M32 14 V50 M19 19 L45 45 M45 19 L19 45"/></g>`+ci(32,32,6,'#616161',T),
 avenue:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+P('M0 34 H64 V64 H0z','#81C784',0)+P('M28 34 h8 l20 30 h-48z','#757575',0)+`<path d="M32 36 V62" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3 3"/>`+[[22,36,3],[16,42,4],[8,52,6],[42,36,3],[48,42,4],[56,52,6]].map(([x,y,r])=>Rc(x-1,y,2,r*1.6,'#6D4C41',0,0)+ci(x,y,r,'#43A047',T)).join(''),
 drain:P('M0 0 H64 V64 H0z','#BDBDBD',0)+Rc(10,14,44,36,'#424242',3)+[16,24,32,40,48].map(x=>Rc(x-2,18,4,28,'#9E9E9E',1,0)).join('')+P('M0 6 q20 6 30 8','none',`stroke="#4FC3F7" stroke-width="3"`),
 bollard:P('M0 50 H64 V64 H0z','#BDBDBD',0)+[12,32,52].map(x=>Rc(x-5,20,10,32,'#FFB300',5)+Rc(x-5,28,10,4,'#212121',0,0)).join(''),
});
// ---- buildings ----
const stone='#BCAAA4';
const crenel=(x,y,w)=>Array.from({length:Math.floor(w/6)},(_,i)=>Rc(x+i*6,y-4,4,4,stone,0,T)).join('');
Object.assign(I,{
 moat:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+Rc(10,18,44,30,stone)+crenel(10,18,46)+Rc(26,32,12,16,'#5D4037',6,T)+P('M0 48 H64 V64 H0z','#29B6F6',0)+S('M6 54 h8 M30 58 h10 M48 54 h8',`stroke="#E1F5FE" stroke-width="2"`)+rr(1,46,62,16),
 tower:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+Rc(22,14,20,48,stone)+crenel(20,14,26)+Rc(28,22,8,10,'#5D4037',4,T)+Rc(27,46,10,16,'#5D4037',5,T)+[[24,40],[36,36],[30,56]].map(([x,y])=>Rc(x,y,4,2,'#A1887F',0,0)).join(''),
 dome:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+Rc(8,40,48,22,'#FFF8E1')+[14,22,30,38,46].map(x=>Rc(x,44,4,18,'#FFFFFF',0,T)).join('')+Rc(14,34,36,6,'#FFF8E1',0)+P('M14 34 q0 -24 18 -24 q18 0 18 24z','#4DB6AC')+K('M32 10 V4','#FFB300',2)+ci(32,3,2,'#FFB300',0),
 spire:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+P('M24 32 L32 2 L40 32z','#78909C')+Rc(22,32,20,30,stone)+Rc(28,38,8,10,'#4FC3F7',4,T)+Rc(28,52,8,10,'#5D4037',4,T)+K('M32 2 V-2','#FFB300',2),
 turret:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+Rc(4,30,40,32,stone)+crenel(4,30,40)+Rc(38,18,20,44,stone)+P('M36 18 L48 2 L60 18z','#1E88E5')+Rc(44,26,6,8,'#5D4037',3,T)+ring(48,22,13),
 dam:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+P('M0 20 Q10 14 20 20 V64 H0z','#29B6F6',0)+P('M20 14 H30 L40 64 H20z','#BDBDBD')+P('M40 58 Q52 54 64 58 V64 H40z','#4FC3F7',0)+K('M32 26 q4 14 10 30 M34 24 q6 16 14 32','#E1F5FE',2)+P('M44 30 L58 20 L64 30 V40 L50 44z','#81C784',0),
 cath:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+Rc(8,22,14,40,stone)+Rc(42,22,14,40,stone)+P('M8 22 L15 6 L22 22z M42 22 L49 6 L56 22z','#78909C')+Rc(22,30,20,32,'#D7CCC8')+P('M22 30 L32 18 L42 30z','#78909C')+ci(32,38,5,'#E1F5FE',T)+[0,45,90,135].map(a=>rot(a,32,38,S('M27 38 h10',`stroke="#E53935" stroke-width="1"`))).join('')+P('M27 62 V52 q5 -6 10 0 V62z','#5D4037',T)+Rc(13,30,4,8,'#4FC3F7',2,T)+Rc(47,30,4,8,'#4FC3F7',2,T),
 arch:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+P('M6 62 V30 Q6 6 32 6 Q58 6 58 30 V62 H44 V32 Q44 20 32 20 Q20 20 20 32 V62z',stone)+[[12,40],[50,44],[12,52],[52,30]].map(([x,y])=>Rc(x-3,y,6,3,'#A1887F',0,0)).join('')+P('M28 6 h8 l-1 14 h-6z','#A1887F',T),
});
// ---- time ----
const face=(x)=>ci(32,32,26,'#FFFFFF')+Array.from({length:12},(_,i)=>rot(i*30,32,32,K('M32 9 v3','#2A2F6B',i%3?1.5:3))).join('')+(x||'')+ci(32,32,2.5,O,0);
const hand=(a,l,c,w)=>rot(a,32,32,K(`M32 32 V${32-l}`,c,w));
const sector=(a0,a1,c)=>{const p=a=>[(32+24*Math.sin(a*Math.PI/180)).toFixed(1),(32-24*Math.cos(a*Math.PI/180)).toFixed(1)];const[x0,y0]=p(a0),[x1,y1]=p(a1);return `<path d="M32 32 L${x0} ${y0} A24 24 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}z" fill="${c}"/>`};
const stdh=hand(120,12,O,4)+hand(0,18,O,3)+hand(200,20,'#E53935',1.2);
const scene=(c1,c2,x)=>`<defs></defs><rect width="64" height="64" rx="8" fill="${c1}"/><rect y="32" width="64" height="32" fill="${c2}"/>`+(x||'');
const hills='#558B2F';
const hz=P('M0 46 Q16 40 32 46 T64 46 V64 H0z','#689F38',0);
Object.assign(I,{
 hourh:face(stdh)+rot(120,32,32,ring(32,22,6)),
 minh:face(stdh)+ring(32,17,6),
 sech:face(stdh)+rot(200,32,32,ring(32,16,6)),
 hour:face(sector(0,359.9,'#C8E6C9')+hand(0,20,O,3))+P('M50 10 a24 24 0 0 1 6 10 l-6 -1z','#43A047',0)+wd('60',32,46,8,'#2E7D32'),
 minute:face(sector(0,6,'#FFAB91')+hand(6,20,O,3))+wd('1',32,46,9,'#E64A19'),
 half:face(sector(0,180,'#BBDEFB')+hand(180,20,O,3))+wd('30',22,32,8,'#1565C0'),
 quarter:face(sector(0,90,'#FFF59D')+hand(90,20,O,3))+wd('15',40,24,8,'#F57F17'),
 sunset:`<rect width="64" height="64" rx="8" fill="#FF8A65"/>`+`<rect width="64" height="22" rx="8" fill="#FFB74D"/>`+ci(32,44,14,'#FFEB3B',0)+P('M0 44 H64 V64 H0z','#5C6BC0',0)+S('M14 50 h10 M38 50 h12 M22 56 h20',`stroke="#FFCC80" stroke-width="2"`),
 dawn:`<rect width="64" height="64" rx="8" fill="#9FA8DA"/>`+P('M0 30 Q32 20 64 30 V46 H0z','#F8BBD0',0)+el(32,46,22,6,'#FFCC80',0)+hz+ci(52,10,1.4,'#FFFFFF',0),
 morning:`<rect width="64" height="64" rx="8" fill="#B3E5FC"/>`+ci(14,30,9,'#FFD54F',T)+hz+tx('🐓',46,44,12),
 midday:`<rect width="64" height="64" rx="8" fill="#4FC3F7"/>`+ci(32,14,10,'#FFEB3B',T)+Array.from({length:8},(_,i)=>rot(i*45,32,14,K('M32 0 v-3','#FFEB3B',2))).join('')+hz+tx('🌳',32,46,12),
 after:`<rect width="64" height="64" rx="8" fill="#81D4FA"/>`+ci(48,24,9,'#FFCA28',T)+hz+K('M18 46 l-8 6','#33691E',3)+tx('🌳',18,40,12),
 dusk:`<rect width="64" height="64" rx="8" fill="#7E57C2"/>`+P('M0 34 Q32 28 64 34 V46 H0z','#F48FB1',0)+hz+ci(48,12,1.5,'#FFF59D',0)+tx('🦇',20,18,10),
 evening:`<rect width="64" height="64" rx="8" fill="#283593"/>`+P('M44 8 a10 10 0 1 0 8 16 a8 8 0 1 1 -8 -16z','#FFF59D',0)+Rc(8,30,20,28,'#5D4037')+P('M6 30 L18 20 L30 30z','#3E2723')+Rc(12,36,6,6,'#FFEB3B',0,T)+Rc(20,36,5,6,'#FFEB3B',0,T)+P('M0 58 H64 V64 H0z','#33691E',0)+ci(56,40,1.2,'#FFFFFF',0),
 midnight:`<rect width="64" height="64" rx="8" fill="#0D1440"/>`+stars+ci(16,16,8,'#FFF59D',0)+`<g transform="translate(26 26) scale(.55)">${face(hand(0,12,O,4)+hand(0,18,O,3))}</g>`,
});
// ---- calendar ----
const cal=(cells,x)=>{let o=Rc(4,6,56,52,'#FFFFFF',4)+`<path d="M8 6 h48 a4 4 0 0 1 4 4 v6 h-56 v-6 a4 4 0 0 1 4 -4z" fill="#E53935" ${L}/>`+K('M18 2 v8 M46 2 v8','#455A64',3);
 for(let r=0;r<5;r++)for(let c=0;c<7;c++){const k=r*7+c,f=cells[k];o+=Rc(7+c*7.3,19+r*7.4,6,6,f||(c>4?'#FFEBEE':'#ECEFF1'),1,0)}return o+(x||'')};
const C=(m)=>{const a={};for(const k in m)a[k]=m[k];return a};
const arr=(x1,x2,y)=>K(`M${x1} ${y} H${x2}`,'#1E88E5',2.5)+P(`M${x2} ${y-4} l${x2>x1?5:-5} 4 l${x2>x1?-5:5} 4z`,'#1E88E5',0);
const TD=17;// today = row 2, Wednesday
const cx=k=>7+(k%7)*7.3+3, cy=k=>19+Math.floor(k/7)*7.4+3;
const rowc=(r,c)=>{const o={};for(let i=0;i<7;i++)o[r*7+i]=c;return o};
Object.assign(I,{
 today:cal({[TD]:'#E53935'})+ring(cx(TD),cy(TD),6),
 yest:cal({[TD]:'#FFCDD2',[TD-1]:'#1E88E5'})+arr(cx(TD)-2,cx(TD-1)+3,cy(TD)-8),
 tomor:cal({[TD]:'#FFCDD2',[TD+1]:'#43A047'})+arr(cx(TD)+2,cx(TD+1)-3,cy(TD)-8),
 dayafter:cal({[TD]:'#FFCDD2',[TD+2]:'#43A047'})+arr(cx(TD)+2,cx(TD+2)-3,cy(TD)-8),
 daybefore:cal({[TD]:'#FFCDD2',[TD-2]:'#1E88E5'})+arr(cx(TD)-2,cx(TD-2)+3,cy(TD)-8),
 week:cal(rowc(2,'#FFB300'))+rr(5,32,54,10),
 weekend:cal({[19]:'#E53935',[20]:'#E53935'})+rr(40,32,19,10),
 workday:cal({14:'#42A5F5',15:'#42A5F5',16:'#42A5F5',17:'#42A5F5',18:'#42A5F5'})+tx('💼',50,52,12),
 fort:cal(Object.assign(rowc(1,'#AB47BC'),rowc(2,'#AB47BC')))+rr(5,24,54,18),
 month:cal(Object.fromEntries(Array.from({length:31},(_,i)=>[i+2,'#FFE082'])))+rr(2,4,60,56),
 year:Array.from({length:12},(_,i)=>{const x=4+(i%4)*15,y=4+Math.floor(i/4)*20;return Rc(x,y,12,17,'#FFFFFF',2)+Rc(x,y,12,5,['#E53935','#FB8C00','#43A047','#1E88E5'][Math.floor(i/3)],2,0)+`<path d="M${x+2} ${y+9} h8 M${x+2} ${y+12} h8" stroke="#B0BEC5" stroke-width="1.5"/>`}).join(''),
 thisw:cal(Object.assign(rowc(2,'#FFE082'),{[TD]:'#E53935'}))+rr(5,32,54,10),
 lastw:cal(Object.assign(rowc(1,'#90CAF9'),{[TD]:'#E53935'}))+rr(5,24,54,10),
 nextw:cal(Object.assign(rowc(3,'#A5D6A7'),{[TD]:'#E53935'}))+rr(5,39,54,10),
});
// ---- ordinal numbers: a rosette with the number ----
const rib=(c)=>P('M22 36 L14 60 L22 56 L26 62 L32 40z M42 36 L50 60 L42 56 L38 62 L32 40z',c,T);
const ord=(n,s,c,rc)=>rib(rc||'#1E88E5')+ci(32,26,22,c)+ci(32,26,17,'none',`stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="2 2"`)+wd(n,s?29:32,27,n.length>1?17:20)+(s?`<text x="${n.length>1?44:40}" y="22" font-size="9" font-family="Arial,sans-serif" font-weight="900" fill="${O}">${s}</text>`:'');
Object.assign(I,{'1st':ord('1','st','#FFD54F','#E53935'),'2nd':ord('2','nd','#E0E0E0','#1E88E5'),'3rd':ord('3','rd','#FFAB76','#43A047'),'4th':ord('4','th','#B3E5FC'),'5th':ord('5','th','#C8E6C9'),'6th':ord('6','th','#FFF59D'),'7th':ord('7','th','#F8BBD0'),'8th':ord('8','th','#D1C4E9'),'9th':ord('9','th','#FFE0B2'),'10th':ord('10','th','#B2DFDB')});
// ---- weights, measures and containers ----
const wt=(t,s,c)=>P(`M${32-s} 56 L${32-s*.7} ${56-s*1.4} H${32+s*.7} L${32+s} 56z`,c||'#546E7A')+ci(32,56-s*1.4-3,4,'none',`stroke="${c||'#546E7A'}" stroke-width="3"`)+wd(t,32,56-s*.6,s*.6,'#FFFFFF');
const rul=(t,u)=>Rc(4,22,56,20,'#FFE082',2)+Array.from({length:11},(_,i)=>S(`M${8+i*4.8} 22 v${i%5?5:9}`,T)).join('')+wd(t,32,36,9);
Object.assign(I,{
 kg:wt('1 kg',22),g:wt('1 g',10,'#90A4AE')+tx('🍬',50,50,9),ton:tx('🚚',32,40,26)+P('M10 14 h44 v12 h-44z','#FFB300',T)+wd('1 t = 1000 kg',32,20,6.5),
 m:K('M6 50 H58','#2A2F6B',2)+K('M6 44 v12 M58 44 v12','#2A2F6B',2)+wd('1 m',32,58,8)+tx('🧒',32,28,30),
 cm:rul('1 cm')+rr(8,18,8,12),
 mm:rul('mm')+ci(20,22,8,'none',`stroke="${RD}" stroke-width="3"`)+K('M14 16 l-6 -6','#455A64',3),
 km:K('M32 30 V62','#455A64',3)+Rc(8,8,48,24,'#1565C0',3,`stroke="#FFFFFF" stroke-width="2"`)+wd('1 km',32,20,13,'#FFFFFF'),
 l:P('M24 10 h16 v6 l6 8 v32 q0 4 -4 4 h-20 q-4 0 -4 -4 v-32 l6 -8z','#E3F2FD')+P('M18 30 h28 v26 q0 4 -4 4 h-20 q-4 0 -4 -4z','#81D4FA',0)+Rc(24,4,16,6,'#1E88E5',1,T)+wd('1 L',32,40,12),
 ml:Rc(28,8,8,40,'#E3F2FD',2)+Rc(28,32,8,16,'#EF9A9A',0,0)+Rc(28,8,8,40,'none',2)+[14,20,26,32,38].map(y=>S(`M28 ${y} h3`,T)).join('')+K('M32 48 v8','#90A4AE',2)+Rc(24,4,16,4,'#90A4AE',1,T)+wd('ml',48,30,10),
 jug:P('M14 14 h30 l2 40 q0 4 -4 4 h-26 q-4 0 -4 -4z','#E3F2FD')+P('M15 32 h30 l1 22 q0 4 -4 4 h-26 q-4 0 -4 -4z','#FFB74D',0)+P('M44 20 q12 2 10 14 q-2 10 -10 10',N,`stroke="#90A4AE" stroke-width="4"`)+P('M14 14 l-6 -4',N,L)+[22,30,38,46].map(y=>S(`M14 ${y} h8`,T)).join(''),
 carton:P('M18 20 L26 10 H44 L50 20 V58 H18z','#FFFFFF')+P('M18 20 h32',N,L)+P('M26 10 l4 10 M44 10 l-4 10',N,T)+Rc(18,30,32,18,'#42A5F5',0,0)+tx('🐄',34,39,12),
 packet:P('M14 12 q18 -4 36 0 l-2 44 q-16 4 -32 0z','#FFB300')+`<path d="M14 12 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4" fill="none" ${T}/>`+tx('🍟',32,36,18),
 tube:rot(-20,32,32,P('M10 22 h36 l8 6 v8 l-8 6 h-36z','#FFFFFF')+Rc(54,28,6,8,'#1E88E5',1,T)+Rc(16,26,22,12,'#E53935',2,0)+`<path d="M10 22 v20" stroke="#2A2F6B" stroke-width="1.5" stroke-dasharray="2 2"/>`)+P('M54 46 q8 2 6 8 q-6 0 -6 -8z','#E1F5FE',T),
 roll:Rc(14,12,30,40,'#FFFFFF',0)+el(44,32,7,20,'#FAFAFA')+el(44,32,3,8,'#BDBDBD',T)+P('M14 52 q-4 4 -8 10 h24 q-4 -6 -6 -10z','#FFFFFF',T)+S('M14 12 v40',T),
 tub:P('M12 22 h40 l-4 34 q0 4 -4 4 h-24 q-4 0 -4 -4z','#F8BBD0')+el(32,22,20,5,'#F48FB1')+Rc(14,32,36,12,'#FFFFFF',0,0)+tx('🍨',32,38,10),
 tin:Rc(16,12,32,44,'#B0BEC5',0)+el(32,12,16,4,'#CFD8DC')+el(32,56,16,4,'#90A4AE')+Rc(16,22,32,24,'#E53935',0,0)+tx('🍅',32,34,12)+Rc(16,12,32,44,'none',0),
 spray:Rc(20,18,24,42,'#43A047',4)+Rc(24,10,16,8,'#90A4AE',2)+Rc(28,4,8,6,'#455A64',1,T)+P('M36 6 l14 -4 v12z','#E1F5FE',0)+ci(52,6,1.5,'#90A4AE',0)+ci(56,10,1.5,'#90A4AE',0)+ci(54,2,1.5,'#90A4AE',0),
 bar:rot(-15,32,32,Rc(8,18,48,28,'#6D4C41',3)+Array.from({length:6},(_,i)=>Rc(12+(i%3)*14,22+Math.floor(i/3)*11,12,9,'#8D6E63',1,T)).join('')+P('M38 18 h18 v28 h-18z','#E53935',0)+Rc(8,18,48,28,'none',3)),
});
for(const k in I)ICO['ds'+k]=I[k]})();

const DKT4=[
 {id:'dsgames',book:1,zh:'游戏',en:'Games',ms:'Permainan',tag:'DK 图解词典 p.272–273',icon:'🎲',hue:'#E1BEE7',sent:DKS.these,w:[['@dschess','chess','catur','国际象棋','mass'],['@dsboard','chessboard','papan catur','棋盘'],['@dsking','king','raja','王'],['@dsqueen','queen','permaisuri','后'],['@dsknight','knight','kuda','马'],['♟️','pawn','bidak','兵'],['@dsdraughts','draughts','dam','国际跳棋','mass'],['🎲','dice','dadu','骰子','pl'],['@dscounter','counter','penanda','筹码'],['@dsdomino','dominoes','domino','多米诺骨牌'],['🎯','dartboard','papan dart','靶盘'],['@dsdarts','darts','dart','飞镖'],['@dsbull','bullseye','tepat sasaran','靶心'],['🧩','jigsaw puzzle','suai gambar','拼图'],['@dscards','cards','kad','纸牌'],['🃏','joker','joker','王牌'],['@dsheart','heart','lekuk','红心'],['@dsclub','club','keriting','梅花'],['🏆','winner','pemenang','赢家'],['@dsstamp','stamp collecting','mengumpul setem','集邮','mass'],['@dsbgame','board games','permainan papan','棋盘游戏']]},
 {id:'dsart',book:1,zh:'美术',en:'Art',ms:'Seni',tag:'DK 图解词典 p.274–275',icon:'🎨',hue:'#FFCCBC',sent:DKS.these,w:[['@dseasel','easel','kuda-kuda lukisan','画架'],['@dscanvas','canvas','kanvas','画布','one'],['🖌️','brush','berus','画笔'],['🎨','palette','palet','调色板'],['@dsoil','oil paints','cat minyak','油画颜料'],['@dswater','watercolour paint','cat air','水彩画颜料','mass'],['@dspastel','pastels','pastel','彩色蜡笔'],['@dssketch','sketch','lakaran','草图'],['@dspad','sketch pad','buku lakaran','素描簿'],['@dsink','ink','dakwat','油墨','mass'],['@dscharcoal','charcoal','arang','炭笔','mass'],['@dschisel','chisel','pahat','凿子'],['@dsmallet','mallet','tukul kayu','木槌'],['@dswheel','potter’s wheel','roda tembikar','陶工转盘'],['@dsclay','clay','tanah liat','黏土','mass'],['@dsglue','glue','gam','胶','mass'],['@dscard','cardboard','kadbod','纸板','mass'],['@dsorigami','origami','origami','折纸','mass'],['@dscollage','collage','kolaj','拼贴'],['🏺','pottery','tembikar','陶艺','mass'],['@dspink','pink','merah jambu','粉红色','mass'],['@dsgrey','grey','kelabu','灰色','mass'],['@dsbrown','brown','coklat','褐色','mass']]},
 {id:'dssew',book:1,zh:'缝纫和编织',en:'Sewing and knitting',ms:'Menjahit dan mengait',tag:'DK 图解词典 p.276–277',icon:'🧵',hue:'#F8BBD0',sent:DKS.these,w:[['@dsmachine','sewing machine','mesin jahit','缝纫机'],['🪡','needle','jarum','针'],['@dspin','pin','pin','大头针'],['@dscushion','pincushion','bantal jarum','针垫'],['🧵','thread','benang','线','mass'],['@dsthimble','thimble','bidal','顶针'],['@dsbobbin','bobbin','gelendong','线轴'],['@dspattern','pattern','pola','纸样'],['@dsdummy','tailor’s dummy','patung jahitan','人体模型'],['@dszip','zip','zip','拉链'],['🧶','wool','benang bulu','毛线','mass'],['@dskneedle','knitting needle','jarum mengait','编织针'],['@dsknit','knitting','mengait','编织','mass'],['@dsembroid','embroidery','sulaman','刺绣','mass'],['@dspatch','patchwork','tampalan perca','拼缝','mass'],['@dsfabric','fabric','kain','布匹','mass'],['@dsdesigner','designer','pereka','设计师']]},
 {id:'dsspace',book:1,zh:'宇宙空间',en:'Space',ms:'Angkasa lepas',tag:'DK 图解词典 p.280–281',icon:'🪐',hue:'#C5CAE9',sent:DKS.these,w:[['@dsmercury','Mercury','Utarid','水星','mass'],['@dsvenus','Venus','Zuhrah','金星','mass'],['🌍','Earth','Bumi','地球','mass'],['@dsmars','Mars','Marikh','火星','mass'],['@dsjupiter','Jupiter','Musytari','木星','mass'],['🪐','Saturn','Zuhal','土星','mass'],['@dsuranus','Uranus','Uranus','天王星','mass'],['@dsneptune','Neptune','Neptun','海王星','mass'],['⭐','star','bintang','星'],['🌌','galaxy','galaksi','星系'],['☄️','comet','komet','彗星'],['@dsasteroid','asteroid','asteroid','小行星'],['@dsblackhole','black hole','lohong hitam','黑洞'],['🌕','full moon','bulan purnama','满月'],['🌑','new moon','bulan baru','新月'],['🌙','crescent moon','bulan sabit','弦月'],['@dsplanet','planet','planet','行星'],['🌠','meteor','meteor','流星'],['@dssolar','solar system','sistem suria','太阳系'],['@dsorbit','orbit','orbit','轨道'],['@dssuit','space suit','sut angkasa','太空服'],['🛰️','satellite','satelit','人造卫星'],['@dsstation','space station','stesen angkasa','空间站'],['🔭','telescope','teleskop','天文望远镜'],['@dsbino','binoculars','teropong','双筒望远镜','pl'],['@dslaunch','launch pad','pelantar pelancaran','发射架'],['@dsconst','constellation','buruj','星座'],['@dslunar','lunar module','modul bulan','登月舱']]},
 {id:'dsearth',book:1,zh:'地球',en:'The Earth',ms:'Bumi',tag:'DK 图解词典 p.282–283',icon:'🌋',hue:'#FFE0B2',sent:DKS.these,w:[['@dscontinent','continent','benua','大陆'],['@dsocean','ocean','lautan','大洋'],['🏝️','island','pulau','岛屿'],['@dspenin','peninsula','semenanjung','半岛'],['@dsnpole','North pole','Kutub Utara','北极','mass'],['@dsequator','equator','khatulistiwa','赤道'],['🌋','volcano','gunung berapi','火山'],['@dslava','lava','lava','熔岩','mass'],['@dscrater','crater','kawah','火山口'],['@dsquake','earthquake','gempa bumi','地震'],['@dsrange','mountain range','banjaran gunung','山脉']]},
 {id:'dsland',book:1,zh:'地貌',en:'Landscape',ms:'Bentuk muka bumi',tag:'DK 图解词典 p.284–285',icon:'🏞️',hue:'#C8E6C9',sent:DKS.these,w:[['⛰️','mountain','gunung','山'],['@dshill','hill','bukit','丘陵'],['@dsvalley','valley','lembah','山谷'],['@dsriver','river','sungai','河流'],['@dsglacier','glacier','glasier','冰河'],['@dscave','cave','gua','岩洞'],['@dsplateau','plateau','dataran tinggi','高原'],['@dsplain','plain','dataran','平原'],['🏜️','desert','gurun','沙漠'],['@dsforest','forest','hutan','森林'],['@dsrainf','rainforest','hutan hujan','雨林'],['@dsswamp','swamp','paya','沼泽'],['@dsmeadow','meadow','padang rumput','草场'],['@dsfall','waterfall','air terjun','瀑布'],['@dslake','lake','tasik','湖'],['@dsgeyser','geyser','geiser','间歇喷泉'],['@dscliff','cliff','tebing','悬崖'],['@dsreef','coral reef','terumbu karang','珊瑚礁']]},
 {id:'dsweather',book:1,zh:'天气',en:'Weather',ms:'Cuaca',tag:'DK 图解词典 p.286–287',icon:'🌦️',hue:'#B3E5FC',sent:DKS.these,w:[['☀️','sunshine','cahaya matahari','阳光','mass'],['🌧️','rain','hujan','雨','mass'],['🌫️','fog','kabus','雾','mass'],['❄️','snow','salji','雪','mass'],['@dsfrost','frost','fros','霜','mass'],['@dsicicle','icicle','batang ais','冰柱'],['@dshail','hail','hujan batu','冰雹','mass'],['🌀','hurricane','taufan','飓风'],['🌪️','tornado','puting beliung','龙卷风'],['@dsmonsoon','monsoon','monsun','季风'],['🌡️','temperature','suhu','温度','mass'],['@dsgale','gale','angin kencang','狂风']]},
 {id:'dsgem',book:1,zh:'岩石和宝石',en:'Rocks and gems',ms:'Batu dan permata',tag:'DK 图解词典 p.288–289',icon:'💎',hue:'#D1C4E9',sent:DKS.these,w:[['💎','diamond','berlian','钻石'],['@dsruby','ruby','delima','红宝石'],['@dsemerald','emerald','zamrud','绿宝石'],['@dssapphire','sapphire','nilam','蓝宝石'],['@dsamethyst','amethyst','batu kecubung','紫水晶'],['@dstopaz','topaz','topaz','黄玉'],['@dsopal','opal','opal','蛋白石'],['@dsjade','jade','jed','玉石','mass'],['@dsquartz','quartz','kuarza','石英','mass'],['@dscoal','coal','arang batu','煤','mass'],['@dsmarble','marble','marmar','大理石','mass'],['@dscopper','copper','tembaga','铜','mass']]},
 {id:'dsmammal',book:1,zh:'哺乳动物',en:'Mammals',ms:'Mamalia',tag:'DK 图解词典 p.290–291',icon:'🦒',hue:'#FFECB3',sent:DKS.these,w:[['🐹','hamster','hamster','仓鼠'],['🦔','hedgehog','landak kecil','刺猬'],['🐿️','squirrel','tupai','松鼠'],['🦝','raccoon','rakun','浣熊'],['🦊','fox','rubah','狐狸','one'],['🐺','wolf','serigala','狼'],['🐶','puppy','anak anjing','小狗'],['🐱','kitten','anak kucing','小猫'],['🦦','otter','memerang','水獭'],['🦭','seal','anjing laut','海豹'],['@dssealion','sea lion','singa laut','海狮'],['@dswalrus','walrus','walrus','海象','one'],['🐳','whale','ikan paus','鲸'],['🐬','dolphin','ikan lumba-lumba','海豚'],['🦌','deer','rusa','鹿','one'],['🦓','zebra','zebra','斑马'],['🐫','camel','unta','骆驼'],['🦛','hippopotamus','badak air','河马','one'],['🦏','rhinoceros','badak sumbu','犀牛','one'],['🦍','gorilla','gorila','大猩猩'],['🐨','koala','koala','树袋熊'],['🐼','panda','panda','熊猫'],['🦘','kangaroo','kanggaru','袋鼠'],['🐻‍❄️','polar bear','beruang kutub','北极熊'],['@dstusk','tusk','gading','长牙'],['@dsantler','antler','tanduk rusa','鹿角'],['@dswhisk','whiskers','misai','腮须'],['@dspouch','pouch','kantung','育儿袋']]},
 {id:'dsbird',book:1,zh:'鸟',en:'Birds',ms:'Burung',tag:'DK 图解词典 p.292–293',icon:'🦜',hue:'#DCEDC8',sent:DKS.these,w:[['@dscanary','canary','burung kenari','金丝雀'],['@dssparrow','sparrow','burung pipit','麻雀'],['@dshumming','hummingbird','burung madu','蜂鸟'],['@dsswallow','swallow','burung layang-layang','燕子'],['@dscrow','crow','burung gagak','乌鸦'],['🕊️','pigeon','burung merpati','鸽子'],['@dswood','woodpecker','burung belatuk','啄木鸟'],['🦉','owl','burung hantu','猫头鹰'],['@dsgull','gull','burung camar','海鸥'],['🦅','eagle','burung helang','鹰'],['@dsstork','stork','burung bangau','鹳'],['@dspelican','pelican','burung undan','鹈鹕'],['🦩','flamingo','burung flamingo','火烈鸟'],['🐧','penguin','penguin','企鹅'],['@dsostrich','ostrich','burung unta','鸵鸟','one'],['🦢','swan','angsa','天鹅'],['🦚','peacock','burung merak','孔雀'],['@dscockatoo','cockatoo','burung kakaktua','美冠鹦鹉'],['🦜','parrot','burung nuri','鹦鹉'],['🪶','feather','bulu','羽毛']]},
 {id:'dssea',book:1,zh:'两栖、爬行和鱼类',en:'Amphibians, reptiles and fish',ms:'Amfibia, reptilia dan ikan',tag:'DK 图解词典 p.293–294',icon:'🐢',hue:'#B2DFDB',sent:DKS.these,w:[['🐢','turtle','penyu','海龟'],['@dsiguana','iguana','iguana','鬣蜥'],['@dstoad','toad','katak puru','蟾蜍'],['@dstadpole','tadpole','berudu','蝌蚪'],['🦈','shark','ikan yu','鲨鱼'],['@dsseahorse','sea horse','kuda laut','海马'],['@dsray','ray','ikan pari','魟鱼'],['@dskoi','koi carp','ikan koi','鲤鱼','one']]},
 {id:'dsbug',book:1,zh:'无脊椎动物',en:'Invertebrates',ms:'Invertebrata',tag:'DK 图解词典 p.295',icon:'🐞',hue:'#F0F4C3',sent:DKS.these,w:[['🐜','ant','semut','蚂蚁'],['@dstermite','termite','anai-anai','白蚁'],['🐝','bee','lebah','蜜蜂'],['@dswasp','wasp','tebuan','黄蜂'],['🪲','beetle','kumbang','甲壳虫'],['🪳','cockroach','lipas','蟑螂'],['@dsmoth','moth','rama-rama','蛾'],['@dscocoon','cocoon','kepompong','茧'],['🐛','caterpillar','beluncas','毛虫'],['@dshopper','grasshopper','belalang','蚱蜢'],['🦂','scorpion','kala jengking','蝎子'],['@dscenti','centipede','lipan','蜈蚣'],['@dsdragon','dragonfly','pepatung','蜻蜓'],['🪰','fly','lalat','苍蝇'],['🦟','mosquito','nyamuk','蚊子'],['🐞','ladybird','kumbang kura-kura','瓢虫'],['@dsslug','slug','siput bogel','蛞蝓'],['🐌','snail','siput','蜗牛'],['🪱','worm','cacing','蚯蚓'],['@dsstarfish','starfish','tapak sulaiman','海星','one'],['@dsjelly','jellyfish','obor-obor','水母','one'],['@dsantenna','antenna','sesungut','触角']]},
 {id:'dstree',book:1,zh:'树和花',en:'Trees and flowers',ms:'Pokok dan bunga',tag:'DK 图解词典 p.296–297',icon:'🌳',hue:'#C8E6C9',sent:DKS.these,w:[['@dsbranch','branch','dahan','树枝'],['@dstwig','twig','ranting','细枝'],['@dsbark','bark','kulit kayu','树皮','mass'],['@dsroot','root','akar','根'],['@dsoak','oak','pokok oak','橡树'],['🌲','pine','pokok pain','松树'],['🍁','maple','pokok mapel','枫树'],['@dswillow','willow','pokok willow','柳树'],['@dsberry','berry','beri','浆果'],['🌺','flower','bunga','花'],['@dspetal','petal','kelopak bunga','花瓣'],['@dsstalk','stalk','tangkai','叶梗'],['@dspoppy','poppy','bunga popi','罂粟'],['☘️','clover','semanggi','苜蓿'],['@dsthistle','thistle','bunga tistel','蓟']]},
 {id:'dstown',book:1,zh:'城镇',en:'Town',ms:'Bandar',tag:'DK 图解词典 p.298–299',icon:'🏙️',hue:'#CFD8DC',sent:DKS.these,w:[['@dsstreet','street','jalan','街道'],['@dskerb','kerb','bebendul jalan','路沿'],['@dscorner','street corner','sudut jalan','街角'],['@dsinter','intersection','persimpangan','十字路口'],['@dspave','pavement','laluan pejalan kaki','人行道'],['🏢','office block','bangunan pejabat','办公楼'],['@dsflats','apartment block','blok pangsapuri','公寓楼'],['@dsalley','alley','lorong','小巷'],['🅿️','car park','tempat letak kereta','停车场'],['@dssign','street sign','papan tanda jalan','路标'],['🏛️','town hall','dewan bandaran','市政厅'],['🎓','university','universiti','大学'],['@dssky','skyscraper','pencakar langit','摩天大楼'],['🏘️','suburb','pinggir bandar','郊区'],['@dsmanhole','manhole','lurang','检修井'],['@dsavenue','avenue','lebuh','林阴道'],['@dsdrain','drain','longkang','下水道'],['@dsbollard','bollard','tiang penghadang','安全岛护栏']]},
 {id:'dsbuild',book:1,zh:'建筑',en:'Buildings and structures',ms:'Bangunan dan struktur',tag:'DK 图解词典 p.300–301',icon:'🏰',hue:'#FFE0B2',sent:DKS.these,w:[['🏰','castle','istana','城堡'],['@dsmoat','moat','parit kota','壕沟'],['@dstower','tower','menara','塔'],['@dsdome','dome','kubah','圆顶'],['@dsspire','spire','menara runcing','尖顶'],['@dsturret','turret','menara kecil','角楼'],['@dsdam','dam','empangan','水坝'],['🌉','bridge','jambatan','桥梁'],['@dscath','cathedral','katedral','大教堂'],['@dsarch','arch','gerbang','拱'],['🕍','synagogue','saumaah','犹太教会堂']]},
 {id:'dstime',book:1,zh:'时间',en:'Time',ms:'Masa',tag:'DK 图解词典 p.304–305',icon:'🕒',hue:'#FFF9C4',w:[['@dshourh','hour hand','jarum jam','时针'],['@dsminh','minute hand','jarum minit','分针'],['@dssech','second hand','jarum saat','秒针'],['@dshour','hour','jam','小时'],['@dsminute','minute','minit','分钟'],['@dshalf','half an hour','setengah jam','半小时'],['@dsquarter','a quarter of an hour','suku jam','一刻钟'],['🌅','sunrise','matahari terbit','日出'],['@dssunset','sunset','matahari terbenam','日落'],['@dsdawn','dawn','fajar','拂晓'],['@dsmorning','morning','pagi','早晨'],['@dsmidday','midday','tengah hari','正午'],['@dsafter','afternoon','petang','下午'],['@dsdusk','dusk','senja','黄昏'],['@dsevening','evening','awal malam','傍晚'],['@dsmidnight','midnight','tengah malam','午夜']]},
 {id:'dscal',book:1,zh:'日历',en:'Calendar',ms:'Kalendar',tag:'DK 图解词典 p.306–307',icon:'📅',hue:'#FFCDD2',w:[['@dstoday','today','hari ini','今天'],['@dsyest','yesterday','semalam','昨天'],['@dstomor','tomorrow','esok','明天'],['@dsdayafter','the day after tomorrow','lusa','后天'],['@dsdaybefore','the day before yesterday','kelmarin','前天'],['@dsweek','week','minggu','星期'],['@dsweekend','weekend','hujung minggu','周末'],['@dsworkday','work day','hari bekerja','工作日'],['@dsfort','fortnight','dua minggu','两周'],['@dsmonth','month','bulan','月'],['@dsyear','year','tahun','年'],['@dsthisw','this week','minggu ini','本周'],['@dslastw','last week','minggu lepas','上周'],['@dsnextw','next week','minggu depan','下周']]},
 {id:'dsorder',book:1,zh:'序数',en:'Ordinal numbers',ms:'Nombor ordinal',tag:'DK 图解词典 p.309',icon:'🥇',hue:'#FFE082',w:[['@ds1st','first','pertama','第一'],['@ds2nd','second','kedua','第二'],['@ds3rd','third','ketiga','第三'],['@ds4th','fourth','keempat','第四'],['@ds5th','fifth','kelima','第五'],['@ds6th','sixth','keenam','第六'],['@ds7th','seventh','ketujuh','第七'],['@ds8th','eighth','kelapan','第八'],['@ds9th','ninth','kesembilan','第九'],['@ds10th','tenth','kesepuluh','第十']]},
 {id:'dsmeasure',book:1,zh:'度量衡',en:'Weights and measures',ms:'Sukatan',tag:'DK 图解词典 p.310–311',icon:'⚖️',hue:'#D7CCC8',sent:DKS.these,w:[['@dskg','kilogram','kilogram','千克'],['@dsg','gram','gram','克'],['@dston','tonne','tan','吨'],['@dsm','metre','meter','米'],['@dscm','centimetre','sentimeter','厘米'],['@dsmm','millimetre','milimeter','毫米'],['@dskm','kilometre','kilometer','公里'],['@dsl','litre','liter','升'],['@dsml','millilitre','mililiter','毫升'],['@dsjug','measuring jug','jag penyukat','量壶'],['@dscarton','carton','karton','硬纸盒'],['@dspacket','packet','paket','包'],['@dstube','tube','tiub','软管'],['@dsroll','roll','gulung','卷'],['@dstub','tub','bekas','塑料盒'],['@dstin','tin','tin','罐头盒'],['@dsspray','spray can','tin penyembur','喷雾罐'],['@dsbar','bar','batang','块']]},
];
