// ============================================================
// 诡秘之主 × 宿命之环 — 沉浸式扩展数据包
// 含：纪元推演快照 / 双部镜像 / 跨卷伏笔链 / 罗塞尔日记残页 / 分支剧本杀 / 扮演法晋升体系
// ============================================================

// 1. 星图纪元推演快照（1349 → 1360+，7 个关键演进节点）
window.TIMELINE_EPOCHS = [
  {
    id: 0,
    year: '1349年夏',
    title: '廷根初启 · 灰雾之门',
    desc: '周明瑞逆走四步醒于廷根，加入黑荆棘安保公司，并在灰雾之上建立塔罗会；正义与倒吊人最初落座。',
    active: ['klein', 'audrey', 'alger', 'dunn', 'oldneil', 'daly', 'leonard', 'benson', 'melissa', 'azik', 'ince', 'fors', 'xio'],
    fallen: [],
    focus: ['klein', 'dunn', 'audrey', 'alger']
  },
  {
    id: 1,
    year: '1349年秋',
    title: '廷根保卫战 · 守护者之歌',
    desc: '因斯·赞格威尔借 0-08 编排降临之夜，老尼尔失控、队长邓恩掏出心脏，“我们拯救了廷根”成为克莱恩一生的人性之锚。',
    active: ['klein', 'audrey', 'alger', 'dunn', 'oldneil', 'daly', 'leonard', 'benson', 'melissa', 'azik', 'ince', 'fors', 'xio', 'hiddensage'],
    fallen: ['dunn', 'oldneil'],
    focus: ['dunn', 'oldneil', 'ince', 'klein']
  },
  {
    id: 2,
    year: '1350年',
    title: '贝克兰德雾霾与苏尼亚海',
    desc: '格尔曼·斯帕罗扬名狂暴海，塔罗会吸纳月亮与隐者；莎伦、马里奇、达尼兹、艾德雯娜、弗兰克、蕾妮特与苏茜纷纷登场，廷根复仇画上句点。',
    active: [
      'klein', 'audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio',
      'dunn', 'oldneil', 'daly', 'azik', 'sharron', 'maric', 'benson', 'melissa', 'ince',
      'danitz', 'edwina', 'frank', 'susie', 'utravsky', 'reinette', 'hiddensage',
      'arodes', 'trissy', 'tracy', 'katarina'
    ],
    fallen: ['dunn', 'oldneil', 'daly', 'ince'],
    focus: ['klein', 'danitz', 'daly', 'ince']
  },
  {
    id: 3,
    year: '1351年',
    title: '贝城大战与神弃之地启程',
    desc: '罗塞尔日记真相与大地母神身份震撼揭晓；门先生伯特利以“不要救我”化作星界绝唱；阿蒙、亚当、乌洛琉斯与黑夜女神全面落子。',
    active: [
      'klein', 'audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio',
      'dunn', 'oldneil', 'daly', 'azik', 'sharron', 'maric', 'benson', 'melissa', 'ince',
      'danitz', 'edwina', 'frank', 'susie', 'utravsky', 'reinette', 'hiddensage',
      'colin', 'will', 'pallez', 'bernadette', 'roselle', 'lilith', 'adam', 'amon', 'ouroboros', 'bethel', 'arianna', 'evernight', 'leodero', 'aucuses', 'herabergen',
      'arodes', 'trissy', 'tracy', 'katarina', 'lovia', 'badheil', 'stiano', 'salinger'
    ],
    fallen: ['dunn', 'oldneil', 'daly', 'ince', 'bethel', 'trissy', 'badheil', 'salinger'],
    focus: ['bethel', 'lilith', 'roselle', 'evernight']
  },
  {
    id: 4,
    year: '1352年',
    title: '源堡成神 · 漫长沉睡',
    desc: '巨人王庭破晓之际科林首席微笑陨落；克莱恩击败查拉图、在源堡以“人性”胜过阿蒙，晋升序列0“愚者”后与天尊展开漫长沉睡拉锯。',
    active: [
      'klein', 'audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio',
      'dunn', 'oldneil', 'daly', 'azik', 'sharron', 'maric', 'benson', 'melissa', 'ince',
      'danitz', 'edwina', 'frank', 'susie', 'utravsky', 'reinette', 'hiddensage',
      'colin', 'will', 'pallez', 'bernadette', 'roselle', 'lilith', 'adam', 'amon', 'ouroboros', 'bethel', 'arianna', 'evernight', 'leodero', 'aucuses', 'herabergen',
      'zaratul', 'dante_grisha', 'cw',
      'arodes', 'trissy', 'tracy', 'katarina', 'lovia', 'badheil', 'stiano', 'salinger'
    ],
    fallen: ['dunn', 'oldneil', 'daly', 'ince', 'bethel', 'colin', 'dante_grisha', 'trissy', 'badheil', 'salinger', 'lovia'],
    focus: ['klein', 'amon', 'cw', 'colin']
  },
  {
    id: 5,
    year: '1358年',
    title: '科尔杜循环 · 特里尔绯红点亮',
    desc: '六年过去，右侧特里尔绯红星团轰然亮起！奥萝尔陨落留下残魂，卢米安背负双途径踏入歌剧与地下墓穴；塔罗会伸出金色丝线指引新一代小队。',
    active: [
      'klein', 'audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio',
      'dunn', 'oldneil', 'daly', 'azik', 'sharron', 'maric', 'benson', 'melissa', 'ince',
      'danitz', 'edwina', 'frank', 'susie', 'utravsky', 'reinette', 'hiddensage',
      'colin', 'will', 'pallez', 'bernadette', 'roselle', 'lilith', 'adam', 'amon', 'ouroboros', 'bethel', 'arianna', 'evernight', 'leodero', 'aucuses', 'herabergen',
      'zaratul', 'dante_grisha', 'cw',
      'lumian', 'aurore', 'franca', 'jenna', 'anthony', 'ludwig', 'gandalf', 'medici', 'alista', 'cheek', 'coi',
      'arodes', 'trissy', 'tracy', 'katarina', 'lovia', 'badheil', 'stiano', 'salinger',
      'termiboros', 'loki', 'gardner', 'lugano'
    ],
    fallen: ['dunn', 'oldneil', 'daly', 'ince', 'bethel', 'colin', 'dante_grisha', 'aurore', 'trissy', 'badheil', 'salinger', 'lovia'],
    focus: ['lumian', 'aurore', 'franca', 'jenna', 'fors', 'coi']
  },
  {
    id: 6,
    year: '1360年+',
    title: '梦境复苏 · 灾祸与外神终局',
    desc: '80 位星辰全部落位：特里尔小队与塔罗会唤醒支柱级“诡秘之主”，堕落母神与欲望母树逼近地球，宿命之环触发荒诞平衡，从第一纪双支柱到第五纪新生神系完整闭环。',
    active: [
      'klein', 'audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio',
      'dunn', 'oldneil', 'daly', 'azik', 'sharron', 'maric', 'benson', 'melissa', 'ince',
      'danitz', 'edwina', 'frank', 'susie', 'utravsky', 'reinette', 'hiddensage',
      'colin', 'will', 'pallez', 'bernadette', 'roselle', 'lilith', 'adam', 'amon', 'ouroboros', 'bethel', 'arianna', 'evernight', 'leodero', 'aucuses', 'herabergen',
      'zaratul', 'dante_grisha', 'cw',
      'lumian', 'aurore', 'franca', 'jenna', 'anthony', 'ludwig', 'gandalf', 'medici', 'alista', 'cheek', 'coi',
      'arodes', 'trissy', 'tracy', 'katarina', 'lovia', 'badheil', 'stiano', 'salinger',
      'termiboros', 'loki', 'gardner', 'lugano',
      'mgod', 'mtod',
      'ga', 'true_creator', 'solomon', 'trunsoest', 'antigonus', 'anderson', 'george3', 'aurmir', 'flegrea', 'ankewelt', 'soniathrym', 'nast'
    ],
    fallen: ['dunn', 'oldneil', 'daly', 'ince', 'bethel', 'colin', 'dante_grisha', 'aurore', 'adam', 'cheek', 'leodero', 'aucuses', 'hiddensage', 'trissy', 'badheil', 'salinger', 'lovia', 'termiboros', 'loki', 'gardner', 'solomon', 'trunsoest', 'george3', 'aurmir', 'flegrea', 'ankewelt', 'soniathrym'],
    focus: ['klein', 'lumian', 'mgod', 'mtod', 'coi', 'adam']
  }
];

// 2. 双部叙事架构镜像对照（6 组）
window.BOOK_MIRRORS = [
  {
    dimension: '主角底色与驱动力',
    book1: '克莱恩 · 谨慎克制的现代青年。从“回家”出发，在一次次守护平凡人的过程中甘愿背负神性疯狂，以人性为锚。',
    book2: '卢米安 · 锋利跳脱的流浪少年。从“复活姐姐奥萝尔”的执念出发，在泥泞与宿命闭环中燃烧自己撕开出口。'
  },
  {
    dimension: '时代美学与城市气质',
    book1: '维多利亚蒸汽朋克（鲁恩 / 贝克兰德）：煤气灯、大雾霾、绅士礼帽、哥特尖塔与工业暗影。',
    book2: '法兰西美好年代（因蒂斯 / 特里尔）：歌剧院、地下墓穴、萨瓦党街头、绯红天鹅绒与黄铜宿命轮盘。'
  },
  {
    dimension: '塔罗会组织形态',
    book1: '灰雾之上的初创结社：克莱恩端坐愚者首席，以“神明威仪”凝聚初代大阿卡那彼此守望。',
    book2: '成熟运转的地下隐秘网络：佛尔思、休、奥黛丽化作幕后天使导师，通过小阿卡那（权杖七/圣杯七/宝剑四）栽培新生代。'
  },
  {
    dimension: '核心超凡途径主题',
    book1: '源堡三途径（占卜家 / 错误 / 门）：强调诡谲、欺瞒、空间切换与“以假乱真”的智力博弈。',
    book2: '灾祸之城 × 宿命之环（猎人 / 魔女 / 舞蹈家）：强调火焰阴谋、痛苦欢愉、镜中世界与“破环求生”的宿命抗争。'
  },
  {
    dimension: '对抗威胁的层级',
    book1: '从 0-08、邪神降临逐步攀升至阿蒙、亚当与原初天尊意志——重在“地球内部的位阶洗牌”。',
    book2: '开篇即直面外神恩赐与时间循环，终局直击堕落母神、欲望母树与宿命之环入侵——重在“星空压境的生存博弈”。'
  },
  {
    dimension: '情感结构与群像温度',
    book1: '孤狼式潜行：靠马甲独行天下，把最柔软的思念留给班森、梅丽莎、廷根与阿兹克信笺。',
    book2: '共生式小队：卢米安、芙兰卡、简娜、安东尼与路德维希抱团扎根市井，在互相吐槽与牺牲里抵御疯狂。'
  }
];

