// ============================================================
// 诡秘之主 × 宿命之环 — 颠覆性五重架构升级 (disruptive.js)
// 1. 顶部工具箱下拉减负 + 拟真微音效开关
// 2. 魔镜阿罗德斯 · 情绪陪伴精灵 / 双面模式 / 雷击惩罚 / 全库水波纹问答
// 3. 命运蝴蝶效应 · 原著意难平 IF 线推演沙盘 (#view-iflab)
// 4. 1349–1360+ 命运长河 · 七线时空并行泳道图 (#fateRiverRoot)
// 5. 三轨沉浸阅读路线向导（注入灰雾神殿门户 #homePortalRoot）
// ============================================================
(function () {
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sfx(method) {
    if (window.GothicAudio && typeof window.GothicAudio[method] === 'function') {
      window.GothicAudio[method]();
    }
  }

  // ============================================================
  // 1. 顶部工具箱下拉菜单 + 微音效开关
  // ============================================================
  function initTopbarToolsMenu() {
    const btn = document.getElementById('toolsMenuBtn');
    const pop = document.getElementById('toolsPopover');
    const sfxBtn = document.getElementById('sfxToggleBtn');
    const sfxIcon = document.getElementById('sfxIcon');
    const sfxLabel = document.getElementById('sfxLabel');
    if (!btn || !pop) return;

    function closeMenu() {
      pop.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !pop.classList.contains('open');
      pop.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) sfx('playCardFlip');
    });

    document.addEventListener('click', (e) => {
      if (!pop.contains(e.target) && e.target !== btn) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // 点击抽屉内非防剧透按钮自动收起
    pop.querySelectorAll('button').forEach(b => {
      if (b.id === 'journalOpenBtn' || b.id === 'prefsOpenBtn') {
        b.addEventListener('click', closeMenu);
      }
    });

    if (sfxBtn) {
      const syncSfxUI = () => {
        const on = !window.GothicAudio || window.GothicAudio.sfxEnabled !== false;
        const targets = [
          { el: sfxBtn, ic: sfxIcon, lb: sfxLabel },
          { el: document.getElementById('globalSfxToggle'), ic: document.getElementById('globalSfxIcon'), lb: document.getElementById('globalSfxLabel') },
          { el: document.getElementById('palaceSfxToggle'), ic: document.getElementById('palaceSfxIcon'), lb: document.getElementById('palaceSfxLabel') }
        ];
        targets.forEach(({ el, ic, lb }) => {
          if (!el) return;
          el.classList.toggle('active', on);
          if (ic) ic.textContent = on ? '🔊' : '🔇';
          if (lb) lb.textContent = on ? '音效·开' : '音效·关';
        });
      };
      syncSfxUI();
      if (window.GothicAudio && window.GothicAudio.onSfxChange) {
        window.GothicAudio.onSfxChange(syncSfxUI);
      }
      ['sfxToggleBtn', 'globalSfxToggle', 'palaceSfxToggle'].forEach(id => {
        const el = document.getElementById(id);
        if (!el || el.dataset.sfxBound) return;
        el.dataset.sfxBound = '1';
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (window.GothicAudio && window.GothicAudio.toggleSfx) {
            const nowOn = window.GothicAudio.toggleSfx();
            if (nowOn && window.GothicAudio.playMirrorRipple) window.GothicAudio.playMirrorRipple();
          } else {
            syncSfxUI();
          }
        });
      });
    }

    // 铜哨按钮联动拟真音效
    document.getElementById('summonMessengerBtn')?.addEventListener('click', () => sfx('playCopperWhistle'));
    // 日记按钮联动羽毛笔
    document.addEventListener('click', (e) => {
      if (e.target.closest('.roselle-scrap')) sfx('playQuillScratch');
    });
  }

  // ============================================================
  // 2. 魔镜阿罗德斯 · 情绪价值陪伴 & 双面模式 & 全库问答
  // ============================================================
  function initArrodesCompanion() {
    const app = window.LOTMApp;
    const fab = document.getElementById('arrodesFab');
    const drawer = document.getElementById('arrodesDrawer');
    const closeBtn = document.getElementById('arrodesClose');
    const dot = document.getElementById('arrodesDot');
    const stage = document.getElementById('arrodesStage');
    const replyText = document.getElementById('arrodesReplyText');
    const replyMeta = document.getElementById('arrodesReplyMeta');
    const extraSlot = document.getElementById('arrodesExtraSlot');
    const flash = document.getElementById('lightningFlash');
    const askForm = document.getElementById('arrodesAskForm');
    const askInput = document.getElementById('arrodesAskInput');
    if (!app || !fab || !drawer || !replyText || !replyMeta) return;

    let mode = 'loyal'; // loyal | roast
    let quoteIdx = 0;

    const ROAST_QUESTIONS = [
      '“哼哼，轮到阿罗德斯提问啦！您上一次熬夜刷小说到凌晨几点？╰(￣▽￣)╭”',
      '“请诚实回答：您看《诡秘之主》时，有没有偷偷幻想过戴上单片眼镜吓唬朋友？”',
      '“灵魂拷问时间！如果现在立刻发您一瓶【刺客】魔药，您喝还是不喝？”',
      '“快招来！您有没有对着镜子偷偷念过四句转运颂词并逆走四步？！”',
      '“您觉得……亚当的羽毛笔和阿罗德斯我，谁的文笔更让您心动？”'
    ];

    function timeGreeting() {
      const now = new Date();
      const h = now.getHours();
      const day = now.getDay();
      if (day === 1 && h >= 14 && h <= 16) {
        return '“叮咚！周一 15:00 快到啦！伟大的主人，塔罗会成员们正在灰雾下等您敲桌子呢！O(∩_∩)O”';
      }
      if (h >= 23 || h < 5) {
        return '“已经深夜啦，伟大的主人！再强大的非凡者也要注意休息哦，别让灵性悄悄掉线呀。”';
      }
      if (h >= 5 && h < 11) {
        return '“早安，伟大的主人！新的一天由最忠诚的银镜为您擦亮好运与灵感！O(∩_∩)O”';
      }
      if (h >= 11 && h < 18) {
        return '“午安，伟大的主人！今天想看看哪位神明或哪件封印物的八卦呢？”';
      }
      return '“晚上好，伟大的主人！雾气正浓，适合配上一杯甜冰茶翻阅塔罗档案！”';
    }

    function setMirrorReply(text, meta, extraHtml = '') {
      replyText.textContent = text;
      replyMeta.textContent = meta;
      if (extraSlot) extraSlot.innerHTML = extraHtml;
      if (stage) {
        stage.classList.remove('rippling');
        void stage.offsetWidth;
        stage.classList.add('rippling');
      }
    }

    function triggerLightning() {
      sfx('playLightningZap');
      if (flash) {
        flash.classList.remove('zap');
        void flash.offsetWidth;
        flash.classList.add('zap');
      }
      if (app.updateSanity) app.updateSanity(-5, '“拒绝回答阿罗德斯的问题，被劈出了一缕焦糊味！”');
    }

    function showInterrogation() {
      const q = ROAST_QUESTIONS[Math.floor(Math.random() * ROAST_QUESTIONS.length)];
      setMirrorReply(
        q,
        '⚡ 社死拷问模式 · 不回答可是要挨劈的哦╭(╯^╰)╮',
        `<div class="arrodes-quiz-btns">
          <button class="btn-primary" id="arrHonestBtn" style="padding:5px 10px;font-size:0.74rem;">诚实回答 (+10分)</button>
          <button class="btn-ghost" id="arrRefuseBtn" style="padding:5px 10px;font-size:0.74rem;border-color:#fb7185;color:#fda4af;">拒绝回答 (小心雷击)</button>
        </div>`
      );
      document.getElementById('arrHonestBtn')?.addEventListener('click', () => {
        sfx('playMirrorRipple');
        if (app.addScore) app.addScore(10);
        setMirrorReply('“哇！您竟然这么坦诚！看在您这么可爱的份上，阿罗德斯就放过您啦，积分 +10！O(∩_∩)O”', '回答完毕 · 好感度提升');
      });
      document.getElementById('arrRefuseBtn')?.addEventListener('click', () => {
        triggerLightning();
        setMirrorReply('“轰隆——！竟然敢敷衍本魔镜！尝尝这道‘微小的’银白闪电吧！╭(╯^╰)╮”', '⚡ 已触发雷击惩罚 · 灵性 -5');
      });
    }

    function toggleDrawer(open) {
      const isOpen = open !== undefined ? open : !drawer.classList.contains('open');
      drawer.classList.toggle('open', isOpen);
      if (isOpen) {
        if (dot) dot.classList.remove('pulse');
        sfx('playMirrorRipple');
        if (!replyText.dataset.greeted) {
          replyText.dataset.greeted = '1';
          setMirrorReply(timeGreeting(), '古银魔镜 · 实时情绪问候');
        }
      }
    }

    fab.addEventListener('click', () => toggleDrawer());
    closeBtn?.addEventListener('click', () => toggleDrawer(false));

    drawer.querySelectorAll('[data-amode]').forEach(btn => {
      btn.addEventListener('click', () => {
        drawer.querySelectorAll('[data-amode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.amode;
        sfx('playMirrorRipple');
        if (mode === 'roast') {
          showInterrogation();
        } else {
          setMirrorReply('“伟大的主人！您谦卑的仆人立刻恢复满格彩虹屁模式！O(∩_∩)O”', '👑 忠犬狂吹模式（克莱恩待遇）');
        }
      });
    });

    document.getElementById('arrodesPraiseBtn')?.addEventListener('click', () => {
      sfx('playMirrorRipple');
      const praises = [
        '“赞美您！您翻阅档案的优雅姿态，连最挑剔的占卜家都会忍不住鼓掌！”',
        '“在您耀眼的智慧面前，阿罗德斯的镜面都快要反光过度啦！O(∩_∩)O”',
        '“今天也是充满好运与奇迹的一天，阿罗德斯永远为您照亮前方的迷雾！”',
        '“您比贝克兰德的下午茶还治愈，比灰雾之上的王座还令人安心！”'
      ];
      setMirrorReply(praises[Math.floor(Math.random() * praises.length)], '✨ 专属彩虹屁 · 灵性微充');
      if (app.updateSanity) app.updateSanity(4);
    });

    document.getElementById('arrodesQuoteBtn')?.addEventListener('click', () => {
      sfx('playMirrorRipple');
      const quotes = ((window.CHAR_QUOTES || {}).arodes || {}).quotes || [];
      if (!quotes.length) return;
      quoteIdx = (quoteIdx + 1) % quotes.length;
      const q = quotes[quoteIdx];
      setMirrorReply(q.text, `经典语录 (${quoteIdx + 1}/${quotes.length}) · ${q.scene}`);
    });

    document.getElementById('arrodesQuestionBtn')?.addEventListener('click', () => {
      sfx('playMirrorRipple');
      showInterrogation();
    });

    // 全库水波纹问答
    askForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (askInput && askInput.value || '').trim();
      if (!q) return;
      const ql = q.toLowerCase();
      sfx('playMirrorRipple');

      const charHit = (app.CHARS || []).find(c =>
        `${c.name} ${c.alias || ''} ${c.pathway || ''}`.toLowerCase().includes(ql)
      );
      if (charHit) {
        const sName = charHit.name.split('（')[0];
        setMirrorReply(
          mode === 'loyal'
            ? `“为您照出来啦主人！【${sName}】— ${charHit.pathway || '未知途径'} · ${charHit.seqCurrent || ''}。${(charHit.bio || charHit.summary || '').slice(0, 68)}”`
            : `“哼，想查【${sName}】？看清楚啦：${charHit.pathway || '未知途径'} · ${charHit.seqCurrent || ''}！”`,
          '人物档案镜像直达',
          `<button class="btn-primary" id="arrJumpChar" style="padding:5px 10px;font-size:0.74rem;">展开「${escHtml(sName)}」档案 →</button>`
        );
        document.getElementById('arrJumpChar')?.addEventListener('click', () => app.openDrawer(charHit.id));
        return;
      }

      const artHit = (window.SEALED_ARTIFACTS_ARCHIVE || []).find(a =>
        `${a.code} ${a.name} ${a.origin || ''} ${a.ability || ''}`.toLowerCase().includes(ql)
      );
      if (artHit) {
        setMirrorReply(
          `“这件宝贝我可太熟啦！【${artHit.code === '神奇物品' ? artHit.name : `${artHit.code} · ${artHit.name}`}】（${artHit.origin || artHit.grade}）：${artHit.ability.slice(0, 74)}”`,
          `封印物检索 · ${artHit.grade}`,
          `<button class="btn-primary" id="arrJumpArt" style="padding:5px 10px;font-size:0.74rem;">前往封印物档案室 →</button>`
        );
        document.getElementById('arrJumpArt')?.addEventListener('click', () => app.switchView('atlas'));
        return;
      }

      const msgHit = (window.SPIRIT_MESSENGERS || []).find(m =>
        `${m.name} ${m.trait || ''} ${m.owner || ''}`.toLowerCase().includes(ql)
      );
      if (msgHit) {
        setMirrorReply(
          `“原来您问的是灵界信使【${msgHit.name}】！显著形态：${msgHit.trait}。”`,
          '灵界信使检索',
          `<button class="btn-primary" id="arrJumpMsg" style="padding:5px 10px;font-size:0.74rem;">查看 16 大信使 →</button>`
        );
        document.getElementById('arrJumpMsg')?.addEventListener('click', () => app.switchView('encyclopedia'));
        return;
      }

      const diaryHit = [...(window.ROSELLE_DIARIES || []), ...(window.ROSELLE_DIARY_ARCHIVE || [])].find(d =>
        `${d.title || ''} ${d.text || ''}`.toLowerCase().includes(ql)
      );
      if (diaryHit) {
        setMirrorReply(
          `“我在罗塞尔大帝的中文日记里照到啦！《${diaryHit.title}》：${(diaryHit.text || '').slice(0, 70)}……”`,
          '罗塞尔日记检索',
          `<button class="btn-primary" id="arrJumpDiary" style="padding:5px 10px;font-size:0.74rem;">前往日记典藏 →</button>`
        );
        document.getElementById('arrJumpDiary')?.addEventListener('click', () => app.switchView('career'));
        return;
      }

      setMirrorReply(
        `“呜呜，镜面上暂时没有照到「${q}」……试试搜人物名（如克莱恩、阿蒙、卢米安）、封印物（如无暗十字、堕落水银）或信使吧！”`,
        '未命中条目 · 等待新提问'
      );
    });

    // 暴露全局联动入口供祭坛 / 考级等事件触发彩虹屁与吐槽
    window.LOTMArrodes = {
      notify(text, meta = '镜像实时回应') {
        if (dot) dot.classList.add('pulse');
        if (text) setMirrorReply(text, meta);
      }
    };

    // 站内行为联动脉冲提醒
    window.addEventListener('lotm:action', (e) => {
      const d = e.detail || {};
      if (d.type === 'battle_win') {
        if (dot) dot.classList.add('pulse');
        if (drawer.classList.contains('open')) {
          setMirrorReply('“哇啊啊啊！伟大的主人赢下了 3v3 牌局！简直是战术与美貌的巅峰！O(∩_∩)O”', '🎉 战果实时彩虹屁');
        }
      } else if (d.type === 'exam_done') {
        if (dot) dot.classList.add('pulse');
        setMirrorReply('“交卷啦！不管考成序列几，在阿罗德斯心里您永远是唯一的序列 0！O(∩_∩)O”', '📜 神秘学考级鼓励');
      }
    });
  }

  // ============================================================
  // 3. 命运蝴蝶效应 · 原著意难平 IF 线推演沙盘 (#view-iflab)
  // ============================================================
  const IF_SCENARIOS = [
    {
      id: 'dunn_lives',
      title: '如果邓恩·史密斯在廷根没有牺牲',
      tag: '第一卷意难平',
      color: '#60a5fa',
      chars: ['dunn', 'klein', 'daly', 'ince'],
      canon: [
        { stage: '短期剧变', text: '队长挖出心脏封锁圣骨灰后英勇殉职，“我们拯救了廷根”成为第一部永恒泪点。' },
        { stage: '阵营重构', text: '克莱恩悲痛假死远赴贝克兰德，独立踏上复仇之路，在雨夜与戴莉共舞终结因斯。' },
        { stage: '终局异变', text: '“守护”与“记忆”化作克莱恩最牢固的人性锚点，支撑他一路熬过神战与源堡沉睡。' }
      ],
      branch: [
        { stage: '短期剧变', text: '阿兹克先生提前一步赶到圣赛琳娜教堂，截断 0-08 绝杀，邓恩重伤幸存但遗忘部分过往。' },
        { stage: '阵营重构', text: '值夜者小队未解散，邓恩晋升序列 6 梦魇执事并与戴莉在贝克兰德成婚，廷根成为温情后方。' },
        { stage: '终局异变', text: '克莱恩少了一分孤狼狠厉，但“黑夜之家”锚点更稳固；而因斯逃脱后更早与王室暗流合流，第五卷危机提前引爆。' }
      ]
    },
    {
      id: 'colin_sun',
      title: '如果科林首席活着走出巨人王庭看见太阳',
      tag: '第六卷意难平',
      color: '#fbbf24',
      chars: ['colin', 'derrick', 'lovia', 'klein'],
      canon: [
        { stage: '短期剧变', text: '科林·伊利亚特耗尽最后气力推开巨人王庭大门，以生命换来白银城两千年期盼的破晓。' },
        { stage: '阵营重构', text: '戴里克扛起新生白银城重任，将先辈遗志带往新白银城与星界末日战线。' },
        { stage: '终局异变', text: '“我从未放弃过探索黑暗尽头的光明”化为神弃之地最壮烈的集体信仰铭文。' }
      ],
      branch: [
        { stage: '短期剧变', text: '克莱恩提前以奇迹师权柄强行滞留伤势，洛薇雅独自接下最致命暗影反噬，科林撑过决战。' },
        { stage: '阵营重构', text: '新白银城在苏尼亚海畔迎来活着的双柱石（科林与戴里克），战士途径与太阳途径无缝协同。' },
        { stage: '终局异变', text: '第五纪人类阵营多出一尊半步天使级铁血统帅，在第二部外神末日前线极大分担了鲁恩与海神群岛压力。' }
      ]
    },
    {
      id: 'george3_ascends',
      title: '如果乔治三世成功晋升「黑皇帝」',
      tag: '第五卷惊天转折',
      color: '#e05263',
      chars: ['george3', 'klein', 'trissy', 'adam'],
      canon: [
        { stage: '短期剧变', text: '克莱恩、贝尔纳黛与特莉丝冒死联手捣毁多座陵墓，在最后关头打断成神仪式。' },
        { stage: '阵营重构', text: '乔治三世当场陨落，鲁恩王室元气大伤，黑皇帝宝座再度空悬直至罗塞尔暗中博弈。' },
        { stage: '终局异变', text: '“愚者”一方保住了关键的秩序制衡筹码，避免旧日阵营多出一名冷酷帝王。' }
      ],
      branch: [
        { stage: '短期剧变', text: '亚当的羽毛笔再向前推演一步，特莉丝未能靠近陵墓核心，乔治三世踏碎虚空登临序列 0。' },
        { stage: '阵营重构', text: '鲁恩以“扭曲与秩序”铁腕横扫弗萨克与因蒂斯，北大陆陷入新帝国高压统治，塔罗会被全面通缉。' },
        { stage: '终局异变', text: '罗塞尔失去黑皇帝复活后手，克莱恩被迫放弃贝克兰德根基提前转入星界游击，末日防线裂痕骤增。' }
      ]
    },
    {
      id: 'aurore_saved',
      title: '如果奥萝尔没有被宿命之环吞噬',
      tag: '第二部意难平',
      color: '#fb7185',
      chars: ['aurore', 'lumian', 'fors', 'coi'],
      canon: [
        { stage: '短期剧变', text: '科尔杜村在七次循环中崩溃，奥萝尔的灵魂碎片被封印进卢米安体内，成为他执拗前行的执念。' },
        { stage: '阵营重构', text: '背负复仇与复活双念的卢米安走出废墟，踏入特里尔地下一步步成长为狠辣“阴谋家”与“铁血骑士”。' },
        { stage: '终局异变', text: '姐姐的文字与温柔记忆，始终是卢米安对抗特米博罗斯与原初污染的最后底线。' }
      ],
      branch: [
        { stage: '短期剧变', text: '佛尔思提前数日降临科尔杜村强行切开时间闭环，姐弟俩同时逃出生天并保住完整魂魄。' },
        { stage: '阵营重构', text: '奥萝尔凭借穿越者与占卜/通识天赋迅速成为卷毛狒狒研究会核心智囊，卢米安不必独自承受极致偏执。' },
        { stage: '终局异变', text: '少了一重“破而后立”的绝望驱动，卢米安前期晋升较缓，但特里尔小队将多出一位最冷静稳健的后方军师。' }
      ]
    },
    {
      id: 'amon_wins_half',
      title: '如果阿蒙在源堡终战多赢半步',
      tag: '第八卷巅峰假设',
      color: '#cbd5e1',
      chars: ['amon', 'klein', 'evernight', 'adam'],
      canon: [
        { stage: '短期剧变', text: '克莱恩以“疯子”与人性豪赌击穿阿蒙对生死的执着，逼退双途径真神。' },
        { stage: '阵营重构', text: '克莱恩强行融合源堡陷入长眠，留下“醒来前请守护人间”的温柔约定。' },
        { stage: '终局异变', text: '塔罗会与黑夜、大地、风暴阵营结成守望同盟，撑到第二部梦境都市唤醒之战。' }
      ],
      branch: [
        { stage: '短期剧变', text: '阿蒙在最后一秒窃走克莱恩的人性锚点共鸣，完成对源堡的初步掌控并戴上愚者面具。' },
        { stage: '阵营重构', text: '第五纪迎来史上最荒诞的“阿蒙时代”——所有人每天醒来都要怀疑身边的家人是不是戴着单片眼镜。' },
        { stage: '终局异变', text: '阿蒙以极致的“漏洞”与外神玩起宇宙级欺诈博弈，虽未必屈服外神，却将全人类拖入高危冷酷的理性赌局。' }
      ]
    },
    {
      id: 'salinger_succeeds',
      title: '如果萨林格尔当年成功吞下永暗之河',
      tag: '第四纪远古秘辛',
      color: '#a78bfa',
      chars: ['salinger', 'evernight', 'azik', 'lilith'],
      canon: [
        { stage: '短期剧变', text: '萨林格尔强融红祭司唯一性与永暗之河失控疯癫，掀起席卷南大陆的“苍白之灾”。' },
        { stage: '阵营重构', text: '七大教会联手围剿，冥皇最终陨落，黑夜女神借机收束死神与战神权柄布局千年。' },
        { stage: '终局异变', text: '永暗之河归于理性守护者黑夜手中，成为末日抗衡外神最稳固的支柱之一。' }
      ],
      branch: [
        { stage: '短期剧变', text: '萨林格尔借古老秘术强行稳住疯狂并成功跨出半步旧日门槛，四皇之战彻底失去悬念。' },
        { stage: '阵营重构', text: '冥界与血肉苍白领土席卷南北大陆，黑夜与大地母神被迫转入漫长潜伏等待转机。' },
        { stage: '终局异变', text: '第五纪不再是煤气灯与蒸汽机的维多利亚文明，而是由骨龙、死灵议会与永恒黑夜主导的宏大亡灵纪元。' }
      ]
    }
  ];

  function initButterflySandbox() {
    const app = window.LOTMApp;
    const root = document.getElementById('ifLabRoot');
    if (!app || !root) return;

    let selectedId = IF_SCENARIOS[0].id;
    let branchMode = 'branch'; // branch | canon

    function render() {
      const sc = IF_SCENARIOS.find(x => x.id === selectedId) || IF_SCENARIOS[0];
      const steps = branchMode === 'branch' ? sc.branch : sc.canon;
      root.innerHTML = `
        <div class="iflab-grid">
          <div class="iflab-list">
            ${IF_SCENARIOS.map(item => `
              <button class="iflab-item ${item.id === sc.id ? 'active' : ''}" data-if-id="${item.id}" style="--if-col:${item.color}">
                <span class="mini-tag" style="border-color:${item.color};color:${item.color}">${item.tag}</span>
                <strong>${escHtml(item.title)}</strong>
              </button>`).join('')}
          </div>
          <div class="iflab-stage">
            <div class="iflab-stage-head">
              <div>
                <span class="mini-tag" style="border-color:${sc.color};color:${sc.color}">${sc.tag}</span>
                <h3 style="color:${sc.color};margin-top:6px;">${escHtml(sc.title)}</h3>
              </div>
              <div class="era-switch">
                <button class="era-btn ${branchMode === 'branch' ? 'active' : ''}" data-if-mode="branch">🦋 命运分叉 IF 线</button>
                <button class="era-btn ${branchMode === 'canon' ? 'active' : ''}" data-if-mode="canon">📖 原著正史对照</button>
              </div>
            </div>
            <div class="if-cascade">
              ${steps.map((st, idx) => `
                <article class="if-step-card" style="border-top:3px solid ${branchMode === 'branch' ? sc.color : '#64748b'}">
                  <div class="if-step-num">第 ${idx + 1} 级 · ${st.stage}</div>
                  <p>${escHtml(st.text)}</p>
                </article>`).join('')}
            </div>
            <div class="iflab-foot">
              <div class="rel-chips">
                ${sc.chars.map(cid => {
                  const c = app.CHAR_MAP[cid];
                  return c ? `<button class="rel-chip" data-if-open="${c.id}">${escHtml(c.name.split('（')[0])}</button>` : '';
                }).join('')}
              </div>
              <button class="btn-primary" id="ifExportBtn" style="padding:6px 12px;font-size:0.78rem;">↓ 导出平行世界观测报告 (.md)</button>
            </div>
          </div>
        </div>`;

      root.querySelectorAll('[data-if-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedId = btn.dataset.ifId;
          sfx('playCardFlip');
          render();
        });
      });
      root.querySelectorAll('[data-if-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          branchMode = btn.dataset.ifMode;
          sfx('playMirrorRipple');
          render();
        });
      });
      root.querySelectorAll('[data-if-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.ifOpen));
      });
      document.getElementById('ifExportBtn')?.addEventListener('click', () => {
        const md = [
          `# 平行世界观测报告：${sc.title}`,
          `> 标签：${sc.tag} · 观测日期：${new Date().toLocaleDateString('zh-CN')}`,
          ``,
          `## 🦋 命运分叉 IF 线`,
          ...sc.branch.map((s, i) => `${i + 1}. **${s.stage}**：${s.text}`),
          ``,
          `## 📖 原著正史对照组`,
          ...sc.canon.map((s, i) => `${i + 1}. **${s.stage}**：${s.text}`)
        ].join('\n');
        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `诡秘IF观测_${sc.id}.md`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        sfx('playQuillScratch');
        if (app.spawnWhisper) app.spawnWhisper('🦋 已导出平行世界观测报告 (.md)！');
      });
    }

    render();
  }

  // ============================================================
  // 4. 1349–1360+ 命运长河 · 七线时空并行泳道图 (#fateRiverRoot)
  // ============================================================
  const RIVER_YEARS = ['1349', '1350', '1351', '1352', '1358', '1359', '1360+'];
  const RIVER_LANES = [
    {
      name: '克莱恩 · 7大马甲', color: '#f4c95d',
      events: {
        '1349': { text: '克莱恩·莫雷蒂 → 夏洛克', cid: 'klein' },
        '1350': { text: '格尔曼·斯帕罗 横扫苏尼亚海', cid: 'klein' },
        '1351': { text: '道恩·唐泰斯 潜入贵族圈', cid: 'klein' },
        '1352': { text: '梅林 → 愚者登神沉睡', cid: 'klein' },
        '1358': { text: '源堡长眠 · 抗衡天尊', cid: 'cw' },
        '1359': { text: '现代梦境都市意识死战', cid: 'klein' },
        '1360+': { text: '苏醒回归 · 诡秘之主', cid: 'klein' }
      }
    },
    {
      name: '塔罗会元老', color: '#60a5fa',
      events: {
        '1349': { text: '奥黛丽/阿尔杰初入灰雾', cid: 'audrey' },
        '1350': { text: '佛尔思/埃姆林/嘉德丽雅扩编', cid: 'fors' },
        '1351': { text: '奥黛丽半神 · 戴里克寻光', cid: 'derrick' },
        '1352': { text: '分散传播愚者信仰', cid: 'alger' },
        '1358': { text: '大阿卡那护佑第二部新人', cid: 'fors' },
        '1359': { text: '全员潜入梦境都市唤主', cid: 'audrey' },
        '1360+': { text: '天使之列 · 并肩迎末日', cid: 'leonard' }
      }
    },
    {
      name: '阿蒙与亚当', color: '#cbd5e1',
      events: {
        '1349': { text: '0-08 羽毛笔暗写廷根剧本', cid: 'adam' },
        '1350': { text: '阿蒙分身游荡神弃之地', cid: 'amon' },
        '1351': { text: '贝克兰德初次贴身盯上主角', cid: 'amon' },
        '1352': { text: '源堡终战落败 · 远遁星空', cid: 'amon' },
        '1358': { text: '亚当执棋局 · 布局红祭司', cid: 'adam' },
        '1359': { text: '阿蒙再度现身梦境防线', cid: 'amon' },
        '1360+': { text: '神性与秩序的终极代价', cid: 'adam' }
      }
    },
    {
      name: '正神与神战', color: '#d4af37',
      events: {
        '1349': { text: '廷根黑夜静谧守护', cid: 'evernight' },
        '1350': { text: '海上隐秘暗战加剧', cid: 'leodero' },
        '1351': { text: '黑皇帝仪式破产 · 大战将起', cid: 'george3' },
        '1352': { text: '战神陨落 · 莉莉丝惊天揭秘', cid: 'lilith' },
        '1358': { text: '众神加固星界屏障', cid: 'evernight' },
        '1359': { text: '永暗/灾祸之城暗涌', cid: 'evernight' },
        '1360+': { text: '终末之战 · 全面合击外神', cid: 'evernight' }
      }
    },
    {
      name: '卢米安小队', color: '#fb7185',
      events: {
        '1349': { text: '奥萝尔穿越后隐居科尔杜', cid: 'aurore' },
        '1350': { text: '特里尔地下暗流蛰伏', cid: 'franca' },
        '1351': { text: '战乱阴影波及因蒂斯', cid: 'gardner' },
        '1352': { text: '旧时代落幕前夕的平静', cid: 'lumian' },
        '1358': { text: '科尔杜循环 · 初至特里尔', cid: 'lumian' },
        '1359': { text: '萨瓦党/墓穴/梦境都市', cid: 'jenna' },
        '1360+': { text: '阴阳双途径 · 破环成局', cid: 'lumian' }
      }
    },
    {
      name: '特里尔暗线', color: '#c084fc',
      events: {
        '1349': { text: '魔女教派与铁血十字会潜伏', cid: 'katarina' },
        '1350': { text: '萨瓦党控制市场区秩序', cid: 'gardner' },
        '1351': { text: '红天使梅迪奇伺机脱困', cid: 'medici' },
        '1352': { text: '卷毛狒狒研究会悄然酝酿', cid: 'gandalf' },
        '1358': { text: '愚人节洛基现身挑衅', cid: 'loki' },
        '1359': { text: '镜中特里尔与血皇遗迹揭开', cid: 'cheek' },
        '1360+': { text: '灾祸之城权柄终局争锋', cid: 'medici' }
      }
    },
    {
      name: '星界外神', color: '#e11d48',
      events: {
        '1349': { text: '绯红满月低语侵蚀凡俗', cid: 'mgod' },
        '1350': { text: '玫瑰学派欲望母树渗透', cid: 'mtod' },
        '1351': { text: '门先生求救声回荡星界', cid: 'bethel' },
        '1352': { text: '屏障裂隙扩大 · 末日倒计时', cid: 'mgod' },
        '1358': { text: '宿命之环强行锚定科尔杜', cid: 'coi' },
        '1359': { text: '特米博罗斯诱惑宿命闭环', cid: 'termiboros' },
        '1360+': { text: '群星压境 · 终极旧日对撞', cid: 'mgod' }
      }
    }
  ];

  function initFateRiver() {
    const app = window.LOTMApp;
    const root = document.getElementById('fateRiverRoot');
    if (!app || !root) return;

    let activeYear = '1350';

    function render() {
      const sliceItems = RIVER_LANES.map(lane => ({
        lane: lane.name,
        color: lane.color,
        ev: lane.events[activeYear]
      })).filter(x => x.ev);

      root.innerHTML = `
        <div class="fate-river-wrap">
          <div class="fate-river-grid">
            <div class="fr-corner">泳道 \\ 年份</div>
            ${RIVER_YEARS.map(y => `
              <button class="fr-year-btn ${y === activeYear ? 'active' : ''}" data-fr-year="${y}">${y}</button>
            `).join('')}

            ${RIVER_LANES.map(lane => `
              <div class="fr-lane-label" style="border-left:3px solid ${lane.color}">${lane.name}</div>
              ${RIVER_YEARS.map(y => {
                const ev = lane.events[y];
                return `<div class="fr-cell ${y === activeYear ? 'col-active' : ''}">
                  ${ev ? `<button class="fr-pill" data-fr-open="${ev.cid}" style="border-color:${lane.color}">${escHtml(ev.text)}</button>` : ''}
                </div>`;
              }).join('')}
            `).join('')}
          </div>
        </div>
        <div class="fr-slice-panel">
          <div class="fr-slice-title">⌖ ${activeYear} 年 · 时空交汇速览</div>
          <div class="fr-slice-cards">
            ${sliceItems.map(item => `
              <button class="fr-slice-card" data-fr-open="${item.ev.cid}" style="border-left:3px solid ${item.color}">
                <strong style="color:${item.color}">${item.lane}</strong>
                <span>${escHtml(item.ev.text)}</span>
              </button>`).join('')}
          </div>
        </div>`;

      root.querySelectorAll('[data-fr-year]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeYear = btn.dataset.frYear;
          sfx('playCardFlip');
          render();
        });
      });
      root.querySelectorAll('[data-fr-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.frOpen));
      });
    }

    render();
  }

  // ============================================================
  // 5. 三轨沉浸阅读路线向导（注入灰雾神殿门户 #homePortalRoot）
  // ============================================================
  function injectReadingRoutes() {
    const app = window.LOTMApp;
    const root = document.getElementById('homePortalRoot');
    if (!app || !root || document.getElementById('readingRoutesSection')) return;

    const section = document.createElement('div');
    section.id = 'readingRoutesSection';
    section.style.marginTop = '24px';
    section.innerHTML = `
      <div class="home-section-label">三轨沉浸阅读路线向导</div>
      <div class="reading-routes-grid">
        <article class="route-guide-card" style="border-top:3px solid #4ade80">
          <span class="mini-tag" style="color:#4ade80;border-color:#4ade80">🌱 新手友好 · 防剧透</span>
          <h3>零剧透新人入坑路线</h3>
          <p>自动开启「防剧透护盾」，带你按「关系星图 → 世界海图 → 货币·古语百科」循序渐进走进雾都。</p>
          <div class="route-guide-actions">
            <button class="btn-primary" id="routeNewbieBtn" style="padding:6px 12px;font-size:0.78rem;">开启护盾并启程 →</button>
          </div>
        </article>
        <article class="route-guide-card" style="border-top:3px solid #d4af37">
          <span class="mini-tag" style="color:#fde68a;border-color:#d4af37">🕯 第一部完结重温</span>
          <h3>廷根与贝克兰德情怀线</h3>
          <p>重温 8 大封神名场面、22 席青铜长桌与 1349–1352 命运长河，配乐自动切回雾都黑金主题。</p>
          <div class="route-guide-actions">
            <button class="btn-primary" id="routeBook1Btn" style="padding:6px 12px;font-size:0.78rem;">前往历史孔隙剧场 →</button>
          </div>
        </article>
        <article class="route-guide-card" style="border-top:3px solid #fb7185">
          <span class="mini-tag" style="color:#fb7185;border-color:#fb7185">👑 全剧透考据大师</span>
          <h3>双部镜像 × 宇宙星盘线</h3>
          <p>解锁「双部镜像与伏笔」「命运蝴蝶 IF 沙盘」「68 件封印物考据档案室」与「宇宙神系星盘」。</p>
          <div class="route-guide-actions">
            <button class="btn-primary" id="routeMasterBtn" style="padding:6px 12px;font-size:0.78rem;">进入命运蝴蝶沙盘 →</button>
          </div>
        </article>
      </div>`;
    root.appendChild(section);

    document.getElementById('routeNewbieBtn')?.addEventListener('click', () => {
      if (app.state && !app.state.spoilerHide) {
        document.getElementById('spoilerToggle')?.click();
      }
      if (app.applyTheme) app.applyTheme('book1');
      app.switchView('map');
    });
    document.getElementById('routeBook1Btn')?.addEventListener('click', () => {
      if (app.applyTheme) app.applyTheme('book1');
      app.switchView('theater');
    });
    document.getElementById('routeMasterBtn')?.addEventListener('click', () => {
      if (app.state && app.state.spoilerHide) {
        document.getElementById('spoilerToggle')?.click();
      }
      app.switchView('iflab');
    });
  }

  function initHomeReadingRoutes() {
    injectReadingRoutes();
    window.addEventListener('lotm:viewchange', (e) => {
      if (e.detail && e.detail.viewName === 'home') {
        // 等 masterpiece.js renderPortal() 执行完后再注入，防止被 innerHTML 覆盖
        setTimeout(injectReadingRoutes, 20);
      }
    });
  }

  // ============================================================
  // 6. 仪式魔法与献祭祭坛 · 互动工坊 (#view-altar)
  // ============================================================
  const ALTAR_DEITIES = {
    fool: {
      name: '愚者先生',
      tag: '源堡 · 灰雾之主',
      color: '#d4af37',
      taboo: false,
      candle: 'grey',
      oil: 'moon_mist',
      offering: 'sweet_tea',
      chant: [
        '不属于这个时代的愚者；',
        '灰雾之上的神秘主宰；',
        '执掌好运的黄黑之王。'
      ],
      reply: '灰雾无声翻涌，高背椅方向垂落一道温润金光——“我已听见你的祈祷。”因果积分 +25，魔药消化度 +15%！'
    },
    evernight: {
      name: '黑夜女神',
      tag: '永暗 · 静谧庇佑',
      color: '#93c5fd',
      taboo: false,
      candle: 'black',
      oil: 'night_herb',
      offering: 'silver_coin',
      chant: [
        '比星空更崇高，比永恒更久远的黑夜女神；',
        '绯红之主，隐秘之母；',
        '厄运与恐惧的女皇。'
      ],
      reply: '烛火转作清冷绯红，四周陷入极致的温柔宁静——女神赐予你一夜安眠与隐秘庇佑！因果积分 +25，魔药消化度 +15%！'
    },
    sun: {
      name: '永恒烈阳',
      tag: '混沌海 · 光明契约',
      color: '#facc15',
      taboo: false,
      candle: 'gold',
      oil: 'sun_oil',
      offering: 'gold_emblem',
      chant: [
        '不灭之光，纯洁的化身；',
        '光明与秩序之神；',
        '神圣契约的见证者。'
      ],
      reply: '耀眼的金辉驱散祭坛四周一切阴霾，你感到内心充满了光明与坚定！因果积分 +25，魔药消化度 +15%！'
    },
    steam: {
      name: '蒸汽与机械之神',
      tag: '知识荒野 · 文明工匠',
      color: '#d97706',
      taboo: false,
      candle: 'copper',
      oil: 'machine_oil',
      offering: 'gear_watch',
      chant: [
        '蒸汽与机械的伟大神灵；',
        '工艺与进步的化身；',
        '秩序与齿轮的守护者。'
      ],
      reply: '空气里浮现细密蒸汽与齿轮清鸣，你的思路瞬间如精密机械般豁然开朗！因果积分 +25，魔药消化度 +15%！'
    },
    coi: {
      name: '宿命之环（高危禁忌）',
      tag: '⚠ 星空外神 · 严禁直呼',
      color: '#fb7185',
      taboo: true,
      candle: 'crimson',
      oil: 'thorn_blood',
      offering: 'broken_mirror',
      chant: [
        '永恒运转的命运闭环；',
        '宿命的必然与终局；',
        '救赎与毁灭的银环……'
      ],
      reply: '警告！你刚刚直呼了星空外神的禁忌尊名！猩红环纹撕裂祭坛，阿罗德斯急得冒烟：“快住口啊主人！！！”'
    }
  };

  const ALTAR_CANDLES = [
    { id: 'grey', label: '灰白蜡烛', hex: '#cbd5e1' },
    { id: 'black', label: '漆黑蜡烛', hex: '#475569' },
    { id: 'gold', label: '金黄蜡烛', hex: '#facc15' },
    { id: 'copper', label: '铜青蜡烛', hex: '#2dd4bf' },
    { id: 'crimson', label: '猩红蜡烛', hex: '#f43f5e' }
  ];
  const ALTAR_OILS = [
    { id: 'moon_mist', label: '满月/银雾纯露' },
    { id: 'night_herb', label: '夜香草纯露' },
    { id: 'sun_oil', label: '太阳花精油' },
    { id: 'machine_oil', label: '精炼机油纯露' },
    { id: 'thorn_blood', label: '荆棘血露' }
  ];
  const ALTAR_OFFERINGS = [
    { id: 'sweet_tea', label: '甜冰茶与古金币' },
    { id: 'silver_coin', label: '绯红银币' },
    { id: 'gold_emblem', label: '纯金圣徽' },
    { id: 'gear_watch', label: '齿轮怀表' },
    { id: 'broken_mirror', label: '破碎镜片' }
  ];

  function initRitualAltar() {
    const app = window.LOTMApp;
    const root = document.getElementById('altarWorkshopRoot');
    if (!app || !root) return;

    let deityKey = 'fool';
    let candle = 'grey';
    let oil = 'moon_mist';
    let offering = 'sweet_tea';
    let wallOn = true;
    let chanted = new Set();
    let showHint = false;
    let resultHtml = '';

    function renderAltar() {
      const d = ALTAR_DEITIES[deityKey];
      const candleHex = (ALTAR_CANDLES.find(c => c.id === candle) || ALTAR_CANDLES[0]).hex;
      const allChanted = chanted.size >= 3;

      root.innerHTML = `
        <div class="altar-layout">
          <div class="altar-visual-card" style="border-color:${d.color}">
            <svg viewBox="0 0 360 280" class="altar-svg" aria-label="仪式祭坛示意图">
              <defs>
                <radialGradient id="altarGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="${d.color}" stop-opacity="${wallOn ? '0.28' : '0.08'}"/>
                  <stop offset="100%" stop-color="${d.color}" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <circle cx="180" cy="140" r="126" fill="url(#altarGlow)"/>
              ${wallOn ? `<circle cx="180" cy="140" r="118" fill="none" stroke="${d.color}" stroke-width="2" stroke-dasharray="6 5" opacity="0.82"/>` : ''}
              <rect x="64" y="168" width="232" height="58" rx="10" fill="rgba(20,25,36,0.92)" stroke="${d.color}" stroke-opacity="0.55" stroke-width="1.5"/>
              <line x1="78" y1="184" x2="282" y2="184" stroke="${d.color}" stroke-opacity="0.28"/>

              <!-- 三根仪式蜡烛 -->
              ${[108, 180, 252].map((cx, i) => `
                <g>
                  <rect x="${cx - 9}" y="${i === 1 ? 108 : 122}" width="18" height="${i === 1 ? 60 : 46}" rx="3" fill="${candleHex}" stroke="#fff" stroke-opacity="0.35"/>
                  <ellipse cx="${cx}" cy="${i === 1 ? 94 : 108}" rx="6" ry="11" fill="${d.taboo ? '#ff4d6d' : '#fde68a'}" opacity="${wallOn ? '0.95' : '0.55'}"/>
                  <circle cx="${cx}" cy="${i === 1 ? 94 : 108}" r="14" fill="${d.color}" opacity="0.18"/>
                </g>
              `).join('')}

              <!-- 中央祭品与尊名共鸣环 -->
              <circle cx="180" cy="197" r="14" fill="none" stroke="${d.color}" stroke-width="1.5" opacity="${allChanted ? '1' : '0.45'}"/>
              <text x="180" y="202" text-anchor="middle" fill="#f8fafc" font-size="14">${d.taboo ? '♾' : '◎'}</text>
              <text x="180" y="252" text-anchor="middle" fill="${d.color}" font-size="12" font-family="Noto Serif SC, serif">
                ${escHtml(d.name)} · 尊名共鸣 ${chanted.size}/3 · ${wallOn ? '灵性之墙已闭环' : '未开启灵性之墙'}
              </text>
            </svg>
            ${showHint ? `<div class="altar-hint-box">标准配方：<strong>${ALTAR_CANDLES.find(x => x.id === d.candle).label}</strong> + <strong>${ALTAR_OILS.find(x => x.id === d.oil).label}</strong> + <strong>${ALTAR_OFFERINGS.find(x => x.id === d.offering).label}</strong></div>` : ''}
            ${resultHtml ? `<div class="altar-result ${d.taboo ? 'taboo' : ''}">${resultHtml}</div>` : ''}
          </div>

          <div class="altar-controls-card">
            <div class="altar-step-label">① 选择祈祷存在</div>
            <div class="altar-option-row">
              ${Object.entries(ALTAR_DEITIES).map(([k, info]) => `
                <button class="era-btn ${k === deityKey ? 'active' : ''}" data-adeity="${k}" style="${k === deityKey ? `border-color:${info.color};color:${info.color}` : ''}">${info.name}</button>
              `).join('')}
            </div>

            <div class="altar-step-label">② 挑选蜡烛 · 纯露精油 · 对应祭品</div>
            <div class="altar-select-grid">
              <label><span>仪式蜡烛</span><select id="altarCandleSel" class="select-input">${ALTAR_CANDLES.map(c => `<option value="${c.id}" ${c.id === candle ? 'selected' : ''}>${c.label}</option>`).join('')}</select></label>
              <label><span>纯露精油</span><select id="altarOilSel" class="select-input">${ALTAR_OILS.map(o => `<option value="${o.id}" ${o.id === oil ? 'selected' : ''}>${o.label}</option>`).join('')}</select></label>
              <label><span>祭品媒介</span><select id="altarOfferSel" class="select-input">${ALTAR_OFFERINGS.map(o => `<option value="${o.id}" ${o.id === offering ? 'selected' : ''}>${o.label}</option>`).join('')}</select></label>
            </div>

            <div class="altar-step-label">③ 开启灵性之墙 &amp; 逐句默念三段式尊名</div>
            <div class="altar-chant-list">
              <button class="pill-btn ${wallOn ? 'active' : ''}" id="altarWallBtn">${wallOn ? '✦ 灵性之墙已开启' : '○ 点击绘制灵性之墙'}</button>
              ${d.chant.map((line, i) => `
                <button class="altar-chant-btn ${chanted.has(i) ? 'lit' : ''}" data-achant="${i}">
                  <span>${chanted.has(i) ? '✓' : '·'}</span>
                  <span>${escHtml(line)}</span>
                </button>
              `).join('')}
            </div>

            <div class="altar-actions">
              <button class="btn-primary" id="altarInvokeBtn">✦ 启动仪式 · 祈求回应</button>
              <button class="btn-ghost" id="altarHintBtn">${showHint ? '隐藏提示' : '💡 查看标准配方'}</button>
              <button class="btn-ghost" id="altarResetBtn">↻ 重置祭坛</button>
            </div>
          </div>
        </div>`;

      root.querySelectorAll('[data-adeity]').forEach(btn => {
        btn.addEventListener('click', () => {
          deityKey = btn.dataset.adeity;
          chanted.clear();
          resultHtml = '';
          sfx('playCardFlip');
          renderAltar();
        });
      });
      document.getElementById('altarCandleSel')?.addEventListener('change', (e) => { candle = e.target.value; renderAltar(); });
      document.getElementById('altarOilSel')?.addEventListener('change', (e) => { oil = e.target.value; renderAltar(); });
      document.getElementById('altarOfferSel')?.addEventListener('change', (e) => { offering = e.target.value; renderAltar(); });
      document.getElementById('altarWallBtn')?.addEventListener('click', () => {
        wallOn = !wallOn;
        sfx('playMirrorRipple');
        renderAltar();
      });
      root.querySelectorAll('[data-achant]').forEach(btn => {
        btn.addEventListener('click', () => {
          chanted.add(Number(btn.dataset.achant));
          sfx('playQuillScratch');
          renderAltar();
        });
      });
      document.getElementById('altarHintBtn')?.addEventListener('click', () => {
        showHint = !showHint;
        renderAltar();
      });
      document.getElementById('altarResetBtn')?.addEventListener('click', () => {
        chanted.clear();
        resultHtml = '';
        renderAltar();
      });

      document.getElementById('altarInvokeBtn')?.addEventListener('click', () => {
        if (!wallOn) {
          resultHtml = '⚠ 请先点击绘制「灵性之墙」，避免灵性气息外泄惊动不可名状之物！';
          sfx('playQuillScratch');
          renderAltar();
          return;
        }
        if (chanted.size < 3) {
          resultHtml = '⚠ 请先逐句点亮全部 3 句尊名，否则灵界无法精准锚定回应存在。';
          sfx('playQuillScratch');
          renderAltar();
          return;
        }

        if (d.taboo) {
          const flash = document.getElementById('lightningFlash');
          if (flash) {
            flash.classList.remove('zap');
            void flash.offsetWidth;
            flash.classList.add('zap');
          }
          sfx('playLightningZap');
          if (app.updateSanity) app.updateSanity(-12, '“警告！直呼外神禁忌尊名导致灵性暴跌！”');
          if (window.LOTMArrodes) {
            window.LOTMArrodes.notify('“快住口啊主人！！！那个名字不能念呀，阿罗德斯镜框都震裂了！╭(╯^╰)╮”', '⚡ 外神禁忌警报');
          }
          resultHtml = `<strong>⚡ 仪式失控反噬！</strong><br>${escHtml(d.reply)}<br><small>灵性 -12</small>`;
          renderAltar();
          return;
        }

        const errs = [];
        if (candle !== d.candle) errs.push(`蜡烛应为「${ALTAR_CANDLES.find(x => x.id === d.candle).label}」`);
        if (oil !== d.oil) errs.push(`纯露应为「${ALTAR_OILS.find(x => x.id === d.oil).label}」`);
        if (offering !== d.offering) errs.push(`祭品应为「${ALTAR_OFFERINGS.find(x => x.id === d.offering).label}」`);

        if (errs.length) {
          sfx('playQuillScratch');
          if (window.LOTMArrodes) {
            window.LOTMArrodes.notify(`“嘻嘻，主人您是不是拿错材料啦？${errs[0]} 哦！O(∩_∩)O”`, '🕯 祭坛小贴士');
          }
          resultHtml = `<strong>⚠ 材料未产生完美共振：</strong>${errs.join('、')}。请调整后再试！`;
        } else {
          sfx('playCosmicBell');
          sfx('playMirrorRipple');
          if (app.addScore) app.addScore(25);
          if (window.LOTMImmersion && window.LOTMImmersion.grantXP) {
            window.LOTMImmersion.grantXP(15, `完成${d.name}祈祷仪式`);
          }
          resultHtml = `<strong>✦ 仪式圆满成功！</strong><br>${escHtml(d.reply)}`;
        }
        renderAltar();
      });
    }

    renderAltar();
  }

  // ============================================================
  // 7. 22 途径中高级晋升仪式全典 (#ritualsArchiveGrid)
  // ============================================================
  function initPromotionRitualsArchive() {
    const app = window.LOTMApp;
    const grid = document.getElementById('ritualsArchiveGrid');
    const search = document.getElementById('ritualsArchiveSearch');
    const list = window.PROMOTION_RITUALS || [];
    if (!app || !grid || !list.length) return;

    function render() {
      const q = (search && search.value || '').trim().toLowerCase();
      const filtered = list.filter(item => {
        if (!q) return true;
        const rText = (item.rituals || []).map(r => `${r.seq} ${r.name} ${r.desc}`).join(' ');
        return `${item.pathway} ${item.sefirot} ${item.anchorTip} ${rText}`.toLowerCase().includes(q);
      });

      grid.innerHTML = filtered.map(item => {
        const rep = app.CHAR_MAP[item.repCharId];
        return `<article class="atlas-card ritual-doc-card" style="border-left:3px solid ${item.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
            <h3 style="color:${item.color};margin:0;font-size:1rem;">${escHtml(item.pathway)}</h3>
            <span class="mini-tag" style="border-color:${item.color};color:${item.color}">${escHtml(item.sefirot)}</span>
          </div>
          <div class="ritual-doc-list">
            ${(item.rituals || []).map(r => `
              <div class="ritual-doc-row">
                <strong>${escHtml(r.seq)} · ${escHtml(r.name)}</strong>
                <span>${escHtml(r.desc)}</span>
              </div>
            `).join('')}
          </div>
          <div class="ritual-anchor-tip">⚓ 锚点箴言：${escHtml(item.anchorTip)}</div>
          ${rep ? `<div class="atlas-chars" style="margin-top:8px;"><button class="rel-chip" data-rdoc-open="${rep.id}">代表：${escHtml(rep.name.split('（')[0])}</button></div>` : ''}
        </article>`;
      }).join('') || '<div style="color:var(--text-muted);font-size:0.86rem;">未找到匹配的途径或晋升仪式。</div>';

      grid.querySelectorAll('[data-rdoc-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.rdocOpen));
      });
    }

    search?.addEventListener('input', render);
    render();
  }

  function boot() {
    initTopbarToolsMenu();
    initArrodesCompanion();
    initButterflySandbox();
    initFateRiver();
    initHomeReadingRoutes();
    initRitualAltar();
    initPromotionRitualsArchive();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
