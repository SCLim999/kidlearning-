/* ---------- 三年级 Year 3 (KSSR SJKC Year 3 themes) ----------
   Y3T = English/BM word topics marked yr:3 (spread into TOPICS after the Year 2 topics in topics.js);
   HZ3 = 华文 Year 3 characters [字, 拼音, 图, 词语] for kanzi3 / tingzi3 / pinyin3 / ciyu3 (js/subjects/year3.js).
   Plain tables; the sentence functions only run once the app is running (they use `art` from topics.js). */
const Y3T=[
 {id:'y3routine',yr:3,zh:'每天做的事',en:'My daily routine',ms:'Rutin harian saya',tag:'',icon:'⏰',hue:'#FFE07A',
  sent:{en:w=>'Every day, I '+w.en+'.',ms:w=>'Setiap hari, saya '+w.ms+'.',zh:w=>'我每天'+w.zh+'。'},
  w:[['⏰','wake up','bangun tidur','起床'],['🪥','brush my teeth','gosok gigi','刷牙'],['🛁','take a bath','mandi','洗澡'],['🥣','eat breakfast','makan sarapan','吃早餐'],['🏫','go to school','pergi ke sekolah','上学'],['📝','do my homework','buat kerja rumah','做功课'],['📺','watch TV','menonton televisyen','看电视'],['🛌','go to bed','tidur','睡觉']]},
 {id:'y3adj',yr:3,zh:'形容词',en:'Describing words',ms:'Kata adjektif',tag:'',icon:'🐘',hue:'#C9E89A',
  sent:{en:w=>'It is '+w.en+'.',ms:w=>'Ia '+w.ms+'.',zh:w=>'它很'+w.zh+'。'},
  w:[['🐘','big','besar','大'],['🐜','small','kecil','小'],['🦒','tall','tinggi','高'],['🐍','long','panjang','长'],['🐆','fast','laju','快'],['🐌','slow','perlahan','慢'],['🏋️','heavy','berat','重'],['🪶','light','ringan','轻']]},
 {id:'y3wild',yr:3,zh:'野生动物',en:'Wild animals',ms:'Haiwan liar',tag:'',icon:'🦧',hue:'#93E3BE',
  sent:{en:w=>'I can see '+art(w.en)+w.en+'.',ms:w=>'Saya nampak seekor '+w.ms+'.',zh:w=>'我看见一只'+w.zh+'。'},
  w:[['🦧','orang-utan','orang utan','红毛猩猩'],['🦏','rhinoceros','badak sumbu','犀牛'],['🦅','eagle','helang','老鹰'],['🦉','owl','burung hantu','猫头鹰'],['🦌','deer','rusa','鹿'],['🦓','zebra','kuda belang','斑马'],['🦘','kangaroo','kanggaru','袋鼠'],['🦛','hippopotamus','badak air','河马']]},
 {id:'y3sea',yr:3,zh:'海洋动物',en:'Under the sea',ms:'Haiwan laut',tag:'',icon:'🐬',hue:'#B5DCFF',
  sent:{en:w=>'Look at the '+w.en+'!',ms:w=>'Lihat '+w.ms+' itu!',zh:w=>'看，那是'+w.zh+'！'},
  w:[['🦈','shark','jerung','鲨鱼'],['🐳','whale','ikan paus','鲸鱼'],['🐬','dolphin','ikan lumba-lumba','海豚'],['🐙','octopus','sotong kurita','章鱼'],['🦀','crab','ketam','螃蟹'],['🦑','squid','sotong','鱿鱼'],['🦞','lobster','udang karang','龙虾'],['🦭','seal','anjing laut','海豹'],['🦐','prawn','udang','虾']]},
 {id:'y3food',yr:3,zh:'我想吃',en:'At the food stall',ms:'Di gerai makanan',tag:'',icon:'🍜',hue:'#FFB98F',
  sent:{en:w=>'I would like '+(w.p==='one'?art(w.en):'some ')+w.en+', please.',ms:w=>'Saya mahu '+w.ms+', terima kasih.',zh:w=>'我想要'+w.zh+'。'},
  w:[['🍲','soup','sup','汤'],['🥗','salad','salad','沙拉'],['🥪','sandwich','sandwic','三明治','one'],['🍜','noodles','mi','面'],['🥣','porridge','bubur','粥'],['🍕','pizza','piza','披萨'],['🍰','cake','kek','蛋糕'],['🧃','juice','jus','果汁']]},
 {id:'y3sick',yr:3,zh:'我不舒服',en:'Feeling unwell',ms:'Tidak sihat',tag:'',icon:'🤒',hue:'#FFA9C4',
  sent:{en:w=>'I have '+art(w.en)+w.en+'.',ms:w=>'Saya '+w.ms+'.',zh:w=>'我'+w.zh+'了。'},
  w:[['🤕','headache','sakit kepala','头痛'],['🦷','toothache','sakit gigi','牙痛'],['🤢','stomachache','sakit perut','肚子痛'],['🤒','fever','demam','发烧'],['😷','cough','batuk','咳嗽'],['🤧','cold','selesema','感冒'],['🩹','cut','luka','割伤']]},
 {id:'y3past',yr:3,zh:'昨天做了什么',en:'What I did yesterday',ms:'Semalam',tag:'',icon:'📆',hue:'#C9A9FF',
  sent:{en:w=>'Yesterday, I '+w.en+'.',ms:w=>'Semalam, saya '+w.ms+'.',zh:w=>'昨天，我'+w.zh+'。'},
  w:[['⚽','played football','bermain bola sepak','踢了足球'],['🍜','ate noodles','makan mi','吃了面'],['🦁','went to the zoo','pergi ke zoo','去了动物园'],['🏊','swam in the pool','berenang di kolam','在泳池游泳'],['📖','read a book','membaca buku','看了书'],['🎨','drew a picture','melukis gambar','画了画'],['👵','visited Grandma','melawat nenek','探望了奶奶'],['🍳','cooked dinner','memasak makan malam','煮了晚餐']]},
 {id:'y3earth',yr:3,zh:'爱护地球',en:'Love our Earth',ms:'Sayangi bumi',tag:'',icon:'🌏',hue:'#A4E2F0',
  sent:{en:w=>'We should '+w.en+'.',ms:w=>'Kita patut '+w.ms+'.',zh:w=>'我们应该'+w.zh+'。'},
  w:[['♻️','recycle','kitar semula','循环再用'],['🌱','plant trees','menanam pokok','种树'],['🚿','save water','menjimatkan air','节约用水'],['💡','switch off the lights','menutup lampu','关灯'],['🗑️','throw rubbish into the bin','membuang sampah ke dalam tong','把垃圾丢进垃圾桶'],['🛍️','bring our own bags','membawa beg sendiri','自备购物袋'],['🚌','take the bus','menaiki bas','坐巴士']]}
];
const HZ3=[['床','chuáng','🛏️','小床'],['窗','chuāng','🪟','窗户'],['镜','jìng','🪞','镜子'],['包','bāo','🎒','书包'],['画','huà','🖼️','图画'],['歌','gē','🎤','唱歌'],['跑','pǎo','🏃','跑步'],['跳','tiào','🦘','跳高'],['游','yóu','🏊','游泳'],['路','lù','🛣️','马路'],
 ['蝴','hú','🦋','蝴蝶'],['蛇','shé','🐍','大蛇'],['猪','zhū','🐷','小猪'],['猴','hóu','🐒','猴子'],['蜂','fēng','🐝','蜜蜂'],['蚁','yǐ','🐜','蚂蚁'],['蕉','jiāo','🍌','香蕉'],['桃','táo','🍑','桃子'],['梨','lí','🍐','梨子'],['饭','fàn','🍚','米饭'],
 ['面','miàn','🍜','面条'],['茶','chá','🍵','喝茶'],['汤','tāng','🍲','鸡汤'],['冰','bīng','🧊','冰块'],['钱','qián','💰','零钱'],['信','xìn','✉️','写信'],['医','yī','🏥','医院'],['警','jǐng','👮','警察'],['脚','jiǎo','🦶','双脚'],['眼','yǎn','👁️','眼睛'],
 ['鼻','bí','👃','鼻子'],['嘴','zuǐ','👄','嘴巴'],['机','jī','✈️','飞机'],['脑','nǎo','💻','电脑'],['琴','qín','🎹','钢琴'],['鼓','gǔ','🥁','大鼓'],['旗','qí','🚩','红旗'],['河','hé','🏞️','河流'],['沙','shā','🏖️','沙滩'],['岛','dǎo','🏝️','小岛']];
