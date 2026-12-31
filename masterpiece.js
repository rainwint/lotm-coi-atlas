// ============================================================
// 诡秘之主 × 宿命之环 — 旗舰大师级四大扩展模块 (masterpiece.js)
// 1. 3D 灵界星穹模式 (#graph3dToggleBtn + #graph3dCanvas)
// 2. 灰雾牌局 · 非凡者 3v3 回合制策略对战 (#battleCard)
// 3. 灰雾神殿 · 电影级首页总览门户 (#view-home)
// 4. 我的灵界手账 · 导出 Markdown / 可打印 PDF 书册 (#journalModal)
// ============================================================
(function () {
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shortName(c) {
    return c && c.name ? c.name.split('（')[0] : '';
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  // ============================================================
  // 1. 3D 灵界星穹模式 (纯客户端 60fps 透视 Canvas 引擎)
  // ============================================================
  function initGraph3D() {
    const app = window.LOTMApp;
    const toggleBtn = document.getElementById('graph3dToggleBtn');
    const wrap = document.getElementById('graphWrap');
    const canvas = document.getElementById('graph3dCanvas');
    const spinBtn = document.getElementById('graph3dSpinBtn');
    const tooltip = document.getElementById('graphTooltip');
    if (!app || !toggleBtn || !wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let active = false;
    let rafId = null;
    let autoSpin = true;
    let yaw = 0.45;
    let pitch = 0.28;
    let camDist = 920;
    const fov = 780;

    let dragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    let pointerX = -999;
    let pointerY = -999;
    let hoveredId = null;
    let starNodes = [];
    let relPairs = [];
    let projectedCache = [];

    function tierColor(tier) {
      if (tier === 'pillar') return '#f4c95d';
      if (tier === 'god') return '#e5c158';
      if (tier === 'angel') return '#93c5fd';
      return '#cbd5e1';
    }

    function buildStars() {
      const chars = app.CHARS || [];
      const tiers = { pillar: [], god: [], angel: [], mortal1: [], mortal2: [] };
      chars.forEach(c => {
        const t = app.getDivineTier ? app.getDivineTier(c) : 'mortal';
        if (t === 'pillar') tiers.pillar.push(c);
        else if (t === 'god') tiers.god.push(c);
        else if (t === 'angel') tiers.angel.push(c);
        else if (Number(c.book) === 2) tiers.mortal2.push(c);
        else tiers.mortal1.push(c);
      });

      const list = [];
      const placeRing = (arr, yBase, radius, wobbleY, phaseOffset, tierName) => {
        const n = Math.max(1, arr.length);
        arr.forEach((c, i) => {
          const ang = phaseOffset + (i / n) * Math.PI * 2;
          list.push({
            id: c.id,
            char: c,
            tier: tierName,
            color: app.getFactionColor ? app.getFactionColor(c.faction) : '#d4af37',
            x: Math.cos(ang) * radius,
            y: yBase + Math.sin(i * 1.9) * wobbleY,
            z: Math.sin(ang) * radius
          });
        });
      };

      // 支柱与旧日：星穹天顶皇冠
      placeRing(tiers.pillar, -245, 92, 18, 0, 'pillar');
      // 序列0真神与古神：上赤道环
      placeRing(tiers.god, -108, 228, 24, 0.3, 'god');
      // 序列1-2天使：中层星环
      placeRing(tiers.angel, 24, 302, 28, 0.65, 'angel');

      // 凡人与半神：下层双螺旋臂（第一部 / 第二部）
      tiers.mortal1.forEach((c, i) => {
        const t = i / Math.max(1, tiers.mortal1.length - 1);
        const ang = t * Math.PI * 3.1;
        const r = 135 + t * 225;
        list.push({
          id: c.id,
          char: c,
          tier: 'mortal',
          color: app.getFactionColor ? app.getFactionColor(c.faction) : '#d4af37',
          x: Math.cos(ang) * r,
          y: 120 + t * 145,
          z: Math.sin(ang) * r
        });
      });

      tiers.mortal2.forEach((c, i) => {
        const t = i / Math.max(1, tiers.mortal2.length - 1);
        const ang = Math.PI + t * Math.PI * 2.8;
        const r = 145 + t * 215;
        list.push({
          id: c.id,
          char: c,
          tier: 'mortal',
          color: app.getFactionColor ? app.getFactionColor(c.faction) : '#e05263',
          x: Math.cos(ang) * r,
          y: 135 + t * 140,
          z: Math.sin(ang) * r
        });
      });

      starNodes = list;
      const idxMap = {};
      starNodes.forEach((s, i) => { idxMap[s.id] = i; });
      relPairs = (app.RELS || [])
        .map(r => {
          const sId = r.from || r.source;
          const tId = r.to || r.target;
          return { a: idxMap[sId], b: idxMap[tId], rel: r };
        })
        .filter(p => p.a !== undefined && p.b !== undefined);
    }

    function resizeCanvas() {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(320, Math.round(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    }

    function projectPoint(x, y, z, cx, cy, cosY, sinY, cosP, sinP) {
      const rx = x * cosY - z * sinY;
      const rz1 = x * sinY + z * cosY;
      const ry = y * cosP - rz1 * sinP;
      const rz = y * sinP + rz1 * cosP;
      const depth = camDist + rz;
      if (depth <= 60) return null;
      const scale = fov / depth;
      return { sx: cx + rx * scale, sy: cy + ry * scale, z: rz, scale };
    }

    function drawFrame() {
      if (!active) return;
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(320, Math.round(rect.height));
      if (Math.abs(canvas.clientWidth - w) > 2 || Math.abs(canvas.clientHeight - h) > 2) {
        resizeCanvas();
      }
      const cx = w / 2;
      const cy = h / 2;

      if (autoSpin && !dragging) yaw += 0.0028;

      const theme = document.documentElement.getAttribute('data-theme') || 'book1';
      const bgGrad = ctx.createRadialGradient(cx, cy * 0.85, 24, cx, cy, Math.max(w, h) * 0.72);
      if (theme === 'book2') {
        bgGrad.addColorStop(0, '#2a1219');
        bgGrad.addColorStop(0.55, '#13080c');
        bgGrad.addColorStop(1, '#090406');
      } else if (theme === 'sefirah') {
        bgGrad.addColorStop(0, '#263244');
        bgGrad.addColorStop(0.55, '#121924');
        bgGrad.addColorStop(1, '#0a0e15');
      } else if (theme === 'forsaken') {
        bgGrad.addColorStop(0, '#0f2540');
        bgGrad.addColorStop(0.55, '#071224');
        bgGrad.addColorStop(1, '#030812');
      } else {
        bgGrad.addColorStop(0, '#162033');
        bgGrad.addColorStop(0.55, '#0b1019');
        bgGrad.addColorStop(1, '#05070c');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 实时同步 2D 星图过滤与聚焦状态（第一/二部、阵营、搜索、天使及以上、1/2跳圈）
      const hiddenSet = new Set();
      const dimSet = new Set();
      if (app.nodeEls && app.nodeEls.forEach) {
        app.nodeEls.forEach((el, id) => {
          if (el.style.display === 'none') hiddenSet.add(id);
          else if (el.classList.contains('dimmed')) dimSet.add(id);
        });
      }
      const isBook2 = theme === 'book2';
      const accentEdgeCol = theme === 'book2' ? '#f38896' : (theme === 'sefirah' ? '#f8fafc' : (theme === 'forsaken' ? '#38bdf8' : '#f4c95d'));

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // 绘制天体赤道参考环
      const rings = [
        { y: -245, r: 92, alpha: 0.24, col: '#f4c95d' },
        { y: -108, r: 228, alpha: 0.16, col: '#e5c158' },
        { y: 24, r: 302, alpha: 0.12, col: '#93c5fd' }
      ];
      rings.forEach(ring => {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 64; i++) {
          const ang = (i / 64) * Math.PI * 2;
          const p = projectPoint(Math.cos(ang) * ring.r, ring.y, Math.sin(ang) * ring.r, cx, cy, cosY, sinY, cosP, sinP);
          if (!p) continue;
          if (!started) { ctx.moveTo(p.sx, p.sy); started = true; }
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = ring.col;
        ctx.globalAlpha = ring.alpha;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      });
      ctx.globalAlpha = 1;

      // 投影全部可见星辰
      const proj = starNodes.map(s => {
        if (hiddenSet.has(s.id)) return null;
        const p = projectPoint(s.x, s.y, s.z, cx, cy, cosY, sinY, cosP, sinP);
        return p ? { node: s, ...p } : null;
      });
      projectedCache = proj.filter(Boolean).sort((a, b) => a.z - b.z);

      // 检测悬停节点
      let nextHover = null;
      let bestDist = 20;
      if (!dragging && pointerX >= 0 && pointerY >= 0) {
        for (const item of projectedCache) {
          const dx = item.sx - pointerX;
          const dy = item.sy - pointerY;
          const d = Math.hypot(dx, dy);
          if (d < bestDist) {
            bestDist = d;
            nextHover = item;
          }
        }
      }
      hoveredId = nextHover ? nextHover.node.id : null;
      canvas.style.cursor = dragging ? 'grabbing' : (hoveredId ? 'pointer' : 'grab');

      const neighborSet = new Set();
      if (hoveredId) {
        neighborSet.add(hoveredId);
        relPairs.forEach(pair => {
          const na = starNodes[pair.a];
          const nb = starNodes[pair.b];
          if (hiddenSet.has(na.id) || hiddenSet.has(nb.id)) return;
          if (na.id === hoveredId) neighborSet.add(nb.id);
          if (nb.id === hoveredId) neighborSet.add(na.id);
        });
      }

      // 绘制 3D 因果连线（实时统计可见星轨数）
      let visibleEdgesCount = 0;
      relPairs.forEach(pair => {
        const pa = proj[pair.a];
        const pb = proj[pair.b];
        if (!pa || !pb) return;
        visibleEdgesCount++;
        const isHi = hoveredId && (pa.node.id === hoveredId || pb.node.id === hoveredId);
        const edgeDimmed = dimSet.has(pa.node.id) || dimSet.has(pb.node.id);
        const avgZ = (pa.z + pb.z) / 2;
        const depthAlpha = Math.max(0.08, Math.min(0.46, 0.30 - avgZ / 1300));
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        if (isHi) {
          ctx.strokeStyle = accentEdgeCol;
          ctx.globalAlpha = 0.92;
          ctx.lineWidth = 2.0;
        } else if (edgeDimmed) {
          ctx.strokeStyle = '#64748b';
          ctx.globalAlpha = 0.04;
          ctx.lineWidth = 0.6;
        } else {
          ctx.strokeStyle = isBook2 ? '#d98695' : '#94a3b8';
          ctx.globalAlpha = hoveredId ? depthAlpha * 0.2 : depthAlpha;
          ctx.lineWidth = 0.95;
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      const hudSpan = document.querySelector('#graph3dHud > span');
      if (hudSpan) {
        const nextText = `${projectedCache.length} 星辰 · ${visibleEdgesCount} 星轨 · 拖拽旋转 / 滚轮缩放`;
        if (hudSpan.textContent !== nextText) hudSpan.textContent = nextText;
      }

      // 由远及近绘制星辰节点
      const backToFront = [...projectedCache].sort((a, b) => b.z - a.z);
      backToFront.forEach(item => {
        const { node, sx, sy, scale } = item;
        const isHi = hoveredId === node.id;
        const isDim = dimSet.has(node.id) || (hoveredId && !neighborSet.has(node.id));
        const baseR = node.tier === 'pillar' ? 11.5 : (node.tier === 'god' ? 8.5 : (node.tier === 'angel' ? 6.5 : 4.5));
        const r = Math.max(2.5, baseR * scale * (isHi ? 1.38 : 1));
        const alpha = dimSet.has(node.id) ? 0.14 : (isDim ? 0.22 : Math.max(0.35, Math.min(1, 0.92 - item.z / 950)));

        ctx.save();
        ctx.globalAlpha = alpha;

        // 外发光晕
        const glowR = r * (node.tier === 'pillar' ? 3.2 : (node.tier === 'god' ? 2.6 : 2.1));
        const glow = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, glowR);
        glow.addColorStop(0, tierColor(node.tier));
        glow.addColorStop(0.4, node.color);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
        ctx.fill();

        // 星核
        ctx.fillStyle = node.tier === 'pillar' ? '#fef08a' : (node.tier === 'god' ? '#fde68a' : node.color);
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();

        if (node.tier === 'pillar' || node.tier === 'god' || isHi) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = isHi ? 1.8 : 0.9;
          ctx.stroke();
        }

        // 名称标签（天顶支柱、真神、近处天使、悬停节点）
        if (node.tier === 'pillar' || node.tier === 'god' || isHi || (node.tier === 'angel' && scale > 0.85) || (neighborSet.has(node.id) && hoveredId)) {
          ctx.font = `${isHi ? '700 ' : ''}${Math.max(10, Math.round(11.5 * scale))}px "Noto Serif SC", serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = isHi ? '#ffffff' : (node.tier === 'pillar' ? '#fde68a' : '#f1f5f9');
          ctx.shadowColor = 'rgba(0,0,0,0.9)';
          ctx.shadowBlur = 6;
          ctx.fillText(shortName(node.char), sx, sy - r - 6);
        }
        ctx.restore();
      });

      // 更新 Tooltip
      if (tooltip) {
        if (nextHover) {
          const c = nextHover.node.char;
          const ttName = tooltip.querySelector('.tt-name');
          const ttSub = tooltip.querySelector('.tt-sub');
          if (ttName) ttName.textContent = shortName(c);
          if (ttSub) ttSub.textContent = `${c.pathway || '未知途径'} · ${c.seqCurrent || ''}`;
          tooltip.style.left = `${Math.min(w - 190, Math.max(12, nextHover.sx + 14))}px`;
          tooltip.style.top = `${Math.min(h - 70, Math.max(12, nextHover.sy + 14))}px`;
          tooltip.classList.add('show');
        } else {
          tooltip.classList.remove('show');
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    function set3DMode(on) {
      active = Boolean(on);
      wrap.classList.toggle('mode-3d', active);
      toggleBtn.classList.toggle('active', active);
      toggleBtn.textContent = active ? '⌖ 返回 2D' : '✦ 3D 星穹';
      if (active) {
        buildStars();
        resizeCanvas();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(drawFrame);
      } else {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (tooltip) tooltip.classList.remove('show');
      }
    }

    toggleBtn.addEventListener('click', () => set3DMode(!active));

    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        autoSpin = !autoSpin;
        spinBtn.textContent = autoSpin ? '⏸ 暂停自转' : '▶ 恢复自转';
      });
    }

    canvas.addEventListener('pointerdown', e => {
      if (!active) return;
      dragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', e => {
      if (!active) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
        yaw += dx * 0.0075;
        pitch = Math.max(-1.15, Math.min(1.15, pitch + dy * 0.007));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });

    canvas.addEventListener('pointerup', e => {
      if (!active) return;
      dragging = false;
      if (!dragMoved && hoveredId && app.openDrawer) {
        app.openDrawer(hoveredId);
      }
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    });

    canvas.addEventListener('pointerleave', () => {
      pointerX = -999;
      pointerY = -999;
      hoveredId = null;
      if (tooltip) tooltip.classList.remove('show');
    });

    canvas.addEventListener('wheel', e => {
      if (!active) return;
      e.preventDefault();
      camDist = Math.max(480, Math.min(1500, camDist + e.deltaY * 0.7));
    }, { passive: false });

    window.addEventListener('resize', () => {
      if (active) resizeCanvas();
    });

    // 切离星图视图时暂停渲染，切回时恢复
    window.addEventListener('lotm:viewchange', e => {
      const v = e.detail && e.detail.viewName;
      if (v !== 'graph' && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (v === 'graph' && active && !rafId) {
        resizeCanvas();
        rafId = requestAnimationFrame(drawFrame);
      }
    });

    window.LOTM3D = {
      set3DMode,
      isActive: () => active,
      getStats: () => ({ nodes: starNodes.length, edges: relPairs.length })
    };
  }

  // ============================================================
  // 2. 灰雾牌局 2.0 · 立绘卡牌化 + 双刃剑封印物装备槽 + 五幕闯关塔
  // ============================================================
  function initCardBattle() {
    const app = window.LOTMApp;
    const body = document.getElementById('battleBody');
    const badge = document.getElementById('battleTurnBadge');
    if (!app || !body) return;

    function playBtl(kind) {
      if (window.GothicAudio && window.GothicAudio.playBattleSfx) {
        window.GothicAudio.playBattleSfx(kind);
      }
    }

    const TOWER_ACTS = [
      { id: 'act1', title: '第一幕 · 廷根夜雾试炼', sub: '值夜者老友的温柔考校', reward: 40, enemies: ['dunn', 'daly', 'leonard'], color: '#8ab89f' },
      { id: 'act2', title: '第二幕 · 苏尼亚海五海之王', sub: '星辰与风暴交织的海战', reward: 60, enemies: ['cattleya', 'bernadette', 'alger'], color: '#60a5fa' },
      { id: 'act3', title: '第三幕 · 第四纪四皇争霸', sub: '血皇帝与冥皇的古老威压', reward: 80, enemies: ['alista', 'solomon', 'salinger'], color: '#f59e0b' },
      { id: 'act4', title: '第四幕 · 源堡时之虫对决', sub: '小心那个扶单片眼镜的男人', reward: 100, enemies: ['amon', 'zaratul', 'adam'], color: '#c084fc' },
      { id: 'act5', title: '第五幕 · 末日星空终局防线', sub: '直面外神支柱的绝对绝望', reward: 150, enemies: ['mgod', 'coi', 'mtod'], color: '#fb7185' }
    ];

    const BATTLE_ARTIFACTS = [
      { id: 'a_008',   code: '0-08', name: '阿勒苏霍德之笔', buffDesc: '全队攻击 +22%', curseDesc: '每回合己方随机 1 人 -6 HP', color: '#f4c95d' },
      { id: 'a_001',   code: '0-01', name: '神陨之旗', buffDesc: '释放技能额外 +10 伤害', curseDesc: '每回合敌我全员 +1 灼烧风险', color: '#fb7185' },
      { id: 'a_002',   code: '0-02', name: '特伦索斯特黄铜书', buffDesc: '开战全队获 24 护盾', curseDesc: '灵性获取 -4/次', color: '#eab308' },
      { id: 'a_017',   code: '0-17', name: '隐秘之仆', buffDesc: '每回合回复最低血量队友 9 HP', curseDesc: '开战全队灵性 -10', color: '#93c5fd' },
      { id: 'a_062',   code: '0-62', name: '星之杖', buffDesc: '技能消耗 -8 灵性', curseDesc: '自身受到伤害 +10%', color: '#a5b4fc' },
      { id: 'a_163',   code: '1-63', name: '魔镜阿罗德斯', buffDesc: '开战全队灵性 +25', curseDesc: '每次攻击 20% 概率触发社死 -5 HP', color: '#67e8f9' },
      { id: 'a_hunger',code: '神奇', name: '蠕动的饥饿', buffDesc: '攻击吸血 22%', curseDesc: '出战者每回合 -5 HP', color: '#e879f9' },
      { id: 'a_bell',  code: '神奇', name: '丧钟左轮', buffDesc: '普攻 35% 暴击（1.6×）', curseDesc: '暴击时反震 -4 HP', color: '#fb923c' },
      { id: 'a_sun',   code: '3-0782', name: '变异太阳圣徽', buffDesc: '免疫敌方灼烧持续伤害', curseDesc: '攻击伤害 -6%', color: '#fde047' },
      { id: 'a_lie',   code: '神奇', name: '「谎言」项链', buffDesc: '护盾值额外 +12', curseDesc: '最大 HP -10', color: '#34d399' }
    ];

    const roster = (app.CHARS || []).filter(c => !c.isCustom);
    const towerCleared = new Set(readJson('lotm_battle_tower', []));
    function saveTower() {
      try { localStorage.setItem('lotm_battle_tower', JSON.stringify([...towerCleared])); } catch (_) {}
    }

    let mode = 'tower'; // tower | free
    let activeActId = TOWER_ACTS[0].id;
    let equippedArts = new Set(['a_hunger', 'a_bell']);
    let playerPick = ['klein', 'audrey', 'lumian'].filter(id => app.CHAR_MAP[id]);
    let enemyPick = [...TOWER_ACTS[0].enemies].filter(id => app.CHAR_MAP[id]);

    let state = {
      phase: 'setup', // setup | player | enemy | won | lost
      turn: 1,
      pTeam: [],
      eTeam: [],
      actorIdx: 0,
      targetIdx: 0,
      log: [],
      fxMap: {},
      actSnapshot: null
    };

    function getTierIcon(tier) {
      if (tier === 'pillar') return '👑';
      if (tier === 'god') return '✦';
      if (tier === 'angel') return '◈';
      return '';
    }

    function getSkillInfo(c) {
      const p = c.pathway || '';
      if (/占卜|愚者/.test(p)) {
        return { name: '纸人替身', cost: 40, kind: 'shield_counter', desc: '获得免伤纸人护盾并反击目标' };
      }
      if (/猎人|红祭司|挑衅|纵火|收割|战争/.test(p)) {
        return { name: '烈焰挑衅', cost: 40, kind: 'burn_burst', desc: '高额爆发伤害并附加 2 回合灼烧' };
      }
      if (/观众|空想|心理/.test(p)) {
        return { name: '心灵安抚', cost: 35, kind: 'heal_all', desc: '为我方全体回复生命与灵性' };
      }
      if (/偷盗|错误|寄生|骗子/.test(p)) {
        return { name: '窃取灵性', cost: 35, kind: 'steal', desc: '吸取目标灵性并转化为自身伤害与护盾' };
      }
      if (/魔女|教唆|欢愉|绝望|灾难/.test(p)) {
        return { name: '黑焰诅咒', cost: 45, kind: 'aoe_burn', desc: '点燃敌方全体并附加持续黑焰灼烧' };
      }
      if (/学徒|门|旅行/.test(p)) {
        return { name: '空间闪烁', cost: 35, kind: 'pierce_dodge', desc: '无视护盾穿透打击并获得闪避护盾' };
      }
      return { name: '灵性重击', cost: 35, kind: 'heavy', desc: '凝聚灵性发起强力一击' };
    }

    function makeUnit(charId, side, idx) {
      const c = app.CHAR_MAP[charId] || roster[0];
      const tier = app.getDivineTier ? app.getDivineTier(c) : 'mortal';
      const bonus = tier === 'pillar' ? 18 : (tier === 'god' ? 12 : (tier === 'angel' ? 6 : 0));
      let maxHp = 112 + bonus * 2;
      let atk = 20 + Math.round(bonus * 0.5);
      let sp = 40;
      let shield = 0;

      if (side === 'player') {
        if (equippedArts.has('a_008')) atk = Math.round(atk * 1.22);
        if (equippedArts.has('a_sun')) atk = Math.round(atk * 0.94);
        if (equippedArts.has('a_002')) shield += 24;
        if (equippedArts.has('a_163')) sp += 25;
        if (equippedArts.has('a_017')) sp = Math.max(0, sp - 10);
        if (equippedArts.has('a_lie')) maxHp = Math.max(70, maxHp - 10);
      }

      const sk = getSkillInfo(c);
      const skillCost = (side === 'player' && equippedArts.has('a_062')) ? Math.max(15, sk.cost - 8) : sk.cost;

      return {
        uid: `${side}_${idx}`,
        id: c.id,
        charRef: c,
        name: shortName(c),
        tier,
        pathway: (c.pathway || '未知途径').split(' / ')[0],
        color: app.getFactionColor ? app.getFactionColor(c.faction) : '#d4af37',
        side,
        hp: maxHp,
        maxHp,
        sp: Math.min(100, sp),
        maxSp: 100,
        atk,
        shield,
        burn: 0,
        skill: { ...sk, cost: skillCost }
      };
    }

    function pushFx(unit, text, cls) {
      if (!unit) return;
      state.fxMap[unit.uid] = { text, cls, seq: Date.now() + Math.random() };
    }

    function addLog(text, tone = '') {
      state.log.unshift({ text, tone });
      if (state.log.length > 20) state.log.pop();
    }

    function firstAlive(team) {
      return team.findIndex(u => u.hp > 0);
    }

    function applyDamage(target, amount, ignoreShield = false) {
      let dmg = Math.max(1, Math.round(amount));
      if (target.side === 'player' && equippedArts.has('a_062')) {
        dmg = Math.round(dmg * 1.1);
      }
      if (!ignoreShield && target.shield > 0) {
        const absorbed = Math.min(target.shield, dmg);
        target.shield -= absorbed;
        dmg -= absorbed;
      }
      target.hp = Math.max(0, target.hp - dmg);
      return dmg;
    }

    function grantShield(unit, amt) {
      const bonus = (unit.side === 'player' && equippedArts.has('a_lie')) ? 12 : 0;
      const total = amt + bonus;
      unit.shield += total;
      pushFx(unit, `🛡+${total}`, 'fx-shield');
      return total;
    }

    function tickBurn(unit) {
      if (unit.hp > 0 && unit.burn > 0) {
        if (unit.side === 'player' && equippedArts.has('a_sun')) {
          unit.burn = 0;
          addLog(`☀ 变异太阳圣徽净化了 ${unit.name} 身上的黑焰灼烧！`, 'heal');
          return;
        }
        const dealt = applyDamage(unit, 10);
        unit.burn -= 1;
        pushFx(unit, `🔥-${dealt}`, 'fx-burn');
        addLog(`🔥 ${unit.name} 受到黑焰/烈焰灼烧 -${dealt} HP（剩余 ${unit.burn} 回合）`, 'burn');
      }
    }

    function applyArtifactTurnEffects(side) {
      if (side !== 'player') return;
      const aliveP = state.pTeam.filter(u => u.hp > 0);
      if (!aliveP.length) return;
      if (equippedArts.has('a_008')) {
        const victim = aliveP[Math.floor(Math.random() * aliveP.length)];
        const d = applyDamage(victim, 6, true);
        pushFx(victim, `✒-${d}`, 'fx-hit');
        addLog(`✒ 0-08 代价：${victim.name} 被书写出意外 -${d} HP`, 'burn');
      }
      if (equippedArts.has('a_017')) {
        const lowest = [...aliveP].sort((a, b) => a.hp - b.hp)[0];
        if (lowest) {
          lowest.hp = Math.min(lowest.maxHp, lowest.hp + 9);
          pushFx(lowest, '💚+9', 'fx-heal');
          addLog(`◈ 0-17 隐秘之仆：为 ${lowest.name} 回复 9 HP`, 'heal');
        }
      }
      if (equippedArts.has('a_hunger')) {
        const actor = state.pTeam[state.actorIdx];
        if (actor && actor.hp > 0) {
          const d = applyDamage(actor, 5, true);
          pushFx(actor, `-${d}`, 'fx-hit');
          addLog(`🍖 蠕动的饥饿代价：${actor.name} 承受反噬 -${d} HP`, 'burn');
        }
      }
    }

    function checkOutcome() {
      const pAlive = state.pTeam.some(u => u.hp > 0);
      const eAlive = state.eTeam.some(u => u.hp > 0);
      if (!eAlive) {
        state.phase = 'won';
        playBtl('win');
        let bonusPts = 40;
        if (state.actSnapshot) {
          bonusPts = state.actSnapshot.reward;
          const isFirst = !towerCleared.has(state.actSnapshot.id);
          towerCleared.add(state.actSnapshot.id);
          saveTower();
          addLog(`🏆 通关【${state.actSnapshot.title}】！（因果积分 +${bonusPts}${isFirst ? ' · 首通勋章已铭刻！' : ''}）`, 'win');
          window.dispatchEvent(new CustomEvent('lotm:action', {
            detail: { type: 'battle_tower_clear', actId: state.actSnapshot.id, xp: isFirst ? 28 : 16 }
          }));
        } else {
          addLog('🏆 胜利！你赢得了本场「灰雾 3v3 牌局」（因果积分 +40，魔药消化度 +20%）。', 'win');
          window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'battle_win', xp: 20 } }));
        }
        if (app.addScore) app.addScore(bonusPts);
        if (window.LOTMImmersion && window.LOTMImmersion.grantXP) {
          window.LOTMImmersion.grantXP(20, '赢得灰雾 3v3 牌局');
        }
        return true;
      }
      if (!pAlive) {
        state.phase = 'lost';
        playBtl('lose');
        addLog('☽ 惜败！灰雾消散，调整封印物或阵容再战吧。', 'lose');
        return true;
      }
      return false;
    }

    function runSkill(actor, allies, enemies, targetIdx) {
      const sk = actor.skill;
      const target = enemies[targetIdx] && enemies[targetIdx].hp > 0
        ? enemies[targetIdx]
        : enemies[firstAlive(enemies)];
      if (!target) return;
      actor.sp = Math.max(0, actor.sp - sk.cost);
      const artBonus = (actor.side === 'player' && equippedArts.has('a_001')) ? 10 : 0;

      if (sk.kind === 'shield_counter') {
        playBtl('shield');
        const sh = grantShield(actor, 28);
        const dealt = applyDamage(target, actor.atk * 1.15 + artBonus);
        pushFx(target, `-${dealt}`, 'fx-hit');
        addLog(`✦ ${actor.name} 施展【${sk.name}】：获 ${sh} 护盾，并反击 ${target.name} 造成 ${dealt} 伤害`, 'skill');
      } else if (sk.kind === 'burn_burst') {
        playBtl('fire');
        const dealt = applyDamage(target, actor.atk * 1.5 + artBonus);
        target.burn = Math.max(target.burn, 2);
        pushFx(target, `🔥-${dealt}`, 'fx-burn');
        addLog(`🔥 ${actor.name} 施展【${sk.name}】：对 ${target.name} 造成 ${dealt} 伤害并附加灼烧`, 'skill');
      } else if (sk.kind === 'heal_all') {
        playBtl('heal');
        allies.forEach(a => {
          if (a.hp > 0) {
            a.hp = Math.min(a.maxHp, a.hp + 26);
            a.sp = Math.min(a.maxSp, a.sp + 15);
            pushFx(a, '💚+26', 'fx-heal');
          }
        });
        addLog(`💚 ${actor.name} 施展【${sk.name}】：我方全体回复 26 HP 与 15 灵性`, 'heal');
      } else if (sk.kind === 'steal') {
        playBtl('steal');
        const stolen = Math.min(target.sp, 28);
        target.sp = Math.max(0, target.sp - stolen);
        actor.sp = Math.min(actor.maxSp, actor.sp + Math.round(stolen * 0.6));
        grantShield(actor, 16);
        const dealt = applyDamage(target, actor.atk * 1.1 + stolen * 0.4 + artBonus);
        pushFx(target, `-${dealt}`, 'fx-hit');
        addLog(`🧐 ${actor.name} 施展【${sk.name}】：窃取 ${target.name} ${stolen} 灵性并造成 ${dealt} 伤害`, 'skill');
      } else if (sk.kind === 'aoe_burn') {
        playBtl('fire');
        let total = 0;
        enemies.forEach(e => {
          if (e.hp > 0) {
            const d = applyDamage(e, actor.atk * 0.9 + artBonus);
            e.burn = Math.max(e.burn, 2);
            pushFx(e, `🔥-${d}`, 'fx-burn');
            total += d;
          }
        });
        addLog(`🖤 ${actor.name} 施展【${sk.name}】：席卷敌方全体共造成 ${total} 伤害并灼烧`, 'skill');
      } else if (sk.kind === 'pierce_dodge') {
        playBtl('steal');
        grantShield(actor, 22);
        const dealt = applyDamage(target, actor.atk * 1.25 + artBonus, true);
        pushFx(target, `穿-${dealt}`, 'fx-hit');
        addLog(`✧ ${actor.name} 施展【${sk.name}】：无视护盾穿透 ${target.name} 造成 ${dealt} 伤害`, 'skill');
      } else {
        playBtl('hit');
        const dealt = applyDamage(target, actor.atk * 1.45 + artBonus);
        pushFx(target, `-${dealt}`, 'fx-hit');
        addLog(`⚡ ${actor.name} 施展【${sk.name}】：重击 ${target.name} 造成 ${dealt} 伤害`, 'skill');
      }
      if (actor.side === 'player' && equippedArts.has('a_001') && Math.random() < 0.3) {
        actor.burn = Math.max(actor.burn, 1);
        addLog(`🚩 神陨之旗反噬：${actor.name} 被战火灼烧！`, 'burn');
      }
    }

    function runNormalAttack(actor, target) {
      let mult = 1.0;
      let isCrit = false;
      if (actor.side === 'player' && equippedArts.has('a_bell') && Math.random() < 0.35) {
        mult = 1.6;
        isCrit = true;
      }
      playBtl('atk');
      const dealt = applyDamage(target, (actor.atk + Math.floor(Math.random() * 6)) * mult);
      const spGain = (actor.side === 'player' && equippedArts.has('a_002')) ? 16 : 20;
      actor.sp = Math.min(actor.maxSp, actor.sp + spGain);
      pushFx(target, isCrit ? `暴击-${dealt}` : `-${dealt}`, isCrit ? 'fx-burn' : 'fx-hit');
      addLog(`⚔ ${actor.name} ${isCrit ? '【丧钟暴击】' : '攻击'} ${target.name} 造成 ${dealt} 伤害（灵性 +${spGain}）`, isCrit ? 'skill' : '');

      if (actor.side === 'player') {
        if (equippedArts.has('a_hunger') && dealt > 0) {
          const heal = Math.max(2, Math.round(dealt * 0.22));
          actor.hp = Math.min(actor.maxHp, actor.hp + heal);
          pushFx(actor, `+${heal}`, 'fx-heal');
        }
        if (isCrit && equippedArts.has('a_bell')) {
          applyDamage(actor, 4, true);
        }
        if (equippedArts.has('a_163') && Math.random() < 0.2) {
          applyDamage(actor, 5, true);
          addLog(`🪞 阿罗德斯社死拷问：${actor.name} 羞愤 -5 HP！`, 'burn');
        }
      }
    }

    function startBattle(actObj = null) {
      state.fxMap = {};
      state.actSnapshot = actObj || (mode === 'tower' ? (TOWER_ACTS.find(a => a.id === activeActId) || TOWER_ACTS[0]) : null);
      const eIds = state.actSnapshot ? state.actSnapshot.enemies : enemyPick;
      state.phase = 'player';
      state.turn = 1;
      state.pTeam = playerPick.map((id, i) => makeUnit(id, 'player', i));
      state.eTeam = eIds.filter(id => app.CHAR_MAP[id]).map((id, i) => makeUnit(id, 'enemy', i));
      state.actorIdx = 0;
      state.targetIdx = 0;
      state.log = [];
      addLog(state.actSnapshot ? `进入【${state.actSnapshot.title}】！请锁定目标开始交锋。` : '自由牌局开始！请先选择我方出战角色与敌方目标。', 'info');
      playBtl('shield');
      renderBattle();
    }

    function randomizeTeams() {
      const shuffled = [...roster].sort(() => Math.random() - 0.5);
      playerPick = shuffled.slice(0, 3).map(c => c.id);
      if (mode === 'free') enemyPick = shuffled.slice(3, 6).map(c => c.id);
      state.phase = 'setup';
      renderBattle();
    }

    function enemyTurn() {
      if (state.phase !== 'enemy') return;
      state.fxMap = {};
      state.eTeam.forEach(tickBurn);
      if (checkOutcome()) { renderBattle(); return; }

      const aliveEnemies = state.eTeam.filter(u => u.hp > 0);
      const actor = aliveEnemies[state.turn % aliveEnemies.length];
      const alivePlayers = state.pTeam.map((u, i) => ({ u, i })).filter(x => x.u.hp > 0);
      if (actor && alivePlayers.length) {
        const pick = alivePlayers[Math.floor(Math.random() * alivePlayers.length)];
        if (actor.sp >= actor.skill.cost && Math.random() < 0.65) {
          runSkill(actor, state.eTeam, state.pTeam, pick.i);
        } else {
          runNormalAttack(actor, pick.u);
        }
      }
      if (checkOutcome()) { renderBattle(); return; }

      state.turn += 1;
      state.phase = 'player';
      state.pTeam.forEach(tickBurn);
      applyArtifactTurnEffects('player');
      if (checkOutcome()) { renderBattle(); return; }
      if (!state.pTeam[state.actorIdx] || state.pTeam[state.actorIdx].hp <= 0) {
        state.actorIdx = firstAlive(state.pTeam);
      }
      if (!state.eTeam[state.targetIdx] || state.eTeam[state.targetIdx].hp <= 0) {
        state.targetIdx = firstAlive(state.eTeam);
      }
      renderBattle();
    }

    function performPlayerAction(kind) {
      if (state.phase !== 'player') return;
      const actor = state.pTeam[state.actorIdx];
      const target = state.eTeam[state.targetIdx];
      if (!actor || actor.hp <= 0 || !target || target.hp <= 0) return;

      state.fxMap = {};
      if (kind === 'skill') {
        if (actor.sp < actor.skill.cost) return;
        runSkill(actor, state.pTeam, state.eTeam, state.targetIdx);
      } else {
        runNormalAttack(actor, target);
      }

      if (checkOutcome()) { renderBattle(); return; }
      state.phase = 'enemy';
      renderBattle();
      setTimeout(enemyTurn, 420);
    }

    function unitCardHtml(u, idx, side) {
      const dead = u.hp <= 0;
      const isSelected = side === 'player'
        ? (state.phase === 'player' && state.actorIdx === idx)
        : (state.phase === 'player' && state.targetIdx === idx);
      const hpPct = Math.round((u.hp / u.maxHp) * 100);
      const spPct = Math.round((u.sp / u.maxSp) * 100);
      const fx = state.fxMap[u.uid];
      const fxCls = fx ? fx.cls : '';
      const tierIcon = getTierIcon(u.tier);
      return `<button type="button" data-sfx-custom="1" class="battle-unit battle-unit-2 ${side} ${dead ? 'dead' : ''} ${isSelected ? 'selected' : ''} ${fxCls}" data-bside="${side}" data-bidx="${idx}" ${dead ? 'disabled' : ''}>
        ${fx ? `<span class="battle-float-num ${fx.cls}">${escHtml(fx.text)}</span>` : ''}
        <div class="battle-unit-top">
          <div class="battle-portrait-mini" style="border-color:${u.color}">${app.renderPortraitHTML ? app.renderPortraitHTML(u.charRef) : ''}</div>
          <div class="battle-unit-meta">
            <strong style="color:${u.color}">${tierIcon ? `${tierIcon} ` : ''}${escHtml(u.name)}</strong>
            <span>${escHtml(u.pathway)}</span>
          </div>
        </div>
        <div class="battle-bar hp"><i style="width:${hpPct}%"></i><span>HP ${u.hp}/${u.maxHp}</span></div>
        <div class="battle-bar sp"><i style="width:${spPct}%"></i><span>灵性 ${u.sp}/${u.maxSp}</span></div>
        <div class="battle-tags">
          <span class="battle-tag">${escHtml(u.skill.name)} (${u.skill.cost})</span>
          ${u.shield > 0 ? `<span class="battle-tag shield">🛡 ${u.shield}</span>` : ''}
          ${u.burn > 0 ? `<span class="battle-tag burn">🔥 ${u.burn}</span>` : ''}
        </div>
      </button>`;
    }

    function renderBattle() {
      if (badge) {
        const labelMap = {
          setup: `闯关进度 ${towerCleared.size}/${TOWER_ACTS.length}`,
          player: `第 ${state.turn} 回合 · 我方行动`,
          enemy: `第 ${state.turn} 回合 · 敌方反击中…`,
          won: '胜利 🎉',
          lost: '惜败'
        };
        badge.textContent = labelMap[state.phase] || '准备就绪';
      }

      if (state.phase === 'setup') {
        const opts = (selectedId) => roster.map(c =>
          `<option value="${escHtml(c.id)}" ${c.id === selectedId ? 'selected' : ''}>${escHtml(shortName(c))}</option>`
        ).join('');
        const eqList = BATTLE_ARTIFACTS.filter(a => equippedArts.has(a.id));

        body.innerHTML = `
          <div class="battle-setup">
            <div class="battle-mode-bar">
              <button class="era-btn ${mode === 'tower' ? 'active' : ''}" data-bmode="tower" data-sfx-custom="1">🏛 五幕史诗闯关塔 (${towerCleared.size}/5)</button>
              <button class="era-btn ${mode === 'free' ? 'active' : ''}" data-bmode="free" data-sfx-custom="1">⚔ 自由自定义 3v3</button>
            </div>

            ${mode === 'tower' ? `
              <div class="battle-tower-grid">
                ${TOWER_ACTS.map(act => {
                  const done = towerCleared.has(act.id);
                  const active = act.id === activeActId;
                  return `<button type="button" class="battle-act-card ${active ? 'active' : ''} ${done ? 'cleared' : ''}" style="border-left-color:${act.color}" data-act-id="${act.id}" data-sfx-custom="1">
                    <div class="battle-act-title">${done ? '✓ ' : ''}${escHtml(act.title)}</div>
                    <div class="battle-act-sub">${escHtml(act.sub)}</div>
                    <div class="battle-act-meta">赏金 +${act.reward} 积分 · ${act.enemies.map(id => app.CHAR_MAP[id] ? shortName(app.CHAR_MAP[id]) : id).join(' / ')}</div>
                  </button>`;
                }).join('')}
              </div>` : ''}

            <div class="battle-pick-col">
              <div class="battle-col-label">我方三人小队</div>
              <div class="battle-select-row">
                ${playerPick.map((id, i) => `<select class="select-input" data-pslot="${i}">${opts(id)}</select>`).join('')}
              </div>
            </div>

            ${mode === 'free' ? `
              <div class="battle-pick-col">
                <div class="battle-col-label enemy">敌方挑战阵容</div>
                <div class="battle-select-row">
                  ${enemyPick.map((id, i) => `<select class="select-input" data-eslot="${i}">${opts(id)}</select>`).join('')}
                </div>
              </div>` : ''}

            <div class="battle-pick-col">
              <div class="battle-col-label">双刃剑封印物装备槽（已选 ${eqList.length} / 2）</div>
              <div class="battle-art-grid">
                ${BATTLE_ARTIFACTS.map(art => {
                  const on = equippedArts.has(art.id);
                  return `<button type="button" class="battle-art-chip ${on ? 'active' : ''}" style="--art-c:${art.color}" data-bart="${art.id}" data-sfx-custom="1">
                    <strong>${escHtml(art.code)} · ${escHtml(art.name)}</strong>
                    <span class="art-buff">✦ ${escHtml(art.buffDesc)}</span>
                    <span class="art-curse">⚠ ${escHtml(art.curseDesc)}</span>
                  </button>`;
                }).join('')}
              </div>
            </div>

            <div class="battle-setup-actions">
              <button class="btn-primary" id="battleStartBtn" data-sfx-custom="1">⚔ ${mode === 'tower' ? '挑战本幕关卡' : '开始自由对局'}</button>
              <button class="btn-ghost" id="battleRandBtn" data-sfx-custom="1">🎲 随机我方阵容</button>
              <button class="btn-ghost" id="battleExportDuelBtn" data-sfx-custom="1">🔑 复制我方阵容挑战码</button>
            </div>
            <div class="battle-duel-bar">
              <input id="battleDuelCodeInput" class="search-input" type="text" placeholder="粘贴书友的 LOTM-DUEL-... 挑战码直接切磋" />
              <button type="button" class="btn-ghost" id="battleImportDuelBtn" data-sfx-custom="1">📥 挑战书友阵容</button>
            </div>
            <div id="battleDuelMsg" class="battle-duel-msg"></div>
          </div>`;

        body.querySelectorAll('[data-bmode]').forEach(btn => {
          btn.addEventListener('click', () => {
            mode = btn.dataset.bmode;
            if (window.GothicAudio?.playUiClick) window.GothicAudio.playUiClick();
            renderBattle();
          });
        });
        body.querySelectorAll('[data-act-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeActId = btn.dataset.actId;
            if (window.GothicAudio?.playCardFlip) window.GothicAudio.playCardFlip();
            renderBattle();
          });
        });
        body.querySelectorAll('[data-bart]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.bart;
            if (equippedArts.has(id)) equippedArts.delete(id);
            else if (equippedArts.size < 2) equippedArts.add(id);
            else {
              const first = [...equippedArts][0];
              equippedArts.delete(first);
              equippedArts.add(id);
            }
            if (window.GothicAudio?.playUiClick) window.GothicAudio.playUiClick();
            renderBattle();
          });
        });
        body.querySelectorAll('[data-pslot]').forEach(sel => {
          sel.addEventListener('change', () => { playerPick[Number(sel.dataset.pslot)] = sel.value; });
        });
        body.querySelectorAll('[data-eslot]').forEach(sel => {
          sel.addEventListener('change', () => { enemyPick[Number(sel.dataset.eslot)] = sel.value; });
        });
        document.getElementById('battleStartBtn')?.addEventListener('click', () => startBattle());
        document.getElementById('battleRandBtn')?.addEventListener('click', randomizeTeams);
        document.getElementById('battleExportDuelBtn')?.addEventListener('click', () => {
          const msgEl = document.getElementById('battleDuelMsg');
          const inpEl = document.getElementById('battleDuelCodeInput');
          try {
            const payload = btoa(JSON.stringify({ t: playerPick, a: [...equippedArts] }));
            const code = `LOTM-DUEL-${payload}`;
            if (inpEl) { inpEl.value = code; inpEl.select(); }
            navigator.clipboard?.writeText(code).catch(() => {});
            if (msgEl) msgEl.textContent = `✓ 已生成阵容挑战码：${code.slice(0, 34)}…（已填入上方输入框并尝试复制）`;
            if (window.GothicAudio?.playWaxSeal) window.GothicAudio.playWaxSeal();
          } catch (_) {
            if (msgEl) msgEl.textContent = '⚠ 挑战码生成失败，请重试。';
          }
        });
        document.getElementById('battleImportDuelBtn')?.addEventListener('click', () => {
          const msgEl = document.getElementById('battleDuelMsg');
          const raw = (document.getElementById('battleDuelCodeInput')?.value || '').trim();
          if (!raw.startsWith('LOTM-DUEL-')) {
            if (msgEl) msgEl.textContent = '⚠ 挑战码须以 LOTM-DUEL- 开头。';
            return;
          }
          try {
            const parsed = JSON.parse(atob(raw.slice('LOTM-DUEL-'.length)));
            const team = (parsed.t || []).filter(id => app.CHAR_MAP[id]).slice(0, 3);
            if (!team.length) throw new Error('bad');
            enemyPick = team;
            mode = 'free';
            const artNames = (parsed.a || []).map(aid => (BATTLE_ARTIFACTS.find(x => x.id === aid) || {}).name).filter(Boolean);
            startBattle({
              id: 'duel_friend',
              title: `书友冠军挑战赛${artNames.length ? `（对手携带：${artNames.join(' / ')}）` : ''}`,
              reward: 65,
              enemies: team
            });
          } catch (_) {
            if (msgEl) msgEl.textContent = '⚠ 挑战码解码失败，请检查是否粘贴完整。';
          }
        });
        return;
      }

      const actor = state.pTeam[state.actorIdx];
      const canSkill = state.phase === 'player' && actor && actor.hp > 0 && actor.sp >= actor.skill.cost;
      const eqChips = BATTLE_ARTIFACTS.filter(a => equippedArts.has(a.id)).map(a =>
        `<span class="mini-tag" style="border-color:${a.color};color:${a.color}">${escHtml(a.code)} ${escHtml(a.name)}</span>`
      ).join('');

      body.innerHTML = `
        <div class="battle-arena">
          ${state.actSnapshot || eqChips ? `<div class="battle-arena-banner">
            <strong>${state.actSnapshot ? escHtml(state.actSnapshot.title) : '自由对局'}</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">${eqChips}</div>
          </div>` : ''}
          <div class="battle-col-label enemy">敌方阵容（点击立绘卡锁定目标）</div>
          <div class="battle-team-row">${state.eTeam.map((u, i) => unitCardHtml(u, i, 'enemy')).join('')}</div>

          <div class="battle-action-bar">
            <button class="btn-primary" id="battleAtkBtn" data-sfx-custom="1" ${state.phase !== 'player' ? 'disabled' : ''}>⚔ 普通攻击</button>
            <button class="btn-primary battle-skill-btn" id="battleSkillBtn" data-sfx-custom="1" ${!canSkill ? 'disabled' : ''}>
              ✦ 【${actor ? escHtml(actor.skill.name) : '技能'}】（耗 ${actor ? actor.skill.cost : 0}）
            </button>
            <button class="btn-ghost" id="battleResetBtn" data-sfx-custom="1">↻ 返回布阵</button>
            <button class="btn-ghost" id="battleRandLiveBtn" data-sfx-custom="1">🎲 再开一局</button>
          </div>
          ${actor ? `<div class="battle-skill-hint">当前出战：<strong>${escHtml(actor.name)}</strong> · ${escHtml(actor.skill.desc)}</div>` : ''}

          <div class="battle-col-label">我方小队（点击立绘卡切换出战者）</div>
          <div class="battle-team-row">${state.pTeam.map((u, i) => unitCardHtml(u, i, 'player')).join('')}</div>

          <div class="battle-log">
            ${state.log.map(item => `<div class="battle-log-item ${item.tone}">${escHtml(item.text)}</div>`).join('')}
          </div>
        </div>`;

      body.querySelectorAll('.battle-unit').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.bidx);
          if (btn.dataset.bside === 'player') state.actorIdx = idx;
          else state.targetIdx = idx;
          if (window.GothicAudio?.playUiClick) window.GothicAudio.playUiClick();
          renderBattle();
        });
      });
      document.getElementById('battleAtkBtn')?.addEventListener('click', () => performPlayerAction('atk'));
      document.getElementById('battleSkillBtn')?.addEventListener('click', () => performPlayerAction('skill'));
      document.getElementById('battleResetBtn')?.addEventListener('click', () => { state.phase = 'setup'; renderBattle(); });
      document.getElementById('battleRandLiveBtn')?.addEventListener('click', () => { startBattle(state.actSnapshot); });
    }

    renderBattle();
  }

  // ============================================================
  // 3. 灰雾神殿 · 电影级首页总览门户
  // ============================================================
  function initHomePortal() {
    const app = window.LOTMApp;
    const root = document.getElementById('homePortalRoot');
    if (!app || !root) return;

    let seedOffset = 0;

    function getDaySeed() {
      const d = new Date();
      return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() + seedOffset;
    }

    function renderPortal() {
      const chars = app.CHARS || [];
      const rels = app.RELS || [];
      const artifacts = window.SEALED_ARTIFACTS_ARCHIVE || [];
      const scenes = window.HISTORICAL_SCENES || [];
      const diaries = window.ROSELLE_DIARIES || [];
      const diariesArchive = window.ROSELLE_DIARY_ARCHIVE || [];
      const messengers = window.SPIRIT_MESSENGERS || [];
      const albums = window.MUSIC_ALBUMS || [];
      const trackCount = albums.reduce((sum, a) => sum + ((a.tracks || []).length), 0) || 36;

      const unlocked = readJson('lotm_unlocked', []);
      const foundDiaries = readJson('lotm_diaries', []);
      const achs = readJson('lotm_achievements', []);
      const career = readJson('lotm_career', { pathway: 'fool', seq: 9, xp: 0 });
      const seqPct = Math.max(0, Math.min(100, Math.round(((9 - Number(career.seq ?? 9)) / 9) * 100)));
      const totalPct = Math.round(
        (Math.min(1, unlocked.length / Math.max(1, chars.length)) * 0.35 +
          Math.min(1, foundDiaries.length / 6) * 0.25 +
          Math.min(1, achs.length / 12) * 0.25 +
          (seqPct / 100) * 0.15) * 100
      );

      const radius = 56;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference * (1 - totalPct / 100);

      const seed = getDaySeed();
      const scenePick = scenes[seed % Math.max(1, scenes.length)];
      const diaryPick = diaries[seed % Math.max(1, diaries.length)];
      const highTierChars = chars.filter(c => {
        const t = app.getDivineTier ? app.getDivineTier(c) : 'mortal';
        return t === 'pillar' || t === 'god';
      });
      const godPick = highTierChars[seed % Math.max(1, highTierChars.length)] || chars[0];

      root.innerHTML = `
        <div class="home-hero">
          <div class="home-hero-text">
            <span class="mini-tag">✦ 灰雾神殿 · 双部设定总览门户</span>
            <h1>诡秘之主 × 宿命之环</h1>
            <p>
              跨越维多利亚雾都与特里尔绯红长夜的全景档案库——汇聚
              <strong>${chars.length} 位人物</strong>、<strong>${rels.length} 条因果</strong>、
              <strong>${artifacts.length} 件封印物</strong>、<strong>${trackCount} 首原创配乐</strong>、
              <strong>${diaries.length + diariesArchive.length} 篇罗塞尔日记</strong> 与 <strong>${messengers.length} 位灵界信使</strong>。
            </p>
            <div class="home-hero-btns">
              <button class="btn-primary" id="homeOpen3DBtn">✦ 开启 3D 灵界星穹</button>
              <button class="btn-ghost" id="homeOpenBattleBtn">⚔ 进入灰雾 3v3 牌局</button>
              <button class="btn-ghost" id="homeShuffleDailyBtn">↻ 换一组灵感</button>
            </div>
          </div>

          <div class="home-ring-card">
            <svg viewBox="0 0 140 140" class="home-ring-svg" aria-label="探索总进度">
              <circle cx="70" cy="70" r="${radius}" class="ring-track"></circle>
              <circle cx="70" cy="70" r="${radius}" class="ring-fill"
                stroke-dasharray="${circumference.toFixed(1)}"
                stroke-dashoffset="${offset.toFixed(1)}"></circle>
              <text x="70" y="68" text-anchor="middle" class="ring-pct">${totalPct}%</text>
              <text x="70" y="88" text-anchor="middle" class="ring-sub">探索完成度</text>
            </svg>
            <div class="home-ring-stats">
              <div><strong>${unlocked.length} / ${chars.length}</strong><span>图鉴金印</span></div>
              <div><strong>${foundDiaries.length} / 6</strong><span>日记残页</span></div>
              <div><strong>${achs.length} / 12</strong><span>成就勋章</span></div>
              <div><strong>序列${career.seq ?? 9}</strong><span>当前位阶</span></div>
            </div>
          </div>
        </div>

        <div class="home-section-label">今日灰雾灵感</div>
        <div class="home-daily-grid">
          <article class="home-daily-card">
            <span class="mini-tag">🎬 今日封神名场面</span>
            <h3>${scenePick ? escHtml(scenePick.title) : '廷根夜雾'}</h3>
            <p>${scenePick ? escHtml(scenePick.era || '经典时刻') : '重温原著最催泪的瞬间。'}</p>
            <button class="btn-primary" id="homeJumpTheaterBtn" style="padding:6px 12px;font-size:0.78rem;">前往剧场放映 →</button>
          </article>

          <article class="home-daily-card">
            <span class="mini-tag">📜 今日罗塞尔金句</span>
            <h3>${diaryPick ? escHtml(diaryPick.title) : '中文日记残页'}</h3>
            <p>${diaryPick ? escHtml((diaryPick.text || '').slice(0, 62)) + '…' : '翻开泛黄羊皮纸。'}</p>
            <button class="btn-primary" id="homeJumpDiaryBtn" style="padding:6px 12px;font-size:0.78rem;">翻阅残页 →</button>
          </article>

          <article class="home-daily-card">
            <span class="mini-tag">👑 今日高危神明直视</span>
            <h3>${godPick ? escHtml(shortName(godPick)) : '愚者'}</h3>
            <p>${godPick ? escHtml(`${godPick.pathway || ''} · ${godPick.seqCurrent || ''}`) : '直视神明需守住人性锚点。'}</p>
            <button class="btn-primary" id="homeJumpGodBtn" style="padding:6px 12px;font-size:0.78rem;">展开神明档案 →</button>
          </article>
        </div>

        <div class="home-section-label" style="margin-top:24px;">旗舰功能直达</div>
        <div class="home-launch-grid">
          <button class="home-launch-tile" id="launch3DTile">
            <span>✦</span>
            <div><strong>3D 灵界星穹</strong><small>360° 旋转俯瞰双部 80 星辰与 185 条因果</small></div>
          </button>
          <button class="home-launch-tile" id="launchBattleTile">
            <span>⚔</span>
            <div><strong>灰雾 3v3 牌局</strong><small>自选非凡者小队体验途径招牌技能博弈</small></div>
          </button>
          <button class="home-launch-tile" id="launchMeetingTile">
            <span>◎</span>
            <div><strong>周一塔罗例会</strong><small>沉浸式四幕体验灰雾之上的秘密聚会</small></div>
          </button>
          <button class="home-launch-tile" id="launchJournalTile">
            <span>📔</span>
            <div><strong>我的灵界手账</strong><small>汇总收藏、笔记、成就并一键导出 Markdown / PDF</small></div>
          </button>
        </div>`;

      const open3D = () => {
        app.switchView('graph');
        setTimeout(() => {
          if (window.LOTM3D && !window.LOTM3D.isActive()) window.LOTM3D.set3DMode(true);
        }, 80);
      };
      const openBattle = () => {
        app.switchView('games');
        setTimeout(() => document.getElementById('battleCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      };

      document.getElementById('homeOpen3DBtn')?.addEventListener('click', open3D);
      document.getElementById('launch3DTile')?.addEventListener('click', open3D);
      document.getElementById('homeOpenBattleBtn')?.addEventListener('click', openBattle);
      document.getElementById('launchBattleTile')?.addEventListener('click', openBattle);
      document.getElementById('homeShuffleDailyBtn')?.addEventListener('click', () => {
        seedOffset += 1;
        renderPortal();
      });
      document.getElementById('homeJumpTheaterBtn')?.addEventListener('click', () => app.switchView('theater'));
      document.getElementById('homeJumpDiaryBtn')?.addEventListener('click', () => {
        if (diaryPick && window.LOTMImmersion && window.LOTMImmersion.openDiaryModal) {
          window.LOTMImmersion.openDiaryModal(diaryPick.id);
        } else {
          app.switchView('career');
        }
      });
      document.getElementById('homeJumpGodBtn')?.addEventListener('click', () => {
        if (godPick && app.openDrawer) app.openDrawer(godPick.id);
      });
      document.getElementById('launchMeetingTile')?.addEventListener('click', () => {
        document.getElementById('openTarotMeetingBtn')?.click();
      });
      document.getElementById('launchJournalTile')?.addEventListener('click', () => {
        document.getElementById('journalOpenBtn')?.click();
      });
    }

    renderPortal();
    window.addEventListener('lotm:viewchange', e => {
      if (e.detail && e.detail.viewName === 'home') renderPortal();
    });
    const sigil = document.getElementById('brandSigil');
    if (sigil) sigil.addEventListener('click', () => app.switchView('home'));
  }

  // ============================================================
  // 4. 我的灵界手账 · 导出 Markdown / 可打印 PDF 书册
  // ============================================================
  function initSpiritJournal() {
    const app = window.LOTMApp;
    const openBtn = document.getElementById('journalOpenBtn');
    const modal = document.getElementById('journalModal');
    const closeBtn = document.getElementById('journalClose');
    const body = document.getElementById('journalBody');
    if (!app || !modal || !body) return;

    function buildSnapshot() {
      const career = readJson('lotm_career', { pathway: 'fool', seq: 9, xp: 0 });
      const favIds = readJson('lotm_favorites', []);
      const notes = readJson('lotm_notes', {});
      const customChars = readJson('lotm_custom_chars', []);
      const achIds = readJson('lotm_achievements', []);
      const diaries = readJson('lotm_diaries', []);
      const unlocked = readJson('lotm_unlocked', []);
      const examBest = localStorage.getItem('lotm_exam_best') || '';

      const achList = (window.ACHIEVEMENTS || []).filter(a => achIds.includes(a.id));
      const favChars = favIds.map(id => app.CHAR_MAP[id]).filter(Boolean);
      const noteEntries = Object.entries(notes)
        .filter(([, text]) => text && String(text).trim())
        .map(([id, text]) => ({ char: app.CHAR_MAP[id], id, text: String(text).trim() }));

      return { career, favChars, noteEntries, customChars, achList, diaries, unlocked, examBest };
    }

    function toMarkdown(snap) {
      const dateStr = new Date().toLocaleDateString('zh-CN');
      const lines = [
        `# 我的灵界手账 · 诡秘之主 × 宿命之环`,
        `> 生成日期：${dateStr}`,
        ``,
        `## 个人位阶与探索概况`,
        `- 当前序列：序列 ${snap.career.seq ?? 9}（消化度 ${snap.career.xp ?? 0}%）`,
        `- 图鉴金印：${snap.unlocked.length} / ${app.CHARS.length}`,
        `- 罗塞尔日记残页：${snap.diaries.length} / 6`,
        `- 成就勋章：${snap.achList.length} / 12`,
        `- 考级最佳成绩：${snap.examBest || '暂未参与考级'}`,
        ``,
        `## 收藏人物（${snap.favChars.length}）`,
        ...(snap.favChars.length ? snap.favChars.map(c => `- **${shortName(c)}** — ${c.pathway || '未知途径'} · ${c.seqCurrent || ''}`) : ['- 暂无收藏人物']),
        ``,
        `## 人物读书笔记（${snap.noteEntries.length}）`,
        ...(snap.noteEntries.length ? snap.noteEntries.map(n => `- **${n.char ? shortName(n.char) : n.id}**：${n.text}`) : ['- 暂无手写笔记']),
        ``,
        `## 原创非凡者（${snap.customChars.length}）`,
        ...(snap.customChars.length ? snap.customChars.map(c => `- **${c.name}** — ${c.pathway || ''}`) : ['- 暂无原创角色']),
        ``,
        `## 已解锁成就勋章（${snap.achList.length}）`,
        ...(snap.achList.length ? snap.achList.map(a => `- ${a.icon} **${a.name}** — ${a.desc || ''}`) : ['- 尚未解锁成就勋章'])
      ];
      return lines.join('\n');
    }

    function renderJournal() {
      const snap = buildSnapshot();
      body.innerHTML = `
        <div class="journal-header">
          <div>
            <h3>📔 我的灵界手账</h3>
            <p class="journal-sub">汇总你在雾都与特里尔的全部收藏、笔记、原创角色、成就与序列位阶，可一键导出读书笔记或打印成 PDF 典藏书册。</p>
          </div>
          <div class="journal-actions">
            <button class="btn-primary" id="journalExportMdBtn">↓ 导出 Markdown (.md)</button>
            <button class="btn-ghost" id="journalPrintPdfBtn">🖨 打印 / 存为 PDF 书册</button>
          </div>
        </div>

        <div class="journal-kpi-grid">
          <div class="journal-kpi"><strong>序列 ${snap.career.seq ?? 9}</strong><span>当前位阶（${snap.career.xp ?? 0}%）</span></div>
          <div class="journal-kpi"><strong>${snap.unlocked.length} / ${app.CHARS.length}</strong><span>图鉴金印</span></div>
          <div class="journal-kpi"><strong>${snap.diaries.length} / 6</strong><span>罗塞尔残页</span></div>
          <div class="journal-kpi"><strong>${snap.achList.length} / 12</strong><span>成就勋章</span></div>
        </div>

        <section class="journal-section">
          <h4>★ 我的收藏人物（${snap.favChars.length}）</h4>
          ${snap.favChars.length
            ? `<div class="journal-chip-list">${snap.favChars.map(c => `<span class="journal-chip">${escHtml(shortName(c))} · ${escHtml((c.pathway || '').split(' / ')[0])}</span>`).join('')}</div>`
            : `<p class="journal-empty">暂未收藏人物。可在任意人物抽屉中点击「★ 收藏」收录进手账。</p>`}
        </section>

        <section class="journal-section">
          <h4>✎ 个人人物读书笔记（${snap.noteEntries.length}）</h4>
          ${snap.noteEntries.length
            ? `<div class="journal-note-list">${snap.noteEntries.map(n => `<div class="journal-note-item"><strong>${escHtml(n.char ? shortName(n.char) : n.id)}</strong><p>${escHtml(n.text)}</p></div>`).join('')}</div>`
            : `<p class="journal-empty">暂无读书笔记。在人物详情抽屉写下你的读后感，会自动汇集到这里。</p>`}
        </section>

        <section class="journal-section">
          <h4>＋ 我的原创非凡者（${snap.customChars.length}）</h4>
          ${snap.customChars.length
            ? `<div class="journal-chip-list">${snap.customChars.map(c => `<span class="journal-chip">${escHtml(c.name)} · ${escHtml(c.pathway || '未知途径')}</span>`).join('')}</div>`
            : `<p class="journal-empty">暂无原创角色。前往「3D 塔罗图鉴 → 创造原创非凡者」即可注入你的专属角色。</p>`}
        </section>

        <section class="journal-section">
          <h4>🏅 已解锁成就勋章（${snap.achList.length} / 12）</h4>
          ${snap.achList.length
            ? `<div class="journal-chip-list">${snap.achList.map(a => `<span class="journal-chip">${escHtml(a.icon)} ${escHtml(a.name)}</span>`).join('')}</div>`
            : `<p class="journal-empty">暂未解锁勋章。继续探索星图、收集残页或游玩灰雾 3v3 牌局吧！</p>`}
        </section>`;

      document.getElementById('journalExportMdBtn')?.addEventListener('click', () => {
        const md = toMarkdown(snap);
        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `诡秘灵界手账_${new Date().toISOString().slice(0, 10)}.md`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (app.spawnWhisper) app.spawnWhisper('📔 已导出 Markdown 灵界手账 (.md)！');
      });

      document.getElementById('journalPrintPdfBtn')?.addEventListener('click', () => {
        document.body.classList.add('printing-journal');
        window.print();
      });
    }

    function openJournal() {
      renderJournal();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeJournal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    openBtn?.addEventListener('click', openJournal);
    closeBtn?.addEventListener('click', closeJournal);
    modal.addEventListener('click', e => { if (e.target === modal) closeJournal(); });
    window.addEventListener('afterprint', () => document.body.classList.remove('printing-journal'));
  }

  function boot() {
    initGraph3D();
    initCardBattle();
    initHomePortal();
    initSpiritJournal();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
