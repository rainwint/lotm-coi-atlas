// ============================================================
// 诡秘之主 × 宿命之环 — 跨越式升级套件 (upgrade_suite.js)
// 1. 全站拟真 Foley 音效委托联动 + 全局快捷键 M
// 2. 第二部「大阿卡那 → 小阿卡那」秘密网络 & 第四纪「四皇之战」演化沙盘
// 3. 🏆 典藏荣誉陈列馆 (#view-honor) & 4K 烫金全站收藏总览长卷 PNG 导出
// ============================================================
(function () {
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

  function sfx(name, arg) {
    if (window.GothicAudio && typeof window.GothicAudio[name] === 'function') {
      window.GothicAudio[name](arg);
    }
  }

  // ============================================================
  // 1. 全站拟真音效事件委托 & M 键一键静音
  // ============================================================
  function initGlobalFoleySfx() {
    const app = window.LOTMApp;

    document.addEventListener('keydown', (e) => {
      if (/input|textarea|select/i.test((e.target && e.target.tagName) || '')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'm' || e.key === 'M') {
        if (!window.GothicAudio || !window.GothicAudio.toggleSfx) return;
        const on = window.GothicAudio.toggleSfx();
        if (app && app.spawnWhisper) {
          app.spawnWhisper(on ? '🔊 全站拟真音效已开启（按 M 随时静音）' : '🔇 全站拟真音效已静音（与背景歌单独立）');
        }
      }
    });

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      if (target.closest('[data-sfx-custom="1"]')) return;

      // 优先匹配特征最强烈的交互控件
      if (target.closest('.tarot-card .card-flip-btn, .tarot-card-flip, [data-flip]')) {
        sfx('playCardFlip');
        return;
      }
      if (target.closest('.roselle-scrap, [data-da-idx]')) {
        sfx('playPageTurn');
        return;
      }
      if (target.closest('#bronzeTableSvg [data-seat], #bronzeTableSvg .seat-node, .table-seat-node')) {
        sfx('playTableKnock');
        return;
      }
      if (target.closest('#worldMapSvg .map-pin, #pantheonSvg .pantheon-node, #graphSvg .node-group')) {
        sfx('playStarChime');
        return;
      }
      if (target.closest('#oracleOpenBtn')) {
        sfx('playDrawerSlide', true);
        return;
      }
      if (target.closest('#oracleClose, #artifact3dClose, #diaryClose, #compareClose, #prefsClose, #journalClose, #meetingClose, #workshopClose, #relLoreClose')) {
        sfx('playDrawerSlide', false);
        return;
      }
      if (target.closest('#lifeSimRoot button')) {
        const txt = (target.closest('button').textContent || '');
        if (/镑|黑市|买|卖|赚|委托|交易|换算|薪/.test(txt)) sfx('playCoinClink');
        else sfx('playUiClick');
        return;
      }
      if (target.closest('.nav-tab, .sub-nav-btn, .era-btn, #themeToggle, .filter-pill')) {
        sfx('playUiClick');
      }
    });

    // 成就/金印/闯关塔首通盖章音
    window.addEventListener('lotm:action', (e) => {
      const t = e.detail && e.detail.type;
      if (t === 'unlock' || t === 'achievement' || t === 'battle_tower_clear') {
        sfx('playWaxSeal');
      }
    });

    // 货币换算按钮金镑叮当
    const convBox = document.getElementById('currencyConverter');
    if (convBox) {
      convBox.addEventListener('input', () => sfx('playCoinClink'));
    }
  }

  // ============================================================
  // 2. 第二部「大阿卡那 → 小阿卡那」秘密网络 & 第四纪「四皇之战」演化沙盘
  // ============================================================
  const MINOR_NETWORK = [
    {
      major: 'I · 魔术师',
      leaderId: 'fors',
      suit: '权杖（Wands）',
      suitIcon: '🪄',
      color: '#a5b4fc',
      members: [
        { code: '权杖系 · 核心联络', name: '卢米安 / 芙兰卡 / 简娜', note: '承接第二部前期特里尔调查与「愚人节」清剿任务，也是塔罗会直派科尔杜事件的关键枢纽。' },
        { code: '权杖 · 旅途接引', name: '星界与镜中世界暗线', note: '负责为各地小阿卡那提供「记录」旅行门扉、跨国撤离与高危情报加密传递。' }
      ],
      charIds: ['fors', 'lumian', 'franca', 'jenna'],
      brief: '佛尔思在第二部晋升「星之钥」大天使后，一改昔日摸鱼画风，成为最忙碌的大阿卡那导师——几乎所有新晋年轻小阿卡那都曾被她的门扉“丢”进任务现场。'
    },
    {
      major: 'XI · 正义',
      leaderId: 'audrey',
      suit: '宝剑（Swords）',
      suitIcon: '⚔',
      color: '#f4c95d',
      members: [
        { code: '宝剑 · 心理炼金暗网', name: '奥黛丽与梦境治愈团', note: '以鲁恩贵族慈善会、心理医生网络为掩护，潜伏于上流沙龙收集精神污染与邪神异动。' },
        { code: '宝剑 · 梦境战线', name: '愚者先生苏醒辅助队', note: '串联梦境都市与深层潜意识海，在末日逼近前负责维系锚点与心理治疗。' }
      ],
      charIds: ['audrey', 'susie'],
      brief: '奥黛丽执掌观众途径高序列权柄，以「心理炼金」为无形宝剑，优雅而坚定地剖析并斩断来自外神与内心的阴影。'
    },
    {
      major: 'XX · 审判',
      leaderId: 'xio',
      suit: '圣杯（Cups）',
      suitIcon: '🏆',
      color: '#93c5fd',
      members: [
        { code: '圣杯 · 秩序执法', name: '休与军情九处隐线', note: '协调各国官方非凡者机构与塔罗会间的灰色情报互换，处理违禁封印物流出。' },
        { code: '圣杯 · 律法裁决', name: '“禁止”领域机动小组', note: '在贝克兰德与因蒂斯边境打击极光会、魔女教派与失控者走私网。' }
      ],
      charIds: ['xio', 'fors'],
      brief: '休以军情九处与仲裁人途径的秩序权柄为根基，与“魔术师”搭档组成最稳固的大阿卡那执法双璧。'
    },
    {
      major: 'XVII · 星星',
      leaderId: 'leonard',
      suit: '星币（Coins / Pentacles）',
      suitIcon: '🪙',
      color: '#6ee7b7',
      members: [
        { code: '星币 · 红手套小队', name: '伦纳德（黑夜教堂高阶）', note: '对接黑夜女神教会红手套内部行动，在官方与塔罗会之间起到最关键的桥梁作用。' },
        { code: '星币 · 寄生观察网', name: '帕列斯·索罗亚斯德辅助', note: '借助「偷盗者」古老天使的敏锐洞察，专攻时间线漏洞、单片眼镜与阿蒙痕迹排查。' }
      ],
      charIds: ['leonard', 'pallez'],
      brief: '“诗人”伦纳德在第二部已成长为黑夜阵营中坚，既是教会精锐红手套，也是克莱恩沉睡期间最常在暗处巡护故人的老友。'
    },
    {
      major: 'XII · 倒吊人',
      leaderId: 'alger',
      suit: '海陆秘线',
      suitIcon: '⚓',
      color: '#38bdf8',
      members: [
        { code: '教会 · 海神信仰', name: '阿尔杰（新任海神教宗）', note: '整合风暴教会叛离力量与罗思德群岛海神信徒，守护苏尼亚海与西部大陆航道。' },
        { code: '远航 · 遗迹勘探', name: '达尼兹 / 艾德雯娜协作', note: '联动海盗王者与知识教会学者，追踪源堡外溢波动与失落海岛遗迹。' }
      ],
      charIds: ['alger', 'danitz', 'edwina'],
      brief: '最擅长未雨绸缪的倒吊人先生已从幽蓝复仇者船长蜕变为真正执掌海域与信仰的教会领袖，在末日阵线上镇守海上门户。'
    },
    {
      major: 'VII · 战车 & III · 女皇',
      leaderId: 'lumian',
      suit: '特里尔行动组',
      suitIcon: '🔥',
      color: '#fb7185',
      members: [
        { code: '战车 · 烈焰先锋', name: '卢米安·李（红祭司线）', note: '从科尔杜村闭环杀出的破局者，执掌猎人/宿命双途径，直面铁血十字会与镜中特里尔。' },
        { code: '女皇 · 魔女核心', name: '芙兰卡 & 简娜（黑焰双姝）', note: '打入特里尔魔女教派与卷毛狒狒研究会核心，以“现实里的温度”守住同伴理智锚点。' }
      ],
      charIds: ['lumian', 'franca', 'jenna', 'anthony'],
      brief: '第二部《宿命之环》最具生命力的前线三人组（加心理炼金安东尼），由最初受魔术师与审判庇护的小人物，一步步晋升为直面灾祸之城的牌桌执棋者。'
    }
  ];

  const FOURTH_EPOCH_STAGES = [
    {
      id: 'ep1',
      label: '① 所罗门第一帝国',
      years: '第四纪初期 · 黑皇帝独尊',
      summary: '所罗门依托「黑皇帝」途径建立横跨北大陆的庞大帝国，以特伦索斯特、图铎等古老家族为柱石；六大天使之王与古老正神在幕后暗流涌动。',
      powers: [
        { name: '所罗门帝国（黑皇帝）', pct: 85, color: '#a855f7', desc: '执掌扭曲与律法秩序，统御北大陆核心版图。' },
        { name: '图铎 & 特伦索斯特（封臣公爵）', pct: 55, color: '#f59e0b', desc: '彼时尚在所罗门麾下蓄力，暗中受六神与阿蒙、亚当关注。' },
        { name: '南大陆冥皇（萨林格尔）', pct: 48, color: '#64748b', desc: '盘踞拜朗帝国，执掌死神权柄觊觎唯一性。' },
        { name: '六大联合正神教会', pct: 70, color: '#60a5fa', desc: '烈阳、风暴、知识、黑夜等正神联手筹划推翻黑皇帝。' }
      ],
      charIds: ['solomon', 'alista', 'salinger', 'adam', 'amon']
    },
    {
      id: 'ep2',
      label: '② 联合帝国分裂',
      years: '第四纪中期 · 弑帝与图铎反叛',
      summary: '在六神与亚当、阿蒙的暗中扶持下，图铎与特伦索斯特联手弑杀所罗门建立联合帝国；但所罗门借「黑皇帝」复活机制卷土重来，最终裂变成两大敌对帝国。',
      powers: [
        { name: '图铎帝国（准备转血皇帝）', pct: 68, color: '#ef4444', desc: '逼入绝境后吞下红祭司唯一性，陷入半疯癫却战力恐怖。' },
        { name: '特伦索斯特帝国（夜皇）', pct: 72, color: '#38bdf8', desc: '承接六神正统支持，执掌仲裁人律法权柄镇守北境。' },
        { name: '所罗门复活势力', pct: 58, color: '#c084fc', desc: '藉黑皇帝陵墓复活重返战场，与两大昔日封臣死斗。' },
        { name: '冥皇萨林格尔（拜朗）', pct: 60, color: '#94a3b8', desc: '趁北大陆三皇混战，积极扩展南大陆冥界版图。' }
      ],
      charIds: ['alista', 'solomon', 'medici', 'salinger', 'evernight']
    },
    {
      id: 'ep3',
      label: '③ 四皇之战巅峰',
      years: '第四纪晚期 · 众神下场的绞肉机',
      summary: '亚利斯塔·图铎献祭梅迪奇等三位红祭司天使血祭登神为「血皇帝」，特里尔地下化作血色迷宫；四皇与背后正神彻底撕破脸皮，北大陆陷入史无前例的神战。',
      powers: [
        { name: '血皇帝图铎（红祭司·疯神）', pct: 80, color: '#dc2626', desc: '疯癫却无比强大，地下特里尔与灾祸之城阴影交织至今。' },
        { name: '夜皇特伦索斯特（六神盟主）', pct: 78, color: '#60a5fa', desc: '与黑夜、烈阳、风暴联合推进围剿，却也付出惨烈代价。' },
        { name: '黑皇帝所罗门（秩序复辟）', pct: 62, color: '#a855f7', desc: '在夹缝中周旋，最终被联合彻底摧毁主陵墓。' },
        { name: '冥皇萨林格尔（偷袭入场）', pct: 76, color: '#94a3b8', desc: '强行容纳红祭司唯一性试图晋升，引爆「苍白之灾」前奏。' }
      ],
      charIds: ['alista', 'medici', 'solomon', 'salinger', 'cheek']
    },
    {
      id: 'ep4',
      label: '④ 苍白之灾与终局',
      years: '第四纪末 · 四皇尽殁与第五纪曙光',
      summary: '四位皇帝先后陨落，冥皇疯狂席卷南北大陆酿成「苍白之灾」，最终在七神联手与黑夜布局下彻底败亡；神明退回星界，第五纪的鲁恩、因蒂斯等凡人列国自灰烬中诞生。',
      powers: [
        { name: '七大教会正统秩序', pct: 92, color: '#f4c95d', desc: '定型第五纪世界格局，以封印物编号收容四皇遗留灾厄。' },
        { name: '血皇帝与梅迪奇怨灵遗祸', pct: 35, color: '#fb7185', desc: '怨念深埋特里尔地底，成为第二部《宿命之环》核心伏笔。' },
        { name: '冥皇遗蜕与灵教团', pct: 28, color: '#64748b', desc: '拜朗帝国瓦解，阿兹克与死神残余分散南北大陆。' },
        { name: '原初魔女奇克（暗处幸存）', pct: 44, color: '#d8b4fe', desc: '暗中与图铎遗留发生诡异纠缠，静待第五纪镜中复苏。' }
      ],
      charIds: ['evernight', 'azik', 'salinger', 'cheek', 'medici']
    }
  ];

  function initCanonSandtables() {
    const root = document.getElementById('canonSandtableRoot');
    const app = window.LOTMApp;
    if (!root || !app) return;

    let tab = 'minor'; // minor | epoch4
    let stageIdx = 0;

    function render() {
      root.innerHTML = `
        <div class="sandtable-box">
          <div class="sandtable-tabs">
            <button type="button" class="era-btn ${tab === 'minor' ? 'active' : ''}" data-stab="minor">🃏 大阿卡那 → 小阿卡那秘密网络（第二部）</button>
            <button type="button" class="era-btn ${tab === 'epoch4' ? 'active' : ''}" data-stab="epoch4">⚔ 第四纪「四皇之战」演化沙盘</button>
          </div>
          ${tab === 'minor' ? renderMinor() : renderEpoch4()}
        </div>`;

      root.querySelectorAll('[data-stab]').forEach(btn => {
        btn.addEventListener('click', () => { tab = btn.dataset.stab; render(); });
      });
      root.querySelectorAll('[data-ep-idx]').forEach(btn => {
        btn.addEventListener('click', () => { stageIdx = Number(btn.dataset.epIdx); render(); });
      });
      root.querySelectorAll('[data-open-char]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.openChar));
      });
    }

    function renderMinor() {
      return `
        <p class="sandtable-lead">理清第二部《宿命之环》中最容易混淆的塔罗会指挥链：大阿卡那执掌高位隐秘任务，小阿卡那分属权杖、宝剑、圣杯、星币与特里尔前线。</p>
        <div class="minor-net-grid">
          ${MINOR_NETWORK.map(br => `
            <article class="minor-net-card" style="border-top:3px solid ${br.color}">
              <div class="minor-net-head">
                <span class="minor-suit-icon">${br.suitIcon}</span>
                <div>
                  <strong style="color:${br.color}">${escHtml(br.major)}</strong>
                  <small>${escHtml(br.suit)}</small>
                </div>
              </div>
              <p class="minor-net-brief">${escHtml(br.brief)}</p>
              <div class="minor-sub-list">
                ${br.members.map(m => `
                  <div class="minor-sub-item">
                    <span>${escHtml(m.code)} · <strong>${escHtml(m.name)}</strong></span>
                    <small>${escHtml(m.note)}</small>
                  </div>`).join('')}
              </div>
              <div class="rel-chips" style="margin-top:10px;">
                ${br.charIds.map(id => {
                  const c = app.CHAR_MAP[id];
                  return c ? `<button type="button" class="rel-chip" data-open-char="${c.id}">${escHtml(c.name.split('（')[0])}</button>` : '';
                }).join('')}
              </div>
            </article>`).join('')}
        </div>`;
    }

    function renderEpoch4() {
      const st = FOURTH_EPOCH_STAGES[stageIdx] || FOURTH_EPOCH_STAGES[0];
      return `
        <div class="epoch4-steps">
          ${FOURTH_EPOCH_STAGES.map((item, i) => `
            <button type="button" class="era-btn ${i === stageIdx ? 'active' : ''}" data-ep-idx="${i}">${escHtml(item.label)}</button>
          `).join('')}
        </div>
        <div class="epoch4-panel">
          <div class="epoch4-head">
            <h3>${escHtml(st.label)}</h3>
            <span class="mini-tag">${escHtml(st.years)}</span>
          </div>
          <p class="epoch4-summary">${escHtml(st.summary)}</p>
          <div class="epoch4-bars">
            ${st.powers.map(p => `
              <div class="epoch4-bar-row">
                <div class="epoch4-bar-top">
                  <strong style="color:${p.color}">${escHtml(p.name)}</strong>
                  <span>势能 ${p.pct}%</span>
                </div>
                <div class="epoch4-track"><i style="width:${p.pct}%;background:${p.color}"></i></div>
                <small>${escHtml(p.desc)}</small>
              </div>`).join('')}
          </div>
          <div class="rel-chips" style="margin-top:14px;">
            ${st.charIds.map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button type="button" class="rel-chip" data-open-char="${c.id}">${escHtml(c.name.split('（')[0])}</button>` : '';
            }).join('')}
          </div>
        </div>`;
    }

    render();
  }

  // ============================================================
  // 3. 🏆 典藏荣誉陈列馆 (#view-honor) & 4K 烫金长卷 PNG 导出
  // ============================================================
  function collectHonorSnapshot() {
    const app = window.LOTMApp || {};
    const chars = app.CHARS || [];
    const unlocked = new Set(readJson('lotm_unlocked', []));
    const achs = (window.LOTMQuality && window.LOTMQuality.getUnlockedAchievements)
      ? window.LOTMQuality.getUnlockedAchievements()
      : [];
    const allAchs = window.ACHIEVEMENTS || [];
    const diaries = readJson('lotm_diaries', []);
    const career = readJson('lotm_career', { pathway: 'fool', seq: 9, xp: 0 });
    const tower = readJson('lotm_battle_tower', []);
    const potions = readJson('lotm_brewed_potions', []);
    const totalPotions = (window.POTION_RECIPES || []).length || 16;
    const lifeEndings = readJson('lotm_lifesim_endings', []);
    const detSolved = readJson('lotm_detective_solved', []);
    const score = Number(localStorage.getItem('lotm_score') || 0);

    const pUnlock = chars.length ? Math.min(1, unlocked.size / chars.length) : 0;
    const pAch = allAchs.length ? Math.min(1, achs.length / allAchs.length) : 0;
    const pDiary = Math.min(1, diaries.length / 6);
    const pTower = Math.min(1, tower.length / 5);
    const pPotion = Math.min(1, potions.length / totalPotions);
    const pLife = Math.min(1, lifeEndings.length / 8);
    const pDet = Math.min(1, detSolved.length / 3);
    const totalPct = Math.round((pUnlock * 0.22 + pAch * 0.18 + pDiary * 0.10 + pTower * 0.16 + pPotion * 0.12 + pLife * 0.10 + pDet * 0.12) * 100);

    return {
      chars, unlocked, achs, allAchs, diaries, career, tower, potions, totalPotions, lifeEndings, detSolved, score, totalPct
    };
  }

  function drawHonorPosterCanvas(snap) {
    const W = 2160, H = 3240;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 背景渐变与光晕
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0a0d14');
    bg.addColorStop(0.5, '#131622');
    bg.addColorStop(1, '#07090f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W / 2, 540, 40, W / 2, 540, 920);
    glow.addColorStop(0, 'rgba(212,175,55,0.22)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 1500);

    // 星尘
    for (let i = 0; i < 180; i++) {
      const sx = (i * 397) % W;
      const sy = (i * 613) % H;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(244,201,93,0.34)' : 'rgba(255,248,230,0.16)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 4 === 0) ? 3.2 : 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // 维多利亚烫金双边框 + 四角菱形饰
    const gold = '#e5c158';
    const goldDim = 'rgba(229,193,88,0.42)';
    ctx.strokeStyle = gold; ctx.lineWidth = 8; ctx.strokeRect(72, 72, W - 144, H - 144);
    ctx.strokeStyle = goldDim; ctx.lineWidth = 3; ctx.strokeRect(108, 108, W - 216, H - 216);
    [[108,108],[W-108,108],[108,H-108],[W-108,H-108]].forEach(([x,y]) => {
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.moveTo(x, y-22); ctx.lineTo(x+22, y); ctx.lineTo(x, y+22); ctx.lineTo(x-22, y); ctx.closePath(); ctx.fill();
    });

    // 标题
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(244,201,93,0.78)';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('SEFIRAH CASTLE · COLLECTOR HONOR SCROLL', W / 2, 224);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 88px "Noto Serif SC", Georgia, serif';
    ctx.fillText('诡秘之主 × 宿命之环', W / 2, 342);
    ctx.fillStyle = gold;
    ctx.font = 'bold 54px "Noto Serif SC", serif';
    ctx.fillText('灰雾之上 · 典藏荣誉总览长卷', W / 2, 426);

    // 进度圆环
    const cx = W / 2, cy = 670, r = 164;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = gold; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (snap.totalPct / 100)); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 92px Georgia, serif';
    ctx.fillText(`${snap.totalPct}%`, cx, cy + 16);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '30px "Noto Serif SC", serif';
    ctx.fillText(`综合馆藏完成度 · 序列 ${snap.career.seq}`, cx, cy + 72);

    // 6 KPI 烫金铭牌
    const kpis = [
      { l: '人物金印', v: `${snap.unlocked.size} / ${snap.chars.length}` },
      { l: '神秘勋章', v: `${snap.achs.length} / ${snap.allAchs.length || 12}` },
      { l: '五幕闯关塔', v: `${snap.tower.length} / 5` },
      { l: '魔药配方', v: `${snap.potions.length} / ${snap.totalPotions}` },
      { l: '明斯克街结局', v: `${snap.lifeEndings.length} / 8` },
      { l: '因果总积分', v: String(snap.score) }
    ];
    const gx = 190, gy = 920, cw = 560, ch = 168, gap = 50;
    kpis.forEach((k, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = gx + col * (cw + gap), y = gy + row * (ch + 36);
      ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(x, y, cw, ch);
      ctx.strokeStyle = goldDim; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, cw, ch);
      ctx.fillStyle = gold; ctx.font = 'bold 58px Georgia, serif';
      ctx.fillText(k.v, x + cw / 2, y + 82);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '28px "Noto Serif SC", serif';
      ctx.fillText(k.l, x + cw / 2, y + 132);
    });

    // 12 枚神秘学勋章架
    ctx.fillStyle = gold; ctx.font = 'bold 42px "Noto Serif SC", serif';
    ctx.fillText('— 十二枚神秘学勋章 —', W / 2, 1390);
    const achIds = new Set(snap.achs.map(a => a.id));
    (snap.allAchs || []).slice(0, 12).forEach((a, i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 190 + col * 455, y = 1445 + row * 124;
      const on = achIds.has(a.id);
      ctx.fillStyle = on ? 'rgba(229,193,88,0.14)' : 'rgba(255,255,255,0.03)';
      ctx.fillRect(x, y, 420, 96);
      ctx.strokeStyle = on ? gold : 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 2; ctx.strokeRect(x, y, 420, 96);
      ctx.fillStyle = on ? '#fef3c7' : '#64748b';
      ctx.font = 'bold 30px "Noto Serif SC", serif';
      ctx.fillText(`${on ? a.icon : '🔒'} ${a.name}`, x + 210, y + 58);
    });

    // 80 位人物金印星阵
    ctx.fillStyle = gold; ctx.font = 'bold 42px "Noto Serif SC", serif';
    ctx.fillText(`— ${snap.chars.length} 位人物金印星阵 —`, W / 2, 1910);
    snap.chars.forEach((c, i) => {
      const col = i % 10, row = Math.floor(i / 10);
      const x = 190 + col * 180, y = 1970 + row * 116;
      const on = snap.unlocked.has(c.id);
      ctx.fillStyle = on ? 'rgba(229,193,88,0.2)' : 'rgba(255,255,255,0.025)';
      ctx.fillRect(x, y, 162, 92);
      ctx.strokeStyle = on ? gold : 'rgba(255,255,255,0.12)';
      ctx.lineWidth = on ? 2.5 : 1.2;
      ctx.strokeRect(x, y, 162, 92);
      ctx.fillStyle = on ? '#fef08a' : '#64748b';
      ctx.font = 'bold 22px "Noto Serif SC", serif';
      const nm = (c.name || '').split('（')[0].slice(0, 6);
      ctx.fillText(nm, x + 81, y + 56);
    });

    // 底部赞词
    ctx.strokeStyle = goldDim; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(220, 2970); ctx.lineTo(W - 220, 2970); ctx.stroke();
    ctx.fillStyle = '#fef3c7'; ctx.font = 'italic 44px "Noto Serif SC", Georgia, serif';
    ctx.fillText('“赞美愚者！愿你在灰雾与星火间永不迷失自我。”', W / 2, 3055);
    const now = new Date();
    const dStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    ctx.fillStyle = '#94a3b8'; ctx.font = '28px Georgia, serif';
    ctx.fillText(`签发于灰雾之上 · ${dStr} · 4K 典藏长卷 (2160×3240)`, W / 2, 3120);

    return canvas;
  }

  function initHonorShowcase() {
    const root = document.getElementById('honorShowcaseRoot');
    const app = window.LOTMApp;
    if (!root || !app) return;

    let previewUrl = '';
    let lastDims = '';

    function render() {
      const snap = collectHonorSnapshot();
      const achIds = new Set(snap.achs.map(a => a.id));
      const radius = 56;
      const circ = 2 * Math.PI * radius;
      const offset = circ * (1 - snap.totalPct / 100);
      const actLabels = [
        ['act1', '第一幕 · 廷根'],
        ['act2', '第二幕 · 苏尼亚海'],
        ['act3', '第三幕 · 四皇'],
        ['act4', '第四幕 · 源堡阿蒙'],
        ['act5', '第五幕 · 末日星空']
      ];

      root.innerHTML = `
        <div class="honor-hero-card">
          <div class="honor-ring-wrap">
            <svg viewBox="0 0 140 140" width="136" height="136">
              <circle cx="70" cy="70" r="${radius}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="10"/>
              <circle cx="70" cy="70" r="${radius}" fill="none" stroke="#f4c95d" stroke-width="10" stroke-linecap="round"
                stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 70 70)"/>
              <text x="70" y="70" text-anchor="middle" dominant-baseline="central" fill="#fef08a" font-size="28" font-weight="700" font-family="Cinzel,serif">${snap.totalPct}%</text>
            </svg>
            <small>综合馆藏完成度</small>
          </div>
          <div class="honor-hero-info">
            <h3>灰雾之上的馆藏勋阶 · 序列 ${snap.career.seq}</h3>
            <p>汇集全站人物金印、十二枚神秘学勋章、五幕闯关塔战绩、十六道炼金魔药图鉴与明斯克街人生结局，一键生成博物馆级 <strong>4K 烫金长卷 PNG (2160×3240)</strong>。</p>
            <div class="honor-kpi-row">
              <span class="mini-tag">金印 ${snap.unlocked.size}/${snap.chars.length}</span>
              <span class="mini-tag">勋章 ${snap.achs.length}/${snap.allAchs.length || 12}</span>
              <span class="mini-tag">闯关塔 ${snap.tower.length}/5</span>
              <span class="mini-tag">魔药 ${snap.potions.length}/${snap.totalPotions}</span>
              <span class="mini-tag">结局 ${snap.lifeEndings.length}/8</span>
              <span class="mini-tag">探案 ${snap.detSolved.length}/3</span>
              <span class="mini-tag">积分 ${snap.score}</span>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
              <button type="button" class="btn-primary" id="exportHonor4KBtn" data-sfx-custom="1">✦ 导出 4K 烫金收藏长卷 PNG</button>
              <button type="button" class="btn-ghost" id="previewHonor4KBtn" data-sfx-custom="1">${previewUrl ? '↻ 刷新预览' : '◎ 预览 4K 长卷样张'}</button>
              <button type="button" class="btn-ghost" id="honorSyncOpenBtn" data-sfx-custom="1">🔑 灰雾跨设备同步码</button>
            </div>
            ${lastDims ? `<div style="font-size:0.74rem;color:#86efac;margin-top:6px;">✓ 最新生成尺寸：${escHtml(lastDims)}</div>` : ''}
          </div>
        </div>

        ${previewUrl ? `
          <div class="honor-preview-box">
            <img src="${previewUrl}" alt="4K 典藏荣誉长卷预览" />
          </div>` : ''}

        <div class="honor-vitrines-grid">
          <section class="honor-vitrine">
            <h4>① 十二枚神秘学勋章架 (${snap.achs.length}/${snap.allAchs.length || 12})</h4>
            <div class="honor-medal-grid">
              ${(snap.allAchs || []).map(a => {
                const on = achIds.has(a.id);
                return `<div class="honor-medal ${on ? 'lit' : ''}"><span>${on ? a.icon : '🔒'}</span><small>${escHtml(a.name)}</small></div>`;
              }).join('')}
            </div>
          </section>

          <section class="honor-vitrine">
            <h4>② 灰雾牌局 · 五幕闯关塔徽章 (${snap.tower.length}/5)</h4>
            <div class="honor-tower-list">
              ${actLabels.map(([id, lbl]) => {
                const ok = snap.tower.includes(id);
                return `<div class="honor-badge-pill ${ok ? 'lit' : ''}">${ok ? '🏆 ' : '◇ '}${escHtml(lbl)}</div>`;
              }).join('')}
            </div>
            <h4 style="margin-top:16px;">③ 魔药炼金图鉴 & 明斯克街结局</h4>
            <div class="honor-progress-meta">
              <span>🧪 魔药配方已掌握：<strong>${snap.potions.length} / ${snap.totalPotions}</strong></span>
              <span>🎩 人生结局已收集：<strong>${snap.lifeEndings.length} / 8</strong></span>
              <span>📜 罗塞尔日记残页：<strong>${snap.diaries.length} / 6</strong></span>
            </div>
          </section>
        </div>

        <section class="honor-vitrine" style="margin-top:14px;">
          <h4>④ ${snap.chars.length} 位人物金印星阵（点击任意金印直达人物档案）</h4>
          <div class="honor-seals-grid">
            ${snap.chars.map(c => {
              const on = snap.unlocked.has(c.id);
              return `<button type="button" class="honor-seal-btn ${on ? 'lit' : ''}" data-hopen="${c.id}">${escHtml((c.name || '').split('（')[0])}</button>`;
            }).join('')}
          </div>
        </section>`;

      document.getElementById('exportHonor4KBtn')?.addEventListener('click', () => {
        const cvs = drawHonorPosterCanvas(snap);
        lastDims = `${cvs.width}×${cvs.height} px`;
        const link = document.createElement('a');
        link.download = 'LOTM_COI_4K_Honor_Scroll.png';
        link.href = cvs.toDataURL('image/png');
        link.click();
        sfx('playWaxSeal');
        if (app.spawnWhisper) app.spawnWhisper('✦ 4K 烫金典藏长卷（2160×3240）已凝结下载！');
        render();
      });

      document.getElementById('previewHonor4KBtn')?.addEventListener('click', () => {
        const cvs = drawHonorPosterCanvas(snap);
        lastDims = `${cvs.width}×${cvs.height} px`;
        previewUrl = cvs.toDataURL('image/png');
        sfx('playPageTurn');
        render();
      });

      document.getElementById('honorSyncOpenBtn')?.addEventListener('click', () => {
        if (window.LOTMSync && window.LOTMSync.open) window.LOTMSync.open();
        else document.getElementById('syncKeyOpenBtn')?.click();
      });

      root.querySelectorAll('[data-hopen]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.hopen));
      });
    }

    window.addEventListener('lotm:viewchange', (e) => {
      if (e.detail && e.detail.viewName === 'honor') render();
    });
    window.addEventListener('lotm:action', () => {
      if (app.state && app.state.view === 'honor') render();
    });
    render();
  }

  function boot() {
    initGlobalFoleySfx();
    initCanonSandtables();
    initHonorShowcase();
    window.LOTMUpgrade = { collectHonorSnapshot, drawHonorPosterCanvas };
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