// 3. 跨卷神级伏笔回收链（7 条）
window.FORESHADOW_CHAINS = [
  {
    title: '大地母神的千年身份调包计',
    tag: '第一部神级反转',
    plant: '早在第一卷血族少爷埃姆林出场时，丰收教堂神父与血族“救世主”预言便反复暗示月亮途径的异常缺位。',
    payoff: '1351年神战高潮揭晓：慈祥的大地母神欧弥贝拉早已陨落，如今高坐神位的正是“血族始祖”莉莉丝，瞒过了战神与整个世界两千年。',
    chars: ['lilith', 'emlyn', 'evernight', 'utravsky']
  },
  {
    title: '穿越者“悬茧”与源堡的真正算计',
    tag: '双部总纲伏笔',
    plant: '克莱恩、罗塞尔、黑夜女神乃至第二部的卷毛狒狒研究会成员都以为自己是“幸运的穿越者”，各自在不同时代醒来。',
    payoff: '悬茧其实是原初福生玄黄天尊留下的复活后手，每位穿越者都曾被寄予“成为新诡秘载体”的宿命；直至第二部终局克莱恩彻底完成压制与融合。',
    chars: ['cw', 'klein', 'roselle', 'evernight', 'gandalf']
  },
  {
    title: '亚当与真实造物主的“合理合体”',
    tag: '跨越两千年的剧本',
    plant: '第三纪远古太阳神遭三大天使背刺陨落，救赎蔷薇创立者“暗天使”萨斯利尔与银白羽毛笔“0-08”始终若即若离。',
    payoff: '亚当（神性面）与真实造物主（人性/疯狂面）本就是一体两面，在巨人王庭回收暗天使遗产后融为半个“上帝”，并在第二部终局迎来极具争议的清算落幕。',
    chars: ['adam', 'dante_grisha', 'ince', 'leodero', 'aucuses']
  },
  {
    title: '科尔杜村时间循环与“舞蹈家”恩赐',
    tag: '第二部开篇大谜题',
    plant: '科尔杜村的日复一日看似只是邪教献祭异常，卢米安体内同时潜藏的“外神恩赐”与姐姐的怪异举止充满违和感。',
    payoff: '整个村落是星空外神“宿命之环”与多方高阶博弈交汇的试验场；奥萝尔的残魂成为卢米安对抗疯狂的锚，也拉开了破环之旅的序幕。',
    chars: ['lumian', 'aurore', 'coi']
  },
  {
    title: '第四纪血皇帝图铎的地下特里尔暗手',
    tag: '跨卷历史回响',
    plant: '第一部历史文献多次提到第四纪“四皇之战”与被吞噬的战争天使梅迪奇三魂一体恶灵。',
    payoff: '特里尔地下的庞大第四纪墓穴与镜像世界竟完整保留着血皇帝的复活后手与灾祸之城通道，直接牵动卢米安、梅迪奇与原初魔女的终局争锋。',
    chars: ['alista', 'medici', 'cheek', 'lumian']
  },
  {
    title: '门先生每逢满月的“救我……不要救我”',
    tag: '最悲壮的星空伏笔',
    plant: '佛尔思自晋升“学徒”起便被满月之夜凄厉的呓语折磨，所有人都以为那是企图降临的恐怖邪神。',
    payoff: '真相却是第四纪传奇伯特利·亚伯拉罕被堕落母神污染后，仍在崩溃边缘拼命阻止后人把自己拉回地球，最终用自我陨落守住底线。',
    chars: ['bethel', 'fors', 'amon', 'mgod']
  },
  {
    title: '罗塞尔大帝的“月球禁忌”与黑皇帝假眠',
    tag: '星空危机首曝',
    plant: '日记中一向洒脱搞怪的黄涛大帝在晚年文字陡然变得阴郁惶恐，甚至不惜冒极大风险转途径建造黑皇帝陵墓。',
    payoff: '他曾独自登上绯红月球直视星空支柱“堕落母神”并遭到无法逆转的污染，不得不借陵墓沉眠等待克莱恩与末日决战的到来。',
    chars: ['roselle', 'bernadette', 'mgod', 'klein']
  }
];

// 4. 六页散落的罗塞尔中文日记残页（藏于 6 个视图角落）
window.ROSELLE_DIARIES = [
  {
    id: 'd1',
    view: 'graph',
    posLabel: '关系星图右上角',
    date: '1145年4月12日',
    title: '残页Ⅰ · 穿越者第一条铁律',
    text: '“老天爷，这个世界没有Wi-Fi没有火锅也就算了，居然还真有超凡魔药！幸好我小时候背过几首古诗、也记得蒸汽机怎么改良——先把名声搞起来，记住了，用中文写日记绝对没人看得懂吧？哈哈哈！”'
  },
  {
    id: 'd2',
    view: 'map',
    posLabel: '世界海图右下角',
    date: '1162年9月3日',
    title: '残页Ⅱ · 塔罗牌的诞生',
    text: '“无聊之余把地球的22张大阿卡那画了出来，结果顺手拿去吹牛装神秘，竟然真的唬住了一群密修会的老古董。希望以后别有哪个倒霉老乡真拿着我这套牌开什么神秘集会，那画面太美……”'
  },
  {
    id: 'd3',
    view: 'table',
    posLabel: '青铜长桌角落',
    date: '1171年11月19日',
    title: '残页Ⅲ · 扮演法真谛',
    text: '“终于摸透了魔药消化的核心：魔药名称不是装饰，而是钥匙！你得真正去‘扮演’它，同时又得时刻提醒自己只是在扮演——别入戏太深忘了自己是谁。”'
  },
  {
    id: 'd4',
    view: 'chronicles',
    posLabel: '大事记页边',
    date: '1184年2月8日',
    title: '残页Ⅳ · 查拉图与阿蒙',
    text: '“密修会的老头子眼神越来越不对劲了，而且我最近在街角总看见一个戴单片眼镜的青年冲我笑……见鬼，为什么我总觉得他像是在盯着我兜里的什么东西？还是赶紧写信让贝尔纳黛离远点吧。”'
  },
  {
    id: 'd5',
    view: 'atlas',
    posLabel: '典籍页角',
    date: '1192年7月27日',
    title: '残页Ⅴ · 魔女的滋味',
    text: '“唉，年轻气盛总犯错……话又说回来，魔女的滋味真不错啊！（这段以后绝对不能让贝尔纳黛看到，不然她非得把我的日记本烧成灰不可。）”'
  },
  {
    id: 'd6',
    view: 'gallery',
    posLabel: '图鉴右下角',
    date: '1198年冬 · 绝笔残页',
    title: '残页Ⅵ · 不要直视月球',
    text: '“我上去了……我看到了那轮绯红的月亮背后真正有什么东西在注视着地球。完了，我被污染了。后来人，如果你读懂了这页中文——别急着复活我，替我抱抱贝尔纳黛，等末日真正来临吧。”'
  }
];

