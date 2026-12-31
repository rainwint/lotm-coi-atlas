// ============================================================
// 诡秘之主 × 宿命之环 — 明斯克街 15 号 · 诡秘人生模拟器 (lifesim.js)
// 策略经营 Roguelike：赚金镑 / 凑配方主材 / 扮演消化 / 晋升成神 / 8 大结局结案卡 PNG
// ============================================================
(function () {
  const SAVE_KEY = 'lotm_lifesim_save';
  const ENDINGS_KEY = 'lotm_lifesim_endings';
  const MAX_WEEKS = 52;

  const PATHWAYS = {
    seer: {
      id: 'seer',
      name: '占卜家途径',
      color: '#d4af37',
      perk: '占卜避险更强（风险下降额外 +8）',
      seqs: ['愚者', '诡秘侍者', '奇迹师', '古代学者', '诡法师', '秘偶大师', '无面人', '魔术师', '小丑', '占卜家'],
      actingLine: '你在明斯克街街头支起简陋占卜摊，用精准却克制的启示赢得客人的敬畏，记住自己只是解读启示的人。',
      workLine: '借水晶球与灵摆协助一位惊恐的富商寻回遗失家传胸针，顺便收取了丰厚诊金。'
    },
    hunter: {
      id: 'hunter',
      name: '猎人途径',
      color: '#e05263',
      perk: '委托酬劳更高（额外 +£3）',
      seqs: ['红祭司', '征服者', '天气术士', '战争主教', '铁血骑士', '收割者', '阴谋家', '纵火家', '挑衅者', '猎人'],
      actingLine: '你在巷尾布下精密陷阱并冷静挑衅傲慢的帮派头目，用火焰与计谋不战而胜。',
      workLine: '干净利落地清剿了东区地下仓库潜伏的黑帮走私犯，拿到了雇主爽快结清的金镑。'
    },
    spectator: {
      id: 'spectator',
      name: '观众途径',
      color: '#34d399',
      perk: '休整回复更佳（理智额外 +8）',
      seqs: ['空想家', '作家', '洞察者', '织梦人', '操纵师', '梦境行者', '心理医生', '读心者', '读心者(进阶)', '观众'],
      actingLine: '你在贝克兰德贵族沙龙静静端着甜冰茶，把每位宾客的小心思尽收眼底却始终不踏入舞台中央。',
      workLine: '受雇为一名焦虑的议员夫人疏导失眠梦魇，对方感激地塞给你一叠崭新的金镑钞票。'
    },
    apprentice: {
      id: 'apprentice',
      name: '学徒途径',
      color: '#93c5fd',
      perk: '消耗灵性降低（委托/扮演省 4 灵性）',
      seqs: ['门', '星之钥', '旅法师', '漫游者', '秘法师', '旅行家', '记录官', '占星人', '戏法大师', '学徒'],
      actingLine: '你反复推演门锁、空间坐标与细小戏法，牢牢记住每一条逃离绝境的归途。',
      workLine: '受神秘买家委托潜入封锁庄园取回一份泛黄契约，凭着开门秘术全身而退。'
    }
  };
  // 修正观众途径序列 8 名称
  PATHWAYS.spectator.seqs[8] = '读心者';
  PATHWAYS.spectator.seqs[7] = '心理医生';
  PATHWAYS.spectator.seqs[6] = '催眠师';

  const BACKGROUNDS = [
    { id: 'clerk', name: '廷根黑荆棘实习文职', pounds: 12, stipend: 3, mat: 0, desc: '开局 £12，每周稳定领值夜者文职薪水 £3。' },
    { id: 'detective', name: '贝克兰德东区私家侦探', pounds: 18, stipend: 0, mat: 0, desc: '开局 £18，自由身接私活无束缚，起始理智更稳。' },
    { id: 'exile', name: '特里尔地下流亡者', pounds: 15, stipend: 0, mat: 1, desc: '开局 £15 且自带 1 份当前序列主材，但起始风险略高。' }
  ];

  const ENDINGS = {
    god: { id: 'god', icon: '👑', title: '登临神座', color: '#f4c95d', quote: '“你愚弄了时间、命运与绝望，终在灰雾之上铸就属于自己的不朽冠冕！”' },
    angel: { id: 'angel', icon: '◈', title: '天使守望者', color: '#93c5fd', quote: '“虽未踏出终极那一步，你已屹立于凡人仰望的星空，成为抵御末日的坚实羽翼。”' },
    demigod: { id: 'demigod', icon: '✦', title: '半神传奇', color: '#c084fc', quote: '“你迈过半神天堑，在雾都与特里尔的传说中留下了响彻第五纪的尊名。”' },
    tycoon: { id: 'tycoon', icon: '£', title: '贝克兰德隐形巨富', color: '#facc15', quote: '“成神太累了——坐拥上百金镑宅邸与甜冰茶，做个悠闲富豪不也挺香？”' },
    peaceful: { id: 'peaceful', icon: '☕', title: '明斯克街的温柔日常', color: '#4ade80', quote: '“你守住了人性锚点与平凡烟火气，在壁炉与煤气灯下平安走过这一年。”' },
    amon: { id: 'amon', icon: '🧐', title: '被阿蒙借走的人生', color: '#e2e8f0', quote: '“这个人生挺有趣的，现在它是我的了。”——街角某人轻轻扶了扶右眼单片眼镜。' },
    madness: { id: 'madness', icon: '☠', title: '失控畸变', color: '#fb7185', quote: '“耳畔的呢喃终于吞没了理智，你在煤气灯熄灭前听见了不属于凡世的笑声。”' },
    bankrupt: { id: 'bankrupt', icon: '🪙', title: '破产流落东区', color: '#94a3b8', quote: '“连明斯克街的周租都交不起了，你只好把神秘学手记当废纸卖给了面包店。”' }
  };

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function sfx(name) {
    if (window.GothicAudio && typeof window.GothicAudio[name] === 'function') {
      window.GothicAudio[name]();
    }
  }

  function initLifeSim() {
    const app = window.LOTMApp;
    const root = document.getElementById('lifeSimRoot');
    if (!app || !root) return;

    let setupPath = 'seer';
    let setupBg = 'clerk';
    let marketOpen = false;
    let unlockedEndings = new Set(readJson(ENDINGS_KEY, []));
    let sim = readJson(SAVE_KEY, null);

    function save() {
      if (sim) localStorage.setItem(SAVE_KEY, JSON.stringify(sim));
      else localStorage.removeItem(SAVE_KEY);
      localStorage.setItem(ENDINGS_KEY, JSON.stringify([...unlockedEndings]));
    }

    function getFormulaCost() {
      return 10 + (9 - sim.seq) * 6;
    }

    function getMatCost() {
      return 8 + (9 - sim.seq) * 5;
    }

    function seqName() {
      const pw = PATHWAYS[sim.pathway] || PATHWAYS.seer;
      return `序列${sim.seq} · ${pw.seqs[sim.seq] || '未知'}`;
    }

    function addLog(text, tone = '') {
      sim.historyLog.unshift({ w: sim.week, text, tone });
      if (sim.historyLog.length > 26) sim.historyLog.pop();
    }

    function finishGame(endingId) {
      const ed = ENDINGS[endingId] || ENDINGS.peaceful;
      sim.finishedEnding = ed.id;
      sim.pendingEvent = null;
      const isNew = !unlockedEndings.has(ed.id);
      unlockedEndings.add(ed.id);
      addLog(`${ed.icon} 达成结局【${ed.title}】：${ed.quote}`, 'ending');
      save();
      if (app.addScore) app.addScore(ed.id === 'god' ? 80 : 40);
      if (window.LOTMImmersion && window.LOTMImmersion.grantXP) {
        window.LOTMImmersion.grantXP(isNew ? 30 : 12, `达成人生模拟结局：${ed.title}`);
      }
      if (window.LOTMArrodes) {
        window.LOTMArrodes.notify(
          ed.id === 'god'
            ? '“天啊！伟大的主人居然在模拟器里登临神座了！阿罗德斯跪地狂吹！O(∩_∩)O”'
            : `“您刚刚达成了【${ed.title}】结局呢！再来一局挑战登神吧！O(∩_∩)O”`,
          '🎩 明斯克街人生结案'
        );
      }
      sfx(ed.id === 'god' ? 'playCosmicBell' : 'playMirrorRipple');
    }

    function evaluateEndConditions() {
      if (sim.finishedEnding) return true;
      if (sim.seq <= 0) { finishGame('god'); return true; }
      if (sim.san <= 0) { finishGame('madness'); return true; }
      if (sim.risk >= 100) { finishGame('amon'); return true; }
      if (sim.pounds < -4) { finishGame('bankrupt'); return true; }
      if (sim.week > MAX_WEEKS) {
        if (sim.seq <= 2) finishGame('angel');
        else if (sim.seq <= 4) finishGame('demigod');
        else if (sim.pounds >= 90) finishGame('tycoon');
        else finishGame('peaceful');
        return true;
      }
      return false;
    }

    function buildRandomEvent() {
      const pool = [
        {
          id: 'tarot_mon',
          title: '✦ 周一 15:00 · 塔罗例会交易',
          text: '灰雾之上“正义”小姐愿意高价收购一份隐秘情报，“倒吊人”也在兜售魔药线索。',
          choices: [
            { label: '出售情报给“正义” (+£12, 风险+4)', fn: () => { sim.pounds += 12; sim.risk += 4; addLog('塔罗会交易顺利，“正义”爽快支付了 £12！', 'good'); } },
            { label: '请教“愚者”稳定灵性 (理智+20, 风险-10)', fn: () => { sim.san = Math.min(100, sim.san + 20); sim.risk = Math.max(0, sim.risk - 10); addLog('愚者先生轻颔首，你的灵体瞬间澄澈如洗。', 'good'); } }
          ]
        },
        {
          id: 'amon_street',
          title: '🧐 街角戴单片眼镜的陌生人',
          text: '一个穿着黑袍的青年微笑着朝你走来，轻轻扶了扶右眼上的水晶单片眼镜：“你好啊，今天的风不错。”',
          choices: [
            { label: '默念愚者尊名，掉头狂奔！(风险-16, 灵性-12)', fn: () => { sim.risk = Math.max(0, sim.risk - 16); sim.sp = Math.max(0, sim.sp - 12); addLog('你凭借果断跑路成功甩开了那道让人汗毛倒竖的目光。', 'warn'); } },
            { label: '强装镇定和他搭话 (50%偷学秘密消化+35% / 50%风险+28)', fn: () => {
              if (Math.random() < 0.5) { sim.digestion = Math.min(100, sim.digestion + 35); addLog('惊险！你在试探中偷学到关键扮演感悟（消化 +35%）。', 'good'); }
              else { sim.risk += 28; sim.pounds = Math.max(0, sim.pounds - 4); sfx('playLightningZap'); addLog('糟了！你的钱包和一部分安全感似乎被借走了！风险 +28。', 'bad'); }
            }}
          ]
        },
        {
          id: 'arrodes_mirror',
          title: '🪞 魔镜阿罗德斯突然发光',
          text: '你的洗漱镜突然浮现银色水波纹：“伟大的主人！回答一个小问题，我就免费送您一条秘辛！”',
          choices: [
            { label: '礼貌夸它并诚实回答 (消化+20%, 理智+12)', fn: () => { sim.digestion = Math.min(100, sim.digestion + 20); sim.san = Math.min(100, sim.san + 12); sfx('playMirrorRipple'); addLog('阿罗德斯开心到冒出颜文字，慷慨赠送了扮演秘辛！', 'good'); } },
            { label: '翻白眼无视它 (触发雷击：灵性-10, 风险+8)', fn: () => { sim.sp = Math.max(0, sim.sp - 10); sim.risk += 8; sfx('playLightningZap'); addLog('轰隆！一道“微小的”银白闪电把你劈成了爆炸头！', 'bad'); } }
          ]
        },
        {
          id: 'frank_soup',
          title: '🍄 弗兰克·李的“发光蘑菇浓汤”',
          text: '热情的海员弗兰克端来一碗微微闪烁荧光的浓汤：“我刚把牛奶、鱼和蘑菇杂交成功，要尝尝吗？”',
          choices: [
            { label: '闭眼喝下去！(灵性+40, 主材+1 或 理智-22)', fn: () => {
              if (Math.random() < 0.65) { sim.sp = Math.min(100, sim.sp + 40); sim.materials = Math.min(2, sim.materials + 1); addLog('不可思议！味道意外不错，你竟然从锅底捞出一份罕见主材！', 'good'); }
              else { sim.san = Math.max(0, sim.san - 22); addLog('这碗汤仿佛在你胃里开了一场摇滚音乐会……理智 -22！', 'bad'); }
            }},
            { label: '婉拒并溜走 (安全无事，理智+4)', fn: () => { sim.san = Math.min(100, sim.san + 4); addLog('你明智地保住了胃袋与世界观。', ''); } }
          ]
        },
        {
          id: 'will_icecream',
          title: '🍦 偶遇婴儿车里的威尔·昂赛汀',
          text: '奶声奶气的小婴儿死死盯着甜品铺橱窗，暗示他想要一份双份焦糖冰淇淋。',
          choices: [
            { label: '花 £2 买双份冰淇淋 (好运buff 3周, 风险-15)', fn: () => { sim.pounds -= 2; sim.luckyBuff += 3; sim.risk = Math.max(0, sim.risk - 15); addLog('水银之蛇满足地眯起眼，接下来 3 周你将好运爆棚！', 'good'); } },
            { label: '自己路过不买 (省钱)', fn: () => { addLog('你默默走过甜品店，似乎错过了某种珍贵的命运垂青。', ''); } }
          ]
        },
        {
          id: 'roselle_auction',
          title: '📜 地下黑市现出罗塞尔日记残页',
          text: '神秘拍卖行暗中流出了一页写满古怪方块字的泛黄纸张。',
          choices: [
            { label: '花 £8 拍下残页 (必得配方 + 消化+25%)', fn: () => {
              if (sim.pounds < 8) { addLog('口袋不够 £8，你只能遗憾看着残页被别人拍走。', 'warn'); return; }
              sim.pounds -= 8; sim.hasFormula = true; sim.digestion = Math.min(100, sim.digestion + 25); addLog('残页竟直接记载了当前序列魔药配方与扮演心得！', 'good');
            }},
            { label: '转身出售黑市位置 (£10)', fn: () => { sim.pounds += 10; sim.risk += 6; addLog('你机智地把情报倒手给赏金猎人，赚了 £10！', 'good'); } }
          ]
        }
      ];
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function advanceWeek() {
      sim.week += 1;
      const bg = BACKGROUNDS.find(b => b.id === sim.bg) || BACKGROUNDS[0];
      sim.pounds = Math.round((sim.pounds - 1.5 + bg.stipend) * 10) / 10;
      if (sim.luckyBuff > 0) {
        sim.luckyBuff -= 1;
        sim.risk = Math.max(0, sim.risk - 4);
      }
      if (evaluateEndConditions()) return;
      if (sim.week % 4 === 0 || Math.random() < 0.44) {
        sim.pendingEvent = buildRandomEvent();
      }
    }

    function doAction(kind) {
      if (sim.finishedEnding || sim.pendingEvent) return;
      const pw = PATHWAYS[sim.pathway] || PATHWAYS.seer;
      const spDiscount = sim.pathway === 'apprentice' ? 4 : 0;

      if (kind === 'work') {
        const cost = 18 - spDiscount;
        if (sim.sp < cost) { addLog('灵性不足，先去喝杯甜冰茶休整吧！', 'warn'); render(); return; }
        sim.sp -= cost;
        const basePay = 6 + (9 - sim.seq) * 2.5 + (sim.pathway === 'hunter' ? 3 : 0) + (sim.luckyBuff > 0 ? 4 : 0);
        const earned = Math.round(basePay + Math.random() * 4);
        sim.pounds = Math.round((sim.pounds + earned) * 10) / 10;
        sim.risk = Math.min(100, sim.risk + 4);
        let bonus = '';
        if (sim.materials < 2 && Math.random() < (sim.luckyBuff > 0 ? 0.45 : 0.2)) {
          sim.materials += 1;
          bonus = '，并意外缴获了 1 份主材！';
        }
        addLog(`🔍 ${pw.workLine}（酬金 +£${earned}，风险 +4${bonus}）`, 'good');
        sfx('playQuillScratch');
        advanceWeek();
      } else if (kind === 'act') {
        const cost = 16 - spDiscount;
        if (sim.sp < cost) { addLog('灵性见底，无法维持扮演状态！', 'warn'); render(); return; }
        sim.sp -= cost;
        const gain = 26 + Math.floor(Math.random() * 11) + (sim.luckyBuff > 0 ? 8 : 0);
        sim.digestion = Math.min(100, sim.digestion + gain);
        sim.risk = Math.min(100, sim.risk + 2);
        addLog(`🎭 ${pw.actingLine}（消化度 +${gain}%）`, 'good');
        sfx('playCardFlip');
        advanceWeek();
      } else if (kind === 'rest') {
        sim.pounds = Math.round((sim.pounds - 1.5) * 10) / 10;
        sim.sp = Math.min(100, sim.sp + 36);
        sim.san = Math.min(100, sim.san + 18 + (sim.pathway === 'spectator' ? 8 : 0));
        sim.risk = Math.max(0, sim.risk - 12);
        addLog('☕ 甜冰茶、炖肉与壁炉火光抚平了疲惫（灵性 +36，理智回升，风险 -12）。', '');
        sfx('playMirrorRipple');
        advanceWeek();
      } else if (kind === 'divine') {
        if (sim.pounds < 5) { addLog('不足 £5，请不起占卜材料或信使小姐啦！', 'warn'); render(); return; }
        sim.pounds = Math.round((sim.pounds - 5) * 10) / 10;
        const drop = 28 + (sim.pathway === 'seer' ? 8 : 0);
        sim.risk = Math.max(0, sim.risk - drop);
        sim.san = Math.min(100, sim.san + 8);
        let msg = `🔮 灰雾低语与灵摆指引你避开了潜在杀机（风险 -${drop}，理智 +8）。`;
        if (!sim.hasFormula && Math.random() < 0.35) {
          sim.hasFormula = true;
          msg += ' 更意外获知了下一序列魔药配方！';
        }
        addLog(msg, 'good');
        sfx('playCopperWhistle');
        advanceWeek();
      } else if (kind === 'promote') {
        if (sim.digestion < 100 || !sim.hasFormula || sim.materials < 2) return;
        sim.seq = Math.max(0, sim.seq - 1);
        sim.digestion = 0;
        sim.hasFormula = false;
        sim.materials = 0;
        sim.sp = 100;
        sim.san = Math.min(100, sim.san + 25);
        sim.risk = Math.max(0, sim.risk - 20);
        addLog(`⚗ 魔药入喉，灵体震荡升华——你成功晋升为【${seqName()}】！`, 'promo');
        sfx('playCosmicBell');
        if (!evaluateEndConditions()) {
          sim.week += 1;
          evaluateEndConditions();
        }
      }
      save();
      render();
    }

    function exportEndingCardPng() {
      const ed = ENDINGS[sim.finishedEnding] || ENDINGS.peaceful;
      const pw = PATHWAYS[sim.pathway] || PATHWAYS.seer;
      const canvas = document.createElement('canvas');
      canvas.width = 760;
      canvas.height = 1040;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bg = ctx.createLinearGradient(0, 0, 0, 1040);
      bg.addColorStop(0, '#0f141e');
      bg.addColorStop(0.5, '#19131c');
      bg.addColorStop(1, '#090b10');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 760, 1040);

      ctx.strokeStyle = ed.color;
      ctx.lineWidth = 4;
      ctx.strokeRect(28, 28, 704, 984);
      ctx.lineWidth = 1.2;
      ctx.strokeRect(42, 42, 676, 956);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#b3a895';
      ctx.font = '22px "Noto Serif SC", serif';
      ctx.fillText('明斯克街 15 号 · 诡秘人生结案档案', 380, 118);

      ctx.fillStyle = ed.color;
      ctx.font = 'bold 54px "Noto Serif SC", serif';
      ctx.fillText(`${ed.icon} ${ed.title}`, 380, 230);

      ctx.fillStyle = '#f0e6d2';
      ctx.font = '28px "Noto Serif SC", serif';
      ctx.fillText(`${pw.name} · 终位阶：${seqName()}`, 380, 320);

      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(88, 380, 584, 240);
      ctx.strokeStyle = 'rgba(212,175,55,0.35)';
      ctx.strokeRect(88, 380, 584, 240);

      ctx.fillStyle = '#fde68a';
      ctx.font = '24px "Noto Serif SC", serif';
      ctx.fillText(`存活周数：第 ${Math.min(sim.week, MAX_WEEKS)} 周`, 380, 445);
      ctx.fillText(`结余资产：£${sim.pounds}`, 380, 495);
      ctx.fillText(`理智余量：${sim.san}  ·  灵性：${sim.sp}`, 380, 545);
      ctx.fillText(`已解锁典藏结局：${unlockedEndings.size} / 8`, 380, 595);

      // 结案判词换行
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '24px "Noto Serif SC", serif';
      const txt = ed.quote;
      const mid = Math.ceil(txt.length / 2);
      if (txt.length > 22) {
        ctx.fillText(txt.slice(0, mid), 380, 725);
        ctx.fillText(txt.slice(mid), 380, 770);
      } else {
        ctx.fillText(txt, 380, 745);
      }

      ctx.fillStyle = '#8a7d6a';
      ctx.font = '18px "Noto Serif SC", serif';
      ctx.fillText('诡秘之主 × 宿命之环 · 电子典藏设定集', 380, 940);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `诡秘人生结案卡_${ed.title}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      sfx('playQuillScratch');
    }

    function renderEndingsWall() {
      return `
        <div class="ls-endings-section">
          <div class="ls-section-title">典藏结局收集墙（${unlockedEndings.size} / 8）</div>
          <div class="ls-endings-wall">
            ${Object.values(ENDINGS).map(ed => {
              const got = unlockedEndings.has(ed.id);
              return `<div class="ls-ending-badge ${got ? 'unlocked' : ''}" style="${got ? `border-color:${ed.color}` : ''}">
                <span>${got ? ed.icon : '🔒'}</span>
                <strong style="${got ? `color:${ed.color}` : ''}">${got ? ed.title : '未解锁结局'}</strong>
              </div>`;
            }).join('')}
          </div>
        </div>`;
    }

    function startNewGame() {
      const bg = BACKGROUNDS.find(b => b.id === setupBg) || BACKGROUNDS[0];
      sim = {
        pathway: setupPath,
        bg: bg.id,
        week: 1,
        seq: 9,
        digestion: 0,
        pounds: bg.pounds,
        sp: 80,
        san: bg.id === 'detective' ? 92 : 85,
        risk: bg.id === 'exile' ? 18 : 6,
        hasFormula: false,
        materials: bg.mat,
        luckyBuff: 0,
        pendingEvent: null,
        finishedEnding: null,
        historyLog: [
          { w: 1, text: `1349年夏，你在明斯克街租下带壁炉的小公寓，手持 £${bg.pounds} 开启「${PATHWAYS[setupPath].name}」人生！`, tone: 'good' }
        ]
      };
      marketOpen = false;
      save();
      sfx('playCardFlip');
      render();
    }

    function render() {
      if (!sim) {
        root.innerHTML = `
          <div class="ls-setup-wrap">
            <div class="ls-section-title">① 选择你的初始非凡途径</div>
            <div class="ls-setup-grid">
              ${Object.values(PATHWAYS).map(pw => `
                <button class="ls-choice-card ${setupPath === pw.id ? 'active' : ''}" data-ls-path="${pw.id}" style="--ls-col:${pw.color}">
                  <strong style="color:${pw.color}">${pw.name}</strong>
                  <small>序列9：${pw.seqs[9]} → 序列0：${pw.seqs[0]}</small>
                  <span>${pw.perk}</span>
                </button>`).join('')}
            </div>

            <div class="ls-section-title" style="margin-top:18px;">② 选择你的雾都开局出身</div>
            <div class="ls-setup-grid cols-3">
              ${BACKGROUNDS.map(bg => `
                <button class="ls-choice-card ${setupBg === bg.id ? 'active' : ''}" data-ls-bg="${bg.id}">
                  <strong>${bg.name}</strong>
                  <span>${bg.desc}</span>
                </button>`).join('')}
            </div>

            <div style="margin-top:20px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <button class="btn-primary" id="lsStartBtn" style="padding:10px 24px;font-size:0.95rem;">🎩 搬进明斯克街 15 号 · 开启第 1 周</button>
            </div>
          </div>
          ${renderEndingsWall()}`;

        root.querySelectorAll('[data-ls-path]').forEach(btn => btn.addEventListener('click', () => { setupPath = btn.dataset.lsPath; render(); }));
        root.querySelectorAll('[data-ls-bg]').forEach(btn => btn.addEventListener('click', () => { setupBg = btn.dataset.lsBg; render(); }));
        document.getElementById('lsStartBtn')?.addEventListener('click', startNewGame);
        return;
      }

      const pw = PATHWAYS[sim.pathway] || PATHWAYS.seer;
      const canPromote = !sim.finishedEnding && sim.digestion >= 100 && sim.hasFormula && sim.materials >= 2;
      const fCost = getFormulaCost();
      const mCost = getMatCost();
      const finishedEd = sim.finishedEnding ? ENDINGS[sim.finishedEnding] : null;

      root.innerHTML = `
        <div class="ls-hud-grid">
          <div class="ls-kpi-card"><strong>第 ${Math.min(sim.week, MAX_WEEKS)} / ${MAX_WEEKS} 周</strong><span>${pw.name}${sim.luckyBuff > 0 ? ` · 🍀好运(${sim.luckyBuff})` : ''}</span></div>
          <div class="ls-kpi-card accent"><strong>${escHtml(seqName())}</strong><span>消化 ${sim.digestion}% · 配方 ${sim.hasFormula ? '✓' : '○'} · 主材 ${sim.materials}/2</span></div>
          <div class="ls-kpi-card"><strong>£${sim.pounds}</strong><span>金镑资产（周租 £1.5）</span></div>
          <div class="ls-kpi-card"><strong>灵性 ${sim.sp} / 理智 ${sim.san}</strong><span class="${sim.risk >= 65 ? 'ls-danger' : ''}">隐秘风险 ${sim.risk}%</span></div>
        </div>

        ${finishedEd ? `
          <div class="ls-ending-card" style="border-color:${finishedEd.color}">
            <div style="font-size:2rem;">${finishedEd.icon}</div>
            <h3 style="color:${finishedEd.color};font-size:1.45rem;">结局达成：${finishedEd.title}</h3>
            <p>${escHtml(finishedEd.quote)}</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              <button class="btn-primary" id="lsExportCardBtn">↓ 导出烫金结案卡 PNG</button>
              <button class="btn-ghost" id="lsRestartBtn">↻ 再开新局</button>
            </div>
          </div>` : ''}

        ${sim.pendingEvent ? `
          <div class="ls-event-card">
            <span class="mini-tag" style="border-color:#fbbf24;color:#fde68a;">突发奇遇 · 请做出抉择</span>
            <h3>${escHtml(sim.pendingEvent.title)}</h3>
            <p>${escHtml(sim.pendingEvent.text)}</p>
            <div class="ls-event-choices">
              ${sim.pendingEvent.choices.map((ch, idx) => `
                <button class="btn-primary" data-ls-ev="${idx}" style="padding:7px 14px;font-size:0.8rem;">${escHtml(ch.label)}</button>
              `).join('')}
            </div>
          </div>` : ''}

        <div class="ls-main-grid">
          <div class="ls-panel">
            <div class="ls-section-title" style="display:flex;justify-content:space-between;align-items:center;">
              <span>本周行动（每次推进 1 周）</span>
              <button class="btn-ghost" id="lsResetTopBtn" style="padding:3px 9px;font-size:0.72rem;">↻ 重新开局</button>
            </div>
            <div class="ls-action-grid">
              <button class="ls-action-btn" data-ls-act="work" ${sim.finishedEnding || sim.pendingEvent ? 'disabled' : ''}>
                <strong>🔍 接私家侦探委托</strong>
                <small>赚取金镑 · 有概率缴获主材 · 耗灵性</small>
              </button>
              <button class="ls-action-btn" data-ls-act="act" ${sim.finishedEnding || sim.pendingEvent ? 'disabled' : ''}>
                <strong>🎭 践行扮演法</strong>
                <small>推进魔药消化 +26%–36% · 耗灵性</small>
              </button>
              <button class="ls-action-btn" id="lsToggleMarketBtn" ${sim.finishedEnding || sim.pendingEvent ? 'disabled' : ''}>
                <strong>🗝 地下聚会 / 塔罗交易</strong>
                <small>购买下一序列配方与魔药主材</small>
              </button>
              <button class="ls-action-btn" data-ls-act="rest" ${sim.finishedEnding || sim.pendingEvent ? 'disabled' : ''}>
                <strong>☕ 甜冰茶与炖肉休整</strong>
                <small>耗 £1.5 · 恢复灵性/理智 · 降风险</small>
              </button>
              <button class="ls-action-btn" data-ls-act="divine" ${sim.finishedEnding || sim.pendingEvent ? 'disabled' : ''}>
                <strong>🔮 占卜避险 / 雇佣信使</strong>
                <small>耗 £5 · 大幅降低风险 · 几率得配方</small>
              </button>
              <button class="ls-action-btn promote ${canPromote ? 'ready' : ''}" data-ls-act="promote" ${!canPromote || sim.pendingEvent ? 'disabled' : ''}>
                <strong>⚗ 服食魔药 · 冲刺晋升</strong>
                <small>${canPromote ? '条件已齐！点击立即晋升' : `需消化100% + 配方 + 主材2份`}</small>
              </button>
            </div>

            ${marketOpen && !sim.finishedEnding ? `
              <div class="ls-market-box">
                <div class="ls-market-title">🗝 非凡者地下集市（当前：序列${sim.seq - 1} 升阶材料）</div>
                <div class="ls-market-row">
                  <button class="btn-primary" id="lsBuyFormulaBtn" ${sim.hasFormula || sim.pounds < fCost ? 'disabled' : ''} style="padding:6px 12px;font-size:0.78rem;">
                    ${sim.hasFormula ? '✓ 已拥有配方' : `买序列${Math.max(0, sim.seq - 1)}配方 (£${fCost})`}
                  </button>
                  <button class="btn-primary" id="lsBuyMatBtn" ${sim.materials >= 2 || sim.pounds < mCost ? 'disabled' : ''} style="padding:6px 12px;font-size:0.78rem;">
                    ${sim.materials >= 2 ? '✓ 主材已集齐 (2/2)' : `买主材 1 份 (£${mCost})`}
                  </button>
                  <button class="btn-ghost" id="lsSellIntelBtn" style="padding:6px 12px;font-size:0.78rem;">出售零碎情报 (+£6, 风险+7)</button>
                </div>
              </div>` : ''}
          </div>

          <div class="ls-panel">
            <div class="ls-section-title">雾都生存手记</div>
            <div class="ls-log">
              ${sim.historyLog.map(item => `<div class="ls-log-item ${item.tone}"><strong>W${item.w}</strong> ${escHtml(item.text)}</div>`).join('')}
            </div>
          </div>
        </div>

        ${renderEndingsWall()}`;

      root.querySelectorAll('[data-ls-act]').forEach(btn => {
        btn.addEventListener('click', () => doAction(btn.dataset.lsAct));
      });
      root.querySelectorAll('[data-ls-ev]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ev = sim.pendingEvent;
          if (!ev) return;
          const ch = ev.choices[Number(btn.dataset.lsEv)];
          sim.pendingEvent = null;
          if (ch && ch.fn) ch.fn();
          evaluateEndConditions();
          save();
          render();
        });
      });
      document.getElementById('lsToggleMarketBtn')?.addEventListener('click', () => {
        marketOpen = !marketOpen;
        sfx('playCardFlip');
        render();
      });
      document.getElementById('lsBuyFormulaBtn')?.addEventListener('click', () => {
        if (sim.hasFormula || sim.pounds < fCost) return;
        sim.pounds = Math.round((sim.pounds - fCost) * 10) / 10;
        sim.hasFormula = true;
        addLog(`🗝 在地下集市购得【序列${Math.max(0, sim.seq - 1)}魔药配方】（-£${fCost}）。`, 'good');
        sfx('playQuillScratch');
        save(); render();
      });
      document.getElementById('lsBuyMatBtn')?.addEventListener('click', () => {
        if (sim.materials >= 2 || sim.pounds < mCost) return;
        sim.pounds = Math.round((sim.pounds - mCost) * 10) / 10;
        sim.materials += 1;
        addLog(`🗝 购得珍稀非凡主材 1 份（现 ${sim.materials}/2，-£${mCost}）。`, 'good');
        sfx('playQuillScratch');
        save(); render();
      });
      document.getElementById('lsSellIntelBtn')?.addEventListener('click', () => {
        sim.pounds = Math.round((sim.pounds + 6) * 10) / 10;
        sim.risk = Math.min(100, sim.risk + 7);
        addLog('🗝 将手头八卦倒卖给黑市线人（+£6，风险 +7）。', 'warn');
        evaluateEndConditions();
        save(); render();
      });
      document.getElementById('lsExportCardBtn')?.addEventListener('click', exportEndingCardPng);
      const resetFn = () => { sim = null; save(); render(); };
      document.getElementById('lsRestartBtn')?.addEventListener('click', resetFn);
      document.getElementById('lsResetTopBtn')?.addEventListener('click', resetFn);
    }

    render();
  }

  if (window.LOTMApp) initLifeSim();
  else window.addEventListener('lotm:ready', initLifeSim);
})();
