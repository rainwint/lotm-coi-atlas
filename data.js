// 诡秘之主 × 宿命之环 全人物设定与关系数据库
// 共收录 40 位横跨第一部《诡秘之主》（1349–1352）与第二部《宿命之环》（1358–1360+）的核心人物

window.FACTIONS = {
  tarot: { id: 'tarot', name: '塔罗会 · 初代', en: 'Tarot Club', color: '#d4af37', desc: '愚者先生于灰雾之上建立的秘密结社，横跨两部书的核心枢纽。' },
  trier: { id: 'trier', name: '特里尔小队', en: 'Trier Crew', color: '#e05263', desc: '第二部围绕卢米安集结的因蒂斯新生代，逐渐接入塔罗会体系。' },
  tingen: { id: 'tingen', name: '廷根与盟友', en: 'Tingen & Allies', color: '#6ea8c9', desc: '克莱恩早期在廷根与贝克兰德的引路人、同事与生死战友。' },
  legend: { id: 'legend', name: '大帝与天使', en: 'Legends & Angels', color: '#c58f5a', desc: '搅动时代与历史暗流的穿越者大帝、天使之王与古老残响。' },
  church: { id: 'church', name: '正神与本土神', en: 'Orthodox Deities', color: '#8ab89f', desc: '庇护人类文明的七大正神与暗中谋划末日的本土高位存在。' },
  cosmic: { id: 'cosmic', name: '邪神与外神', en: 'Outer & Evil Gods', color: '#b55cff', desc: '星空之外的旧日与灾祸源头，凡人直视即可能沾染疯狂。' }
};

window.RELATION_TYPES = {
  bond:   { id: 'bond',   label: '羁绊 / 同伴', color: '#d4af37', dash: '' },
  mentor: { id: 'mentor', label: '师承 / 指引', color: '#6ec6ca', dash: '' },
  family: { id: 'family', label: '血缘 / 亲缘', color: '#e69b9b', dash: '' },
  enemy:  { id: 'enemy',  label: '敌对 / 死战', color: '#e05263', dash: '6,4' },
  scheme: { id: 'scheme', label: '算计 / 棋局', color: '#b55cff', dash: '3,4' },
  faith:  { id: 'faith',  label: '信仰 / 赐予', color: '#8ab89f', dash: '8,3,2,3' }
};

window.STATUS_LABELS = {
  alive:    { label: '存活', cls: 'status-alive' },
  asleep:   { label: '沉睡', cls: 'status-asleep' },
  fallen:   { label: '陨落', cls: 'status-fallen' },
  ascended: { label: '成神 / 晋升', cls: 'status-ascended' },
  cosmic:   { label: '外神 / 意志', cls: 'status-cosmic' }
};

window.CHARACTERS = [
  // ============ 塔罗会 · 初代核心 (9) ============
  {
    id: 'klein',
    name: '克莱恩·莫雷蒂',
    en: 'Klein Moretti',
    alias: '周明瑞 / 愚者 / 世界 / 格尔曼·斯帕罗',
    tarot: '0 · 愚者',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '第一部绝对主角', 2: '沉睡护世之神 / 幕后布局者' },
    pathway: '占卜家（愚者）→ 诡秘之主',
    seqCurrent: '旧日 · 诡秘之主（支柱）',
    status: 'ascended',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/klein.jpg',
    quote: '“我们都是守护者，也是一群时刻对抗着危险和疯狂的可怜虫。”',
    bio: '原为地球青年周明瑞，经由“源堡”穿越至鲁恩王国廷根市，成为刚饮弹自尽的历史系毕业生克莱恩·莫雷蒂。性格谨慎细腻、重情守诺、极擅自嘲与马甲扮演。在灰雾之上建立“塔罗会”，以“愚者”之名周旋于正神与外神之间。面对原初福生玄黄天尊的复苏与末日逼近，他选择以人性为锚，独自扛下成神与融合源堡的疯狂。',
    endingSpoiler: '第一部结尾在极度危险中晋升序列0“愚者”后陷入沉睡，与天尊意志在梦境中展开拉锯；第二部中借助塔罗会与卢米安等人的现实锚定逐渐苏醒，完成容纳“错误”“门”权柄成为新任支柱级“诡秘之主”，并在外神入侵的终局以伟力与策略保全地球文明。',
    progression: [
      { era: '1349年夏', seq: '序列9–8', title: '占卜家 → 小丑', event: '加入廷根值夜者，初识邓恩、老尼尔与梅高欧丝事件。' },
      { era: '1349年底', seq: '序列7–5', title: '魔术师 → 秘偶大师', event: '辗转贝克兰德与苏尼亚海，化身夏洛克·莫里亚蒂与格尔曼·斯帕罗。' },
      { era: '1350–1351', seq: '序列4–1', title: '诡法师 → 诡秘侍者', event: '深入神弃之地，直面阿蒙追猎与亚当编织的历史剧本。' },
      { era: '1352年', seq: '序列0', title: '愚者（沉睡）', event: '于源堡晋升真神，为对抗天尊意志被迫陷入漫长沉睡。', spoiler: true },
      { era: '1358–1360', seq: '支柱级旧日', title: '诡秘之主', event: '在第二部梦境之战中苏醒，执掌源堡三大途径，主持末日防线。', spoiler: true }
    ],
    clues: ['“愚者”尊名：“不属于这个时代的愚者”', '擅长用硬币与灵摆进行占卜', '拥有无数马甲：夏洛克、格尔曼、道恩·唐泰斯']
  },
  {
    id: 'audrey',
    name: '奥黛丽·霍尔',
    en: 'Audrey Hall',
    alias: '正义 / 贝克兰德最耀眼的宝石',
    tarot: 'XI · 正义',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '塔罗会元老 / 心理炼金会暗子', 2: '塔罗会心理枢纽 / 安东尼引导者' },
    pathway: '观众（空想家）',
    seqCurrent: '序列2 · 洞察者（天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/audrey.jpg',
    quote: '“赞美愚者先生！”',
    bio: '鲁恩王国大贵族霍尔伯爵的掌上明珠，出身优渥却保有罕见的善良与正义感。最初因好奇卷入塔罗会成为“正义”小姐，在经历鲁恩大战、灾民苦难与心理炼金会潜伏后迅速蜕变，成长为冷静睿智且能独当一面的高序列心理大师。',
    endingSpoiler: '第一部结尾忍痛制造虚拟人格留守家中，本体远行探索；第二部晋升至高阶天使，作为“正义”在幕后协调塔罗会小阿卡那成员（如“宝剑四”安东尼）的心理锚定，并在克莱恩梦境复苏战中发挥关键作用。',
    progression: [
      { era: '1349年', seq: '序列9–8', title: '观众 → 读心者', event: '最先回应灰雾召唤，成为塔罗会初代成员与资金来源。' },
      { era: '1350年', seq: '序列7–5', title: '心理医生 → 梦境行者', event: '潜入心理炼金会，开始直面贵族世界的伪善与战争创伤。' },
      { era: '1351–1352', seq: '序列4–3', title: '操纵师 → 织梦人', event: '在战火中蜕变成长，留下分身告别舒适温室。', spoiler: true },
      { era: '1358–1360', seq: '天使级', title: '塔罗会核心中坚', event: '发展小阿卡那“宝剑四”安东尼，协助愚者先生对抗污染。', spoiler: true }
    ],
    clues: ['金发碧眼的贵族千金，身边有一只叫苏茜的金毛大狗', '最早加入塔罗会的成员之一', '擅长读心、心理安抚与梦境编织']
  },
  {
    id: 'alger',
    name: '阿尔杰·威尔逊',
    en: 'Alger Wilson',
    alias: '倒吊人 / 幽灵船长 / 新海神主教',
    tarot: 'XII · 倒吊人',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '塔罗会老练谋士', 2: '西大陆/海上枢纽 / 高阶护法' },
    pathway: '水手（暴君）',
    seqCurrent: '序列3–2 · 海洋歌者 → 天灾',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/alger.jpg',
    quote: '“愚者先生的每一步都蕴含着深意……”',
    bio: '兼具精灵与人类血统的风暴教会前代罚者，长期在“幽蓝复仇者号”上独自航行。性格沉稳老练、多疑谨慎，擅长“迪化式”深度解读愚者先生的只言片语。第一部中脱离风暴教会转向“海神”信仰体系，并肩负前往西大陆寻找源质与救援的使命。',
    endingSpoiler: '在第一部末接过前往西大陆的重任；第二部在海上与西大陆线中持续为塔罗会提供支持与战力，协助稳固海洋与风暴权柄的过渡。',
    progression: [
      { era: '1349年', seq: '序列7', title: '航海家', event: '驾驶幽蓝复仇者号与奥黛丽一同被拉入灰雾之上。' },
      { era: '1350年', seq: '序列6–5', title: '风眷者 → 海洋歌者', event: '依靠“世界”帮助脱困，在海盗与教会夹缝中积蓄势力。' },
      { era: '1351–1352', seq: '序列4–3', title: '灾难主祭 → 海王', event: '成为海神教会核心，受命筹备前往西大陆的航行。', spoiler: true },
      { era: '1358–1360', seq: '高阶半神/天使', title: '风暴变局见证者', event: '继续作为塔罗会最稳重的前辈活跃在末日棋局之中。', spoiler: true }
    ],
    clues: ['最擅长过度解读“愚者先生”的深意', '曾是风暴教会“幽蓝复仇者号”船长', '代号来自逆吊于灰雾边缘的塔罗牌']
  },
  {
    id: 'derrick',
    name: '戴里克·伯格',
    en: 'Derrick Berg',
    alias: '太阳 / 小太阳 / 白银城希望',
    tarot: 'XIX · 太阳',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '神弃之地破局者', 2: '新白银城与太阳信仰领袖' },
    pathway: '太阳',
    seqCurrent: '序列3–2 · 正义导师 / 逐光者',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/derrick.jpg',
    quote: '“太阳不会熄灭，白银城终将重见光明。”',
    bio: '成长于终年被闪电照亮、怪物横行的“神弃之地”白银城。双亲先后异变陨落，让少年戴里克过早背负沉重命运。他在最绝望的黑暗中被拉入塔罗会，以赤子般的真诚赢得所有成员喜爱，并在“愚者”指引下亲手带领族人走出诅咒之地。',
    endingSpoiler: '第一部末尾随科林·伊利亚特等前辈的牺牲带领白银城迁入新家园；第二部成长为成熟坚毅的“愚者教会”与“新白银城”领袖，成为抵御外神与黑暗的核心战力。',
    progression: [
      { era: '1349年', seq: '序列9–8', title: '歌颂者 → 祈光人', event: '在白银城向愚者祈祷，打开神弃之地与外界的唯一窗口。' },
      { era: '1350年', seq: '序列7–5', title: '太阳神官 → 光之祭司', event: '追随科林首席探索巨人王庭，净化自身阴影。' },
      { era: '1352年', seq: '序列4', title: '无暗者', event: '见证“阳光再次照耀大地”，带领白银城迁出神弃之地。', spoiler: true },
      { era: '1358–1360', seq: '序列3+', title: '光明柱石', event: '已成长为独当一面的信仰领袖，坚守愚者教会与人类希望。', spoiler: true }
    ],
    clues: ['来自终年没有阳光的“神弃之地”', '性格最真诚淳朴的塔罗会成员', '带领族人走出了持续两千年的黑暗诅咒']
  },
  {
    id: 'fors',
    name: '佛尔思·沃尔',
    en: 'Fors Wall',
    alias: '魔术师 / 拖稿作家 / 卢米安引路人',
    tarot: 'I · 魔术师',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '贝克兰德懒散小说家', 2: '大阿卡那核心 / 卢米安直属上线' },
    pathway: '学徒（门）',
    seqCurrent: '序列2 · 旅法师（天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/fors.jpg',
    quote: '“下周一定……我是指下次聚会一定交稿！”',
    bio: '原本是渴望平淡生活的贝克兰德医生兼通俗小说家，因误触亚伯拉罕家族遗物踏入“学徒”途径。第一部中总是懒散拖稿、怕惹麻烦却极为讲义气；到了第二部，昔日怕事的小作家已蜕变为能独自震慑特里尔地下世界的“门”途径大天使。',
    endingSpoiler: '在第二部成为卢米安·李的直接引路人与上司（给予他“权杖七”代号），多次以“漫游”“空间放逐”与老练智慧化解致命危机，成长幅度令人惊叹。',
    progression: [
      { era: '1349年', seq: '序列9–8', title: '学徒 → 戏法大师', event: '与挚友休相依为命，误打误撞受“愚者”眷顾加入塔罗会。' },
      { era: '1350–1351', seq: '序列7–5', title: '占星人 → 旅行家', event: '在格尔曼·斯帕罗阴影下被迫奋发图强，解开门先生低语危机。' },
      { era: '1352年', seq: '序列4', title: '秘法师', event: '成功跨越半神门槛，接管亚伯拉罕家族的部分传承。', spoiler: true },
      { era: '1358–1360', seq: '序列2', title: '旅法师（大天使）', event: '以从容优雅的姿态担任卢米安的引路人，坐镇空间防线。', spoiler: true }
    ],
    clues: ['第二部里卢米安的直属上线与大天使引路人', '曾是个爱喝酒、爱拖稿的贝克兰德小说家', '执掌“学徒/门”途径的空间传送权柄']
  },
  {
    id: 'emlyn',
    name: '埃姆林·怀特',
    en: 'Emlyn White',
    alias: '月亮 / 血族傲娇少爷 / 救世主',
    tarot: 'XVIII · 月亮',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '血族贵族 / 药师', 2: '血族复兴中坚 / 药师半神' },
    pathway: '药师（月亮）',
    seqCurrent: '序列3–2 · 召唤大师 / 创生者',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/emlyn.jpg',
    quote: '“请叫我血族，而不是吸血鬼！我可是肩负拯救族群使命的男人。”',
    bio: '沉迷收藏精致人偶的血族贵公子，被丰收教堂乌特拉夫斯基神父感化后卷入超凡事件，由“倒吊人”等人牵线加入塔罗会。外表傲娇自恋、爱强调“血族优雅”，实则心地善良且极具责任感，总把“救世主”使命挂在嘴边。',
    endingSpoiler: '第一部末揭开大地母神即血族始祖莉莉丝的惊天真相；第二部继续在血族与大地母神教会阵营中承担抗衡堕落母神污染的重任。',
    progression: [
      { era: '1349年', seq: '序列7', title: '吸血鬼（男爵）', event: '被囚禁在丰收教堂忏悔后踏入人类社会与塔罗会。' },
      { era: '1350年', seq: '序列6', title: '魔药教授', event: '在贝克兰德研制各类药剂，成为塔罗会药剂供应商。' },
      { era: '1351–1352', seq: '序列4', title: '巫王', event: '在“月亮”阵营博弈中迅速晋升，协助抵抗玫瑰学派。', spoiler: true },
      { era: '1358–1360', seq: '高阶半神/天使', title: '血族脊梁', event: '伴随始祖莉莉丝对抗星空外神“堕落母神”的侵蚀。', spoiler: true }
    ],
    clues: ['最讨厌别人叫他“吸血鬼”，必须叫“血族”', '家里收藏了一大批昂贵的精致人偶', '曾经在丰收教堂乖乖祷告做义工']
  },
  {
    id: 'cattleya',
    name: '嘉德丽雅',
    en: 'Cattleya',
    alias: '隐者 / 星之上将 / 未来号船长',
    tarot: 'IX · 隐者',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '神秘海盗将军 / 罗塞尔学派', 2: '隐秘知识护法 / 贝尔纳黛助手' },
    pathway: '窥秘人（隐者）',
    seqCurrent: '序列3–2 · 预言大师 / 贤者',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/cattleya.jpg',
    quote: '“神秘之上，皆有代价。”',
    bio: '七大海盗将军之一的“星之上将”，原属摩斯苦修会，同时是神秘女王贝尔纳黛最信任的养女兼部下。博学克制、戴着沉稳的金丝眼镜，常驻幽灵般的“未来号”。她在塔罗会中承担大量古籍翻译、魔药知识与神秘情报的枢纽作用。',
    endingSpoiler: '第一部末帮助贝尔纳黛解开对父亲罗塞尔的心结；第二部面对隐匿贤者与知识荒野的巨变，继续与神秘女王一同守护人类知识火种。',
    progression: [
      { era: '1349年', seq: '序列5', title: '星象师', event: '在未来号上因长期研究“神秘女王”而被迫加入塔罗会。' },
      { era: '1350年', seq: '序列4', title: '神秘学家', event: '借由愚者先生获取的罗塞尔日记，窥见第四纪真相。' },
      { era: '1352年', seq: '序列3', title: '预言大师', event: '摆脱过度的神秘学盲从，真正与神秘女王并肩作战。', spoiler: true },
      { era: '1358–1360', seq: '高阶半神/天使', title: '星界记录者', event: '面对隐匿贤者的失控与莫斯苦修会的动荡，守望真相。', spoiler: true }
    ],
    clues: ['七大海盗将军之一的“星之上将”', '“神秘女王”贝尔纳黛的忠诚部下', '常驻“未来号”，总是戴着一副金丝眼镜']
  },
  {
    id: 'leonard',
    name: '伦纳德·米切尔',
    en: 'Leonard Mitchell',
    alias: '星星 / 诗人大哥 / 帕列斯宿主',
    tarot: 'XVII · 星星',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '值夜者同事 / 红手套', 2: '黑夜教会高阶红手套 / 愚者挚友' },
    pathway: '不眠者（黑暗）',
    seqCurrent: '序列3–2 · 恐惧主教 / 隐秘之仆',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/leonard.jpg',
    quote: '“克莱恩，原来你还没死啊。”',
    bio: '廷根市值夜者小队里最爱吟诗的英俊青年，曾以为自己是“时代的主角”。廷根惨案让他一夜长大，也让他与体内寄宿的“偷盗者”天使帕列斯·索罗亚斯德相依共存。在克莱恩众多同伴中，伦纳德是最早也是最坚定守护“人情温度”的挚友之一。',
    endingSpoiler: '在塔罗会中重逢克莱恩后成为最默契的战友；第二部继续协助塔罗会处理特里尔与贝克兰德的隐秘案件，并在愚者苏醒战中守护老友的梦境锚点。',
    progression: [
      { era: '1349年', seq: '序列8', title: '午夜诗人', event: '在廷根与克莱恩搭档，经历队长邓恩陨落的剧痛。' },
      { era: '1350年', seq: '序列7–6', title: '梦魇 → 安魂师', event: '晋升红手套，在老爷爷帕列斯指引下暗中追查阿蒙。' },
      { era: '1351–1352', seq: '序列4', title: '守夜人', event: '加入塔罗会代号“星星”，与克莱恩彻底坦诚相认。', spoiler: true },
      { era: '1358–1360', seq: '天使级', title: '星光守望者', event: '守护贝克兰德与黑夜教会的秩序，迎接旧友归来。', spoiler: true }
    ],
    clues: ['最爱念诗的值夜者同事，曾以为自己是唯一主角', '体内住着一位偷盗者途径的“老爷爷”', '拥有标志性的绿眸与黑大衣']
  },
  {
    id: 'xio',
    name: '休·迪尔查',
    en: 'Xio Derecha',
    alias: '审判 / 军情九处特工 / 简娜上线',
    tarot: 'XX · 审判',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '赏金猎人 / 佛尔思挚友', 2: '塔罗会情报主管 / 简娜上线' },
    pathway: '仲裁人（审判者）',
    seqCurrent: '序列3–2 · 混乱猎手 / 平衡者',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/xio.jpg',
    quote: '“这里禁止……！”',
    bio: '佛尔思形影不离的挚友，身形娇小却极具正义感与执行力。为洗刷父亲冤屈而在贝克兰德底层做赏金猎人，一步步进入军情九处并成为塔罗会“审判”。第二部里她已褪去青涩，成为简娜在塔罗会体系中的引导者。',
    endingSpoiler: '第一部末成功为家族正名并稳居军情九处高层；第二部以“审判”身份发展“圣杯七”简娜，在特里尔地下秩序与情报网中起到定海神针的作用。',
    progression: [
      { era: '1349年', seq: '序列9–8', title: '仲裁人 → 治安官', event: '在贝克兰德东区保护平民，与佛尔思彼此扶持。' },
      { era: '1350年', seq: '序列7–6', title: '审讯者 → 法官', event: '加入军情九处，借“愚者”力量揭开皇室暗影。' },
      { era: '1352年', seq: '序列4', title: '律令法师', event: '洗刷父亲冤屈，正式成为鲁恩律法与秩序的捍卫者。', spoiler: true },
      { era: '1358–1360', seq: '高阶半神/天使', title: '秩序执行官', event: '担任简娜的上线，协助卢米安小队肃清特里尔异端。', spoiler: true }
    ],
    clues: ['身材娇小却气场极强，口头禅是“这里禁止……”', '魔术师佛尔思形影不离的闺蜜兼室友', '第二部中“圣杯七”简娜的塔罗会上线']
  },

  // ============ 第二部主角团 · 特里尔小队 (6) ============
  {
    id: 'lumian',
    name: '卢米安·李',
    en: 'Lumian Lee',
    alias: '战车 / 权杖七 / 路易·贝瑞',
    tarot: 'VII · 战车',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '第二部绝对主角 / 灾祸之城执掌者' },
    pathway: '猎人（红祭司） × 宿命之环（舞蹈家）→ 魔女/灾祸',
    seqCurrent: '灾祸之城 / 毁灭天灾（旧日层级）',
    status: 'ascended',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/lumian.jpg',
    quote: '“只要还有一丝可能，我就会让奥萝尔醒过来。”',
    bio: '因蒂斯共和国科尔杜村的流浪儿，被穿越者奥萝尔收养并视为世上唯一的亲人。表面跳脱、嘴碎、好斗，实则心思缜密、极度坚韧且愿为挚爱倾尽一切。科尔杜村的噩梦循环摧毁了他的宁静生活，使他同时踏上“猎人”与外神“舞蹈家（宿命之环）”的双重险途，一路从特里尔底层杀进诸神与旧日的棋局中央。',
    endingSpoiler: '在得知姐姐复活背后的巨大代价与亚当、图铎、奇克的连环布局后，卢米安经历痛苦的性别/途径蜕变（魔女高序列转折）与无数牺牲，最终在终局承载“灾祸之城”与“毁灭天灾”相关权柄，打破宿命闭环并在荒诞而残酷的和平中守护来之不易的羁绊。',
    progression: [
      { era: '1358年春', seq: '序列9 / 恩赐9', title: '猎人 & 舞蹈家', event: '经历科尔杜村时间循环，姐姐奥萝尔陨落并留下残魂。' },
      { era: '1358年夏–秋', seq: '序列8–6', title: '挑衅者 → 阴谋家', event: '潜入特里尔市场区与萨瓦党，结识芙兰卡、简娜与安东尼。' },
      { era: '1359年', seq: '序列5–4', title: '收割者 → 铁血骑士', event: '成为塔罗会“权杖七”后晋升“战车”，直面第四纪地下墓穴。' },
      { era: '1360年', seq: '半神 → 天使', title: '天气术士 / 魔女转化', event: '卷入亚当与图铎的终极剧本，强行在猎人与魔女间达成平衡。', spoiler: true },
      { era: '终局', seq: '旧日层级', title: '毁灭天灾', event: '以灾祸之城为锚点与外神博弈，勉强保全地球并迎来新生。', spoiler: true }
    ],
    clues: ['被姐姐奥萝尔捡回科尔杜村收养的流浪儿', '同时拥有“猎人”魔药与“舞蹈家”外神恩赐', '在特里尔常用化名“路易·贝瑞”混迹地下世界']
  },
  {
    id: 'aurore',
    name: '奥萝尔·李',
    en: 'Aurore Lee',
    alias: '巫师 / 穿越者姐姐',
    tarot: '特里尔序章',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '卢米安精神支柱 / 全书驱动核心' },
    pathway: '窥秘人（巫师）',
    seqCurrent: '序列7（残魂保存中）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/aurore.jpg',
    quote: '“小卢，活下去，别被仇恨吞没。”',
    bio: '来自现代的穿越者，以温婉聪慧的女小说家身份在科尔杜村抚养卢米安长大。她既教给弟弟常识与爱，也用现代吐槽与日记留下穿越者独有的温度。然而作为“外来者”的特殊灵性，她被卷入宿命之环邪教与第四纪遗存的仪式中。',
    endingSpoiler: '在科尔杜村毁灭之夜为保护卢米安与村庄牺牲，仅留下一缕破碎灵魂被封印在卢米安体内；“复活奥萝尔”成为卢米安贯穿全书的执念，也是推动他不断直面神明算计的核心动力。',
    progression: [
      { era: '1355年前后', seq: '序列9–8', title: '窥秘人 → 格斗学者', event: '穿越至因蒂斯，收养流浪的卢米安并融入卷毛狒狒研究会。' },
      { era: '1358年春', seq: '序列7', title: '巫师', event: '察觉科尔杜村的异变与外神仪式，暗中留下笔记与防备。' },
      { era: '1358年循环终局', seq: '残魂状态', title: '化作弟弟的锚', event: '在宿命之环降临仪式的爆炸中陨落，灵魂碎片寄宿于卢米安。', spoiler: true }
    ],
    clues: ['喜欢写小说、喝茶、吐槽弟弟的穿越者姐姐', '在因蒂斯偏僻的科尔杜村抚养卢米安长大', '卢米安贯穿整部《宿命之环》的复活执念']
  },
  {
    id: 'franca',
    name: '芙兰卡·罗兰',
    en: 'Franca Roland',
    alias: '女皇 / 圣杯二 / 卷毛狒狒骨干',
    tarot: 'III · 女皇',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '特里尔核心搭档 / 魔女线灵魂人物' },
    pathway: '魔女（刺客）',
    seqCurrent: '序列3–2 · 不老魔女 → 灾难魔女',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/franca.jpg',
    quote: '“老乡见老乡，两眼泪汪汪——前提是你别坑我！”',
    bio: '来自现代地球的穿越者、“卷毛狒狒研究会”活跃成员，因命运戏弄阴差阳错走上“刺客（魔女）”途径。性格豪爽幽默、重情重义、爱嗑CP又极有现代人底线，是卢米安在特里尔最可靠、最能交托后背的搭档兼战友。',
    endingSpoiler: '在历经“欢愉”“痛苦”“绝望”的魔药折磨后仍守住人性与自我，与卢米安和简娜结成生死同盟，晋升为塔罗会正式大阿卡那牌“女皇”并迈向天使层次。',
    progression: [
      { era: '1358年前', seq: '序列9–7', title: '刺客 → 女巫', event: '加入卷毛狒狒研究会，与奥萝尔通信结下深厚情谊。' },
      { era: '1358年夏', seq: '序列6', title: '欢愉魔女', event: '在特里尔结识卢米安与简娜，成为核心小队“大脑”。' },
      { era: '1359年', seq: '序列5–4', title: '痛苦 → 绝望魔女', event: '直面魔女教派的黑暗与灾祸之城的侵蚀，晋升半神。', spoiler: true },
      { era: '1360年', seq: '序列3–2', title: '不老 / 灾难魔女', event: '在终局之战中以非凡韧性守住同伴，完成高位阶蜕变。', spoiler: true }
    ],
    clues: ['同样来自地球的穿越者，“卷毛狒狒研究会”成员', '阴差阳错走了“刺客/魔女”途径却依然豪爽仗义', '在塔罗会中从“圣杯二”晋升为“女皇”']
  },
  {
    id: 'jenna',
    name: '简娜',
    en: 'Jenna',
    alias: '圣杯七 / 歌剧院之花',
    tarot: '圣杯七 / 大阿卡那',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '特里尔本地向导 / 核心情感纽带' },
    pathway: '魔女（刺客）',
    seqCurrent: '序列3–2 · 不老 / 绝望魔女高阶',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/jenna.jpg',
    quote: '“我只想保护我身边的每一个人，不再像过去一样无力。”',
    bio: '成长于特里尔市场区与地下歌剧场的普通女孩，机敏善良、坚韧乐观。因弟弟与家庭变故被迫卷入超凡阴影，在卢米安与芙兰卡的帮助下踏上“刺客/魔女”途径。她是连接特里尔平民烟火气与残酷神战世界的情感锚点。',
    endingSpoiler: '在塔罗会“审判”休的指引下稳步晋升，陪伴卢米安与芙兰卡一路闯入镜中特里尔与灾祸之城漩涡，在终局的命运巨浪中展现出惊人的勇气与牺牲精神。',
    progression: [
      { era: '1358年夏', seq: '序列9–8', title: '刺客 → 教唆者', event: '在市场区结识卢米安与芙兰卡，告别任人鱼肉的命运。' },
      { era: '1358年底', seq: '序列7–6', title: '女巫 → 欢愉', event: '受“审判”休招募为小阿卡那“圣杯七”，成长迅速。' },
      { era: '1359–1360', seq: '序列4+', title: '绝望魔女及以上', event: '直面原初魔女与镜中世界真相，与卢米安芙兰卡同生共死。', spoiler: true }
    ],
    clues: ['出身于特里尔市场区与歌剧院附近的机敏少女', '塔罗会中代号为“圣杯七”，上线是“审判”休', '与卢米安、芙兰卡组成著名的特里尔三人组']
  },
  {
    id: 'anthony',
    name: '安东尼·瑞德',
    en: 'Anthony Reid',
    alias: '宝剑四 / 隐身心理医生',
    tarot: '宝剑四',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '特里尔小队心理师与战术斥候' },
    pathway: '观众（空想家）',
    seqCurrent: '序列4–3 · 操纵师 / 织梦人',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/anthony.jpg',
    quote: '“请保持呼吸平稳，你的恐惧并不属于你自己。”',
    bio: '因蒂斯-鲁恩战争的退伍老兵，患有轻微创伤后应激障碍，却因此对人心脆弱处有着惊人洞察力。外表存在感极低、沉默寡言、行事极度严谨，在队伍中担任不可或缺的心理稳定器、情报侦察与精神治疗核心。',
    endingSpoiler: '经“正义”奥黛丽收编为塔罗会“宝剑四”，魔药消化速度极快，在团队多次陷入高序列精神污染与疯狂边缘时挽救众人性命。',
    progression: [
      { era: '1358年', seq: '序列9–8', title: '观众 → 读心者', event: '退役后在特里尔挣扎求生，被卢米安吸纳进小队。' },
      { era: '1359年', seq: '序列7–5', title: '心理医生 → 梦境行者', event: '成为奥黛丽旗下的“宝剑四”，极擅心理暗示与存在感隐匿。' },
      { era: '1360年', seq: '半神阶层', title: '精神锚点守护者', event: '在终局狂潮中协助稳固全队与高阶强者的灵性理智。', spoiler: true }
    ],
    clues: ['存在感低到经常被人忽略的退伍军人', '“正义”奥黛丽旗下的小阿卡那“宝剑四”', '走“观众”途径，是特里尔小队的专职心理医生']
  },
  {
    id: 'ludwig',
    name: '路德维希',
    en: 'Ludwig',
    alias: '饕餮男孩 / 噬之天使',
    tarot: '编外战力',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '外神途径化身 / 团队吉祥物与大杀器' },
    pathway: '原初饥饿（贪食）',
    seqCurrent: '序列2–1 · 噬之天使',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/ludwig.jpg',
    quote: '“这个……看起来好像能吃的样子。”',
    bio: '看似彬彬有礼、永远吃不饱的棕发少年，实为星空外神“原初饥饿”相关的古老存在“噬之天使”。在特里尔美食与卢米安一家的“投喂”羁绊下逐渐被拉向人类阵营，是队里画风最清奇也最危险的“大胃王”同伴。',
    endingSpoiler: '在关键战役中多次吞噬敌对特性与污染力量，并凭借对“美食与陪伴”的执着在旧日大战中站在了地球与特里尔小队一边。',
    progression: [
      { era: '1358年', seq: '封印状态', title: '永远饿肚子的男孩', event: '以“贪食”气息被卢米安收留，沉迷特里尔各式料理。' },
      { era: '1359年', seq: '位阶恢复', title: '原初饥饿·噬之天使', event: '真实身份曝光，却依然选择守在卢米安与芙兰卡身边。', spoiler: true }
    ],
    clues: ['总是拿着刀叉、永远觉得吃不饱的礼貌男孩', '真实身份竟与星空外神“原初饥饿”相关', '被称为特里尔小队最能吃的“噬之天使”']
  },

  // ============ 廷根往事 · 导师与同伴 (6) ============
  {
    id: 'dunn',
    name: '邓恩·史密斯',
    en: 'Dunn Smith',
    alias: '黑荆棘安保公司负责人 / 队长',
    tarot: '廷根之盾',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '克莱恩的精神导师 / 廷根守护者' },
    pathway: '不眠者（黑暗）',
    seqCurrent: '序列7 · 梦魇',
    status: 'fallen',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/dunn.jpg',
    quote: '“我们拯救了廷根。”',
    bio: '廷根市值夜者小队队长，温和可靠却因长期吞食队友遗留的非凡特性而严重健忘。他给予初来乍到的克莱恩最早的尊重与庇护，教会克莱恩什么是真正的“守护者”。他在面对因斯·赞格威尔与梅高欧丝的终局之战中，微笑着掏出自己的心脏。',
    endingSpoiler: '1349年在廷根保卫战中为阻止邪神降临壮烈牺牲，与挚爱戴莉在冥冥中重逢，他的精神成为克莱恩一生最重要的人性之锚。',
    progression: [
      { era: '早年', seq: '序列9–7', title: '不眠者 → 梦魇', event: '长期吸收战友非凡特性，独自承受疯狂与遗忘。' },
      { era: '1349年夏', seq: '序列7', title: '引路克莱恩', event: '招募刚死而复生的克莱恩加入值夜者小队。' },
      { era: '1349年秋', seq: '牺牲', title: '“我们拯救了廷根”', event: '以圣赛琳娜骨灰与生命击退梅高欧丝，守护全城百姓。' }
    ],
    clues: ['总是忘记事情、说话温和的值夜者队长', '临终遗言是“我们拯救了廷根”', '克莱恩一生难以忘怀的精神引路人']
  },
  {
    id: 'oldneil',
    name: '老尼尔',
    en: 'Old Neil',
    alias: '廷根神秘学导师',
    tarot: '初启之灯',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '克莱恩的神秘学启蒙老师' },
    pathway: '窥秘人（隐者）',
    seqCurrent: '序列9 · 窥秘人',
    status: 'fallen',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/oldneil.jpg',
    quote: '“做你认为对的事，不要害怕。”',
    bio: '廷根市黑荆棘安保公司里和蔼可亲的老人，精通古典神秘学与仪式魔法，耐心地把“扮演法”之外的底层规则与报销窍门教给克莱恩。然而他对早逝爱人的思念最终引来了隐匿贤者的低语。',
    endingSpoiler: '因妄图通过邪恶仪式复活亡妻而被隐匿贤者彻底污染失控，最终在克莱恩面前含泪迎来了枪声与解脱。',
    progression: [
      { era: '早年', seq: '序列9', title: '窥秘人', event: '守在值夜者地下武器库与资料室数十年。' },
      { era: '1349年夏', seq: '启蒙导师', event: '手把手教会克莱恩灵视、仪式魔法与神秘学常识。' },
      { era: '1349年秋', seq: '失控陨落', title: '被隐匿贤者低语侵蚀', event: '为复活爱人触碰禁忌，由队友忍痛送别。' }
    ],
    clues: ['教导克莱恩写报销单和学习仪式魔法的和蔼老人', '因为思念亡妻而聆听到隐匿贤者的低语', '“窥秘人”途径的低序列导师']
  },
  {
    id: 'daly',
    name: '戴莉·西蒙妮',
    en: 'Daly Simone',
    alias: '戴莉女士 / 灵媒',
    tarot: '亡者之舞',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '死灵系引导者 / 邓恩挚爱' },
    pathway: '收尸人（死神）',
    seqCurrent: '序列6–5 · 死灵导师 → 看门人',
    status: 'fallen',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/daly.jpg',
    quote: '“队长，这一次，换我请你跳支舞。”',
    bio: '画着浓重烟熏妆、言语大胆幽默的通灵者女士，拥有超越常人的优雅与深情。她一直深爱着有些迟钝的队长邓恩·史密斯，却总是克制着等待对方主动。邓恩牺牲后，她毅然追随复仇之路。',
    endingSpoiler: '在贝克兰德围剿因斯·赞格威尔之战中，与克莱恩、伦纳德联手手刃仇敌后因污染失控，在临终的梦境里与邓恩跳完了最后那支舞。',
    progression: [
      { era: '1349年', seq: '序列6', title: '死灵导师', event: '为克莱恩主持第一次通灵与心理辅导。' },
      { era: '1350年', seq: '序列5', title: '看门人', event: '加入红手套追查因斯·赞格威尔，与克莱恩重逢。' },
      { era: '1350年秋', seq: '牺牲', title: '最后的一支舞', event: '大仇得报后微笑逝去，灵魂归于宁静。' }
    ],
    clues: ['喜欢画蓝色烟熏妆、爱开玩笑的漂亮通灵者', '临死前终于与队长跳完了梦想中的最后一支舞', '途径是“收尸人/死神”']
  },
  {
    id: 'azik',
    name: '阿兹克·艾格斯',
    en: 'Azik Eggers',
    alias: '阿兹克先生 / 冥皇之子',
    tarot: '铜哨与羽翼',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '克莱恩最重要的长辈与靠山', 2: '沉眠苏醒中的死神天使' },
    pathway: '收尸人（死神）',
    seqCurrent: '序列2 · 死亡执政官（天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/azik.jpg',
    quote: '“克莱恩，无论你走向何方，愿你永不遗失自己。”',
    bio: '霍伊大学的古铜肤色历史讲师，实为第四纪冥皇萨林格尔的直系子嗣——曾拥有半片灵魂的“死亡执政官”大天使。他反复失忆轮回，却在每一世都保有着对家人与世界的温柔。他是克莱恩最信赖、也最常写信倾诉的长辈。',
    endingSpoiler: '第一部末为找回残缺灵魂陷入沉睡，后在克莱恩沉睡前苏醒；收到克莱恩积攒多年的“回信”，在第二部继续守护冥界与人间的微妙平衡。',
    progression: [
      { era: '第四纪', seq: '序列2', title: '冥皇之子·执政官', event: '协助父亲萨林格尔，后因灵魂分裂陷入千年失忆轮回。' },
      { era: '1349–1350', seq: '恢复中', title: '克莱恩的坚强后盾', event: '赠予阿兹克铜哨，多次救克莱恩于生死一线。' },
      { era: '1352–1360', seq: '苏醒天使', title: '阅读旧友的信件', event: '于新纪元苏醒，带着对克莱恩的牵挂守望末日。', spoiler: true }
    ],
    clues: ['霍伊大学的古铜肤色历史讲师', '曾送给克莱恩一枚能召唤信使的铜哨', '第四纪冥皇萨林格尔的儿子']
  },
  {
    id: 'sharron',
    name: '莎伦',
    en: 'Sharron',
    alias: '节制派小姐 / 瓷娃娃',
    tarot: '镜中之月',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '贝克兰德可靠盟友', 2: '节制派核心 / 抗衡玫瑰学派' },
    pathway: '囚犯（被缚者）',
    seqCurrent: '序列3–2 · 沉默门徒 / 古代邪物',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/sharron.jpg',
    quote: '“……嗯。”',
    bio: '穿着精致哥特式黑色裙装、如同人偶般苍白沉默的少女。作为玫瑰学派中坚守底线的“节制派”代表，她与马里奇相依为命，极少说话却从不失信，是克莱恩在贝克兰德最默契也最让人安心的战友之一。',
    endingSpoiler: '在克莱恩帮助下摆脱了部分被缚者诅咒并稳步晋升半神/高阶，在第二部中继续领导节制派抗击“欲望母树”与放纵派的渗透。',
    progression: [
      { era: '1349–1350', seq: '序列5', title: '怨魂', event: '受雇于克莱恩，在镜中与现实之间神出鬼没。' },
      { era: '1351–1352', seq: '序列4', title: '木偶', event: '在愚者与神弃之地助力下晋升半神，守护节制信条。', spoiler: true },
      { era: '1358–1360', seq: '序列3+', title: '节制派脊梁', event: '持续在暗中对抗玫瑰学派背后的欲望母树污染。', spoiler: true }
    ],
    clues: ['像精致哥特瓷娃娃一样苍白沉默的少女', '每次出场几乎只说一个“嗯”字', '“节制派”的“怨魂”小姐']
  },
  {
    id: 'maric',
    name: '马里奇',
    en: 'Maric',
    alias: '节制派活尸',
    tarot: '暗影同伴',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '莎伦搭档 / 贝克兰德情报协助', 2: '节制派中坚' },
    pathway: '囚犯（被缚者）',
    seqCurrent: '序列5–4 · 怨魂 / 木偶',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/maric.jpg',
    quote: '“我们不能成为欲望的奴隶。”',
    bio: '莎伦的追随者与默契搭档，顶着苍白黑眼圈却沉迷打牌与克制欲望的“活尸”绅士。尽管“囚犯”途径充满疯狂的嗜血冲动，他与莎伦依然以惊人毅力践行着节制之道。',
    endingSpoiler: '在克莱恩及愚者教会的援助下逐渐克制被缚者疯意，第二部继续活跃在针对放纵派与欲望母树的隐秘战线。',
    progression: [
      { era: '1349–1350', seq: '序列6', title: '活尸', event: '在“勇敢者酒吧”担任接头人，结识克莱恩。' },
      { era: '1351–1360', seq: '序列5+', title: '节制派核心', event: '协助莎伦持续抵抗放纵派的追杀与邪神腐蚀。', spoiler: true }
    ],
    clues: ['莎伦的忠实搭档，总在勇敢者酒吧打牌', '拥有黑眼圈、脸色苍白的“活尸”先生', '坚守“节制派”信条对抗玫瑰学派']
  },

  // ============ 大帝、天使与隐秘组织 (8) ============
  {
    id: 'roselle',
    name: '罗塞尔·古斯塔夫',
    en: 'Roselle Gustav',
    alias: '黄涛 / 大帝 / 黑皇帝',
    tarot: '蒸汽与王冠',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '传奇穿越者大帝 / 精神导师', 2: '苏醒博弈中的黑皇帝' },
    pathway: '通识者 → 律师（黑皇帝）',
    seqCurrent: '序列0 · 黑皇帝（污染净化中）',
    status: 'asleep',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/roselle.jpg',
    quote: '“魔女的滋味真不错啊。”',
    bio: '原名黄涛，早于克莱恩约两百年的地球穿越者。他以现代工业、政治与娱乐知识掀起了因蒂斯的蒸汽革命，发明了塔罗牌、改良了金融与航海，成为名震第五纪的“凯撒·罗塞尔”。晚年因登上月球触及“堕落母神”污染而不得不借“黑皇帝”陵墓自封沉睡。',
    endingSpoiler: '第一部末在神秘岛屿上被克莱恩短暂唤醒，嘱托“不必急着复活我，等末日决战”；第二部中，他留下的因蒂斯遗产、陵墓暗手与黑皇帝权柄仍在持续牵动特里尔与星空的局势。',
    progression: [
      { era: '1145年', seq: '序列9–1', title: '通识者 → 知识皇帝', event: '以穿越者智慧推动蒸汽革命，成为因蒂斯执政官与大帝。' },
      { era: '晚年', seq: '序列0', title: '转途径成黑皇帝', event: '误探星空月球遭堕落母神污染，设计陵墓借死假眠。' },
      { era: '1352–1360', seq: '序列0（封印）', title: '待机归来的大帝', event: '与克莱恩跨越百年相认，静待彻底净化回归之日。', spoiler: true }
    ],
    clues: ['原名黄涛，在日记里写了无数现代梗的穿越者大帝', '曾名言：“魔女的滋味真不错啊！”', '晚年登上月球后遭到星空污染']
  },
  {
    id: 'bernadette',
    name: '贝尔纳黛·古斯塔夫',
    en: 'Bernadette Gustav',
    alias: '神秘女王 / 黎明号主人',
    tarot: '孤帆星冠',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '四皇之一 / 嘉德丽雅上司', 2: '隐秘与知识线重镇' },
    pathway: '窥秘人（隐者）',
    seqCurrent: '序列1 · 知识皇帝',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/bernadette.jpg',
    quote: '“爸爸……我终于还是来见你了。”',
    bio: '罗塞尔大帝的长女，大海上的“神秘女王”，黎明号之主。曾经因为母亲逝去与父亲风流而怨恨罗塞尔长达百年，直到借由克莱恩读到父亲留下的真实日记，才终于明白那份笨拙而沉重的父爱。',
    endingSpoiler: '第一部末完成与父亲的和解并晋升天使之王阶层；第二部继续协助人类阵营梳理知识荒野、应对隐匿贤者的失控与莫斯苦修会之变。',
    progression: [
      { era: '1198年后', seq: '序列4–2', title: '神秘女王', event: '创立要素黎明，称霸狂暴海，暗中寻找父亲真相。' },
      { era: '1352年', seq: '序列1', title: '知识皇帝', event: '借助“苍白的死亡”与克莱恩帮助，踏入天使之王领域。', spoiler: true },
      { era: '1358–1360', seq: '天使之王', title: '末日知识守望者', event: '在第二部深度参与罗塞尔陵墓与知识权柄防线。', spoiler: true }
    ],
    clues: ['罗塞尔大帝的长女，被称为“神秘女王”', '执掌“要素黎明”与“黎明号”', '曾怨恨父亲百年，直到看到真实的日记']
  },
  {
    id: 'will',
    name: '威尔·昂赛汀',
    en: 'Will Auceptin',
    alias: '命运之蛇 / 爱吃冰淇淋的宝宝',
    tarot: '衔尾银蛇',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '克莱恩的幸运天使盟友', 2: '命运途径关键博弈者' },
    pathway: '怪物（命运之轮）',
    seqCurrent: '序列1 · 水银之蛇（天使之王）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/will.jpg',
    quote: '“再给我买一份冰淇淋……双份奶油的。”',
    bio: '执掌“命运”权柄的“水银之蛇”天使之王，为了躲避同途径宿敌乌洛琉斯的追杀而主动重启化作婴儿，偏偏还保持着老辣清醒的智慧与对顶级冰淇淋的执着喜爱。他和克莱恩之间亦友亦互坑的互动是全书最可爱的亮色。',
    endingSpoiler: '在第一部末协助克莱恩完成晋升仪式中的命运借位；第二部面对外神“宿命之环”降临的巨大威胁，继续暗中调校命运的流向。',
    progression: [
      { era: '早年', seq: '序列1', title: '水银之蛇', event: '与命运天使乌洛琉斯争夺“命运之轮”唯一性。' },
      { era: '1349–1352', seq: '婴儿形态', title: '克莱恩的幸运顾问', event: '用千纸鹤与冰淇淋交易命运庇护，助愚者成神。' },
      { era: '1358–1360', seq: '天使之王', title: '命运天平护卫', event: '在第二部对抗外神“宿命之环”对命运的侵蚀。', spoiler: true }
    ],
    clues: ['重启成婴儿形态的“水银之蛇”天使之王', '最喜欢让克莱恩请客吃双份冰淇淋', '擅长用纸鹤传递祝福与命运警告']
  },
  {
    id: 'pallez',
    name: '帕列斯·索罗亚斯德',
    en: 'Pallez Zoroast',
    alias: '老爷爷 / 偷盗者大天使',
    tarot: '影中窃贼',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '伦纳德体内寄生者 / 阿蒙宿敌', 2: '幕后导师 / 时光防线' },
    pathway: '偷盗者（错误）',
    seqCurrent: '序列2–1 · 时之虫（大天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/pallez.jpg',
    quote: '“小心点，那家伙可是个疯子。”',
    bio: '第四纪显赫一时的索罗亚斯德家族残存天使，被阿蒙一路猎杀至重伤虚弱，不得不寄生在年轻的值夜者伦纳德体内苟活。毒舌、老辣、惜命却嘴硬心软，是“偷盗者”途径里最具人性温度的前辈。',
    endingSpoiler: '在克莱恩击败并放逐阿蒙后彻底摆脱灭顶之灾；第二部与伦纳德关系依然默契，暗中提点并协助应对阿蒙回归及“错误”权柄的波动。',
    progression: [
      { era: '第四纪', seq: '序列1', title: '索罗亚斯德天使', event: '家族遭阿蒙猎杀，重创遁入暗影。' },
      { era: '1349–1352', seq: '寄生恢复', title: '伦纳德的“老爷爷”', event: '多次在阿蒙逼近时惊险断尾求生，助伦纳德成长。' },
      { era: '1358–1360', seq: '天使长', title: '时光守望者', event: '作为经验最老道的偷盗者，协助防范星空与阿蒙变量。', spoiler: true }
    ],
    clues: ['寄宿在伦纳德体内、总是叹气的“老爷爷”', '被阿蒙追杀到不得不一直装死苟命', '属于“偷盗者/错误”途径']
  },
  {
    id: 'medici',
    name: '梅迪奇',
    en: 'Medici',
    alias: '红天使 / 战争天使 / 梅迪奇-索伦-艾因霍恩',
    tarot: '染血战旗',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '第四纪阴谋家 / 铁血十字会背后', 2: '红祭司宝座有力竞争者' },
    pathway: '猎人（红祭司）',
    seqCurrent: '序列1 · 征服者（三魂一体恶灵）',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/medici.jpg',
    quote: '“阴谋？不，这是战争的艺术！”',
    bio: '远古太阳神麾下最骁勇善战的“战争天使”。在第四纪惨遭阿蒙与亚当算计、被血皇帝阿里斯塔·图铎吞噬陨落，残魂与索伦、艾因霍恩两大家族王室强者熔铸为“三头一体”的恐怖恶灵。性格狂傲、毒舌、极其热衷挑拨离间与大型阴谋。',
    endingSpoiler: '第一部末摆脱封印重新活跃在因蒂斯；第二部中他既是特里尔无数骚乱与阴谋的幕后推手，也在红祭司晋升与“灾祸之城”归属战中扮演了亦敌亦友、极其戏谑的关键角色。',
    progression: [
      { era: '第三纪', seq: '序列1', title: '战争天使·梅迪奇', event: '远古太阳神八大天使之王之一，执掌战争与烈焰。' },
      { era: '第四纪', seq: '陨落融合', title: '三魂一体恶灵', event: '遭亚当与图铎算计，与索伦、艾因霍恩融合成复仇恶灵。' },
      { era: '1358–1360', seq: '序列1', title: '红祭司竞争者', event: '在特里尔与卢米安多次交锋合作，角逐终极王座。', spoiler: true }
    ],
    clues: ['曾经的“战争天使”，被图铎吞噬后变成三魂一体恶灵', '性格狂傲爱讽刺，口才极佳的顶级“阴谋家”', '与索伦、艾因霍恩融合成铁血恶灵']
  },
  {
    id: 'amon',
    name: '阿蒙',
    en: 'Amon',
    alias: '渎神者 / 时天使 / 单片眼镜',
    tarot: '右眼单片眼镜',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '第一部最令人窒息的宿敌', 2: '回归星空的“宿命”变量' },
    pathway: '偷盗者（错误）→ 学徒（门）',
    seqCurrent: '双途径真神（曾）→ 星空归来天使之王',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/amon.jpg',
    quote: '“我觉得这个主意不错，不如把它偷走吧。”',
    bio: '远古太阳神次子，亚当之弟，天生便是序列1“时之虫”的渎神者。右眼永远戴着一副标志性的水晶单片眼镜，行事毫无底线却优雅从容，是《诡秘之主》全书最令读者既恐惧又着迷的反派。第一部中被克莱恩以“人性换取疯狂”的决死豪赌击败。',
    endingSpoiler: '第一部末尾失利后远走星空寻求“人性”的体验；第二部居然以全新的姿态回归，甚至涉入外神“宿命之环”与地球阵营的宏大博弈之中，成为难以预测的终极搅局者。',
    progression: [
      { era: '第三–四纪', seq: '序列1', title: '时天使·渎神者', event: '天生带唯一性降世，猎杀无数“偷盗者”途径强者。' },
      { era: '1351–1352', seq: '双途径序列0', title: '错误 & 门', event: '与克莱恩展开震撼人心的源堡终局死斗，终因缺乏“牺牲的人性”败北。', spoiler: true },
      { era: '1358–1360', seq: '星空归来', title: '宿命棋盘的变量', event: '深入星空游历归来，以出人意料的立场介入第二部终局。', spoiler: true }
    ],
    clues: ['右眼永远戴着一副水晶单片眼镜', '只需正一正眼镜，就能让读者瞬间汗毛倒竖', '远古太阳神的次子，第一部最经典的宿敌']
  },
  {
    id: 'gandalf',
    name: '甘道夫',
    en: 'Gandalf',
    alias: '卷毛狒狒研究会会长',
    tarot: '老乡领航',
    faction: 'legend',
    books: [2],
    eraRole: { 2: '穿越者互助组织领袖' },
    pathway: '阅读者（白塔） / 隐秘知识线',
    seqCurrent: '序列5–4 · 神秘学者阶层',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/gandalf.jpg',
    quote: '“我们这些流落异乡的卷毛狒狒，总得互相拉一把。”',
    bio: '第二部中由现代地球穿越者们自发组建的秘密组织——“卷毛狒狒研究会”的会长。代号致敬《指环王》中的巫师甘道夫，行事老辣周全，在异世界小心翼翼地保护并组织着散布在各国的地球老乡，是芙兰卡、奥萝尔等人的精神后盾。',
    endingSpoiler: '在“愚者”与塔罗会体系逐步显露真相后，带领研究会谨慎接入人类阵营抵抗外神的总体防线，避免穿越者群体被外神一一收割。',
    progression: [
      { era: '苏醒后', seq: '中低序列', title: '组建穿越者联盟', event: '汇聚各国老乡成立“卷毛狒狒研究会”，互通情报。' },
      { era: '1358–1360', seq: '中高序列', title: '危机中的组织者', event: '协助芙兰卡等人应对特里尔异变与穿越者追杀。', spoiler: true }
    ],
    clues: ['名字致敬《指环王》里的经典白袍法师', '“卷毛狒狒研究会”的现任会长', '专门召集来自地球的穿越者老乡']
  },
  {
    id: 'alista',
    name: '阿里斯塔·图铎',
    en: 'Alista Tudor',
    alias: '血皇帝 / 第四纪暴君',
    tarot: '血色铁冠',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '第四纪历史阴影', 2: '特里尔地下墓穴与卢米安暗线核心' },
    pathway: '律师 → 猎人（红祭司）',
    seqCurrent: '序列0 · 红祭司（残响与布置）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/alista.jpg',
    quote: '“我将以铁与血，铸就永恒的帝国。”',
    bio: '第四纪最令人战栗的疯狂君王。原本为“律师”途径，在亚当与阿蒙的暗中推动下强行转途径吞噬梅迪奇等三位“征服者”，晋升为疯狂而强大的“血皇帝”（红祭司）。他在特里尔地下留下的庞大遗存与残响，跨越千年直接缠绕住第二部主角卢米安。',
    endingSpoiler: '四皇之战中虽已陨落，但其预先布置的复活后手与“铁血/灾祸”特性深深嵌入了特里尔镜中世界与卢米安的命运轨迹之中。',
    progression: [
      { era: '第四纪', seq: '序列0', title: '强转红祭司成血皇帝', event: '吞噬梅迪奇等三人登神，陷入极致疯狂。' },
      { era: '四皇之战', seq: '陨落', title: '留下特里尔遗存', event: '在众神围攻下陨落，却将暗手埋入第四纪地下特里尔。' },
      { era: '1358–1360', seq: '历史残响', title: '缠绕卢米安的暗影', event: '其残魂与力量成为卢米安与梅迪奇争夺的关键筹码。', spoiler: true }
    ],
    clues: ['第四纪疯狂强转“红祭司”途径的血皇帝', '吞噬了战争天使梅迪奇等人', '在第二部特里尔地下留下了跨越千年的恐怖后手']
  },

  // ============ 正神教会与本土神明 (6) ============
  {
    id: 'evernight',
    name: '黑夜女神（阿曼妮西斯）',
    en: 'Evernight Goddess (Amanises)',
    alias: '永恒之暗 / 厄运女神 / 老乡女神',
    tarot: '星夜之主',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '克莱恩最强秘密盟友', 2: '地球阵营顶梁柱 / 永恒之暗支柱' },
    pathway: '黑暗（不眠者）× 死神 × 黄昏巨人',
    seqCurrent: '旧日 · 永恒之暗（执掌三大途径）',
    status: 'ascended',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/evernight.jpg',
    quote: '“愿女神庇佑你。”',
    bio: '同样从现代地球“源堡”中苏醒的古老穿越者，早期曾为第二纪魔狼种族中的异类。她以近乎神性的克制、耐心与精准算计，在数千年里先后吞并死神与战神权柄，也是第一部中最早洞察克莱恩身份并始终温柔护持他的超级盟友。',
    endingSpoiler: '第一部末协助克莱恩击败阿蒙、接纳“死神”与“黄昏巨人”唯一性；第二部中正式迈向“永恒之暗”旧日位格，成为地球人类阵营对抗外神入侵最可靠的定海神针。',
    progression: [
      { era: '第二纪', seq: '天使 → 序列0', title: '黑夜女神', event: '从源堡苏醒后隐忍布局，在诸神黄昏中登临神位。' },
      { era: '1349–1352', seq: '掌控三途径', title: '击杀战神、庇护克莱恩', event: '吞并黄昏巨人与死神权柄，暗中守护塔罗会成长。', spoiler: true },
      { era: '1358–1360', seq: '旧日位格', title: '永恒之暗', event: '在终局之战中以旧日伟力威慑并重创来犯外神。', spoiler: true }
    ],
    clues: ['最温柔也最深不可测的正神，其实也是现代穿越者', '克莱恩在成神之路上最大的靠山与盟友', '在第一部末先后取得了死神与战神的权柄']
  },
  {
    id: 'adam',
    name: '亚当（远古太阳神 / 真实造物主）',
    en: 'Adam (Visionary / ASG)',
    alias: '空想家 / 上帝 / 远古太阳神',
    tarot: '纯白十字与羽毛笔',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '幕后最大棋手 / 融合真造', 2: '终局局中局执棋人 / 清算落幕' },
    pathway: '观众（空想家）× 倒吊人（真实造物主）',
    seqCurrent: '半支柱 / 旧日级（上帝雏形）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/adam.jpg',
    quote: '“神说，要有光。”',
    bio: '远古太阳神长子，实则是太阳神陨落后留下的神性化身。他无情、宏大、永远穿着朴素的亚麻长袍，以“这只是一个合理的发展”书写着整整两千年的历史剧本。他为对抗末日不惜一切代价，甚至与自己的疯狂一面“真实造物主”合体。',
    endingSpoiler: '在《宿命之环》终局中，他以近乎冷酷的理性推动卢米安与灾祸之城剧本以换取对抗外神的筹码；而在大决战后围绕权柄重组与旧怨清算，这位布局千年的“上帝”迎来了极具争议与震撼的落幕。',
    progression: [
      { era: '第三纪末', seq: '序列1 → 0', title: '黄昏隐士会首领', event: '以神性化身姿态隐匿幕后，操纵两千年历史走向。' },
      { era: '1351–1352', seq: '序列0 + 融合', title: '空想家 × 真实造物主', event: '合体成为半个“上帝”，帮助也压制着克莱恩的选择。', spoiler: true },
      { era: '1358–1360', seq: '终局陨落', title: '棋局尽头的清算', event: '以冷酷算计撑过外神入侵，最终在战后秩序清算中陨落。', spoiler: true }
    ],
    clues: ['穿着朴素亚麻白袍、手持银白羽毛笔的金发青年', '名言：“这是一个合理的发展。”', '远古太阳神的神性面，后与真实造物主融为一体']
  },
  {
    id: 'leodero',
    name: '风暴之主（列奥德罗）',
    en: 'Lord of Storms (Leodero)',
    alias: '雷霆与风暴之神',
    tarot: '怒海雷霆',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '鲁恩三大正神之一 / 暴躁老哥', 2: '外神战局中的权柄重组者' },
    pathway: '水手（暴君）',
    seqCurrent: '序列0 · 暴君',
    status: 'fallen',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/leodero.jpg',
    quote: '“列奥德罗！”',
    bio: '原为远古太阳神麾下三大叛逆天使之王之一（风天使），在背刺远古太阳神后吞噬其权柄登临“暴君”神位。脾气暴躁易怒、声音如同雷霆炸响，因此名字“列奥德罗”成了克莱恩最经典的保命“借雷核武器”。',
    endingSpoiler: '长期与亚当、太阳、智慧三神处于微妙的清算与忌惮关系中；在第二部终局围绕“上帝”权柄与外神压力的巨变中，风暴之主也迎来了无法回避的命运转折。',
    progression: [
      { era: '第三纪末', seq: '序列1 → 0', title: '背刺成神·暴君', event: '与烈阳、智慧联手瓜分远古太阳神遗产。' },
      { era: '1349–1360', seq: '序列0', title: '末日雷霆之壁', event: '虽脾气暴躁且私心重，但终究镇守人间防线直至终局变局。', spoiler: true }
    ],
    clues: ['只要喊出他的名字就会当场劈下雷霆的暴躁真神', '克莱恩最爱用的免费“借雷”核武器', '原是背刺远古太阳神的“风天使”']
  },
  {
    id: 'aucuses',
    name: '永恒烈阳（奥赛库斯）',
    en: 'Eternal Blazing Sun (Aucuses)',
    alias: '光明之主 / 太阳神',
    tarot: '焚世金阳',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '因蒂斯第一正神', 2: '特里尔表面秩序的最高神祇' },
    pathway: '太阳',
    seqCurrent: '序列0 · 太阳',
    status: 'fallen',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/aucuses.jpg',
    quote: '“唯有光明，驱散一切污秽。”',
    bio: '原为远古太阳神麾下“纯白天使”，参与背刺后登临“太阳”序列0，是因蒂斯共和国最具影响力的正神。因“太阳”途径本身特性而极度傲慢强势，与亚当有着跨越两千年的死仇。',
    endingSpoiler: '在第二部围绕特里尔教会格局与末日“上帝”位格争夺的终局风暴中，昔日高悬天穹的烈阳亦难逃权柄清算的宿命。',
    progression: [
      { era: '第三纪末', seq: '序列1 → 0', title: '纯白天使登神', event: '背刺远古太阳神后执掌太阳途径唯一性。' },
      { era: '1358–1360', seq: '序列0', title: '因蒂斯光明秩序', event: '教会深入特里尔权力核心，最终在终局洗牌中落幕。', spoiler: true }
    ],
    clues: ['因蒂斯共和国最受尊崇的太阳途径真神', '原为“纯白天使”，曾联手背刺远古太阳神', '性格极其傲慢强势']
  },
  {
    id: 'herabergen',
    name: '知识与智慧之神（赫拉伯根）',
    en: 'God of Knowledge and Wisdom',
    alias: '白塔之主 / 智天使',
    tarot: '高塔慧眼',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '伦堡与学者国度的守护神', 2: '理性平衡的谋划者' },
    pathway: '阅读者（白塔）',
    seqCurrent: '序列0 · 白塔',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/herabergen.jpg',
    quote: '“知识本身没有善恶，唯有用之于何处。”',
    bio: '原为第二纪“智慧之龙”、第三纪远古太阳神麾下的智天使。他参与了背刺计划却始终保持最高程度的冷静与远见，在三大背刺神中与亚当及塔罗会的关系最为微妙理性。',
    endingSpoiler: '凭借极致的洞察与审时度势，在第二部末日诸神洗牌中选择了最有利于自身与地球文明存续的站队，成为少数平稳渡过终局风暴的古老真神。',
    progression: [
      { era: '第二–三纪', seq: '序列1', title: '智慧之龙 / 智天使', event: '执掌白塔全知之眼，洞察远古太阳神布局。' },
      { era: '第四纪–终局', seq: '序列0', title: '理性旁观与站队', event: '在风暴与烈阳陷入危局时保持理智，守住知识权柄。', spoiler: true }
    ],
    clues: ['曾是第二纪的“智慧之龙”', '执掌“阅读者/白塔”途径的序列0真神', '三大背刺天使中最冷静、最擅长审时度势的一位']
  },
  {
    id: 'lilith',
    name: '大地母神（莉莉丝）',
    en: 'Earth Mother (Lilith)',
    alias: '丰收女神 / 血族始祖',
    tarot: '麦穗与绯红月',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '身份反转最为震撼的古老盟友', 2: '抗击堕落母神的第一道防线' },
    pathway: '耕种者（母亲）× 药师（月亮）',
    seqCurrent: '双途径真神（接近母神源质）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/lilith.jpg',
    quote: '“生命终将回归丰饶的怀抱。”',
    bio: '表面上是温柔慈祥的“大地母神”，实则是第二纪便已存在的“血族始祖”莉莉丝。她在远古太阳神与黑夜女神的默契协助下上演了一场持续千年的“身份调包大戏”，骗过了所有神灵乃至战神本人。',
    endingSpoiler: '第一部末在战神背刺战中揭晓真实身份并重创战神；第二部中直面星空支柱“堕落母神”的疯狂渗透，以母亲与月亮双途径护住地球生命本源。',
    progression: [
      { era: '第二纪', seq: '序列0', title: '血族始祖·莉莉丝', event: '假死脱身，在女神协助下以“欧弥贝拉”身份潜伏。' },
      { era: '1351年', seq: '双途径真神', title: '惊天身份反转', event: '在终战中揭开大地母神真面目，震慑全界。', spoiler: true },
      { era: '1358–1360', seq: '生命防线', title: '抗衡堕落母神', event: '带领血族与大地教会抵御星空母性的扭曲污染。', spoiler: true }
    ],
    clues: ['真实身份其实是“血族始祖”', '演了一场瞒过所有正神上千年的惊天身份调包计', '埃姆林·怀特所信仰与效忠的真正始祖']
  },

  // ============ 邪神、外神与终极威胁 (5) ============
  {
    id: 'cheek',
    name: '原初魔女（奇克）',
    en: 'Primordial Demoness (Cheek)',
    alias: '所有灾难的源头 / 末日魔女',
    tarot: '破碎黑镜',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '魔女教派顶层恐怖存在', 2: '灾祸之城核心对手 / 镜中梦魇' },
    pathway: '刺客（魔女）',
    seqCurrent: '序列0 · 魔女',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/cheek.jpg',
    quote: '“毁灭吧，世界本就诞生于痛苦与欢愉之中。”',
    bio: '自第四纪起便执掌“魔女”途径序列0的恐怖存在，被称为“所有灾难的源头，末日与毁灭的象征”。她创立了令各国闻风丧胆的魔女教派，与血皇帝阿里斯塔·图铎存在极其扭曲的爱恨与权柄纠葛。',
    endingSpoiler: '在《宿命之环》中，她围绕“灾祸之城”与“镜像特里尔”布下连环杀局，最终与卢米安、芙兰卡、简娜等人在毁灭天灾的漩涡中展开宿命对决。',
    progression: [
      { era: '第四纪', seq: '序列0', title: '原初魔女·奇克', event: '吸纳灾祸之城阴面权柄，令世界恐惧数千年。' },
      { era: '1358–1360', seq: '序列0 / 旧日博弈', title: '灾祸之城争锋', event: '在特里尔镜中世界幕后操控全局，最终走向毁灭与终局。', spoiler: true }
    ],
    clues: ['魔女教派最高神灵，被称为“所有灾难的源头”', '与第四纪血皇帝图铎有着极深的纠葛', '第二部“灾祸之城”权柄的关键争夺者']
  },
  {
    id: 'mgod',
    name: '堕落母神（MGoD）',
    en: 'Mother Goddess of Depravity',
    alias: '邪恶之主 / 绯红之月本体',
    tarot: '猩红满月',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '星空外神支柱 / 污染罗塞尔者', 2: '终极星空入侵者之一' },
    pathway: '原初生命 / 堕落母神（支柱）',
    seqCurrent: '支柱级外神',
    status: 'cosmic',
    statusSpoiler: false,
    danger: 3,
    portrait: 'portraits/mgod.jpg',
    quote: '“一切生命，终将重归我的子宫……”',
    bio: '星空之外最古老、最恐怖的旧日支柱之一，象征着繁殖、母性、扭曲生命与无限堕落。尽管在最初造物主苏醒分裂时失去了“母巢”等部分源质，她依然高悬于地球之外，仅凭注视就能让半神以上强者怀孕、异变与疯狂。',
    endingSpoiler: '在第二部末日屏障松动之际发动猛烈入侵，成为人类阵营与克莱恩、大地母神必须用尽一切手段抵挡的顶级支柱级威胁。',
    progression: [
      { era: '纪元前', seq: '旧日支柱', title: '宇宙生命之源', event: '分裂后失去部分地球源质，誓要夺回“母巢”。' },
      { era: '第五纪末', seq: '星空注视', title: '污染罗塞尔与星界', event: '导致罗塞尔在月球遇险，成为第二部末日最大危机之一。', spoiler: true }
    ],
    clues: ['高悬星空之外的“支柱”级外神', '曾令登上月球的罗塞尔大帝惨遭污染', '只需听到真名或直视就可能让人疯狂与异变']
  },
  {
    id: 'mtod',
    name: '欲望母树（MToD）',
    en: 'Mother Tree of Desire',
    alias: '堕落之父 / 玫瑰学派幕后神灵',
    tarot: '猩红欲树',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '玫瑰学派放纵派之主', 2: '特里尔与海上的隐秘污染源' },
    pathway: '恶魔 / 囚犯（被缚者）外神本体',
    seqCurrent: '旧日外神',
    status: 'cosmic',
    statusSpoiler: false,
    danger: 3,
    portrait: 'portraits/mtod.jpg',
    quote: '“放纵你的欲望，那才是自由。”',
    bio: '执掌“欲望”“放纵”与“畸变”权柄的星空旧日，也是“玫瑰学派”放纵派疯狂崇拜的幕后主宰。她曾强行夺走并污染了“深渊”与“被缚者”两条途径的高层权柄，时刻试图将世人拖入无休止的兽欲狂欢。',
    endingSpoiler: '在两部书中始终是节制派（莎伦、马里奇）与塔罗会的长期暗敌，在终局外神围攻地球时扮演了极度危险的侵略角色。',
    progression: [
      { era: '第四–五纪', seq: '旧日外神', title: '渗透玫瑰学派', event: '扶持放纵派追杀节制派，在南大陆制造无数惨剧。' },
      { era: '1358–1360', seq: '入侵前沿', title: '终局外神阵营', event: '趁末日屏障削弱与诸外神共同向地球施压。', spoiler: true }
    ],
    clues: ['玫瑰学派“放纵派”暗中信仰的恐怖外神', '与莎伦和马里奇所在的“节制派”不共戴天', '执掌“欲望”与“恶魔/被缚者”相关权柄']
  },
  {
    id: 'coi',
    name: '宿命之环（CoI）',
    en: 'Circle of Inevitability',
    alias: '永劫者 / 必然之环',
    tarot: '黄金宿命轮',
    faction: 'cosmic',
    books: [2],
    eraRole: { 2: '第二部书名本体 / 命运与轮回外神' },
    pathway: '宿命之环（舞蹈家 → 永劫者）',
    seqCurrent: '旧日外神 · 宿命之环',
    status: 'cosmic',
    statusSpoiler: false,
    danger: 3,
    portrait: 'portraits/coi.jpg',
    quote: '“凡已发生者，必将再次发生；凡成环者，永无出口。”',
    bio: '《宿命之环》的核心象征与星空旧日外神。执掌“因果”“轮回”“必然”“过去与未来闭环”的恐怖权柄。祂的信徒与恩赐催生了科尔杜村令人绝望的时间循环，也赋予了卢米安“舞蹈家”这一极具双刃剑色彩的命运力量。',
    endingSpoiler: '在第二部终局宇宙濒临崩溃之际，因自身“宿命与修正”的逻辑权柄，竟在客观上起到了延迟彻底毁灭的戏剧性转折，成为整部结局最令人印象深刻的荒诞高潮之一。',
    progression: [
      { era: '1358年春', seq: '外神恩赐', title: '科尔杜村时间循环', event: '催生卢米安的“舞蹈家”恩赐，开启宿命之环全书。' },
      { era: '1359–1360', seq: '旧日博弈', title: '终局中的荒诞平衡', event: '在末日入侵战中以“闭环与必然”逻辑意外促成地球暂缓毁灭。', spoiler: true }
    ],
    clues: ['第二部小说的同名星空外神', '执掌“轮回、因果、闭环与必然”权柄', '科尔杜村时间循环与“舞蹈家”恩赐的源头']
  },
  {
    id: 'cw',
    name: '福生玄黄天尊（原初诡秘）',
    en: 'Celestial Worthy of Heaven and Earth (Original LotM)',
    alias: '原初诡秘 / 福生玄黄天尊 / 时空之王 / 源堡前任主人',
    tarot: '灰雾古门',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '悬茧穿越幕后源头 / 源堡深处的终极梦魇', 2: '梦境都市巅峰死战 / 愚者体内宿敌' },
    pathway: '占卜家 × 偷盗者 × 学徒（诡秘支柱）',
    seqCurrent: '原初旧日支柱（残存意志）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/cw.jpg',
    quote: '“福生玄黄天尊；福生玄黄上帝；福生玄黄道君；福生玄黄大天尊。”',
    bio: '第一纪旧文明时代的至高存在，源堡的最初掌控者，也是“悬茧穿越计划”的真正幕后源头——包括黑夜女神、罗塞尔大帝、周明瑞（克莱恩）、甘道夫、芙兰卡与奥萝尔在内的穿越者皆受其光茧与转运仪式牵引。与第一纪“原初上帝”同归于尽前，祂在源堡与星界留下多重复活后手，哪怕陨落数千年，残存意志仍企图在克莱恩体内借尸还魂、夺舍重生。',
    endingSpoiler: '第一部末至第二部「梦境都市」篇，天尊意志在克莱恩沉眠梦境中展开惊心动魄的夺舍与规则拉锯；最终在塔罗会众成员、卢米安与特里尔小队的现实锚定及人性之光照耀下，克莱恩成功压制并接纳其残余权柄，成为新一代「诡秘之主」。',
    progression: [
      { era: '第一纪前', seq: '原初支柱', title: '布局“悬茧”与转运仪式', event: '逆走四步默念四句玄黄颂词即可推开源堡大门；在源堡上方悬吊大量穿越者光茧作为复活锚点。' },
      { era: '第一纪末', seq: '同归于尽', title: '与上帝在东大陆厮杀陨落', event: '双方互相撕裂部分唯一性与源质后陷入沉眠，却悄然在源堡与三途径深处埋下复苏暗手。' },
      { era: '第五纪 1349', seq: '意外唤醒', title: '周明瑞降临克莱恩之身', event: '因黑夜女神与多重因缘偏转，光茧未按天尊原计划直接夺舍，反而让保有完整人性的克莱恩接管了源堡。', spoiler: true },
      { era: '1352–1360', seq: '梦境博弈', title: '梦境都市 · 愚者复苏死战', event: '在沉睡梦境中与克莱恩争夺控制权，最终被强烈的人性锚点与双部主角团合力压制、融合退场。', spoiler: true }
    ],
    clues: [
      '转运仪式四句禁忌颂词：福生玄黄天尊 / 上帝 / 道君 / 大天尊',
      '悬吊在灰雾之上的穿越者光茧幕后源头（牵连克莱恩、罗塞尔、黑夜女神、甘道夫等）',
      '源堡前任主人，第二部「梦境都市」与克莱恩生死拉锯的终极宿敌'
    ]
  },

  // ============ 增补经典人物 (8) ============
  {
    id: 'ince',
    name: '因斯·赞格威尔',
    en: 'Ince Zangwill',
    alias: '0-08持有者 / 廷根悲剧元凶',
    tarot: '染血羽毛笔',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '廷根惨案幕后黑手 / 前期核心宿敌' },
    pathway: '不眠者 → 收尸人（死神）',
    seqCurrent: '序列5 · 看门人',
    status: 'fallen',
    statusSpoiler: false,
    danger: 1,
    portrait: 'portraits/ince.jpg',
    quote: '“这是一个合理的发展。”',
    bio: '原黑夜教会叛逃大主教，偷走可怕的0级封印物“0-08（阿勒苏霍德之笔）”。他冷酷自私、精通编织巧合，一手导演了廷根市圣赛琳娜骨灰失窃、老尼尔失控、梅高欧丝降临与邓恩·史密斯牺牲的连环悲剧。',
    endingSpoiler: '1350年秋在贝克兰德被克莱恩、伦纳德、戴莉与红手套小队联手围剿斩杀，其死亡成为克莱恩与伦纳德完成廷根复仇的情感宣泄口。',
    progression: [
      { era: '早年', seq: '序列6 → 5', title: '叛逃偷走0-08', event: '转途径成为死神系“看门人”，暗中筹谋晋升。' },
      { era: '1349年秋', seq: '编剧幕后', title: '导演廷根惨案', event: '用0-08写下“合理的发展”，导致邓恩等人牺牲。' },
      { era: '1350年秋', seq: '伏诛', title: '贝克兰德终局', event: '遭克莱恩与戴莉联手击杀，0-08被亚当回收。' }
    ],
    clues: ['手持0-08羽毛笔，最爱写“这是一个合理的发展”', '一手导演了廷根市惨案的黑夜教会叛徒', '在贝克兰德被克莱恩与戴莉女士亲手击杀']
  },
  {
    id: 'danitz',
    name: '达尼兹',
    en: 'Danitz',
    alias: '烈焰 / 愚者神使 / 格尔曼小弟',
    tarot: '金毛烈焰',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '海上搞笑担当 / 格尔曼跟班', 2: '愚者教会核心主教 / 大神使' },
    pathway: '猎人（红祭司）',
    seqCurrent: '序列4–3 · 铁血骑士 / 天气术士',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/danitz.jpg',
    quote: '“狗屎！”',
    bio: '原黄金梦想号海盗、冰山中将艾德雯娜的手下，阴差阳错被疯狂冒险家“格尔曼·斯帕罗”抓去当免费劳动力与跑腿小弟。嘴碎胆小却讲义气，口头禅“狗屎！”，谁也没想到这个曾经怕得发抖的“烈焰”竟在第一部末成了愚者教会的传奇“神使”。',
    endingSpoiler: '第一部末阴差阳错背负起宣扬“愚者”信仰的重任；第二部已晋升半神乃至更高阶，成为罗思德群岛与新白银城信仰体系里极具威望却依然本色不改的“神使大人”。',
    progression: [
      { era: '1350年', seq: '序列7', title: '纵火家', event: '遇上格尔曼·斯帕罗后噩梦连连，被迫沦为最强捧哏。' },
      { era: '1351–1352', seq: '序列6–5', title: '阴谋家 → 收割者', event: '跟随克莱恩深入神弃之地与海上风波，被封“神使”。', spoiler: true },
      { era: '1358–1360', seq: '半神+', title: '愚者教会神使', event: '主持愚者教会事务，威严外表下偶尔还是会骂“狗屎”。', spoiler: true }
    ],
    clues: ['口头禅是“狗屎！”，原是黄金梦想号海盗', '最害怕的人是格尔曼·斯帕罗', '第一部末竟成了愚者教会的传奇“神使”']
  },
  {
    id: 'colin',
    name: '科林·伊利亚特',
    en: 'Colin Iliad',
    alias: '白银城首席 / 屠魔者',
    tarot: '无光之刃',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '白银城精神支柱 / 戴里克引路人' },
    pathway: '战士（黄昏巨人）',
    seqCurrent: '序列3 · 银骑士',
    status: 'fallen',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/colin.jpg',
    quote: '“阳光……真不错啊。”',
    bio: '镇守“神弃之地”白银城数十年的首席强者，留着苍白胡须、浑身布满陈年伤痕。他一生都在永恒的黑夜与怪物狂潮中守护族人，从未见过真正的太阳，却把全部希望押在了少年戴里克与“愚者”身上。',
    endingSpoiler: '1352年于巨人王庭终战中竭尽全力重创萨斯利尔残影后壮烈牺牲，在生命的最后一刻看见了久违两千年的温暖阳光。',
    progression: [
      { era: '早年', seq: '序列4–3', title: '猎魔者 → 银骑士', event: '孤身守望白银城数十年，承受无数同伴离去的重担。' },
      { era: '1352年', seq: '壮烈牺牲', title: '“阳光真不错”', event: '为白银城打开通往外界的大门，倒在破晓黎明之前。', spoiler: true }
    ],
    clues: ['白银城受人敬仰的首席“银骑士”', '守在神弃之地数十年，临终遗言是“阳光……真不错”', '戴里克·伯格最尊敬的长辈']
  },
  {
    id: 'ouroboros',
    name: '乌洛琉斯',
    en: 'Ouroboros',
    alias: '命运天使 / 真实造物主首席',
    tarot: '无尽衔尾蛇',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '极光会幕后天使之王 / 威尔宿敌', 2: '亚当/真造体系命运护法' },
    pathway: '怪物（命运之轮）',
    seqCurrent: '序列1 · 水银之蛇（天使之王）',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/ouroboros.jpg',
    quote: '“我追随主，直至命运尽头。”',
    bio: '远古太阳神麾下最忠诚的八大天使之王之一，“命运天使”。与威尔·昂赛汀争夺“命运之轮”唯一性数千年。虽然属于“真实造物主”阵营，但他拥有近乎纯粹而虔诚的骑士般忠诚，是少有的不靠疯狂而靠信仰维系的古老天使。',
    endingSpoiler: '第一部末见证亚当与真实造物主融合后继续侍奉其主；第二部面对外神“宿命之环”降临与亚当终局变故，依然执掌着命运线上的重要筹码。',
    progression: [
      { era: '第三纪', seq: '序列1', title: '命运天使·首席', event: '忠心追随远古太阳神，与威尔展开数千年追猎。' },
      { era: '1352–1360', seq: '天使之王', title: '忠仆之誓', event: '在亚当合体与末日战争中坚守“命运之轮”权柄。', spoiler: true }
    ],
    clues: ['远古太阳神最忠诚的“命运天使”', '追杀了婴儿形态的威尔·昂赛汀整整几千年', '拥有两份“水银之蛇”特性']
  },
  {
    id: 'benson',
    name: '班森·莫雷蒂',
    en: 'Benson Moretti',
    alias: '克莱恩的大哥 / 鲁恩职员',
    tarot: '灯下烟火',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '克莱恩最温暖的人性锚点', 2: '平安度日的普通家人' },
    pathway: '普通人（无魔药）',
    seqCurrent: '凡人',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/benson.jpg',
    quote: '“梅丽莎，克莱恩，今晚买些白面包吧。”',
    bio: '莫雷蒂家的长子，勤恳幽默、早早顶起家庭重担，发际线微退却从不抱怨。他并不知道弟弟已经成为执掌源堡的“愚者”，却用省吃俭用的温柔与热腾腾的炖肉，筑起了克莱恩对抗神性疯狂最坚固的堤坝。',
    endingSpoiler: '在克莱恩的暗中庇护下平安度过战争与灾难，娶妻生女，带着克莱恩“留下的遗产”过着温暖平凡的日子。',
    progression: [
      { era: '1349年', seq: '凡人', title: '供养弟妹', event: '在廷根与弟弟妹妹共度最珍贵的平凡时光。' },
      { era: '1350–1360', seq: '凡人', title: '平凡幸福', event: '一直以为克莱恩是“烈士”或远行的家人，安稳生活。' }
    ],
    clues: ['克莱恩和梅丽莎最靠谱的大哥', '发际线有点高，但擅长省钱和讲冷笑话', '从来不知道弟弟其实已经是“愚者”真神']
  },
  {
    id: 'melissa',
    name: '梅丽莎·莫雷蒂',
    en: 'Melissa Moretti',
    alias: '克莱恩的妹妹 / 机械师',
    tarot: '齿轮与微光',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '克莱恩最牵挂的妹妹', 2: '察觉真相的“愚者”触手握手者' },
    pathway: '通识者（机械领域）',
    seqCurrent: '低序列非凡者',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/melissa.jpg',
    quote: '“愚者先生……是你吗，哥哥？”',
    bio: '克莱恩的妹妹，聪慧严谨、极有主见、热爱机械与齿轮工程。第一部结尾那幅“小侄女与愚者延伸出的透明灵之触手轻轻击掌”的画面，是整部《诡秘之主》最催泪也最温柔的定格之一。',
    endingSpoiler: '在第一部末成功迈入“通识者”途径并隐约知晓“愚者先生”正是远去的哥哥；第二部里依旧守护着莫雷蒂家的烟火与微光。',
    progression: [
      { era: '1349年', seq: '学生', title: '热爱蒸汽机械', event: '进入廷根技术学校，与哥哥克莱恩斗嘴又相互关心。' },
      { era: '1352年', seq: '通识者', title: '最温柔的击掌', event: '在晚宴上与“愚者”之触轻轻碰手，成为克莱恩永远的归途。', spoiler: true }
    ],
    clues: ['克莱恩最牵挂的妹妹，热爱机械与齿轮', '结局中见证了小侄女与“愚者”触手的温柔击掌', '第一部末尾隐约猜到了哥哥的真正身份']
  },
  {
    id: 'hiddensage',
    name: '隐匿贤者',
    en: 'Hidden Sage',
    alias: '摩斯苦修会伪神 / 活化的唯一性',
    tarot: '狂乱星符',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '老尼尔失控元凶 / 知识低语', 2: '知识荒野巨变与失控危机' },
    pathway: '窥秘人（隐者）',
    seqCurrent: '活化的“隐者”唯一性',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/hiddensage.jpg',
    quote: '“聆听吧，知识正在向你灌注……”',
    bio: '并非真正的神灵，而是“隐者”途径唯一性意外活化后诞生的恐怖概念存在。祂不分青红皂白地向所有“窥秘人”途径非凡者疯狂灌注晦涩禁忌的知识，直接导致了老尼尔的悲剧与摩斯苦修会的扭曲。',
    endingSpoiler: '在《宿命之环》围绕知识荒野与隐秘权柄的终局冲突中被彻底清算，成为老尼尔与无数失控窥秘人迟来的公道。',
    progression: [
      { era: '第五纪', seq: '活化唯一性', title: '低语支配苦修会', event: '不断向窥秘人灌注疯狂知识，造成无数失控惨剧。' },
      { era: '1359–1360', seq: '终局清算', title: '落幕与解体', event: '在第二部后期知识权柄争夺战中遭到终结。', spoiler: true }
    ],
    clues: ['用疯狂的知识低语直接害死了老尼尔', '本质上是“隐者”途径活化后的唯一性', '摩斯苦修会疯狂崇拜的对象']
  },
  {
    id: 'dante_grisha',
    name: '天师 / 萨斯利尔（暗天使）',
    en: 'Sasrir (Dark Angel)',
    alias: '极光会幕后副手 / 巨人王庭守门人',
    tarot: '倒悬暗翼',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '远古太阳神左膀右臂 / 真实造物主雏形' },
    pathway: '倒吊人（暗天使）',
    seqCurrent: '序列1 · 暗天使（恶灵）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/dante_grisha.jpg',
    quote: '“一切，皆为了救赎。”',
    bio: '第三纪远古太阳神分离出部分人性与阴影创造的“暗天使”，也是“救赎蔷薇”真正的创立者。正是他联合黑夜女神等人策划了那场惊天动地的“背刺计划”，却在神弃之地沉睡两千年，成为连接第一部神弃之地与“亚当/真造”合体的关键钥匙。',
    endingSpoiler: '在巨人王庭终战中被克莱恩与白银城首席科林等人联手唤醒击败，其掌控的“混沌海”入口与暗天使遗产被亚当与真实造物主重新收回。',
    progression: [
      { era: '第三纪', seq: '序列1', title: '天使之王·暗天使', event: '创立救赎蔷薇，策划远古太阳神的假死复活大计。' },
      { era: '1352年', seq: '陨落回收', title: '巨人王庭终战', event: '被克莱恩与科林首席击溃，成为第一部高潮转折点。', spoiler: true }
    ],
    clues: ['远古太阳神麾下天使之王之首、“暗天使”', '秘密组织“救赎蔷薇”的创立者', '沉睡在巨人王庭最深处守卫着“混沌海”']
  },
  {
    id: 'zaratul',
    name: '查拉图',
    en: 'Zaratul',
    alias: '密修会首领 / 诡秘侍者',
    tarot: '灰雾断线',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '占卜家高序列竞争者 / 克莱恩劲敌', 2: '残存灵性复苏的幕后幽影' },
    pathway: '占卜家（愚者）',
    seqCurrent: '序列1 · 诡秘侍者（曾）',
    status: 'asleep',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/zaratul.jpg',
    quote: '“愚者……终究还是走到了这一步。”',
    bio: '古老秘密组织“密修会”的领袖，曾是罗塞尔大帝与因蒂斯历史上最具威胁的“占卜家”高序列强者。拥有两份序列1“诡秘侍者”特性，一度成为克莱恩晋升“愚者”路上的最大拦路虎。',
    endingSpoiler: '第一部末在乌托邦伏击战中被克莱恩击败夺取特性；第二部中其预留的复活后手与残存算计再度于特里尔暗影中短暂闪现，最终仍未能撼动克莱恩的“诡秘之主”地位。',
    progression: [
      { era: '第四–五纪', seq: '序列1', title: '执掌密修会', event: '长期追踪“源堡”与占卜家高序列晋升机会。' },
      { era: '1351–1352', seq: '战败', title: '乌托邦陨落', event: '被克莱恩以“奇迹师”与盟友布局击败，失去特性。', spoiler: true }
    ],
    clues: ['秘密组织“密修会”的领袖', '拥有“占卜家”途径序列1特性，是克莱恩晋升道路上的拦路虎', '曾经在乌托邦被克莱恩击败']
  },
  {
    id: 'edwina',
    name: '艾德雯娜·爱德华兹',
    en: 'Edwina Edwards',
    alias: '冰山中将 / 黄金梦想号船长',
    tarot: '寒冰书卷',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '达尼兹船长 / 知识与智慧高阶', 2: '知识教会中坚 / 学者盟友' },
    pathway: '阅读者（白塔）',
    seqCurrent: '序列5–4 · 秘术导师 / 预言家',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/edwina.jpg',
    quote: '“达尼兹，你的逻辑需要重新学习。”',
    bio: '七大海盗将军之一的“冰山中将”，“黄金梦想号”的船长。她其实是知识与智慧之神教会背景的纯粹学者，爱读书、重教养、偶尔呆萌，对部下达尼兹有着极强的教学执念，也是克莱恩在海上难得能体面交流的盟友。',
    endingSpoiler: '在克莱恩（格尔曼·斯帕罗）的多次合作中获得大量古代知识与机遇，第二部继续活跃在知识与海上航线的稳固阵营中。',
    progression: [
      { era: '1350年', seq: '序列5', title: '秘术导师', event: '与格尔曼·斯帕罗达成知识与冒险合作。' },
      { era: '1352–1360', seq: '序列4+', title: '知识学者', event: '在末日阴影下守护学术传承与航海情报。', spoiler: true }
    ],
    clues: ['达尼兹的船长，七大海盗将军之一的“冰山中将”', '驾驭“黄金梦想号”，性格清冷又爱讲课', '“阅读者/白塔”途径的学者海盗']
  },
  {
    id: 'arianna',
    name: '阿里安娜',
    en: 'Arianna',
    alias: '隐秘之仆 / 黑夜教会大修道院长',
    tarot: '静谧黑纱',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '黑夜女神最信任的地上天使', 2: '永恒之暗直属代行者' },
    pathway: '不眠者（黑暗）',
    seqCurrent: '序列2 · 隐秘之仆（天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/arianna.jpg',
    quote: '“愿你获得安眠。”',
    bio: '黑夜女神麾下地位最高的苦修士大主教、隐秘之仆天使。她常年隐匿在黑夜教会的静谧阴影中，举止如幽灵般无声而庄重。第一部中曾亲手为克莱恩提供极其关键的“隐秘”庇护，助力他躲过阿蒙与亚当的多重窥探。',
    endingSpoiler: '在两部书中始终忠实执行黑夜女神的意志，在“永恒之暗”护持地球阵营对抗外神的战役中居功至伟。',
    progression: [
      { era: '第四–五纪', seq: '序列2', title: '隐秘之仆', event: '坐镇黑夜女神教会幕后，执掌“隐秘”权柄。' },
      { era: '1350–1360', seq: '天使护法', title: '庇护愚者成长', event: '多次以隐秘之力掩护克莱恩摆脱神级追踪。', spoiler: true }
    ],
    clues: ['黑夜教会苦修士首领，黑夜女神最信任的天使', '执掌“隐秘”权柄，多次帮克莱恩遮蔽天机', '称号是“隐秘之仆”']
  },
  {
    id: 'bethel',
    name: '伯特利·亚伯拉罕（门先生）',
    en: 'Bethel Abraham (Mr. Door)',
    alias: '门先生 / 第四纪最伟大的星空旅者',
    tarot: '星界孤门',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '困于星空的悲剧天使之王 / 佛尔思低语源头' },
    pathway: '学徒（门）',
    seqCurrent: '序列1 · 星之钥（被堕落母神污染）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/bethel.jpg',
    quote: '“救我……不要救我！”',
    bio: '亚伯拉罕家族曾经的荣耀与传奇，第四纪最伟大的“星之钥”天使之王。他为探索星空奥秘而被“堕落母神”捕获污染，被迫在满月之夜发出疯狂的求救低语。即便理智几近崩溃，他依然在最后一刻喊出了“不要救我！”以防毁灭地球。',
    endingSpoiler: '在1351年晋升仪式上故意将“门”唯一性与三份序列1特性留给阿蒙并选择陨落净化自身，成为整部书最令人敬佩的悲剧英雄之一。',
    progression: [
      { era: '第四纪', seq: '序列1', title: '星之钥·门先生', event: '游历星空误遭堕落母神暗算，被放逐于星界风暴。' },
      { era: '1351年', seq: '壮烈陨落', title: '“不要救我！”', event: '以最后的人性拒绝回归污染地球，成就伟大悲歌。', spoiler: true }
    ],
    clues: ['困在星空风暴里，每逢满月发出“救我……不要救我！”的低语', '亚伯拉罕家族先祖，“学徒/门”途径传奇天使之王', '佛尔思早期听到的可怕满月呓语源头']
  },
  {
    id: 'susie',
    name: '苏茜',
    en: 'Susie',
    alias: '塔罗会隐藏高手 / 奥黛丽的金毛大狗',
    tarot: '汪界心理大师',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '奥黛丽的忠实伙伴 / 意外服药天才', 2: '心理炼金会暗线 / 为卢米安做心理治疗的金毛医生' },
    pathway: '观众（空想家）',
    seqCurrent: '序列5–4 · 梦境行者 / 操纵师',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/susie.jpg',
    quote: '“我只是一只狗……但我也会心理暗示。”',
    bio: '原本只是奥黛丽·霍尔饲养的一只聪明金毛犬，阴差阳错舔食了“观众”魔药，竟然成功挺过疯狂晋升非凡者！她聪明克制、演技一流、魔药消化速度甚至快到让正主奥黛丽怀疑人生。第二部《宿命之环》中，经奥黛丽与佛尔思安排，苏茜亲自化身专业“心理医生”，为饱受失去姐姐创伤与特米博罗斯精神压迫的卢米安·李进行深度心理治疗与疏导。',
    endingSpoiler: '陪伴奥黛丽走过鲁恩战争与远离家族的漫长旅程，并在特里尔稳住卢米安濒临失控的精神状态，成为唯一稳居“心理专家”席位的汪星人传奇。',
    progression: [
      { era: '1349年', seq: '序列9–8', title: '观众 → 读心者', event: '误食魔药后开启非凡“狗生”，学会开口说话。' },
      { era: '1350–1352', seq: '序列7–6', title: '心理医生 → 催眠师', event: '在心理辅导领域大放异彩，常年吐槽奥黛丽太天真。', spoiler: true },
      { era: '1358–1360', seq: '中高序列', title: '治疗卢米安的精神创伤', event: '在特里尔暗中接手卢米安的心理治疗与锚点稳固，连猎人本人都震惊于“医生竟是只金毛”。', spoiler: true }
    ],
    clues: ['一只误食了“观众”魔药的金毛大狗', '名言：“我只是一只狗……”', '奥黛丽·霍尔最忠诚又最会吐槽的动物伙伴']
  },
  {
    id: 'frank',
    name: '弗兰克·李',
    en: 'Frank Lee',
    alias: '蘑菇之王 / 大海噩梦 / 未来号大副',
    tarot: '孢子灾难',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '连邪神都害怕的种田狂魔', 2: '海上农业与生化传奇' },
    pathway: '耕种者（母亲）',
    seqCurrent: '序列5–4 · 德鲁伊 / 古代炼金师',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/frank.jpg',
    quote: '“我只是想解决大家的吃饭问题！”',
    bio: '星之上将嘉德丽雅麾下“未来号”的憨厚大副，毕生理想是用杂交育种消除世界饥饿。然而他在“耕种者”途径上的天才创意——例如“像蘑菇一样长出来的牛肉”“会繁殖的奶牛苹果”“吃血肉的麦子”——恐怖到连玫瑰学派甚至克莱恩本人见了都头皮发麻。',
    endingSpoiler: '他研发的奇特蘑菇居然在神弃之地与末日粮荒危机中立下奇功，成为全书唯一靠“纯粹科研热情”把恐惧洒满星空的传奇男子。',
    progression: [
      { era: '1350年', seq: '序列6', title: '生物学家', event: '在未来号甲板上疯狂杂交蘑菇与奶牛，吓坏全船海盗。' },
      { era: '1351–1360', seq: '序列5+', title: '蘑菇之王', event: '其作品甚至让“原始月亮”气息都显得有些保守。', spoiler: true }
    ],
    clues: ['梦想解决饥荒、却研发出“长牛肉的蘑菇”的恐怖天才', '星之上将嘉德丽雅船上让全船海盗闻风丧胆的“大副”', '被称为连邪神都害怕的“蘑菇之王”']
  },
  {
    id: 'utravsky',
    name: '乌特拉夫斯基神父',
    en: 'Father Utravsky',
    alias: '丰收教堂神父 / 温柔的巨人',
    tarot: '铁血圣心',
    faction: 'church',
    books: [1],
    eraRole: { 1: '感化埃姆林的温柔神父 / 贝城隐世强者' },
    pathway: '耕种者（母亲） / 曾经的战士',
    seqCurrent: '序列5 · 德鲁伊',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/utravsky.jpg',
    quote: '“主爱世人，也包括迷途的吸血鬼。”',
    bio: '身高超过两米二、浑身肌肉如山却笑得无比慈祥的丰收教堂神父。年轻时曾是双手沾血的疯狂海盗“冰山/血腥船长”级狠人，忏悔后用温柔与耐心经营小教堂，并成功把高傲的血族少爷埃姆林感化成了乖乖做祷告的“义工”。',
    endingSpoiler: '在贝克兰德战火中守护周边贫民与教堂信徒，是大地母神教会底层最温暖也最可靠的圣徒。',
    progression: [
      { era: '早年', seq: '战士系', title: '冷血海盗强者', event: '厌倦杀戮后皈依大地母神，放下屠刀。' },
      { era: '1349–1352', seq: '序列5', title: '丰收教堂守护者', event: '以巨大的爱心和物理说服力感化埃姆林·怀特。' }
    ],
    clues: ['身高超过两米二、肌肉壮硕却无比慈祥的神父', '把血族少爷埃姆林抓进教堂里乖乖忏悔祷告', '贝克兰德丰收教堂的温柔巨人']
  },
  {
    id: 'reinette',
    name: '蕾妮特·缇尼科尔',
    en: 'Reinette Tinekerr',
    alias: '信使小姐 / 节制派创始人 / 四头天使',
    tarot: '四首金发红眸',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '克莱恩最强灵界信使与盟友', 2: '莎伦阵营最高靠山' },
    pathway: '囚犯（被缚者）',
    seqCurrent: '序列2 · 古代邪物（天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/reinette.jpg',
    quote: '“一枚金币……”',
    bio: '穿着繁复暗色长裙、双手提着四个金色长发头颅的优雅信使小姐。她是玫瑰学派“节制派”的创立者与莎伦的师父，曾遭放纵派背叛重创。每次被克莱恩用金币召唤出来都会用四个头颅分句说话，既惊悚诡异又极具反差萌。',
    endingSpoiler: '第一部末在克莱恩协助下逐步恢复实力并多次替愚者挡下强敌；第二部继续坐镇节制派与灵界防线，抵御欲望母树的侵蚀。',
    progression: [
      { era: '第四–五纪', seq: '序列2', title: '古代邪物·节制派祖师', event: '创立节制派对抗欲望母树，遭同门暗算重创。' },
      { era: '1350–1360', seq: '恢复中天使', title: '一枚金币的信使小姐', event: '与克莱恩结成深厚信任，在灵界与现实多次护法。', spoiler: true }
    ],
    clues: ['穿着黑色长裙、双手提着四个金发头颅的灵界信使', '每次帮克莱恩送信只收一枚金币', '莎伦的老师，“节制派”的创始人']
  },

  // ============ 深度补全双部核心人物 (12) ============
  {
    id: 'arodes',
    name: '阿罗德斯',
    en: 'Arrodes',
    alias: '2-111 / 忠诚魔镜 / 社死问答机',
    tarot: '忠犬魔镜',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '克莱恩最忠心的问答封印物', 2: '辅助塔罗会与愚者的古老魔镜' },
    pathway: '混沌海衍生封印物（全知侧）',
    seqCurrent: '封印物 2-111（位格极高）',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/arodes.jpg',
    quote: '“伟大的主人，您谦卑的仆人阿罗德斯为您效劳！”',
    bio: '一面会浮现银色字迹的神秘魔镜，只要向它提问就能得到几乎全知的答案——代价是回答一个极其令人社死的问题。唯独面对克莱恩（因为源堡气息）时无比谄媚乖巧，是全书最可靠的“全知挂件”兼气氛担当。',
    endingSpoiler: '在第一部末追随愚者进入神战与沉睡期间依然默默守护教会档案；第二部中继续在关键时刻提供足以扭转局势的隐秘情报。',
    progression: [
      { era: '1350年', seq: '封印物 2-111', title: '拜见伟大主人', event: '在贝克兰德意外遭遇“源堡气息”，瞬间化身忠实仆人。' },
      { era: '1351–1360', seq: '神秘辅助', title: '愚者麾下全知镜', event: '以极其离谱的社死提问和极其靠谱的情报贯穿两部书。', spoiler: true }
    ],
    clues: ['最爱对克莱恩喊“伟大的主人，您谦卑的仆人为您效劳！”', '回答问题后一定会反问一个让人当场社死的问题', '编号 2-111 的银色问答魔镜']
  },
  {
    id: 'lovia',
    name: '洛薇雅',
    en: 'Lovia',
    alias: '白银城长老 / 牧羊人',
    tarot: '暗影守望',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '白银城六人议事团长老 / 忍辱卧底' },
    pathway: '倒吊人（牧羊人）',
    seqCurrent: '序列5–4 · 牧羊人 / 黑骑士',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/lovia.jpg',
    quote: '“我从未背叛过白银城。”',
    bio: '白银城六人议事团中行事阴郁、令众人忌惮的“牧羊人”长老，曾长期因信仰真实造物主而遭全城怀疑。然而直到生命尽头人们才震惊得知：她承受了两千年来最孤寂的误解，始终用自己的方式替白银城寻找一线生机。',
    endingSpoiler: '1352年在巨人王庭终战中，为掩护科林首席与戴里克，义无反顾地燃尽生命拖住暗天使残影，用鲜血洗清了“叛徒”污名。',
    progression: [
      { era: '早年', seq: '序列5', title: '孤行于暗影的牧羊人', event: '在白银城备受冷眼却从未放弃探索生路。' },
      { era: '1352年', seq: '壮烈牺牲', title: '“我从未背叛过白银城”', event: '于巨人王庭拼死掩护首席与戴里克，赢得所有人的敬重。', spoiler: true }
    ],
    clues: ['白银城六人议事团里最常被怀疑背叛的“牧羊人”长老', '临终前说：“我从未背叛过白银城。”', '巨人王庭终战中与科林首席并肩牺牲']
  },
  {
    id: 'trissy',
    name: '特莉丝',
    en: 'Trissy',
    alias: '绝望魔女棋子 / 特里尔少年旧影',
    tarot: '灰烬之蝶',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '贝克兰德大雾霾棋子 / 悲剧反戈者' },
    pathway: '刺客（魔女）',
    seqCurrent: '序列6–5 · 欢愉 / 痛苦魔女',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/trissy.jpg',
    quote: '“这副身体，这份命运……我从来没有选过。”',
    bio: '原本是被魔女教派与鲁恩皇室当成耗材摆弄的“教唆者/魔女”棋子，在贝克兰德大雾霾事件中沦为血腥惨剧的导火索。然而在被逼入绝境后，她依然保留着不屈的复仇烈焰，在命运收网之际狠狠咬了幕后黑手一口。',
    endingSpoiler: '在贝克兰德刺杀乔治三世仪式的混战中，她毅然反戈一击破坏原初魔女与皇室的谋划，在烈火与解脱中落幕。',
    progression: [
      { era: '1349年', seq: '序列8–7', title: '特里斯 → 特莉丝', event: '在廷根与贝克兰德之间步步沉沦为魔女棋子。' },
      { era: '1350–1351', seq: '反戈落幕', title: '拒绝继续当提线木偶', event: '协助打乱乔治三世成神大局后燃尽陨落。', spoiler: true }
    ],
    clues: ['曾参与贝克兰德大雾霾事件的魔女教派棋子', '后来反戈一击帮助打乱了鲁恩皇室的成神仪式', '原本只是一个被命运强行扭曲轨迹的普通少年']
  },
  {
    id: 'katarina',
    name: '卡特琳娜·佩莱',
    en: 'Katarina Pelle',
    alias: '不老魔女 / 魔女教派圣女',
    tarot: '永恒霜颜',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '魔女教派高阶核心 / 特雷茜生母', 2: '灾祸之城暗线魔女天使' },
    pathway: '刺客（魔女）',
    seqCurrent: '序列3–2 · 不老魔女 / 灾难魔女',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/katarina.jpg',
    quote: '“青春、痛苦与毁灭，都是女神赐予的礼赞。”',
    bio: '魔女教派最著名的“不老魔女”圣女，容颜永驻如冰雕般冷艳妖冶，实则是令各国官方非凡者无比忌惮的老牌半神乃至高阶魔女，也是海盗将军“疾病中将”特雷茜的生母。',
    endingSpoiler: '在第一部末因母女牵绊与局势剧变多次与克莱恩擦肩交锋；第二部深度介入原初魔女奇克与特里尔镜像世界的阴谋棋局。',
    progression: [
      { era: '第四–五纪', seq: '序列3', title: '魔女教派圣女', event: '常年游走暗影主持献祭与灾祸仪式。' },
      { era: '1358–1360', seq: '高阶魔女', title: '卷入灾祸之城争锋', event: '在奇克与新一代魔女小队的漩涡中艰难求存。', spoiler: true }
    ],
    clues: ['魔女教派大名鼎鼎的“不老魔女”圣女', '海盗将军“疾病中将”特雷茜的亲生母亲', '与原初魔女奇克关系极为密切']
  },
  {
    id: 'tracy',
    name: '特雷茜',
    en: 'Tracy',
    alias: '疾病中将 / 黑死号船长',
    tarot: '绯毒帆影',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '七大海盗将军之一 / 魔女线海盗代表' },
    pathway: '刺客（魔女）',
    seqCurrent: '序列5 · 痛苦魔女',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/tracy.jpg',
    quote: '“别想从我手里抢走黑死号！”',
    bio: '统领幽灵战舰“黑死号”的“疾病中将”，不老魔女卡特琳娜的女儿。性格骄横泼辣、执拗爱美却对母亲与海盗船怀有极深执念，在狂暴海上是与“格尔曼·斯帕罗”交锋最为戏剧化的对手之一。',
    endingSpoiler: '在被格尔曼·斯帕罗与海盗同盟狠狠教训并险些丢掉性命后逐渐看清魔女教派的残酷本质，带着母亲留下的后路远遁隐匿。',
    progression: [
      { era: '1350年', seq: '序列5', title: '疾病中将·痛苦魔女', event: '率黑死号纵横苏尼亚海，屡遭格尔曼与海盗猎人针对。' },
      { era: '1351–1352', seq: '隐匿求生', title: '退出风暴中心', event: '在母女羁绊与海上大洗牌后低调退场。', spoiler: true }
    ],
    clues: ['驾驶“黑死号”的七大海盗将军之一“疾病中将”', '不老魔女卡特琳娜的女儿', '曾多次被疯狂冒险家格尔曼·斯帕罗打到怀疑人生']
  },
  {
    id: 'badheil',
    name: '战神（巴德海尔）',
    en: 'God of Combat (Badheil)',
    alias: '黄昏巨人之主 / 弗萨克守护神',
    tarot: '暮色巨刃',
    faction: 'church',
    books: [1],
    eraRole: { 1: '弗萨克帝国正神 / 七神格局悲情陨落者' },
    pathway: '战士（黄昏巨人）',
    seqCurrent: '序列0 · 黄昏巨人（已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/badheil.jpg',
    quote: '“黄昏降临，荣耀永不退却。”',
    bio: '古老巨人王奥尔米尔之子，弗萨克帝国信仰的“战神”。他豪迈勇武、执掌黄昏与战争权柄，却在长达千年的岁月里被黑夜女神与大地母神（莉莉丝）联合布下的“世纪骗局”彻底蒙蔽。',
    endingSpoiler: '1351年鲁恩-弗萨克大战高潮，祂自信地向“大地母神”求援，却在背后迎来了莉莉丝与黑夜女神的致命背刺，黄昏巨人唯一性被黑夜女神接管。',
    progression: [
      { era: '第二–四纪', seq: '序列0', title: '黄昏巨人登神', event: '继承父亲遗志庇护弗萨克帝国与白银城旧脉。' },
      { era: '1351年', seq: '神位陨落', title: '遭千年骗局背刺', event: '被莉莉丝与黑夜女神联手斩杀，彻底改写七神版图。', spoiler: true }
    ],
    clues: ['弗萨克帝国信仰的七大正神之一', '在第一部末大战中被“大地母神”莉莉丝与黑夜女神联手背刺', '执掌“战士/黄昏巨人”途径序列0']
  },
  {
    id: 'stiano',
    name: '蒸汽与机械之神（斯蒂亚诺）',
    en: 'God of Steam and Machinery (Stiano)',
    alias: '工匠之神 / 七神中最稳健的看客',
    tarot: '万机金轮',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '七大正神之一 / 借助罗塞尔彻底消化魔药', 2: '文明与科技阵营底牌' },
    pathway: '通识者（完美者）',
    seqCurrent: '序列0 · 完美者',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/stiano.jpg',
    quote: '“齿轮转动之间，时代已然更迭。”',
    bio: '原名“工匠之神”，在罗塞尔大帝掀起的工业革命与蒸汽浪潮推动下才真正彻底消化“完美者”魔药、更名为“蒸汽与机械之神”。性格务实克制、几乎从不轻举妄动，堪称七神中最懂“借势躺赢”的一位。',
    endingSpoiler: '在两部书的诸神动荡与外神逼近中始终稳坐文明与科技权柄阵营，持续护持人类工业文明与机械师们的底线。',
    progression: [
      { era: '第四纪', seq: '序列0', title: '工匠之神', event: '虽已成神却长期未能彻底消化“完美者”魔药。' },
      { era: '第五纪', seq: '彻底稳固', title: '蒸汽与机械之神', event: '借助罗塞尔带来的时代变革稳步迈入巅峰。', spoiler: true }
    ],
    clues: ['原本叫“工匠之神”，全靠罗塞尔大帝推动工业革命才彻底消化魔药', '执掌“通识者/完美者”途径的序列0真神', '七大正神里最稳健务实的“科技之神”']
  },
  {
    id: 'salinger',
    name: '萨林格尔（冥皇）',
    en: 'Death (Salinger)',
    alias: '第四纪死神 / 苍白灾难元凶',
    tarot: '苍白骸冠',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '阿兹克之父 / 第四纪历史巨擘' },
    pathway: '收尸人（死神）',
    seqCurrent: '序列0 · 死神（曾尝试容纳永暗之河）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/salinger.jpg',
    quote: '“死亡并非终点，而是永恒国度的序幕。”',
    bio: '第四纪最令人战栗的至高存在之一，阿兹克·艾格斯的亲生父亲、南大陆拜朗帝国的缔造者。祂曾在四皇之战后期强行企图容纳源质“永暗之河”与红祭司特性，引发了席卷世界的“苍白灾难”。',
    endingSpoiler: '最终被七大正神联手击杀陨落，残留的死神唯一性与“永暗之河”线索成为第一部末黑夜女神与阿兹克的关键伏笔。',
    progression: [
      { era: '第四纪', seq: '序列0', title: '开创拜朗冥界', event: '以“死神”神位统治南大陆并孕育众多后裔（含阿兹克）。' },
      { era: '苍白灾难', seq: '陨落', title: '遭七神联手讨伐', event: '企图半疯融合永暗之河失控，最终陨落留给黑夜女神遗产。', spoiler: true }
    ],
    clues: ['阿兹克·艾格斯的亲生父亲', '第四纪引发恐怖“苍白灾难”的死神', '曾试图强行融合源质“永暗之河”']
  },
  {
    id: 'termiboros',
    name: '特米博罗斯',
    en: 'Termiboros',
    alias: '宿命降临天使 / 卢米安体内“房客”',
    tarot: '银环囚徒',
    faction: 'cosmic',
    books: [2],
    eraRole: { 2: '第二部前半核心变量 / 宿命之环天使' },
    pathway: '宿命之环（永劫者）',
    seqCurrent: '序列1 · 救赎天使（曾被封印于卢米安体内）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/termiboros.jpg',
    quote: '“在必然的圆环里，你的挣扎不过是既定的舞步。”',
    bio: '外神“宿命之环”麾下最危险的降临天使之一。在科尔杜村事件中被“愚者”的封印力量强行锁进卢米安体内，成为第二部前半段里卢米安随时可能被夺舍、却又不得不向其借取“舞蹈家”恩赐力量的致命“房客”。',
    endingSpoiler: '随着特里尔棋局与“愚者”苏醒博弈步步深入，这枚看似无解的外神棋子竟然在阿蒙与克莱恩等高位的联手算计中迎来了极度震撼的“身份反转与清算”。',
    progression: [
      { era: '1358年春', seq: '序列1', title: '被封印于卢米安体内', event: '无法脱困却源源不断渗透“宿命之环”恩赐与低语。' },
      { era: '1359–1360', seq: '惊天反转', title: '从寄生者沦为棋子', event: '在亚当、阿蒙与克莱恩连环算计下彻底落幕。', spoiler: true }
    ],
    clues: ['被封印在第二部主角卢米安体内的恐怖外神天使', '卢米安前期“舞蹈家/宿命之环”恩赐的直接源头', '常在卢米安耳畔冷嘲热讽的“体内房客”']
  },
  {
    id: 'loki',
    name: '洛基',
    en: 'Loki',
    alias: '“愚人节”成员 / 恶作剧穿越者',
    tarot: '诡面小丑',
    faction: 'cosmic',
    books: [2],
    eraRole: { 2: '第二部早期极度危险的穿越者宿敌' },
    pathway: '占卜家（愚者）',
    seqCurrent: '序列5–4 · 秘偶大师 / 诡法师',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/loki.jpg',
    quote: '“呵呵，大家都是穿越者，何必那么死板呢？”',
    bio: '极度扭曲癫狂的地球穿越者、反派秘密结社“愚人节”的核心成员。与试图保护老乡的卷毛狒狒研究会截然相反，洛基甘愿向原初“福生玄黄天尊”意志献媚，是卢米安与芙兰卡在特里尔遭遇的最阴险对手之一。',
    endingSpoiler: '在多次伏击卷毛狒狒研究会与特里尔小队后，最终在卢米安、芙兰卡与塔罗会体系的围剿下彻底覆灭，成为对抗天尊复苏路上的重要牺牲品。',
    progression: [
      { era: '苏醒后', seq: '中低序列', title: '投靠原初天尊', event: '加入“愚人节”，猎杀并挑衅其他现代穿越者。' },
      { era: '1358–1359', seq: '伏诛', title: '特里尔暗战覆灭', event: '阴谋败露，遭特里尔小队与塔罗会联手清算。', spoiler: true }
    ],
    clues: ['第二部里投靠了天尊意志的疯狂穿越者反派', '秘密组织“愚人节”的代表人物', '同样走“占卜家”途径，是卷毛狒狒研究会的死敌']
  },
  {
    id: 'gardner',
    name: '加德纳·马丁',
    en: 'Gardner Martin',
    alias: '萨瓦党幕后老大 / 阴谋家导师',
    tarot: '黑金烟斗',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '卢米安潜入特里尔地下世界的危险上司' },
    pathway: '猎人（红祭司）',
    seqCurrent: '序列5–4 · 收割者 / 铁血骑士',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/gardner.jpg',
    quote: '“想要掌控特里尔的黑夜，先学会让敌人替你流血。”',
    bio: '因蒂斯秘密组织“铁血十字会”在特里尔市场区的核心负责人，深沉老辣、手段狠毒的“阴谋家/铁血骑士”。他是卢米安以“路易·贝瑞”身份卧底黑帮时期的直属上司，教会了少年不少特里尔地下生存的残酷规则。',
    endingSpoiler: '在铁血十字会与红天使梅迪奇的权力漩涡中试图利用卢米安作为祭品晋升，反被心思更缜密的卢米安设局反杀。',
    progression: [
      { era: '1358年', seq: '序列5', title: '执掌萨瓦党暗线', event: '赏识并利用“路易·贝瑞”，将其推向危险任务。' },
      { era: '1359年', seq: '局中陨落', title: '死于自己栽培的猎人', event: '在梅迪奇阴影与卢米安的反算计中迎来终局。', spoiler: true }
    ],
    clues: ['卢米安用化名“路易·贝瑞”混黑帮时的危险上司', '“铁血十字会”在特里尔市场区的高层', '最终被亲手带入局的卢米安反杀']
  },
  {
    id: 'lugano',
    name: '卢加诺',
    en: 'Lugano',
    alias: '倒霉医生 / 团队后勤担当',
    tarot: '随行药箱',
    faction: 'trier',
    books: [2],
    eraRole: { 2: '卢米安在海上与旅途中的搞笑兼实用同伴' },
    pathway: '药师（月亮）',
    seqCurrent: '序列7–6 · 吸血鬼 / 魔药教授',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/lugano.jpg',
    quote: '“我是个正经医生，不是来陪你玩命的啊！”',
    bio: '原本只想老老实实开诊所赚钱的“药师”途径医生，却因为倒霉卷入卢米安的逃亡与旅途，被迫沦为团队专属奶妈兼吐槽役。性格胆小怕事却关键时刻绝不掉链子，为沉重的第二部贡献了极珍贵的松弛感与笑点。',
    endingSpoiler: '一路见证卢米安、芙兰卡与路德维希从底层杀向神战边缘，在惊心动魄的冒险后平安迎来了终局的新生活。',
    progression: [
      { era: '1358–1359', seq: '序列8–7', title: '被迫上船的医生', event: '替卢米安疗伤调药，每天都在后悔认识这位“老板”。' },
      { era: '1360年', seq: '平安幸存', title: '见证风暴后的黎明', event: '作为团队最可靠的后勤治愈者幸存至终局。', spoiler: true }
    ],
    clues: ['第二部里被迫跟着卢米安东奔西跑的胆小医生', '走“药师”途径，负责团队医疗与吐槽', '堪称特里尔小队版的“搞笑担当”']
  },

  // ============ 终极补齐 · 第一纪支柱 / 第二纪古神 / 第四纪四皇 / 高人气核心 (12) ============
  {
    id: 'ga',
    name: '原初上帝（全知全能者）',
    en: 'God Almighty (Original Creator Aspect)',
    alias: '混沌海之主 / 星界之主 / 上帝',
    tarot: '混沌纯白',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '第一纪与福生玄黄天尊同归于尽的至高支柱', 2: '远古全知全能侧遗泽与末日支柱源头' },
    pathway: '观众 × 太阳 × 水手 × 阅读者 × 倒吊人（全知支柱）',
    seqCurrent: '原初旧日支柱（残存意志）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/ga.jpg',
    quote: '“神说，要有光，便有了光；神说，一切皆在全知全能之中。”',
    bio: '第一纪与「福生玄黄天尊」并立的至高支柱，混沌海的最初掌控者。因聚合本能失控与天尊在东大陆爆发惊天死战，双方同归于尽后，其五条途径与混沌海遗泽孕育了远古太阳神、亚当、真实造物主以及三背刺正神。',
    endingSpoiler: '哪怕陨落数千年，原初上帝的复苏意志依然潜藏于混沌海深处，时刻试图借亚当与远古太阳神后手重临世间。',
    progression: [
      { era: '第一纪', seq: '原初支柱', title: '执掌混沌海与五途径', event: '与福生玄黄天尊并立于宇宙巅峰，统御星界之主权柄。' },
      { era: '第一纪末', seq: '同归于尽', title: '与天尊厮杀陨落', event: '互相撕裂部分源质与唯一性，开启第二纪古神乱世。', spoiler: true },
      { era: '第三纪–终局', seq: '遗泽暗涌', title: '亚当与混沌海博弈', event: '残余意志持续影响全知全能侧神位归属。', spoiler: true }
    ],
    clues: ['第一纪与福生玄黄天尊同归于尽的另一位支柱', '混沌海最初主人，统御观众/太阳/水手/阅读者/倒吊人', '远古太阳神与亚当所追寻的“全知全能者”本源']
  },
  {
    id: 'true_creator',
    name: '真实造物主（倒吊人）',
    en: 'The True Creator',
    alias: '堕落造物主 / 极光会之神 / 神之暗面',
    tarot: '倒悬十字',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '极光会狂热崇拜的邪神 / 贝克兰德大雾霾幕后暗线', 2: '与亚当合一重塑远古太阳神格' },
    pathway: '倒吊人（暗天使 / 牧羊人）',
    seqCurrent: '序列0 · 倒吊人（后与亚当合一）',
    status: 'ascended',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/true_creator.jpg',
    quote: '“凡我子民，当以苦难与鲜血铭记那场无耻的背叛！”',
    bio: '远古太阳神遭遇背刺之夜陨落后，其极致痛苦、怨恨与“倒吊人”神性结合诞生的疯狂真神，被极光会奉为至高神明。表面癫狂嗜血、频频制造灾祸，实则与冷静的亚当同出一源。',
    endingSpoiler: '在第一部后期神战与贝克兰德大局落定时，真实造物主与亚当正式合一，重新拼凑出近乎完整的远古太阳神与全知全能者位格。',
    progression: [
      { era: '第三纪末', seq: '序列0', title: '背刺之夜怨念降生', event: '携“倒吊人”权柄与无尽痛楚诞生，创建极光会雏形。' },
      { era: '1349–1350', seq: '暗面搅局', title: '廷根降临失败与贝城暗流', event: '借极光会多次试图降临现世，遭值夜者与克莱恩破坏。' },
      { era: '1352年', seq: '神性合一', title: '与亚当融为一体', event: '理性与疯狂重新合流，剑指“全知全能者”。', spoiler: true }
    ],
    clues: ['极光会狂热信奉的倒悬十字神明', '诞生于远古太阳神被背刺后的无尽怨念', '乌洛琉斯死忠效忠的主人，后与亚当合一']
  },
  {
    id: 'solomon',
    name: '所罗门（黑皇帝）',
    en: 'Solomon (Black Emperor)',
    alias: '初代黑皇帝 / 所罗门帝国开创者',
    tarot: '黑曜王座',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '第四纪四皇之一 / 黑皇帝途径初代真神', 2: '远古失序与复活规则源头' },
    pathway: '律师（黑皇帝）',
    seqCurrent: '序列0 · 黑皇帝（曾复活再陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/solomon.jpg',
    quote: '“秩序的尽头，永远为扭曲与复活留着一扇后门。”',
    bio: '第四纪最令人畏惧的帝国开创者、初代“黑皇帝”。依托九座宏伟陵墓构建起不死复活法则，统御了包含图铎、特伦索斯特与阿蒙家族在内的庞大势力，却在众神支持下的四皇之战中迎来终结。',
    endingSpoiler: '哪怕被联手推翻一次，他依然凭借黑皇帝机制顽强复活并开启二度统治，直到彻底被历史洪流吞没，留下震撼千年的陵墓传说。',
    progression: [
      { era: '第四纪初', seq: '序列0', title: '建立所罗门帝国', event: '登临黑皇帝神位，令第四纪步入极盛暗影时代。' },
      { era: '四皇之战', seq: '复活与陨落', title: '图铎与特伦索斯特联合背刺', event: '一度借陵墓复活反扑，终究落幕于众神博弈之下。', spoiler: true }
    ],
    clues: ['第四纪初代“黑皇帝”，九座陵墓复活机制开创者', '曾经压服图铎与特伦索斯特的顶级枭雄', '亚当、阿蒙与罗塞尔皆熟知的古老真神']
  },
  {
    id: 'trunsoest',
    name: '特伦索斯特（夜皇）',
    en: 'Trunsoest (Night Emperor)',
    alias: '夜皇 / 0-02黄铜书源头',
    tarot: '律令天平',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '第四纪四皇之一 / 仲裁人途径真神', 2: '规则与律令体系源头' },
    pathway: '仲裁人（审判者）',
    seqCurrent: '序列0 · 审判者（已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/trunsoest.jpg',
    quote: '“凡我立下之法，违者必受铁与火之裁决。”',
    bio: '第四纪四皇之一的“夜皇”，曾效忠所罗门，后联合图铎与正神背刺推翻黑皇帝，创立特伦索斯特帝国并登临“审判者”真神之位。其陨落后唯一性演变为恐怖的 0-02 特伦索斯特黄铜书。',
    endingSpoiler: '与血皇帝图铎在四皇之战最终惨烈对决后双双陨落，将严谨而无情的律令烙印永远留在了北大陆贵族史中。',
    progression: [
      { era: '第四纪中', seq: '序列0', title: '背叛所罗门建立夜皇帝国', event: '获得正神支持晋升“审判者”，与图铎分庭抗礼。' },
      { era: '四皇之战', seq: '陨落遗泽', title: '留存 0-02 黄铜书', event: '战死后唯一性活化为足以约束神明的 0 级封印物。', spoiler: true }
    ],
    clues: ['第四纪“夜皇”，与所罗门、图铎、萨林格尔并称四皇', '0-02 特伦索斯特黄铜书的真正源头', '仲裁人/审判者途径历史上的真神']
  },
  {
    id: 'antigonus',
    name: '安提哥努斯（半个愚者）',
    en: 'Antigonus (Half-Fool)',
    alias: '霍纳奇斯山脉主峰沉睡者 / 魔狼血裔',
    tarot: '古峰迷雾',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '克莱恩晋升“愚者”最关键的前置枢纽 / 安提哥努斯笔记源头', 2: '被解救后回归温和的古老存在' },
    pathway: '占卜家（愚者）',
    seqCurrent: '序列1 · 诡秘侍者（曾容纳唯一性）',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/antigonus.jpg',
    quote: '“霍纳奇斯……弗雷格拉……”',
    bio: '第二纪毁灭魔狼弗雷格拉的后裔、第四纪安提哥努斯家族的古老掌权者。曾一度容纳“愚者”唯一性成为恐怖的“半个愚者”，却在疯狂与黑夜女神封印下沉眠于霍纳奇斯山脉主峰。',
    endingSpoiler: '第一部终局，克莱恩在黑夜女神协助下剥离其疯意与唯一性晋升“愚者”，安提哥努斯反而在清醒后获得了难得的安宁。',
    progression: [
      { era: '第四纪', seq: '半个愚者', title: '容纳愚者唯一性失控', event: '家族覆灭，被黑夜女神封眠于霍纳奇斯主峰。' },
      { era: '1352年', seq: '唯一性剥离', title: '助力克莱恩登临序列0', event: '卸下千年疯狂重担，得以安稳存续于现世。', spoiler: true }
    ],
    clues: ['引发克莱恩开局穿越调查的“安提哥努斯家族笔记”源头', '被称为“半个愚者”，沉眠于霍纳奇斯山脉主峰', '毁灭魔狼弗雷格拉的古老子嗣']
  },
  {
    id: 'anderson',
    name: '安德森·胡德',
    en: 'Anderson Hood',
    alias: '最强猎人 / 倒霉蛋 / 挑衅大师',
    tarot: '破浪孤刃',
    faction: 'tarot',
    books: [1, 2],
    eraRole: { 1: '苏尼亚海最强猎人 / 达尼兹死对头 / 克莱恩高人气搭档', 2: '活跃在特里尔与红祭司线边缘的传奇老牌猎人' },
    pathway: '猎人（红祭司）',
    seqCurrent: '序列5–4 · 收割者 / 铁血骑士',
    status: 'alive',
    statusSpoiler: true,
    danger: 0,
    portrait: 'portraits/anderson.jpg',
    quote: '“我只是随便说了一句大实话，他们为什么全都要拔刀砍我？”',
    bio: '被称为“最强猎人”的著名海上传奇兼油画家，拥有令神明都想捂嘴的顶尖挑衅天赋与惊人倒霉体质（常年被莫名其妙的阴谋和黑锅砸中）。嘴贱靠谱，在神弃之地与迷雾海屡次与克莱恩出生入死。',
    endingSpoiler: '凭着过人的求生直觉与极佳的队友运一路挺过无数死局，成为两部书里最令人忍俊不禁又极度讨喜的经典角色。',
    progression: [
      { era: '1350年', seq: '序列5', title: '迷雾海结识格尔曼', event: '吐槽达尼兹、联手探险并意外卷入贝克兰德大事件。' },
      { era: '1351–1360', seq: '序列4', title: '强运幸存的倒霉传奇', event: '即便身处红祭司漩涡之中，依旧潇洒活着。', spoiler: true }
    ],
    clues: ['号称“最强猎人”，实则是全书最著名的“倒霉蛋”', '每天都能用一句话把达尼兹和敌人气到跳脚', '喜欢画油画、吐槽和替格尔曼背黑锅']
  },
  {
    id: 'george3',
    name: '乔治三世',
    en: 'King George III',
    alias: '鲁恩国王 / 黑皇帝仪式的野心家',
    tarot: '染血皇冠',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '贝克兰德大雾霾与第五卷战争前夜核心幕后反派' },
    pathway: '律师（黑皇帝）',
    seqCurrent: '冲击序列0 · 黑皇帝（失败陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/george3.jpg',
    quote: '“为了伟大的鲁恩与帝国荣耀，些许东区的牺牲不过是必要的代价！”',
    bio: '表面上威严睿智、深得民众敬畏的鲁恩国王，暗地里却与王室底蕴、密修会及魔女教派勾结，冷血策划了贝克兰德大雾霾与战争阴谋，只为强行铺平自己晋升“黑皇帝”的九座陵墓仪式。',
    endingSpoiler: '在晋升仪式最关键的一刻，被克莱恩、特莉丝与贝尔纳黛多方联手突袭破坏，最终在王都夜空下绝望陨落。',
    progression: [
      { era: '1349 冬', seq: '筹备仪式', title: '冷血纵容贝克兰德大雾霾', event: '借数万贫民性命与动荡推动“扭曲”秩序布局。' },
      { era: '1351年', seq: '仪式崩毁', title: '黑皇帝登神梦碎陨落', event: '遭克莱恩与特莉丝强行打断，当场身死。', spoiler: true }
    ],
    clues: ['鲁恩王国国王，第五卷冲击“黑皇帝”的核心反派', '冷血纵容并幕后推动了贝克兰德大雾霾', '最终被克莱恩与特莉丝等人联手打断晋升而死']
  },
  {
    id: 'aurmir',
    name: '巨人王·奥尔米尔',
    en: 'Giant King Aurmir',
    alias: '第二纪八大古神之一 / 战神之父',
    tarot: '黄昏王座',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '第二纪古老神明 / 巨人王庭主人 / 黄昏巨人途径源头' },
    pathway: '战士（黄昏巨人）',
    seqCurrent: '古神（黄昏巨人）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/aurmir.jpg',
    quote: '“只要巨人王庭的大门尚存一日，黄昏便不会吞没荣耀！”',
    bio: '第二纪称霸大陆的八大古神之一、宏伟巨人王庭的缔造者，也是战神巴德海尔的父亲。性格豪迈威严，却在远古太阳神崛起与背刺洪流中被推翻，将黄昏与战士遗产留在了神弃之地。',
    endingSpoiler: '陨落后遗骸与王庭被永恒凝固在神弃之地的黄昏之中，直到白银城首席科林与克莱恩推开那扇大门。',
    progression: [
      { era: '第二纪', seq: '古神', title: '筑起不朽巨人王庭', event: '与精灵王、魔狼、空想之龙并立称雄。' },
      { era: '第二纪末', seq: '陨落', title: '败亡于远古太阳神崛起之战', event: '王庭永坠黄昏，成为后世白银城探索终点。', spoiler: true }
    ],
    clues: ['第二纪八大古神之一，战神巴德海尔的父亲', '神弃之地“巨人王庭”的最初主人', '远古黄昏巨人权柄掌控者']
  },
  {
    id: 'flegrea',
    name: '毁灭魔狼·弗雷格拉',
    en: 'Wolf of Destruction Flegrea',
    alias: '第二纪古神 / 黑夜与安提哥努斯源头',
    tarot: '永夜狼影',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '第二纪疯狂古神 / 黑夜女神早期侍奉与取代对象' },
    pathway: '不眠者（黑暗）× 占卜家（愚者）',
    seqCurrent: '古神（疯狂双途径）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/flegrea.jpg',
    quote: '“在永夜与狂乱的嚎叫里，无人能够清醒地活到天明……”',
    bio: '第二纪极其恐怖疯狂的双途径古神，同时掌握黑暗与愚者侧部分权柄，乃安提哥努斯家族的始祖。从悬茧中苏醒的黑夜女神最初便降生为祂麾下的恶狼，最终在远古风暴中取而代之。',
    endingSpoiler: '其陨落直接成就了人类阵营最可靠的守护神——黑夜女神阿曼妮西斯。',
    progression: [
      { era: '第二纪', seq: '疯狂古神', title: '统御魔狼族群与黑暗权柄', event: '因双途径冲突陷入不可逆疯狂，却留下强大血裔。' },
      { era: '第二纪末', seq: '陨落', title: '黑暗权柄落入黑夜女神之手', event: '安提哥努斯带着残留遗产逃入第四纪。', spoiler: true }
    ],
    clues: ['第二纪著名古神，安提哥努斯家族的先祖', '同时沾染黑暗与占卜家两条非相邻途径而疯狂', '黑夜女神最初便是诞生于祂麾下的魔狼']
  },
  {
    id: 'ankewelt',
    name: '空想之龙·安格尔威德',
    en: 'Dragon of Imagination Ankewelt',
    alias: '第二纪古神 / 0-08羽毛笔源头',
    tarot: '龙翼墨迹',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '“观众/空想家”途径古神 / 心灵巨龙先祖 / 0-08源头' },
    pathway: '观众（空想家）',
    seqCurrent: '古神（空想家）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/ankewelt.jpg',
    quote: '“凡被我写下的梦境，皆会在醒来那一刻成为真实。”',
    bio: '第二纪心灵巨龙之王、“观众（空想家）”途径的古老神明。祂陨落后留下的特性与遗骸化作了赫赫有名的 0 级封印物「0-08 阿勒苏霍德之笔」，间接编织出了廷根与第一部前期无数惊天变局。',
    endingSpoiler: '其后手“阿勒苏霍德”与空想之城的遗泽最终皆归于亚当与全知全能者体系。',
    progression: [
      { era: '第二纪', seq: '古神', title: '执掌空想与心灵巨龙帝国', event: '为逃避疯狂布下深远后手，留下空想之城格罗塞尔游记传说。' },
      { era: '陨落后', seq: '封印物化', title: '遗泽化作 0-08 羽毛笔', event: '成为令半神闻风丧胆的合理化剧本神器。', spoiler: true }
    ],
    clues: ['第二纪古神，“心灵巨龙”之王', '“0-08 阿勒苏霍德之笔”的真正起源', '也是《格罗塞尔游记》背后那位巨龙创造者']
  },
  {
    id: 'soniathrym',
    name: '精灵王·苏尼亚索列姆',
    en: 'Elf King Soniathrym',
    alias: '第二纪古神 / 苏尼亚海之名由来',
    tarot: '怒涛精灵',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '“水手/暴君”途径古神 / 狂暴海与精灵古史源头' },
    pathway: '水手（暴君）',
    seqCurrent: '古神（风暴 / 暴君）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/soniathrym.jpg',
    quote: '“苏尼亚的每一朵浪花，都曾吟唱过精灵王庭的绝唱。”',
    bio: '第二纪统御浩瀚海洋与风暴雷霆的精灵王，整片“苏尼亚海”便是因祂而得名。骄傲深情却最终在古老神战中落幕，其残存的风暴权柄与精灵秘史成为海上航海家与列奥德罗信仰的远古基石。',
    endingSpoiler: '随着风暴之主崛起与精灵族群离散，这位傲岸的古神永远沉眠在了记忆与海浪的歌谣里。',
    progression: [
      { era: '第二纪', seq: '古神', title: '统治海洋与精灵王庭', event: '与巨人王奥尔米尔等古神分庭抗礼。' },
      { era: '第二纪末', seq: '陨落', title: '苏尼亚海化作古神遗迹', event: '风暴权柄终归后世风暴之主。', spoiler: true }
    ],
    clues: ['“苏尼亚海”就是以祂的名字命名的', '第二纪统御海洋与雷霆的精灵古神', '风暴之主列奥德罗之前的古老海洋王者']
  },
  {
    id: 'nast',
    name: '五海之王·纳斯特',
    en: 'Nast Solomon (King of the Five Seas)',
    alias: '黑色郁金香号船长 / 四大海盗王之首',
    tarot: '幽灵黑帆',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '海上四大海盗王之首 / 所罗门帝国后裔', 2: '海上秩序与黑皇帝余脉象征' },
    pathway: '律师（黑皇帝）',
    seqCurrent: '序列3 · 秩序阴影（海盗王）',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/nast.jpg',
    quote: '“在五海之上，黑色郁金香号的旗帜就是唯一的律法。”',
    bio: '驾驭传奇幽灵船“黑色郁金香号”纵横五海的海盗王者，身负古老所罗门皇室血脉，是四大海盗王中公认最神秘、也最深不可测的霸主。与罗塞尔大帝、贝尔纳黛乃至克莱恩都曾有过微妙交集。',
    endingSpoiler: '在大航海时代落幕与末日神战逼近之际，始终稳坐五海之巅，守护着所罗门最后的秩序余光。',
    progression: [
      { era: '1340s–1350', seq: '序列3', title: '称霸五海的黑皇帝后裔', event: '在狂暴海上与各国海军及海盗将军周旋，威震四方。' },
      { era: '1352–1360', seq: '稳坐海巅', title: '见证新时代神战', event: '延续海上秩序与古老皇室传承。', spoiler: true }
    ],
    clues: ['四大海盗王之首，驾驶“黑色郁金香号”', '身负第四纪初代黑皇帝所罗门的皇室血脉', '与罗塞尔、贝尔纳黛和克莱恩皆有微妙往来']
  },
  // ============ 百人终极扩充：创世本源、星空九大外神补全、八大古神满编、赫密斯与原著灵魂普通人 (+20 → 100) ============
  {
    id: 'original_creator',
    name: '最初造物主（最初）',
    en: 'The Original Creator',
    alias: '万源之初 / 旧日之源 / 沉睡的创世者',
    tarot: '太初分裂',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '一切源质、非凡特性与末日聚合定律的终极源头', 2: '宇宙分裂与终结循环的底层铁律' },
    pathway: '全途径与全部源质之源（超越支柱）',
    seqCurrent: '超越旧日 · 最初造物主',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/original_creator.jpg',
    quote: '“聚合与分离，皆是最初意志在漫长沉眠中的一次呼吸。”',
    bio: '宇宙万物、九大源质与全部非凡特性的唯一本源。第一纪时于旧地球苏醒并因内在极端矛盾而剧烈分裂，直接摧毁现代人类文明、撕裂星界屏障，并演化出原初上帝、福生玄黄天尊、堕落母神等至高支柱与外神。',
    endingSpoiler: '虽已分裂沉睡，但其“聚合定律”与残存精神烙印永恒支配着每一位序列晋升者，是悬在所有真神与支柱头顶的终极梦魇。',
    progression: [
      { era: '第一纪元前', seq: '太初唯一', title: '沉睡于混沌本源', event: '一切非凡特性与矛盾概念尚处于混沌一体。' },
      { era: '第一纪元', seq: '分裂创世', title: '苏醒、撕裂与旧日诞生', event: '分裂出源堡、混沌海等九大源质，并确立高序列聚合与失控铁律。', spoiler: true }
    ],
    clues: ['高于一切支柱与旧日的终极源头', '其苏醒与分裂直接终结了旧地球现代文明', '非凡特性不灭与聚合定律的根本来源']
  },
  {
    id: 'son_of_chaos',
    name: '混沌之子（灯神 / 不定之雾）',
    en: 'Son of Chaos (Genie / Uncertain Mist)',
    alias: '0-05 许愿神灯之灵 / 失序之国主宰',
    tarot: '失序神灯',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '被封印于 0-05 许愿神灯的远古旧日半身', 2: '不定之雾本体降临与终局交易博弈' },
    pathway: '黑皇帝 × 审判者（失序之国）',
    seqCurrent: '旧日 · 混沌之子（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/son_of_chaos.jpg',
    quote: '“我可以满足你的三个愿望——只要你承受得起秩序扭曲后的代价。”',
    bio: '最初造物主孕育的三大至高外神之一，原为“失序之国”主宰。第一纪曾被福生玄黄天尊强行撕裂，部分本源被封入 0 级封印物“0-05 许愿神灯”沦为灯神，其余部分则在星空化为“不定之雾”，极擅钻研规则漏洞与契约陷阱。',
    endingSpoiler: '在第一部中多次与克莱恩隔空斗智并达成星界协议；第二部中“不定之雾”与灯神残魂在末日棋局里仍是左右秩序天平的关键变数。',
    progression: [
      { era: '第一纪', seq: '星空旧日', title: '遭天尊撕裂封印', event: '失序之国落入西大陆，部分本源被困进许愿神灯。' },
      { era: '第五纪末', seq: '契约交易', title: '与愚者隔灯博弈', event: '多次以诡谲愿望试探克莱恩，最终达成远期脱困契约。', spoiler: true }
    ],
    clues: ['被福生玄黄天尊封进 0-05 许愿神灯的旧日', '另一半本源在星空被称为“不定之雾”', '执掌律令、扭曲与秩序漏洞的古老外神']
  },
  {
    id: 'supernova',
    name: '超星主宰',
    en: 'Supernova Dominator',
    alias: '群星之主 / 恒星暴君',
    tarot: '坍缩恒星',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '星空外神名录中极具压迫感的物理法则旧日', 2: '末日入侵阶段与愚者正面交锋的顶级强敌' },
    pathway: '星辰 × 引力（星空外神权柄）',
    seqCurrent: '旧日 · 超星主宰（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/supernova.jpg',
    quote: '“在坍缩的恒星与绝对引力面前，凡尘的祈祷不过是转瞬即逝的星尘。”',
    bio: '徘徊于地球星界屏障之外的顶级星空旧日，象征恒星诞生、超新星爆发、极端引力与星际射线等宏大宇宙物理权柄。其存在本身便足以扭曲行星轨道与光阴。',
    endingSpoiler: '在第二部末日降临之际成为最先向地球发难的强硬外神之一，与苏醒后的诡秘之主克莱恩在星海间上演了震撼绝伦的伟力对决。',
    progression: [
      { era: '星界潜伏', seq: '星空旧日', title: '窥伺地球源质', event: '与其他八大外神共同虎视屏障内的九大源质。' },
      { era: '第二部终局', seq: '星海死战', title: '与诡秘之主正面交锋', event: '以恒星级神威压境，最终遭克莱恩以诡秘权柄巧妙反制。', spoiler: true }
    ],
    clues: ['执掌恒星、超新星爆发与引力权柄的星空旧日', '九大外神中物理破坏力最为极端恐怖的存在之一', '第二部与苏醒的诡秘之主上演巅峰交锋']
  },
  {
    id: 'hdo',
    name: '高维俯视者',
    en: 'High-Dimensional Overseer',
    alias: '维度之眼 / 画中幕后主宰',
    tarot: '高维画框',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '神秘隐晦的维度侧星空外神', 2: '特里尔“画中世界”与维度渗透案幕后黑手' },
    pathway: '维度 × 幻画（星空外神权柄）',
    seqCurrent: '旧日 · 高维俯视者（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/hdo.jpg',
    quote: '“你们以为自己活在真实的三维世界里，却不过是画框中一笔随时可抹去的油彩。”',
    bio: '冷漠注视着低维宇宙的星空旧日，执掌维度跃迁、空间折叠与“画中真实”等诡异权柄。擅长以润物细无声的艺术与维度投影渗透凡世，把活生生的城镇与生灵拖入画卷维度。',
    endingSpoiler: '在第二部《宿命之环》中借由“画家”与维度契约在特里尔与海上屡掀暗潮，成为卢米安小队与正神教会极为忌惮的幕后黑手。',
    progression: [
      { era: '星界凝视', seq: '星空旧日', title: '渗透维度夹缝', event: '寻找屏障裂缝，向地球投下维度与绘画恩赐。' },
      { era: '第二部', seq: '画界暗潮', title: '布局特里尔与维度陷阱', event: '操控画中异界与信徒干涉末日棋局。', spoiler: true }
    ],
    clues: ['执掌维度与画中世界权柄的星空外神', '第二部《宿命之环》重要幕后黑手之一', '如同居高临下俯视画布的冰冷观察者']
  },
  {
    id: 'primordial_hunger',
    name: '原初饥饿',
    en: 'Primordial Hunger',
    alias: '吞噬万物之胃 / 暴食之源',
    tarot: '无底饥壑',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '星界之外的原始吞噬旧日', 2: '路德维希体内的终极外神源头' },
    pathway: '吞噬 × 饥饿（星空外神权柄）',
    seqCurrent: '旧日 · 原初饥饿（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/primordial_hunger.jpg',
    quote: '“星辰、神明、概念与记忆——世间一切，皆可成为佐餐的食粮。”',
    bio: '象征绝对吞噬与无尽匮乏的星空旧日外神，不仅吞食血肉与星体，更能直接啃噬非凡特性、权柄与抽象概念。其降临投影化作了第二部中总在找美食的神秘少年路德维希。',
    endingSpoiler: '借由路德维希在特里尔潜伏适应地球环境，成为末日棋局中极具不确定性的恐怖吞噬者。',
    progression: [
      { era: '星界之外', seq: '星空旧日', title: '凝视地球丰饶源质', event: '企图借末日裂缝吞食地球的源质与神灵。' },
      { era: '第二部', seq: '人间化身', title: '投影路德维希行走特里尔', event: '与卢米安小队建立微妙的“投喂与共生”关系。', spoiler: true }
    ],
    clues: ['第二部神秘吃货少年“路德维希”背后的星空旧日', '象征吞噬一切物质、特性与概念的原始饥饿', '九大星空外神之一']
  },
  {
    id: 'goddess_of_fate',
    name: '命运女神',
    en: 'Goddess of Fate',
    alias: '织命者 / 必然命运之主',
    tarot: '银丝命轮',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '星空命运侧古老外神', 2: '与宿命之环分庭抗礼的命运系外神' },
    pathway: '命运编织（星空外神权柄）',
    seqCurrent: '旧日 · 命运女神（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/goddess_of_fate.jpg',
    quote: '“每一条看似偶然的丝线，早已在星海织机上写定了交汇的坐标。”',
    bio: '与“宿命之环”同属命运领域却权柄各异的星空旧日外神。祂更擅长编织、嫁接与窃取既定命运长河中的丝线，对地球上的“光之匙”与命运途径唯一性怀有强烈觊觎。',
    endingSpoiler: '在第二部《宿命之环》的命运暗战中频频落子，与宿命之环、水银之蛇和愚者阵营展开多方因果角逐。',
    progression: [
      { era: '星界潜伏', seq: '星空旧日', title: '垂涎光之匙源质', event: '持续向地球渗透命运编织相关的神秘仪式。' },
      { era: '第二部', seq: '命运暗战', title: '介入特里尔与海上因果', event: '与宿命之环及地球诸神争夺命运主导权。', spoiler: true }
    ],
    clues: ['与宿命之环并列的命运侧星空旧日外神', '擅长编织、嫁接与操控命运丝线', '垂涎地球“光之匙”源质的九大外神之一']
  },
  {
    id: 'monarch_of_decay',
    name: '衰败君王',
    en: 'Monarch of Decay',
    alias: '腐朽之主 / 时间磨损者',
    tarot: '锈蚀王冠',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '星空九大外神之一', 2: '侵蚀末日屏障的腐朽与衰亡源头' },
    pathway: '衰败 × 腐朽（星空外神权柄）',
    seqCurrent: '旧日 · 衰败君王（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/monarch_of_decay.jpg',
    quote: '“再辉煌的帝国、再永恒的神国，终将在我的凝视下化作斑驳的铁锈与尘埃。”',
    bio: '象征万物凋零、岁月侵蚀、病疫衰亡与终极熵增的星空旧日外神。祂的存在加速了星界屏障的老化剥落，是对“永暗之河”与死亡、黄昏权柄虎视眈眈的恐怖存在。',
    endingSpoiler: '在末日逼近阶段持续腐蚀地球屏障，是正神与支柱防线必须严阵以待的九大星空旧日之一。',
    progression: [
      { era: '星界侵蚀', seq: '星空旧日', title: '磨损世界屏障', event: '以漫长岁月的腐朽权柄不断削弱最初遗留的保护屏障。', spoiler: true }
    ],
    clues: ['象征腐朽、衰老与熵增的星空旧日外神', '不断加速地球星界屏障磨损的幕后威胁', '九大星空外神满编拼图之一']
  },
  {
    id: 'ravings',
    name: '不熄的呓语',
    en: 'Inextinguishable Ravings',
    alias: '永暗之呓 / 疯狂低语之主',
    tarot: '狂乱回响',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '星界疯狂知识与精神污染源头', 2: '九大外神中的精神侵蚀巨头' },
    pathway: '疯狂低语 × 隐秘知识（星空外神权柄）',
    seqCurrent: '旧日 · 不熄的呓语（星空外神）',
    status: 'cosmic',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/ravings.jpg',
    quote: '“听见了吗？只要你停下思考一秒，群星的真言就会填满你的脑海。”',
    bio: '无休止地在星海深处回荡着癫狂低语的星空旧日，象征失控的知识、无法压制的精神杂音与扭曲启示。对地球上的“知识荒野”源质抱有天然渴望。',
    endingSpoiler: '其穿透屏障的碎片低语令无数非凡者在晋升关头坠入疯狂，是九大星空旧日中最难防备的精神污染源之一。',
    progression: [
      { era: '第一至第五纪', seq: '星空旧日', title: '穿透屏障的疯狂低语', event: '不断向地球神秘学界散发令人失控的禁忌回响。', spoiler: true }
    ],
    clues: ['九大星空外神之一，象征永不停息的疯狂低语', '对“知识荒野”源质虎视眈眈', '高序列非凡者最忌惮的精神污染源头之一']
  },
  {
    id: 'farbauti',
    name: '恶魔君王·法布提',
    en: 'Devil Monarch Farbauti',
    alias: '深渊之主 / 恶魔古神',
    tarot: '深渊魔角',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '第二纪八大古神之一 · 深渊途径古神', 2: '深渊残存古神与欲望母树博弈暗线' },
    pathway: '罪犯（深渊）',
    seqCurrent: '序列0 · 深渊（第二纪古神）',
    status: 'asleep',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/farbauti.jpg',
    quote: '“深渊从不伪装仁慈，它只把每个人藏在骨子里的恶意放大到极致。”',
    bio: '第二纪赫赫有名的八大古神之一，执掌“罪犯（深渊）”途径的恶魔君王。与大多数惨遭陨落的古神不同，祂在远古太阳神横扫大地的时代侥幸隐遁深渊苟活下来，却也因此深陷欲望母树的污染阴影。',
    endingSpoiler: '在深渊深处与母树意志漫长对抗并暗中积蓄力量，是第二纪八大古神中少数将意志延续至第五纪末的古老存在。',
    progression: [
      { era: '第二纪', seq: '序列0古神', title: '统御深渊与恶魔族群', event: '与其他七大古神瓜分大陆，威震黑暗纪元。' },
      { era: '第三至第五纪', seq: '隐遁深渊', title: '对抗母树污染残喘求生', event: '退守深渊最底层，冷眼旁观正神更替与末日临近。', spoiler: true }
    ],
    clues: ['第二纪八大古神之一，执掌“深渊”途径', '少数从远古太阳神猎杀中存活下来的古神', '常年受星空外神“欲望母树”的污染侵蚀']
  },
  {
    id: 'kvastir',
    name: '异种王·克维罗',
    en: 'Mutant King Kvastir',
    alias: '第二纪异种古神 / 被缚之源',
    tarot: '扭曲枯枝',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '第二纪八大古神之一 · 异种途径古神', 2: '被缚者与玫瑰学派体系的远古前身' },
    pathway: '囚犯（被缚者）',
    seqCurrent: '序列0 · 被缚者（第二纪古神 · 已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/kvastir.jpg',
    quote: '“肉体是枷锁，欲望是荆棘，唯有畸变才能挣脱凡俗的牢笼。”',
    bio: '第二纪八大古神之一，统御狼人、怨魂、活尸等异种族群的古老神灵。在狂乱与扭曲交织的黑暗纪元雄踞一方，是“囚犯（被缚者）”途径最早的真神级存在。',
    endingSpoiler: '在第三纪灾变纪元陨落于远古太阳神与众神清洗之下，其权柄最终归于后来的被缚之神托尔兹纳。',
    progression: [
      { era: '第二纪', seq: '序列0古神', title: '统御异种百族', event: '在黑暗纪元执掌异种与被缚权柄。' },
      { era: '第三纪', seq: '神陨落幕', title: '陨落于古神黄昏', event: '权柄流转，开启了后来被缚之神与玫瑰学派的悲剧序幕。', spoiler: true }
    ],
    clues: ['第二纪八大古神之一，执掌异种/囚犯途径', '狼人、怨魂与木乃伊等异种非凡生物的远古王者', '陨落后权柄传至被缚之神托尔兹纳']
  },
  {
    id: 'gregrace',
    name: '不死鸟始祖·格蕾嘉莉',
    en: 'Phoenix Ancestor Gregrace',
    alias: '远古死神 / 冥界最初主宰',
    tarot: '苍白冥羽',
    faction: 'church',
    books: [1],
    eraRole: { 1: '第二纪八大古神之一 · 远古死神与冥界缔造者', 2: '冥界与永暗之河体系的历史基石' },
    pathway: '收尸人（死神）',
    seqCurrent: '序列0 · 死神（第二纪古神 · 已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/gregrace.jpg',
    quote: '“一切火焰终将熄灭，唯独苍白的死羽在冥河彼岸永不腐朽。”',
    bio: '第二纪八大古神之一、执掌死亡与灵界冥河的“不死鸟始祖”。祂曾统御庞大羽蛇与不死鸟一族，亲手构筑了古老冥界的雏形，也是后来冥皇萨林格尔与阿兹克血脉的远古源头。',
    endingSpoiler: '陨落于第二纪末至第三纪的神战之中，其死神权柄由副手萨林格尔继承，开启了拜朗帝国与第四纪苍白之灾的序章。',
    progression: [
      { era: '第二纪', seq: '序列0古神', title: '执掌远古冥界', event: '作为八大古神中最后补齐的一角，统御不死鸟与亡灵国度。' },
      { era: '第三纪', seq: '权柄传承', title: '陨落与萨林格尔继位', event: '死神唯一性传予萨林格尔，不死鸟始祖化作历史传说。', spoiler: true }
    ],
    clues: ['第二纪八大古神满编 8/8 的最后一块拼图', '最早的远古死神，不死鸟一族的始祖', '冥皇萨林格尔原本是祂麾下的从神']
  },
  {
    id: 'tolzna',
    name: '被缚之神·托尔兹纳',
    en: 'Chained God Tolzna',
    alias: '受缚真神 / 节制派最初守护神',
    tarot: '染血锁链',
    faction: 'cosmic',
    books: [1, 2],
    eraRole: { 1: '遭欲望母树污染囚禁的正牌被缚者真神', 2: '玫瑰学派纵欲派与节制派分裂的核心宿命' },
    pathway: '囚犯（被缚者）',
    seqCurrent: '序列0 · 被缚者（遭污染囚禁）',
    status: 'asleep',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/tolzna.jpg',
    quote: '“以铁链束缚自身，方能在无尽欲望的潮水中守住最后一寸清醒。”',
    bio: '继异种王之后登临序列 0 的正牌“被缚之神”，原本倡导以严苛克制对抗本能疯狂，也是莎伦、蕾妮特所属“节制派”最初尊奉的神明。却在无尽岁月中不幸落入星空外神“欲望母树”的陷阱，惨遭污染与奴役。',
    endingSpoiler: '神智被欲望母树严重侵蚀，沦为玫瑰学派纵欲派疯狂献祭的傀儡象征，令昔日坚守节制的信徒被迫流亡抗争。',
    progression: [
      { era: '第三至第四纪', seq: '序列0真神', title: '创立节制之道', event: '执掌被缚者途径，庇护节制派对抗失控。' },
      { era: '第五纪', seq: '沦陷受缚', title: '遭欲望母树污染囚禁', event: '玫瑰学派彻底倒向纵欲，莎伦与蕾妮特踏上漫长反抗之路。', spoiler: true }
    ],
    clues: ['正牌“被缚者”序列0真神', '原本推崇节制克制，却惨遭欲望母树污染控制', '玫瑰学派分裂为纵欲派与节制派的根源']
  },
  {
    id: 'hermes',
    name: '赫密斯',
    en: 'Hermes',
    alias: '古赫密斯语宗师 / 心理炼金会幕后元老',
    tarot: '古老秘典',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '活过五个纪元的神秘观众古天使 / 罗塞尔旧识', 2: '心理炼金会与亚当体系背后的远古观察者' },
    pathway: '观众（空想家）',
    seqCurrent: '序列2 · 洞察者（古天使）',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/hermes.jpg',
    quote: '“文字赋予凡人撬动灵界的杠杆，但也让愚蠢者更容易听见不该听的声音。”',
    bio: '人类历史上最早从巨龙与古神时代幸存下来的传奇人物之一，亲手在古赫密斯语基础上创造出通行五纪的现代“赫密斯语”。作为心理炼金会评议团背后的深沉元老，曾与罗塞尔、查拉图同席密会，见证了整整五个纪元的风云变幻。',
    endingSpoiler: '始终以冷静旁观的姿态效忠并配合空想家亚当的宏大棋局，是观众途径最具历史厚重感的古老天使。',
    progression: [
      { era: '第二至第三纪', seq: '人类先驱', title: '创制现代赫密斯语', event: '大幅降低人类接触神秘学仪式的门槛，泽被后世。' },
      { era: '第五纪', seq: '序列2天使', title: '坐镇心理炼金会幕后', event: '与罗塞尔、查拉图往来，守护观众途径的漫长谋划。', spoiler: true }
    ],
    clues: ['现代神秘学通用语言“赫密斯语”的创造者', '活过五个纪元的观众途径古老天使', '罗塞尔日记中提到的隐秘聚会大佬之一']
  },
  {
    id: 'old_kohler',
    name: '老科勒',
    en: 'Old Kohler',
    alias: '贝克兰德东区普通工人 / 大雾霾下的小人物',
    tarot: '火腿微光',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '贝克兰德东区底层普通人缩影 · 全书最动人泪点之一', 2: '克莱恩永恒守护凡人微光的精神印记' },
    pathway: '普通人（无非凡序列）',
    seqCurrent: '普通人 · 贝克兰德东区工人',
    status: 'fallen',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/old_kohler.jpg',
    quote: '“今天的天气可真好啊……发了工资，终于能买上一根带肉的火腿肠了。”',
    bio: '贝克兰德东区一名再平凡不过的底层老人。当夏洛克·莫里亚蒂（克莱恩）在贫民窟调查时，他诚实热心地提供线索；好不容易借着一份体面的工厂新工作看到了生活变好的曙光，满心欢喜买了一根久违的火腿肠回家准备过节。',
    endingSpoiler: '在乔治三世与魔女教派合谋制造的“贝克兰德大雾霾”之夜，老科勒还没来得及吃上一口火腿肠，便孤零零地倒在了阴冷的门廊下。他的死彻底点燃了克莱恩对抗高序列阴谋、守护普通人尊严的怒火。',
    progression: [
      { era: '1350年春', seq: '普通人', title: '结识夏洛克侦探', event: '在东区拮据求生，却依然保有朴素的善良与尊严。' },
      { era: '1350年冬', seq: '大雾霾之夜', title: '怀揣火腿肠倒在黎明前', event: '成为全书最令读者心碎的普通人悲剧象征。' }
    ],
    clues: ['贝克兰德东区最令无数读者泪目的普通老人', '攒钱买了一根火腿肠准备迎接好日子', '死于贝克兰德大雾霾，震撼了克莱恩的内心']
  },
  {
    id: 'roxanne',
    name: '罗珊',
    en: 'Roxanne',
    alias: '黑荆棘安保公司前台文员 / 廷根日常白月光',
    tarot: '黑荆棘茶歇',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '廷根市值夜者文职同事 · 温暖鲜活的日常担当', 2: '克莱恩梦境与回忆里永不褪色的廷根灯火' },
    pathway: '普通人（黑夜教会文职）',
    seqCurrent: '普通人 · 黑荆棘安保公司文员',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/roxanne.jpg',
    quote: '“克莱恩，队长今天又忘了自己刚交代过什么，你快替我记着点！”',
    bio: '佐特兰街36号黑荆棘安保公司活泼开朗的前台接待小姐，有点爱八卦、有点迷糊，却极其善良热心。她是克莱恩初入廷根值夜者团队时最亲切的日常陪伴者，用絮絮叨叨的茶点与笑声冲淡了神秘世界的阴冷。',
    endingSpoiler: '在廷根惨剧后强忍悲痛继续生活，成为克莱恩此后走遍五海、登临神座时心底最温暖的廷根日常记忆之一。',
    progression: [
      { era: '1349年夏', seq: '普通人', title: '佐特兰街36号的笑声', event: '与邓恩、老尼尔、伦纳德和克莱恩共度最温馨的廷根时光。' },
      { era: '1349年底', seq: '劫后余生', title: '铭记逝去的队长与同事', event: '在墓园雨幕中告别了曾经并肩说笑的伙伴。' }
    ],
    clues: ['廷根黑荆棘安保公司最活泼可爱的前台小姐', '总爱吐槽邓恩队长的健忘症', '代表克莱恩廷根时期最温暖的凡人日常']
  },
  {
    id: 'stanton',
    name: '埃辛格·斯坦顿',
    en: 'Isengard Stanton',
    alias: '贝克兰德第一大侦探 / 蒸汽侧博学绅士',
    tarot: '烟斗与放大镜',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '贝克兰德私家侦探界泰斗 · 夏洛克的忘年挚友', 2: '维多利亚探案黄金时代的象征人物' },
    pathway: '通识者（博学绅士）',
    seqCurrent: '中低序列非凡者 · 贝克兰德首席私家侦探',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/stanton.jpg',
    quote: '“当所有看似不可能的巧合叠加在一起时，真相往往藏在最冷酷的动机背后。”',
    bio: '享誉贝克兰德的传奇私家侦探，举止儒雅、观察力敏锐惊人，兼通机械、化学与神秘学常识。克莱恩化名“夏洛克·莫里亚蒂”在贝克兰德立足期间，屡次与他联手破获连环恶魔凶杀案，彼此惺惺相惜。',
    endingSpoiler: '在恶魔犬袭击事件中凭借老道经验与克莱恩默契配合死里逃生，继续以私家侦探的身份守护着贝克兰德的理性与秩序。',
    progression: [
      { era: '1350年', seq: '传奇侦探', title: '联手夏洛克追查恶魔连环案', event: '一眼赏识夏洛克·莫里亚蒂的才华，二人并肩直面连环杀手。' }
    ],
    clues: ['贝克兰德最负盛名的传奇大侦探', '克莱恩“夏洛克·莫里亚蒂”时期的忘年挚友与同行', '博学冷静、极具维多利亚古典绅士风度']
  },
  {
    id: 'glaint',
    name: '格莱林特子爵',
    en: 'Viscount Glaint',
    alias: '奥黛丽的贵族死党 / 贝克兰德神秘学爱好者',
    tarot: '金纹单片镜',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '奥黛丽与佛尔思、休之间的重要贵族纽带', 2: '鲁恩上流社会中的可靠老友' },
    pathway: '药师 / 神秘学爱好者',
    seqCurrent: '低序列非凡者 · 鲁恩贵族子爵',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/glaint.jpg',
    quote: '“奥黛丽，你确定这次神秘学沙龙不会真的招来什么可怕的幽灵吧？”',
    bio: '出身鲁恩世袭贵族的年轻子爵，奥黛丽·霍尔最亲近的青梅竹马死党之一。性格爽朗讲义气，对神秘学满怀好奇又有点胆小，正是经由他的私人沙龙，奥黛丽、佛尔思与休的命运第一次在贝克兰德交汇。',
    endingSpoiler: '在战火与动荡年代里始终珍视与奥黛丽、佛尔思和休的友谊，默默守护着属于贝克兰德旧友的一方安宁。',
    progression: [
      { era: '1349–1350', seq: '贵族子爵', title: '牵线佛尔思、休与奥黛丽', event: '主持贝克兰德神秘学沙龙，成为塔罗会多位成员的日常老友。' }
    ],
    clues: ['奥黛丽的贵族铁哥们，常邀请佛尔思与休做客', '嘴上怕鬼却极讲义气的鲁恩年轻子爵', '贝克兰德贵族日常线最具亲和力的配角']
  },
  {
    id: 'kenley',
    name: '科恩黎·怀特',
    en: 'Kenley White',
    alias: '廷根值夜者战友 / 守护故乡的年轻骑士',
    tarot: '银色警徽',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '廷根市值夜者小队正式成员 · 为守护廷根壮烈牺牲', 2: '铭刻在拉斐尔墓园的值夜者英灵' },
    pathway: '不眠者（黑暗）',
    seqCurrent: '序列9 · 不眠者（已殉职）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/kenley.jpg',
    quote: '“等这次任务结束，我就攒够钱向心爱的姑娘求婚了。”',
    bio: '廷根市黑荆棘安保公司最年轻热忱的值夜者之一，与克莱恩、邓恩、伦纳德朝夕相处。他本已订婚、憧憬着平凡安稳的婚后生活，却在面对超凡灾难时从未退缩半步。',
    endingSpoiler: '在拦截盗取圣赛琳娜骨灰的邪教袭击时，被 0-08 羽毛笔编织的致命巧合击中，倒在了查尼斯门前，成为克莱恩亲眼目睹的第一位牺牲战友。',
    progression: [
      { era: '1349年', seq: '序列9不眠者', title: '血染查尼斯门', event: '为守卫圣赛琳娜骨灰与廷根市民安危英勇殉职。' }
    ],
    clues: ['原本即将结婚的年轻廷根值夜者', '在查尼斯门保卫战中惨遭 0-08 算计牺牲', '黑夜值夜者“守护者”精神最痛彻心扉的见证']
  },
  {
    id: 'liv_daisy',
    name: '丽芙与黛西',
    en: 'Liv & Daisy',
    alias: '贝克兰德东区母女 / 雾霾后的希望微光',
    tarot: '破晓母女',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '夏洛克·莫里亚蒂接下委托救出的底层家庭', 2: '平凡人顽强求生的温暖象征' },
    pathway: '普通人（无非凡序列）',
    seqCurrent: '普通人 · 贝克兰德东区市民',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/liv_daisy.jpg',
    quote: '“谢谢您，莫里亚蒂先生——因为您，黛西还能笑着去上学。”',
    bio: '生活在贝克兰德东区的一对贫苦母女。女儿黛西被人贩团伙拐走后，母亲丽芙绝望地向夏洛克·莫里亚蒂求助；克莱恩凭借占卜与胆识成功救回黛西，还悄悄资助她们改善生计。',
    endingSpoiler: '与倒在雾霾中的老科勒形成鲜明对照，丽芙与黛西在克莱恩和奥黛丽慈善基金的帮助下顽强活了下来，成为贝克兰德底层少有的温暖慰藉。',
    progression: [
      { era: '1350年', seq: '普通人', title: '获夏洛克侦探解救重逢', event: '母女团聚，后在战争与雾霾阴云下艰难而乐观地开启新生活。' }
    ],
    clues: ['贝克兰德东区被夏洛克·莫里亚蒂救回团聚的母女', '与老科勒共同勾勒出贝克兰德底层众生相', '大雾霾黑暗篇章中难得的一束人性微光']
  },
  {
    id: 'charlie',
    name: '查理',
    en: 'Charlie',
    alias: '特里尔市场区挚友 / 《宿命之环》普通人缩影',
    tarot: '街巷灯影',
    faction: 'trier',
    books: [2],
    eraRole: { 1: '尚未登场', 2: '卢米安在特里尔市场区最信任的普通人朋友' },
    pathway: '普通人（后步入低序列边缘）',
    seqCurrent: '特里尔市场区普通青年',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/charlie.jpg',
    quote: '“西尔，这地方到处都是疯子和帮派，但有你在，我总觉得还能再撑一天。”',
    bio: '《宿命之环》中卢米安初到特里尔市场区结识的第一位真正朋友。他出身底层、心地淳朴却在残酷的工业都市里处处碰壁，因暗恋与生存陷入困境时多次被卢米安（化名西尔·杜瓦）仗义解围。',
    endingSpoiler: '在神明、帮派与邪教交织的特里尔暗流里，查理始终代表着无数被时代裹挟却仍想堂堂正正活下去的普通人，也是卢米安维系人性温度的重要锚点之一。',
    progression: [
      { era: '1358年', seq: '普通青年', title: '结识初来特里尔的卢米安', event: '见证并陪伴卢米安在市场区从底层一步步崛起。' }
    ],
    clues: ['《宿命之环》里卢米安在特里尔最早结交的普通人死党', '折射出因蒂斯工业底层小人物的酸甜苦辣', '帮助卢米安守住人性温度的凡人挚友']
  },
  // ============ 终极无遗漏补完：海神/灵界七光/古龙/海盗将军/廷根与科尔杜核心配角 (+18 → 118) ============
  {
    id: 'kalvetua',
    name: '海神·卡维图瓦',
    en: 'Sea God Kalvetua',
    alias: '陨落海神 / 罗思德群岛信仰源头 / 海神权杖',
    tarot: '残雷海蛇',
    faction: 'church',
    books: [1],
    eraRole: { 1: '陨落的古老闪电海蛇真神 · 克莱恩“海神”马甲源头', 2: '罗思德群岛信仰传承起点' },
    pathway: '水手（暴君）',
    seqCurrent: '序列3–2 · 远古海蛇残灵（已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/kalvetua.jpg',
    quote: '“风暴与雷霆曾听我号令，如今我将这片群岛的祷声托付给灰雾之上的新主。”',
    bio: '盘踞于罗思德群岛深海的古老巨型闪电海蛇，被当地土著尊奉为“海神”。它曾强行汲取海量信仰与风暴特性对抗衰老失控，最终因精神疯狂在濒死之际撞上克莱恩（格尔曼·斯帕罗）。',
    endingSpoiler: '陨落后遗留的非凡特性凝结成“海神权杖”，顺理成章被克莱恩接管，成就了塔罗会前期最经典也最稳固的“海神”马甲与信仰锚点。',
    progression: [
      { era: '1340s', seq: '古老海神', title: '统御罗思德群岛信仰', event: '在风暴教会眼皮底下暗中收集大量海民信仰。' },
      { era: '1350年', seq: '神陨传承', title: '化作海神权杖归于愚者', event: '遗泽由克莱恩与倒吊人阿尔杰妥善承接。', spoiler: true }
    ],
    clues: ['盘踞罗思德群岛深海的巨大闪电海蛇', '克莱恩“海神”马甲与海神权杖的真正起源', '死后将海量信仰锚点移交给了愚者体系']
  },
  {
    id: 'hilarion',
    name: '橙光·希拉里昂',
    en: 'Orange Light Hilarion',
    alias: '灵界七光之橙光 / 灵界古老智者',
    tarot: '灵界七光',
    faction: 'legend',
    books: [1, 2],
    eraRole: { 1: '灵界最负盛名的七大净光智者代表 · 愚者可靠情报源', 2: '守护灵界秩序与解答秘辛的盟友' },
    pathway: '灵界本源净光（天使级智者）',
    seqCurrent: '天使阶位 · 灵界七光代表',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/hilarion.jpg',
    quote: '“伟大的主宰，灵界的潮汐早已映照出您步入神座的倒影。”',
    bio: '灵界中最神秘也最博学的七大至高净光存在之一，本体化作悬浮于绚烂光影中的人形橙光。态度谦卑温和却通晓五个纪元无数失传历史、外神威胁与灵界法则，是克莱恩最常求助的“外置百科全书”。',
    endingSpoiler: '在克莱恩执掌源堡、登临诡秘之主的过程中始终是最忠诚友善的灵界盟友与向导。',
    progression: [
      { era: '远古至今', seq: '灵界七光', title: '守护灵界古秘', event: '与其余六道净光共同指引误入灵界的探索者。' },
      { era: '1350–1360', seq: '愚者盟友', title: '屡助克莱恩洞悉外神真相', event: '最早提醒克莱恩关于星空外神与屏障危机的关键智者。', spoiler: true }
    ],
    clues: ['灵界最具代表性的七大古老净光智者之一', '性格谦逊有礼，对愚者先生极度尊敬', '向克莱恩揭示了星空外神与末日真相']
  },
  {
    id: 'alzuhod',
    name: '阿勒苏霍德',
    en: 'Alzuhod',
    alias: '空想之龙次子 / 0-08 羽毛笔本体',
    tarot: '染血羽笔',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '空想之龙安格尔威德次子 · 化作0-08羽毛笔搅动风云', 2: '“合理的发展”宿命阴影的源头' },
    pathway: '观众（空想家）',
    seqCurrent: '序列1 · 作家（化作 0-08 封印物）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/alzuhod.jpg',
    quote: '“凡有言，必被知——这是一段无比合理的发展。”',
    bio: '第二纪古神“空想之龙·安格尔威德”的次子，生前为执掌叙事与巧合权柄的“作家”序列天使。陨落后其非凡特性与执念凝结成了令整部第一部不寒而栗的 0 级封印物「0-08 阿勒苏霍德之笔」。',
    endingSpoiler: '被因斯·赞格威尔盗用酿成廷根惨剧后，最终在贝克兰德连环大战中被亚当亲手回收归位，彻底融入空想家神座。',
    progression: [
      { era: '第二纪', seq: '序列1作家', title: '巨龙王朝的幕后笔手', event: '辅佐空想之龙编织庞大历史与心灵之海。' },
      { era: '第五纪', seq: '0-08 封印物', title: '编织廷根惨剧后归于亚当', event: '在无数巧合与悲剧后被空想家亚当收回。', spoiler: true }
    ],
    clues: ['空想之龙安格尔威德之子，0-08 阿勒苏霍德之笔本体', '名言“这是一个合理的发展”', '极度痛恨被知晓：“凡有言，必被知”']
  },
  {
    id: 'megose',
    name: '梅高欧丝',
    en: 'Megose',
    alias: '兰尔乌斯未婚妻 / 真实造物主神降宿主',
    tarot: '染血胎影',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '廷根市第一卷终战核心灾难宿主', 2: '极光会神降计划的惨烈牺牲品' },
    pathway: '受污染凡人 → 神降容器',
    seqCurrent: '半神级畸变容器（已毁灭）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 3,
    portrait: 'portraits/megose.jpg',
    quote: '“我只是……想和兰尔乌斯好好过完这一生啊……”',
    bio: '原本只是廷根市一名善良怯懦、满心憧憬婚姻的普通姑娘，却被狡诈的骗子兰尔乌斯选中，成为承载真实造物主邪恶神子降临的惨烈容器。在 0-08 的无形推动下，一步步走向无法回头的血色悲剧。',
    endingSpoiler: '在黑荆棘安保公司爆发剧烈神降失控，迫使邓恩·史密斯燃烧心脏与克莱恩联手以太阳圣徽将其净化摧毁，成为无数读者心中的廷根意难平。',
    progression: [
      { era: '1349年夏', seq: '普通少女', title: '遭兰尔乌斯欺骗受孕', event: '怀上真实造物主的神降子嗣，命运滑向深渊。' },
      { era: '1349年秋', seq: '神降失控', title: '廷根终战陨落', event: '逼出邓恩·史密斯壮烈牺牲，震撼整个黑夜值夜者小队。' }
    ],
    clues: ['第一卷《小丑》终战的核心悲剧人物', '原本只是个渴望平凡爱情的廷根普通女孩', '黑荆棘安保公司惨案的直接导火索']
  },
  {
    id: 'frye',
    name: '弗莱',
    en: 'Frye',
    alias: '廷根值夜者收尸人 / 沉默可靠的冷面战友',
    tarot: '墓园提灯',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '廷根市值夜者小队元老成员 · 克莱恩早期可靠搭档', 2: '克莱恩心中始终牵挂的廷根旧友' },
    pathway: '收尸人（死神）',
    seqCurrent: '序列9–8 · 收尸人 → 掘墓人',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/frye.jpg',
    quote: '“死者从不说谎，你只需要安静地听。”',
    bio: '面色苍白如纸、浑身散发淡淡冰冷尸气的廷根值夜者成员。看似寡言孤僻，实则心细如发、极重情义，无数次在夜间墓园与邪教现场默默替队友殿后，是克莱恩初入黑夜体系时最稳重的战友之一。',
    endingSpoiler: '在廷根惨剧后幸存下来，继续以沉静坚毅的姿态坚守在值夜者岗位上，默默铭记队长邓恩与克莱恩。',
    progression: [
      { era: '1349年', seq: '序列9收尸人', title: '守护廷根与查尼斯门', event: '与克莱恩、伦纳德、科恩黎并肩处理多起诡异灵异案。' }
    ],
    clues: ['浑身带冷气、话很少却极其靠谱的收尸人', '廷根黑荆棘安保公司老牌值夜者成员', '克莱恩刚入队时常与其并肩出任务']
  },
  {
    id: 'crestet',
    name: '克雷斯泰·塞西玛',
    en: 'Crestet Cesima',
    alias: '黑夜教会高级执事 / 圣者之剑',
    tarot: '圣者骨剑',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '黑夜教会执掌「圣者之剑」的威严高序列强人', 2: '教会核心高阶支柱' },
    pathway: '不眠者（黑暗）',
    seqCurrent: '序列4 · 守夜人（高阶执事）',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/crestet.jpg',
    quote: '“黑夜不会遗忘任何一名在暗中献出生命的守护者。”',
    bio: '黑夜女神教会红手套体系赫赫有名的高级执事，外号“圣者之剑”，气息凛冽沉凝。曾亲自奔赴廷根市追查圣赛琳娜骨灰失窃案与因斯·赞格威尔叛逃事件，并在关键时刻为邓恩与克莱恩的牺牲正名。',
    endingSpoiler: '在鲁恩大战与末日危机逼近之际始终是黑夜教会最忠实可靠的利剑之一。',
    progression: [
      { era: '1349–1350', seq: '高级执事', title: '接手廷根与因斯追捕案', event: '执掌红手套精锐调查贝克兰德与北大陆邪教异动。' }
    ],
    clues: ['黑夜教会极具威压感的高级执事', '称号“圣者之剑”，手持白骨圣剑', '廷根惨剧后率红手套追查因斯·赞格威尔']
  },
  {
    id: 'welch',
    name: '韦尔奇·麦格文',
    en: 'Welch McGovern',
    alias: '原主大学同学 / 安提哥努斯笔记案起点',
    tarot: '染血笔记',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '购买安提哥努斯家族笔记、点燃整部《诡秘》序幕的关键人物', 2: '命运链条最早倒下的第一枚多米诺骨牌' },
    pathway: '普通人（历史系富家青年）',
    seqCurrent: '普通人（开篇遇难）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/welch.jpg',
    quote: '“克莱恩、娜娅，你们快来看看这本从第四纪流传下来的神秘笔记！”',
    bio: '康斯顿城银行家的儿子、原主克莱恩的大学历史系好友。他出于对古老历史的狂热好奇，斥重金买下了《安提哥努斯家族笔记》，并兴冲冲邀请克莱恩与娜娅一起解读——殊不知这本染满疯狂的笔记瞬间改变了整个时代的命运。',
    endingSpoiler: '在无意识触发笔记诡异力量后离奇自尽身亡，也直接引出了周明瑞穿越苏醒与加入值夜者的传奇起点。',
    progression: [
      { era: '1349年6月', seq: '普通人', title: '购入安提哥努斯笔记', event: '成为整部《诡秘之主》开篇第一个倒在神秘学门前的普通青年。' }
    ],
    clues: ['原主克莱恩大学同学、银行家之子', '买下《安提哥努斯家族笔记》的直接源头', '其离奇死亡揭开了廷根市超凡大幕']
  },
  {
    id: 'hazel',
    name: '海柔尔·马赫特',
    en: 'Hazel Macht',
    alias: '马赫特议员千金 / 鼠类半神门徒',
    tarot: '贵族蔷薇',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '贝克兰德傲娇贵族少女 · 引出偷盗者鼠类半神案', 2: '历经惊变后蜕变成长的年轻贵族' },
    pathway: '偷盗者（掠夺者 · 边缘）',
    seqCurrent: '低序列非凡者（曾受鼠类半神蛊惑）',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/hazel.jpg',
    quote: '“哼，那个叫道恩·唐泰斯的暴发户，肯定藏着什么见不得人的秘密！”',
    bio: '贝克兰德伯克伦德街160号马赫特议员的掌上明珠，出身优渥、骄傲聪明，却因渴望与众不同而在下水道结识了神秘的“鼠类半神”并卷入偷盗者途径陷阱。',
    endingSpoiler: '在关键时刻获道恩·唐泰斯（克莱恩）与教会合力解救，摆脱半神蛊惑后收敛骄气、重新审视平凡生活与未知的敬畏。',
    progression: [
      { era: '1350年', seq: '贵族千金', title: '卷入伯克伦德街鼠王案', event: '让克莱恩与阿蒙分身/偷盗者势力再度暗中交锋。' }
    ],
    clues: ['道恩·唐泰斯在伯克伦德街的对门贵族邻居', '曾误把一位偷盗者鼠类半神当成神秘导师', '极具辨识度的贝克兰德傲娇千金配角']
  },
  {
    id: 'mike_joseph',
    name: '迈克·约瑟夫',
    en: 'Mike Joseph',
    alias: '《贝克兰德每日观察报》记者 / 东区调查者',
    tarot: '新闻铅字',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '揭露贝克兰德东区贫苦真相的正直记者 · 夏洛克好友', 2: '用文字对抗时代黑暗的凡人代表' },
    pathway: '普通人（新闻记者）',
    seqCurrent: '普通人 · 调查记者',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/mike_joseph.jpg',
    quote: '“哪怕文章会被删改、会被压下，也总得有人替东区那些发不出声音的人写下去。”',
    bio: '贝克兰德充满正义感与良知的资深调查记者。为了撰写关于东区底层真实生存状况的报道，雇佣夏洛克·莫里亚蒂（克莱恩）担任贴身保镖，亲眼见证了工业繁华阴影下令人触目惊心的惨状，也成为大雾霾爆发前最早奔走呼吁的普通人之一。',
    endingSpoiler: '在大雾霾与战火中坚守记者良知，持续用纸笔记录下普通人的苦难与希望。',
    progression: [
      { era: '1350年', seq: '普通记者', title: '聘请夏洛克暗访贝克兰德东区', event: '成为读者窥见贝克兰德社会底层百态的重要眼睛。' }
    ],
    clues: ['极具正义感的《贝克兰德每日观察报》调查记者', '曾雇佣夏洛克·莫里亚蒂一起暗访东区贫民窟', '以凡人之笔对抗冷酷权贵与大雾霾的良知象征']
  },
  {
    id: 'senor',
    name: '血之上将·塞尼奥尔',
    en: 'Admiral of Blood Senor',
    alias: '玫瑰学派怨魂海盗将军 / 格尔曼王牌秘偶',
    tarot: '血色幽帆',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '海上四大海盗将军之一 · 被格尔曼收服的初代最强秘偶', 2: '玫瑰学派纵欲派海上失利缩影' },
    pathway: '囚犯（被缚者）',
    seqCurrent: '序列5 · 怨魂（后成为克莱恩秘偶）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/senor.jpg',
    quote: '“这片海上没有人敢直视‘血之上将’的瞳孔……直到那个冷漠的疯狂冒险家来了。”',
    bio: '玫瑰学派纵欲派成员、纵横苏尼亚海的四大海盗将军之一，赏金高达四万金镑。身为难缠无比的“怨魂”，曾令众多赏金猎人闻风丧胆，却在围剿格尔曼·斯帕罗时阴沟翻船。',
    endingSpoiler: '惨败于格尔曼·斯帕罗（克莱恩）与莎伦、马里奇的精妙设局，被转化为克莱恩晋升后最标志性也最得力的初代秘偶“恩尤尼/塞尼奥尔”。',
    progression: [
      { era: '1350年', seq: '序列5怨魂', title: '遭格尔曼猎杀化作王牌秘偶', event: '成为格尔曼·斯帕罗扬名五海的经典战绩之一。', spoiler: true }
    ],
    clues: ['悬赏四万金镑的四大海盗将军之一', '玫瑰学派纵欲派怨魂强敌', '被格尔曼·斯帕罗转化成初代招牌秘偶']
  },
  {
    id: 'qilangos',
    name: '飓风中将·齐林格斯',
    en: 'Rear Admiral Hurricane Qilangos',
    alias: '蠕动的饥饿原主 / 刺杀尼根公爵案凶手',
    tarot: '暴食左掌',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '极光会背景海盗将军 · 蠕动的饥饿原持有者', 2: '促成贝克兰德前期政治洗牌的导火索' },
    pathway: '水手（暴君）× 牧羊人神器',
    seqCurrent: '序列6–5 · 海盗中将（已陨落）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 2,
    portrait: 'portraits/qilangos.jpg',
    quote: '“有了这只手套，谁也别想拦住我迈向半神的脚步！”',
    bio: '骄横残暴的苏尼亚海七大海盗将军之一，凭借神秘的极光会牧羊人手套“蠕动的饥饿”在海上与贝克兰德嚣张跋扈，潜入贝克兰德企图刺杀保守党领袖尼根公爵以完成晋升仪式。',
    endingSpoiler: '刺杀行动撞上阿兹克·艾格斯与克莱恩，惨遭一击秒杀，其赖以成名的王牌神器“蠕动的饥饿”就此落入克莱恩手中。',
    progression: [
      { era: '1349–1350', seq: '海盗将军', title: '潜入贝克兰德刺杀尼根公爵', event: '遭阿兹克秒杀，将“蠕动的饥饿”留给了克莱恩。' }
    ],
    clues: ['王牌神器“蠕动的饥饿”的前任主人', '潜入贝克兰德刺杀尼根公爵的海上恶徒', '死于阿兹克先生之手，成就克莱恩前期核心装备']
  },
  {
    id: 'ludwell',
    name: '地狱上将·路德维尔',
    en: 'Admiral Hell Ludwell',
    alias: '灵教团黑死号船长 / 冥界海盗王者',
    tarot: '黑死幽舰',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '海上四大海盗将军中最强之一 · 灵教团高层骨干', 2: '南大陆死神派系残余象征' },
    pathway: '收尸人（死神）',
    seqCurrent: '序列5–4 · 看门人 / 冥界海盗上将',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/ludwell.jpg',
    quote: '“黑死号所到之处，连海风都会散发冥河的寒意。”',
    bio: '灵教团安插在苏尼亚海的王牌海盗上将，驾驶令所有商船绝望的幽灵旗舰“黑死号”，手戴疑似与死神相关的银戒，在四大海盗将军中实力与赏金均位居前列，曾多次追索阿兹克与死神遗泽。',
    endingSpoiler: '在克莱恩、海神威压与正神势力的多方制衡下不得不蛰伏退让，延续着灵教团在海上的暗线。',
    progression: [
      { era: '1349–1351', seq: '海盗上将', title: '率黑死号巡弋苏尼亚海', event: '代表灵教团与冥界派系角逐海上格局。' }
    ],
    clues: ['四大海盗将军之首的有力竞争者，黑死号船长', '灵教团骨干，执掌死神途径诡异银戒', '曾觊觎阿兹克与死神遗产而被克莱恩反制']
  },
  {
    id: 'mr_a',
    name: 'A先生',
    en: 'Mr. A',
    alias: '极光会神使 / 贝克兰德牧羊人强敌',
    tarot: '绯红羊角',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '极光会驻贝克兰德神使 · 第一部前期极具压迫感的反派', 2: '真实造物主狂热信徒代表' },
    pathway: '秘祈人（倒吊人）',
    seqCurrent: '序列5 · 牧羊人（已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/mr_a.jpg',
    quote: '“主的光辉终将降临这片罪恶之城，一切阻挡者皆为祭品！”',
    bio: '极光会安插在贝克兰德的神秘神使“A先生”，实力极强、行事狠辣癫狂。身负“牧羊人”核心能力，多次在贝克兰德组织极光会聚会并策划刺杀、神降与血腥祭祀，是夏洛克·莫里亚蒂时期最棘手的死敌。',
    endingSpoiler: '在贝克兰德地下遗迹终战中被克莱恩与正神联军联手击杀，其死亡直接推动了极光会在鲁恩的全面溃败。',
    progression: [
      { era: '1350年', seq: '序列5牧羊人', title: '贝克兰德地下激战克莱恩', event: '极光会神使陨落，化作克莱恩成长路上的关键里程碑。', spoiler: true }
    ],
    clues: ['极光会驻贝克兰德的核心神使', '擅长放牧多名非凡者灵魂的恐怖牧羊人', '第一部第二卷与克莱恩多次正面交锋']
  },
  {
    id: 'lanevus',
    name: '兰尔乌斯',
    en: 'Lanevus',
    alias: '廷根钢铁诈骗犯 / 真实造物主神降推手',
    tarot: '戏谑假面',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '欺骗梅高欧丝并酿成廷根惨案的元凶之一', 2: '克莱恩复仇清单上的第一号目标' },
    pathway: '欺诈师 / 邪教阴谋家',
    seqCurrent: '低序列罪犯（已遭复仇处决）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 1,
    portrait: 'portraits/lanevus.jpg',
    quote: '“哈哈哈！你们这群愚蠢的值夜者，真以为一切都在掌控之中吗？”',
    bio: '伪装成廷根市钢铁公司董事长的狡诈诈骗犯。他一面卷走无数廷根市民与大贵族的积蓄，一面冷血欺骗无辜的梅高欧丝怀上真实造物主神子，并在惨剧爆发前得意洋洋地留信嘲讽离去。',
    endingSpoiler: '逃亡贝克兰德后企图再次策划神降，却被化名小丑复仇的克莱恩亲自找上门，用一记充满仪式感的子弹彻底了结——“为了邓恩，为了廷根”。',
    progression: [
      { era: '1349年', seq: '诈骗罪犯', title: '策划廷根神降后逃遁', event: '直接引爆黑荆棘惨案，成为克莱恩刻骨铭心的仇敌。' },
      { era: '1350年', seq: '小丑复仇', title: '倒在贝克兰德下水道', event: '克莱恩戴着小丑面具亲手射杀兰尔乌斯，完成首次复仇。' }
    ],
    clues: ['欺骗梅高欧丝怀上神子的冷血诈骗犯', '克莱恩踏上贝克兰德后亲手复仇处决的第一个大仇人', '经典复仇名场面：戴小丑面具笑着扣下扳机']
  },
  {
    id: 'ryan_leah',
    name: '瑞恩、莉娅与瓦伦泰',
    en: 'Ryan, Leah & Valentine',
    alias: '科尔杜官方小队三人组 / 第二部开篇战友',
    tarot: '银铃三人组',
    faction: 'trier',
    books: [2],
    eraRole: { 1: '尚未登场', 2: '《宿命之环》第一卷科尔杜噩梦循环中与卢米安并肩破局的官方调查员' },
    pathway: '永恒烈阳 × 黑夜 × 审判多元小队',
    seqCurrent: '中低序列官方非凡小队',
    status: 'fallen',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/ryan_leah.jpg',
    quote: '“只要还有一丝清醒，我们绝不把科尔杜的村民丢在轮回的梦魇里。”',
    bio: '受派前往科尔杜村调查异常事件的因蒂斯官方非凡小队三人组：稳重刚毅的瑞恩、戴着面纱摇响银铃的神秘少女莉娅、冷静锐利的瓦伦泰。他们是卢米安在第二部最早结识并并肩作战的可靠前辈与战友。',
    endingSpoiler: '在科尔杜宿命循环与纪尧姆神父的惨烈终战中奋战至最后，用牺牲与信念护住了卢米安踏出村庄的第一步，是《宿命之环》开篇极富泪点的群像高光。',
    progression: [
      { era: '1358年', seq: '官方小队', title: '深入科尔杜破解宿命循环', event: '与卢米安、奥萝尔一同直面神父与外神祭礼的恐怖真相。', spoiler: true }
    ],
    clues: ['《宿命之环》第一卷极具人气的官方调查三人组', '面纱银铃少女莉娅令人印象深刻', '与卢米安并肩撕开科尔杜梦魇循环']
  },
  {
    id: 'guillaume',
    name: '纪尧姆·贝内',
    en: 'Padre Guillaume Bénet',
    alias: '科尔杜村神父 / 宿命循环献祭推手',
    tarot: '锈钟神父',
    faction: 'cosmic',
    books: [2],
    eraRole: { 1: '尚未登场', 2: '《宿命之环》第一卷核心反派 · 科尔杜惨剧的直接推手' },
    pathway: '舞蹈家（宿命之环恩赐）',
    seqCurrent: '中序列恩赐者（已陨落）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 2,
    portrait: 'portraits/guillaume.jpg',
    quote: '“不要挣扎，只要把整个村庄献给永恒的循环，我们就能获得赐福！”',
    bio: '外表和蔼虔诚的科尔杜村永恒烈阳教会神父，暗地里却堕落为外神“宿命之环”的狂热走狗。正是他在全村布下扭曲时间与因果的邪恶祭坛，将奥萝尔、卢米安与整座村庄拖入了令人窒息的轮回噩梦。',
    endingSpoiler: '在科尔杜终战中被卢米安与官方小队联手戳穿并斩杀，揭开了《宿命之环》宏大外神暗潮的第一幕。',
    progression: [
      { era: '1358年', seq: '宿命恩赐者', title: '操控科尔杜献祭终战败亡', event: '引发卢米安命运剧变与姐姐奥萝尔的悲剧。' }
    ],
    clues: ['《宿命之环》第一卷《噩梦》的核心反派神父', '表面侍奉永恒烈阳，实为宿命之环信徒', '直接酿成了科尔杜村毁灭与奥萝尔悲剧']
  },
  {
    id: 'hela',
    name: '海拉',
    en: 'Hela',
    alias: '卷毛狒狒研究会元老 / 黑夜侧穿越者强人',
    tarot: '暗夜同行',
    faction: 'trier',
    books: [2],
    eraRole: { 1: '隐秘苏醒的同批光茧穿越者', 2: '卷毛狒狒研究会创始人之一 · 卢米安与芙兰卡的可靠前辈' },
    pathway: '收尸人（死神）/ 黑夜侧',
    seqCurrent: '中序列 → 高序列穿越者骨干',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/hela.jpg',
    quote: '“同样是从光茧里掉下来的可怜虫，能互相拉一把，就别彼此拆台。”',
    bio: '同样出自源堡光茧的穿越者之一，性格冷静干练、重情重义，是秘密互助组织“卷毛狒狒研究会”最具行动力与责任感的创建核心之一。在第二部多次协助芙兰卡、卢米安应对高危灵界与特里尔地下异动。',
    endingSpoiler: '与甘道夫、芙兰卡等人共同扛起穿越者互助防线，并在抗击“愚人节”与星空外神的过程中成长为独当一面的一方强者。',
    progression: [
      { era: '1358–1360', seq: '研究会核心', title: '联手对抗愚人节与外神渗透', event: '多次在关键战局中为卢米安小队提供强力支援。', spoiler: true }
    ],
    clues: ['《宿命之环》穿越者互助组织“卷毛狒狒研究会”元老', '性格冷静可靠，与芙兰卡、甘道夫关系极好', '坚定的黑夜与地球文明守护者']
  },
  {
    id: 'alfred_hall',
    name: '阿尔弗雷德·霍尔',
    en: 'Alfred Hall',
    alias: '霍尔伯爵长子 / 鲁恩军方名将',
    tarot: '金狮勋章',
    faction: 'tingen',
    books: [1, 2],
    eraRole: { 1: '奥黛丽最敬爱的兄长 · 鲁恩陆军精锐将领', 2: '捍卫鲁恩防线的铁血军人' },
    pathway: '猎人 / 军方体系',
    seqCurrent: '军方高阶非凡军官',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/alfred_hall.jpg',
    quote: '“霍尔家的孩子可以在舞会上微笑，但当敌军压境时，也必须第一个握紧佩剑。”',
    bio: '奥黛丽·霍尔最亲近、最可靠的兄长，出身顶级贵族却主动选择前往前线军营历练。风度翩翩又极具担当，在鲁恩与弗萨克的惨烈战争中浴血奋战，始终是奥黛丽身后最温暖的家人港湾。',
    endingSpoiler: '历经战火洗礼稳步晋升军方栋梁，见证着妹妹以温柔与坚定在幕后守护整座大陆。',
    progression: [
      { era: '1349–1352', seq: '前线将领', title: '浴血捍卫鲁恩战线', event: '从潇洒贵族长兄蜕变为沉稳刚毅的铁血军官。' }
    ],
    clues: ['“正义”小姐奥黛丽·霍尔最亲爱的长兄', '放弃舒适庄园、主动投身前线军旅的鲁恩名将', '霍尔家族人性与温暖的重要锚点']
  },
  // ============ 终极收官补完：七大海盗将军满编、教会与组织半神、经典副本及第二部外神反派 (+12 → 130) ============
  {
    id: 'blatov_ivan',
    name: '黄昏中将·布拉托夫·伊万',
    en: 'Rear Admiral Dusk Blatov Ivan',
    alias: '七大海盗将军之黄昏中将 / 弗萨克系海上霸主',
    tarot: '黄昏巨锚',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '七大海盗将军最后一块拼图（7/7满编）· 战神途径海上悍将', 2: '海上旧秩序的黄昏注脚' },
    pathway: '战士（黄昏巨人）',
    seqCurrent: '序列5 · 守护者（海盗中将）',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/blatov_ivan.jpg',
    quote: '“在弗萨克的铁血与黄昏巨剑面前，脆弱的商船只配低头缴税。”',
    bio: '纵横苏尼亚海的七大海盗将军之一，背靠弗萨克帝国战神信仰背景，身披黄昏重甲、手持巨大战剑，性格粗豪冷酷。他的入库正式凑齐了《诡秘之主》赫赫有名的「七大海盗将军 7/7 满编」。',
    endingSpoiler: '在鲁恩大战与海上新格局洗牌后逐渐收敛锋芒，告别了海盗将军称霸五海的旧时代。',
    progression: [
      { era: '1349–1352', seq: '序列5守护者', title: '称雄苏尼亚海的黄昏中将', event: '与其余六位海盗将军并列海上传奇强者。' }
    ],
    clues: ['七大海盗将军之一（补齐7/7满编）', '信奉战神、背靠弗萨克帝国背景的悍将', '擅长重甲近战与黄昏巨力']
  },
  {
    id: 'jahn_kottman',
    name: '「海王」亚恩·考特曼',
    en: 'Sea King Jahn Kottman',
    alias: '风暴教会拜亚姆大主教 / 雷霆半神',
    tarot: '雷霆海王',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '罗思德群岛风暴教会最高镇守者 · 格尔曼时期海上威慑', 2: '风暴之主麾下老牌半神主教' },
    pathway: '水手（暴君）',
    seqCurrent: '序列3 · 海王（教会大主教）',
    status: 'alive',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/jahn_kottman.jpg',
    quote: '“只要我还在拜亚姆大教堂一天，任何海盗与邪教都别想在这片海域放肆！”',
    bio: '风暴之主教会驻罗思德群岛首府拜亚姆的大主教，身材高大威猛、性烈如火，执掌强悍的雷电与风暴圣者权柄，称号“海王”。他坐镇大教堂震慑四方海盗，也是克莱恩在拜亚姆行动时最不敢轻易硬碰的官方巨头。',
    endingSpoiler: '历经“海神”信徒冲击与末日暗流，依然刚毅守卫着风暴教会在苏尼亚海与罗思德群岛的秩序防线。',
    progression: [
      { era: '1350年', seq: '序列3海王', title: '镇守拜亚姆与罗思德群岛', event: '以强悍雷霆威震五海，与格尔曼及海神信仰周旋。' }
    ],
    clues: ['风暴教会驻拜亚姆大主教，称号“海王”', '序列3强力半神，脾气火爆如雷霆', '克莱恩在罗思德群岛发展海神信仰时的头号阻力']
  },
  {
    id: 'hvin_rambis',
    name: '赫温·兰比斯',
    en: 'Hvin Rambis',
    alias: '心理炼金会评议团成员 / 操纵师半神',
    tarot: '提线心偶',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '奥黛丽在心理炼金会最危险的顶头上司 · 经典反杀战主角', 2: '心理炼金会残酷操控的缩影' },
    pathway: '观众（空想家）',
    seqCurrent: '序列4 · 操纵师（已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/hvin_rambis.jpg',
    quote: '“年轻人，你以为自己的每一个决定都是自由意志吗？”',
    bio: '心理炼金会评议团的核心高层，老谋深算、冷血多疑的序列4“操纵师”。他在奥黛丽潜伏心理炼金会期间不断暗中试探、企图将霍尔伯爵与奥黛丽彻底化作任由摆布的心灵提线人偶。',
    endingSpoiler: '在设局控制奥黛丽时，反遭“世界”格尔曼·斯帕罗与奥黛丽联手伏击反杀，其掉落的“操纵师”特性直接促成奥黛丽的半神晋升里程碑。',
    progression: [
      { era: '1350–1351', seq: '序列4操纵师', title: '试探奥黛丽反遭联手猎杀', event: '成为塔罗会经典合作反杀高光战役。', spoiler: true }
    ],
    clues: ['心理炼金会评议团核心半神“操纵师”', '企图暗中控制奥黛丽与霍尔家族', '被奥黛丽与格尔曼·斯帕罗联手反杀']
  },
  {
    id: 'botis',
    name: '秘之圣者·布提斯',
    en: 'Saint of Secrets Botis',
    alias: '亚伯拉罕家族叛徒 / 极光会秘之圣者',
    tarot: '背叛星门',
    faction: 'cosmic',
    books: [1],
    eraRole: { 1: '背叛亚伯拉罕家族投靠极光会的学徒途径半神', 2: '佛尔思直面家族宿怨的经典里程碑' },
    pathway: '学徒（门）',
    seqCurrent: '序列4 · 秘法师（已陨落）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 2,
    portrait: 'portraits/botis.jpg',
    quote: '“背叛？我只是替懦弱的亚伯拉罕家族，选了一条活下去的捷径！”',
    bio: '曾经是显赫一时的亚伯拉罕家族成员，却在满月诅咒与恐惧驱动下背叛家族、投靠疯狂的极光会，并残杀多位昔日亲族献祭。凭狡黠与空间传送能力令教会与佛尔思的老师极为头疼。',
    endingSpoiler: '在贝克兰德遭到克莱恩（格尔曼·斯帕罗）与佛尔思联手布下的精妙陷阱猎杀，惨败陨落后助力佛尔思消化魔药、清理家族叛徒。',
    progression: [
      { era: '1350–1351', seq: '序列4秘法师', title: '遭格尔曼与佛尔思联手猎杀', event: '清算亚伯拉罕叛徒，留下高阶学徒非凡特性。', spoiler: true }
    ],
    clues: ['亚伯拉罕家族叛徒，投靠极光会成为“秘之圣者”', '佛尔思“魔术师/记录官”线最解气的一战对象', '被克莱恩与佛尔思联手猎杀']
  },
  {
    id: 'anthony_stevenson',
    name: '圣安东尼·史蒂文森',
    en: 'Saint Anthony Stevenson',
    alias: '黑夜教会贝克兰德大主教 / 稳重圣者',
    tarot: '静夜权杖',
    faction: 'church',
    books: [1, 2],
    eraRole: { 1: '黑夜女神教会驻贝克兰德最高大主教 · 官方核心柱石', 2: '鲁恩政局与末日防线的定海神针' },
    pathway: '不眠者（黑暗）',
    seqCurrent: '序列4–3 · 守夜人 / 教会大主教',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/anthony_stevenson.jpg',
    quote: '“女神的目光安静地笼罩贝克兰德，黑暗终将抚平风暴与疯狂。”',
    bio: '黑夜女神教会驻鲁恩首都贝克兰德的大主教，气息沉稳慈和却威仪暗藏。在乔治三世暗流、大雾霾灾难与鲁恩大战中始终坐镇圣赛缪尔大教堂，与克莱恩、伦纳德及阿丽安娜默契维系着黑夜阵营的稳定。',
    endingSpoiler: '见证鲁恩与黑夜教会平安渡过多次神级风暴，始终是最令民众与值夜者安心的大主教。',
    progression: [
      { era: '1349–1360', seq: '教会大主教', title: '坐镇圣赛缪尔大教堂', event: '统筹贝克兰德黑夜防线，对抗极光会、魔女教派与战争危机。' }
    ],
    clues: ['黑夜教会驻贝克兰德大主教', '圣赛缪尔大教堂的定海神针', '气度温厚沉稳、令人如沐静夜微风']
  },
  {
    id: 'elland',
    name: '艾尔兰船长',
    en: 'Captain Elland',
    alias: '白玛瑙号船长 / 苏尼亚海正义老友',
    tarot: '白玛瑙帆',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '鲁恩军方背景的正义船长 · 格尔曼·斯帕罗海上挚友', 2: '普通人与低序列航海者的正直缩影' },
    pathway: '猎人 / 军方海军体系',
    seqCurrent: '中低序列海军退役船长',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/elland.jpg',
    quote: '“嘿，格尔曼！只要白玛瑙号还在海上，你永远有个能喝朗姆酒的老朋友！”',
    bio: '双桅帆船“白玛瑙号”的豪爽船长，留着利落络腮胡、极具鲁恩传统军人正气。在苏尼亚海航行中是最先无条件信任并关照冷面冒险家格尔曼·斯帕罗的凡人老友，多次提供可靠海图与人脉援助。',
    endingSpoiler: '在大海纷争与战争动荡后平安归航，始终珍藏着与那位沉默寡言却极守信用的冒险家之间的海上友谊。',
    progression: [
      { era: '1350年', seq: '白玛瑙号船长', title: '结交格尔曼·斯帕罗', event: '见证并协助格尔曼在拜亚姆与苏尼亚海扬名立万。' }
    ],
    clues: ['白玛瑙号船长，极具义气的海上军汉', '格尔曼·斯帕罗出海后结交的第一位可靠老友', '在达尼兹面前衬托出格尔曼的冷峻魅力']
  },
  {
    id: 'groselle',
    name: '巨人·格罗塞尔',
    en: 'Giant Groselle',
    alias: '《格罗塞尔游记》主角 / 千年孤旅守护者',
    tarot: '书中巨盾',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '1-68《格罗塞尔游记》书中世界主角 · 震撼泪目副本核心', 2: '跨越千年追寻自由与真相的史诗象征' },
    pathway: '战士（黄昏巨人）',
    seqCurrent: '序列5 · 守护者（已陨落归于自由）',
    status: 'fallen',
    statusSpoiler: false,
    danger: 1,
    portrait: 'portraits/groselle.jpg',
    quote: '“只要能亲眼看一眼书外真正的太阳与天空，这千年的等待就值得。”',
    bio: '被空想之龙安格尔威德封印在神奇物品《格罗塞尔游记》（1-68）中的古老巨人守护者。他率领着精灵、苦修者、学者与人类同伴在书中世界苦苦轮回了数千年，却始终保有赤诚善良与保护弱者的骑士之心。',
    endingSpoiler: '在克莱恩（格尔曼）与艾德雯娜的帮助下，格罗塞尔终于撕开书中世界踏入真实天空——虽然走出书页后岁月瞬间反噬夺走了他的生命，但他在真正的阳光下含笑逝去，成为全书最动人的独立副本悲歌。',
    progression: [
      { era: '第二纪末', seq: '巨人守护者', title: '受困《格罗塞尔游记》', event: '率同伴在冰霜巨龙与幻想世界中守护希望数千年。' },
      { era: '1350年', seq: '走出书页', title: '迎向真实阳光含笑陨落', event: '用生命圆梦，震撼了克莱恩与每一位读者。' }
    ],
    clues: ['1-68《格罗塞尔游记》最核心的巨人主角', '在书中世界轮回守护同伴数千年', '踏出书页看见真正太阳后安详逝去的泪点名场面']
  },
  {
    id: 'nim',
    name: '月城大祭司·尼姆',
    en: 'High Priest Nim',
    alias: '神弃之地月城老大祭司 / 畸变中的温柔守望者',
    tarot: '孤月祭司',
    faction: 'legend',
    books: [1],
    eraRole: { 1: '神弃之地月城领袖 · 与白银城科林遥相呼应的悲壮守护者', 2: '愚者教会月城遗民精神象征' },
    pathway: '耕种者 / 堕落母神畸变边缘',
    seqCurrent: '高序列遗民领袖（后归入愚者教会）',
    status: 'alive',
    statusSpoiler: true,
    danger: 1,
    portrait: 'portraits/nim.jpg',
    quote: '“哪怕我们的身体早已扭曲得不像人类，我们的心里依然记着什么是善良与希望。”',
    bio: '神弃之地另一座人类孤城“月城”的慈祥老大祭司。由于月城居民世代暴露在堕落母神侧的诡异污染中，他生得浑身遍布肉瘤与触手般畸变，却拥有一颗如黄金般温柔纯净、拼尽全力守护族人的长者之心。',
    endingSpoiler: '在戴里克、白银城与愚者先生的指引下，率领整座畸变的月城遗民终于走出两千多年暗无天日的神弃之地，重获净化与新生。',
    progression: [
      { era: '1351–1352', seq: '月城大祭司', title: '率畸变遗民投奔光明', event: '与白银城会师，成为愚者教会最虔诚的基石之一。', spoiler: true }
    ],
    clues: ['神弃之地“月城”慈祥又令人心酸的老大祭司', '外表严重畸变却有着极其温柔纯粹的心灵', '率月城居民追随愚者走出长夜']
  },
  {
    id: 'stelyn',
    name: '斯塔琳·萨默尔',
    en: 'Stelyn Sammer',
    alias: '明斯克街女邻居 / 爱慕虚荣的可爱太太',
    tarot: '街坊茶会',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '克莱恩“夏洛克·莫里亚蒂”时期的标志性日常女邻居', 2: '贝克兰德中产阶级生活气息的鲜活注脚' },
    pathway: '普通人（中产主妇）',
    seqCurrent: '普通人 · 明斯克街17号女主人',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/stelyn.jpg',
    quote: '“哎呀莫里亚蒂先生，我们家卢克最近可是差点就升任经理了呢！”',
    bio: '明斯克街15号夏洛克·莫里亚蒂的隔壁女邻居，有一点爱慕虚荣、总爱在邻居面前炫耀丈夫体面工作和精致茶点，却本质单纯善良、热心可爱。她是第一部贝克兰德侦探时期最讨喜的生活喜剧角色之一。',
    endingSpoiler: '平安度过贝克兰德大雾霾与战争阴影，继续操心着街坊八卦与一家人的平凡小幸福。',
    progression: [
      { era: '1350年', seq: '普通太太', title: '明斯克街的日常笑声', event: '常拿烤面包与八卦去串夏洛克大侦探的门。' }
    ],
    clues: ['明斯克街隔壁那位爱炫耀又单纯可爱的女邻居', '夏洛克·莫里亚蒂日常互动最有趣的喜剧角色', '为暗黑压抑的贝克兰德篇增添了温暖烟火气']
  },
  {
    id: 'ian_wright',
    name: '伊恩·赖特',
    en: 'Ian Wright',
    alias: '贝克兰德少年委托人 / 红烟囱案线索起点',
    tarot: '报童信笺',
    faction: 'tingen',
    books: [1],
    eraRole: { 1: '夏洛克侦探接下的首个重要委托人 · 牵出大雾霾黑幕', 2: '底层少年机敏求生的象征' },
    pathway: '普通人（机敏报童）',
    seqCurrent: '普通人 · 贝克兰德少年',
    status: 'alive',
    statusSpoiler: false,
    danger: 0,
    portrait: 'portraits/ian_wright.jpg',
    quote: '“莫里亚蒂先生，只要能替我找到卡平的下落，我这辈子的攒下的铜便士都给您！”',
    bio: '年纪虽小却胆大心细、重情重义的贝克兰德少年。他带着仅有的一点委托费找上夏洛克·莫里亚蒂调查人口拐卖与红烟囱怪梦，意外撕开了王室、魔女教派与大雾霾恐怖阴谋的第一道缺口。',
    endingSpoiler: '在克莱恩暗中庇护下脱离险境，成长为一名独立勇敢、不忘恩情的贝克兰德青年。',
    progression: [
      { era: '1350年', seq: '机敏少年', title: '委托夏洛克揭开红烟囱案', event: '间接引爆贝克兰德前期多条关键暗线交汇。' }
    ],
    clues: ['委托夏洛克·莫里亚蒂调查“红烟囱案”的勇敢少年', '牵出卡平与贝克兰德大雾霾阴谋的关键起点', '穷苦却机智重义气的底层小孩']
  },
  {
    id: 'pualis',
    name: '普阿利斯夫人',
    en: 'Madame Pualis',
    alias: '堕落母神侧高危贵妇 / 《宿命之环》核心反派',
    tarot: '猩红贵妇',
    faction: 'cosmic',
    books: [2],
    eraRole: { 1: '潜伏隐秘的母神教徒', 2: '《宿命之环》前期贯穿科尔杜与特里尔的危险魅力反派' },
    pathway: '恶棍（堕落母神恩赐） / 繁殖侧',
    seqCurrent: '半神级外神信徒 / 妖冶贵妇',
    status: 'fallen',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/pualis.jpg',
    quote: '“小家伙，母神的怀抱比特里尔任何一张丝绒沙发都要温暖得多哦。”',
    bio: '举止优雅妖冶、心机深不可测的科尔杜庄园女主人，暗中实为星空支柱“堕落母神”的狂热信徒与高阶恩赐者。她是《宿命之环》第一卷以来最具危险魅力、也最令卢米安咬牙切齿的反派之一。',
    endingSpoiler: '在科尔杜与特里尔的连环阴谋中屡屡制造致命危机，最终难逃塔罗会与卢米安小队的联手清算。',
    progression: [
      { era: '1358年', seq: '母神信徒', title: '操控科尔杜暗流潜入特里尔', event: '在第二部多卷主线里与卢米安、芙兰卡持续周旋。', spoiler: true }
    ],
    clues: ['《宿命之环》开篇庄园女主人，实为堕落母神高危信徒', '兼具优雅贵妇风情与克苏鲁式诡异压迫感', '令卢米安极其忌惮又恨之入骨的早期宿敌']
  },
  {
    id: 'susanna',
    name: '苏珊娜·马蒂斯',
    en: 'Susanna Mattise',
    alias: '欲望母树侧树灵邪异 / 特里尔噩梦制造者',
    tarot: '枯藤魅影',
    faction: 'cosmic',
    books: [2],
    eraRole: { 1: '尚未登场', 2: '《宿命之环》特里尔前期极具压迫感的树灵恶灵反派' },
    pathway: '被缚者 / 欲望母树恩赐',
    seqCurrent: '序列5–4 · 树灵怨魂（已覆灭）',
    status: 'fallen',
    statusSpoiler: true,
    danger: 3,
    portrait: 'portraits/susanna.jpg',
    quote: '“来吧，在树荫与欲望的芬芳里，把你所有的清醒都交给我。”',
    bio: '受到星空外神“欲望母树”严重污染而化作的诡异树灵恶灵，盘踞在特里尔市场区阴暗角落，以扭曲疯狂的欲望幻觉蛊惑无数帮派成员与贵族，曾是卢米安在特里尔前期面临的最惊险噩梦。',
    endingSpoiler: '在卢米安、芙兰卡与简娜惊险万分的联手围剿与“树灵大决战”中彻底覆灭，成为特里尔小队成名立万的经典名场面。',
    progression: [
      { era: '1358年', seq: '树灵恶灵', title: '特里尔树灵终战覆灭', event: '奠定了卢米安小队在特里尔地下世界的赫赫威名。', spoiler: true }
    ],
    clues: ['《宿命之环》特里尔前期压迫感爆表的欲望母树树灵', '以藤蔓、欲望幻境与诡异寄生令读者脊背发凉', '特里尔小队经典生死协作战役Boss']
  }
];

// ============ 人物关系网络 (75+ 条有向/类型化关系) ============
window.RELATIONS = [
  // 克莱恩 核心网
  { from: 'klein', to: 'audrey', type: 'mentor', label: '愚者与“正义”', books: [1, 2] },
  { from: 'klein', to: 'alger', type: 'mentor', label: '愚者与“倒吊人”', books: [1, 2] },
  { from: 'klein', to: 'derrick', type: 'mentor', label: '赐予白银城希望', books: [1, 2] },
  { from: 'klein', to: 'fors', type: 'mentor', label: '愚者与“魔术师”', books: [1, 2] },
  { from: 'klein', to: 'emlyn', type: 'mentor', label: '愚者与“月亮”', books: [1, 2] },
  { from: 'klein', to: 'cattleya', type: 'mentor', label: '愚者与“隐者”', books: [1, 2] },
  { from: 'klein', to: 'leonard', type: 'bond', label: '生死挚友 / “星星”', books: [1, 2] },
  { from: 'klein', to: 'xio', type: 'mentor', label: '愚者与“审判”', books: [1, 2] },
  { from: 'klein', to: 'dunn', type: 'mentor', label: '人性与守护启蒙', books: [1] },
  { from: 'klein', to: 'oldneil', type: 'mentor', label: '神秘学启蒙', books: [1] },
  { from: 'klein', to: 'daly', type: 'bond', label: '廷根战友', books: [1] },
  { from: 'klein', to: 'azik', type: 'mentor', label: '铜哨长辈与后盾', books: [1, 2] },
  { from: 'klein', to: 'sharron', type: 'bond', label: '可靠雇佣盟友', books: [1, 2] },
  { from: 'klein', to: 'maric', type: 'bond', label: '情报合作', books: [1, 2] },
  { from: 'klein', to: 'roselle', type: 'bond', label: '隔空老乡 / 日记', books: [1, 2] },
  { from: 'klein', to: 'will', type: 'bond', label: '冰淇淋命运盟友', books: [1, 2] },
  { from: 'klein', to: 'evernight', type: 'faith', label: '老乡盟友与庇护', books: [1, 2] },
  { from: 'klein', to: 'amon', type: 'enemy', label: '源堡终局宿敌', books: [1, 2] },
  { from: 'klein', to: 'adam', type: 'scheme', label: '博弈与剧本压制', books: [1, 2] },
  { from: 'klein', to: 'cw', type: 'enemy', label: '夺舍与梦境拉锯', books: [1, 2] },
  { from: 'klein', to: 'lumian', type: 'mentor', label: '隔代指引 / 锚点', books: [2] },

  // 塔罗会内部联动
  { from: 'audrey', to: 'alger', type: 'bond', label: '初代搭档', books: [1, 2] },
  { from: 'audrey', to: 'anthony', type: 'mentor', label: '“宝剑四”上线', books: [2] },
  { from: 'fors', to: 'xio', type: 'bond', label: '形影不离的挚友', books: [1, 2] },
  { from: 'fors', to: 'lumian', type: 'mentor', label: '大天使上线指引', books: [2] },
  { from: 'xio', to: 'jenna', type: 'mentor', label: '“圣杯七”上线', books: [2] },
  { from: 'cattleya', to: 'bernadette', type: 'mentor', label: '养女与女王上司', books: [1, 2] },
  { from: 'emlyn', to: 'lilith', type: 'faith', label: '血族与始祖', books: [1, 2] },
  { from: 'leonard', to: 'pallez', type: 'mentor', label: '宿主与体内老爷爷', books: [1, 2] },
  { from: 'leonard', to: 'dunn', type: 'bond', label: '缅怀的队长', books: [1] },
  { from: 'alger', to: 'leodero', type: 'faith', label: '背离旧教会', books: [1] },
  { from: 'derrick', to: 'aucuses', type: 'faith', label: '太阳权柄传承', books: [1, 2] },

  // 廷根与节制派内部
  { from: 'dunn', to: 'daly', type: 'bond', label: '克制的深爱', books: [1] },
  { from: 'dunn', to: 'oldneil', type: 'bond', label: '多年同事', books: [1] },
  { from: 'oldneil', to: 'cw', type: 'scheme', label: '隐秘低语污染', books: [1] },
  { from: 'sharron', to: 'maric', type: 'bond', label: '节制派搭档', books: [1, 2] },
  { from: 'sharron', to: 'mtod', type: 'enemy', label: '抵抗欲望放纵', books: [1, 2] },
  { from: 'maric', to: 'mtod', type: 'enemy', label: '对抗玫瑰学派', books: [1, 2] },

  // 第二部 特里尔小队核心网
  { from: 'lumian', to: 'aurore', type: 'family', label: '收养姐弟 / 执念', books: [2] },
  { from: 'lumian', to: 'franca', type: 'bond', label: '生死搭档', books: [2] },
  { from: 'lumian', to: 'jenna', type: 'bond', label: '宿命羁绊', books: [2] },
  { from: 'lumian', to: 'anthony', type: 'bond', label: '战术心理后盾', books: [2] },
  { from: 'lumian', to: 'ludwig', type: 'bond', label: '投喂与编外战力', books: [2] },
  { from: 'lumian', to: 'coi', type: 'scheme', label: '恩赐与打破闭环', books: [2] },
  { from: 'lumian', to: 'medici', type: 'enemy', label: '红祭司争锋与合作', books: [2] },
  { from: 'lumian', to: 'alista', type: 'scheme', label: '千年血皇残响', books: [2] },
  { from: 'lumian', to: 'cheek', type: 'enemy', label: '灾祸之城对决', books: [2] },
  { from: 'lumian', to: 'adam', type: 'scheme', label: '被编排的宿命剧本', books: [2] },

  { from: 'franca', to: 'jenna', type: 'bond', label: '患难姐妹', books: [2] },
  { from: 'franca', to: 'aurore', type: 'bond', label: '未谋面的老乡挚友', books: [2] },
  { from: 'franca', to: 'gandalf', type: 'mentor', label: '研究会骨干', books: [2] },
  { from: 'franca', to: 'cheek', type: 'enemy', label: '反抗魔女源头', books: [2] },
  { from: 'aurore', to: 'gandalf', type: 'bond', label: '研究会成员', books: [2] },
  { from: 'aurore', to: 'coi', type: 'enemy', label: '科尔杜村悲剧', books: [2] },
  { from: 'jenna', to: 'cheek', type: 'enemy', label: '直面原初魔女', books: [2] },
  { from: 'ludwig', to: 'franca', type: 'bond', label: '蹭饭搭档', books: [2] },

  // 大帝、天使与诸神棋局
  { from: 'roselle', to: 'bernadette', type: 'family', label: '父女百年和解', books: [1, 2] },
  { from: 'roselle', to: 'mgod', type: 'enemy', label: '月球惨遭污染', books: [1, 2] },
  { from: 'pallez', to: 'amon', type: 'enemy', label: '百年追杀宿敌', books: [1, 2] },
  { from: 'amon', to: 'adam', type: 'family', label: '太阳神之子兄弟', books: [1, 2] },
  { from: 'amon', to: 'medici', type: 'scheme', label: '曾合谋算计红天使', books: [1, 2] },
  { from: 'amon', to: 'coi', type: 'scheme', label: '星空归来介入棋局', books: [2] },
  { from: 'adam', to: 'medici', type: 'enemy', label: '背叛与复仇因果', books: [1, 2] },
  { from: 'adam', to: 'alista', type: 'scheme', label: '推手成血皇帝', books: [1, 2] },
  { from: 'adam', to: 'leodero', type: 'enemy', label: '背刺死仇清算', books: [1, 2] },
  { from: 'adam', to: 'aucuses', type: 'enemy', label: '背刺死仇清算', books: [1, 2] },
  { from: 'adam', to: 'herabergen', type: 'scheme', label: '理性博弈', books: [1, 2] },
  { from: 'medici', to: 'alista', type: 'enemy', label: '吞噬陨落死仇', books: [1, 2] },
  { from: 'alista', to: 'cheek', type: 'scheme', label: '灾祸途径纠葛', books: [1, 2] },
  { from: 'evernight', to: 'lilith', type: 'bond', label: '千年秘密同盟', books: [1, 2] },
  { from: 'evernight', to: 'azik', type: 'bond', label: '死神权柄守望', books: [1, 2] },
  { from: 'evernight', to: 'mgod', type: 'enemy', label: '末日支柱对抗', books: [1, 2] },
  { from: 'lilith', to: 'mgod', type: 'enemy', label: '抵御母神扭曲', books: [1, 2] },
  { from: 'will', to: 'coi', type: 'enemy', label: '命运权柄排斥', books: [2] },
  { from: 'leodero', to: 'aucuses', type: 'bond', label: '背刺同盟', books: [1, 2] },
  { from: 'herabergen', to: 'leodero', type: 'bond', label: '背刺同盟', books: [1, 2] },
  { from: 'mgod', to: 'mtod', type: 'bond', label: '星空外神阵营', books: [1, 2] },
  { from: 'mgod', to: 'coi', type: 'scheme', label: '终局入侵与变数', books: [2] },

  // 增补人物因果关系
  { from: 'ince', to: 'dunn', type: 'enemy', label: '0-08算计害死', books: [1] },
  { from: 'ince', to: 'daly', type: 'enemy', label: '复仇斩杀', books: [1] },
  { from: 'ince', to: 'klein', type: 'enemy', label: '廷根之仇清算', books: [1] },
  { from: 'ince', to: 'adam', type: 'scheme', label: '0-08原主人回收', books: [1] },
  { from: 'danitz', to: 'klein', type: 'mentor', label: '格尔曼小弟 / 神使', books: [1, 2] },
  { from: 'danitz', to: 'derrick', type: 'bond', label: '愚者教会同僚', books: [2] },
  { from: 'colin', to: 'derrick', type: 'mentor', label: '白银城首席传承', books: [1] },
  { from: 'colin', to: 'dante_grisha', type: 'enemy', label: '巨人王庭死战', books: [1] },
  { from: 'ouroboros', to: 'will', type: 'enemy', label: '千年命运追猎', books: [1, 2] },
  { from: 'ouroboros', to: 'adam', type: 'faith', label: '绝对忠诚的天使之王', books: [1, 2] },
  { from: 'benson', to: 'klein', type: 'family', label: '最温暖的人性锚点', books: [1, 2] },
  { from: 'benson', to: 'melissa', type: 'family', label: '莫雷蒂兄妹', books: [1, 2] },
  { from: 'melissa', to: 'klein', type: 'family', label: '最温柔的击掌重逢', books: [1, 2] },
  { from: 'hiddensage', to: 'oldneil', type: 'enemy', label: '疯狂知识污染元凶', books: [1] },
  { from: 'hiddensage', to: 'cattleya', type: 'scheme', label: '窥秘人头顶阴影', books: [1, 2] },
  { from: 'hiddensage', to: 'bernadette', type: 'enemy', label: '知识权柄冲突', books: [2] },
  { from: 'dante_grisha', to: 'adam', type: 'scheme', label: '远古太阳神人性面', books: [1] },
  { from: 'dante_grisha', to: 'evernight', type: 'bond', label: '救赎蔷薇秘盟', books: [1] },
  { from: 'dante_grisha', to: 'klein', type: 'enemy', label: '巨人王庭终战', books: [1] },

  // 新增4位高人气角色关系
  { from: 'zaratul', to: 'klein', type: 'enemy', label: '占卜家高序列竞争', books: [1, 2] },
  { from: 'zaratul', to: 'roselle', type: 'scheme', label: '古老合作与背叛', books: [1] },
  { from: 'edwina', to: 'danitz', type: 'mentor', label: '冰山船长与笨手下', books: [1, 2] },
  { from: 'edwina', to: 'klein', type: 'bond', label: '海上知识盟友', books: [1, 2] },
  { from: 'edwina', to: 'herabergen', type: 'faith', label: '知识与智慧阵营', books: [1, 2] },
  { from: 'arianna', to: 'evernight', type: 'faith', label: '女神最信任天使', books: [1, 2] },
  { from: 'arianna', to: 'klein', type: 'mentor', label: '隐秘庇护遮蔽天机', books: [1] },
  { from: 'bethel', to: 'fors', type: 'scheme', label: '满月低语源头', books: [1] },
  { from: 'bethel', to: 'amon', type: 'enemy', label: '特性留存与陨落', books: [1] },
  { from: 'bethel', to: 'mgod', type: 'enemy', label: '星空捕获污染', books: [1] },

  // 4位欢乐/暖心担当配角关系
  { from: 'susie', to: 'audrey', type: 'bond', label: '最忠诚的汪界心理师', books: [1, 2] },
  { from: 'frank', to: 'cattleya', type: 'mentor', label: '让船长头痛的蘑菇大副', books: [1, 2] },
  { from: 'frank', to: 'lilith', type: 'faith', label: '耕种者狂热信徒', books: [1, 2] },
  { from: 'utravsky', to: 'emlyn', type: 'mentor', label: '物理与慈爱双重感化', books: [1] },
  { from: 'utravsky', to: 'lilith', type: 'faith', label: '丰收教堂虔诚神父', books: [1] },
  { from: 'reinette', to: 'sharron', type: 'mentor', label: '节制派创始人与师徒', books: [1, 2] },
  { from: 'reinette', to: 'klein', type: 'bond', label: '一枚金币的信使小姐', books: [1, 2] },
  { from: 'reinette', to: 'mtod', type: 'enemy', label: '抵抗欲望母树背叛', books: [1, 2] },

  // 新增12位核心人物的30条高质量因果连线
  { from: 'arodes', to: 'klein', type: 'faith', label: '最忠诚的问答魔镜', books: [1, 2] },
  { from: 'arodes', to: 'audrey', type: 'bond', label: '社死问答常客', books: [1] },
  { from: 'lovia', to: 'colin', type: 'bond', label: '白银城议事团战友', books: [1] },
  { from: 'lovia', to: 'derrick', type: 'mentor', label: '牺牲守护的新希望', books: [1] },
  { from: 'lovia', to: 'dante_grisha', type: 'enemy', label: '巨人王庭殊死抵御', books: [1] },
  { from: 'trissy', to: 'cheek', type: 'enemy', label: '棋子反戈一击', books: [1] },
  { from: 'trissy', to: 'klein', type: 'scheme', label: '大雾霾敌对与协力', books: [1] },
  { from: 'katarina', to: 'tracy', type: 'family', label: '不老圣女与疾病中将母女', books: [1] },
  { from: 'katarina', to: 'cheek', type: 'faith', label: '原初魔女麾下圣女', books: [1, 2] },
  { from: 'katarina', to: 'franca', type: 'enemy', label: '魔女教派暗中博弈', books: [2] },
  { from: 'tracy', to: 'klein', type: 'enemy', label: '黑死号惨遭格尔曼教训', books: [1] },
  { from: 'badheil', to: 'evernight', type: 'enemy', label: '遭千年骗局联手背刺', books: [1] },
  { from: 'badheil', to: 'lilith', type: 'enemy', label: '信任崩塌的致命一击', books: [1] },
  { from: 'badheil', to: 'colin', type: 'faith', label: '巨人血脉旧主', books: [1] },
  { from: 'stiano', to: 'roselle', type: 'bond', label: '借大帝浪潮消化魔药', books: [1, 2] },
  { from: 'stiano', to: 'melissa', type: 'faith', label: '通识者机械之神', books: [1, 2] },
  { from: 'salinger', to: 'azik', type: 'family', label: '冥皇与执政官父子', books: [1] },
  { from: 'salinger', to: 'evernight', type: 'enemy', label: '苍白灾难与永暗遗产', books: [1] },
  { from: 'salinger', to: 'alista', type: 'enemy', label: '四皇之战旧敌', books: [1] },
  { from: 'termiboros', to: 'lumian', type: 'scheme', label: '体内封印与恩赐借力', books: [2] },
  { from: 'termiboros', to: 'coi', type: 'faith', label: '宿命之环降临天使', books: [2] },
  { from: 'termiboros', to: 'klein', type: 'enemy', label: '愚者封印与连环算计', books: [2] },
  { from: 'termiboros', to: 'aurore', type: 'enemy', label: '科尔杜村悲剧推手', books: [2] },
  { from: 'loki', to: 'cw', type: 'faith', label: '“愚人节”效忠天尊', books: [2] },
  { from: 'loki', to: 'gandalf', type: 'enemy', label: '穿越者两大组织死仇', books: [2] },
  { from: 'loki', to: 'franca', type: 'enemy', label: '特里尔暗战交锋', books: [2] },
  { from: 'loki', to: 'lumian', type: 'enemy', label: '遭小队围剿覆灭', books: [2] },
  { from: 'gardner', to: 'lumian', type: 'enemy', label: '黑帮上司反遭猎杀', books: [2] },
  { from: 'gardner', to: 'medici', type: 'faith', label: '铁血十字会高层', books: [2] },
  { from: 'lugano', to: 'lumian', type: 'bond', label: '被迫随行的医疗奶妈', books: [2] },
  { from: 'lugano', to: 'franca', type: 'bond', label: '旅途吐槽搭档', books: [2] },
  // 福生玄黄天尊（cw）核心因果关系网补强
  { from: 'cw', to: 'evernight', type: 'scheme', label: '悬茧穿越幕后源头', books: [1, 2] },
  { from: 'cw', to: 'roselle', type: 'scheme', label: '光茧投放与穿越源头', books: [1] },
  { from: 'cw', to: 'gandalf', type: 'scheme', label: '光茧苏醒与穿越暗流', books: [2] },
  { from: 'cw', to: 'adam', type: 'enemy', label: '第一纪支柱同归于尽', books: [1, 2] },
  { from: 'cw', to: 'amon', type: 'scheme', label: '源堡三途径权柄博弈', books: [1, 2] },
  { from: 'cw', to: 'zaratul', type: 'scheme', label: '密修会旧日后手', books: [1] },
  { from: 'cw', to: 'lumian', type: 'enemy', label: '梦境都市唤醒愚者死战', books: [2] },
  // 新增 12 位重磅角色核心关系网（30 条）
  { from: 'ga', to: 'cw', type: 'enemy', label: '第一纪双支柱同归于尽', books: [1, 2] },
  { from: 'ga', to: 'adam', type: 'scheme', label: '全知全能复苏载体博弈', books: [1, 2] },
  { from: 'ga', to: 'true_creator', type: 'scheme', label: '混沌海暗面本源', books: [1, 2] },
  { from: 'ga', to: 'dante_grisha', type: 'faith', label: '远古太阳神权柄源头', books: [1] },
  { from: 'true_creator', to: 'adam', type: 'bond', label: '神性分裂与最终合一', books: [1, 2] },
  { from: 'true_creator', to: 'ouroboros', type: 'faith', label: '衔尾蛇死忠效命', books: [1, 2] },
  { from: 'true_creator', to: 'klein', type: 'enemy', label: '廷根与贝城多次降临交锋', books: [1] },
  { from: 'true_creator', to: 'ince', type: 'scheme', label: '降临仪式幕后牵连', books: [1] },
  { from: 'solomon', to: 'alista', type: 'enemy', label: '四皇背刺与帝国覆灭', books: [1] },
  { from: 'solomon', to: 'trunsoest', type: 'enemy', label: '联合背叛与秩序分裂', books: [1] },
  { from: 'solomon', to: 'adam', type: 'scheme', label: '第四纪诸神棋局', books: [1] },
  { from: 'solomon', to: 'nast', type: 'family', label: '所罗门皇室血脉传承', books: [1, 2] },
  { from: 'trunsoest', to: 'alista', type: 'enemy', label: '四皇终战双双陨落', books: [1] },
  { from: 'trunsoest', to: 'salinger', type: 'enemy', label: '四皇之战旧敌', books: [1] },
  { from: 'trunsoest', to: 'evernight', type: 'faith', label: '曾获正神支持登神', books: [1] },
  { from: 'antigonus', to: 'klein', type: 'scheme', label: '笔记源头与愚者唯一性交接', books: [1] },
  { from: 'antigonus', to: 'flegrea', type: 'family', label: '魔狼古神直系血裔', books: [1] },
  { from: 'antigonus', to: 'evernight', type: 'enemy', label: '霍纳奇斯主峰封印', books: [1] },
  { from: 'anderson', to: 'danitz', type: 'bond', label: '嘴贱互损死对头', books: [1, 2] },
  { from: 'anderson', to: 'klein', type: 'ally', label: '迷雾海与神弃之地搭档', books: [1] },
  { from: 'anderson', to: 'edwina', type: 'bond', label: '黄金梦想号老熟人', books: [1] },
  { from: 'george3', to: 'klein', type: 'enemy', label: '打断黑皇帝成神死战', books: [1] },
  { from: 'george3', to: 'trissy', type: 'enemy', label: '毁灭王室复仇目标', books: [1] },
  { from: 'george3', to: 'audrey', type: 'scheme', label: '贝城大雾霾政治阴霾', books: [1] },
  { from: 'aurmir', to: 'badheil', type: 'family', label: '巨人王与战神父子', books: [1] },
  { from: 'aurmir', to: 'colin', type: 'faith', label: '巨人王庭远古遗泽', books: [1] },
  { from: 'flegrea', to: 'evernight', type: 'enemy', label: '魔狼古神遭女神取代', books: [1] },
  { from: 'ankewelt', to: 'adam', type: 'scheme', label: '0-08羽毛笔与空想传承', books: [1] },
  { from: 'soniathrym', to: 'leodero', type: 'enemy', label: '精灵王陨落与风暴更迭', books: [1] },
  { from: 'nast', to: 'roselle', type: 'bond', label: '黑皇帝途径跨代交集', books: [1] },
  { from: 'nast', to: 'alger', type: 'scheme', label: '苏尼亚海格局敬畏', books: [1] },
  { from: 'susie', to: 'lumian', type: 'ally', label: '心理治疗与精神疏导', books: [2] },
  { from: 'ankewelt', to: 'adam', type: 'secret', label: '空想神性渊源', books: [1, 2] },
  { from: 'ankewelt', to: 'ince', type: 'secret', label: '0-08 源头遗产', books: [1] },
  { from: 'ankewelt', to: 'edwina', type: 'secret', label: '《格罗塞尔游记》', books: [1] },
  { from: 'soniathrym', to: 'leodero', type: 'enemy', label: '风暴权柄更替', books: [1] },
  { from: 'soniathrym', to: 'alger', type: 'secret', label: '古精灵海洋传承', books: [1] },
  { from: 'soniathrym', to: 'aurmir', type: 'ally', label: '第二纪古神并立', books: [1] },
  // —— 百人扩充新增因果关系连线 (+42) ——
  { from: 'original_creator', to: 'ga', type: 'family', label: '分裂演化原初上帝', books: [1, 2] },
  { from: 'original_creator', to: 'cw', type: 'family', label: '分裂演化玄黄天尊', books: [1, 2] },
  { from: 'original_creator', to: 'mgod', type: 'family', label: '太初孕育堕落母神', books: [1, 2] },
  { from: 'original_creator', to: 'mtod', type: 'family', label: '太初孕育欲望母树', books: [1, 2] },
  { from: 'original_creator', to: 'son_of_chaos', type: 'family', label: '太初孕育混沌之子', books: [1, 2] },
  { from: 'son_of_chaos', to: 'cw', type: 'enemy', label: '遭天尊撕裂封入0-05神灯', books: [1, 2] },
  { from: 'son_of_chaos', to: 'klein', type: 'scheme', label: '许愿神灯隔空斗智契约', books: [1, 2] },
  { from: 'son_of_chaos', to: 'roselle', type: 'scheme', label: '大帝曾得神灯三愿', books: [1] },
  { from: 'supernova', to: 'klein', type: 'enemy', label: '末日星海与诡秘之主死战', books: [2] },
  { from: 'supernova', to: 'mgod', type: 'scheme', label: '九大外神共窥地球屏障', books: [2] },
  { from: 'hdo', to: 'lumian', type: 'enemy', label: '特里尔画中世界维度暗战', books: [2] },
  { from: 'hdo', to: 'fors', type: 'enemy', label: '星界与维度防线对抗', books: [2] },
  { from: 'primordial_hunger', to: 'ludwig', type: 'faith', label: '路德维希体内的外神源头', books: [2] },
  { from: 'primordial_hunger', to: 'lumian', type: 'scheme', label: '人间投喂与末日微妙共生', books: [2] },
  { from: 'goddess_of_fate', to: 'coi', type: 'scheme', label: '命运侧外神权柄竞逐', books: [2] },
  { from: 'goddess_of_fate', to: 'will', type: 'enemy', label: '觊觎光之匙与命运途径', books: [2] },
  { from: 'monarch_of_decay', to: 'evernight', type: 'enemy', label: '觊觎永暗之河与末日侵蚀', books: [2] },
  { from: 'ravings', to: 'hiddensage', type: 'scheme', label: '疯狂知识低语与隐匿回响', books: [1, 2] },
  { from: 'farbauti', to: 'mtod', type: 'enemy', label: '深渊古神惨遭母树污染', books: [1, 2] },
  { from: 'farbauti', to: 'aurmir', type: 'bond', label: '第二纪八大古神并立', books: [1] },
  { from: 'kvastir', to: 'tolzna', type: 'mentor', label: '异种王陨落权柄传被缚之神', books: [1] },
  { from: 'kvastir', to: 'flegrea', type: 'bond', label: '第二纪八大古神并立', books: [1] },
  { from: 'gregrace', to: 'salinger', type: 'mentor', label: '不死鸟始祖与冥皇传承', books: [1] },
  { from: 'gregrace', to: 'azik', type: 'family', label: '远古死神与苍白冥界血脉', books: [1] },
  { from: 'tolzna', to: 'mtod', type: 'enemy', label: '被缚之神惨遭欲望母树囚禁', books: [1, 2] },
  { from: 'tolzna', to: 'sharron', type: 'faith', label: '节制派最初尊奉之神', books: [1] },
  { from: 'tolzna', to: 'reinette', type: 'faith', label: '节制派古老信仰源头', books: [1] },
  { from: 'hermes', to: 'adam', type: 'faith', label: '观众古天使效忠空想家棋局', books: [1, 2] },
  { from: 'hermes', to: 'roselle', type: 'scheme', label: '隐秘聚会古老同席旧识', books: [1] },
  { from: 'hermes', to: 'zaratul', type: 'scheme', label: '五纪古老天使隐秘往来', books: [1] },
  { from: 'old_kohler', to: 'klein', type: 'bond', label: '大雾霾火腿肠点燃守护怒火', books: [1] },
  { from: 'old_kohler', to: 'george3', type: 'enemy', label: '贝克兰德大雾霾无辜遇难者', books: [1] },
  { from: 'roxanne', to: 'klein', type: 'bond', label: '黑荆棘安保公司温暖日常', books: [1] },
  { from: 'roxanne', to: 'dunn', type: 'bond', label: '常吐槽队长健忘症的前台', books: [1] },
  { from: 'stanton', to: 'klein', type: 'bond', label: '贝克兰德大侦探联手破案', books: [1] },
  { from: 'glaint', to: 'audrey', type: 'bond', label: '青梅竹马的贵族死党', books: [1] },
  { from: 'glaint', to: 'fors', type: 'bond', label: '神秘学沙龙牵线老友', books: [1] },
  { from: 'kenley', to: 'dunn', type: 'bond', label: '廷根值夜者并肩殉职战友', books: [1] },
  { from: 'kenley', to: 'ince', type: 'enemy', label: '惨死于0-08巧合算计', books: [1] },
  { from: 'liv_daisy', to: 'klein', type: 'bond', label: '东区获救重逢的希望母女', books: [1] },
  { from: 'charlie', to: 'lumian', type: 'bond', label: '特里尔市场区凡人挚友', books: [2] },
  { from: 'charlie', to: 'franca', type: 'bond', label: '市场区暗流里的相互照应', books: [2] },
  // —— 终极无遗漏补完新增因果连线 (+38) ——
  { from: 'kalvetua', to: 'klein', type: 'faith', label: '陨落移交海神权杖与信仰锚点', books: [1] },
  { from: 'kalvetua', to: 'alger', type: 'scheme', label: '罗思德群岛海神信仰接管', books: [1] },
  { from: 'kalvetua', to: 'leodero', type: 'enemy', label: '风暴教会眼下的僭越海蛇', books: [1] },
  { from: 'hilarion', to: 'klein', type: 'mentor', label: '灵界七光屡次揭示星空真相', books: [1, 2] },
  { from: 'hilarion', to: 'bethel', type: 'bond', label: '灵界古老智者共晓星界秘辛', books: [1] },
  { from: 'alzuhod', to: 'ankewelt', type: 'family', label: '空想之龙次子与父神传承', books: [1] },
  { from: 'alzuhod', to: 'ince', type: 'scheme', label: '化作0-08被盗酿廷根惨案', books: [1] },
  { from: 'alzuhod', to: 'adam', type: 'faith', label: '0-08羽毛笔终归空想家神座', books: [1] },
  { from: 'megose', to: 'lanevus', type: 'enemy', label: '遭欺骗沦为神降惨烈容器', books: [1] },
  { from: 'megose', to: 'true_creator', type: 'faith', label: '真实造物主神子降临宿主', books: [1] },
  { from: 'megose', to: 'dunn', type: 'enemy', label: '黑荆棘终战逼出队长牺牲', books: [1] },
  { from: 'frye', to: 'klein', type: 'bond', label: '廷根值夜者收尸人可靠搭档', books: [1] },
  { from: 'frye', to: 'dunn', type: 'bond', label: '共守黑荆棘安保公司', books: [1] },
  { from: 'crestet', to: 'evernight', type: 'faith', label: '黑夜教会「圣者之剑」执事', books: [1, 2] },
  { from: 'crestet', to: 'ince', type: 'enemy', label: '率红手套追查叛逃大主教', books: [1] },
  { from: 'crestet', to: 'dunn', type: 'bond', label: '亲赴廷根为牺牲战友正名', books: [1] },
  { from: 'welch', to: 'klein', type: 'bond', label: '原主大学同学与笔记案起点', books: [1] },
  { from: 'welch', to: 'antigonus', type: 'scheme', label: '误购安提哥努斯家族笔记', books: [1] },
  { from: 'hazel', to: 'klein', type: 'bond', label: '伯克伦德街邻居获唐泰斯解救', books: [1] },
  { from: 'hazel', to: 'amon', type: 'scheme', label: '遭偷盗者鼠类半神暗中蛊惑', books: [1] },
  { from: 'mike_joseph', to: 'klein', type: 'bond', label: '聘请夏洛克暗访东区真相', books: [1] },
  { from: 'senor', to: 'klein', type: 'enemy', label: '遭格尔曼猎杀化作初代王牌秘偶', books: [1] },
  { from: 'senor', to: 'sharron', type: 'enemy', label: '玫瑰学派纵欲派海上强敌', books: [1] },
  { from: 'qilangos', to: 'azik', type: 'enemy', label: '刺杀尼根公爵遭阿兹克秒杀', books: [1] },
  { from: 'qilangos', to: 'klein', type: 'enemy', label: '死后遗留王牌「蠕动的饥饿」', books: [1] },
  { from: 'ludwell', to: 'salinger', type: 'faith', label: '灵教团黑死号承袭冥界遗泽', books: [1] },
  { from: 'ludwell', to: 'azik', type: 'enemy', label: '觊觎死神血脉与古老遗物', books: [1] },
  { from: 'mr_a', to: 'true_creator', type: 'faith', label: '极光会驻贝克兰德狂热神使', books: [1] },
  { from: 'mr_a', to: 'klein', type: 'enemy', label: '贝克兰德地下遗迹死战陨落', books: [1] },
  { from: 'lanevus', to: 'klein', type: 'enemy', label: '小丑面具复仇处决首号仇敌', books: [1] },
  { from: 'ryan_leah', to: 'lumian', type: 'bond', label: '科尔杜梦魇循环生死战友', books: [2] },
  { from: 'ryan_leah', to: 'guillaume', type: 'enemy', label: '联手讨伐堕落神父献祭', books: [2] },
  { from: 'guillaume', to: 'coi', type: 'faith', label: '暗投宿命之环布下轮回祭坛', books: [2] },
  { from: 'guillaume', to: 'aurore', type: 'enemy', label: '直接酿成奥萝尔与村庄悲剧', books: [2] },
  { from: 'hela', to: 'franca', type: 'bond', label: '卷毛狒狒研究会核心战友', books: [2] },
  { from: 'hela', to: 'gandalf', type: 'bond', label: '穿越者互助阵线可靠前辈', books: [2] },
  { from: 'hela', to: 'loki', type: 'enemy', label: '率众抗击「愚人节」邪恶阴谋', books: [2] },
  { from: 'alfred_hall', to: 'audrey', type: 'family', label: '奥黛丽最敬爱的鲁恩名将兄长', books: [1, 2] },
  // —— 终极130人收官新增因果连线 (+28) ——
  { from: 'blatov_ivan', to: 'badheil', type: 'faith', label: '弗萨克战神背景海盗中将', books: [1] },
  { from: 'blatov_ivan', to: 'nast', type: 'scheme', label: '七大海盗将军格局并立', books: [1] },
  { from: 'jahn_kottman', to: 'leodero', type: 'faith', label: '风暴教会驻拜亚姆雷霆大主教', books: [1, 2] },
  { from: 'jahn_kottman', to: 'klein', type: 'enemy', label: '追查罗思德群岛“海神”信徒', books: [1] },
  { from: 'jahn_kottman', to: 'alger', type: 'scheme', label: '风暴体系上下级与忌惮', books: [1] },
  { from: 'hvin_rambis', to: 'audrey', type: 'enemy', label: '心理炼金会企图操控正义小姐', books: [1] },
  { from: 'hvin_rambis', to: 'klein', type: 'enemy', label: '遭格尔曼与奥黛丽联手反杀', books: [1] },
  { from: 'hvin_rambis', to: 'adam', type: 'faith', label: '心理炼金会评议团高层', books: [1] },
  { from: 'botis', to: 'bethel', type: 'enemy', label: '背叛亚伯拉罕家族的叛徒', books: [1] },
  { from: 'botis', to: 'fors', type: 'enemy', label: '遭佛尔思与格尔曼联手清算', books: [1] },
  { from: 'botis', to: 'true_creator', type: 'faith', label: '极光会秘之圣者效忠倒吊人', books: [1] },
  { from: 'anthony_stevenson', to: 'evernight', type: 'faith', label: '黑夜教会驻贝克兰德大主教', books: [1, 2] },
  { from: 'anthony_stevenson', to: 'leonard', type: 'mentor', label: '圣赛缪尔大教堂直属高层', books: [1] },
  { from: 'elland', to: 'klein', type: 'bond', label: '白玛瑙号海上义气老友', books: [1] },
  { from: 'elland', to: 'danitz', type: 'bond', label: '苏尼亚海航海线老熟人', books: [1] },
  { from: 'groselle', to: 'ankewelt', type: 'scheme', label: '被空想之龙封印书中数千年', books: [1] },
  { from: 'groselle', to: 'klein', type: 'bond', label: '获格尔曼助其走出书页圆梦', books: [1] },
  { from: 'groselle', to: 'edwina', type: 'bond', label: '冰山中将珍藏的奇迹游记主角', books: [1] },
  { from: 'nim', to: 'derrick', type: 'bond', label: '月城与白银城遗民守望相助', books: [1] },
  { from: 'nim', to: 'klein', type: 'faith', label: '率月城遗民追随愚者走出长夜', books: [1] },
  { from: 'nim', to: 'mgod', type: 'enemy', label: '世代遭受堕落母神污染畸变', books: [1] },
  { from: 'stelyn', to: 'klein', type: 'bond', label: '明斯克街爱炫耀的可爱女邻居', books: [1] },
  { from: 'ian_wright', to: 'klein', type: 'bond', label: '红烟囱案机敏少年委托人', books: [1] },
  { from: 'ian_wright', to: 'trissy', type: 'enemy', label: '阴谋案件牵出魔女与大雾霾', books: [1] },
  { from: 'pualis', to: 'mgod', type: 'faith', label: '堕落母神侧高危贵妇信徒', books: [2] },
  { from: 'pualis', to: 'lumian', type: 'enemy', label: '贯穿科尔杜与特里尔宿敌', books: [2] },
  { from: 'susanna', to: 'mtod', type: 'faith', label: '欲望母树污染所化特里尔树灵', books: [2] },
  { from: 'susanna', to: 'lumian', type: 'enemy', label: '遭卢米安与芙兰卡小队围剿覆灭', books: [2] }
];

// ============ 核心途径与魔药总览（关联两部书代表人物） ============
window.PATHWAY_ATLAS = [
  {
    group: '诡秘之主 · 源堡三途径',
    color: '#d4af37',
    pathways: [
      {
        name: '占卜家（愚者）',
        seqs: ['9 占卜家', '8 小丑', '7 魔术师', '6 无面人', '5 秘偶大师', '4 诡法师', '3 古代学者', '2 奇迹师', '1 诡秘侍者', '0 愚者'],
        chars: ['klein', 'cw', 'zaratul', 'loki']
      },
      {
        name: '偷盗者（错误）',
        seqs: ['9 偷盗者', '8 诈骗师', '7 解密学者', '6 盗火人', '5 窃梦家', '4 寄生者', '3 欺瞒导师', '2 命运木马', '1 时之虫', '0 错误'],
        chars: ['amon', 'pallez']
      },
      {
        name: '学徒（门）',
        seqs: ['9 学徒', '8 戏法大师', '7 占星人', '6 记录官', '5 旅行家', '4 秘法师', '3 漫游者', '2 旅法师', '1 星之钥', '0 门'],
        chars: ['fors', 'bethel']
      }
    ]
  },
  {
    group: '灾祸之城 · 宿命核心双途径',
    color: '#e05263',
    pathways: [
      {
        name: '猎人（红祭司）',
        seqs: ['9 猎人', '8 挑衅者', '7 纵火家', '6 阴谋家', '5 收割者', '4 铁血骑士', '3 战争主教', '2 天气术士', '1 征服者', '0 红祭司'],
        chars: ['lumian', 'medici', 'alista', 'danitz', 'gardner']
      },
      {
        name: '刺客（魔女）',
        seqs: ['9 刺客', '8 教唆者', '7 女巫', '6 欢愉', '5 痛苦', '4 绝望', '3 不老', '2 灾难', '1 末日', '0 魔女'],
        chars: ['franca', 'jenna', 'cheek', 'katarina', 'trissy', 'tracy']
      },
      {
        name: '宿命之环（第二部新核心外神途径）',
        seqs: ['9 舞蹈家', '8 托钵僧', '7 受契之人', '6 苦修士', '5 猎命师', '4 环中人', '3 受难者', '2 罪人', '1 救赎天使', '0 永劫者'],
        chars: ['lumian', 'coi', 'termiboros']
      }
    ]
  },
  {
    group: '混沌海 · 全知全能五途径',
    color: '#8ab89f',
    pathways: [
      {
        name: '观众（空想家）',
        seqs: ['9 观众', '8 读心者', '7 心理医生', '6 催眠师', '5 梦境行者', '4 操纵师', '3 织梦人', '2 洞察者', '1 作家', '0 空想家'],
        chars: ['audrey', 'anthony', 'adam']
      },
      {
        name: '水手（暴君）',
        seqs: ['9 水手', '8 暴怒之民', '7 航海家', '6 风眷者', '5 海洋歌者', '4 灾难主祭', '3 海王', '2 天灾', '1 雷神', '0 暴君'],
        chars: ['alger', 'leodero']
      },
      {
        name: '太阳（逐光者）',
        seqs: ['9 歌颂者', '8 祈光人', '7 太阳神官', '6 公证人', '5 光之祭司', '4 无暗者', '3 正义导师', '2 逐光者', '1 纯白天使', '0 太阳'],
        chars: ['derrick', 'aucuses']
      },
      {
        name: '阅读者（白塔）',
        seqs: ['9 阅读者', '8 推理学员', '7 守知者', '6 博学者', '5 秘术导师', '4 预言家', '3 洞悉者', '2 智慧天使', '1 全知之眼', '0 白塔'],
        chars: ['herabergen', 'gandalf']
      },
      {
        name: '倒吊人（暗天使 / 真实造物主）',
        seqs: ['9 秘祈人', '8 倾听者', '7 隐修士', '6 蔷薇主教', '5 牧羊人', '4 黑骑士', '3 三位一体', '2 秽语长老', '1 暗天使', '0 倒吊人'],
        chars: ['dante_grisha', 'adam', 'lovia']
      }
    ]
  },
  {
    group: '永恒之暗 & 知识荒野 & 命运',
    color: '#b55cff',
    pathways: [
      {
        name: '不眠者（黑暗）',
        seqs: ['9 不眠者', '8 午夜诗人', '7 梦魇', '6 安魂师', '5 灵巫', '4 守夜人', '3 恐惧主教', '2 隐秘之仆', '1 厄难骑士', '0 黑暗'],
        chars: ['evernight', 'dunn', 'leonard']
      },
      {
        name: '收尸人（死神）',
        seqs: ['9 收尸人', '8 掘墓人', '7 通灵者', '6 死灵导师', '5 看门人', '4 不死者', '3 摆渡人', '2 死亡执政官', '1 苍白皇帝', '0 死神'],
        chars: ['azik', 'daly', 'ince', 'salinger']
      },
      {
        name: '窥秘人（隐者）',
        seqs: ['9 窥秘人', '8 格斗学者', '7 巫师', '6 卷轴教授', '5 星象师', '4 神秘学家', '3 预言大师', '2 贤者', '1 知识皇帝', '0 隐者'],
        chars: ['aurore', 'cattleya', 'bernadette', 'oldneil', 'hiddensage']
      },
      {
        name: '怪物（命运之轮）',
        seqs: ['9 怪物', '8 机器', '7 幸运者', '6 灾祸教士', '5 赢家', '4 厄运法师', '3 混乱行者', '2 先知', '1 水银之蛇', '0 命运之轮'],
        chars: ['will', 'ouroboros']
      },
      {
        name: '药师（月亮）',
        seqs: ['9 药师', '8 驯兽师', '7 吸血鬼', '6 魔药教授', '5 深红学者', '4 巫王', '3 召唤大师', '2 创生者', '1 美神', '0 月亮'],
        chars: ['emlyn', 'lilith', 'lugano']
      },
      {
        name: '囚犯（被缚者）',
        seqs: ['9 囚犯', '8 疯子', '7 狼人', '6 活尸', '5 怨魂', '4 木偶', '3 沉默门徒', '2 古代邪物', '1 神孽', '0 被缚者'],
        chars: ['sharron', 'maric', 'mtod']
      }
    ]
  },
  {
    group: '秩序、蒸汽与黄昏（补全 22 条完整谱系）',
    color: '#c58f5a',
    pathways: [
      {
        name: '律师（黑皇帝）',
        seqs: ['9 律师', '8 野蛮人', '7 贿赂者', '6 腐化男爵', '5 混乱导师', '4 堕落伯爵', '3 狂乱法师', '2 熵之公爵', '1 弑序亲王', '0 黑皇帝'],
        chars: ['roselle', 'alista']
      },
      {
        name: '仲裁人（审判者）',
        seqs: ['9 仲裁人', '8 治安官', '7 审讯者', '6 法官', '5 惩戒骑士', '4 律令法师', '3 混乱猎手', '2 平衡者', '1 秩序之手', '0 审判者'],
        chars: ['xio']
      },
      {
        name: '通识者（完美者）',
        seqs: ['9 通识者', '8 考古学家', '7 鉴定师', '6 机械专家', '5 天文学家', '4 炼金术士', '3 奥秘学者', '2 知识导师', '1 文明启蒙者', '0 完美者'],
        chars: ['roselle', 'melissa', 'stiano']
      },
      {
        name: '耕种者（母亲）',
        seqs: ['9 耕种者', '8 医师', '7 丰收祭司', '6 生物学家', '5 德鲁伊', '4 古代炼金师', '3 育种者', '2 荒芜主母', '1 自然行者', '0 母亲'],
        chars: ['lilith', 'mgod']
      },
      {
        name: '战士（黄昏巨人）',
        seqs: ['9 战士', '8 格斗家', '7 武器大师', '6 黎明骑士', '5 守护者', '4 猎魔者', '3 银骑士', '2 荣耀者', '1 晨曦之手', '0 黄昏巨人'],
        chars: ['colin', 'evernight', 'badheil']
      },
      {
        name: '罪犯（深渊）',
        seqs: ['9 罪犯', '8 冷血者', '7 连环杀手', '6 恶魔', '5 欲望使徒', '4 魔鬼', '3 呓语者', '2 鲜血公爵', '1 污秽君王', '0 深渊'],
        chars: ['mtod']
      }
    ]
  }
];

// ============ 九大源质与知名封印物 ============
window.SEFIROT_AND_ARTIFACTS = [
  { name: '源堡 (Sefirah Castle)', type: '源质 · 支柱级', color: '#d4af37', owner: 'klein', desc: '灰雾之上的宏伟古堡，对应“占卜家、错误、门”三大途径，是克莱恩建立塔罗会的起点与原初诡秘复苏之地。' },
  { name: '混沌海 (Chaos Sea)', type: '源质 · 支柱级', color: '#8ab89f', owner: 'adam', desc: '神弃之地巨人王庭地底的原始之海，对应“空想家、太阳、暴君、白塔、倒吊人”五大途径。' },
  { name: '灾祸之城 (City of Calamity)', type: '源质 · 第二部核心', color: '#e05263', owner: 'lumian', desc: '对应“猎人（红祭司）”与“魔女”双途径，隐藏于特里尔镜中与历史深处，是《宿命之环》终局争夺的焦点。' },
  { name: '永暗之河 (River of Eternal Darkness)', type: '源质', color: '#93c5fd', owner: 'evernight', desc: '对应“黑暗、死神、黄昏巨人”三途径，黑夜女神通往“永恒之暗”旧日位格的关键所在。' },
  { name: '母巢 (Brood Hive)', type: '源质', color: '#d8b4fe', owner: 'mgod', desc: '原属星空支柱“堕落母神”，分裂后遗留地球，对应“母亲”与“月亮”途径。' },
  { name: '知识荒野 (Knowledge Moor)', type: '源质', color: '#60a5fa', owner: 'stiano', desc: '对应“通识者（完美者）”与“窥秘人（隐者）”双途径，成就“知识恶魔”旧日位格的关键源质，被封印于东大陆。' },
  { name: '光之匙 (Key of Light)', type: '源质', color: '#fde047', owner: 'will', desc: '唯一对应“怪物（命运之轮）”途径的至高源质，执掌纯然好运、概率与“命运化身”旧日位格。' },
  { name: '失序之国 (Nation of Disorder)', type: '源质', color: '#f59e0b', owner: 'son_of_chaos', desc: '原属外神“混沌之子”，分裂后遗留地球，对应“律师（黑皇帝）”与“仲裁人（审判者）”双途径。' },
  { name: '暗影世界 (Tenebrous World)', type: '源质', color: '#a855f7', owner: 'mtod', desc: '原属外神“欲望母树”，分裂后遗留地球，对应“囚犯（被缚者）”与“罪犯（深渊）”双途径，成就“欲望父亲”。' },
  { name: '0-08 · 阿勒苏霍德之笔', type: '0级封印物', color: '#f87171', owner: 'ince', desc: '拥有写下“合理的发展”即可篡改现实逻辑的可怕羽毛笔，曾酿成廷根惨案，原属亚当体系。' },
  { name: '0-02 · 特伦索斯特黄铜书', type: '0级封印物', color: '#fbbf24', owner: 'xio', desc: '自动书写律法条文的古老典籍，能不断迭代规则并将违反者处以极刑，与“审判者”途径密切相关。' },
  { name: '阿兹克铜哨', type: '特殊信物', color: '#6ec6ca', owner: 'azik', desc: '铜制古哨，能跨越距离召唤白骨信使，是克莱恩早期在危局中最安心的“长辈热线”。' }
];

// ============ 全书大事记 · 三纪元时间线 ============
window.CHRONICLES = [
  {
    era: '远古与第四纪',
    period: '第三纪末 — 第四纪',
    color: '#c58f5a',
    events: [
      { year: '第三纪末', title: '救赎蔷薇与背刺之夜', desc: '远古太阳神遭风暴、烈阳、智慧三大天使之王联手背刺；暗天使萨斯利尔与黑夜女神筹划漫长复活后手，亚当（神性面）隐入幕后。', chars: ['adam', 'dante_grisha', 'leodero', 'aucuses', 'herabergen', 'evernight'] },
      { year: '第四纪', title: '四皇之战与血皇帝崛起', desc: '阿里斯塔·图铎在亚当与阿蒙推动下强行转途径吞噬梅迪奇等三人，晋升疯狂“红祭司”，特里尔地下从此埋下千年阴谋。', chars: ['alista', 'medici', 'amon', 'adam'] },
      { year: '第四纪末', title: '门先生远征星空被困', desc: '伯特利·亚伯拉罕误遭堕落母神捕获污染，发出跨越千年的满月低语“救我……不要救我！”。', chars: ['bethel', 'mgod', 'fors'] }
    ]
  },
  {
    era: '第一部 · 诡秘之主',
    period: '第五纪 1349 — 1352 年',
    color: '#d4af37',
    events: [
      { year: '1349年夏', title: '灰雾之上 · 塔罗会创立', desc: '周明瑞穿越成克莱恩·莫雷蒂，意外拉入奥黛丽与阿尔杰，建立改变世界格局的秘密结社。', chars: ['klein', 'audrey', 'alger'] },
      { year: '1349年秋', title: '廷根保卫战：“我们拯救了廷根”', desc: '因斯·赞格威尔借0-08策划邪神降临，老尼尔失控、队长邓恩牺牲，克莱恩埋葬自己远走贝克兰德。', chars: ['dunn', 'oldneil', 'ince', 'klein', 'leonard'] },
      { year: '1350年', title: '格尔曼·斯帕罗扬名与廷根复仇', desc: '克莱恩化身疯狂冒险家结识达尼兹、艾德雯娜与莎伦，最终与戴莉、伦纳德联手斩杀因斯·赞格威尔。', chars: ['klein', 'danitz', 'edwina', 'daly', 'leonard', 'ince'] },
      { year: '1351年', title: '贝城大战与神弃之地启程', desc: '罗塞尔真身揭秘、大地母神竟是血族始祖莉莉丝、威尔降生助力；白银城首席科林在破晓前牺牲，带族人走向阳光。', chars: ['roselle', 'lilith', 'emlyn', 'colin', 'derrick', 'dante_grisha'], spoiler: true },
      { year: '1352年', title: '愚者登神与源堡沉睡', desc: '克莱恩击败查拉图并在源堡决战中以“人性”胜过阿蒙，晋升序列0“愚者”后被迫陷入漫长沉睡。', chars: ['klein', 'zaratul', 'amon', 'will', 'evernight', 'cw'], spoiler: true }
    ]
  },
  {
    era: '第二部 · 宿命之环',
    period: '第五纪 1358 — 1360+ 年',
    color: '#e05263',
    events: [
      { year: '1358年春', title: '科尔杜村时间循环', desc: '外神“宿命之环”降下恩赐，奥萝尔陨落化作残魂，卢米安背负“猎人”与“舞蹈家”双途径踏出废墟。', chars: ['lumian', 'aurore', 'coi'] },
      { year: '1358年夏', title: '特里尔地下 · 新一代集结', desc: '卢米安结识芙兰卡、简娜、安东尼与贪吃男孩路德维希，并通过佛尔思、休、奥黛丽接入塔罗会小阿卡那体系。', chars: ['lumian', 'franca', 'jenna', 'anthony', 'ludwig', 'fors', 'xio', 'audrey'] },
      { year: '1359年', title: '镜中特里尔与灾祸之城暗战', desc: '红天使梅迪奇、血皇残响图铎与原初魔女奇克同时发力，卢米安晋升“战车”，卷毛狒狒研究会浮出水面。', chars: ['lumian', 'medici', 'alista', 'cheek', 'gandalf'], spoiler: true },
      { year: '1360年', title: '梦境复苏战 · 诡秘之主归来', desc: '特里尔小队与塔罗会成员深入梦境城市锚定人性，助力克莱恩压制天尊意志并成就支柱级“诡秘之主”。', chars: ['klein', 'cw', 'lumian', 'franca', 'audrey', 'leonard'], spoiler: true },
      { year: '终局', title: '外神入侵与宿命闭环的落幕', desc: '堕落母神与欲望母树逼近地球，宿命之环触发荒诞平衡，本土神明体系迎来清算重组，人类在残破和平中延续火种。', chars: ['klein', 'evernight', 'adam', 'mgod', 'mtod', 'coi', 'lumian'], spoiler: true }
    ]
  }
];

// ============ 灵视测验（扮演法性格测试） ============
window.QUIZ_DATA = {
  questions: [
    {
      text: '当你第一次在深夜被拉入一片无边灰雾之上，面前浮现出古老青铜长桌，你的第一反应是？',
      options: [
        { label: '立刻观察四周细节，保持神秘沉默，等别人先开口', scores: { fool: 2, visionary: 2 } },
        { label: '迅速评估局面价值，试探性地寻找能交换情报的筹码', scores: { error: 2, tyrant: 1, hermit: 1 } },
        { label: '握紧随身武器，确保退路安全，必要时先发制人', scores: { hunter: 2, demoness: 1, sun: 1 } },
        { label: '仔细记住星空与空间坐标，寻找离开的“门”', scores: { door: 2, hermit: 2 } }
      ]
    },
    {
      text: '在“扮演法”的准则下，你觉得自己最容易消化哪一种魔药的核心理念？',
      options: [
        { label: '在命运的戏台上保持优雅微笑，把悲喜藏进面具之后', scores: { fool: 2, error: 1 } },
        { label: '成为舞台暗处最冷静的观众，看破所有人的伪装与欲望', scores: { visionary: 2, hermit: 1 } },
        { label: '点燃一场无法扑灭的火焰，在阴谋与战争中掌控节奏', scores: { hunter: 2, tyrant: 1 } },
        { label: '拥抱每一次必然与重演，哪怕跌入循环也要撕开出口', scores: { coi: 2, demoness: 1 } }
      ]
    },
    {
      text: '假如你身处第二部充满歌舞厅与地下墓穴的特里尔，你最向往的身份是？',
      options: [
        { label: '隐藏在咖啡馆角落的作家，用笔和神秘学记录城市秘辛', scores: { hermit: 2, door: 1, fool: 1 } },
        { label: '游走于市场区与萨瓦党之间的危险“阴谋家”', scores: { hunter: 2, error: 1 } },
        { label: '歌剧院包厢里洞察人心的心理顾问或贵族名流', scores: { visionary: 2, demoness: 1 } },
        { label: '誓要驱散地下黑暗、守护普通平民的持灯人', scores: { sun: 2, tyrant: 1 } }
      ]
    },
    {
      text: '面对一位远高于你位阶的恐怖存在突然注视你，你会怎么做？',
      options: [
        { label: '假装早就知道一切，甚至反过来借祂的名号狐假虎威', scores: { fool: 2, error: 2 } },
        { label: '瞬间利用空间或替身手段远遁千里，绝不硬碰硬', scores: { door: 2, demoness: 1 } },
        { label: '用理性与自我催眠稳住心神，记录下祂的规则弱点', scores: { visionary: 1, hermit: 2 } },
        { label: '咬紧牙关点燃灵性，就算粉身碎骨也要咬下对方一块肉', scores: { hunter: 2, tyrant: 2 } }
      ]
    },
    {
      text: '如果你可以带走一件非凡物品作为随身护符，你会选择？',
      options: [
        { label: '一枚随时能预知吉凶的古旧银色硬币', scores: { fool: 2, coi: 1 } },
        { label: '一副能窥探人心缝隙的水晶单片眼镜', scores: { error: 2, visionary: 1 } },
        { label: '一根能点燃铁与血、凝聚团队战意的红铜火柴', scores: { hunter: 2, sun: 1 } },
        { label: '一柄刻满星辰坐标、随时推开虚空之门的钥匙', scores: { door: 2, hermit: 1 } }
      ]
    },
    {
      text: '对你来说，成神与踏上超凡巅峰最重要的“人性锚点”是什么？',
      options: [
        { label: '家人、故乡与那些普通却温暖的烟火日子', scores: { fool: 2, sun: 1, hunter: 1 } },
        { label: '对未知真理与宇宙真相永不熄灭的好奇心', scores: { hermit: 2, door: 2 } },
        { label: '与生死同伴之间“把后背交给你”的羁绊', scores: { demoness: 2, tyrant: 1, hunter: 1 } },
        { label: '证明自己并非提线木偶、亲手改写宿命的意志', scores: { coi: 2, error: 1, visionary: 1 } }
      ]
    }
  ],
  results: {
    fool: {
      pathway: '占卜家（愚者）',
      seq9: '序列9 · 占卜家',
      tarot: '0 · The Fool',
      charId: 'klein',
      desc: '你天生懂得谨慎、伪装与幽默的自嘲。在充满疯狂的神秘世界里，你总能用“未雨绸缪”和“恰到好处的演技”化险为夷，同时把最珍贵的人性温柔藏在最深处。'
    },
    visionary: {
      pathway: '观众（空想家）',
      seq9: '序列9 · 观众',
      tarot: 'XI · Justice',
      charId: 'audrey',
      desc: '你习惯站在喧嚣之外冷静旁观，敏锐地察觉他人语气的细微颤动。你既能成为最可靠的心理治愈者，也能在必要时不动声色地编写出整个局势的合理走向。'
    },
    hunter: {
      pathway: '猎人（红祭司）',
      seq9: '序列9 · 猎人',
      tarot: 'VII · The Chariot',
      charId: 'lumian',
      desc: '你天生拥有直觉般的战斗本能与逆境韧性。面对不公与绝望，你不会选择屈服，而是点燃火焰、布置陷阱，硬生生在铁与血的宿命中撕开一条生路。'
    },
    demoness: {
      pathway: '刺客（魔女）',
      seq9: '序列9 · 刺客',
      tarot: 'III · The Empress',
      charId: 'franca',
      desc: '你在阴影中依然保有强烈的生命力与义气。即便命运与你开了最荒诞的玩笑，你也能笑着擦干眼泪，把苦难与痛苦化作保护同伴的锋利刀刃。'
    },
    door: {
      pathway: '学徒（门）',
      seq9: '序列9 · 学徒',
      tarot: 'I · The Magician',
      charId: 'fors',
      desc: '你向往自由、讨厌无谓的麻烦，总能在看似死局的墙壁上推开一扇通往星空的门。只要给你足够的空间和时间，你也能成长为最可靠的大天使引路人。'
    },
    error: {
      pathway: '偷盗者（错误）',
      seq9: '序列9 · 偷盗者',
      tarot: '🧐 · Blasphemer',
      charId: 'amon',
      desc: '你天生擅长寻找规则的漏洞与局面的破绽。在别人墨守成规的时候，你已经微微推了推眼角的“单片眼镜”，笑着把最关键的筹码悄无声息地据为己有。'
    },
    hermit: {
      pathway: '窥秘人（隐者）',
      seq9: '序列9 · 窥秘人',
      tarot: 'IX · The Hermit',
      charId: 'cattleya',
      desc: '你对宇宙的底层逻辑和被遗忘的历史充满敬畏与渴望。记得守住那条“做你认为对的事，但不要凝视禁忌太久”的底线，你就能成为照亮黑夜的智者。'
    },
    sun: {
      pathway: '太阳（逐光者）',
      seq9: '序列9 · 歌颂者',
      tarot: 'XIX · The Sun',
      charId: 'derrick',
      desc: '你的内心有着无比稀缺的真诚与光明。即便身处没有太阳的废土，你依然愿意举起微弱的火炬，让同伴和绝望的人们相信黎明终将到来。'
    },
    tyrant: {
      pathway: '水手（暴君）',
      seq9: '序列9 · 水手',
      tarot: 'XII · The Hanged Man',
      charId: 'alger',
      desc: '你如暴风雨前的深海一般冷静而富有野心，平时谨慎克制、深谋远虑，但一旦踏出决定性的一步，便拥有掀翻一切阻碍的雷霆魄力。'
    },
    coi: {
      pathway: '宿命之环（永劫者）',
      seq9: '恩赐序列9 · 舞蹈家',
      tarot: '♾ · Inevitability',
      charId: 'coi',
      desc: '你的生命似乎总带着某种微妙的因果呼应与宿命感。越是身处无解的闭环之中，你越能跳出既定舞步，在必然里寻找那唯一一线“变量”。'
    }
  }
};

// ============ 因果连线挑战（限时配对关卡） ============
window.CONNECTION_CHALLENGES = [
  {
    title: '第一关 · 塔罗会与廷根回响',
    pairs: [
      { leftId: 'klein', rightId: 'dunn', rel: '人性与守护的精神导师' },
      { leftId: 'leonard', rightId: 'pallez', rel: '体内寄宿的“老爷爷”' },
      { leftId: 'fors', rightId: 'xio', rel: '形影不离的贝克兰德挚友' },
      { leftId: 'emlyn', rightId: 'lilith', rel: '血族与真正的始祖' }
    ]
  },
  {
    title: '第二关 · 特里尔与宿命交织',
    pairs: [
      { leftId: 'lumian', rightId: 'aurore', rel: '收养姐弟与复活执念' },
      { leftId: 'fors', rightId: 'lumian', rel: '“权杖七”直属大天使上线' },
      { leftId: 'audrey', rightId: 'anthony', rel: '“宝剑四”心理体系上线' },
      { leftId: 'xio', rightId: 'jenna', rel: '“圣杯七”塔罗会引导者' }
    ]
  },
  {
    title: '第三关 · 诸神棋局与旧日阴影',
    pairs: [
      { leftId: 'roselle', rightId: 'mgod', rel: '月球探索惨遭污染' },
      { leftId: 'medici', rightId: 'alista', rel: '第四纪被吞噬与血皇残仇' },
      { leftId: 'sharron', rightId: 'mtod', rel: '节制派对抗欲望母树' },
      { leftId: 'klein', rightId: 'amon', rel: '源堡之巅的终局死敌' }
    ]
  },
  {
    title: '第四关 · 背刺之夜与远古秘辛',
    pairs: [
      { leftId: 'dante_grisha', rightId: 'adam', rel: '远古太阳神人性与神性' },
      { leftId: 'ouroboros', rightId: 'will', rel: '数千年的命运之蛇追猎' },
      { leftId: 'arianna', rightId: 'evernight', rel: '黑夜女神麾下隐秘之仆' },
      { leftId: 'hiddensage', rightId: 'oldneil', rel: '疯狂知识灌注元凶' }
    ]
  },
  {
    title: '第五关 · 跨双部回归与海上旧友',
    pairs: [
      { leftId: 'edwina', rightId: 'danitz', rel: '冰山船长与“狗屎”小弟' },
      { leftId: 'colin', rightId: 'derrick', rel: '白银城首席传承之光' },
      { leftId: 'benson', rightId: 'melissa', rel: '莫雷蒂家最暖的灯火' },
      { leftId: 'bethel', rightId: 'fors', rel: '满月星空低语源头' }
    ]
  },
  {
    title: '第六关 · 廷根往事与终局清算',
    pairs: [
      { leftId: 'ince', rightId: 'dunn', rel: '0-08羽毛笔导演的悲剧' },
      { leftId: 'zaratul', rightId: 'klein', rel: '密修会与占卜家争锋' },
      { leftId: 'evernight', rightId: 'lilith', rel: '瞒过战神千年的秘密同盟' },
      { leftId: 'lumian', rightId: 'coi', rel: '舞蹈家恩赐与宿命破环' }
    ]
  }
];

// ============ 塔罗每日命运抽签箴言 ============
window.DAILY_FORTUNES = [
  { omen: '大吉 · 星辉垂照', do: '推进长期悬而未决的计划、主动联络老朋友', avoid: '无谓内耗与过度自我怀疑', tip: '哪怕身处迷雾，谨慎的每一步都算数。' },
  { omen: '中吉 · 银雾初开', do: '整理桌面与笔记、记录灵光一现的点子', avoid: '轻信表面光鲜的陌生承诺', tip: '扮演好当下的角色，好运会循迹而来。' },
  { omen: '启示 · 命运微颤', do: '学习新知识、尝试跨领域对话', avoid: '深夜熬夜胡思乱想或冲动消费', tip: '知识有价，保持好奇同时守住边界。' },
  { omen: '稳健 · 灯火长明', do: '陪伴家人、吃一顿热乎乎的炖肉或甜点', avoid: '为了面子硬扛超出能力的事', tip: '温柔与日常，永远是最坚固的人性锚点。' },
  { omen: '锐意 · 火焰破局', do: '当断则断、直面一直逃避的小难题', avoid: '情绪上头时发消息争论', tip: '只要不放弃寻找出口，任何闭环都能撕开缝隙。' },
  { omen: '慎行 · 单片镜警兆', do: '检查合同细节、备份重要文件与密码', avoid: '把所有筹码一次性押在单个选项上', tip: '多留一条退路，便多一份从容的底气。' }
];

// ============ 青铜长桌 · 塔罗会 22 席位（原著考据版：0 愚者 ↔ XXI 世界首尾相对，左女右男按入会顺序） ============
window.TAROT_SEATS = [
  { num: '0',    name: '愚者',     charId: 'klein',    note: '最上首 · 源堡掌控者', pos: 'head' },
  { num: 'XXI',  name: '世界',     charId: 'klein',    note: '最下首 · 愚者眷者马甲（格尔曼）', pos: 'foot' },

  // 愚者左手边（女席优先，按入会先后自上首向末首排列）
  { num: 'XI',   name: '正义',     charId: 'audrey',   note: '紧邻愚者左手第一席 · 初代元老', side: 'left', slot: 0 },
  { num: 'I',    name: '魔术师',   charId: 'fors',     note: '第二部直属卢米安「权杖七」', side: 'left', slot: 1 },
  { num: 'IX',   name: '隐者',     charId: 'cattleya', note: '星之上将 · 知识与古籍枢纽', side: 'left', slot: 2 },
  { num: 'XX',   name: '审判',     charId: 'xio',      note: '第二部直属简娜「圣杯七」', side: 'left', slot: 3 },
  { num: 'III',  name: '女皇',     charId: 'franca',   note: '第二部新晋大阿卡那（原圣杯二）', side: 'left', slot: 4 },
  { num: 'XIV',  name: '节制',     charId: 'sharron',  note: '编外盟友 · 节制派代表', side: 'left', slot: 5 },
  { num: 'II',   name: '女祭司',   charId: null,       note: '虚位以待', side: 'left', slot: 6 },
  { num: 'VI',   name: '恋人',     charId: null,       note: '虚位以待', side: 'left', slot: 7 },
  { num: 'VIII', name: '力量',     charId: null,       note: '虚位以待', side: 'left', slot: 8 },
  { num: 'V',    name: '教皇',     charId: null,       note: '虚位以待', side: 'left', slot: 9 },

  // 愚者右手边（男席优先，按入会先后自上首向末首排列）
  { num: 'XII',  name: '倒吊人',   charId: 'alger',    note: '与正义相对 · 初代老练谋士', side: 'right', slot: 0 },
  { num: 'XIX',  name: '太阳',     charId: 'derrick',  note: '白银城希望 · 光明领袖', side: 'right', slot: 1 },
  { num: 'XVIII','name': '月亮',   charId: 'emlyn',    note: '血族少爷 · 药师担当', side: 'right', slot: 2 },
  { num: 'XVII', name: '星星',     charId: 'leonard',  note: '体内寄宿帕列斯·索罗亚斯德', side: 'right', slot: 3 },
  { num: 'VII',  name: '战车',     charId: 'lumian',   note: '第二部核心主角（原权杖七）', side: 'right', slot: 4 },
  { num: 'X',    name: '命运之轮', charId: 'will',     note: '编外盟友 · 水银之蛇', side: 'right', slot: 5 },
  { num: 'XIII', name: '死神',     charId: 'azik',     note: '编外盟友席位 · 铜哨先生', side: 'right', slot: 6 },
  { num: 'IV',   name: '皇帝',     charId: 'roselle',  note: '精神致敬席 · 穿越者大帝', side: 'right', slot: 7 },
  { num: 'XV',   name: '恶魔',     charId: null,       note: '虚位以待', side: 'right', slot: 8 },
  { num: 'XVI',  name: '高塔',     charId: null,       note: '虚位以待', side: 'right', slot: 9 }
];

// ============ 马甲与多重身份对照专题 ============
window.DISGUISES = [
  {
    charId: 'klein',
    title: '克莱恩·莫雷蒂（马甲大师）',
    forms: [
      { name: '周明瑞', tag: '本源', desc: '现代地球键盘历史学家/普通青年，穿越至廷根后的精神锚点。' },
      { name: '克莱恩·莫雷蒂', tag: '廷根', desc: '霍伊大学毕业生、黑荆棘安保公司文职人员，温润克制的哥哥。' },
      { name: '夏洛克·莫里亚蒂', tag: '贝克兰德', desc: '明斯克街15号私立侦探，戴眼镜留胡子的“正义”城市观察者。' },
      { name: '格尔曼·斯帕罗', tag: '海上传奇', desc: '冷酷疯狂、一言不合就拔枪的赏金猎人，“狗屎”达尼兹的噩梦。' },
      { name: '道恩·唐泰斯', tag: '贵族圈', desc: '来自迪西海湾的优雅富豪，贝克兰德上流社交场的慈善绅士。' },
      { name: '梅林·赫尔墨斯', tag: '奇迹师', desc: '游历世界各地实现愿望的神秘流浪魔术师，温柔而超然。' },
      { name: '愚者 / 世界', tag: '灰雾之上', desc: '塔罗会至高主宰与其沉稳眷者马甲，终成支柱级「诡秘之主」。' }
    ]
  },
  {
    charId: 'lumian',
    title: '卢米安·李（宿命破环者）',
    forms: [
      { name: '科尔杜流浪儿', tag: '序章', desc: '被奥萝尔捡回村子的皮孩子，嘴碎跳脱却极度依恋姐姐。' },
      { name: '路易·贝瑞', tag: '特里尔', desc: '混迹特里尔市场区与萨瓦党的危险“阴谋家”，亦正亦邪。' },
      { name: '权杖七', tag: '塔罗外围', desc: '“魔术师”佛尔思招募的小阿卡那成员，正式接入塔罗会。' },
      { name: '战车', tag: '大阿卡那', desc: '晋升塔罗会核心席位，直面镜中特里尔与诸神棋局。' },
      { name: '灾祸承载者', tag: '终局', desc: '猎人、舞蹈家与魔女力量交汇于一身，以毁灭天灾对抗宿命。' }
    ]
  },
  {
    charId: 'adam',
    title: '亚当（远古太阳神合体）',
    forms: [
      { name: '远古太阳神（ASG）', tag: '第三纪', desc: '从混沌海走出的旧日造物主，因遭背刺而一分为二。' },
      { name: '亚当（空想家）', tag: '神性面', desc: '冷漠宏大、执掌银白羽毛笔书写两千年历史剧本的幕后棋手。' },
      { name: '真实造物主', tag: '人性/疯狂面', desc: '倒吊人途径真神、极光会主宰，充满痛苦与复仇执念。' }
    ]
  },
  {
    charId: 'lilith',
    title: '莉莉丝（瞒天过海的千年影后）',
    forms: [
      { name: '血族始祖·莉莉丝', tag: '第二纪', desc: '古老而优雅的月亮途径真神，所有血族的真正先祖。' },
      { name: '大地母神（欧弥贝拉）', tag: '伪装', desc: '在远古太阳神与黑夜女神掩护下完成调包，骗过战神上千年。' }
    ]
  },
  {
    charId: 'roselle',
    title: '罗塞尔·古斯塔夫（大帝三世身）',
    forms: [
      { name: '黄涛', tag: '穿越者', desc: '早于克莱恩约两百年的现代人，在日记里留下了无数中文吐槽。' },
      { name: '凯撒·罗塞尔', tag: '蒸汽时代', desc: '发明塔罗牌、掀起工业革命的因蒂斯共和国执政官与大帝。' },
      { name: '黑皇帝', tag: '序列0', desc: '晚年转途径借陵墓假眠以对抗堕落母神污染的传奇真神。' }
    ]
  }
];

// ============ 读者黑话与名梗词典 ============
window.MEMES = [
  { term: '赞美愚者！', charId: 'audrey', src: '塔罗会日常', desc: '无论发生了什么奇妙的巧合、天大的恩赐或离谱的误会，塔罗会全体成员（尤其“正义”与“倒吊人”）的第一反应永远是这一句。' },
  { term: '列奥德罗！', charId: 'leodero', src: '克莱恩保命技', desc: '风暴之主真名。脾气暴躁如雷，只要在绝境中大喊祂的名字，就会立刻劈下毁灭性雷霆——克莱恩最著名的免费“借雷核武器”。' },
  { term: '这是一个合理的发展。', charId: 'adam', src: '0-08 / 亚当名言', desc: '每当剧情出现令人窒息的“巧合”与幕后黑手操纵痕迹时，读者都会在弹幕刷起这句毛骨悚然的台词。' },
  { term: '魔女的滋味真不错啊！', charId: 'roselle', src: '罗塞尔日记', desc: '大帝黄涛留在中文日记里最出圈的一句感慨，直接奠定了整个书友圈对“魔女”途径的复杂敬畏。' },
  { term: '我们拯救了廷根。', charId: 'dunn', src: '第一卷终章', desc: '值夜者队长邓恩·史密斯在掏出心脏、阻止邪神降临前的微笑遗言，全书第一枚最滚烫的催泪弹。' },
  { term: '单推单片镜 / 右眼戴上', charId: 'amon', src: '阿蒙经典动作', desc: '无论多么嚣张的反派或读者，只要看到“某人从空气里掏出一枚水晶单片眼镜戴在右眼”，瞬间都会汗毛倒竖。' },
  { term: '狗屎！', charId: 'danitz', src: '达尼兹口头禅', desc: '“烈焰”达尼兹面对疯狂冒险家格尔曼·斯帕罗时的标准内心独白，后来居然跟着他一起升任愚者教会“神使”。' },
  { term: '阳光……真不错啊。', charId: 'colin', src: '巨人王庭', desc: '白银城首席科林·伊利亚特守卫黑暗数十年，在黎明照进神弃之地的一刻含笑陨落。' },
  { term: '救我……不要救我！', charId: 'bethel', src: '满月星界低语', desc: '门先生伯特利·亚伯拉罕被堕落母神污染囚禁于星空后，在彻底疯狂前依然用最后一丝人性守护地球。' },
  { term: '这里禁止……！', charId: 'xio', src: '审判能力', desc: '娇小的“审判”休·迪尔查发动律令法师/法官能力时的标志性宣言，堪称“我宣布这个地方禁止飞翔/无效”。' },
  { term: '我从未背叛过白银城。', charId: 'lovia', src: '第六卷神级反转', desc: '被读者提防了两百多章的洛薇雅长老，在巨人王庭绝战中用生命洗刷一切误解，成为白银城最催泪的孤勇者。' },
  { term: '您忠诚而卑微的仆人阿罗德斯', charId: 'arodes', src: '魔镜日常', desc: '对别人降下社死雷劈、对克莱恩秒变头号彩虹屁忠犬，贡献了全书最高密度的情绪价值与笑点。' },
  { term: '别让弗兰克再种蘑菇了！', charId: 'frank', src: '苏尼亚海噩梦', desc: '连海盗将军与格尔曼·斯帕罗都发怵的“生命途径狂人”，他种的蘑菇既能救荒又能吓疯半个船队。' },
  { term: '一枚金币……谢谢惠顾', charId: 'reinette', src: '四首信使小姐', desc: '蕾妮特·缇尼科尔四颗金发红眸头颅轮流接力开口报价，堪称全书性价比最高的顶级天使保镖。' },
  { term: '我的冰淇淋呢？', charId: 'will', src: '水银之蛇', desc: '堂堂序列 1 命运之轮天使顶着婴儿外表贪吃双份焦糖冰淇淋，欠账小心概率厄运哦。' },
  { term: '奥黛丽，我只是一只狗', charId: 'susie', src: '金毛心理专家', desc: '比主人还淡定成熟的传奇金毛犬，第二部甚至客串卢米安的专属心理医生，反差萌拉满。' },
  { term: '不要直视月球！', charId: 'roselle', src: '罗塞尔绝笔', desc: '哪怕只是在星界边缘抬头多看一眼绯红满月，都可能招来外神支柱的致命低语与畸变。' },
  { term: '凡成环者，永无出口。', charId: 'coi', src: '第二部题眼', desc: '科尔杜村七次时间重置与宿命之环的残酷法则，逼迫卢米安走上以命破环之路。' },
  { term: '穷鬼侦探的账本', charId: 'klein', src: '明斯克街日常', desc: '一便士一苏勒精打细算、靠卖情报和蹭饭过日子的夏洛克，让无数读者倍感亲切接地气。' },
  { term: '格尔曼·斯帕罗那个疯子！', charId: 'danitz', src: '海盗界PTSD', desc: '冷峻沉默一言不合就拔左轮猎杀海盗将军，硬生生在苏尼亚海打出“最强疯子冒险家”传说。' },
  { term: '咔哒咔哒白骨信使', charId: 'azik', src: '阿兹克铜哨', desc: '四米高的巨大白骨骷髅性格却害羞爱八卦，被夸一句就能开心到拿骨指抠地板。' },
  { term: '黑夜妈最靠谱', charId: 'evernight', src: '书友共识', desc: '隐忍布局数千年、护短又克制，每次关键神战节点出现都能让所有读者瞬间安心。' },
  { term: '卷毛狒狒老乡会', charId: 'gandalf', src: '第二部穿越者', desc: '自嘲为“卷毛狒狒”的现代穿越者互助联盟，与捣蛋疯子组织“愚人节”针锋相对。' },
  { term: '今天你扮演了吗？', charId: 'oldneil', src: '老尼尔启蒙', desc: '克莱恩从老尼尔与罗塞尔日记里领悟的核心晋升心法——“记住，你只是在扮演”。' }
];

// ============ 尊名祈祷词集 & 扮演法准则速查 ============
window.HONORIFIC_NAMES = [
  {
    name: '愚者 · 克莱恩',
    charId: 'klein',
    danger: 0,
    color: '#d4af37',
    lines: ['不属于这个时代的愚者；', '灰雾之上的神秘主宰；', '执掌好运的黄黑之王。']
  },
  {
    name: '黑夜女神 · 阿曼妮西斯',
    charId: 'evernight',
    danger: 0,
    color: '#93c5fd',
    lines: ['比星空更崇高，比永恒更久远的黑夜女神；', '绯红之主，隐秘之母；', '厄运与恐惧的女皇。']
  },
  {
    name: '风暴之主 · 列奥德罗',
    charId: 'leodero',
    danger: 0,
    color: '#6ec6ca',
    lines: ['风暴之主，天空与海洋的皇帝；', '灾祸与海难的君王；', '雷霆之神。']
  },
  {
    name: '永恒烈阳 · 奥赛库斯',
    charId: 'aucuses',
    danger: 0,
    color: '#fde047',
    lines: ['不灭的光，秩序的化身；', '契约的守护者，无暗的太阳；', '永恒烈阳。']
  },
  {
    name: '知识与智慧之神 · 赫拉伯根',
    charId: 'herabergen',
    danger: 0,
    color: '#a5b4fc',
    lines: ['知识荒野的巡游者，全知之眼；', '理性与逻辑的化身；', '知识与智慧之神。']
  },
  {
    name: '原初魔女 · 奇克',
    charId: 'cheek',
    danger: 2,
    color: '#e05263',
    lines: ['末日之主，所有灾难的源头；', '毁灭与痛苦的象征；', '原初魔女。']
  },
  {
    name: '宿命之环（外神 · 高危）',
    charId: 'coi',
    danger: 3,
    color: '#c084fc',
    lines: ['永恒之环，因果的闭锁；', '过去现在与未来的必然；', '宿命之环。']
  },
  {
    name: '堕落母神（支柱外神 · 极危）',
    charId: 'mgod',
    danger: 3,
    color: '#f43f5e',
    lines: ['邪恶之主，不可直视的绯红；', '堕落与繁殖的源头；', '堕落母神。']
  },
  {
    name: '福生玄黄天尊（转运四句 · 极危）',
    charId: 'cw',
    danger: 3,
    color: '#b55cff',
    lines: ['福生玄黄天尊；', '福生玄黄上帝；', '福生玄黄道君；', '福生玄黄大天尊。']
  },
  {
    name: '原初上帝（全知全能 · 极危）',
    charId: 'ga',
    danger: 3,
    color: '#8ab89f',
    lines: ['全知全能者，星界之主；', '混沌海的主人，光辉与暗影的源头；', '上帝。']
  },
  {
    name: '真实造物主（极光会 · 极危）',
    charId: 'true_creator',
    danger: 3,
    color: '#ef4444',
    lines: ['创造一切的主；', '阴影帷幕后的主宰；', '堕落与救赎的化身，真实造物主。']
  },
  {
    name: '大地母神 · 莉莉丝',
    charId: 'lilith',
    danger: 0,
    color: '#4ade80',
    lines: ['孕育万物的母神；', '丰饶与生命的主宰；', '血族与绯红之月的最初源头。']
  },
  {
    name: '蒸汽与机械之神 · 斯蒂亚诺',
    charId: 'stiano',
    danger: 0,
    color: '#d97706',
    lines: ['蒸汽与机械的伟大神灵；', '工艺与进步的化身；', '秩序与齿轮的守护者。']
  },
  {
    name: '空想家 · 亚当（高危）',
    charId: 'adam',
    danger: 2,
    color: '#f8fafc',
    lines: ['背负世人罪孽的圣子；', '编织命运与历史的空想家；', '全知全能者。']
  },
  {
    name: '渎神者 · 阿蒙（极危）',
    charId: 'amon',
    danger: 3,
    color: '#cbd5e1',
    lines: ['命运的亵渎者；', '游荡在阴影里的欺诈之神；', '时间的漏洞与寄生虫。']
  },
  {
    name: '门先生 · 伯特利（高危）',
    charId: 'bethel',
    danger: 2,
    color: '#93c5fd',
    lines: ['星界与虚空的漫游者；', '一切门扉的主宰；', '无法被囚禁的旅法师。']
  },
  {
    name: '水银之蛇 · 威尔·昂赛汀',
    charId: 'will',
    danger: 1,
    color: '#fde047',
    lines: ['命运的化身，概率的宠儿；', '无尽循环的水银之蛇；', '眷顾童心的幸运天使。']
  },
  {
    name: '黑皇帝 · 罗塞尔大帝',
    charId: 'roselle',
    danger: 1,
    color: '#eab308',
    lines: ['不朽的因蒂斯之主；', '规则的扭曲者与开创者；', '凯撒·罗塞尔，黑皇帝。']
  },
  {
    name: '红天使 · 梅迪奇（高危）',
    charId: 'medici',
    danger: 2,
    color: '#ef4444',
    lines: ['火焰与战争的化身；', '阴谋与背叛的宠儿；', '第四纪红天使之主。']
  },
  {
    name: '冥皇 · 萨林格尔（极危）',
    charId: 'salinger',
    danger: 3,
    color: '#818cf8',
    lines: ['冥界的统治者；', '苍白与终结的君王；', '永暗中的不死帝王。']
  },
  {
    name: '隐匿贤者（高危）',
    charId: 'hiddensage',
    danger: 2,
    color: '#a78bfa',
    lines: ['活化知识的化身；', '低语与神秘的源流；', '摩斯苦修会之主。']
  },
  {
    name: '欲望母树（外神 · 极危）',
    charId: 'mtod',
    danger: 3,
    color: '#f472b6',
    lines: ['恶欲与放纵的源头；', '亵渎灵魂的枯萎之树；', '欲望母树。']
  },
  {
    name: '战神 · 巴德海尔',
    charId: 'badheil',
    danger: 0,
    color: '#f59e0b',
    lines: ['巨人王庭的暮色剑锋；', '力量、荣耀与守护之主；', '黄昏巨人，战神。']
  },
  {
    name: '海神 · 卡维图瓦（愚者马甲）',
    charId: 'klein',
    danger: 0,
    color: '#0ea5e9',
    lines: ['执掌雷电的海神；', '罗思德群岛的庇佑者；', '海洋与风暴的眷属。']
  },
  {
    name: '混沌之子 / 灯神（外神 · 极危）',
    charId: 'son_of_chaos',
    danger: 3,
    color: '#f59e0b',
    lines: ['无定形的迷雾；', '秩序与律令的阴影；', '失序之国的主宰。']
  },
  {
    name: '超星主宰（外神 · 极危）',
    charId: 'supernova',
    danger: 3,
    color: '#fb923c',
    lines: ['恒星诞生的君王；', '执掌坍缩与引力的主宰；', '群星燃尽的余烬。']
  },
  {
    name: '高维俯视者（外神 · 极危）',
    charId: 'hdo',
    danger: 3,
    color: '#818cf8',
    lines: ['端坐画框之外的观察者；', '折叠维度与真实之手；', '俯视万物的神秘之眼。']
  },
  {
    name: '原初饥饿（外神 · 极危）',
    charId: 'primordial_hunger',
    danger: 3,
    color: '#ef4444',
    lines: ['永不满足的深渊之胃；', '吞噬星辰与概念的阴影；', '万物的终末盛宴。']
  },
  {
    name: '命运女神（外神 · 极危）',
    charId: 'goddess_of_fate',
    danger: 3,
    color: '#e879f9',
    lines: ['编织星海丝线的织命者；', '必然交汇的命运之主；', '超越偶然的银轮。']
  },
  {
    name: '衰败君王（外神 · 极危）',
    charId: 'monarch_of_decay',
    danger: 3,
    color: '#94a3b8',
    lines: ['腐朽与铁锈的君王；', '磨损永恒时间的主宰；', '万物凋零的终点。']
  },
  {
    name: '不熄的呓语（外神 · 极危）',
    charId: 'ravings',
    danger: 3,
    color: '#a855f7',
    lines: ['永不休止的星空低语；', '失控知识与疯语之源；', '压垮理智的禁忌回响。']
  },
  {
    name: '被缚之神 · 托尔兹纳（高危）',
    charId: 'tolzna',
    danger: 3,
    color: '#c084fc',
    lines: ['缠满铁链的异种之神；', '徘徊于节制与纵欲的受缚者；', '痛苦与诅咒的源头。']
  },
  {
    name: '愚者的天使 · 格尔曼·斯帕罗',
    charId: 'klein',
    danger: 0,
    color: '#d4af37',
    lines: ['愚者的眷者；', '执掌好运的黄黑之王；', '灵界与源堡的伟大存在之使。']
  },
  {
    name: '死神之子 · 阿兹克·艾格斯',
    charId: 'azik',
    danger: 1,
    color: '#6ec6ca',
    lines: ['来自冥界的苍白之主；', '死神在人间的血脉与遗泽；', '统御白骨与安宁的执政官。']
  }
];

window.ACTING_RULES = [
  { pathway: '占卜家', seq: '序列9', rule: '你只是解读启示的人，并非命运本身。永远记住：占卜不是万能的，不要盲目自信。' },
  { pathway: '小丑', seq: '序列8', rule: '即便心中滴血，脸上依然要挂着滑稽而优雅的微笑；控制好每一寸表情，嘲弄无常的命运。' },
  { pathway: '魔术师', seq: '序列7', rule: '永远不要做没有准备的表演；观众的掌声和惊叹是最好的养料，关键时刻要学会利用替身。' },
  { pathway: '观众', seq: '序列9', rule: '不要把自己卷入舞台中央的喧嚣；保持冷静旁观，记住真正的观众只在幕布之外观察。' },
  { pathway: '猎人', seq: '序列9', rule: '在丛林与都市中敏锐地察觉猎物留下的痕迹；永远保持耐心，用陷阱和火焰赢得主动。' },
  { pathway: '阴谋家', seq: '序列6', rule: '优秀的阴谋家不必亲自扣动扳机，而是让每个人按照你写好的利益与恐惧走向终点。' },
  { pathway: '刺客 / 魔女', seq: '序列9 / 6', rule: '刺客要等待一击必杀的暗影；欢愉魔女需在欲望与痛苦的边缘守住自我，才不会被疯狂吞没。' },
  { pathway: '舞蹈家（宿命之环）', seq: '恩赐序列9', rule: '以身体与节奏呼应必然的因果律，在命运的圆环里跳出属于自己的那一步。' },
  { pathway: '学徒', seq: '序列9', rule: '永远不要把无路可走当作终局；真正的学徒总能在门与缝隙之间找到通往自由的坐标。' },
  { pathway: '偷盗者', seq: '序列9', rule: '观察规则里的疏忽与漏洞，但切记：越是贪婪地偷走他人之物，越要牢记“我是谁”。' },
  { pathway: '太阳（歌颂者）', seq: '序列9', rule: '以虔诚与勇气驱散阴霾，你的歌声与光明不是为了炫耀，而是为了温暖绝望中的同行者。' },
  { pathway: '水手（暴君）', seq: '序列9', rule: '敬畏却不屈服于风暴与深海；在惊涛骇浪中保持铁血意志与清晰的航向。' },
  { pathway: '阅读者（白塔）', seq: '序列9', rule: '真正的知识藏在因果与逻辑的脉络里，而非死记硬背的枯燥纸页。' },
  { pathway: '秘祈人（倒吊人）', seq: '序列9', rule: '倾听阴影与低语时必须守住清醒底线——绝不要轻易把灵魂献祭给未知狂乱。' },
  { pathway: '不眠者（黑夜）', seq: '序列9', rule: '你是在寂静长夜中替凡人守门的人；温柔拥抱黑暗，但不要迷失在冷漠的永眠里。' },
  { pathway: '收尸人（死神）', seq: '序列9', rule: '尊重每一位逝者与腐朽之物，牢记死亡是万物的归宿而非亵渎戏谑的玩具。' },
  { pathway: '战士（战神）', seq: '序列9', rule: '手中剑锋只为守护身后之人而拔；精通武器、锤炼体魄，在黄昏前绝不后退。' },
  { pathway: '窥秘人（隐者）', seq: '序列9', rule: '永远记住那句铁律：“为所欲为，但别伤害。”对禁忌知识保持敬畏之心。' },
  { pathway: '通识者（完美者）', seq: '序列9', rule: '以理性、工艺与创新改造现实世界，让知识真正化为造福文明的齿轮。' },
  { pathway: '怪物（命运之轮）', seq: '序列9', rule: '不要妄图强行扭转浩荡命运；学会顺应概率与启示，静待属于自己的幸运节点。' },
  { pathway: '律师（黑皇帝）', seq: '序列9', rule: '熟稔每一条律法与潜规则，在秩序允许的边缘精准寻找扭曲与翻盘的支点。' },
  { pathway: '仲裁人（审判者）', seq: '序列9', rule: '捍卫公正与界限，令宣判具有不容置疑的权威，同时警惕过度僵化压灭同情。' },
  { pathway: '耕种者（母亲）', seq: '序列9', rule: '顺应土地与四季轮回培育生机——以及，尽量管住自己改造怪异蘑菇的冲动！' },
  { pathway: '药师（月亮）', seq: '序列9', rule: '洞悉草药、毒素与生命奥秘，以慈悲调配救命灵药并警惕绯红满月的诱惑。' },
  { pathway: '罪犯（深渊）', seq: '序列9', rule: '洞穿恶念与危险预兆；若不想沦为彻头彻尾的怪物，便用最冰冷的理性锁住杀意。' },
  { pathway: '囚犯（被缚者）', seq: '序列9', rule: '真正的强大在于极端克制欲望而非放纵本能——拒绝成为他人手中的提线木偶。' }
];

// ============ 古羊皮纸世界地图 · 关键地标（已按中世纪奥术海图精准校准） ============
window.WORLD_MAP_LOCATIONS = [
  {
    id: 'tingen', name: '廷根市', shortName: '廷根市', labelPos: 'top', region: '鲁恩王国 · 贝克兰德东北', x: 266, y: 156, color: '#6ea8c9',
    desc: '故事开始的温暖小城，黑荆棘安保公司与莫雷蒂家旧居所在地。1349年秋的圣赛琳娜骨灰失窃案与“我们拯救了廷根”永远铭刻于此。',
    chars: ['klein', 'dunn', 'oldneil', 'daly', 'leonard', 'benson', 'melissa', 'ince']
  },
  {
    id: 'backlund', name: '贝克兰德', shortName: '贝克兰德', labelPos: 'top', region: '鲁恩王国首都 · 希望之城', x: 202, y: 206, color: '#d4af37',
    desc: '蒸汽与雾霾交织的庞大工业之都，汇聚皇后区贵族、东区底层、塔罗会早期成员与无数暗流漩涡。夏洛克·莫里亚蒂与道恩·唐泰斯的主舞台。',
    chars: ['klein', 'audrey', 'fors', 'xio', 'emlyn', 'sharron', 'maric', 'susie', 'utravsky', 'reinette', 'azik', 'arodes', 'trissy']
  },
  {
    id: 'trier', name: '特里尔', shortName: '特里尔', labelPos: 'top', region: '因蒂斯共和国首都', x: 408, y: 122, color: '#e05263',
    desc: '第二部《宿命之环》核心舞台！地上是浪漫辉煌的美好年代歌剧与大道，地下则是第四纪血皇帝图铎遗留的庞大墓穴与镜像特里尔。',
    chars: ['lumian', 'franca', 'jenna', 'anthony', 'ludwig', 'medici', 'alista', 'cheek', 'gandalf', 'roselle', 'termiboros', 'loki', 'gardner', 'lugano', 'katarina']
  },
  {
    id: 'cordu', name: '科尔杜村', shortName: '科尔杜村', labelPos: 'top', region: '因蒂斯达里尔地区', x: 478, y: 112, color: '#f38896',
    desc: '位于达里尔乡间的偏僻小村，卢米安与姐姐奥萝尔相依为命的家。1358年春被“宿命之环”降下的时间循环摧毁，成为第二部命运起点。',
    chars: ['lumian', 'aurore', 'coi']
  },
  {
    id: 'sea', name: '苏尼亚海 & 狂暴海', shortName: '苏尼亚海', labelPos: 'top', region: '罗思德群岛 / 拜亚姆', x: 526, y: 268, color: '#6ec6ca',
    desc: '海盗将军、冒险家格尔曼·斯帕罗与海上奇遇的舞台。未来号、黄金梦想号、幽蓝复仇者号与黎明号常年穿梭于风暴与迷雾之间。',
    chars: ['alger', 'cattleya', 'danitz', 'edwina', 'bernadette', 'frank', 'tracy']
  },
  {
    id: 'forsaken', name: '神弃之地 · 白银城', shortName: '白银城', labelPos: 'top', region: '巨人王庭 / 混沌海', x: 660, y: 238, color: '#fde047',
    desc: '终年被闪电照亮、怪物横行的绝望之地。科林首席与戴里克在此坚守两千年，直到“愚者”开启了走出黑暗、重见阳光的希望之门。',
    chars: ['derrick', 'colin', 'lovia', 'dante_grisha', 'adam', 'ouroboros', 'amon']
  },
  {
    id: 'south', name: '南大陆 · 拜朗', shortName: '南大陆·拜朗', labelPos: 'top', region: '东拜朗 / 玫瑰学派', x: 300, y: 368, color: '#c58f5a',
    desc: '曾是冥皇萨林格尔统治的古老帝国，如今被北大陆殖民与玫瑰学派放纵派割据，也是欲望母树暗中渗透的重灾区。',
    chars: ['azik', 'salinger', 'sharron', 'maric', 'mtod', 'will']
  },
  {
    id: 'cosmos', name: '星界 & 绯红月球', shortName: '灰雾·源堡', labelPos: 'left', region: '地球屏障之外', x: 604, y: 102, color: '#c084fc',
    desc: '高悬于凡人头顶的终极禁区。灰雾之上的源堡静立于屏障内侧，而罗塞尔与门先生曾在星界深处遭遇旧日污染；堕落母神、欲望母树与宿命之环静静注视着末日屏障。',
    chars: ['mgod', 'mtod', 'coi', 'cw', 'bethel', 'roselle', 'evernight', 'lilith']
  },
  {
    id: 'hornacis', name: '霍纳奇斯山脉主峰', shortName: '霍纳奇斯峰', labelPos: 'bottom', region: '鲁恩北部 · 安提哥努斯遗迹', x: 138, y: 122, color: '#a855f7',
    desc: '安提哥努斯家族千年沉眠之地，“霍纳奇斯……弗雷格拉……”的梦呓回荡于雪峰之上，也是克莱恩接过愚者唯一性的圣地。',
    chars: ['antigonus', 'flegrea', 'klein', 'evernight']
  },
  {
    id: 'giant_court', name: '巨人王庭', shortName: '巨人王庭', labelPos: 'top', region: '神弃之地最东端', x: 786, y: 222, color: '#f59e0b',
    desc: '第二纪巨人王奥尔米尔打造的永恒黄昏宫殿，白银城守望两千年的终点——科林与洛薇雅在此推开光明大门。',
    chars: ['aurmir', 'badheil', 'colin', 'lovia', 'derrick', 'adam']
  },
  {
    id: 'rorsted', name: '罗思德群岛 · 拜亚姆', shortName: '罗思德群岛', labelPos: 'bottom', region: '苏尼亚海西缘', x: 472, y: 314, color: '#0ea5e9',
    desc: '风暴与海神信仰交汇的繁华港口，克莱恩在此执掌「海神权杖」并收编“烈焰”达尼兹为愚者神使。',
    chars: ['klein', 'danitz', 'alger', 'anderson']
  },
  {
    id: 'fog_sea', name: '迷雾海 · 黎明号航路', shortName: '迷雾海', labelPos: 'top', region: '北大陆西侧海域', x: 92, y: 318, color: '#38bdf8',
    desc: '神秘女王贝尔纳黛驾驭「黎明号」孤帆探索百年的未知海域，暗藏罗塞尔原始岛与众多古老海怪传说。',
    chars: ['bernadette', 'cattleya', 'roselle', 'nast']
  },
  {
    id: 'mirror_trier', name: '镜中特里尔与地下墓穴', shortName: '镜中特里尔', labelPos: 'bottom', region: '特里尔地底深层', x: 368, y: 178, color: '#fb7185',
    desc: '现实特里尔的正反镜像与第四纪血皇帝图铎遗留迷宫，汇聚原初魔女、红天使与卢米安小队的生死博弈。',
    chars: ['lumian', 'franca', 'jenna', 'medici', 'alista', 'cheek', 'katarina']
  },
  {
    id: 'western_continent', name: '东大陆 · 源质封锁区', shortName: '东大陆仙境', labelPos: 'top', region: '迷雾屏障以东', x: 822, y: 422, color: '#eab308',
    desc: '被福生玄黄天尊以源堡之力封锁数个纪元的古老故土，封印着九大源质的另一侧真相与末日救赎希望。',
    chars: ['cw', 'ga', 'klein', 'adam']
  },
  {
    id: 'bansy', name: '班西港', shortName: '班西港', labelPos: 'bottom', region: '鲁恩沿海 · 诡异禁忌地标', x: 326, y: 222, color: '#38bdf8',
    desc: '第一部气氛最毛骨悚然的传说港口！每当入夜便严禁外出、流传着吃人旧俗与诡异天气术士的禁忌传闻，暗藏第四纪与红天使余影。',
    chars: ['klein', 'medici', 'alger']
  },
  {
    id: 'moon_city', name: '月城', shortName: '月城', labelPos: 'bottom', region: '神弃之地边缘', x: 622, y: 304, color: '#c4b5fd',
    desc: '神弃之地中与白银城遥遥相对的另一座人类孤城，居民因长期受堕落母神侧污染而普遍畸变，却依然顽强期盼着太阳降临。',
    chars: ['derrick', 'colin', 'klein']
  },
  {
    id: 'northern_three', name: '伦堡 / 费内波特 / 弗萨克三国', shortName: '伦堡·三国', labelPos: 'top', region: '北大陆 · 正神大本营', x: 322, y: 112, color: '#8ab89f',
    desc: '北大陆除鲁恩与因蒂斯外的三大列强：知识与智慧教会庇护的“伦堡”、大地母神主信仰国“费内波特”，以及战神故乡“弗萨克帝国”。',
    chars: ['herabergen', 'lilith', 'badheil']
  },
  {
    id: 'groselle_world', name: '《格罗塞尔游记》书中世界', shortName: '格罗塞尔游记', labelPos: 'bottom', region: '1-68 奇迹之书内部空间', x: 252, y: 278, color: '#f5c876',
    desc: '空想之龙安格尔威德遗留的奇异幻想世界，冻结着巨人、精灵、学者与龙族的古老投影，曾上演跨越千年的命运悲歌。',
    chars: ['ankewelt', 'edwina', 'klein', 'anderson']
  }
];

// ============ 古海图 · 传说妖物与神祇异象图鉴（中世纪边饰铭文） ============
window.WORLD_MAP_MYTHS = [
  {
    id: 'myth_kalvetua', name: '深海巨怪 · 海神卡维图瓦', shortName: '海神卡维图瓦', category: '海洋妖物 / 伪神遗蜕', glyph: '🐍', labelPos: 'bottom',
    region: '苏尼亚海深渊礁域', x: 564, y: 388, color: '#38bdf8', threat: '半神级遗蜕',
    desc: '曾统治罗思德群岛土著信仰的巨型海蛇，临终前吐出蕴含「水手」途径高序列特性的晶块与权杖。格尔曼·斯帕罗借此接管「海神」马甲，奠定了愚者教会的第一片海外基石。',
    chars: ['klein', 'alger', 'danitz']
  },
  {
    id: 'myth_storm', name: '风暴之主 · 狂暴海雷暴神威', shortName: '风暴雷暴眼', category: '正神神威 / 禁海奇观', glyph: '⚡', labelPos: 'bottom',
    region: '狂暴海雷暴漩涡', x: 636, y: 448, color: '#60a5fa', threat: '序列0真神神威',
    desc: '“列奥德罗！”——苏尼亚海与狂暴海交界处的永续雷霆漩涡，传说中是风暴之主执掌三叉戟巡狩海洋的神性显化。任何船只在未经庇佑下贸然闯入，皆会被狂浪与电矛吞没。',
    chars: ['leodero', 'alger', 'klein']
  },
  {
    id: 'myth_flegrea', name: '魔狼弗雷格拉 · 霍纳奇斯古影', shortName: '魔狼弗雷格拉', category: '第二纪古神 / 禁忌传说', glyph: '🐺', labelPos: 'top',
    region: '霍纳奇斯雪峰雾霭', x: 228, y: 74, color: '#c084fc', threat: '古神残影 / 禁忌污染',
    desc: '第二纪统治黑夜与疯狂的毁灭魔狼，曾以“不眠者”与“占卜家”双途径威震大地。纵使祂早已陨落在神战之中，霍纳奇斯的暴雪与梦呓仍残留着那道耸入云端的狰狞狼影。',
    chars: ['flegrea', 'antigonus', 'evernight', 'klein']
  },
  {
    id: 'myth_kraken', name: '迷雾海巨怪与幽灵古船', shortName: '迷雾海巨怪', category: '深海传说 / 航海异象', glyph: '🦑', labelPos: 'top',
    region: '迷雾海西缘暗潮', x: 198, y: 386, color: '#2dd4bf', threat: '未知深海异象',
    desc: '罗盘与海图上被古老制图师以墨线反复警示的未知水域。据神秘女王贝尔纳黛与诸多老水手口述，浓雾中游弋着遮天触手的克拉肯巨妖，以及永远驶向原始岛的幽灵三桅船。',
    chars: ['bernadette', 'roselle', 'nast']
  },
  {
    id: 'myth_phoenix', name: '冥界不死鸟 · 苍白之翼古道', shortName: '冥界不死鸟', category: '古神遗泽 / 亡者图腾', glyph: '🪶', labelPos: 'bottom',
    region: '南大陆幽暗河谷', x: 414, y: 448, color: '#e2c290', threat: '古神死神途径遗泽',
    desc: '雕刻于古老拜朗帝国河谷与石碑上的苍白羽翼图腾，象征第二纪不死鸟始祖格雷嘉莉与后来登临冥皇宝座的萨林格尔。血族、亡灵与拜朗祭司皆视此翼为跨越生死的引路标。',
    chars: ['salinger', 'azik', 'lilith']
  },
  {
    id: 'myth_forsaken_curse', name: '神弃之地 · 永暗雷霆诅咒', shortName: '永暗雷霆诅咒', category: '神战遗痕 / 灾厄天象', glyph: '✝', labelPos: 'bottom',
    region: '神弃之地上空裂隙', x: 680, y: 162, color: '#fde047', threat: '造物主陨落余波',
    desc: '自第三纪远古太阳神陨落之日起，这片大地便失去昼夜交替，唯有刺破浓云的紫金色闪电与暗影潮汐日复一日降临。唯有“太阳”途径与倒吊人先贤的火炬，曾在此照亮人类求生之路。',
    chars: ['adam', 'dante_grisha', 'derrick', 'colin']
  },
  {
    id: 'myth_crimson_moon', name: '绯红之月 · 星空外神凝视', shortName: '绯红之月', category: '星界旧日 / 终极禁忌', glyph: '☾', labelPos: 'bottom',
    region: '星界屏障之外', x: 748, y: 114, color: '#f43f5e', threat: '旧日 / 支柱级污染',
    desc: '凡人抬头即可望见的妖异血月，实则是外神与宇宙污染悬在地球屏障外的冰山一角。绝不可直视、不可诵读、不可推演——越是接近星界真容，理智便越快滑向疯狂与异化。',
    chars: ['mgod', 'mtod', 'coi', 'bethel']
  },
  {
    id: 'myth_eastern_seal', name: '东大陆灰雾 · 天尊源质封锁', shortName: '东大陆源质封印', category: '支柱结界 / 失落故土', glyph: '☯', labelPos: 'top',
    region: '东大陆迷雾边界', x: 750, y: 380, color: '#eab308', threat: '支柱级空间封印',
    desc: '被上古“福生玄黄天尊”以无上伟力与源堡阵纹层层隔绝的神秘东方古陆。数个纪元来北南大陆的航海家无一能穿透金色符箓与灰白迷雾，而那里正封印着关乎末日存亡的其余源质。',
    chars: ['cw', 'ga', 'klein', 'adam']
  }
];

// ============ 宿命对决彩蛋判词 ============
window.DUEL_EASTER_EGGS = [
  { a: 'klein', b: 'amon', text: '“你敢不敢跟我赌一次？”——克莱恩在源堡之巅押上全部人性，逼退了戴单片眼镜的渎神者。' },
  { a: 'lumian', b: 'medici', text: '两代“红祭司”种子在烈焰与阴谋中互相撕咬又彼此利用，梅迪奇笑称这是第四纪以来最有趣的棋局。' },
  { a: 'frank', b: 'mgod', text: '【禁忌推演】弗兰克·李掏出了刚研发的“会生牛肉的绯红蘑菇”，连堕落母神都陷入了短暂的沉默……' },
  { a: 'danitz', b: 'klein', text: '达尼兹在心中疯狂大喊：“狗屎！快跑！”——战斗尚未开始，胜负已在 0.1 秒内决出。' },
  { a: 'dunn', b: 'ince', text: '“我们拯救了廷根。”哪怕 0-08 写下了无数合理的发展，终究也写不出守护者甘愿献出心脏的决绝。' },
  { a: 'susie', b: 'audrey', text: '苏茜摇着尾巴叹了口气：“我只是一只狗……但我还是觉得你最近太容易紧张了。”' },
  { a: 'edwina', b: 'danitz', text: '艾德雯娜冷静地翻开书本：“达尼兹，这道逻辑题做错了，今晚加抄三遍航海笔记。”' },
  { a: 'evernight', b: 'lilith', text: '两位瞒过全界数千年的“老戏骨”相视一笑：这一局根本打不起来，因为她们早就站在同一边。' },
  { a: 'will', b: 'ouroboros', text: '数千年的命运之蛇追猎再度上演！只不过威尔手里这次多了一杯双份奶油冰淇淋。' },
  { a: 'lumian', b: 'cheek', text: '灾祸之城阴阳两面的终极碰撞，毁灭与痛苦的火焰同时吞没了现实与镜像特里尔。' },
  { a: 'klein', b: 'arodes', text: '阿罗德斯瞬间碎出彩虹字迹：“伟大的主人，您谦卑的仆人怎么敢与您为敌？您只需要回答一个小小的社死问题……”' },
  { a: 'lumian', b: 'termiboros', text: '“我才是身体的主人！”——这场在灵魂深处拉锯了一整年的博弈，最终以阿蒙与愚者的连环惊天算计收场。' },
  { a: 'evernight', b: 'badheil', text: '战神自信地呼唤盟友，却在黄昏之中迎来了黑夜与血族始祖酝酿千年的致命背刺。' },
  { a: 'lovia', b: 'derrick', text: '洛薇雅在生命的最后一刻回头望向阳光：“小太阳，替我带着白银城走出去吧。”' }
];