// 5. 两部互动分支文字推理剧本杀
window.INTERACTIVE_STORIES = [
  {
    id: 'tingen_mist',
    title: '《廷根夜雾 · 0-08 的注视》',
    tag: '第一部 · 推理剧本',
    role: '扮演：克莱恩·莫雷蒂（序列9 占卜家）',
    intro: '1349年秋，廷根的煤气灯被大雾吞没。老尼尔最近总是独自留在资料室，而黑荆棘安保公司门外的每一场“巧合”，都像是被无形羽毛笔悄悄写就……',
    nodes: {
      start: {
        speaker: '廷根黑荆棘安保公司 · 深夜',
        text: '你注意到老尼尔的袖口沾着奇怪的暗红蜡油，同时案头有一封没有邮戳的委托信，指向“安提哥努斯家族笔记”。你的第一反应是？',
        choices: [
          { label: '立刻用灵摆占卜“委托信是否伴随危险”', next: 'divine', xp: 10, sanity: 0 },
          { label: '不动声色地跟上老尼尔，偷看他的地下仪式', next: 'spy_neil', xp: 10, sanity: -8 },
          { label: '先向邓恩队长汇报所有反常巧合', next: 'report_dunn', xp: 12, sanity: 0 }
        ]
      },
      divine: {
        speaker: '灵性之摆 · 顺时针急旋',
        text: '黄水晶吊坠疯狂转动，预示着极高危险与“暗处有一支笔正在写字”。耳畔忽然飘来一阵诱人的低语，仿佛邀请你翻开禁忌知识……',
        choices: [
          { label: '默念“愚者”尊名稳固灵性，转向调查巧合源头', next: 'clue_pen', xp: 16, sanity: 4 },
          { label: '冒险继续占卜低语的主人是谁', next: 'bad_whisper', xp: 5, sanity: -26 }
        ]
      },
      spy_neil: {
        speaker: '廷根地下密室 · 腥红烛火',
        text: '你听见老尼尔呜咽着呼唤早逝妻子的名字，空气中弥漫着隐匿贤者的疯意！与此同时，你眼角瞥见门外地上散落着几行“恰好”被风吹来的报纸碎片。',
        choices: [
          { label: '冲进去打断仪式，把真相喊醒老尼尔', next: 'report_dunn', xp: 12, sanity: -6 },
          { label: '强忍恐惧记下那些“过于巧合”的线索，赶回公司找队长', next: 'clue_pen', xp: 16, sanity: -4 }
        ]
      },
      report_dunn: {
        speaker: '邓恩·史密斯 · 灰眸微沉',
        text: '队长摩挲着咖啡杯，轻轻叹息：“我最近……又忘了些事情。但如果真有人在暗中编织悲剧，我们必须先守住圣赛琳娜的骨灰。”警钟已在雾夜敲响，梅高欧丝的腹中传来令人窒息的心跳！',
        choices: [
          { label: '协助队长布置圣赛琳娜骨灰防线，死守廷根', next: 'end_guardian', xp: 24, sanity: -6 },
          { label: '把所有“巧合”串联成线，大声揭破 0-08 的注视', next: 'end_pen', xp: 28, sanity: 2 }
        ]
      },
      clue_pen: {
        speaker: '灵视顿悟 · 羽毛笔虚影',
        text: '你终于看清了可怕的逻辑：每一次看似偶然的错过、每一份恰到好处的报告，都指向叛徒因斯·赞格威尔与 0-08！此刻雾夜中梅高欧丝已踏入公司大门。',
        choices: [
          { label: '与邓恩并肩燃尽最后一缕灵性，护住全城百姓', next: 'end_guardian', xp: 26, sanity: -4 },
          { label: '在灰雾之上记录“因斯·赞格威尔”，为未来留存复仇火种', next: 'end_pen', xp: 30, sanity: 5 }
        ]
      },
      bad_whisper: {
        ending: true,
        title: '结局 · 坠入低语的窥秘者',
        text: '你直视了不该直视的源头，无数晦涩的知识如潮水般刺穿理智。在陷入疯狂的最后一秒，你仿佛看见一位戴单片眼镜的身影在黑暗中轻轻鼓掌……',
        chars: ['oldneil', 'hiddensage', 'amon']
      },
      end_guardian: {
        ending: true,
        title: '结局 · “我们拯救了廷根”',
        text: '邪神子嗣的降临被硬生生终止，而队长微笑着倒在晨曦前的微风里。你在墓碑前悄悄摘下礼帽，终于懂得扮演与守护真正的重量。',
        chars: ['dunn', 'daly', 'klein', 'leonard']
      },
      end_pen: {
        ending: true,
        title: '真结局 · 看穿剧本的愚者',
        text: '虽然廷根的悲剧难以完全逆转，但你比原定的命运更早牢牢记住了“因斯·赞格威尔”与那支染血羽毛笔。这笔账，终将在贝克兰德的夜色里连本带利讨还！',
        chars: ['klein', 'ince', 'adam', 'dunn']
      }
    }
  },
  {
    id: 'cordu_loop',
    title: '《科尔杜村 · 第七次循环》',
    tag: '第二部 · 宿命剧本',
    role: '扮演：卢米安·李（猎人 / 舞蹈家）',
    intro: '太阳第七次落山，广场上的篝火却准时退回到了昨天的模样。姐姐奥萝尔的手心渐渐变得冰凉，你口袋里多出一枚刻着无限圆环的诡异符号……',
    nodes: {
      start: {
        speaker: '科尔杜村 · 傍晚的麦田',
        text: '村里的钟声又敲了十二下，所有村民都重复着昨晚完全相同的笑容。唯有你还保留着上一次死亡时的剧痛记忆。你决定先查哪一处？',
        choices: [
          { label: '翻找姐姐奥萝尔书桌暗格里的现代中文笔记', next: 'diary_clue', xp: 12, sanity: 0 },
          { label: '潜入广场地窖，追踪吟唱“必然之环”的邪教祭司', next: 'altar', xp: 12, sanity: -6 },
          { label: '故意制造一场违背日常节奏的骚乱，观察谁会“修正”它', next: 'provoke', xp: 14, sanity: -4 }
        ]
      },
      diary_clue: {
        speaker: '奥萝尔的残破笔记本',
        text: '泛黄纸页上用熟悉而颤抖的字迹写着：“小卢，如果你还能看到这页，说明我的灵性已经被锁定了……真正的漏洞在‘外来者’与‘宿命闭环’之间，别硬拼，活下去！”',
        choices: [
          { label: '顺着日记的线索，直奔祭坛核心破坏锚点', next: 'final_choice', xp: 18, sanity: -4 },
          { label: '再也不想失去姐姐，宁愿永远停留在今天这个温柔的循环里', next: 'end_stay', xp: 8, sanity: -15 }
        ]
      },
      altar: {
        speaker: '地底暗室 · 黄金与绯红的圆环',
        text: '一道模糊的古老阴影在祭坛上空旋转，你体内的“舞蹈家”恩赐本能地产生共鸣——只要再往前一步，你既可能掌控这股力量，也可能被永远锁进环中。',
        choices: [
          { label: '用猎人的火焰与陷阱强行炸断外围仪式线', next: 'final_choice', xp: 18, sanity: -6 },
          { label: '借共鸣反推力量源头，硬抗低语吞下双途径火种', next: 'end_dual', xp: 28, sanity: -10 }
        ]
      },
      provoke: {
        speaker: '挑衅者直觉 · 裂开的街角',
        text: '当你把火把扔进酒馆招牌的瞬间，整条街的影子竟然像倒放胶片一样抖动了一下！原来“必然”最害怕的，是彻底失控的变量！',
        choices: [
          { label: '趁时间线松动，带着奥萝尔的残魂冲向仪式中心', next: 'final_choice', xp: 20, sanity: -2 },
          { label: '用狂笑点燃宿命之环，强行在崩塌里唤醒双途径', next: 'end_dual', xp: 28, sanity: -8 }
        ]
      },
      final_choice: {
        speaker: '科尔杜村废墟 · 破晓前夕',
        text: '循环终于出现了一道刺目的裂纹！远处特里尔的方向亮起一盏属于“魔术师”的星光之门。你紧紧攥住姐姐留下的残魂，做出了决定——',
        choices: [
          { label: '撕开闭环踏往特里尔，誓要让奥萝尔重新睁开眼睛', next: 'end_trier', xp: 28, sanity: 4 },
          { label: '以双途径疯狂共鸣强留一点希望火种，迎接未知命运', next: 'end_dual', xp: 30, sanity: -6 }
        ]
      },
      end_stay: {
        ending: true,
        title: '结局 · 温柔的永恒囚笼',
        text: '你轻轻抱住微笑的姐姐，放弃了明天。钟声再次响起，科尔杜村永远停留在了那个金色的傍晚——只是再也没有人记得，外面的世界正等待着破晓。',
        chars: ['aurore', 'lumian', 'coi']
      },
      end_trier: {
        ending: true,
        title: '结局 · 踏出废墟的猎人',
        text: '火光吞没了沉睡的村庄，你背负着唯一的执念走入特里尔璀璨的夜幕。在那里，芙兰卡、简娜与一位爱拖稿的“魔术师”大天使正等着改写你的命运。',
        chars: ['lumian', 'franca', 'jenna', 'fors']
      },
      end_dual: {
        ending: true,
        title: '真结局 · 命运闭环中的变量',
        text: '猎人的烈焰与宿命之环的银光在你体内碰撞交融！哪怕前路直指灾祸之城与外神注视，你也已经从“环中人”蜕变成了敢于掀翻棋盘的破局者。',
        chars: ['lumian', 'coi', 'medici', 'aurore']
      }
    }
  },
  {
    id: 'backlund_smog',
    title: '《贝克兰德大雾霾 · 烟囱与阴影》',
    tag: '第一部 · 雾都剧本',
    role: '扮演：夏洛克·莫里亚蒂（魔术师 / 无面人）',
    intro: '1349 年冬，泛着淡黄毒意的浓雾淹没了贝克兰德东区。黑夜的钟声仿佛被棉絮捂住，你收到一张没有署名的便条：“别看烟囱，看地面上倒影的方向。”',
    nodes: {
      start: {
        speaker: '明斯克街 15 号 · 煤气灯下',
        text: '窗外传来断断续续的咳嗽声与远处急促的马蹄声。灵视之中，东区上空盘旋着一片令人作呕的猩红与灰暗。你决定先从哪条线索切入？',
        choices: [
          { label: '戴上猎鹿帽，潜入工厂区的排污暗渠追踪血腥气息', next: 'factory', xp: 12, sanity: -4 },
          { label: '前往圣赛缪尔教堂暗中联络老熟人，核对教区异常报告', next: 'church_clue', xp: 12, sanity: 2 },
          { label: '取出灵摆，逆走四步向灰雾之上请求一缕启示', next: 'gray_divine', xp: 14, sanity: -2 }
        ]
      },
      factory: {
        speaker: '东区钢铁厂 · 腐臭的雾气',
        text: '你在一座废弃仓库里撞见了身穿黑袍的极光会狂信徒，地面上刻画着扭曲的祭坛纹路。阴影之中，一双冷漠而疯狂的眼睛正透过雾气打量着这里……',
        choices: [
          { label: '点燃火柴切换空气子弹与纸人替身，强行打断仪式', next: 'climax', xp: 18, sanity: -6 },
          { label: '冷静退回暗处记下王室贵族马车的徽记，等待时机揭发', next: 'end_expose', xp: 24, sanity: 0 }
        ]
      },
      church_clue: {
        speaker: '圣赛缪尔教堂 · 忏悔室侧廊',
        text: '伦纳德压低声音告诉你：“值夜者刚刚封锁了两条街道，但真正的幕后推手似乎牵涉到极高的存在……”你脑海中忽然闪过一支染血的羽毛笔。',
        choices: [
          { label: '与他联手追查黑夜与王室的暗线，直指真相核心', next: 'climax', xp: 18, sanity: -2 },
          { label: '将线索悄然转交给奥黛丽与正义途径，借贵族议会之手施压', next: 'end_expose', xp: 24, sanity: 4 }
        ]
      },
      gray_divine: {
        speaker: '灰雾之上 · 古老青铜长桌',
        text: '占卜画面支离破碎：一只戴着单片眼镜的手在暗中拨动指针，而贝克兰德东区的千百个家庭正在无声的毒雾里熄灭灯火。你握紧了手中的黑铁卷烟盒。',
        choices: [
          { label: '记住每一张冰冷的脸庞，誓要亲手烧尽这座城市的肮脏交易', next: 'end_burn', xp: 26, sanity: -8 },
          { label: '稳住心神收集证据，赶回现实尽可能救下街边的普通人', next: 'climax', xp: 18, sanity: 2 }
        ]
      },
      climax: {
        speaker: '贝克兰德桥头 · 黎明前的黄雾',
        text: '毒雾渐渐稀薄，无数盏昏黄的煤气灯重新亮起。真正的罪魁祸首隐没在王室与教会的高墙之后，而你正站在无声的十字路口——',
        choices: [
          { label: '默默站在人群边缘，替逝者记住那场被掩盖的冬天', next: 'end_witness', xp: 22, sanity: 2 },
          { label: '化作烈焰与报复的幽灵，在黑夜里向幕后黑手递出请柬', next: 'end_burn', xp: 28, sanity: -6 },
          { label: '借塔罗会与报纸之笔，将肮脏的内幕一点点推向日光', next: 'end_expose', xp: 26, sanity: 4 }
        ]
      },
      end_witness: {
        ending: true,
        title: '结局 · 雾中的守望者',
        text: '你救下了十几条素不相识的生命，也永远记住了大雾霾里每一声绝望的呼喊。那天之后，“扮演”不再只是魔药规则，而成了你守护人性的底线。',
        chars: ['klein', 'leonard', 'benson', 'melissa']
      },
      end_burn: {
        ending: true,
        title: '结局 · 灰烬里的复仇剧',
        text: '暗巷里的煤气灯噼啪作响，数名参与交易的密修会与王室爪牙再也没能见到第二天的太阳。贝克兰德的夜色里，从此流传起“无面复仇者”的传说。',
        chars: ['klein', 'trissy', 'ince', 'zaratul']
      },
      end_expose: {
        ending: true,
        title: '真结局 · 撕开幕布的光',
        text: '借助塔罗会“正义”的贵族渠道与多方情报，你把原本注定彻底沉寂的阴谋撕开了一道刺眼的裂口。历史车轮虽沉重，却终究因你偏转了一寸。',
        chars: ['klein', 'audrey', 'xio', 'fors']
      }
    }
  },
  {
    id: 'trier_mirror',
    title: '《特里尔镜中歌剧 · 欢愉与破镜》',
    tag: '第二部 · 镜城剧本',
    role: '扮演：芙兰卡 / 简娜（魔女途径双姝）',
    intro: '美好年代的特里尔灯火通明，歌剧院后台却传来诡异的玻璃碎裂声。镜子里的“你”没有模仿你的动作，反而微微勾起嘴角，轻轻敲了三下镜面……',
    nodes: {
      start: {
        speaker: '特里尔歌剧院 · 后台化妆镜',
        text: '天鹅绒幕布外掌声雷动，化妆间的煤气灯却骤然泛起幽紫微光。镜中世界的入口在涟漪中缓缓浮现，空气里弥漫着欢愉与致命的寒意。你的选择是？',
        choices: [
          { label: '与同伴背靠背跃入镜面，查清是谁在暗中篡改剧目', next: 'mirror_hall', xp: 12, sanity: -4 },
          { label: '立刻用黑焰封锁化妆室，顺着蛛丝追踪幕后的魔女教派', next: 'silk_trail', xp: 14, sanity: -2 },
          { label: '假装沉溺于镜中赞美，试探对方到底想套取哪份情报', next: 'whisper_trap', xp: 12, sanity: -8 }
        ]
      },
      mirror_hall: {
        speaker: '镜中特里尔 · 倒悬的穹顶',
        text: '这里的街道与现实完全相反，无数盏倒悬的吊灯闪烁着病态的艳丽。远处走来一位戴着轻纱、气息深不可测的古老身影——镜中世界从来不是游乐场！',
        choices: [
          { label: '握紧同伴的手，用燃烧的恨意与勇气劈开镜像通道', next: 'finale', xp: 18, sanity: 2 },
          { label: '独自停留在华丽的镜宫深处，试图窥探原初魔女的秘密', next: 'end_trapped', xp: 14, sanity: -16 }
        ]
      },
      silk_trail: {
        speaker: '地下回廊 · 蛛丝与冰霜',
        text: '你斩断了数根几乎透明的魔女蛛丝，却发现线头竟然系在歌剧首席女伶的剧本封面上——上面密密麻麻写满了关于“第四纪血皇帝”的注脚！',
        choices: [
          { label: '焚毁污染剧本，带着核心线索奔赴地下墓穴与同伴汇合', next: 'finale', xp: 18, sanity: 0 },
          { label: '用镜面反射逆向诅咒，让幕后操纵者反噬其中', next: 'end_shatter', xp: 26, sanity: -6 }
        ]
      },
      whisper_trap: {
        speaker: '碎镜低语 · 欢愉与绝望之界',
        text: '镜中的“自己”轻声笑道：“何必苦苦挣扎呢？在镜子另一边，痛苦、衰老与离别都不存在……”耳畔传来同伴急促而焦虑的呼唤！',
        choices: [
          { label: '狠狠咬破舌尖，借现实里那份鲜活的羁绊震碎幻象', next: 'end_bond', xp: 28, sanity: 6 },
          { label: '指尖不受控制地贴向冰冷的镜面', next: 'end_trapped', xp: 10, sanity: -18 }
        ]
      },
      finale: {
        speaker: '镜与现实的裂隙 · 终幕谢礼',
        text: '剧场穹顶开始震颤，现实的钟声穿透了扭曲的回声。你只剩最后一个呼吸的时间来决定这场镜中歌剧的落幕方式——',
        choices: [
          { label: '引爆黑焰与寒冰，彻底震碎这座充满陷阱的镜面大厅', next: 'end_shatter', xp: 26, sanity: -4 },
          { label: '牵起彼此的手跃出裂隙，绝不让任何一人留在黑暗里', next: 'end_bond', xp: 28, sanity: 6 }
        ]
      },
      end_shatter: {
        ending: true,
        title: '结局 · 破镜而出的黑焰',
        text: '漫天玻璃碎屑化作璀璨的银雨！你们联手掀翻了魔女教派精心布置的剧场陷阱，特里尔的夜幕下，从此少了一处噬人的牢笼。',
        chars: ['franca', 'jenna', 'katarina', 'cheek']
      },
      end_trapped: {
        ending: true,
        title: '结局 · 永恒谢幕的倒影',
        text: '台上的演出永不落幕，而现实中的化妆间只剩下一面异常明亮的落地镜。路过的剧场侍者偶尔会听见，镜子里传来轻轻的叹息声。',
        chars: ['jenna', 'cheek', 'trissy']
      },
      end_bond: {
        ending: true,
        title: '真结局 · 现实里的温度',
        text: '比起镜中虚幻的完美与永生，身旁同伴鲜活而炽热的体温才是对抗灾祸与疯狂最好的锚点。走出歌剧院的那一刻，特里尔的晚风格外温柔。',
        chars: ['franca', 'jenna', 'lumian', 'anthony']
      }
    }
  }
];

