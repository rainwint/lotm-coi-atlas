// ============================================================
// 诡秘之主 × 宿命之环 — 沉浸式颠覆交互引擎
// 含：动态Canvas背景 / 逆走四步入雾仪式 / 4大空间导航 / ⌘K灵视检索 /
//     1349→1360纪元推演 / 双部镜像与伏笔 / 扮演法RPG晋升 / 剧本杀 /
//     罗塞尔日记收集 / 阿蒙单片镜入侵彩蛋 / 3D塔罗牌倾角流光
// ============================================================
(function () {
  const SPACES = {
    star: {
      label: '星图推演',
      views: [
        { id: 'graph', label: '关系星图' },
        { id: 'home', label: '灰雾神殿门户' },
        { id: 'mirror', label: '双部镜像与伏笔' }
      ]
    },
    world: {
      label: '尘世秘境',
      views: [
        { id: 'map', label: '世界海图' },
        { id: 'table', label: '青铜长桌 · 马甲 · 名梗' },
        { id: 'theater', label: '历史孔隙剧场' },
        { id: 'iflab', label: '命运蝴蝶 IF 沙盘' },
        { id: 'altar', label: '仪式魔法祭坛' }
      ]
    },
    codex: {
      label: '典籍图鉴',
      views: [
        { id: 'gallery', label: '3D 塔罗图鉴' },
        { id: 'matrix220', label: '220 序列全景矩阵' },
        { id: 'paths', label: '发展路径' },
        { id: 'atlas', label: '途径与源质' },
        { id: 'pantheon', label: '宇宙神系星盘' },
        { id: 'encyclopedia', label: '货币·古语·爵位百科' },
        { id: 'chronicles', label: '全书大事记' },
        { id: 'grimoire', label: '典藏翻书与打印' }
      ]
    },
    career: {
      label: '非凡生涯',
      views: [
        { id: 'career', label: '扮演晋升 & 剧本杀' },
        { id: 'detective', label: '侦探红线案卷' },
        { id: 'lifesim', label: '明斯克街人生模拟' },
        { id: 'games', label: '灵视游乐场' },
        { id: 'honor', label: '典藏荣誉陈列馆' }
      ]
    }
  };

  const VIEW_TO_SPACE = {};
  Object.entries(SPACES).forEach(([spaceId, cfg]) => {
    cfg.views.forEach(v => { VIEW_TO_SPACE[v.id] = spaceId; });
  });

  // 持久化的扮演法进度与彩蛋状态
  const career = JSON.parse(localStorage.getItem('lotm_career') || 'null') || {
    pathway: 'fool',
    seq: 9,
    xp: 0,
    promoPending: false
  };
  const foundDiaries = new Set(JSON.parse(localStorage.getItem('lotm_diaries') || '[]'));
  const questProgress = JSON.parse(localStorage.getItem('lotm_quests') || 'null') || {
    read: 0, path: 0, diary: 0, story: 0, unlock: 0, amon: 0, claimed: {}
  };
  function saveQuests() {
    localStorage.setItem('lotm_quests', JSON.stringify(questProgress));
  }
  function incQuest(key, delta = 1) {
    if (key === 'diary') questProgress.diary = foundDiaries.size;
    else questProgress[key] = (questProgress[key] || 0) + delta;
    saveQuests();
    if (document.getElementById('view-career')?.classList.contains('active')) renderQuests();
  }
  function renderQuests() {
    const box = document.getElementById('questsContainer');
    if (!box) return;
    const list = window.CAREER_QUESTS || [];
    questProgress.diary = foundDiaries.size;
    box.innerHTML = list.map(q => {
      const cur = Math.min(q.target, questProgress[q.key] || 0);
      const pct = Math.round((cur / q.target) * 100);
      const done = cur >= q.target;
      const claimed = Boolean(questProgress.claimed && questProgress.claimed[q.id]);
      return `<article class="quest-card ${done && !claimed ? 'ready' : ''} ${claimed ? 'claimed' : ''}">
        <div class="quest-top">
          <span class="quest-title">${q.title}</span>
          <span class="mini-tag">${q.tag}</span>
        </div>
        <div class="quest-desc">${q.desc}</div>
        <div class="quest-bar"><div style="width:${pct}%"></div></div>
        <div class="quest-foot">
          <span>进度 ${cur} / ${q.target} · 奖励 +${q.xp}% 消化度</span>
          ${claimed
            ? '<span style="color:#86efac">✓ 已领取</span>'
            : (done
              ? `<button class="btn-primary" data-claim-quest="${q.id}" style="padding:3px 10px;font-size:0.74rem;">领取奖励</button>`
              : '<span>进行中</span>')}
        </div>
      </article>`;
    }).join('');

    box.querySelectorAll('[data-claim-quest]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = list.find(x => x.id === btn.dataset.claimQuest);
        if (!q || (questProgress.claimed && questProgress.claimed[q.id])) return;
        questProgress.claimed = questProgress.claimed || {};
        questProgress.claimed[q.id] = true;
        saveQuests();
        grantXP(q.xp, `完成悬赏：${q.title}`);
        if (window.LOTMApp) window.LOTMApp.addScore(30);
        renderQuests();
      });
    });
  }
  let readCharCount = 0;
  let amonTriggeredOnce = false;
  let eraPlayTimer = null;
  let activeEpochIdx = null;
  let oracleItems = [];
  let oracleSelIdx = 0;

  function saveCareer() {
    localStorage.setItem('lotm_career', JSON.stringify(career));
  }
  function saveDiaries() {
    localStorage.setItem('lotm_diaries', JSON.stringify([...foundDiaries]));
  }

  function getCareerData() {
    const pwMap = (window.BEYONDER_CAREER && window.BEYONDER_CAREER.pathways) || {};
    const pw = pwMap[career.pathway] || pwMap.fool || { name: '占卜家（愚者）', color: '#d4af37', seqs: ['占卜家'] };
    const idx = Math.max(0, Math.min(pw.seqs.length - 1, 9 - career.seq));
    return {
      pw,
      seqTitle: pw.seqs[idx] || '未知',
      seqLabel: `序列${career.seq} · ${pw.seqs[idx] || ''}`
    };
  }

  function getCareerSeat() {
    if (career.seq > 7) return null;
    const { pw, seqTitle } = getCareerData();
    return {
      color: pw.color,
      seqLabel: `序列${career.seq}`,
      title: `${pw.name} · ${seqTitle}`
    };
  }

  // ============================================================
  // 1. 双主题动态 Canvas 背景（雾都灰雾光尘 / 特里尔黄铜齿轮余烬）
  // ============================================================
  function initAmbientCanvas() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, raf = 0, lastTs = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -(0.00012 + Math.random() * 0.00035),
      a: 0.16 + Math.random() * 0.42
    }));

    const gears = [
      { rx: 0.86, ry: 0.22, r: 96, teeth: 14, speed: 0.00009, angle: 0 },
      { rx: 0.92, ry: 0.36, r: 58, teeth: 10, speed: -0.00014, angle: 0.6 },
      { rx: 0.1,  ry: 0.78, r: 84, teeth: 12, speed: 0.00008, angle: 0.3 }
    ];

    function drawGear(cx, cy, r, teeth, angle, color) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < teeth; i++) {
        const a0 = (i / teeth) * Math.PI * 2;
        const a1 = a0 + (Math.PI / teeth) * 0.4;
        const a2 = a0 + (Math.PI / teeth) * 1.0;
        const a3 = a0 + (Math.PI / teeth) * 1.4;
        if (i === 0) ctx.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
        ctx.lineTo(Math.cos(a1) * (r + 9), Math.sin(a1) * (r + 9));
        ctx.lineTo(Math.cos(a2) * (r + 9), Math.sin(a2) * (r + 9));
        ctx.lineTo(Math.cos(a3) * r, Math.sin(a3) * r);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function frame(ts) {
      raf = requestAnimationFrame(frame);
      if (ts - lastTs < 32) return; // 限帧至 ~30fps 保流畅省电
      const dt = Math.min(80, ts - (lastTs || ts));
      lastTs = ts;
      const theme = document.documentElement.getAttribute('data-theme') || 'book1';
      const isBook2 = theme === 'book2';
      const isSefirah = theme === 'sefirah';
      const isForsaken = theme === 'forsaken';

      ctx.clearRect(0, 0, w, h);

      // 雾团/辉光
      const g1 = ctx.createRadialGradient(
        w * (0.2 + Math.sin(ts * 0.00018) * 0.06),
        h * 0.25, 0,
        w * 0.2, h * 0.25, Math.max(w, h) * 0.45
      );
      if (isBook2) g1.addColorStop(0, 'rgba(224,82,99,0.09)');
      else if (isSefirah) g1.addColorStop(0, 'rgba(226,232,240,0.12)');
      else if (isForsaken) g1.addColorStop(0, 'rgba(56,189,248,0.11)');
      else g1.addColorStop(0, 'rgba(180,200,225,0.065)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      if (isBook2) {
        gears.forEach(gr => {
          gr.angle += gr.speed * dt;
          drawGear(w * gr.rx, h * gr.ry, gr.r, gr.teeth, gr.angle, 'rgba(217,159,90,0.14)');
        });
      }

      // 神弃之地：偶尔在背景闪过一缕极细幽蓝雷弧
      if (isForsaken && Math.sin(ts * 0.0023) > 0.985) {
        ctx.save();
        ctx.strokeStyle = 'rgba(125,211,252,0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        let lx = w * (0.2 + ((Math.floor(ts / 900) * 37) % 60) / 100);
        let ly = 0;
        ctx.moveTo(lx, ly);
        for (let s = 1; s <= 6; s++) {
          lx += (s % 2 === 0 ? -1 : 1) * 18;
          ly += h * 0.09;
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
        ctx.restore();
      }

      // 尘埃 / 绯红余烬 / 灰雾光尘 / 幽蓝电花
      motes.forEach(m => {
        m.x = (m.x + m.vx * dt + 1) % 1;
        m.y = (m.y + m.vy * dt + 1) % 1;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, isSefirah ? m.r * 1.3 : m.r, 0, Math.PI * 2);
        if (isBook2) ctx.fillStyle = `rgba(243,136,150,${m.a * 0.72})`;
        else if (isSefirah) ctx.fillStyle = `rgba(241,245,249,${m.a * 0.78})`;
        else if (isForsaken) ctx.fillStyle = `rgba(125,211,252,${m.a * 0.8})`;
        else ctx.fillStyle = `rgba(241,209,118,${m.a * 0.58})`;
        ctx.fill();
      });
    }
    raf = requestAnimationFrame(frame);
    window.addEventListener('beforeunload', () => cancelAnimationFrame(raf));
  }

  // ============================================================
  // 2. 逆走四步 · 入雾开屏仪式
  // ============================================================
  const RITUAL_LINES = [
    '“福生玄黄天尊……”',
    '“福生玄黄天佑……”',
    '“福生玄黄上帝……”',
    '“福生玄黄仙尊……” — 灰雾之门为你敞开！'
  ];

  function openRitualGate(force = false) {
    const gate = document.getElementById('ritualGate');
    if (!gate) return;
    if (!force && localStorage.getItem('lotm_entered') === '1') {
      gate.classList.add('hidden');
      return;
    }
    gate.classList.remove('hidden', 'parting');
    const mantra = document.getElementById('ritualMantra');
    if (mantra) mantra.textContent = '轻触下方四枚脚印，默念转运颂词以推开源堡雾幕';
    const btns = [...gate.querySelectorAll('.ritual-step-btn')];
    btns.forEach(b => { b.classList.remove('lit'); b.disabled = false; });
    gate.dataset.progress = '0';
  }

  function finishRitualGate() {
    const gate = document.getElementById('ritualGate');
    if (!gate) return;
    localStorage.setItem('lotm_entered', '1');
    gate.classList.add('parting');
    setTimeout(() => gate.classList.add('hidden'), 950);
  }

  function initRitualGate() {
    const gate = document.getElementById('ritualGate');
    if (!gate) return;
    const mantra = document.getElementById('ritualMantra');
    const btns = [...gate.querySelectorAll('.ritual-step-btn')];

    btns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const cur = Number(gate.dataset.progress || '0');
        if (idx > cur) {
          if (mantra) mantra.textContent = `请先踏出第 ${cur + 1} 步，顺时针逆走四步方可入雾。`;
          return;
        }
        if (btn.classList.contains('lit')) return;
        btn.classList.add('lit');
        if (mantra) mantra.textContent = RITUAL_LINES[idx];
        gate.dataset.progress = String(idx + 1);
        if (window.GothicAudio) {
          if (idx === 3) window.GothicAudio.playDoorOpen();
          else window.GothicAudio.playFootstep();
        }
        if (idx === 3) {
          setTimeout(finishRitualGate, 650);
        }
      });
    });

    const skip = document.getElementById('ritualSkipBtn');
    if (skip) skip.addEventListener('click', finishRitualGate);
    openRitualGate(false);
  }

  // ============================================================
  // 3. 四大沉浸空间导航 + 二级胶囊子栏
  // ============================================================
  function renderSubNav(activeView) {
    const bar = document.getElementById('subNavBar');
    if (!bar) return;
    const spaceId = VIEW_TO_SPACE[activeView] || 'star';
    const space = SPACES[spaceId];
    document.querySelectorAll('.nav-tab[data-space]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.space === spaceId);
    });
    bar.innerHTML = space.views.map(v =>
      `<button class="sub-nav-btn ${v.id === activeView ? 'active' : ''}" data-subview="${v.id}">${v.label}</button>`
    ).join('');
    bar.querySelectorAll('[data-subview]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.LOTMApp.switchView(btn.dataset.subview);
      });
    });
  }

  function initSpaceNavigation() {
    document.querySelectorAll('.nav-tab[data-space]').forEach(btn => {
      btn.addEventListener('click', () => {
        const space = SPACES[btn.dataset.space];
        if (!space) return;
        const firstView = space.views[0].id;
        window.LOTMApp.switchView(firstView);
      });
    });
    window.addEventListener('lotm:viewchange', e => {
      const v = e.detail && e.detail.viewName;
      renderSubNav(v);
      if (v === 'mirror') renderMirrorView();
      if (v === 'career') renderCareerView();
      if (v === 'atlas') initPathwaySwapper();
    });
    renderSubNav('graph');
  }

  // ============================================================
  // 4. 全局 ⌘K / Ctrl+K 灵视神谕检索
  // ============================================================
  function buildOracleIndex(query) {
    const q = (query || '').trim().toLowerCase();
    const app = window.LOTMApp;
    const hits = [];

    app.CHARS.forEach(c => {
      const hay = [c.name, c.en, c.alias, c.pathway, c.tarot, c.quote].join(' ').toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          tag: '人物',
          title: c.name,
          sub: `${c.tarot} · ${c.pathway}`,
          act: () => app.openDrawer(c.id)
        });
      }
    });

    (window.WORLD_MAP_LOCATIONS || []).forEach(loc => {
      if (q && (loc.name + ' ' + loc.region + ' ' + loc.desc).toLowerCase().includes(q)) {
        hits.push({
          tag: '地标',
          title: loc.name,
          sub: loc.region,
          act: () => app.switchView('map')
        });
      }
    });

    (window.SEFIROT_AND_ARTIFACTS || []).forEach(art => {
      if (q && (art.name + ' ' + art.type + ' ' + art.desc).toLowerCase().includes(q)) {
        hits.push({
          tag: '源质/封印物',
          title: art.name,
          sub: art.type,
          act: () => app.switchView('atlas')
        });
      }
    });

    (window.PATHWAY_ATLAS || []).flatMap(g => g.pathways).forEach(pw => {
      if (q && (pw.name + ' ' + pw.seqs.join(' ')).toLowerCase().includes(q)) {
        hits.push({
          tag: '途径',
          title: pw.name,
          sub: pw.seqs.slice(0, 4).join(' → ') + '…',
          act: () => app.switchView('atlas')
        });
      }
    });

    (window.MEMES || []).forEach(m => {
      if (q && (m.term + ' ' + m.desc).toLowerCase().includes(q)) {
        hits.push({
          tag: '名梗',
          title: `“${m.term}”`,
          sub: m.src,
          act: () => app.switchView('table')
        });
      }
    });

    return hits.slice(0, 14);
  }

  function initOracleSearch() {
    const modal = document.getElementById('oracleModal');
    const openBtn = document.getElementById('oracleOpenBtn');
    const closeBtn = document.getElementById('oracleClose');
    const input = document.getElementById('oracleInput');
    const results = document.getElementById('oracleResults');
    if (!modal || !input || !results) return;

    const renderList = () => {
      const q = input.value.trim();
      if (q.includes('单片眼镜') || q.toLowerCase().includes('amon') || q.includes('阿蒙')) {
        triggerAmonEasterEgg('“在灵视里搜索我的名字……你很有勇气嘛。”');
      }
      oracleItems = buildOracleIndex(q);
      oracleSelIdx = 0;
      if (!oracleItems.length) {
        results.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.86rem;">灰雾没有回应这一关键词，换个尊名、人物或途径试试。</div>`;
        return;
      }
      results.innerHTML = oracleItems.map((it, i) => `
        <button class="oracle-item ${i === 0 ? 'selected' : ''}" data-oidx="${i}">
          <div>
            <div><strong>${it.title}</strong></div>
            <div class="oracle-item-sub">${it.sub}</div>
          </div>
          <span class="mini-tag">${it.tag}</span>
        </button>`).join('');
      results.querySelectorAll('[data-oidx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = oracleItems[Number(btn.dataset.oidx)];
          closeModal();
          if (item) item.act();
        });
      });
    };

    const openModal = () => {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      input.value = '';
      renderList();
      setTimeout(() => input.focus(), 40);
    };
    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    input.addEventListener('input', renderList);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && oracleItems.length) {
        e.preventDefault();
        oracleSelIdx = (oracleSelIdx + 1) % oracleItems.length;
        results.querySelectorAll('.oracle-item').forEach((el, i) => el.classList.toggle('selected', i === oracleSelIdx));
      } else if (e.key === 'ArrowUp' && oracleItems.length) {
        e.preventDefault();
        oracleSelIdx = (oracleSelIdx - 1 + oracleItems.length) % oracleItems.length;
        results.querySelectorAll('.oracle-item').forEach((el, i) => el.classList.toggle('selected', i === oracleSelIdx));
      } else if (e.key === 'Enter' && oracleItems[oracleSelIdx]) {
        e.preventDefault();
        const item = oracleItems[oracleSelIdx];
        closeModal();
        item.act();
      }
    });

    window.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('open')) closeModal();
        else openModal();
      } else if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // ============================================================
  // 5. 星图 1349 → 1360+ 纪元推演播放器
  // ============================================================
  function applyEpoch(epochIdx) {
    const epochs = window.TIMELINE_EPOCHS || [];
    const ep = epochs[epochIdx];
    const app = window.LOTMApp;
    if (!ep || !app) return;
    activeEpochIdx = epochIdx;
    // 开启纪元推演时自动展开已折叠聚落，避免节点被隐藏
    if (app.state && app.state.collapsedFactions && app.state.collapsedFactions.size) {
      app.state.collapsedFactions.clear();
      const bar = document.getElementById('clusterChips');
      if (bar) bar.querySelectorAll('.cluster-chip.collapsed').forEach(b => b.classList.remove('collapsed'));
    }

    const activeSet = new Set(ep.active);
    const fallenSet = new Set(ep.fallen);
    const focusSet = new Set(ep.focus);

    app.nodeEls.forEach((el, id) => {
      const visible = activeSet.has(id);
      el.style.display = visible ? '' : 'none';
      el.classList.toggle('memorial-node', visible && fallenSet.has(id));
      el.classList.toggle('epoch-focus', visible && focusSet.has(id));
      el.classList.remove('dimmed');
    });

    app.edgeEls.forEach(({ rel, line, lbl }) => {
      const show = activeSet.has(rel.from) && activeSet.has(rel.to);
      line.style.display = show ? '' : 'none';
      lbl.style.display = show ? '' : 'none';
      line.classList.toggle('highlighted', show && (focusSet.has(rel.from) && focusSet.has(rel.to)));
      line.classList.remove('dimmed');
      lbl.classList.remove('show');
    });

    const badge = document.getElementById('esYearBadge');
    const desc = document.getElementById('esDesc');
    const chips = document.getElementById('esFocusChips');
    const slider = document.getElementById('esSlider');
    if (slider) slider.value = String(epochIdx);
    if (badge) badge.textContent = `${ep.year} · ${ep.title}`;
    if (desc) desc.textContent = ep.desc;
    if (chips) {
      chips.innerHTML = ep.focus.map(id => {
        const c = app.CHAR_MAP[id];
        return c ? `<button class="rel-chip" data-ep-open="${c.id}">${c.name.split('（')[0]}${fallenSet.has(id) ? ' †' : ''}</button>` : '';
      }).join('');
      chips.querySelectorAll('[data-ep-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.epOpen));
      });
    }
  }

  function exitEpochMode() {
    clearInterval(eraPlayTimer);
    eraPlayTimer = null;
    activeEpochIdx = null;
    const playBtn = document.getElementById('esPlayBtn');
    if (playBtn) playBtn.textContent = '▶ 推演纪元';
    const badge = document.getElementById('esYearBadge');
    const desc = document.getElementById('esDesc');
    const chips = document.getElementById('esFocusChips');
    if (badge) badge.textContent = '双部全景 · 全部星辰';
    if (desc) desc.textContent = '拖动滑块或点击「▶ 推演纪元」，亲眼观看 1349 廷根微光 → 1352 源堡成神 → 1358 特里尔绯红星团点亮的命运轨迹。';
    if (chips) chips.innerHTML = '';
    const app = window.LOTMApp;
    app.nodeEls.forEach(el => el.classList.remove('memorial-node', 'epoch-focus', 'dimmed'));
    app.edgeEls.forEach(({ line, lbl }) => {
      line.classList.remove('highlighted', 'dimmed');
      lbl.classList.remove('show');
    });
    app.applyGraphFilters();
  }

  function initEraScrubber() {
    const slider = document.getElementById('esSlider');
    const playBtn = document.getElementById('esPlayBtn');
    const exitBtn = document.getElementById('esExitBtn');
    if (!slider || !playBtn || !exitBtn) return;

    slider.addEventListener('input', () => {
      if (eraPlayTimer) { clearInterval(eraPlayTimer); eraPlayTimer = null; playBtn.textContent = '▶ 推演纪元'; }
      applyEpoch(Number(slider.value));
    });

    playBtn.addEventListener('click', () => {
      if (eraPlayTimer) {
        clearInterval(eraPlayTimer);
        eraPlayTimer = null;
        playBtn.textContent = '▶ 推演纪元';
        return;
      }
      playBtn.textContent = '❚❚ 暂停推演';
      let cur = activeEpochIdx === null || activeEpochIdx >= 6 ? 0 : activeEpochIdx;
      applyEpoch(cur);
      eraPlayTimer = setInterval(() => {
        cur++;
        if (cur >= (window.TIMELINE_EPOCHS || []).length) {
          clearInterval(eraPlayTimer);
          eraPlayTimer = null;
          playBtn.textContent = '▶ 重新推演';
          return;
        }
        applyEpoch(cur);
      }, 2200);
    });

    exitBtn.addEventListener('click', exitEpochMode);

    // 与旧有 era-btn 联动防冲突
    document.querySelectorAll('.era-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (activeEpochIdx !== null || eraPlayTimer) exitEpochMode();
      });
    });
  }

  // ============================================================
  // 6. 双部镜像对照 & 跨卷伏笔回收链
  // ============================================================
  function renderMirrorView() {
    const mBox = document.getElementById('mirrorContainer');
    const fBox = document.getElementById('foreshadowContainer');
    const app = window.LOTMApp;
    const hideSpoiler = app.state.spoilerHide;

    if (mBox) {
      mBox.innerHTML = (window.BOOK_MIRRORS || []).map(m => `
        <article class="mirror-card">
          <h3>${m.dimension}</h3>
          <div class="mirror-cols">
            <div class="mirror-col b1"><strong>Ⅰ · 诡秘之主</strong>${m.book1}</div>
            <div class="mirror-col b2"><strong>Ⅱ · 宿命之环</strong>${m.book2}</div>
          </div>
        </article>`).join('');
    }

    if (fBox) {
      fBox.innerHTML = (window.FORESHADOW_CHAINS || []).map(fc => `
        <article class="foreshadow-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <h3 style="color:var(--accent-bright);font-size:1rem;">${fc.title}</h3>
            <span class="mini-tag">${fc.tag}</span>
          </div>
          <div class="foreshadow-step"><strong>埋笔：</strong>${fc.plant}</div>
          <div class="foreshadow-step">
            <strong>回收：</strong>
            <span class="${hideSpoiler ? 'spoiler-masked' : ''}">${fc.payoff}</span>
          </div>
          <div class="rel-chips" style="margin-top:10px;">
            ${fc.chars.map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button class="rel-chip" data-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
            }).join('')}
          </div>
        </article>`).join('');
      fBox.querySelectorAll('[data-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.open));
      });
      fBox.querySelectorAll('.spoiler-masked').forEach(el => {
        el.addEventListener('click', () => el.classList.toggle('revealed'));
      });
    }
  }

  // ============================================================
  // 7. 扮演法晋升 RPG + 2 部互动分支文字推理剧本杀
  // ============================================================
  function updateCareerPill() {
    const { seqLabel } = getCareerData();
    const pill = document.getElementById('careerPillText');
    const stat = document.getElementById('careerSeqStat');
    const diaryStat = document.getElementById('diaryCountStat');
    if (pill) pill.textContent = career.seq === 0 ? `${seqLabel} · 真神` : `${seqLabel} ${Math.min(100, career.xp)}%`;
    if (stat) stat.textContent = `序列${career.seq}`;
    if (diaryStat) diaryStat.textContent = `${foundDiaries.size} / ${(window.ROSELLE_DIARIES || []).length}`;
  }

  function grantXP(amount, reason) {
    if (career.seq === 0) return;
    career.xp = Math.min(100, career.xp + amount);
    saveCareer();
    updateCareerPill();
    if (career.xp >= 100 && !career.promoPending) {
      career.promoPending = true;
      saveCareer();
      openPromotionModal();
    } else if (reason && window.LOTMApp) {
      window.LOTMApp.spawnWhisper(`✦ 消化度 +${amount}%（${reason}）`);
    }
  }

  function openPromotionModal() {
    const modal = document.getElementById('ritualPromoModal');
    const title = document.getElementById('promoTitle');
    const prompt = document.getElementById('promoPrompt');
    const opts = document.getElementById('promoOptions');
    const fb = document.getElementById('promoFeedback');
    if (!modal || !opts) return;

    const rituals = (window.BEYONDER_CAREER && window.BEYONDER_CAREER.rituals) || [];
    const r = rituals[(9 - career.seq) % rituals.length];
    const { pw } = getCareerData();
    const nextSeq = Math.max(0, career.seq - 1);
    const nextTitle = pw.seqs[9 - nextSeq] || '未知';

    title.textContent = `即将晋升：序列${nextSeq} · ${nextTitle}`;
    prompt.textContent = r.prompt;
    fb.textContent = '';
    opts.innerHTML = r.options.map((o, i) => `<button class="quiz-option" data-proi="${i}">${o.label}</button>`).join('');
    opts.querySelectorAll('[data-proi]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = r.options[Number(btn.dataset.proi)];
        fb.textContent = chosen.note;
        if (chosen.ok) {
          career.seq = nextSeq;
          career.xp = 0;
          career.promoPending = false;
          saveCareer();
          updateCareerPill();
          if (window.LOTMApp) {
            window.LOTMApp.addScore(50);
            window.LOTMApp.renderBronzeTable();
            window.LOTMApp.spawnWhisper(
              career.seq === 7
                ? '✦ 晋升半神在即，青铜长桌「V · 教皇」已为你点亮专属高背椅！'
                : `✦ 晋升成功！当前位阶：序列${nextSeq} · ${nextTitle}`
            );
          }
          setTimeout(() => {
            modal.classList.remove('open');
            renderCareerView();
          }, 1200);
        } else {
          if (window.LOTMApp) window.LOTMApp.updateSanity(-10);
        }
      });
    });
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderCareerView() {
    const panel = document.getElementById('careerPanel');
    const storiesBox = document.getElementById('storiesContainer');
    const shelf = document.getElementById('diaryShelf');
    const app = window.LOTMApp;
    const { pw, seqTitle } = getCareerData();
    updateCareerPill();
    renderQuests();

    if (panel) {
      const pwMap = (window.BEYONDER_CAREER && window.BEYONDER_CAREER.pathways) || {};
      panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:0.78rem;color:var(--text-muted);">当前非凡身份</div>
            <h3 style="color:${pw.color};font-size:1.35rem;margin-top:2px;">序列${career.seq} · ${seqTitle} <span class="mini-tag" style="margin-left:6px;">${pw.name}</span></h3>
          </div>
          ${career.seq <= 7
            ? `<button class="btn-primary" id="goMySeatBtn">查看我的青铜长桌席位</button>`
            : `<span class="mini-tag">晋升至序列 7 解锁青铜长桌专属席位</span>`}
        </div>
        <div class="career-progress-track"><div class="career-progress-fill" style="width:${career.seq === 0 ? 100 : career.xp}%"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;color:var(--text-muted);">
          <span>${career.seq === 0 ? '已登临真神宝座！' : `魔药消化进度：${career.xp}% / 100%`}</span>
          ${career.promoPending ? `<button class="btn-primary" id="openPromoNowBtn" style="padding:4px 12px;font-size:0.76rem;">开启晋升仪式！</button>` : ''}
        </div>
        <div class="career-pathway-grid">
          ${Object.entries(pwMap).map(([k, info]) =>
            `<button class="career-pw-btn ${k === career.pathway ? 'active' : ''}" data-pick-pw="${k}">${info.name}</button>`
          ).join('')}
        </div>`;

      panel.querySelectorAll('[data-pick-pw]').forEach(btn => {
        btn.addEventListener('click', () => {
          career.pathway = btn.dataset.pickPw;
          saveCareer();
          renderCareerView();
          updateCareerPill();
        });
      });
      const goSeat = document.getElementById('goMySeatBtn');
      if (goSeat) goSeat.addEventListener('click', () => app.switchView('table'));
      const openPromo = document.getElementById('openPromoNowBtn');
      if (openPromo) openPromo.addEventListener('click', openPromotionModal);
    }

    // 渲染两部互动文字推理剧本杀
    if (storiesBox && !storiesBox.dataset.bound) {
      storiesBox.dataset.bound = '1';
      const stories = window.INTERACTIVE_STORIES || [];
      storiesBox.innerHTML = stories.map(st => `
        <article class="story-card" id="story-${st.id}">
          <span class="mini-tag">${st.tag}</span>
          <h3>${st.title}</h3>
          <div style="font-size:0.78rem;color:var(--accent-secondary);margin-bottom:6px;">${st.role}</div>
          <p style="font-size:0.84rem;color:var(--text-muted);">${st.intro}</p>
          <div class="story-box" id="story-stage-${st.id}">
            <button class="btn-primary" data-start-story="${st.id}">踏入剧本</button>
          </div>
        </article>`).join('');

      const playNode = (story, nodeKey) => {
        const stage = document.getElementById(`story-stage-${story.id}`);
        const node = story.nodes[nodeKey];
        if (!stage || !node) return;
        if (node.ending) {
          incQuest('story', 1);
          grantXP(20, `达成结局：${node.title}`);
          stage.innerHTML = `
            <div class="story-speaker">✦ 结局已记录</div>
            <h4 style="color:var(--accent-bright);margin-bottom:6px;">${node.title}</h4>
            <div class="story-text">${node.text}</div>
            <div class="rel-chips" style="margin-bottom:10px;">
              ${(node.chars || []).map(id => {
                const c = app.CHAR_MAP[id];
                return c ? `<button class="rel-chip" data-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
              }).join('')}
            </div>
            <button class="btn-ghost" data-start-story="${story.id}">重玩此剧本探索其他结局</button>`;
          stage.querySelectorAll('[data-open]').forEach(btn => {
            btn.addEventListener('click', () => app.openDrawer(btn.dataset.open));
          });
          stage.querySelectorAll('[data-start-story]').forEach(btn => {
            btn.addEventListener('click', () => playNode(story, 'start'));
          });
          return;
        }

        stage.innerHTML = `
          <div class="story-speaker">${node.speaker}</div>
          <div class="story-text">${node.text}</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${node.choices.map((ch, i) => `<button class="quiz-option" data-sc="${i}">${ch.label}</button>`).join('')}
          </div>`;
        stage.querySelectorAll('[data-sc]').forEach(btn => {
          btn.addEventListener('click', () => {
            const ch = node.choices[Number(btn.dataset.sc)];
            if (ch.sanity) app.updateSanity(ch.sanity);
            if (ch.xp) grantXP(ch.xp, story.title);
            if (window.GothicAudio) window.GothicAudio.playPageTurn();
            playNode(story, ch.next);
          });
        });
      };

      storiesBox.querySelectorAll('[data-start-story]').forEach(btn => {
        btn.addEventListener('click', () => {
          const st = stories.find(x => x.id === btn.dataset.startStory);
          if (st) playNode(st, 'start');
        });
      });
    }

    // 渲染罗塞尔日记收集架
    if (shelf) {
      shelf.innerHTML = (window.ROSELLE_DIARIES || []).map(d => {
        const found = foundDiaries.has(d.id);
        return `<div class="diary-slot ${found ? 'found' : ''}" data-open-diary="${d.id}">
          ${found ? `📜 <strong>${d.title}</strong><div style="font-size:0.72rem;color:var(--text-muted);margin-top:3px;">${d.date} · 点击重读</div>`
                  : `🔒 散落于「${d.posLabel}」`}
        </div>`;
      }).join('');
      shelf.querySelectorAll('[data-open-diary]').forEach(el => {
        if (foundDiaries.has(el.dataset.openDiary)) {
          el.addEventListener('click', () => openDiaryModal(el.dataset.openDiary));
        }
      });
    }
  }

  // ============================================================
  // 8. 灵魂彩蛋：罗塞尔中文日记残页 + 阿蒙单片镜入侵
  // ============================================================
  function openDiaryModal(diaryId) {
    const d = (window.ROSELLE_DIARIES || []).find(x => x.id === diaryId);
    const modal = document.getElementById('diaryModal');
    if (!d || !modal) return;

    document.getElementById('diaryPaperMeta').textContent = `${d.date} · 发现于 ${d.posLabel}`;
    document.getElementById('diaryPaperTitle').textContent = d.title;
    document.getElementById('diaryPaperBody').textContent = d.text;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    if (!foundDiaries.has(d.id)) {
      foundDiaries.add(d.id);
      saveDiaries();
      incQuest('diary', 0);
      document.querySelectorAll(`.roselle-scrap[data-diary="${d.id}"]`).forEach(btn => {
        btn.classList.add('found');
        btn.textContent = `✓ ${btn.textContent.replace('📜 ', '')}`;
      });
      grantXP(foundDiaries.size === 6 ? 40 : 15, foundDiaries.size === 6 ? '集齐6页罗塞尔日记！' : '收集罗塞尔残页');
      if (window.GothicAudio) window.GothicAudio.playPageTurn();
    }
    updateCareerPill();
  }

  function triggerAmonEasterEgg(msg) {
    const banner = document.getElementById('amonBanner');
    const txt = document.getElementById('amonText');
    const sigil = document.getElementById('brandSigil');
    if (!banner || !sigil) return;
    document.body.classList.add('amon-invaded');
    sigil.textContent = '🧐';
    if (txt && msg) txt.textContent = msg;
    banner.classList.add('show');
    if (window.GothicAudio) window.GothicAudio.playCosmicBell();
  }

  function exportTarotMemberCard() {
    const app = window.LOTMApp;
    if (!app) return;
    const isBook2 = app.state.theme === 'book2';
    const bgTop = isBook2 ? '#1a0b12' : '#0b0e17';
    const bgBot = isBook2 ? '#0e050a' : '#05070c';
    const gold = isBook2 ? '#f4a261' : '#e5c158';
    const goldDim = isBook2 ? 'rgba(244,162,97,0.42)' : 'rgba(229,193,88,0.42)';
    const accent = isBook2 ? '#e05263' : '#8ab89f';
    const textMain = '#f5eadb';
    const textMuted = 'rgba(240,230,210,0.68)';

    const W = 800, H = 1240;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 背景渐变与星点
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, bgTop);
    grad.addColorStop(0.55, isBook2 ? '#160a10' : '#101422');
    grad.addColorStop(1, bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 微弱放射光晕
    const rad = ctx.createRadialGradient(W / 2, 315, 16, W / 2, 315, 320);
    rad.addColorStop(0, isBook2 ? 'rgba(224,82,99,0.20)' : 'rgba(212,175,55,0.18)');
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, 680);

    // 装饰星尘
    for (let i = 0; i < 65; i++) {
      const sx = (i * 173) % W;
      const sy = (i * 257) % H;
      const r = (i % 3 === 0) ? 1.8 : 1.0;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(245,234,219,0.28)' : goldDim;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 烫金双线框（使用兼容度最高的 rect / strokeRect）
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 32, W - 64, H - 64);
    ctx.strokeStyle = goldDim;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    // 四角小菱形饰角
    [[48,48],[W-48,48],[48,H-48],[W-48,H-48]].forEach(([cx, cy]) => {
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx + 10, cy);
      ctx.lineTo(cx, cy + 10);
      ctx.lineTo(cx - 10, cy);
      ctx.closePath();
      ctx.fill();
    });

    // 顶部英文/中文标题
    ctx.textAlign = 'center';
    ctx.fillStyle = gold;
    ctx.font = 'bold 28px Georgia, "Noto Serif SC", serif';
    ctx.fillText('TAROT CLUB · 非凡者典藏名片', W / 2, 120);
    ctx.fillStyle = textMuted;
    ctx.font = '16px "Noto Serif SC", sans-serif';
    ctx.fillText(isBook2 ? '特里尔绯红 · 宿命之环纪元' : '雾都黑金 · 灰雾之上纪元', W / 2, 154);

    // 分隔线
    ctx.strokeStyle = goldDim;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(140, 178); ctx.lineTo(W - 140, 178); ctx.stroke();

    // 中央星徽
    const cx = W / 2, cy = 315;
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 98, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = goldDim;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, 78, 0, Math.PI * 2); ctx.stroke();

    // 六芒星
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 72); ctx.lineTo(cx + 62, cy + 36); ctx.lineTo(cx - 62, cy + 36); ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy + 72); ctx.lineTo(cx + 62, cy - 36); ctx.lineTo(cx - 62, cy - 36); ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = gold;
    ctx.font = 'bold 54px Georgia, serif';
    ctx.fillText('◎', cx, cy + 18);

    // 当前序列与途径
    const { pw, seqTitle } = getCareerData();
    ctx.fillStyle = textMuted;
    ctx.font = '17px "Noto Serif SC", sans-serif';
    ctx.fillText('当前扮演身份', W / 2, 466);

    ctx.fillStyle = pw.color || gold;
    ctx.font = 'bold 42px "Noto Serif SC", Georgia, serif';
    ctx.fillText(`序列 ${career.seq} · ${seqTitle}`, W / 2, 522);

    ctx.fillStyle = accent;
    ctx.font = '20px "Noto Serif SC", sans-serif';
    ctx.fillText(`${pw.name}${career.seq <= 7 ? '  |  青铜长桌「V」席已点亮' : ''}`, W / 2, 560);

    // 魔药消化度进度条
    const pct = career.seq === 0 ? 100 : Math.min(100, Math.max(0, career.xp || 0));
    const barX = 120, barY = 594, barW = W - 240, barH = 22;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = pw.color || gold;
    ctx.fillRect(barX, barY, (barW * pct) / 100, barH);
    ctx.strokeStyle = goldDim;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(barX, barY, barW, barH);

    ctx.fillStyle = textMain;
    ctx.font = '15px "Noto Serif SC", sans-serif';
    ctx.fillText(career.seq === 0 ? '魔药消化度：100%（已登临真神宝座）' : `魔药消化度：${pct}% / 100%`, W / 2, 646);

    // 四格战绩数据
    const unlockedCount = app.state.unlocked ? app.state.unlocked.size : 0;
    const totalChars = app.CHARS ? app.CHARS.length : 68;
    const diaryTotal = (window.ROSELLE_DIARIES || []).length || 6;
    const favCount = app.state.favorites ? app.state.favorites.size : 0;
    const scoreVal = Number(app.state.score || 0);

    const cells = [
      { label: '图鉴金印', val: `${unlockedCount} / ${totalChars}` },
      { label: '罗塞尔日记', val: `${foundDiaries.size} / ${diaryTotal}` },
      { label: '本命收藏', val: `${favCount} 位` },
      { label: '因果总积分', val: String(scoreVal) }
    ];
    const gridX = 96, gridY = 686, cellW = 288, cellH = 112, gap = 32;
    cells.forEach((cell, idx) => {
      const col = idx % 2, row = Math.floor(idx / 2);
      const x = gridX + col * (cellW + gap);
      const y = gridY + row * (cellH + 22);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(x, y, cellW, cellH);
      ctx.strokeStyle = goldDim;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x, y, cellW, cellH);
      ctx.fillStyle = gold;
      ctx.font = 'bold 34px Georgia, "Noto Serif SC", serif';
      ctx.fillText(cell.val, x + cellW / 2, y + 54);
      ctx.fillStyle = textMuted;
      ctx.font = '16px "Noto Serif SC", sans-serif';
      ctx.fillText(cell.label, x + cellW / 2, y + 86);
    });

    // 成就勋章烫金印记
    const achList = (window.LOTMQuality && window.LOTMQuality.getUnlockedAchievements)
      ? window.LOTMQuality.getUnlockedAchievements()
      : [];
    const achTotal = (window.ACHIEVEMENTS || []).length || 12;
    ctx.fillStyle = gold;
    ctx.font = 'bold 16px "Noto Serif SC", sans-serif';
    ctx.fillText(`— 神秘学勋章 (${achList.length} / ${achTotal}) —`, W / 2, 964);
    ctx.fillStyle = textMain;
    ctx.font = '20px "Noto Serif SC", sans-serif';
    const achText = achList.length
      ? achList.slice(0, 8).map(a => a.icon).join('  ') + (achList.length > 8 ? `  +${achList.length - 8}` : '')
      : '尚未解锁勋章 · 踏入灰雾开启探索';
    ctx.fillText(achText, W / 2, 998);

    // 本命羁绊名单
    const favIds = app.state.favorites ? [...app.state.favorites] : [];
    const favNames = favIds.slice(0, 6).map(id => {
      const ch = app.CHAR_MAP[id];
      return ch ? ch.name.split('（')[0] : '';
    }).filter(Boolean);
    const bondLine = favNames.length
      ? `${favNames.join(' · ')}${favIds.length > 6 ? ' 等' : ''}`
      : '等待缔结羁绊';

    ctx.fillStyle = textMuted;
    ctx.font = '15px "Noto Serif SC", sans-serif';
    ctx.fillText('— 本命羁绊 —', W / 2, 1038);
    ctx.fillStyle = textMain;
    ctx.font = '21px "Noto Serif SC", serif';
    ctx.fillText(bondLine, W / 2, 1072);

    // 底部愚者祝福与日期
    ctx.strokeStyle = goldDim;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(140, 1104); ctx.lineTo(W - 140, 1104); ctx.stroke();

    ctx.fillStyle = gold;
    ctx.font = 'italic 19px "Noto Serif SC", Georgia, serif';
    ctx.fillText('“赞美愚者！愿你在雾与星火间永不迷失自我。”', W / 2, 1140);

    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    ctx.fillStyle = textMuted;
    ctx.font = '14px Georgia, "Noto Serif SC", sans-serif';
    ctx.fillText(`签发于灰雾之上 · ${dateStr} · 诡秘之主 × 宿命之环`, W / 2, 1172);

    const link = document.createElement('a');
    link.download = '我的塔罗会名片.png';
    link.href = canvas.toDataURL('image/png');
    link.click();

    if (window.GothicAudio) window.GothicAudio.playWaxSeal();
    app.spawnWhisper('✦ 你的专属塔罗会名片已凝结成图，正在下载！');
  }

  function initEasterEggs() {
    // 绑定所有残页浮标
    document.querySelectorAll('.roselle-scrap[data-diary]').forEach(btn => {
      if (foundDiaries.has(btn.dataset.diary)) {
        btn.classList.add('found');
        btn.textContent = `✓ ${btn.textContent.replace('📜 ', '')}`;
      }
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openDiaryModal(btn.dataset.diary);
      });
    });

    const dModal = document.getElementById('diaryModal');
    const dClose = document.getElementById('diaryClose');
    if (dClose && dModal) {
      dClose.addEventListener('click', () => dModal.classList.remove('open'));
      dModal.addEventListener('click', e => { if (e.target === dModal) dModal.classList.remove('open'); });
    }

    const amonDismiss = document.getElementById('amonDismissBtn');
    if (amonDismiss) {
      amonDismiss.addEventListener('click', () => {
        document.body.classList.remove('amon-invaded');
        document.getElementById('brandSigil').textContent = '◎';
        document.getElementById('amonBanner').classList.remove('show');
        if (window.LOTMApp) {
          window.LOTMApp.spawnWhisper('“赞美愚者！你成功护住了自己的身份与理智。”');
          incQuest('amon', 1);
          grantXP(12, '驱散阿蒙窥探');
        }
      });
    }

    const exportCardBtn = document.getElementById('exportMemberCardBtn');
    if (exportCardBtn) exportCardBtn.addEventListener('click', exportTarotMemberCard);

    const replayBtn = document.getElementById('replayRitualBtn');
    if (replayBtn) replayBtn.addEventListener('click', () => openRitualGate(true));

    const amonBtn = document.getElementById('triggerAmonBtn');
    if (amonBtn) amonBtn.addEventListener('click', () => triggerAmonEasterEgg('“觉得这个网站不错，不如把右上角的按钮也借我吧？”'));

    const prayBtn = document.getElementById('prayFoolBtn');
    const replyBox = document.getElementById('prayReplyBox');
    const replies = [
      '灰雾微微翻涌，一道古老而温和的声音在灵界回荡：“记住，谨慎永远是最好的护身符。”',
      '青铜长桌尽头的身影轻轻点头：“你今天的困惑，答案其实早已写在你的扮演之中。”',
      '星光凝成一行微弱的字符：“吃一顿热乎乎的炖肉吧，那比任何仪式都更能锚定人性。”',
      '白骨信使悄然送来一张折叠的回信：“愿你永不遗失自己。——你的朋友，阿兹克。”'
    ];
    if (prayBtn && replyBox) {
      prayBtn.addEventListener('click', () => {
        replyBox.style.display = 'block';
        replyBox.textContent = replies[Math.floor(Math.random() * replies.length)];
        if (window.GothicAudio) window.GothicAudio.playStarChime();
        grantXP(5, '向灰雾祈祷');
      });
    }
  }

  // ============================================================
  // 9. 3D 塔罗牌倾角烫金流光微交互
  // ============================================================
  function enhance3DTarotCards() {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    document.addEventListener('pointermove', e => {
      if (document.documentElement.getAttribute('data-motion') === 'off') return;
      const card = e.target.closest && e.target.closest('.tarot-card');
      if (!card) return;
      const inner = card.querySelector('.tarot-card-inner');
      if (card.classList.contains('flipped')) {
        if (inner && inner.style.transform) inner.style.transform = '';
        return;
      }
      if (e.target.closest && e.target.closest('[data-flip]')) {
        if (inner) inner.style.transform = '';
        return;
      }
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', `${Math.round(px * 100)}%`);
      card.style.setProperty('--my', `${Math.round(py * 100)}%`);
      const rx = (0.5 - py) * 4.5;
      const ry = (px - 0.5) * 6;
      if (inner) inner.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    });
    document.addEventListener('pointerout', e => {
      const card = e.target.closest && e.target.closest('.tarot-card');
      if (!card) return;
      if (card.contains(e.relatedTarget)) return;
      const inner = card.querySelector('.tarot-card-inner');
      if (inner && !card.classList.contains('flipped')) inner.style.transform = '';
    });
  }

  // ============================================================
  // 10. 22 条相邻途径互换与晋升模拟器
  // ============================================================
  function initPathwaySwapper() {
    const sFrom = document.getElementById('swapFrom');
    const sTo = document.getElementById('swapTo');
    const sStage = document.getElementById('swapStage');
    const verdict = document.getElementById('swapVerdict');
    const casesBox = document.getElementById('swapCases');
    const data = window.ADJACENT_PATHWAY_GROUPS;
    if (!sFrom || !sTo || !sStage || !verdict || !data) return;

    if (!sFrom.dataset.bound) {
      sFrom.dataset.bound = '1';
      const allPw = data.groups.flatMap(g => g.pathways);
      const pwToGroup = {};
      data.groups.forEach(g => g.pathways.forEach(p => { pwToGroup[p] = g; }));

      sFrom.innerHTML = ''; sTo.innerHTML = '';
      allPw.forEach(p => {
        const o1 = document.createElement('option'); o1.value = p; o1.textContent = p;
        const o2 = document.createElement('option'); o2.value = p; o2.textContent = p;
        sFrom.appendChild(o1); sTo.appendChild(o2);
      });
      sFrom.value = '占卜家（愚者）';
      sTo.value = '偷盗者（错误）';

      const evaluate = () => {
        const a = sFrom.value, b = sTo.value, st = sStage.value;
        const ga = pwToGroup[a], gb = pwToGroup[b];
        verdict.className = 'swapper-verdict';
        if (a === b) {
          verdict.classList.add('safe');
          verdict.innerHTML = `<strong>◎ 同途径正常晋升</strong>：沿着「${ga.sefirot} · ${a}」稳步消化魔药即可，无跨途径疯意冲突。`;
          return;
        }
        if (a === '怪物（命运之轮）' || b === '怪物（命运之轮）') {
          verdict.classList.add('danger');
          verdict.innerHTML = `<strong>☠ 唯一孤立源质警示</strong>：「怪物（命运之轮）」独掌 <strong>光之匙</strong>，全宇宙无任何相邻途径，任何强转都会直接导致不可逆疯狂！`;
          return;
        }
        if (ga && gb && ga.sefirot === gb.sefirot) {
          if (st === 'low') {
            verdict.classList.add('warn');
            verdict.innerHTML = `<strong>⚠ 提前跨径风险</strong>：「${a}」与「${b}」虽同属 <strong>${ga.sefirot}</strong> 相邻途径，但在中低序列（序列9–5）提前互换仍会触发严重精神冲突（参考：因斯·赞格威尔）。`;
          } else {
            verdict.classList.add('safe');
            verdict.innerHTML = `<strong>✅ 安全相邻互换</strong>：「${a}」→「${b}」同属 <strong>${ga.sefirot}（${ga.outer}）</strong>，可在半神/天使阶段安全互换并叠加双方权柄！<br/><span style="color:var(--text-muted);font-size:0.8rem;">${ga.note}</span>`;
          }
        } else {
          verdict.classList.add('danger');
          verdict.innerHTML = `<strong>☠ 极度危险 · 非相邻强转</strong>：「${a}」（${ga.sefirot}）与「${b}」（${gb.sefirot}）互不相邻！强行服用魔药几乎必然半疯失控——除非借助黑皇帝复活洗污染或旧日级特殊后手（参考：血皇帝图铎 / 罗塞尔大帝）。`;
        }
      };

      sFrom.addEventListener('change', evaluate);
      sTo.addEventListener('change', evaluate);
      sStage.addEventListener('change', evaluate);

      if (casesBox) {
        casesBox.innerHTML = `<span style="font-size:0.75rem;color:var(--text-muted);margin-right:4px;">经典案例：</span>` +
          data.cases.map((cs, i) => `<button class="cluster-chip" data-scase="${i}" title="${cs.desc}">${cs.label}</button>`).join('');
        casesBox.querySelectorAll('[data-scase]').forEach(btn => {
          btn.addEventListener('click', () => {
            const cs = data.cases[Number(btn.dataset.scase)];
            sFrom.value = cs.from; sTo.value = cs.to; sStage.value = cs.stage;
            evaluate();
            if (window.LOTMApp) window.LOTMApp.spawnWhisper(`案例：${cs.desc}`);
          });
        });
      }
      evaluate();
    }
  }

  // ============================================================
  // 启动挂载
  // ============================================================
  function boot() {
    initAmbientCanvas();
    initRitualGate();
    initSpaceNavigation();
    initOracleSearch();
    initEraScrubber();
    initEasterEggs();
    enhance3DTarotCards();
    initPathwaySwapper();
    updateCareerPill();

    const cp = document.getElementById('careerPill');
    if (cp) cp.addEventListener('click', () => window.LOTMApp.switchView('career'));

    // 监听全站扮演法动作事件
    window.addEventListener('lotm:action', e => {
      const d = e.detail || {};
      if (d.type === 'read_char') {
        readCharCount++;
        incQuest('read', 1);
        if (readCharCount === 7 && !amonTriggeredOnce) {
          amonTriggeredOnce = true;
          triggerAmonEasterEgg('“看了这么多档案？我把你的好奇心偷走一点吧。”');
        }
      }
      if (d.type === 'path_find') incQuest('path', 1);
      if (d.type === 'unlock') incQuest('unlock', 1);
      if (d.xp) grantXP(d.xp, d.type === 'unlock' ? '解锁图鉴金印' : (d.type === 'match_win' ? '因果连线通关' : '查阅档案'));
    });
  }

  window.LOTMImmersion = { getCareerSeat, openRitualGate, triggerAmonEasterEgg, applyEpoch, openDiaryModal, grantXP };

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
