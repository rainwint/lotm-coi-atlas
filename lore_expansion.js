// ============================================================
// 诡秘之主 × 宿命之环 — 五大原著深度设定协同引擎
// 1. 全员 68 人原著代表台词 + 高光名场面（抽屉注入 + 朗读）
// 2. 💬 名言猜人物小游戏
// 3. 24 件封印物与神奇物品档案室（等级筛选 + 搜索）
// 4. 全书 16 卷分卷拆解导览
// 5. 星图连线点击查看双人渊源小传 + 货币换算/古语/爵位神职百科
// ============================================================
(function () {
  // ============================================================
  // 1. 人物抽屉：原著代表原话语录 & 高光名场面注入
  // ============================================================
  function initDrawerQuotes() {
    const drawer = document.getElementById('drawerContent');
    const app = window.LOTMApp;
    const quoteDb = window.CHAR_QUOTES || {};
    if (!drawer || !app) return;

    const inject = () => {
      const cid = app.state.selectedCharId;
      if (!cid || !drawer.textContent.trim() || drawer.querySelector('.drawer-quotes-block')) return;
      const entry = quoteDb[cid];
      if (!entry) return;

      const block = document.createElement('div');
      block.className = 'drawer-block drawer-quotes-block';
      block.innerHTML = `
        <h4>原著代表台词 &amp; 高光名场面</h4>
        <div class="drawer-quotes-list">
          ${(entry.quotes || []).map((q, idx) => `
            <div class="quote-item">
              <div class="quote-item-text">${q.text}</div>
              <div class="quote-item-meta">
                <span>出处：${q.scene}</span>
                <button class="quote-speak-btn" data-qidx="${idx}" title="朗读此句原话">🔊 朗读</button>
              </div>
            </div>`).join('')}
        </div>
        ${entry.highlight ? `<div class="highlight-moment-box"><strong style="color:var(--accent-bright)">高光速记：</strong>${entry.highlight}</div>` : ''}`;

      block.querySelectorAll('[data-qidx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const q = entry.quotes[Number(btn.dataset.qidx)];
          if (q && window.LOTMVoice && window.LOTMVoice.speak) {
            window.LOTMVoice.speak(q.text, null);
          }
        });
      });

      const voiceBar = drawer.querySelector('.voice-bar');
      if (voiceBar && voiceBar.nextSibling) drawer.insertBefore(block, voiceBar.nextSibling);
      else {
        const firstBlock = drawer.querySelector('.drawer-block');
        if (firstBlock) drawer.insertBefore(block, firstBlock);
        else drawer.appendChild(block);
      }
    };

    const obs = new MutationObserver(inject);
    obs.observe(drawer, { childList: true });
    inject();
  }

  // ============================================================
  // 2. 小游戏 8：💬 名言猜人物
  // ============================================================
  function initQuoteQuiz() {
    const body = document.getElementById('quoteQuizBody');
    const streakEl = document.getElementById('quoteQuizStreak');
    const quoteDb = window.CHAR_QUOTES || {};
    const app = window.LOTMApp;
    if (!body || !app) return;

    const pool = [];
    Object.entries(quoteDb).forEach(([cid, entry]) => {
      if (!app.CHAR_MAP[cid]) return;
      (entry.quotes || []).forEach(q => pool.push({ cid, text: q.text, scene: q.scene }));
    });
    if (!pool.length) return;

    let streak = 0;

    function nextRound() {
      const target = pool[Math.floor(Math.random() * pool.length)];
      const others = app.CHARS.filter(c => c.id !== target.cid && !c.isCustom);
      const shuffledOthers = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [...shuffledOthers, app.CHAR_MAP[target.cid]].sort(() => Math.random() - 0.5);

      body.innerHTML = `
        <div class="quote-item" style="margin-bottom:10px;">
          <div class="quote-item-text">${target.text}</div>
          <div class="quote-item-meta"><span>提示情境：${target.scene}</span></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${options.map(c => `<button class="quiz-option" data-qq="${c.id}">${c.name.split('（')[0]}</button>`).join('')}
        </div>
        <div id="qqFeedback" style="font-size:0.8rem;color:var(--accent-bright);margin-top:8px;min-height:1.2em;"></div>`;

      body.querySelectorAll('[data-qq]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = btn.dataset.qq;
          const fb = document.getElementById('qqFeedback');
          const right = app.CHAR_MAP[target.cid];
          if (picked === target.cid) {
            streak++;
            if (streakEl) streakEl.textContent = `连胜 ${streak}`;
            app.addScore(15);
            window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'quote_quiz', xp: 10 } }));
            if (window.GothicAudio) window.GothicAudio.playCardFlip();
            fb.innerHTML = `✓ 答对了！说话者正是 <strong>${right.name.split('（')[0]}</strong>（+15 积分 / +10% 消化度）。`;
          } else {
            streak = 0;
            if (streakEl) streakEl.textContent = `连胜 0`;
            fb.innerHTML = `✗ 差一点！这句名言出自 <strong>${right.name.split('（')[0]}</strong>。`;
          }
          setTimeout(nextRound, 1400);
        });
      });
    }
    nextRound();
  }

  // ============================================================
  // 3. 24 件封印物与神奇物品完整档案室
  // ============================================================
  function initArtifactsArchive() {
    const grid = document.getElementById('artifactsArchiveGrid');
    const tabs = document.getElementById('artifactGradeTabs');
    const input = document.getElementById('artifactSearchInput');
    const list = window.SEALED_ARTIFACTS_ARCHIVE || [];
    const app = window.LOTMApp;
    if (!grid || !app) return;

    const ARTIFACT_ART = new Set([
      'sa_hunger', 'sa_008', 'sa_005', 'sa_dice', 'sa_002', 'sa_seaskepter',
      'sa_azik_whistle', 'sa_lies', 'sa_blasphemy_cards', 'sa_lifestaff',
      'sa_deathknell', 'sa_fallen_mercury',
      'sa_arodes', 'sa_168', 'sa_001', 'sa_003',
      'sa_062', 'sa_amon_monocle', 'sa_ship_future', 'sa_ship_golden_dream'
    ]);

    // 注入「🖼 典藏油画 (12)」筛选标签
    if (tabs && !tabs.querySelector('[data-agrade="illustrated"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn';
      btn.dataset.agrade = 'illustrated';
      btn.textContent = `🖼 典藏油画 (${ARTIFACT_ART.size})`;
      tabs.insertBefore(btn, tabs.children[1] || null);
    }

    // 初始化神器油画全屏放大灯箱
    let artModal = document.getElementById('artifactArtModal');
    if (!artModal) {
      artModal = document.createElement('div');
      artModal.id = 'artifactArtModal';
      artModal.innerHTML = `
        <div class="aa-dialog">
          <button type="button" class="aa-close" id="aaCloseBtn" title="关闭">✕</button>
          <img id="aaMainImg" src="" alt="" />
          <div class="aa-caption">
            <h3 id="aaTitle"></h3>
            <div id="aaMeta"></div>
            <p id="aaAbility"></p>
          </div>
        </div>`;
      document.body.appendChild(artModal);
      artModal.addEventListener('click', e => {
        if (e.target === artModal || e.target.id === 'aaCloseBtn') {
          artModal.classList.remove('open');
        }
      });
      window.addEventListener('keydown', e => {
        if (e.key === 'Escape' && artModal.classList.contains('open')) artModal.classList.remove('open');
      });
    }

    let grade = 'all';

    function render() {
      const q = (input && input.value || '').trim().toLowerCase();
      const filtered = list.filter(item => {
        const gOk = grade === 'all'
          ? true
          : (grade === 'illustrated'
            ? ARTIFACT_ART.has(item.id)
            : (grade === 'book2' ? (item.book === 2 || item.book === 'both') : item.grade === grade));
        const qOk = !q || [item.code, item.name, item.origin, item.ability, item.downside, item.containment].join(' ').toLowerCase().includes(q);
        return gOk && qOk;
      });
      grid.innerHTML = filtered.map(it => {
        const hasArt = ARTIFACT_ART.has(it.id);
        return `
        <article class="atlas-card ${hasArt ? 'has-artifact-art' : ''}" style="border-left:3px solid ${it.color}">
          ${hasArt ? `<button type="button" class="artifact-art-frame" data-art-zoom="${it.id}" title="点击全屏鉴赏神器静物油画">
            <img src="artifacts/${it.id}.jpg?v=2" loading="lazy" alt="${it.name}">
            <span class="artifact-art-badge">🖼 典藏油画</span>
          </button>` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;flex-wrap:wrap;">
            <h3 style="color:${it.color};margin:0;font-size:1rem;">${it.code === '神奇物品' ? it.name : `${it.code} · ${it.name}`}</h3>
            <div style="display:flex;gap:4px;align-items:center;">
              ${it.book === 2 ? '<span class="mini-tag" style="border-color:#fb7185;color:#fb7185;font-size:0.65rem;">第二部</span>' : (it.book === 'both' ? '<span class="mini-tag" style="border-color:#d4af37;color:#fde68a;font-size:0.65rem;">双部</span>' : '')}
              <span class="mini-tag" style="border-color:${it.color};color:${it.color};white-space:nowrap;">${it.grade}</span>
            </div>
          </div>
          ${it.origin ? `<div style="font-size:0.72rem;color:var(--text-dim);margin-bottom:6px;">来源：${it.origin}</div>` : ''}
          <div class="artifact-meta-row"><strong>能力：</strong>${it.ability}</div>
          <div class="artifact-meta-row"><strong>代价：</strong>${it.downside}</div>
          <div class="artifact-meta-row"><strong>收容：</strong>${it.containment}</div>
          <div class="atlas-chars" style="margin-top:8px;">
            ${(it.owners || []).map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button class="rel-chip" data-art-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
            }).join('')}
          </div>
        </article>`;
      }).join('') || '<div style="color:var(--text-muted);font-size:0.86rem;">未找到匹配的封印物或神奇物品。</div>';

      grid.querySelectorAll('[data-art-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.artOpen));
      });
      grid.querySelectorAll('[data-art-zoom]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = list.find(x => x.id === btn.dataset.artZoom);
          if (!it) return;
          document.getElementById('aaMainImg').src = `artifacts/${it.id}.jpg?v=2`;
          document.getElementById('aaTitle').textContent = it.code === '神奇物品' ? it.name : `${it.code} · ${it.name}`;
          document.getElementById('aaMeta').textContent = `${it.grade} · ${it.origin || ''}`;
          document.getElementById('aaAbility').textContent = it.ability || '';
          artModal.classList.add('open');
          if (window.GothicAudio && window.GothicAudio.playCardFlip) window.GothicAudio.playCardFlip();
        });
      });
    }

    if (tabs) {
      tabs.querySelectorAll('[data-agrade]').forEach(btn => {
        btn.addEventListener('click', () => {
          tabs.querySelectorAll('[data-agrade]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          grade = btn.dataset.agrade;
          render();
        });
      });
    }
    if (input) input.addEventListener('input', render);
    render();
  }

  // ============================================================
  // 4. 全书 16 卷分卷拆解导览
  // ============================================================
  function initVolumesView() {
    const box = document.getElementById('volumesContainer');
    const bar = document.getElementById('volumesFilterBar');
    const list = window.BOOK_VOLUMES || [];
    const app = window.LOTMApp;
    if (!box || !app) return;

    let filter = 'all';

    function render() {
      const items = list.filter(v => filter === 'all' || String(v.book) === filter);
      box.innerHTML = items.map(v => `
        <article class="vol-card ${v.book === 2 ? 'book2' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <h3 style="color:${v.book === 2 ? '#f38896' : 'var(--accent-bright)'};font-size:1.02rem;margin:0;">${v.title}</h3>
            <span class="mini-tag">${v.book === 1 ? '第一部 · 诡秘' : '第二部 · 宿命'}</span>
          </div>
          <div class="vol-meta"><strong>舞台：</strong>${v.stage}</div>
          <div class="vol-meta"><strong>主角马甲：</strong>${v.disguise}</div>
          <div class="vol-meta"><strong>序列跨度：</strong>${v.seqArc}</div>
          <div class="vol-meta"><strong>核心反派：</strong>${v.antagonist}</div>
          <div class="vol-meta"><strong>必看高光：</strong>${v.highlight}</div>
          <div class="rel-chips" style="margin-top:4px;">
            ${(v.chars || []).map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button class="rel-chip" data-vol-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
            }).join('')}
          </div>
        </article>`).join('');
      box.querySelectorAll('[data-vol-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.volOpen));
      });
    }

    if (bar) {
      bar.querySelectorAll('[data-vol-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          bar.querySelectorAll('[data-vol-book]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          filter = btn.dataset.volBook;
          render();
        });
      });
    }
    render();
  }

  // ============================================================
  // 5. 点击星图连线查看双人因果渊源小传
  // ============================================================
  function initEdgeLoreClicks() {
    const edgeLayer = document.getElementById('edgeLayer');
    const modal = document.getElementById('relLoreModal');
    const closeBtn = document.getElementById('relLoreClose');
    const body = document.getElementById('relLoreBody');
    const app = window.LOTMApp;
    if (!edgeLayer || !modal || !body || !app) return;

    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    function openRelLore(rel) {
      const a = app.CHAR_MAP[rel.from];
      const b = app.CHAR_MAP[rel.to];
      if (!a || !b) return;
      const db = window.RELATION_LORE || [];
      const lore = db.find(x => (x.a === a.id && x.b === b.id) || (x.a === b.id && x.b === a.id));

      const title = lore ? lore.title : `${a.name.split('（')[0]} × ${b.name.split('（')[0]}`;
      const summary = lore
        ? lore.summary
        : `在两部书交织的宏大命运里，${a.name.split('（')[0]}（${a.pathway}）与${b.name.split('（')[0]}（${b.pathway}）以「${rel.label}」的因果彼此牵引。`;
      const turning = lore
        ? lore.turningPoint
        : `核心关系节点：${rel.label}。点击下方按钮可查看两人的完整档案或进入双人全景对比。`;

      body.innerHTML = `
        <span class="mini-tag" style="margin-bottom:6px;">因果关系 · ${rel.label}</span>
        <h3 style="color:var(--accent-bright);font-size:1.22rem;margin-bottom:10px;">${title}</h3>
        <div class="compare-grid">
          <div class="compare-col" style="display:flex;gap:10px;align-items:center;cursor:pointer;" data-rl-open="${a.id}">
            <div class="compare-portrait" style="width:60px;height:80px;">${app.renderPortraitHTML(a)}</div>
            <div><strong style="color:var(--accent-bright)">${a.name.split('（')[0]}</strong><div style="font-size:0.74rem;color:var(--text-muted);">${a.seqCurrent}</div></div>
          </div>
          <div class="compare-col" style="display:flex;gap:10px;align-items:center;cursor:pointer;" data-rl-open="${b.id}">
            <div class="compare-portrait" style="width:60px;height:80px;">${app.renderPortraitHTML(b)}</div>
            <div><strong style="color:var(--accent-bright)">${b.name.split('（')[0]}</strong><div style="font-size:0.74rem;color:var(--text-muted);">${b.seqCurrent}</div></div>
          </div>
        </div>
        <div class="meeting-scene">
          <div>${summary}</div>
          <div style="margin-top:8px;color:var(--accent-bright);font-size:0.83rem;"><strong>关键转折：</strong>${turning}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-primary" id="rlCompareBtn" style="padding:6px 14px;font-size:0.8rem;">⚖ 打开双人全景对比</button>
          <button class="btn-ghost" data-rl-open="${a.id}" style="padding:6px 12px;font-size:0.78rem;">看 ${a.name.split('（')[0]}</button>
          <button class="btn-ghost" data-rl-open="${b.id}" style="padding:6px 12px;font-size:0.78rem;">看 ${b.name.split('（')[0]}</button>
        </div>`;

      body.querySelectorAll('[data-rl-open]').forEach(el => {
        el.addEventListener('click', () => { close(); app.openDrawer(el.dataset.rlOpen); });
      });
      document.getElementById('rlCompareBtn').addEventListener('click', () => {
        close();
        const s1 = document.getElementById('pfStart');
        const s2 = document.getElementById('pfEnd');
        const cBtn = document.getElementById('pfCompareBtn');
        if (s1 && s2 && cBtn) { s1.value = a.id; s2.value = b.id; cBtn.click(); }
      });

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      if (window.GothicAudio) window.GothicAudio.playCardFlip();
    }

    // 通过事件委托匹配点击的 <line> 元素，避免重绘或自定义角色后失联
    edgeLayer.addEventListener('click', e => {
      const target = e.target;
      if (!target || target.tagName.toLowerCase() !== 'line') return;
      const lines = [...edgeLayer.querySelectorAll('line.edge-line')];
      const idx = lines.indexOf(target);
      const rel = idx >= 0 && app.RELS[idx];
      if (rel) openRelLore(rel);
    });
  }

  // ============================================================
  // 6. 硬核百科：货币换算器 + 五大古语 + 贵族爵位 & 神职阶梯
  // ============================================================
  function initEncyclopedia() {
    const calcBox = document.getElementById('currencyCalcBox');
    const langGrid = document.getElementById('languagesGrid');
    const hGrid = document.getElementById('hierarchiesGrid');
    const data = window.MYSTIC_ENCYCLOPEDIA;
    if (!data) return;

    if (calcBox) {
      calcBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="color:var(--accent-bright);font-size:1.12rem;">£ 鲁恩金镑 × 因蒂斯费尔金 趣味换算器</h3>
          <span class="mini-tag">1 £ = 20 s = 240 d ≈ 24 费尔金</span>
        </div>
        <div class="currency-inputs">
          <input id="curAmount" type="number" step="any" min="0" value="10" class="search-input" style="max-width:160px;" />
          <select id="curUnit" class="select-input">
            <option value="pound">鲁恩金镑 (£)</option>
            <option value="sol">苏勒 (s)</option>
            <option value="pence">便士 (d)</option>
            <option value="ferkin">因蒂斯费尔金</option>
          </select>
          <span style="font-size:0.78rem;color:var(--text-muted);">${data.currency.note}</span>
        </div>
        <div class="currency-results" id="curResults"></div>
        <div class="currency-bench-list" id="curBench"></div>`;

      const amountEl = document.getElementById('curAmount');
      const unitEl = document.getElementById('curUnit');
      const resEl = document.getElementById('curResults');
      const benchEl = document.getElementById('curBench');

      const update = () => {
        const raw = Math.max(0, Number(amountEl.value) || 0);
        const u = unitEl.value;
        const pounds = u === 'pound' ? raw : (u === 'sol' ? raw / 20 : (u === 'pence' ? raw / 240 : raw / 24));
        resEl.innerHTML = `
          <div class="currency-tile"><strong>£ ${pounds.toFixed(pounds >= 10 ? 1 : 3)}</strong><span>鲁恩金镑</span></div>
          <div class="currency-tile"><strong>${(pounds * 20).toFixed(1)} s</strong><span>苏勒 (Soli)</span></div>
          <div class="currency-tile"><strong>${Math.round(pounds * 240)} d</strong><span>便士 (Pence)</span></div>
          <div class="currency-tile"><strong>${(pounds * 24).toFixed(1)}</strong><span>因蒂斯费尔金</span></div>`;
        benchEl.innerHTML = data.currency.benchmarks.map(b => {
          const cnt = pounds / b.pounds;
          const fmt = cnt >= 100 ? Math.round(cnt).toLocaleString() : (cnt >= 1 ? cnt.toFixed(1) : cnt.toFixed(2));
          return `<div class="currency-bench-item">≈ <strong>${fmt}</strong> × ${b.label}</div>`;
        }).join('');
      };
      amountEl.addEventListener('input', update);
      unitEl.addEventListener('change', update);
      update();
    }

    if (langGrid) {
      langGrid.innerHTML = data.languages.map(l => `
        <article class="atlas-card" style="border-left:3px solid ${l.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <h3 style="color:${l.color};margin:0;">${l.name}</h3>
            <span class="mini-tag" style="border-color:${l.color};color:${l.color}">${l.era}</span>
          </div>
          <p style="font-size:0.83rem;color:var(--text-muted);line-height:1.6;margin-bottom:6px;">${l.desc}</p>
          <div style="font-size:0.78rem;color:var(--accent-bright);font-style:italic;">示例：${l.spell}</div>
        </article>`).join('');
    }

    if (hGrid) {
      hGrid.innerHTML = `
        <article class="atlas-card">
          <h3 style="color:var(--accent-bright);margin-bottom:10px;">北大陆贵族爵位阶梯</h3>
          <div class="rank-list">
            ${data.nobility.map(r => `<div class="rank-item"><strong>${r.rank}</strong><span>${r.desc}</span></div>`).join('')}
          </div>
        </article>
        <article class="atlas-card">
          <h3 style="color:#93c5fd;margin-bottom:10px;">七大正神教会神职阶梯</h3>
          <div class="rank-list">
            ${data.clergy.map(r => `<div class="rank-item" style="border-left-color:#93c5fd"><strong>${r.rank}</strong><span>${r.desc}</span></div>`).join('')}
          </div>
        </article>`;
    }
  }

  function boot() {
    initDrawerQuotes();
    initQuoteQuiz();
    initArtifactsArchive();
    initVolumesView();
    initEdgeLoreClicks();
    initEncyclopedia();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