// 6. 全站扮演法晋升职业体系（6 大途径，序列 9 → 0）
window.BEYONDER_CAREER = {
  pathways: {
    fool: {
      name: '占卜家（愚者）',
      color: '#d4af37',
      seqs: ['占卜家', '小丑', '魔术师', '无面人', '秘偶大师', '诡法师', '古代学者', '奇迹师', '诡秘侍者', '愚者']
    },
    hunter: {
      name: '猎人（红祭司）',
      color: '#e05263',
      seqs: ['猎人', '挑衅者', '纵火家', '阴谋家', '收割者', '铁血骑士', '战争主教', '天气术士', '征服者', '红祭司']
    },
    witch: {
      name: '刺客（魔女）',
      color: '#c084fc',
      seqs: ['刺客', '教唆者', '女巫', '欢愉魔女', '痛苦魔女', '绝望魔女', '不老魔女', '灾难魔女', '末日魔女', '魔女']
    },
    visionary: {
      name: '观众（空想家）',
      color: '#8ab89f',
      seqs: ['观众', '读心者', '心理医生', '催眠师', '梦境行者', '操纵师', '织梦人', '洞察者', '作家', '空想家']
    },
    door: {
      name: '学徒（门）',
      color: '#6ec6ca',
      seqs: ['学徒', '戏法大师', '占星人', '记录官', '旅行家', '秘法师', '漫游者', '旅法师', '星之钥', '门']
    },
    error: {
      name: '偷盗者（错误）',
      color: '#fbbf24',
      seqs: ['偷盗者', '诈骗师', '解密学者', '盗火人', '窃梦家', '寄生者', '欺瞒导师', '命运木马', '时之虫', '错误']
    }
  },
  rituals: [
    {
      prompt: '魔药已经彻底消化！晋升仪式即将开启，但你忽然察觉暗处有另一道陌生的注视锁定了祭坛，你将如何锚定人性？',
      options: [
        { label: '默念家人与同伴的姓名，借日常烟火气息稳固灵性', ok: true, note: '你守住了自我，魔药化作温润的星光融入血脉！' },
        { label: '彻底放开理智迎合低语，祈求更快的力量暴涨', ok: false, note: '疯狂几乎吞噬你，好在灰雾护住了最后一丝清明。再试试吧！' }
      ]
    },
    {
      prompt: '你在星界灵视中看见两个一模一样的自己同时伸出手，真正的晋升密钥只藏在其中一方手里，你会选择？',
      options: [
        { label: '选择那个承认自己会害怕、会犯错、却依然选择前行的“我”', ok: true, note: '完美契合扮演法真谛！虚假的幻象化作金色粉末，晋升成功！' },
        { label: '选择那个毫无情绪、自称已经全知全能的冰冷镜像', ok: false, note: '那是神性污染的陷阱！你及时抽手退出了仪式。' }
      ]
    },
    {
      prompt: '晋升关键时刻，耳畔响起一句极具诱惑力的低语：“把你的姓名与记忆交给我，我将替你跳过一切代价。”你的回应是？',
      options: [
        { label: '冷笑一声，果断点燃灵性壁垒切断联系——命运只属于我自己', ok: true, note: '低语悻悻散去，高序列的大门为你缓缓推开！' },
        { label: '试探性地交换一小段无关紧要的童年回忆', ok: false, note: '戴单片眼镜的身影在远处笑了起来，仪式险些失控！' }
      ]
    }
  ]
};

