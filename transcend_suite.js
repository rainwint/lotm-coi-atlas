/* ============================================================
   TRANSCEND SUITE — 5 Disruptive Design & Experience Upgrades
   1. Omni-Spotlight ⌘K 2.0 + Causal Path Cinema
   2. 142-Painting Live Atmospheric Canvas Shader
   3. Minimal Editorial Topbar + Zen Mode (Z)
   4. Weekly Monday 15:00 Tarot Club Session Theater
   5. Mobile/iPad Touch Gestures + 142-Painting Artbook PDF link
   ============================================================ */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function sfx(name) {
    try {
      if (window.GothicAudio && typeof window.GothicAudio[name] === 'function') {
        window.GothicAudio[name]();
      }
    } catch (_) {}
  }

  function bootTranscend() {
    const app = window.LOTMApp;
    if (!app || !app.CHARS || !app.CHARS.length) return;
    if (window.LOTMTranscend) return;

    const CHARS = app.CHARS;
    const CHAR_MAP = app.CHAR_MAP;
    const getChar = id => (!id || !CHAR_MAP ? null : (typeof CHAR_MAP.get === 'function' ? CHAR_MAP.get(id) : CHAR_MAP[id]));

    const ARTIFACT_ART = new Set([
      'sa_hunger', 'sa_008', 'sa_005', 'sa_dice', 'sa_002', 'sa_seaskepter',
      'sa_azik_whistle', 'sa_lies', 'sa_blasphemy_cards', 'sa_lifestaff',
      'sa_deathknell', 'sa_fallen_mercury'
    ]);

    /* ============================================================
       3. Minimal Editorial Topbar + Zen Mode (Shortcut Z)
       ============================================================ */
    const zenExitPill = document.createElement('button');
    zenExitPill.type = 'button';
    zenExitPill.id = 'zenExitPill';
    zenExitPill.innerHTML = '<span>🧘 禅境沉浸中 · 退出 (Z / ESC)</span>';
    document.body.appendChild(zenExitPill);

    function toggleZenMode(force) {
      const next = typeof force === 'boolean' ? force : !document.body.classList.contains('zen-mode');
      document.body.classList.toggle('zen-mode', next);
      const zBtn = document.getElementById('zenModeBtn');
      if (zBtn) zBtn.classList.toggle('active', next);
      sfx(next ? 'playStarChime' : 'playUiClick');
    }
    zenExitPill.addEventListener('click', () => toggleZenMode(false));

    const topControls = document.querySelector('.topbar-controls');
    if (topControls && !document.getElementById('zenModeBtn')) {
      const zBtn = document.createElement('button');
      zBtn.type = 'button';
      zBtn.id = 'zenModeBtn';
      zBtn.className = 'pill-btn';
      zBtn.title = '一键禅境沉浸模式（隐藏全部导航栏，快捷键 Z）';
      zBtn.innerHTML = '🧘 禅境';
      zBtn.addEventListener('click', () => toggleZenMode());
      topControls.appendChild(zBtn);
    }

    // Add high-value shortcuts into #toolsPopover
    const toolsPopover = document.getElementById('toolsPopover');
    if (toolsPopover && !document.getElementById('tpTarotSessionBtn')) {
      const tsBtn = document.createElement('button');
      tsBtn.type = 'button';
      tsBtn.id = 'tpTarotSessionBtn';
      tsBtn.className = 'pill-btn';
      tsBtn.innerHTML = '<span>🕯</span><span>主持塔罗会</span>';
      tsBtn.addEventListener('click', () => {
        toolsPopover.classList.remove('open');
        openTarotSession();
      });
      toolsPopover.insertBefore(tsBtn, toolsPopover.firstChild);

      const artbookBtn = document.createElement('button');
      artbookBtn.type = 'button';
      artbookBtn.id = 'tpArtbookPdfBtn';
      artbookBtn.className = 'pill-btn';
      artbookBtn.innerHTML = '<span>📖</span><span>142画精装画册 PDF</span>';
      artbookBtn.addEventListener('click', () => {
        toolsPopover.classList.remove('open');
        if (window.LOTMPrintBook) window.LOTMPrintBook();
      });
      toolsPopover.insertBefore(artbookBtn, tsBtn.nextSibling);
    }

    // Also add "主持周一塔罗会" entry button inside #view-table
    const tableViewHead = document.querySelector('#view-table .section-head, #view-table .toolbar');
    if (tableViewHead && !document.getElementById('openTarotSessionTableBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'openTarotSessionTableBtn';
      btn.className = 'btn-primary';
      btn.style.cssText = 'padding:7px 14px;font-size:0.82rem;white-space:nowrap;';
      btn.innerHTML = '🕯 主持周一 15:00 塔罗会';
      btn.addEventListener('click', openTarotSession);
      tableViewHead.appendChild(btn);
    }

    /* ============================================================
       1. Omni-Spotlight ⌘K 2.0 + Causal Path Cinema
       ============================================================ */
    const omniModal = document.createElement('div');
    omniModal.id = 'omniSpotlightModal';
    omniModal.setAttribute('aria-hidden', 'true');
    const charOptionsHtml = CHARS.map(c => `<option value="${esc(c.id)}">${esc(c.name.split('（')[0])}（${esc((c.pathway || '').split('（')[0])}）</option>`).join('');
    omniModal.innerHTML = `
      <div class="os-shell" role="dialog" aria-label="源堡灵界聚光灯">
        <div class="os-mode-tabs">
          <button type="button" class="os-mode-tab active" data-osmode="search">🔮 全库灵界聚光灯</button>
          <button type="button" class="os-mode-tab" data-osmode="path">🔗 因果路径电影推演</button>
        </div>
        <div id="osSearchPane">
          <div class="os-search-row">
            <span style="color:#f5c876;font-size:1.05rem;">✦</span>
            <input id="osSearchInput" class="os-input" type="text" placeholder="检索 130 人物、台词、77 封印物、34 尊名、18 组织、36 曲目或指令…" autocomplete="off" />
            <span class="os-kbd">ESC</span>
          </div>
          <div id="osResults" class="os-results"></div>
        </div>
        <div id="osPathPane" class="os-path-pane">
          <div style="font-size:0.82rem;color:rgba(226,218,202,0.78);line-height:1.5;">
            选择任意两位角色，星图将沿最短因果链逐站流光亮起、自动推演运镜，并在底部播报每一步原著渊源！
          </div>
          <div class="os-path-row">
            <select id="osPathFrom" class="os-select">${charOptionsHtml}</select>
            <span style="color:#f5c876;font-size:1.1rem;text-align:center;">→</span>
            <select id="osPathTo" class="os-select">${charOptionsHtml}</select>
          </div>
          <div class="os-presets">
            <button type="button" class="pill-btn" data-ppair="old_kohler,original_creator">老科勒 → 最初造物主</button>
            <button type="button" class="pill-btn" data-ppair="charlie,cw">查理 → 玄黄天尊</button>
            <button type="button" class="pill-btn" data-ppair="klein,pualis">克莱恩 → 普阿利斯夫人</button>
            <button type="button" class="pill-btn" data-ppair="ian_wright,mtod">伊恩 → 欲望母树</button>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="btn-primary" id="osRunPathBtn" style="padding:8px 18px;font-size:0.86rem;">▶ 开启因果路径推演</button>
          </div>
          <div id="osPathError" style="font-size:0.8rem;color:#fb7185;min-height:18px;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(omniModal);

    // Causal Cinema Subtitle Strip
    const ccHud = document.createElement('div');
    ccHud.id = 'causalCinemaHud';
    ccHud.innerHTML = `
      <div class="cc-portraits" id="ccPortraits"></div>
      <div class="cc-text">
        <div class="cc-step" id="ccStep"></div>
        <div class="cc-desc" id="ccDesc"></div>
      </div>
      <button type="button" class="pill-btn" id="ccCloseBtn" style="flex-shrink:0;">✕ 结束</button>
    `;
    document.body.appendChild(ccHud);

    // Pre-build search index once
    function buildOmniIndex() {
      const items = [];
      // Quick actions
      items.push(
        { group: '快捷神谕指令', title: '🕯 主持周一 15:00 塔罗会', sub: '坐上愚者主位，主持五议程互动例会', badge: '玩法', thumbText: '🕯', run: () => openTarotSession() },
        { group: '快捷神谕指令', title: '🏛 打开典藏油画光雕馆 (130幅)', sub: '全屏活体魔画巡展 + 导出 1080×1920 典藏壁纸', badge: '鉴赏', thumbText: '🏛', run: () => window.LOTMEpic?.openMuseum?.(CHARS[0]?.id) },
        { group: '快捷神谕指令', title: '🎬 开启五纪史诗编年剧场', sub: '五幕电影叙事走完两部巨著', badge: '剧场', thumbText: '🎬', run: () => window.LOTMEpic?.openCinema?.(0) },
        { group: '快捷神谕指令', title: '🧘 切换禅境沉浸模式 (Z)', sub: '隐藏全部顶栏与悬浮按钮，独占 100% 画幅', badge: '禅境', thumbText: '🧘', run: () => toggleZenMode() },
        { group: '快捷神谕指令', title: '🌫 向愚者祈祷 · 灰雾净化理智', sub: '将灵性理智恢复至 100%', badge: '净化', thumbText: '🌫', run: () => window.LOTMEpic?.purifySanity?.() },
        { group: '快捷神谕指令', title: '📖 导出 142 幅油画精装典藏画册 PDF', sub: '含 130 人物油画 + 12 神器静物油画 + 封印物附录', badge: '出版', thumbText: '📖', run: () => window.LOTMPrintBook?.() }
      );
      // 130 Characters
      CHARS.forEach(c => {
        const qObj = window.CHAR_QUOTES && window.CHAR_QUOTES[c.id];
        const qText = qObj && qObj.quotes ? qObj.quotes.map(x => x.text).join(' ') : (c.quote || '');
        items.push({
          group: '人物档案 (130)',
          title: c.name,
          sub: `${c.tarot || ''} · ${c.pathway || ''}`,
          keywords: [c.name, c.en, c.alias, c.tarot, c.pathway, c.seqCurrent, c.bio, qText].join(' ').toLowerCase(),
          badge: '人物',
          thumbImg: `portraits/${c.id}.jpg`,
          run: () => app.openDrawer(c.id)
        });
      });
      // 77 Sealed Artifacts
      (window.SEALED_ARTIFACTS_ARCHIVE || []).forEach(a => {
        items.push({
          group: '封印物与神奇物品 (77)',
          title: a.code === '神奇物品' ? a.name : `${a.code} · ${a.name}`,
          sub: `${a.grade} · ${a.origin || ''}`,
          keywords: [a.code, a.name, a.origin, a.ability, a.downside].join(' ').toLowerCase(),
          badge: ARTIFACT_ART.has(a.id) ? '🖼 油画' : a.grade,
          thumbImg: ARTIFACT_ART.has(a.id) ? `artifacts/${a.id}.jpg` : null,
          thumbText: '◇',
          run: () => {
            app.switchView('atlas');
            const inp = document.getElementById('artifactSearchInput');
            if (inp) { inp.value = a.name.split('（')[0]; inp.dispatchEvent(new Event('input')); }
            setTimeout(() => document.getElementById('artifactsArchiveGrid')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 180);
          }
        });
      });
      // 34 Honorific Names
      (window.HONORIFIC_NAMES || []).forEach(h => {
        items.push({
          group: '尊名宝典 (34)',
          title: h.name,
          sub: (h.lines || []).join(' '),
          keywords: [h.name, ...(h.lines || [])].join(' ').toLowerCase(),
          badge: '尊名',
          thumbText: '✦',
          run: () => { if (h.charId) app.openDrawer(h.charId); else app.switchView('atlas'); }
        });
      });
      // 18 Secret Orgs
      (window.SECRET_ORGS || []).forEach(o => {
        items.push({
          group: '隐秘组织与教会 (18)',
          title: o.name,
          sub: `${o.tag || ''} · ${o.era || ''}`,
          keywords: [o.name, o.en, o.tag, o.desc].join(' ').toLowerCase(),
          badge: '组织',
          thumbText: '◎',
          run: () => {
            app.switchView('table');
            setTimeout(() => document.getElementById('orgsContainer')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
          }
        });
      });
      // 18 Map Locations
      (window.WORLD_MAP_LOCATIONS || []).forEach(loc => {
        items.push({
          group: '世界地理版图 (18)',
          title: loc.name,
          sub: loc.region || '',
          keywords: [loc.name, loc.region, loc.desc].join(' ').toLowerCase(),
          badge: '地图',
          thumbText: '◈',
          run: () => app.switchView('map')
        });
      });
      // 36 Music Tracks
      const tracks = (window.LOTM_TRACKS) || (window.GothicAudio && window.GothicAudio.tracks) || [];
      tracks.forEach(t => {
        items.push({
          group: '主题原声带 (OST)',
          title: t.title || t.name || t.id,
          sub: t.album || t.desc || '点击立即播放',
          keywords: [t.title, t.name, t.album, t.desc].join(' ').toLowerCase(),
          badge: '♫ 播放',
          thumbText: '♫',
          run: () => { if (window.GothicAudio?.playTrackById) window.GothicAudio.playTrackById(t.id); }
        });
      });
      return items;
    }

    let omniIndex = null;
    let omniFiltered = [];
    let omniActiveIdx = 0;

    function renderOmniResults(rawQ) {
      if (!omniIndex) omniIndex = buildOmniIndex();
      const q = (rawQ || '').trim().toLowerCase();
      if (!q) {
        omniFiltered = omniIndex.filter(it => it.group === '快捷神谕指令' || it.badge === '人物').slice(0, 14);
      } else {
        const tokens = q.split(/\s+/).filter(Boolean);
        omniFiltered = omniIndex.filter(it => {
          const hay = (it.title + ' ' + it.sub + ' ' + (it.keywords || '')).toLowerCase();
          return tokens.every(tok => hay.includes(tok));
        }).slice(0, 28);
      }
      omniActiveIdx = 0;
      const box = document.getElementById('osResults');
      if (!box) return;
      if (!omniFiltered.length) {
        box.innerHTML = `<div style="padding:28px;text-align:center;color:rgba(226,218,202,0.55);font-size:0.86rem;">灰雾未曾映照出「${esc(rawQ)}」相关记录</div>`;
        return;
      }
      let lastGroup = '';
      box.innerHTML = omniFiltered.map((it, idx) => {
        const hdr = it.group !== lastGroup ? `<div class="os-group-label">${esc(it.group)}</div>` : '';
        lastGroup = it.group;
        const thumb = it.thumbImg
          ? `<img class="os-thumb" src="${esc(it.thumbImg)}" loading="lazy" alt="">`
          : `<div class="os-thumb">${esc(it.thumbText || '✦')}</div>`;
        return `${hdr}<button type="button" class="os-item ${idx === 0 ? 'active' : ''}" data-osidx="${idx}">
          ${thumb}
          <div class="os-item-main">
            <div class="os-item-title">${esc(it.title)}</div>
            <div class="os-item-sub">${esc(it.sub)}</div>
          </div>
          <span class="os-item-badge">${esc(it.badge || '')}</span>
        </button>`;
      }).join('');
      box.querySelectorAll('.os-item').forEach(el => {
        el.addEventListener('click', () => {
          const item = omniFiltered[Number(el.dataset.osidx)];
          closeOmni();
          if (item && item.run) item.run();
        });
      });
    }

    function setOmniMode(mode) {
      omniModal.querySelectorAll('.os-mode-tab').forEach(b => b.classList.toggle('active', b.dataset.osmode === mode));
      document.getElementById('osSearchPane').style.display = mode === 'search' ? 'block' : 'none';
      document.getElementById('osPathPane').classList.toggle('active', mode === 'path');
      if (mode === 'search') {
        const inp = document.getElementById('osSearchInput');
        setTimeout(() => inp && inp.focus(), 40);
      }
    }

    function openOmni(mode = 'search') {
      omniModal.classList.add('open');
      omniModal.setAttribute('aria-hidden', 'false');
      setOmniMode(mode);
      if (mode === 'search') {
        const inp = document.getElementById('osSearchInput');
        if (inp) { inp.value = ''; renderOmniResults(''); inp.focus(); }
      }
      sfx('playDrawerSlide');
    }

    function closeOmni() {
      omniModal.classList.remove('open');
      omniModal.setAttribute('aria-hidden', 'true');
    }

    // Upgrade existing #oracleOpenBtn & ⌘K shortcut cleanly
    const origOracleBtn = document.getElementById('oracleOpenBtn');
    if (origOracleBtn) {
      origOracleBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopImmediatePropagation();
        openOmni('search');
      }, true);
    }
    omniModal.addEventListener('click', e => { if (e.target === omniModal) closeOmni(); });
    omniModal.querySelectorAll('.os-mode-tab').forEach(b => b.addEventListener('click', () => setOmniMode(b.dataset.osmode)));
    document.getElementById('osSearchInput')?.addEventListener('input', e => renderOmniResults(e.target.value));
    document.getElementById('osSearchInput')?.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!omniFiltered.length) return;
        omniActiveIdx = (omniActiveIdx + (e.key === 'ArrowDown' ? 1 : -1) + omniFiltered.length) % omniFiltered.length;
        omniModal.querySelectorAll('.os-item').forEach((el, i) => el.classList.toggle('active', i === omniActiveIdx));
        omniModal.querySelector('.os-item.active')?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && omniFiltered[omniActiveIdx]) {
        e.preventDefault();
        const item = omniFiltered[omniActiveIdx];
        closeOmni();
        item.run && item.run();
      }
    });

    // Causal Path Cinema BFS + Animated Graph Hop Playthrough
    function findPathLocal(fromId, toId) {
      if (fromId === toId) return [fromId];
      const adj = new Map();
      (app.RELS || []).forEach(r => {
        if (!adj.has(r.from)) adj.set(r.from, []);
        if (!adj.has(r.to)) adj.set(r.to, []);
        adj.get(r.from).push({ id: r.to, rel: r });
        adj.get(r.to).push({ id: r.from, rel: r });
      });
      const q = [[fromId]];
      const visited = new Set([fromId]);
      while (q.length) {
        const path = q.shift();
        const last = path[path.length - 1];
        for (const nb of (adj.get(last) || [])) {
          if (visited.has(nb.id)) continue;
          const nextPath = [...path, nb.id];
          if (nb.id === toId) return nextPath;
          visited.add(nb.id);
          q.push(nextPath);
        }
      }
      return null;
    }

    let ccTimer = null;
    function stopCausalCinema() {
      clearTimeout(ccTimer);
      ccHud.classList.remove('open');
      document.querySelectorAll('#view-graph .causal-glow-node').forEach(el => el.classList.remove('causal-glow-node'));
      const layer = document.getElementById('causalPathOverlay');
      if (layer) layer.innerHTML = '';
    }
    document.getElementById('ccCloseBtn')?.addEventListener('click', stopCausalCinema);

    function playCausalPath(fromId, toId) {
      const path = findPathLocal(fromId, toId);
      const errEl = document.getElementById('osPathError');
      if (!path || path.length < 2) {
        if (errEl) errEl.textContent = '两位角色之间暂未发现连通因果链，请换一对尝试。';
        return;
      }
      if (errEl) errEl.textContent = '';
      closeOmni();
      app.switchView('graph');
      if (window.LOTM3D && window.LOTM3D.isActive()) window.LOTM3D.set3DMode(false);
      stopCausalCinema();
      ccHud.classList.add('open');

      const svg = document.getElementById('graphSvg');
      let layer = document.getElementById('causalPathOverlay');
      if (svg && !layer) {
        const vp = document.getElementById('viewport') || svg;
        layer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        layer.id = 'causalPathOverlay';
        layer.style.pointerEvents = 'none';
        vp.appendChild(layer);
      }

      const simMap = new Map((app.simNodes || []).map(n => [n.id, n]));
      let step = 0;

      function nextHop() {
        if (step >= path.length - 1) {
          ccTimer = setTimeout(() => {
            document.getElementById('ccStep').textContent = `✦ 因果推演完成 · 共 ${path.length - 1} 跳`;
          }, 1200);
          return;
        }
        const aId = path[step], bId = path[step + 1];
        const a = getChar(aId), b = getChar(bId);
        const rel = (app.RELS || []).find(r => (r.from === aId && r.to === bId) || (r.from === bId && r.to === aId));
        const na = simMap.get(aId), nb = simMap.get(bId);

        if (layer && na && nb) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', na.x);
          line.setAttribute('y1', na.y);
          line.setAttribute('x2', nb.x);
          line.setAttribute('y2', nb.y);
          line.setAttribute('stroke', '#fde047');
          line.setAttribute('stroke-width', '4.2');
          line.setAttribute('stroke-linecap', 'round');
          line.setAttribute('stroke-opacity', '0.92');
          layer.appendChild(line);
        }

        document.getElementById('ccPortraits').innerHTML = `
          <img src="portraits/${esc(aId)}.jpg" alt="">
          <span style="color:#f5c876;font-size:1rem;">→</span>
          <img src="portraits/${esc(bId)}.jpg" alt="">
        `;
        document.getElementById('ccStep').textContent = `因果推演 · 第 ${step + 1} / ${path.length - 1} 跳`;
        document.getElementById('ccDesc').textContent = `${a ? a.name.split('（')[0] : aId} —「${rel ? rel.label : '命运相连'}」→ ${b ? b.name.split('（')[0] : bId}`;
        sfx('playStarChime');

        step += 1;
        ccTimer = setTimeout(nextHop, 1900);
      }
      nextHop();
    }

    document.getElementById('osPathFrom').value = 'old_kohler';
    document.getElementById('osPathTo').value = 'original_creator';
    omniModal.querySelectorAll('[data-ppair]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [a, b] = btn.dataset.ppair.split(',');
        document.getElementById('osPathFrom').value = a;
        document.getElementById('osPathTo').value = b;
        playCausalPath(a, b);
      });
    });
    document.getElementById('osRunPathBtn')?.addEventListener('click', () => {
      playCausalPath(
        document.getElementById('osPathFrom').value,
        document.getElementById('osPathTo').value
      );
    });

    /* ============================================================
       2. 142-Painting Live Atmospheric Canvas Shader
       ============================================================ */
    let liveArtEnabled = localStorage.getItem('lotm_live_art') !== '0';
    function syncLiveArtBtn() {
      document.body.classList.toggle('live-art-off', !liveArtEnabled);
      const b = document.getElementById('emLiveArtBtn');
      if (b) b.textContent = liveArtEnabled ? '✨ 活画:开' : '✨ 活画:关';
    }

    const emActions = document.querySelector('#epicMuseumModal .em-actions');
    if (emActions && !document.getElementById('emLiveArtBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'emLiveArtBtn';
      btn.className = 'pill-btn';
      btn.title = '开关油画实时粒子与烛火呼吸着色层';
      btn.textContent = liveArtEnabled ? '✨ 活画:开' : '✨ 活画:关';
      btn.addEventListener('click', () => {
        liveArtEnabled = !liveArtEnabled;
        localStorage.setItem('lotm_live_art', liveArtEnabled ? '1' : '0');
        syncLiveArtBtn();
        sfx('playUiClick');
      });
      emActions.insertBefore(btn, emActions.firstChild);
    }

    function attachLiveCanvas(hostEl, paletteFn) {
      if (!hostEl) return null;
      let cv = hostEl.querySelector(':scope > .live-art-canvas');
      if (!cv) {
        cv = document.createElement('canvas');
        cv.className = 'live-art-canvas';
        hostEl.appendChild(cv);
      }
      const ctx = cv.getContext('2d');
      const particles = Array.from({ length: 24 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.9 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.015,
        vy: -0.012 - Math.random() * 0.028,
        p: i * 0.7
      }));
      return function draw(tSec) {
        if (!liveArtEnabled) return;
        const w = Math.max(80, hostEl.clientWidth);
        const h = Math.max(80, hostEl.clientHeight);
        if (cv.width !== w || cv.height !== h) {
          cv.width = w; cv.height = h;
        }
        ctx.clearRect(0, 0, w, h);
        const pal = paletteFn();
        // Warm candlelight breath vignette
        const breath = 0.08 + Math.sin(tSec * 2.1) * 0.035;
        const grd = ctx.createRadialGradient(w * 0.5, h * 0.32, 10, w * 0.5, h * 0.45, Math.max(w, h) * 0.72);
        grd.addColorStop(0, `rgba(${pal.glow}, ${breath.toFixed(3)})`);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);

        // Drifting pathway/artifact motes
        particles.forEach(pt => {
          pt.x += pt.vx * 0.016 * 12;
          pt.y += pt.vy * 0.016 * 12;
          if (pt.y < -0.05) { pt.y = 1.05; pt.x = Math.random(); }
          if (pt.x < -0.05) pt.x = 1.05;
          if (pt.x > 1.05) pt.x = -0.05;
          const a = (0.3 + 0.5 * Math.sin(tSec * 1.9 + pt.p));
          ctx.beginPath();
          ctx.arc(pt.x * w, pt.y * h, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${pal.mote}, ${(a * 0.72).toFixed(3)})`;
          ctx.fill();
        });
      };
    }

    // Wrap artifact lightbox image cleanly so canvas sits strictly over the image
    const aaImg = document.getElementById('aaMainImg');
    let aaWrap = null;
    if (aaImg && !aaImg.parentElement.classList.contains('aa-img-wrap')) {
      aaWrap = document.createElement('div');
      aaWrap.className = 'aa-img-wrap';
      aaImg.parentElement.insertBefore(aaWrap, aaImg);
      aaWrap.appendChild(aaImg);
    } else if (aaImg) {
      aaWrap = aaImg.parentElement;
    }

    const drawMuseumLive = attachLiveCanvas(document.getElementById('emPaintingCard'), () => {
      const title = (document.getElementById('emCharTitle')?.textContent || '');
      const c = CHARS.find(x => title.startsWith(x.name.split('（')[0]));
      const fac = c ? c.faction : 'tarot';
      if (fac === 'cosmic') return { glow: '244, 63, 94', mote: '251, 113, 133' };
      if (fac === 'church') return { glow: '245, 200, 118', mote: '147, 197, 253' };
      if (fac === 'trier') return { glow: '251, 146, 60', mote: '253, 186, 116' };
      return { glow: '245, 200, 118', mote: '254, 240, 138' };
    });
    const drawArtifactLive = attachLiveCanvas(aaWrap, () => ({ glow: '245, 200, 118', mote: '253, 224, 71' }));
    const drawCinemaLive = attachLiveCanvas(document.querySelector('#epicCinemaModal .ec-portrait-stage'), () => ({ glow: '216, 180, 254', mote: '254, 240, 138' }));

    function liveLoop(ts) {
      const t = ts * 0.001;
      if (document.getElementById('epicMuseumModal')?.classList.contains('open') && drawMuseumLive) drawMuseumLive(t);
      if (document.getElementById('artifactArtModal')?.classList.contains('open') && drawArtifactLive) drawArtifactLive(t);
      if (document.getElementById('epicCinemaModal')?.classList.contains('open') && drawCinemaLive) drawCinemaLive(t);
      requestAnimationFrame(liveLoop);
    }
    requestAnimationFrame(liveLoop);
    syncLiveArtBtn();

    /* ============================================================
       4. Weekly Monday 15:00 Tarot Club Session Theater
       ============================================================ */
    const SEATED_MEMBERS = ['audrey', 'alger', 'derrick', 'fors', 'emlyn', 'cattleya', 'leonard', 'xio', 'klein'];
    const SESSION_ROUNDS = [
      {
        speaker: 'audrey',
        seatLabel: 'XI · 正义',
        speech: '“尊敬的愚者先生，贝克兰德心理炼金会近来频频试探霍尔家族；我愿意捐出一千金镑赈济东区灾民，同时恳请交易「操纵师」晋升线索。”',
        choices: [
          { label: '轻笑颔首，保持高深莫测：“你做得很不错，继续观察。”', m: 15, c: 10, s: 0, sfx: 'playStarChime', react: '奥黛丽双眸瞬间亮起：“赞美愚者先生！” 倒吊人阿尔杰心中一凛——愚者先生竟早已洞穿心理炼金会的一切布局！' },
          { label: '轻敲青铜长桌：“此事可与『世界』暗中交易。”', m: 12, c: 14, s: 0, sfx: 'playTableKnock', react: '“世界”格尔曼沙哑低笑应允；奥黛丽安心致谢，成员们纷纷感受到愚者体系的精密高效。' },
          { label: '暗中唤出魔镜阿罗德斯核查情报', m: 8, c: 8, s: -4, sfx: 'playMirrorRipple', react: '灰雾一隅闪过银色涟漪——赫温·兰比斯的动向瞬间浮现！不过这面镜子趁机拍了十句彩虹屁。' },
          { label: '降下灰雾赐福，抚平她的精神紧绷', m: 18, c: 16, s: -3, sfx: 'playCosmicBell', react: '纯净的银灰星辉落于正义席位，全场肃然起敬：“赞美伟大的愚者！”' }
        ]
      },
      {
        speaker: 'alger',
        seatLabel: 'XII · 倒吊人',
        speech: '“愚者先生，这是我新收集到的两页罗塞尔大帝日记残篇。另……风暴教会近期对罗思德群岛『海神』信徒的异动似乎颇为忌惮。”',
        choices: [
          { label: '沉默三秒，只淡淡吐出两个字：“无妨。”', m: 20, c: 10, s: 0, sfx: 'playTableKnock', react: '倒吊人阿尔杰瞳孔地震，脑内瞬间推演出三套足以颠覆风暴教会的神级棋局：“果然，海神也在愚者先生的算计之中！”' },
          { label: '“你可以试着接触那位海神眷者。”', m: 14, c: 15, s: 0, sfx: 'playStarChime', react: '阿尔杰恭敬俯首，心底震撼万分：“愚者先生竟要把如此关键的信仰枢纽交由我来协同！”' },
          { label: '随意翻阅日记，点评一句“罗塞尔还是老样子”', m: 16, c: 12, s: 0, sfx: 'playPageTurn', react: '众人倒吸一口凉气——能用如此轻描淡写的语气评价传奇大帝的，果然只有灰雾之上的古神！' },
          { label: '降下微弱雷鸣回响，示意继续关注拜亚姆', m: 15, c: 11, s: -2, sfx: 'playCosmicBell', react: '风暴般的微光掠过长桌，阿尔杰深信自己抓住了神谕的核心。' }
        ]
      },
      {
        speaker: 'derrick',
        seatLabel: 'XIX · 太阳',
        speech: '“愚者先生，白银城探索队在巨人王庭外围遭遇了诡异的黑暗残影……首席科林问我，神弃之地真的还能迎来真正的白昼吗？”',
        choices: [
          { label: '“光终会照进那里，代我向科林致意。”', m: 14, c: 22, s: 0, sfx: 'playCopperWhistle', react: '戴里克激动得声音微微颤抖：“赞美愚者先生！白银城绝不会辜负您的期望！”' },
          { label: '赐予一缕纯净晨曦虚影作为信物', m: 18, c: 20, s: -4, sfx: 'playStarChime', react: '温暖金光在戴里克掌心亮起，所有成员都感受到那份沉甸甸的守护与慈悲。' },
          { label: '提醒他警惕“堕落造物主”与牧羊人长老的异动', m: 16, c: 16, s: 0, sfx: 'playCosmicBell', react: '戴里克铭记于心，倒吊人再次感叹愚者先生无所不知！' },
          { label: '让「正义」与「隐者」提供心理净化与情报支援', m: 12, c: 20, s: 0, sfx: 'playUiClick', react: '长桌成员迅速协同响应，塔罗会展现出令人动容的互助凝聚力。' }
        ]
      },
      {
        speaker: 'cattleya',
        seatLabel: 'IX · 隐者',
        speech: '“尊敬的愚者先生，未来号上的大副弗兰克·李又培育出了会自己跑动并唱歌的蘑菇，星海航线也出现了亚伯拉罕的星门异动……”',
        choices: [
          { label: '忍住嘴角抽搐：“让弗兰克把他的蘑菇关进铅盒。”', m: 12, c: 16, s: 0, sfx: 'playUiClick', react: '佛尔思与埃姆林同时憋笑；隐者小姐认真记下神谕：“连愚者先生都警惕的生物实验！”' },
          { label: '向佛尔思淡淡点拨：“你的导师，仍在星海等待。”', m: 20, c: 18, s: 0, sfx: 'playStarChime', react: '佛尔思心头一震，原本想躺平的心瞬间燃起直面满月诅咒与营救门先生的勇气。' },
          { label: '警告众人不可直视星空之外的绯红凝视', m: 18, c: 14, s: -5, sfx: 'playCosmicBell', react: '灰雾之外仿佛传来一瞬令人心悸的低语，长桌陷入敬畏的静默。' },
          { label: '微笑不语，任由隐者自行领悟', m: 15, c: 10, s: 0, sfx: 'playTableKnock', react: '嘉德丽雅与阿尔杰同时陷入深沉的头脑风暴……' }
        ]
      },
      {
        speaker: 'klein',
        seatLabel: '0 · 愚者（分身『世界』）',
        speech: '“最后一项议程：『世界』格尔曼·斯帕罗带来一条末日预警——特里尔的宿命暗流正在汇聚，请诸位留意各自领域的小阿卡那新人。”',
        choices: [
          { label: '咚——敲响青铜长桌：“散会，赞美生命。”', m: 18, c: 18, s: 0, sfx: 'playTableKnock', react: '众成员齐声起身致敬：“赞美愚者先生！” 一道道深红星光消散于灰雾之上。' },
          { label: '赐下「愚者金币」信物作为联络凭证', m: 16, c: 22, s: 0, sfx: 'playCoinClink', react: '鎏金圣徽落入每个人掌心——这一刻，跨越两部巨著的塔罗防线彻底成型！' },
          { label: '提前派发「审判」与「星星」留意贝克兰德与鲁恩', m: 14, c: 20, s: 0, sfx: 'playStarChime', react: '休与伦纳德郑重领命，全场士气高涨。' },
          { label: '以深邃灰雾笼罩全场，静默终结例会', m: 22, c: 14, s: -2, sfx: 'playCosmicBell', react: '无声胜有声，阿尔杰临走前仍在回味愚者先生最后那道意味深长的目光……' }
        ]
      }
    ];

    const tsModal = document.createElement('div');
    tsModal.id = 'tarotSessionModal';
    tsModal.setAttribute('aria-hidden', 'true');
    tsModal.innerHTML = `
      <div class="ts-header">
        <div style="font-family:'Cinzel','Noto Serif SC',serif;color:#f5c876;font-size:0.95rem;letter-spacing:0.08em;">
          🕯 每周一 15:00 · 灰雾之上塔罗会主持剧场
        </div>
        <div class="ts-metrics">
          <span class="ts-metric">👑 愚者神秘度：<strong id="tsMystique">60</strong></span>
          <span class="ts-metric">✦ 凝聚力：<strong id="tsCohesion">60</strong></span>
          <span class="ts-metric">📋 议程：<strong id="tsRound">1 / 5</strong></span>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="pill-btn" id="tsKnockBtn">🔔 敲击长桌</button>
          <button type="button" class="pill-btn" id="tsCloseBtn">✕ 散会 (ESC)</button>
        </div>
      </div>
      <div class="ts-body" id="tsBody">
        <div class="ts-table-ring" id="tsTableRing"></div>
        <div class="ts-stage-card" id="tsStageCard"></div>
      </div>
    `;
    document.body.appendChild(tsModal);

    let tsIdx = 0, tsMystique = 60, tsCohesion = 60, tsLocked = false;

    function renderTarotSession() {
      document.getElementById('tsMystique').textContent = tsMystique;
      document.getElementById('tsCohesion').textContent = tsCohesion;
      document.getElementById('tsRound').textContent = `${Math.min(tsIdx + 1, SESSION_ROUNDS.length)} / ${SESSION_ROUNDS.length}`;

      const cur = SESSION_ROUNDS[tsIdx];
      const ring = document.getElementById('tsTableRing');
      ring.innerHTML = SEATED_MEMBERS.map(id => {
        const c = getChar(id);
        const speaking = cur && cur.speaker === id;
        return `<div class="ts-seat ${speaking ? 'speaking' : ''}">
          <img src="portraits/${esc(id)}.jpg" alt="">
          <span>${esc(c ? c.name.split('（')[0].split('·')[0] : id)}</span>
        </div>`;
      }).join('');

      const stage = document.getElementById('tsStageCard');
      if (!cur) {
        const total = tsMystique + tsCohesion;
        const rank = total >= 250 ? 'S · 万古愚者' : (total >= 210 ? 'A · 灰雾之主' : 'B · 初登神座');
        stage.innerHTML = `
          <div style="text-align:center;padding:12px 6px;">
            <div style="font-size:0.8rem;letter-spacing:0.18em;color:#f5c876;">MONDAY 15:00 SESSION COMPLETE</div>
            <h2 style="font-family:'Cormorant Garamond','Noto Serif SC',serif;font-size:2rem;color:#fef3c7;margin:8px 0;">本次塔罗会圆满散会</h2>
            <div style="font-size:1.15rem;color:#fde047;margin-bottom:10px;">愚者评级：<strong>${rank}</strong></div>
            <p style="font-size:0.88rem;color:rgba(226,218,202,0.82);line-height:1.7;">
              神秘度 <strong>${tsMystique}</strong> · 塔罗会凝聚力 <strong>${tsCohesion}</strong><br>
              阿尔杰在返回幽蓝复仇者号的路上，仍在反复复盘你今天的每一个沉默与轻敲桌面……
            </p>
            <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;">
              <button type="button" class="btn-primary" id="tsReplayBtn" style="padding:8px 18px;">↻ 再主持一场</button>
              <button type="button" class="pill-btn" id="tsFinishBtn">返回星图</button>
            </div>
          </div>`;
        document.getElementById('tsReplayBtn')?.addEventListener('click', openTarotSession);
        document.getElementById('tsFinishBtn')?.addEventListener('click', closeTarotSession);
        return;
      }

      const spChar = getChar(cur.speaker);
      stage.innerHTML = `
        <div class="ts-speaker-line">
          <img src="portraits/${esc(cur.speaker)}.jpg" alt="">
          <div>
            <div style="font-size:0.74rem;color:#f5c876;letter-spacing:0.08em;">${esc(cur.seatLabel)} · ${esc(spChar ? spChar.name.split('（')[0] : '')}</div>
            <div style="font-size:0.98rem;line-height:1.68;color:#fef3c7;margin-top:6px;">${esc(cur.speech)}</div>
          </div>
        </div>
        <div class="ts-choices">
          ${cur.choices.map((ch, i) => `<button type="button" class="ts-choice-btn" data-tchoice="${i}">${esc(ch.label)}</button>`).join('')}
        </div>
        <div id="tsReactionMount"></div>
      `;
      stage.querySelectorAll('[data-tchoice]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (tsLocked) return;
          tsLocked = true;
          const ch = cur.choices[Number(btn.dataset.tchoice)];
          tsMystique = Math.min(100, tsMystique + ch.m);
          tsCohesion = Math.min(100, tsCohesion + ch.c);
          document.getElementById('tsMystique').textContent = tsMystique;
          document.getElementById('tsCohesion').textContent = tsCohesion;
          sfx(ch.sfx || 'playStarChime');
          const rm = document.getElementById('tsReactionMount');
          rm.innerHTML = `
            <div class="ts-reaction-box">
              <div style="color:#fde68a;font-size:0.76rem;margin-bottom:4px;">✦ 神秘度 +${ch.m} · 凝聚力 +${ch.c}</div>
              <div>${esc(ch.react)}</div>
              <div style="margin-top:10px;text-align:right;">
                <button type="button" class="btn-primary" id="tsNextBtn" style="padding:6px 16px;font-size:0.82rem;">${tsIdx < SESSION_ROUNDS.length - 1 ? '下一项议程 ›' : '查看本场评级 ✦'}</button>
              </div>
            </div>`;
          document.getElementById('tsNextBtn')?.addEventListener('click', () => {
            tsIdx += 1;
            tsLocked = false;
            renderTarotSession();
          });
        });
      });
    }

    function openTarotSession() {
      tsIdx = 0;
      tsMystique = 60;
      tsCohesion = 60;
      tsLocked = false;
      tsModal.classList.add('open');
      tsModal.setAttribute('aria-hidden', 'false');
      sfx('playTableKnock');
      renderTarotSession();
    }
    function closeTarotSession() {
      tsModal.classList.remove('open');
      tsModal.setAttribute('aria-hidden', 'true');
      sfx('playUiClick');
    }
    document.getElementById('tsCloseBtn')?.addEventListener('click', closeTarotSession);
    document.getElementById('tsKnockBtn')?.addEventListener('click', () => {
      sfx('playTableKnock');
      if (typeof app.spawnWhisper === 'function') app.spawnWhisper('🔔 咚——灰雾随之轻轻翻涌，二十二张高背椅上的星光同时一凝。');
    });

    /* ============================================================
       5. Mobile & iPad Touch Swipe Gestures on Grand Gallery
       ============================================================ */
    const emStage = document.querySelector('#epicMuseumModal .em-stage');
    if (emStage) {
      let txStart = 0, tyStart = 0;
      emStage.addEventListener('touchstart', e => {
        if (e.touches.length === 1) { txStart = e.touches[0].clientX; tyStart = e.touches[0].clientY; }
      }, { passive: true });
      emStage.addEventListener('touchend', e => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - txStart;
        const dy = e.changedTouches[0].clientY - tyStart;
        if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          document.getElementById(dx < 0 ? 'emNextBtn' : 'emPrevBtn')?.click();
        }
      }, { passive: true });
    }

    /* ============================================================
       Global Keyboard Shortcuts (⌘K / Ctrl+K, Z, ESC)
       ============================================================ */
    window.addEventListener('keydown', e => {
      const inInput = /input|textarea|select/i.test((e.target && e.target.tagName) || '');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (omniModal.classList.contains('open')) closeOmni();
        else openOmni('search');
        return;
      }
      if (e.key === 'Escape') {
        if (omniModal.classList.contains('open')) { closeOmni(); return; }
        if (tsModal.classList.contains('open')) { closeTarotSession(); return; }
        if (document.body.classList.contains('zen-mode')) { toggleZenMode(false); return; }
      }
      if (!inInput && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'z') {
        if (!omniModal.classList.contains('open') && !tsModal.classList.contains('open')) {
          toggleZenMode();
        }
      }
    }, true);

    window.LOTMTranscend = {
      openOmni,
      closeOmni,
      playCausalPath,
      stopCausalCinema,
      toggleZenMode,
      openTarotSession,
      closeTarotSession,
      toggleLiveArt: () => { liveArtEnabled = !liveArtEnabled; syncLiveArtBtn(); return liveArtEnabled; }
    };
  }

  if (window.LOTMApp) bootTranscend();
  else window.addEventListener('lotm:ready', bootTranscend, { once: true });
})();
