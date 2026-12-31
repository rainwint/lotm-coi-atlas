// ============================================================
// 诡秘之主 × 宿命之环 — 五大品质跃升协同引擎
// 1. 金色频谱可视化 + 4轨环境白噪音混音 + 右下角迷你音轨胶囊
// 2. 双人因果全景对比弹窗
// 3. 世界海图主角足迹航线动画（克莱恩 / 卢米安）
// 4. 宇宙神系与源质星盘交互图谱
// 5. 灵摆占卜 & 魔药调配小游戏 + 12枚成就勋章墙（联动名片 PNG）
// ============================================================
(function () {
  const ACH_KEY = 'lotm_achievements';
  const unlockedAch = new Set(JSON.parse(localStorage.getItem(ACH_KEY) || '[]'));

  function saveAch() {
    localStorage.setItem(ACH_KEY, JSON.stringify([...unlockedAch]));
  }

  function getUnlockedAchievements() {
    const list = window.ACHIEVEMENTS || [];
    return list.filter(a => unlockedAch.has(a.id));
  }

  function unlockAchievement(id) {
    if (unlockedAch.has(id)) return false;
    const info = (window.ACHIEVEMENTS || []).find(a => a.id === id);
    if (!info) return false;
    unlockedAch.add(id);
    saveAch();
    renderAchievements();
    if (window.LOTMApp) {
      window.LOTMApp.spawnWhisper(`🏅 解锁勋章：${info.icon} ${info.name}`);
      window.LOTMApp.addScore(15);
    }
    return true;
  }

  function syncAchievementsFromStorage() {
    const app = window.LOTMApp;
    try {
      const quests = JSON.parse(localStorage.getItem('lotm_quests') || '{}');
      const diaries = JSON.parse(localStorage.getItem('lotm_diaries') || '[]');
      const career = JSON.parse(localStorage.getItem('lotm_career') || '{}');
      if ((quests.read || 0) >= 5) unlockedAch.add('detective');
      if ((quests.amon || 0) >= 1) unlockedAch.add('monocle_survivor');
      if (diaries.length >= 2) unlockedAch.add('roselle_compatriot');
      if ((quests.path || 0) >= 1) unlockedAch.add('path_seeker');
      if ((quests.story || 0) >= 1) unlockedAch.add('story_master');
      if (typeof career.seq === 'number' && career.seq <= 7) unlockedAch.add('tarot_seat');
      if (app && ((app.state.unlocked && app.state.unlocked.size >= 1) || (app.state.favorites && app.state.favorites.size >= 1))) {
        unlockedAch.add('collector');
      }
      saveAch();
    } catch (_) {}
  }

  function renderAchievements() {
    const grid = document.getElementById('achievementsGrid');
    const stat = document.getElementById('achCountStat');
    const list = window.ACHIEVEMENTS || [];
    if (stat) stat.textContent = `${unlockedAch.size} / ${list.length}`;
    if (!grid) return;
    grid.innerHTML = list.map(a => {
      const ok = unlockedAch.has(a.id);
      return `<article class="ach-card ${ok ? 'unlocked' : ''}">
        <div class="ach-head"><span>${a.icon}</span><span>${a.name}</span></div>
        <div class="ach-desc">${a.desc}${ok ? ' · ✓ 已解锁' : ''}</div>
      </article>`;
    }).join('');
  }

  // ============================================================
  // 1. 音频频谱可视化 + 4轨环境白噪音混音 + 右下角迷你胶囊
  // ============================================================
  function initAudioVisuals() {
    const canvas = document.getElementById('mpVisualizer');
    const ctx2d = canvas ? canvas.getContext('2d') : null;
    const player = document.getElementById('musicPlayer');
    const miniPill = document.getElementById('miniAudioPill');
    const miniTitle = document.getElementById('miniAudioTitle');
    const audio = window.GothicAudio;
    if (!audio) return;

    // 绑定 4 轨环境白噪音滑块
    document.querySelectorAll('#mpSoundscapes input[data-sc]').forEach(slider => {
      slider.addEventListener('input', () => {
        const kind = slider.dataset.sc;
        const val = Number(slider.value);
        if (audio.setSoundscape) audio.setSoundscape(kind, val);
        if (val > 0.05) unlockAchievement('soundscape_lover');
        updateMiniPill();
      });
    });

    function hasAnySoundscape() {
      if (!audio.getSoundscapes) return false;
      return Object.values(audio.getSoundscapes()).some(v => v > 0.02);
    }

    function updateMiniPill() {
      if (!miniPill || !player) return;
      const st = audio.getState();
      const playerOpen = player.classList.contains('open');
      const active = Boolean(st.enabled || hasAnySoundscape());
      miniPill.classList.toggle('show', active && !playerOpen);
      if (miniTitle) {
        if (st.enabled && st.track) miniTitle.textContent = st.track.title.split(' · ')[0];
        else if (hasAnySoundscape()) miniTitle.textContent = '环境声景中';
      }
    }

    if (miniPill && player) {
      miniPill.addEventListener('click', () => {
        player.classList.add('open');
        updateMiniPill();
      });
      const mo = new MutationObserver(updateMiniPill);
      mo.observe(player, { attributes: true, attributeFilter: ['class'] });
    }

    audio.onChange(st => {
      if (st.enabled) unlockAchievement('soundscape_lover');
      updateMiniPill();
    });

    // 金色频谱绘制循环
    let rafId = null;
    const freqBuf = new Uint8Array(32);

    function drawSpectrum() {
      rafId = requestAnimationFrame(drawSpectrum);
      if (!canvas || !ctx2d || !player || !player.classList.contains('open')) return;
      const W = canvas.width, H = canvas.height;
      ctx2d.clearRect(0, 0, W, H);

      const isBook2 = document.documentElement.getAttribute('data-theme') === 'book2';
      const grad = ctx2d.createLinearGradient(0, H, 0, 0);
      grad.addColorStop(0, isBook2 ? '#e05263' : '#b88d2c');
      grad.addColorStop(1, isBook2 ? '#f7b267' : '#f7df94');
      ctx2d.fillStyle = grad;

      const analyser = audio.getAnalyser ? audio.getAnalyser() : null;
      const playing = audio.enabled || hasAnySoundscape();
      const bars = 28;
      const gap = 3;
      const barW = (W - gap * (bars + 1)) / bars;

      if (analyser && playing) {
        analyser.getByteFrequencyData(freqBuf);
        for (let i = 0; i < bars; i++) {
          const val = freqBuf[i % freqBuf.length] / 255;
          const bh = Math.max(3, val * (H - 6));
          ctx2d.fillRect(gap + i * (barW + gap), H - 3 - bh, barW, bh);
        }
      } else {
        const t = performance.now() * 0.002;
        for (let i = 0; i < bars; i++) {
          const wave = 0.16 + 0.08 * Math.sin(t + i * 0.45);
          const bh = Math.max(2, wave * H);
          ctx2d.globalAlpha = 0.35;
          ctx2d.fillRect(gap + i * (barW + gap), H - 3 - bh, barW, bh);
        }
        ctx2d.globalAlpha = 1;
      }
    }
    if (canvas && !rafId) drawSpectrum();
    updateMiniPill();
  }

  // ============================================================
  // 2. 双人因果全景对比弹窗
  // ============================================================
  function initCompareModal() {
    const btn = document.getElementById('pfCompareBtn');
    const modal = document.getElementById('compareModal');
    const closeBtn = document.getElementById('compareClose');
    const body = document.getElementById('compareBody');
    const app = window.LOTMApp;
    if (!btn || !modal || !body || !app) return;

    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    btn.addEventListener('click', () => {
      const idA = document.getElementById('pfStart')?.value;
      const idB = document.getElementById('pfEnd')?.value;
      const a = app.CHAR_MAP[idA];
      const b = app.CHAR_MAP[idB];
      if (!a || !b) return;
      unlockAchievement('path_seeker');

      const neighbors = (id) => {
        const set = new Set();
        app.RELS.forEach(r => {
          if (r.from === id) set.add(r.to);
          if (r.to === id) set.add(r.from);
        });
        return set;
      };
      const nA = neighbors(a.id);
      const nB = neighbors(b.id);
      const common = [...nA].filter(id => nB.has(id) && id !== a.id && id !== b.id);
      const pathRes = app.findShortestPath ? app.findShortestPath(a.id, b.id) : null;

      const colHTML = (c) => `
        <div class="compare-col">
          <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px;">
            <div class="compare-portrait">${app.renderPortraitHTML(c)}</div>
            <div>
              <div class="mini-tag" style="margin-bottom:4px;">${c.books.length === 2 ? '跨双部回归' : `第 ${c.books[0]} 部`}</div>
              <h4 style="color:var(--accent-bright);font-size:1.05rem;">${c.name}</h4>
              <div style="font-size:0.76rem;color:var(--text-muted);">${c.tarot || ''}</div>
            </div>
          </div>
          <div style="font-size:0.8rem;line-height:1.7;color:var(--text-main);">
            <div><strong>途径：</strong>${c.pathway}</div>
            <div><strong>当前位阶：</strong>${c.seqCurrent}</div>
            <div><strong>阵营：</strong>${(app.FACTIONS[c.faction] && app.FACTIONS[c.faction].name) || c.faction}</div>
          </div>
        </div>`;

      const chainHTML = pathRes
        ? (pathRes.edges.length === 0
            ? '同一位人物，因果自洽。'
            : pathRes.nodes.map((id, i) => {
                const nm = (app.CHAR_MAP[id]?.name || id).split('（')[0];
                const rel = pathRes.edges[i] ? ` <span style="color:var(--text-dim)">—(${pathRes.edges[i].label})→</span> ` : '';
                return `<span class="pf-step-badge">${nm}</span>${rel}`;
              }).join(''))
        : '两位人物之间暂无直接连通路径。';

      body.innerHTML = `
        <div class="compare-grid">${colHTML(a)}${colHTML(b)}</div>
        <div style="padding:12px 14px;border-radius:12px;background:rgba(0,0,0,0.28);border:1px solid var(--border-subtle);margin-bottom:12px;">
          <div style="font-size:0.78rem;color:var(--accent-secondary);margin-bottom:6px;">最短因果链（${pathRes ? pathRes.edges.length : 0} 跳）</div>
          <div style="font-size:0.84rem;line-height:1.75;">${chainHTML}</div>
        </div>
        <div style="padding:12px 14px;border-radius:12px;background:rgba(0,0,0,0.24);border:1px solid var(--border-subtle);">
          <div style="font-size:0.78rem;color:var(--accent-bright);margin-bottom:8px;">共同 1 跳联系人（${common.length} 位）</div>
          <div class="rel-chips">
            ${common.length
              ? common.map(id => {
                  const ch = app.CHAR_MAP[id];
                  return ch ? `<button class="rel-chip" data-cmp-open="${ch.id}">${ch.name.split('（')[0]}</button>` : '';
                }).join('')
              : '<span style="font-size:0.82rem;color:var(--text-muted);">两位角色暂无共同直接联系人</span>'}
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px;">
          <button type="button" class="btn-primary" id="exportBondPngBtn" data-sfx-custom="1">✦ 导出双人羁绊卡片 PNG</button>
        </div>`;

      document.getElementById('exportBondPngBtn')?.addEventListener('click', () => {
        const W = 1080, H = 1440;
        const cvs = document.createElement('canvas');
        cvs.width = W; cvs.height = H;
        const ctx = cvs.getContext('2d');
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0a0d14'); bg.addColorStop(1, '#141724');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#e5c158'; ctx.lineWidth = 6; ctx.strokeRect(44, 44, W - 88, H - 88);
        ctx.strokeStyle = 'rgba(229,193,88,0.42)'; ctx.lineWidth = 2; ctx.strokeRect(66, 66, W - 132, H - 132);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#d4af37'; ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('LOTM × COI · CAUSAL BOND CARD', W / 2, 138);
        ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 48px "Noto Serif SC", serif';
        ctx.fillText(`${a.name.split('（')[0]}  ×  ${b.name.split('（')[0]}`, W / 2, 232);

        const drawCol = (c, cx) => {
          ctx.fillStyle = 'rgba(255,255,255,0.045)';
          ctx.fillRect(cx - 210, 310, 420, 360);
          ctx.strokeStyle = 'rgba(229,193,88,0.48)'; ctx.lineWidth = 2;
          ctx.strokeRect(cx - 210, 310, 420, 360);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 34px "Noto Serif SC", serif';
          ctx.fillText(c.name.split('（')[0], cx, 396);
          ctx.fillStyle = '#93c5fd'; ctx.font = '22px "Noto Serif SC", serif';
          ctx.fillText(c.tarot || '非凡者', cx, 452);
          ctx.fillStyle = '#e2e8f0'; ctx.font = '20px "Noto Serif SC", serif';
          ctx.fillText((c.pathway || '').slice(0, 14), cx, 520);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '18px "Noto Serif SC", serif';
          ctx.fillText((c.seqCurrent || '').slice(0, 18), cx, 578);
        };
        drawCol(a, 305);
        drawCol(b, 775);

        ctx.fillStyle = '#f4c95d'; ctx.font = 'bold 30px "Noto Serif SC", serif';
        ctx.fillText(`最短因果链（${pathRes ? pathRes.edges.length : 0} 跳）`, W / 2, 766);
        const chainPlain = pathRes && pathRes.nodes
          ? pathRes.nodes.map(id => (app.CHAR_MAP[id]?.name || id).split('（')[0]).join(' → ')
          : '暂无直接连通';
        ctx.fillStyle = '#fef3c7'; ctx.font = '24px "Noto Serif SC", serif';
        ctx.fillText(chainPlain.slice(0, 36), W / 2, 826);

        ctx.fillStyle = '#d4af37'; ctx.font = 'bold 26px "Noto Serif SC", serif';
        ctx.fillText(`共同 1 跳联系人：${common.length} 位`, W / 2, 932);
        const comText = common.slice(0, 8).map(id => (app.CHAR_MAP[id]?.name || id).split('（')[0]).join(' · ') || '命运暂无交集';
        ctx.fillStyle = '#cbd5e1'; ctx.font = '22px "Noto Serif SC", serif';
        ctx.fillText(comText, W / 2, 990);

        ctx.fillStyle = '#fef3c7'; ctx.font = 'italic 24px "Noto Serif SC", serif';
        ctx.fillText('“灰雾之上，万物皆有其因果丝线。”', W / 2, 1280);

        const link = document.createElement('a');
        link.download = `LOTM_Bond_${a.id}_${b.id}.png`;
        link.href = cvs.toDataURL('image/png');
        link.click();
        if (window.GothicAudio?.playWaxSeal) window.GothicAudio.playWaxSeal();
      });

      body.querySelectorAll('[data-cmp-open]').forEach(el => {
        el.addEventListener('click', () => {
          close();
          app.openDrawer(el.dataset.cmpOpen);
        });
      });
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  }

  // ============================================================
  // 3. 世界海图主角足迹航线动画
  // ============================================================
  function initMapRoutes() {
    const kBtn = document.getElementById('routeKleinBtn');
    const lBtn = document.getElementById('routeLumianBtn');
    const cBtn = document.getElementById('routeClearBtn');
    const cap = document.getElementById('mapRouteCaption');
    const app = window.LOTMApp;
    if (!kBtn || !lBtn || !cBtn || !app) return;

    function clearRoute() {
      const svg = document.getElementById('worldMapSvg');
      const old = svg && svg.querySelector('#mapRouteLayer');
      if (old) old.remove();
      if (cap) cap.textContent = '点击上方按钮，在羊皮纸海图上点亮两位主角跨越两部书的旅途航线。';
    }

    function drawRoute(routeKey) {
      const routes = window.MAP_ROUTES || {};
      const route = routes[routeKey];
      const locs = window.WORLD_MAP_LOCATIONS || [];
      let svg = document.getElementById('worldMapSvg');
      if (!route || !svg) return;
      if (!svg.childNodes.length && app.renderWorldMap) app.renderWorldMap();

      const old = svg.querySelector('#mapRouteLayer');
      if (old) old.remove();
      const layer = app.svgEl('g', { id: 'mapRouteLayer' });

      const pts = route.stops
        .map(st => ({ st, loc: locs.find(x => x.id === st.locId) }))
        .filter(x => x.loc);

      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i].loc, b = pts[i + 1].loc;
        const mx = (a.x + b.x) / 2;
        const my = Math.min(a.y, b.y) - 34;
        const pathD = `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
        layer.appendChild(app.svgEl('path', {
          d: pathD,
          fill: 'none',
          stroke: 'rgba(14, 10, 7, 0.78)',
          'stroke-width': 5.6,
          'stroke-linecap': 'round'
        }));
        layer.appendChild(app.svgEl('path', {
          d: pathD,
          fill: 'none',
          stroke: route.color,
          'stroke-width': 3.2,
          'stroke-dasharray': '9 6',
          'stroke-linecap': 'round',
          class: 'map-route-line'
        }));
      }

      pts.forEach(({ st, loc }, idx) => {
        const badge = app.svgEl('g', { transform: `translate(${loc.x + 14},${loc.y + 10})` });
        badge.appendChild(app.svgEl('circle', { r: 10, fill: route.color, stroke: '#0c0d12', 'stroke-width': 1.5 }));
        const t = app.svgEl('text', { y: 4, 'text-anchor': 'middle', fill: '#0d0d12', 'font-size': 11, 'font-weight': 700 });
        t.textContent = String(idx + 1);
        badge.appendChild(t);
        const tip = app.svgEl('title', {});
        tip.textContent = `${st.year} · ${st.title}：${st.note}`;
        badge.appendChild(tip);
        layer.appendChild(badge);
      });

      svg.appendChild(layer);
      unlockAchievement('voyager');

      if (cap) {
        cap.innerHTML = `<strong style="color:${route.color}">${route.name}</strong>：` +
          pts.map((p, i) => `<span>${i + 1}.${p.st.title.split(' · ')[0]}（${p.st.year}）</span>`).join(' → ');
      }
      const card = document.getElementById('mapDetailCard');
      if (card) {
        card.innerHTML = `
          <span class="mini-tag" style="border-color:${route.color};color:${route.color}">${route.name}</span>
          <div style="display:flex;flex-direction:column;gap:9px;margin-top:10px;">
            ${route.stops.map((st, i) => `
              <div style="padding:8px 10px;border-radius:8px;background:rgba(0,0,0,0.28);border-left:3px solid ${route.color};">
                <div style="font-size:0.74rem;color:${route.color};font-weight:700;">第 ${i + 1} 站 · ${st.year}</div>
                <div style="font-size:0.86rem;color:var(--text-main);font-weight:600;">${st.title}</div>
                <div style="font-size:0.77rem;color:var(--text-muted);margin-top:2px;line-height:1.5;">${st.note}</div>
              </div>`).join('')}
          </div>`;
      }
    }

    kBtn.addEventListener('click', () => drawRoute('klein'));
    lBtn.addEventListener('click', () => drawRoute('lumian'));
    cBtn.addEventListener('click', clearRoute);
  }

  // ============================================================
  // 4. 宇宙神系与源质星盘（文艺复兴铜版炼金天球 + 人物油画徽章）
  // ============================================================
  function renderPantheon() {
    const svg = document.getElementById('pantheonSvg');
    const detail = document.getElementById('pantheonDetail');
    const data = window.COSMIC_HIERARCHY;
    const app = window.LOTMApp;
    if (!svg || !detail || !data || !app) return;

    unlockAchievement('pantheon_scholar');
    svg.innerHTML = '';
    const cx = 380, cy = 310;

    // 绑定全屏鉴赏按钮（只绑定一次）
    const pFsBtn = document.getElementById('pantheonFullscreenBtn');
    if (pFsBtn && !pFsBtn.dataset.bound && app.openArtworkLightbox) {
      pFsBtn.dataset.bound = '1';
      pFsBtn.addEventListener('click', () => app.openArtworkLightbox({
        src: 'assets/pantheon_astrolabe.jpg?v=1',
        title: '✦ 宇宙神系 · 文艺复兴炼金天球星盘原画',
        subtitle: '原初奇点 · 三大支柱 · 九大源质与星界屏障 · 支持缩放与拖拽细观',
        alt: '宇宙神系与九大源质文艺复兴铜版炼金天球星盘油画'
      }));
    }

    // SVG defs：暗角与三层圆形头像裁剪
    const defs = app.svgEl('defs', {});
    const vignette = app.svgEl('radialGradient', { id: 'panVignetteGrad', cx: '50%', cy: '50%', r: '72%' });
    vignette.appendChild(app.svgEl('stop', { offset: '66%', 'stop-color': '#06070d', 'stop-opacity': '0' }));
    vignette.appendChild(app.svgEl('stop', { offset: '100%', 'stop-color': '#06070d', 'stop-opacity': '0.35' }));
    defs.appendChild(vignette);

    [['panClipOrigin', 34], ['panClipPillar', 26], ['panClipSef', 19]].forEach(([id, r]) => {
      const cp = app.svgEl('clipPath', { id });
      cp.appendChild(app.svgEl('circle', { cx: 0, cy: 0, r }));
      defs.appendChild(cp);
    });
    svg.appendChild(defs);

    // 1. 炼金天球星盘油画底图
    svg.appendChild(app.svgEl('image', {
      href: 'assets/pantheon_astrolabe.jpg?v=1',
      x: 0, y: 0, width: 760, height: 620,
      preserveAspectRatio: 'xMidYMid slice'
    }));
    svg.appendChild(app.svgEl('rect', { x: 0, y: 0, width: 760, height: 620, fill: 'url(#panVignetteGrad)', 'pointer-events': 'none' }));

    const PILLAR_PORTRAIT = {
      pillar_lotm: 'klein',
      pillar_ga: 'ga',
      pillar_mgod: 'mgod'
    };
    const SEF_PORTRAIT = {
      s_castle: 'klein',
      s_chaos: 'adam',
      s_calamity: 'lumian',
      s_river: 'evernight',
      s_moor: 'hiddensage',
      s_hive: 'lilith',
      s_disorder: 'roselle',
      s_tenebrous: 'mtod',
      s_light: 'will',
      s_coi: 'coi'
    };

    const setActive = (nodeId) => {
      svg.querySelectorAll('.pantheon-node').forEach(el => {
        el.classList.toggle('is-active', el.dataset.panId === nodeId);
      });
    };

    const showOrigin = () => {
      setActive('origin');
      detail.innerHTML = `
        <span class="mini-tag" style="border-color:${data.origin.color};color:${data.origin.color}">第 0 层 · 宇宙本源</span>
        <h3 style="color:${data.origin.color};font-size:1.3rem;margin:8px 0 4px;">${data.origin.name}</h3>
        <div style="font-family:Cinzel,serif;font-size:0.72rem;color:var(--text-dim);margin-bottom:10px;">${data.origin.en}</div>
        <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.7;">${data.origin.desc}</p>`;
    };

    const showPillar = (p) => {
      setActive(p.id);
      detail.innerHTML = `
        <span class="mini-tag" style="border-color:${p.color};color:${p.color}">第 1 层 · 三大支柱</span>
        <h3 style="color:${p.color};font-size:1.3rem;margin:8px 0 4px;">${p.name}</h3>
        <div style="font-family:Cinzel,serif;font-size:0.72rem;color:var(--text-dim);margin-bottom:8px;">${p.en} · ${p.sefirot}</div>
        <p style="font-size:0.85rem;color:var(--text-muted);line-height:1.68;margin-bottom:12px;">${p.desc}</p>
        <div style="font-size:0.76rem;color:var(--accent-bright);margin-bottom:6px;">关联神明 / 竞争者</div>
        <div class="rel-chips">${(p.chars || []).map(id => {
          const c = app.CHAR_MAP[id];
          return c ? `<button class="rel-chip" data-pan-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
        }).join('')}</div>`;
      detail.querySelectorAll('[data-pan-open]').forEach(el => {
        el.addEventListener('click', () => app.openDrawer(el.dataset.panOpen));
      });
    };

    const showSefirot = (s) => {
      setActive(s.id);
      detail.innerHTML = `
        <span class="mini-tag" style="border-color:${s.color};color:${s.color}">源质 / 外神旧日</span>
        <h3 style="color:${s.color};font-size:1.28rem;margin:8px 0 4px;">${s.name}</h3>
        <div style="font-size:0.78rem;color:var(--accent-secondary);margin-bottom:8px;">对应旧日：${s.outer}</div>
        <p style="font-size:0.84rem;color:var(--text-muted);line-height:1.65;margin-bottom:10px;">${s.desc}</p>
        <div style="font-size:0.78rem;margin-bottom:8px;"><strong>下辖途径：</strong>${s.pathways.join(' / ')}</div>
        <div style="font-size:0.78rem;margin-bottom:8px;"><strong>代表封印物 / 象征：</strong>${s.artifact}</div>
        <div style="font-size:0.78rem;margin-bottom:12px;"><strong>地上组织：</strong>${s.org}</div>
        <div style="font-size:0.76rem;color:var(--accent-bright);margin-bottom:6px;">关联代表人物</div>
        <div class="rel-chips">${(s.chars || []).map(id => {
          const c = app.CHAR_MAP[id];
          return c ? `<button class="rel-chip" data-pan-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
        }).join('')}</div>`;
      detail.querySelectorAll('[data-pan-open]').forEach(el => {
        el.addEventListener('click', () => app.openDrawer(el.dataset.panOpen));
      });
    };

    function addPill(g, label, color, y, fontSize) {
      const pw = Math.ceil(label.length * fontSize * 1.06 + 12);
      g.appendChild(app.svgEl('rect', {
        x: -pw / 2, y: y - fontSize * 0.72, width: pw, height: fontSize + 5, rx: 4,
        fill: 'rgba(10, 12, 22, 0.88)', stroke: color, 'stroke-opacity': 0.7, 'stroke-width': 0.9
      }));
      const t = app.svgEl('text', {
        y: y + fontSize * 0.25, 'text-anchor': 'middle', fill: '#f6ebd4',
        'font-size': fontSize, 'font-weight': 700
      });
      t.textContent = label;
      g.appendChild(t);
    }

    // 对齐炼金天球星盘几何：三支柱落于 12/4/8 点方向玫瑰星徽 (r=144)，十源质落于外层星空轨 (r=238)
    const pillarPos = {};
    data.pillars.forEach((p, idx) => {
      const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / data.pillars.length;
      pillarPos[p.id] = { x: cx + Math.cos(ang) * 144, y: cy + Math.sin(ang) * 144, p };
    });
    const sefPos = data.sefirot.map((s, idx) => {
      const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / data.sefirot.length;
      return { x: cx + Math.cos(ang) * 238, y: cy + Math.sin(ang) * 238, s };
    });

    // 淡金色因果引力连线
    Object.values(pillarPos).forEach(({ x, y, p }) => {
      svg.appendChild(app.svgEl('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: p.color, 'stroke-opacity': 0.45, 'stroke-width': 1.6 }));
    });
    sefPos.forEach(({ x, y, s }) => {
      const pp = pillarPos[s.pillarId];
      if (pp) {
        svg.appendChild(app.svgEl('line', { x1: pp.x, y1: pp.y, x2: x, y2: y, stroke: s.color, 'stroke-opacity': 0.34, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));
      }
    });

    // 外环 10 大源质 / 外神旧日肖像徽章
    sefPos.forEach(({ x, y, s }) => {
      const g = app.svgEl('g', { class: 'pantheon-node', 'data-pan-id': s.id, transform: `translate(${x},${y})` });
      g.appendChild(app.svgEl('circle', { r: 24, fill: s.color, opacity: 0.16, class: 'pan-halo' }));
      g.appendChild(app.svgEl('circle', { r: 21, fill: '#0d101c', stroke: s.color, 'stroke-width': 1.9 }));
      const pid = SEF_PORTRAIT[s.id];
      if (pid) {
        g.appendChild(app.svgEl('image', {
          href: `portraits/${pid}.jpg`,
          x: -19, y: -19, width: 38, height: 38,
          preserveAspectRatio: 'xMidYMin slice',
          'clip-path': 'url(#panClipSef)'
        }));
      }
      addPill(g, s.name, s.color, 31, 9.5);
      g.addEventListener('click', () => {
        if (window.GothicAudio) window.GothicAudio.playCardFlip();
        showSefirot(s);
      });
      svg.appendChild(g);
    });

    // 内环 3 大支柱肖像徽章
    Object.values(pillarPos).forEach(({ x, y, p }) => {
      const g = app.svgEl('g', { class: 'pantheon-node', 'data-pan-id': p.id, transform: `translate(${x},${y})` });
      g.appendChild(app.svgEl('circle', { r: 34, fill: p.color, opacity: 0.2, class: 'pan-halo' }));
      g.appendChild(app.svgEl('circle', { r: 28.5, fill: '#101322', stroke: p.color, 'stroke-width': 2.4 }));
      const pid = PILLAR_PORTRAIT[p.id];
      if (pid) {
        g.appendChild(app.svgEl('image', {
          href: `portraits/${pid}.jpg`,
          x: -26, y: -26, width: 52, height: 52,
          preserveAspectRatio: 'xMidYMin slice',
          'clip-path': 'url(#panClipPillar)'
        }));
      }
      g.appendChild(app.svgEl('circle', { r: 32, fill: 'none', stroke: p.color, 'stroke-opacity': 0.48, 'stroke-width': 1, 'stroke-dasharray': '4 3' }));
      addPill(g, p.name, p.color, 40, 10.2);
      g.addEventListener('click', () => {
        if (window.GothicAudio) window.GothicAudio.playCardFlip();
        showPillar(p);
      });
      svg.appendChild(g);
    });

    // 中心原初造物主徽章
    const og = app.svgEl('g', { class: 'pantheon-node', 'data-pan-id': 'origin', transform: `translate(${cx},${cy})` });
    og.appendChild(app.svgEl('circle', { r: 46, fill: data.origin.color, opacity: 0.16, class: 'pan-halo' }));
    og.appendChild(app.svgEl('circle', { r: 37, fill: '#15121d', stroke: data.origin.color, 'stroke-width': 2.6 }));
    og.appendChild(app.svgEl('image', {
      href: 'portraits/original_creator.jpg',
      x: -34, y: -34, width: 68, height: 68,
      preserveAspectRatio: 'xMidYMin slice',
      'clip-path': 'url(#panClipOrigin)'
    }));
    og.appendChild(app.svgEl('circle', { r: 41.5, fill: 'none', stroke: 'rgba(248, 232, 180, 0.55)', 'stroke-width': 1.1, 'stroke-dasharray': '5 3' }));
    addPill(og, '原初造物主', data.origin.color, 50, 10.8);
    og.addEventListener('click', () => {
      if (window.GothicAudio) window.GothicAudio.playCardFlip();
      showOrigin();
    });
    svg.appendChild(og);

    showSefirot(data.sefirot[0]); // 默认展示源堡
  }

  // ============================================================
  // 5. 灵摆占卜 & 魔药调配小游戏
  // ============================================================
  function initPendulum() {
    const body = document.getElementById('pendulumBody');
    if (!body) return;
    const answers = [
      { dir: '顺时针旋转 · 肯定启示', angle: 24, text: '“灵界回响清晰而温和——此事可行，但请保留三分谨慎。”' },
      { dir: '逆时针旋转 · 否定警示', angle: -24, text: '“灰雾泛起微澜——时机未至或暗藏窥视，暂缓行动更为明智。”' },
      { dir: '强烈高频摆动 · 变数降临', angle: 34, text: '“命运丝线正在剧烈交织！唯有破局者能抓住这一瞬间的奇迹。”' },
      { dir: '静止如镜 · 不可占卜', angle: 0, text: '“此物位阶过高或受隐秘力量遮蔽，切勿强行窥探真相。”' }
    ];
    body.innerHTML = `
      <div class="pendulum-stage">
        <svg viewBox="0 0 180 120" width="180" height="120" aria-hidden="true">
          <line x1="20" y1="10" x2="160" y2="10" stroke="rgba(212,175,55,0.45)" stroke-width="1.5"/>
          <g class="pendulum-arm" id="pendulumArm">
            <line x1="90" y1="10" x2="90" y2="82" stroke="#e5c158" stroke-width="1.8"/>
            <polygon points="90,82 99,98 90,114 81,98" fill="#d4af37" fill-opacity="0.88" stroke="#f7e3a2" stroke-width="1.2"/>
          </g>
        </svg>
        <button class="btn-primary" id="pendulumHoldBtn" style="padding:7px 16px;font-size:0.82rem;">长按 / 点击蓄力占卜</button>
        <div id="pendulumResult" style="font-size:0.82rem;color:var(--text-muted);text-align:center;line-height:1.55;">握紧灵摆，向灰雾之上叩问。</div>
      </div>`;

    const arm = document.getElementById('pendulumArm');
    const holdBtn = document.getElementById('pendulumHoldBtn');
    const out = document.getElementById('pendulumResult');
    let holding = false;

    const release = () => {
      if (!holding) return;
      holding = false;
      arm.classList.remove('charging');
      const pick = answers[Math.floor(Math.random() * answers.length)];
      arm.style.transform = `rotate(${pick.angle}deg)`;
      out.innerHTML = `<strong style="color:var(--accent-bright)">${pick.dir}</strong><br/>${pick.text}`;
      if (window.GothicAudio) window.GothicAudio.playCardFlip();
      unlockAchievement('diviner');
      window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'divine', xp: 6 } }));
    };

    holdBtn.addEventListener('pointerdown', () => {
      holding = true;
      arm.style.transform = '';
      arm.classList.add('charging');
      out.textContent = '正在汇聚灵性，松开获取启示…';
    });
    holdBtn.addEventListener('pointerup', release);
    holdBtn.addEventListener('pointerleave', release);
  }

  function initPotionLab() {
    const body = document.getElementById('potionBody');
    const recipes = window.POTION_RECIPES || [];
    if (!body || !recipes.length) return;

    let brewedSet = new Set();
    try { brewedSet = new Set(JSON.parse(localStorage.getItem('lotm_brewed_potions') || '[]')); } catch (_) {}
    function saveBrewed() {
      try { localStorage.setItem('lotm_brewed_potions', JSON.stringify([...brewedSet])); } catch (_) {}
    }

    const METHODS = [
      { id: 'clockwise', label: '↻ 顺时针搅拌' },
      { id: 'counter',   label: '↺ 逆时针压制' },
      { id: 'seal',      label: '◎ 静置灵性封口' }
    ];
    const MUTATIONS = [
      '「3-0912 会唱跑调摇篮曲的黑烟烧瓶」：每逢满月会用跑调的语气背诵罗塞尔日记。',
      '「2-0417 永远倒霉的紫雾汤匙」：使用者喝咖啡一定会滴在白衬衫领口。',
      '「1-0888 过度热情的沸腾坩埚」：会不断对着空气大喊“伟大的主人您调得真香！”。'
    ];

    let tierFilter = 'all';
    let curId = recipes[0].id;
    let selected = new Set();
    let method = recipes[0].method || 'clockwise';
    let gauging = false;
    let gaugePos = 0.12;
    let gaugeDir = 1;
    let gaugeRaf = null;

    function stopGauge() {
      gauging = false;
      if (gaugeRaf) { cancelAnimationFrame(gaugeRaf); gaugeRaf = null; }
    }

    function getFiltered() {
      return recipes.filter(r => tierFilter === 'all' || r.tier === tierFilter);
    }

    function playBubble(res) {
      if (window.GothicAudio && window.GothicAudio.playPotionBubble) {
        window.GothicAudio.playPotionBubble(res);
      } else if (window.GothicAudio && window.GothicAudio.playCardFlip) {
        window.GothicAudio.playCardFlip();
      }
    }

    const render = (feedback = '', tone = '') => {
      const filtered = getFiltered();
      if (!filtered.some(x => x.id === curId)) curId = (filtered[0] || recipes[0]).id;
      const r = recipes.find(x => x.id === curId) || recipes[0];
      const allIngs = [...r.main, ...r.distractors].sort((a, b) => a.localeCompare(b, 'zh'));
      const brewedBadge = brewedSet.has(r.id) ? '<span class="mini-tag" style="border-color:#86efac;color:#86efac;">✓ 已收录配方</span>' : '';

      body.innerHTML = `
        <div class="potion-lab-2">
          <div class="potion-top-bar">
            <div class="era-switch">
              <button class="era-btn ${tierFilter === 'all' ? 'active' : ''}" data-ptier="all">全部 (${recipes.length})</button>
              <button class="era-btn ${tierFilter === 'low' ? 'active' : ''}" data-ptier="low">低序列 9–8</button>
              <button class="era-btn ${tierFilter === 'mid' ? 'active' : ''}" data-ptier="mid">中序列 7–5</button>
              <button class="era-btn ${tierFilter === 'high' ? 'active' : ''}" data-ptier="high">半神天使 4–1</button>
            </div>
            <span class="mini-tag">已掌握炼金图鉴：${brewedSet.size} / ${recipes.length}</span>
          </div>

          <div class="potion-grid-2">
            <div class="potion-cauldron-panel ${gauging ? 'boiling' : ''}">
              <svg viewBox="0 0 180 150" class="cauldron-svg" aria-hidden="true">
                <ellipse cx="90" cy="128" rx="52" ry="11" fill="rgba(245,158,11,0.18)"/>
                <path d="M40,66 Q38,120 90,122 Q142,120 140,66 Z" fill="#1b1822" stroke="#d4af37" stroke-width="2.4"/>
                <ellipse cx="90" cy="66" rx="50" ry="13" fill="#0f172a" stroke="#f4c95d" stroke-width="2"/>
                <ellipse cx="90" cy="67" rx="42" ry="8" fill="${tone === 'bad' ? '#7f1d1d' : (tone === 'perfect' ? '#fbbf24' : '#38bdf8')}" opacity="0.72"/>
                <circle class="cauldron-bubble b1" cx="72" cy="58" r="5" fill="#fef08a" opacity="0.8"/>
                <circle class="cauldron-bubble b2" cx="98" cy="52" r="7" fill="#7dd3fc" opacity="0.75"/>
                <circle class="cauldron-bubble b3" cx="114" cy="60" r="4" fill="#c4b5fd" opacity="0.8"/>
                <path d="M55,118 L48,136 M125,118 L132,136" stroke="#b49243" stroke-width="5" stroke-linecap="round"/>
              </svg>
              <div class="potion-heat-label">灵性火候指针（停在金色区间可成「完美魔药」）</div>
              <div class="potion-heat-track">
                <div class="potion-sweet-spot"></div>
                <div class="potion-heat-needle" id="potionHeatNeedle" style="left:${Math.round(gaugePos * 100)}%"></div>
              </div>
              <div class="potion-method-hint">${r.methodHint || ''}</div>
            </div>

            <div class="potion-controls-panel">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <select id="potionSelect" class="select-input" style="flex:1;min-width:190px;">
                  ${filtered.map(rc => `<option value="${rc.id}" ${rc.id === r.id ? 'selected' : ''}>${brewedSet.has(rc.id) ? '✓ ' : ''}${rc.name}（${rc.pathway}）</option>`).join('')}
                </select>
                ${brewedBadge}
              </div>
              <div style="font-size:0.76rem;color:var(--text-muted);">辅助材料已备齐：${r.aux}</div>
              <div class="potion-ing-grid">
                ${allIngs.map(ing => `<button type="button" class="potion-ing-btn ${selected.has(ing) ? 'selected' : ''}" data-ing="${ing}">${ing}</button>`).join('')}
              </div>
              <div class="potion-method-row">
                ${METHODS.map(m => `<button type="button" class="era-btn ${method === m.id ? 'active' : ''}" data-pmethod="${m.id}">${m.label}</button>`).join('')}
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                ${gauging
                  ? `<button type="button" class="btn-primary" id="stopBrewBtn" data-sfx-custom="1" style="flex:1;">⚗ 停止控火并封瓶！</button>`
                  : `<button type="button" class="btn-primary" id="startBrewBtn" data-sfx-custom="1" style="flex:1;">🔥 开始控火凝炼（已选 ${selected.size}/2）</button>`}
                <button type="button" class="btn-ghost" id="resetPotionBtn">重置</button>
              </div>
              <div id="potionFeedback" class="potion-feedback ${tone}">${feedback}</div>
            </div>
          </div>
        </div>`;

      body.querySelectorAll('[data-ptier]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopGauge();
          tierFilter = btn.dataset.ptier;
          selected.clear();
          render();
        });
      });
      document.getElementById('potionSelect').addEventListener('change', e => {
        stopGauge();
        curId = e.target.value;
        selected.clear();
        render();
      });
      body.querySelectorAll('[data-ing]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (gauging) return;
          const name = btn.dataset.ing;
          if (selected.has(name)) selected.delete(name);
          else if (selected.size < 2) selected.add(name);
          if (window.GothicAudio?.playUiClick) window.GothicAudio.playUiClick();
          render();
        });
      });
      body.querySelectorAll('[data-pmethod]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (gauging) return;
          method = btn.dataset.pmethod;
          if (window.GothicAudio?.playUiClick) window.GothicAudio.playUiClick();
          render();
        });
      });
      document.getElementById('resetPotionBtn').addEventListener('click', () => {
        stopGauge();
        selected.clear();
        gaugePos = 0.12;
        render();
      });

      const resolveBrew = () => {
        stopGauge();
        const ingOk = r.main.every(m => selected.has(m));
        const methodOk = !r.method || method === r.method;
        const inSweet = gaugePos >= 0.36 && gaugePos <= 0.64;

        if (!ingOk) {
          playBubble(false);
          if (window.LOTMApp) window.LOTMApp.updateSanity(-5, '“坩埚炸出了紫黑色怪烟，似乎变异成了某种封印物！”');
          const mut = MUTATIONS[Math.floor(Math.random() * MUTATIONS.length)];
          render(`💥 炸锅变异！配方主材有误，诞生了一件搞笑副产物：${mut}`, 'bad');
          return;
        }

        brewedSet.add(r.id);
        saveBrewed();
        unlockAchievement('alchemist');
        playBubble(true);

        if (inSweet && methodOk) {
          if (window.LOTMApp) window.LOTMApp.addScore(30);
          window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'brew', potionId: r.id, perfect: true, xp: 18 } }));
          render(`✦ 完美魔药！【${r.name}】在金色火候下晶莹剔透（+30 积分 / +18% 消化度）——${r.lore}`, 'perfect');
        } else {
          if (window.LOTMApp) window.LOTMApp.addScore(18);
          window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'brew', potionId: r.id, perfect: false, xp: 12 } }));
          const tip = !methodOk ? '（提示：下次试试遵循推荐搅拌手法可达成完美！）' : '（提示：停在金色区间可达成完美品质！）';
          render(`✓ 调配成功！【${r.name}】合格成药（+18 积分）${tip}——${r.lore}`, 'good');
        }
      };

      const startBtn = document.getElementById('startBrewBtn');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          if (selected.size !== 2) {
            render('请先恰好选择 2 味主材料再开始凝炼！', 'bad');
            return;
          }
          playBubble(null);
          if (document.documentElement.getAttribute('data-motion') === 'off') {
            gaugePos = 0.5;
            resolveBrew();
            return;
          }
          gauging = true;
          gaugePos = 0.08;
          gaugeDir = 1;
          render('🔥 灵性沸腾中！在指针扫过金色区间时果断点击「停止控火并封瓶」！');
          const tick = () => {
            if (!gauging) return;
            const speed = r.tier === 'high' ? 0.022 : (r.tier === 'mid' ? 0.017 : 0.013);
            gaugePos += gaugeDir * speed;
            if (gaugePos >= 0.96) { gaugePos = 0.96; gaugeDir = -1; }
            if (gaugePos <= 0.04) { gaugePos = 0.04; gaugeDir = 1; }
            const needle = document.getElementById('potionHeatNeedle');
            if (needle) needle.style.left = `${(gaugePos * 100).toFixed(1)}%`;
            gaugeRaf = requestAnimationFrame(tick);
          };
          gaugeRaf = requestAnimationFrame(tick);
        });
      }
      const stopBtn = document.getElementById('stopBrewBtn');
      if (stopBtn) stopBtn.addEventListener('click', resolveBrew);
    };
    render();
  }

  // ============================================================
  // 启动挂载
  // ============================================================
  function boot() {
    syncAchievementsFromStorage();
    renderAchievements();
    initAudioVisuals();
    initCompareModal();
    initMapRoutes();
    initPendulum();
    initPotionLab();

    window.addEventListener('lotm:viewchange', e => {
      const v = e.detail && e.detail.viewName;
      if (v === 'pantheon') renderPantheon();
      if (v === 'career') {
        syncAchievementsFromStorage();
        renderAchievements();
      }
    });

    window.addEventListener('lotm:action', e => {
      const d = e.detail || {};
      if (d.type === 'path_find') unlockAchievement('path_seeker');
      if (d.type === 'unlock') unlockAchievement('collector');
      if (d.type === 'soundscape') unlockAchievement('soundscape_lover');
      syncAchievementsFromStorage();
      renderAchievements();
    });
  }

  window.LOTMQuality = { getUnlockedAchievements, unlockAchievement, renderPantheon };

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();