// 7. 灰雾悬赏 · 扮演法探索任务板（6 个可实时追踪与领取奖励的任务）
window.CAREER_QUESTS = [
  { id: 'q_read',   title: '灵视初窥', desc: '查阅至少 5 位人物的完整档案抽屉', key: 'read',   target: 5, xp: 20, tag: '探索' },
  { id: 'q_path',   title: '因果追迹', desc: '在关系星图使用 1 次「双人最短因果路径查找」', key: 'path',   target: 1, xp: 15, tag: '推演' },
  { id: 'q_diary',  title: '大帝密函', desc: '收集至少 2 页散落的罗塞尔中文日记残页', key: 'diary',  target: 2, xp: 20, tag: '彩蛋' },
  { id: 'q_story',  title: '剧本亲历', desc: '完整通关 1 部互动文字推理剧本并达成结局', key: 'story',  target: 1, xp: 25, tag: '剧情' },
  { id: 'q_unlock', title: '金印收藏', desc: '在「线索猜谜」中答对解锁至少 1 枚图鉴金印', key: 'unlock', target: 1, xp: 20, tag: '收藏' },
  { id: 'q_amon',   title: '破除窃取', desc: '触发并成功驱散 1 次「阿蒙单片镜入侵」', key: 'amon',   target: 1, xp: 20, tag: '隐藏' }
];

// 8. 22 条经典相邻途径与九大源质互换矩阵（含原著经典案例）
window.ADJACENT_PATHWAY_GROUPS = {
  groups: [
    {
      sefirot: '源堡 (Sefirah Castle)',
      color: '#d4af37',
      outer: '诡秘之主（支柱）',
      note: '占卜家 / 偷盗者 / 学徒三条途径可于半神及以上（序列4–1）安全互换，权柄彼此高度互补。',
      pathways: ['占卜家（愚者）', '偷盗者（错误）', '学徒（门）']
    },
    {
      sefirot: '混沌海 (Chaos Sea)',
      color: '#8ab89f',
      outer: '全知全能者（支柱）',
      note: '五条全知全能途径同出一源，高序列可安全互换；亚当与真实造物主便是空想家×倒吊人合一的典范。',
      pathways: ['观众（空想家）', '水手（暴君）', '太阳（逐光者）', '阅读者（白塔）', '倒吊人（暗天使）']
    },
    {
      sefirot: '灾祸之城 (City of Calamity)',
      color: '#e05263',
      outer: '毁灭天灾',
      note: '猎人与刺客（魔女）乃阴阳双生途径，高序列互换极其契合却伴随着剧烈的自我与性别蜕变。',
      pathways: ['猎人（红祭司）', '刺客（魔女）']
    },
    {
      sefirot: '永暗之河 (River of Eternal Darkness)',
      color: '#93c5fd',
      outer: '永恒之暗',
      note: '黑暗、死神、黄昏巨人三位一体；黑夜女神借千年布局同时囊括三者权柄，逼近旧日之位。',
      pathways: ['不眠者（黑暗）', '收尸人（死神）', '战士（黄昏巨人）']
    },
    {
      sefirot: '知识荒野 (Knowledge Moor)',
      color: '#a5b4fc',
      outer: '恶魔之识 / 知识',
      note: '窥秘人与通识者聚焦于隐秘神秘学与科学理性，高序列可安全互换。',
      pathways: ['窥秘人（隐者）', '通识者（完美者）']
    },
    {
      sefirot: '母巢 (Brood Hive)',
      color: '#d8b4fe',
      outer: '堕落母神（原 earth 侧）',
      note: '耕种者与药师象征生命繁殖与绯红之月，莉莉丝正是双途径合一的血族始祖兼大地母神。',
      pathways: ['耕种者（母亲）', '药师（月亮）']
    },
    {
      sefirot: '失序之国 (Nation of Disorder)',
      color: '#c58f5a',
      outer: '秩序阴影',
      note: '律师与仲裁人互为“钻漏洞”与“定规则”的两面，高序列互换直指失序之国。',
      pathways: ['律师（黑皇帝）', '仲裁人（审判者）']
    },
    {
      sefirot: '暗影世界 / 欲望侧',
      color: '#f472b6',
      outer: '被缚者与深渊',
      note: '囚犯与罪犯同受欲望母树阴影笼罩，节制派与放纵派在其间展开百年厮杀。',
      pathways: ['囚犯（被缚者）', '罪犯（深渊）']
    },
    {
      sefirot: '光之匙 (Key of Light)',
      color: '#fde047',
      outer: '命运之轮（唯一独立途径）',
      note: '全宇宙唯一没有相邻途径的特殊神位，任何外途径强转都会陷入无可挽回的疯狂！',
      pathways: ['怪物（命运之轮）']
    }
  ],
  cases: [
    { label: '克莱恩 / 阿蒙 · 源堡三合一', from: '占卜家（愚者）', to: '偷盗者（错误）', stage: 'angel', charId: 'klein', desc: '源堡三途径相邻互换，最终成就支柱级「诡秘之主」。' },
    { label: '卢米安 · 猎人×魔女双面', from: '猎人（红祭司）', to: '刺客（魔女）', stage: 'demigod', charId: 'lumian', desc: '灾祸之城阴阳互补，代价极其惨烈但潜力直指毁灭天灾。' },
    { label: '血皇帝图铎 · 律师强转猎人', from: '律师（黑皇帝）', to: '猎人（红祭司）', stage: 'angel', charId: 'alista', desc: '非相邻强转典范！吞噬三位征服者登神，却从此陷入半疯暴君状态。' },
    { label: '罗塞尔大帝 · 通识者转律师', from: '通识者（完美者）', to: '律师（黑皇帝）', stage: 'angel', charId: 'roselle', desc: '非相邻强转，靠「黑皇帝」陵墓复活机制试图彻底洗去先前污染与疯意。' },
    { label: '因斯·赞格威尔 · 低序列提前转', from: '不眠者（黑暗）', to: '收尸人（死神）', stage: 'low', charId: 'ince', desc: '虽属永暗之河相邻途径，但序列 6→5 提前互换带来严重精神隐患。' },
    { label: '黑夜女神 · 永暗三途径', from: '不眠者（黑暗）', to: '战士（黄昏巨人）', stage: 'angel', charId: 'evernight', desc: '完美相邻互换与权柄融合，铸就人类阵营最可靠的永恒之暗。' }
  ]
};

// 9. 隐秘组织与正神教会谱系（10 大核心势力）
window.SECRET_ORGS = [
  {
    id: 'tarot_club',
    name: '塔罗会',
    tag: '隐秘核心 · 双部主线',
    color: '#d4af37',
    era: '1349 — 1360+',
    desc: '由“愚者”克莱恩在灰雾之上召集的隐秘结社。从最初的七人交易会一路成长为牵动世界格局、守护人类对抗末日与外神的顶级组织。',
    members: ['klein', 'audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio', 'lumian', 'franca']
  },
  {
    id: 'evernight_church',
    name: '黑夜女神教会',
    tag: '七大正神 · 隐秘守护',
    color: '#93c5fd',
    era: '第四纪 — 现今',
    desc: '信仰黑夜女神阿曼尼西斯的正神教会，下设值夜者与红手套小队。廷根市的温暖记忆与神战中的关键落子皆源自于此。',
    members: ['evernight', 'arianna', 'dunn', 'daly', 'oldneil', 'leonard', 'klein']
  },
  {
    id: 'sun_storm_church',
    name: '永恒烈阳与风暴教会',
    tag: '七大正神 · 北大陆双雄',
    color: '#fbbf24',
    era: '第四纪 — 现今',
    desc: '分别执掌“太阳”与“暴君”权柄的两大教会，源自远古背刺三天使（奥赛库斯、列奥德罗）。因蒂斯信奉烈阳，鲁恩沿海广信风暴。',
    members: ['aucuses', 'leodero', 'alger', 'danitz', 'edwina']
  },
  {
    id: 'psychology_alchemists',
    name: '心理炼金会',
    tag: '隐秘学派 · 观众途径',
    color: '#8ab89f',
    era: '第五纪',
    desc: '暗中执掌“观众（空想家）”途径的学术型隐秘结社，其高层议会深处笼罩着亚当的影子，奥黛丽早期正是借此获取序列魔药与情报。',
    members: ['adam', 'audrey', 'susie', 'anthony']
  },
  {
    id: 'moses_ascetic',
    name: '摩斯苦修会',
    tag: '隐秘组织 · 窥秘人',
    color: '#a5b4fc',
    era: '第四纪末 — 现今',
    desc: '追随“隐匿贤者”的神秘学组织，信奉“为所欲为，但勿伤害”的古训，却在后期被活化的唯一性“隐匿贤者”疯狂低语严重侵蚀。',
    members: ['hiddensage', 'cattleya', 'bernadette']
  },
  {
    id: 'rose_school',
    name: '玫瑰学派',
    tag: '南大陆 · 节制与放纵',
    color: '#f472b6',
    era: '第五纪',
    desc: '活跃于南大陆拜朗地区，掌控“囚犯”与“罪犯”途径。内部围绕抵抗或屈服欲望母树分裂为节制派与放纵派，百年内战不休。',
    members: ['mtod', 'sharron', 'maric', 'reinette']
  },
  {
    id: 'aurora_order',
    name: '极光会',
    tag: '狂热邪教 · 真实造物主',
    color: '#ef4444',
    era: '第四纪末 — 现今',
    desc: '狂热崇拜“真实造物主”的危险隐秘组织，拥有神使与圣者体系，在贝克兰德大雾霾与各地灾祸背后频繁现身，后与亚当线合流。',
    members: ['true_creator', 'adam', 'ouroboros', 'dante_grisha']
  },
  {
    id: 'demoness_sect',
    name: '魔女教派',
    tag: '刺客途径 · 双部反派',
    color: '#c084fc',
    era: '第四纪 — 现今',
    desc: '信奉原初魔女奇克的隐秘教派，成员遍布王室与特里尔地下。既制造灾祸与绝望，也在第二部牵扯出镜中特里尔与源质灾祸之城。',
    members: ['cheek', 'katarina', 'trissy', 'tracy', 'franca', 'jenna']
  },
  {
    id: 'iron_blood',
    name: '铁血十字会',
    tag: '猎人途径 · 萨瓦党',
    color: '#e05263',
    era: '第五纪 · 特里尔',
    desc: '执掌“红祭司（猎人）”途径的秘密结社，在特里尔市场区化身萨瓦党潜伏布局，与红天使梅迪奇及血皇帝图铎的复兴计划千丝万缕。',
    members: ['medici', 'alista', 'gardner', 'lumian']
  },
  {
    id: 'baboons_vs_april',
    name: '卷毛狒狒研究会 vs 愚人节',
    tag: '穿越者阵营 · 第二部暗战',
    color: '#6ec6ca',
    era: '1358 — 1360+',
    desc: '同样由光茧中苏醒的穿越者组成，却走向截然不同的道路：卷毛狒狒研究会抱团互助求生；愚人节（洛基等）则彻底倒向荒谬、诡诈与外神阴谋。',
    members: ['gandalf', 'franca', 'aurore', 'loki', 'ludwig']
  },
  {
    name: '黄昏隐士会',
    en: 'Twilight Hermit Order',
    tag: '最顶级幕后组织',
    color: '#fde047',
    era: '第一纪 — 第五纪',
    desc: '由空想家亚当一手统御的幕后至高密会，吸纳了赫密斯、查拉图乃至罗塞尔大帝等站在时代顶峰的古老存在，暗中推动整个世界迈向“预定的末日剧本”。',
    members: ['adam', 'hermes', 'roselle', 'zaratul']
  },
  {
    name: '密修会',
    en: 'Secret Order',
    tag: '占卜家古老结社',
    color: '#93c5fd',
    era: '第四纪 — 第五纪',
    desc: '查拉图家族掌控的古老隐秘组织，掌握“占卜家（愚者）”途径大量高阶配方与源堡线索，是克莱恩前半生反复周旋的阴影对手。',
    members: ['zaratul', 'roselle', 'klein']
  },
  {
    name: '灵教团',
    en: 'Numinous Episcopate',
    tag: '南大陆冥界余脉',
    color: '#64748b',
    era: '第四纪 — 第五纪',
    desc: '信奉死神萨林格尔的南大陆神秘组织，分裂出人造死神派与血肉派等分支，暗中统率“黑死号”等冥界海盗势力追索死神遗泽。',
    members: ['salinger', 'azik', 'ludwell', 'gregrace']
  },
  {
    name: '生命学派',
    en: 'Life School of Thought',
    tag: '命运途径结社',
    color: '#f59e0b',
    era: '第四纪 — 第五纪',
    desc: '由“水银之蛇”威尔·昂赛汀主导的古老命运学派，信奉宿命的偶然与概率，常年与极光会麾下的命运天使乌洛琉斯隔空斗法。',
    members: ['will', 'ouroboros', 'klein']
  },
  {
    name: '要素黎明',
    en: 'Element Dawn',
    tag: '海上巅峰势力',
    color: '#38bdf8',
    era: '1340s — 1360+',
    desc: '“神秘女王”贝尔纳黛·古斯塔夫一手创立的神秘学海上组织，拥有传奇名舰“黎明号”与“未来号”渊源，传承罗塞尔大帝与窥秘人途径精粹。',
    members: ['bernadette', 'cattleya', 'frank']
  },
  {
    name: '愚者教会',
    en: 'Church of The Fool',
    tag: '新晋正神教会',
    color: '#d4af37',
    era: '1352 — 1360+',
    desc: '由神弃之地白银城、月城与罗思德群岛海神信徒共同凝聚而成的新生正神教会，在塔罗会众成员护持下成为第五纪末抵御外神的重要信仰锚点。',
    members: ['klein', 'derrick', 'alger', 'colin', 'lovia', 'danitz']
  },
  {
    name: '蒸汽 / 大地 / 知识 / 战神四大正神教会',
    en: 'Other Orthodox Churches',
    tag: '正神文明支柱',
    color: '#8ab89f',
    era: '第三纪 — 第五纪',
    desc: '与黑夜、烈阳、风暴共同组成七大正神防线：工业象征“机械之心”（蒸汽）、丰收与血族归宿“大地母神”（费内波特）、博学守序“知识与智慧”（伦堡）以及铁血英勇的“战神教会”（弗萨克）。',
    members: ['stiano', 'lilith', 'herabergen', 'badheil', 'utravsky', 'emlyn', 'edwina']
  },
  {
    name: '第四纪古老天使家族谱系',
    en: 'Fourth Epoch Angel Families',
    tag: '皇室与天使血脉',
    color: '#c58f5a',
    era: '第四纪 — 第五纪',
    desc: '曾主导图铎与所罗门王朝风云的古老天使世家：亚伯拉罕（门）、索罗亚斯德（错误）、安提哥努斯（愚者）、塔玛拉、艾因霍恩与索伦（红祭司三家族）以及萨林格尔后裔。',
    members: ['bethel', 'pallez', 'antigonus', 'alista', 'medici', 'solomon', 'trunsoest', 'nast']
  }
];

// 10. 主角海图足迹航线（对应 WORLD_MAP_LOCATIONS）
window.MAP_ROUTES = {
  klein: {
    name: '克莱恩 · 成神足迹线',
    color: '#d4af37',
    stops: [
      { locId: 'tingen', year: '1349 夏', title: '廷根市 · 黑荆棘起点', note: '值夜者文职入行，服食「占卜家」魔药，在温情与 0-08 的阴影中初窥神秘世界。' },
      { locId: 'backlund', year: '1349 冬–1350', title: '贝克兰德 · 夏洛克侦探', note: '穿行煤气灯与黄雾之间，见证大雾霾惨剧，周旋于教会、王室与极光会暗流。' },
      { locId: 'sea', year: '1350–1351', title: '苏尼亚海 · 格尔曼·斯帕罗', note: '化身冷峻疯狂的冒险家猎杀海盗将军，在狂暴海风中稳步晋升无面人与秘偶大师。' },
      { locId: 'forsaken', year: '1351–1352', title: '神弃之地 · 引领破晓', note: '携手白银城首席科林与戴里克，击落太阳神国阴霾，将古老文明带回光明海域。' },
      { locId: 'cosmos', year: '1352 终局', title: '星界与源堡 · 愚者登神', note: '直面阿蒙与天尊后手，执掌源堡化作「愚者」真神，坠入对抗外神侵蚀的漫长沉眠。' }
    ]
  },
  lumian: {
    name: '卢米安 · 破环足迹线',
    color: '#e05263',
    stops: [
      { locId: 'cordu', year: '1358 春', title: '科尔杜村 · 宿命循环', note: '在不断重置的麦田篝火中失去姐姐奥萝尔，身负「宿命之环」烙印成为破局变量。' },
      { locId: 'trier', year: '1358–1359', title: '特里尔 · 猎人与魔女', note: '联手芙兰卡、简娜潜伏市场区与地下墓穴，撕开萨瓦党、铁血十字会与镜城阴谋。' },
      { locId: 'sea', year: '1359', title: '苏尼亚海 · 远航追猎', note: '跨越迷雾海域追查愚人节与外神教派线索，在风浪与鲜血中磨砺阴谋家与铁血意志。' },
      { locId: 'cosmos', year: '1360+', title: '星界裂隙 · 直面旧日', note: '卷入灾祸之城、原初魔女与外神群星博弈，在毁灭边缘寻求唤醒「愚者」与破环之路。' }
    ]
  }
};

// 11. 宇宙神系与源质层级星盘（原初 → 三大支柱 → 源质 / 外神旧日）
window.COSMIC_HIERARCHY = {
  origin: {
    name: '原初造物主',
    en: 'The Original Creator',
    color: '#f5eadb',
    desc: '一切物质、灵性、非凡特性与外神旧日的终极源头。祂在分裂与沉睡中塑造了现实宇宙、九大源质及星界屏障，其残余精神意志时刻推动着宇宙的「聚合」与「分离」。'
  },
  pillars: [
    {
      id: 'pillar_lotm',
      name: '诡秘之主',
      en: 'Lord of the Mysteries',
      color: '#d4af37',
      sefirot: '源堡 (Sefirah Castle)',
      desc: '时空之王、灵界支配者、源堡的主人。统御占卜家（愚者）、偷盗者（错误）、学徒（门）三条途径，是抵抗末日星界外神入侵的第一支柱。',
      chars: ['klein', 'cw', 'amon', 'bethel']
    },
    {
      id: 'pillar_ga',
      name: '全知全能者',
      en: 'God Almighty',
      color: '#8ab89f',
      sefirot: '混沌海 (Chaos Sea)',
      desc: '星界之主、全知与全能的象征。统御观众（空想家）、水手（暴君）、太阳（逐光者）、阅读者（白塔）、倒吊人（暗天使）五条途径。',
      chars: ['ga', 'adam', 'true_creator', 'dante_grisha', 'leodero', 'aucuses', 'herabergen']
    },
    {
      id: 'pillar_mgod',
      name: '堕落母神',
      en: 'Mother Goddess of Depravity',
      color: '#c084fc',
      sefirot: '母巢 (Brood Hive)',
      desc: '星空之外至高无上的旧日支柱，一切生命与堕落繁殖的源头。即使被原初撕裂部分源质，其绯红满月的注视仍令现世生灵颤栗。',
      chars: ['mgod', 'lilith']
    }
  ],
  sefirot: [
    {
      id: 's_castle', name: '源堡', outer: '诡秘之主', color: '#d4af37', pillarId: 'pillar_lotm',
      pathways: ['占卜家（愚者）', '偷盗者（错误）', '学徒（门）'],
      artifact: '灰雾之上青铜长桌 / 幕布', org: '塔罗会 / 密修会',
      desc: '执掌命运、错误与空间门扉的至高源质，克莱恩在灰雾之上的权柄核心。',
      chars: ['klein', 'amon', 'pallez', 'fors', 'zaratul', 'bethel']
    },
    {
      id: 's_chaos', name: '混沌海', outer: '全知全能者', color: '#8ab89f', pillarId: 'pillar_ga',
      pathways: ['观众（空想家）', '太阳（逐光者）', '水手（暴君）', '阅读者（白塔）', '倒吊人（暗天使）'],
      artifact: '0-08 阿勒苏霍德之笔 / 亵渎石板', org: '心理炼金会 / 极光会 / 烈阳与风暴教会',
      desc: '远古太阳神与亚当执掌的创生之海，包容光辉、暴怒、智慧与阴影。',
      chars: ['ga', 'adam', 'true_creator', 'audrey', 'derrick', 'alger', 'aucuses', 'leodero', 'herabergen']
    },
    {
      id: 's_calamity', name: '灾祸之城', outer: '毁灭天灾', color: '#e05263', pillarId: 'pillar_lotm',
      pathways: ['猎人（红祭司）', '刺客（魔女）'],
      artifact: '特里尔地下墓穴 / 镜中世界入口', org: '铁血十字会 / 魔女教派',
      desc: '象征战争与绝望的阴阳双生源质，第二部《宿命之环》的核心风暴眼。',
      chars: ['lumian', 'medici', 'alista', 'cheek', 'franca', 'jenna']
    },
    {
      id: 's_river', name: '永暗之河', outer: '永恒之暗', color: '#93c5fd', pillarId: 'pillar_lotm',
      pathways: ['不眠者（黑暗）', '收尸人（死神）', '战士（黄昏巨人）'],
      artifact: '死神之门 / 冥界权杖', org: '黑夜女神教会 / 灵教团',
      desc: '象征终结、安眠与黄昏衰败，黑夜女神布局千年收束三大途径逼近旧日。',
      chars: ['evernight', 'arianna', 'dunn', 'leonard', 'salinger', 'colin', 'badheil']
    },
    {
      id: 's_moor', name: '知识荒野', outer: '恶魔之识', color: '#a5b4fc', pillarId: 'pillar_ga',
      pathways: ['窥秘人（隐者）', '通识者（完美者）'],
      artifact: '活化的隐匿贤者 / 蒸汽圣典', org: '摩斯苦修会 / 蒸汽与机械之神教会',
      desc: '神秘学隐秘知识与工业理性科学的两面，罗塞尔早年亦从此途径起步。',
      chars: ['hiddensage', 'cattleya', 'bernadette', 'stiano', 'roselle']
    },
    {
      id: 's_hive', name: '母巢', outer: '堕落母神', color: '#d8b4fe', pillarId: 'pillar_mgod',
      pathways: ['耕种者（母亲）', '药师（月亮）'],
      artifact: '原初月亮遗蜕 / 丰饶之杯', org: '大地母神教会 / 血族议会',
      desc: '绯红月亮与生命繁衍的源头，莉莉丝以此成就双途径女神守护人类侧。',
      chars: ['lilith', 'mgod', 'emlyn', 'frank']
    },
    {
      id: 's_disorder', name: '失序之国', outer: '秩序阴影', color: '#c58f5a', pillarId: 'pillar_ga',
      pathways: ['律师（黑皇帝）', '仲裁人（审判者）'],
      artifact: '黑皇帝陵墓 / 特伦索斯特黄铜书', org: '鲁恩王室 / 因蒂斯帝国 legacy',
      desc: '秩序与扭曲法则的镜像，罗塞尔借「黑皇帝」复活机制对抗污染的最后退路。',
      chars: ['roselle', 'xio']
    },
    {
      id: 's_tenebrous', name: '暗影世界', outer: '被缚者与深渊', color: '#f472b6', pillarId: 'pillar_mgod',
      pathways: ['囚犯（被缚者）', '罪犯（深渊）'],
      artifact: '欲望圣杯 / 诅咒之匣', org: '玫瑰学派（节制 vs 放纵）',
      desc: '直受外神「欲望母树」遥远阴影笼罩的源质，见证节制与放纵的百年血战。',
      chars: ['mtod', 'sharron', 'maric', 'reinette']
    },
    {
      id: 's_light', name: '光之匙', outer: '命运之轮', color: '#fde047', pillarId: 'pillar_lotm',
      pathways: ['怪物（命运之轮）'],
      artifact: '概率之骰 (0-01级)', org: '生命学派',
      desc: '全宇宙唯一没有相邻途径的特殊神位，水银之蛇威尔与衔尾蛇乌洛琉斯的终局角逐。',
      chars: ['will', 'ouroboros']
    },
    {
      id: 's_coi', name: '宿命之环', outer: '必然之环（外神旧日）', color: '#fb7185', pillarId: 'pillar_mgod',
      pathways: ['舞蹈家（宿命之环）'],
      artifact: '科尔杜村闭环祭坛', org: '外神信徒 / 愚人节暗线',
      desc: '高悬于星界屏障之外的恐怖旧日，以因果闭环与恩赐渗透第二部现世舞台。',
      chars: ['coi', 'termiboros', 'lumian', 'aurore', 'loki']
    }
  ]
};

// 12. 魔药炼金工坊 2.0：16 道经典全序列配方（序列 9 → 序列 1）
window.POTION_RECIPES = [
  {
    id: 'p_fool', name: '占卜家', pathway: '愚者途径 · 序列 9', seq: 9, tier: 'low', method: 'clockwise', methodHint: '顺时针轻搅，令星芒聚拢成深邃漩涡',
    main: ['拉瓦章鱼的血液', '星水晶'],
    distractors: ['红胸鸟羽毛', '黑曜石粉末'],
    aux: '100 毫升纯水 + 13 滴夜香草纯露 + 7 片金薄荷叶子 + 3 滴毒芹汁 + 9 克龙血草粉末',
    lore: '星光在瓶壁聚拢成深邃的幽蓝，那是窥见命运丝线的第一步。'
  },
  {
    id: 'p_hunter', name: '猎人', pathway: '红祭司途径 · 序列 9', seq: 9, tier: 'low', method: 'clockwise', methodHint: '顺时针急搅，激出烈焰与嗜血直觉',
    main: ['一只红酒色的大蜘蛛胃袋', '30 克红胸鸟羽毛'],
    distractors: ['月光花露水', '拉瓦章鱼的血液'],
    aux: '80 毫升纯水 + 5 滴红葡萄酒 + 10 克罗勒叶粉末 + 15 克毒铁杉汁液',
    lore: '喝下它时血管如同燃起篝火，你的直觉将敏锐地锁定每一道猎物足迹。'
  },
  {
    id: 'p_witch', name: '刺客', pathway: '魔女途径 · 序列 9', seq: 9, tier: 'low', method: 'counter', methodHint: '逆时针缓搅，压抑躁动令阴影凝练',
    main: ['暗夜黑猫的眼珠', '黑曼巴蛇毒腺'],
    distractors: ['白银矿粉', '太阳花花蕊'],
    aux: '90 毫升纯水 + 1 滴影之草精油 + 7 克曼陀罗粉 + 10 毫升苦艾酒',
    lore: '轻盈、冷寂与潜伏的本能化作暗紫微光，阴影将成为你最忠诚的披风。'
  },
  {
    id: 'p_visionary', name: '观众', pathway: '空想家途径 · 序列 9', seq: 9, tier: 'low', method: 'seal', methodHint: '静置灵性封口，保持情绪水面如镜',
    main: ['成年曼哈尔鱼的眼球', '羊角黑鱼血液'],
    distractors: ['暗夜黑猫的眼珠', '火精灵结晶'],
    aux: '80 毫升纯水 + 5 滴秋水仙精油 + 13 克牛齿兰粉末 + 7 片精灵花花瓣',
    lore: '清澈的琥珀色液体让情绪褪去喧嚣，你开始学会冷眼旁观这座世界的戏剧。'
  },
  {
    id: 'p_door', name: '学徒', pathway: '门途径 · 序列 9', seq: 9, tier: 'low', method: 'clockwise', methodHint: '顺时针点画星轨，令瓶中浮现微光拱门',
    main: ['一朵白水晶兰花', '星界闪耀草'],
    distractors: ['羊角黑鱼血液', '铁杉树皮'],
    aux: '100 毫升纯水 + 9 滴星光露 + 10 克银色水银粉 + 5 片月桂叶',
    lore: '如同推开一扇布满星屑的拱门，没有任何一堵墙能真正锁住学徒的灵魂。'
  },
  {
    id: 'p_error', name: '偷盗者', pathway: '错误途径 · 序列 9', seq: 9, tier: 'low', method: 'counter', methodHint: '逆时针窃转，扰动常规流动轨迹',
    main: ['灵界掠夺者羽毛', '双面硬币碎屑'],
    distractors: ['星水晶', '曼陀罗花瓣'],
    aux: '90 毫升纯水 + 7 滴欺诈草汁液 + 12 克黑曜石灰 + 3 滴薄荷油',
    lore: '指尖泛起狡黠的银芒——注意，千万别在喝下魔药时直视戴单片眼镜的人。'
  },
  {
    id: 'p_clown', name: '小丑', pathway: '愚者途径 · 序列 8', seq: 8, tier: 'low', method: 'clockwise', methodHint: '顺时针轻旋，令色彩斑斓的泡沫升起',
    main: ['成年霍纳奇斯灰山羊结晶角', '一整朵人面玫瑰'],
    distractors: ['双面硬币碎屑', '冰霜蛇鳞'],
    aux: '80 毫升纯水 + 5 滴曼陀罗汁液 + 10 克黑边太阳花粉末 + 8 克金薄荷粉',
    lore: '夸张的微笑背后藏着对身体与表情的绝对掌控，哪怕坠落也要优雅谢幕。'
  },
  {
    id: 'p_instigator', name: '教唆者', pathway: '魔女途径 · 序列 8', seq: 8, tier: 'low', method: 'counter', methodHint: '逆时针搅动，激起细微的猩红涟漪',
    main: ['魔鬼花花蕊', '幽影夜枭的尖喙'],
    distractors: ['白水晶兰花', '金薄荷叶子'],
    aux: '90 毫升纯水 + 7 滴罂粟精油 + 10 克毒草粉末 + 5 滴黑葡萄酒',
    lore: '只需要三句漫不经心的耳语，就足以让平静的小镇燃起猜忌的暗火。'
  },
  {
    id: 'p_magician', name: '魔术师', pathway: '愚者途径 · 序列 7', seq: 7, tier: 'mid', method: 'seal', methodHint: '静置封口，等待烟雾与火焰自行坍缩',
    main: ['迷雾树人的根茎', '真眼巨怪的脊髓液'],
    distractors: ['红胸鸟羽毛', '灰山羊角粉末'],
    aux: '60 毫升纯水 + 30 毫升迷雾树人汁液 + 3 克幻境草粉 + 4 滴水银露',
    lore: '记住，魔术师绝不做无准备的表演！空气子弹与火焰跳跃自此听你号令。'
  },
  {
    id: 'p_conspirer', name: '阴谋家', pathway: '红祭司途径 · 序列 6', seq: 6, tier: 'mid', method: 'counter', methodHint: '逆时针暗转，在无声处编织陷阱',
    main: ['火羽狮鹫的心头血', '千面鬼狐的脑髓'],
    distractors: ['人面玫瑰', '拉瓦章鱼血液'],
    aux: '80 毫升纯水 + 9 滴苦艾精油 + 10 克铁锈草粉 + 7 滴黑橄榄油',
    lore: '真正的猎杀从不始于刀剑相交，而是在对手相信自己胜券在握的那一刻。'
  },
  {
    id: 'p_faceless', name: '无面人', pathway: '愚者途径 · 序列 6', seq: 6, tier: 'mid', method: 'seal', methodHint: '静置封口，让液体表面映出千张模糊脸孔',
    main: ['千面狩猎者的变异脑垂体', '人皮幽影的特性'],
    distractors: ['星界闪耀草', '幽影夜枭尖喙'],
    aux: '80 毫升纯水 + 5 滴黑曼陀罗露 + 10 克灰泥花粉末 + 30 毫升血浆草汁',
    lore: '你随时可以成为任何人，但在扮演的尽头，千万别忘记原本的自己是谁。'
  },
  {
    id: 'p_marionettist', name: '秘偶大师', pathway: '愚者途径 · 序列 5', seq: 5, tier: 'mid', method: 'counter', methodHint: '逆时针慢拉，仿佛拨动无形的灵体之线',
    main: ['古老怨魂的残留灵性', '六翼石像鬼的核心眼睛'],
    distractors: ['迷雾树人根茎', '火羽狮鹫心血'],
    aux: '80 毫升纯水 + 10 克黑沉香粉 + 7 滴冥界苔藓露 + 3 克银丝草',
    lore: '灵体之线悄然垂落——每一个死去的敌人都将成为你剧场里最顺从的演员。'
  },
  {
    id: 'p_bizarro', name: '诡法师', pathway: '愚者途径 · 序列 4', seq: 4, tier: 'high', method: 'seal', methodHint: '静置凝结，并在秘偶观众环绕中压制神性',
    main: ['灵界掠夺者真实之核', '诡秘之魇的完整大脑'],
    distractors: ['古老怨魂灵性', '黑曼巴蛇毒腺'],
    aux: '200 毫升神秘泉水 + 10 克青铜粉 + 7 滴星界梦露（需配合半神仪式）',
    lore: '踏入神性门槛的一刻，舞台的灯火豁然点亮——连你自己也是秘偶剧的一部分。'
  },
  {
    id: 'p_ironblood', name: '铁血骑士', pathway: '红祭司途径 · 序列 4', seq: 4, tier: 'high', method: 'clockwise', methodHint: '顺时针沸腾，以铁血与团队共振稳住瓶身',
    main: ['战争恶魔的熔火心脏', '赤铁巨人的脊骨结晶'],
    distractors: ['千面鬼狐脑髓', '月光花露水'],
    aux: '200 毫升战地泉水 + 15 克精铁灰 + 5 滴红龙血草（需率领忠诚军团）',
    lore: '钢铁与烈焰铸就统帅之魂，战场上每一位信赖你的士兵都将与你力量相连。'
  },
  {
    id: 'p_scholar', name: '古代学者', pathway: '愚者途径 · 序列 3', seq: 3, tier: 'high', method: 'seal', methodHint: '静置沉入历史长河，借过去之影定型',
    main: ['福根之犬的眼睛', '旧日秘偶师的残存特性'],
    distractors: ['赤铁巨人结晶', '人面玫瑰'],
    aux: '300 毫升历史井水 + 1 根古纪元羽毛笔灰（需彻底脱离现实至少三百年）',
    lore: '向过往借取力量与旧友的投影，孤独的学者终于学会了与整个历史并肩而立。'
  },
  {
    id: 'p_attendant', name: '诡秘侍者', pathway: '愚者途径 · 序列 1', seq: 1, tier: 'high', method: 'seal', methodHint: '于灰雾之上静置封印，切防旧日意志苏醒',
    main: ['诡秘侍者非凡特性', '源堡外溢的灵界幕布'],
    distractors: ['战争恶魔心脏', '双面硬币碎屑'],
    aux: '以一座拥有完整信徒信仰的秘偶城市为锚（直面天尊低语之试炼）',
    lore: '“愿您永不被诡秘吞噬。”——跨过这道门槛，下一站便是灰雾之上的宝座。'
  }
];

// 13. 12 枚神秘学成就勋章墙（解锁后自动印在塔罗会名片 PNG 上）
window.ACHIEVEMENTS = [
  { id: 'detective',          icon: '🔍', name: '雾都侦探',     desc: '查阅至少 5 位人物档案' },
  { id: 'monocle_survivor',   icon: '🧐', name: '单片镜幸存者', desc: '驱散 1 次阿蒙入侵' },
  { id: 'roselle_compatriot', icon: '📜', name: '罗塞尔老乡',   desc: '收集至少 2 页罗塞尔日记' },
  { id: 'path_seeker',        icon: '⌖',  name: '因果追迹者',   desc: '使用 1 次双人寻径或对比' },
  { id: 'voyager',            icon: '🧭', name: '秘境漫游者',   desc: '开启海图主角足迹航线' },
  { id: 'story_master',       icon: '📖', name: '剧本亲历者',   desc: '通关任意 1 部互动剧本' },
  { id: 'alchemist',          icon: '⚗',  name: '魔药学徒',     desc: '成功调配 1 瓶经典魔药' },
  { id: 'diviner',            icon: '☽',  name: '灵摆问卜者',   desc: '完成 1 次灵摆蓄力占卜' },
  { id: 'pantheon_scholar',   icon: '◎',  name: '星盘学者',     desc: '探索宇宙神系与源质星盘' },
  { id: 'collector',          icon: '✦',  name: '图鉴金印',     desc: '点亮金印或收藏至少 1 位人物' },
  { id: 'tarot_seat',         icon: '♛',  name: '塔罗新席',     desc: '晋升至序列 7 及以上' },
  { id: 'soundscape_lover',   icon: '♫',  name: '雾都听雨人',   desc: '开启环境声景或播放原声' }
];
