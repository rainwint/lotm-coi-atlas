/* ============================================================
   EPIC SUITE — Museum Lightbox & 1080×1920 Wallpaper Studio,
   Sanity / Corruption Visual Engine, Five-Epoch Canon Cinema,
   and Gray Fog Scroll View Transitions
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

  function bootEpicSuite() {
    const app = window.LOTMApp;
    if (!app || !app.CHARS || !app.CHARS.length) return;
    if (window.LOTMEpic) return;

    const CHARS = app.CHARS;
    const CHAR_MAP = app.CHAR_MAP;
    function getChar(id) {
      if (!id || !CHAR_MAP) return null;
      return typeof CHAR_MAP.get === 'function' ? CHAR_MAP.get(id) : CHAR_MAP[id];
    }

    /* ============================================================
       A. Gray Fog Scroll View Transition Veil
       ============================================================ */
    let fogVeil = document.getElementById('fogTransitionVeil');
    if (!fogVeil) {
      fogVeil = document.createElement('div');
      fogVeil.id = 'fogTransitionVeil';
      fogVeil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(fogVeil);
    }
    let fogTimer = null;
    window.addEventListener('lotm:viewchange', () => {
      fogVeil.classList.add('active');
      clearTimeout(fogTimer);
      fogTimer = setTimeout(() => fogVeil.classList.remove('active'), 230);
    });

    /* ============================================================
       B. Sanity & Mythical Corruption Engine
       ============================================================ */
    const sanityState = {
      value: 100,
      fxEnabled: localStorage.getItem('lotm_sanity_fx') !== '0',
      lastDrainAt: 0
    };

    const corruptLayer = document.createElement('div');
    corruptLayer.id = 'epicCorruptionLayer';
    corruptLayer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(corruptLayer);

    const purifyWave = document.createElement('div');
    purifyWave.id = 'epicPurifyWave';
    purifyWave.setAttribute('aria-hidden', 'true');
    document.body.appendChild(purifyWave);

    const sanityPopover = document.createElement('div');
    sanityPopover.id = 'epicSanityPopover';
    sanityPopover.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <strong style="color:#f5c876;font-size:0.88rem;">🧠 灵性理智监测仪</strong>
        <span id="sanityValLabel" style="font-size:0.82rem;font-variant-numeric:tabular-nums;color:#fef3c7;">100%</span>
      </div>
      <div style="font-size:0.74rem;color:rgba(226,218,202,0.74);line-height:1.5;">
        直视支柱、外神与序列0真神会引发神秘学污染；点击下方净化即可召唤灰雾驱散失控。
      </div>
      <div class="sanity-meter-bar"><div class="sanity-meter-fill" id="sanityMeterFill"></div></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;">
        <button type="button" class="btn-primary" id="epicPurifyBtn" style="flex:1;padding:6px 10px;font-size:0.76rem;">🌫 向愚者祈祷 · 灰雾净化</button>
        <button type="button" class="btn-ghost" id="epicSanityFxBtn" style="padding:6px 9px;font-size:0.72rem;" title="开关失控红月暗角特效">特效:开</button>
      </div>
    `;
    document.body.appendChild(sanityPopover);

    // Inject Sanity Pill & Cinema Button into Topbar Controls
    const topControls = document.querySelector('.topbar-controls');
    let sanityPill = document.getElementById('epicSanityPill');
    if (topControls && !sanityPill) {
      const cinemaBtn = document.createElement('button');
      cinemaBtn.type = 'button';
      cinemaBtn.className = 'pill-btn';
      cinemaBtn.id = 'epicCinemaTopBtn';
      cinemaBtn.title = '一键开启五纪史诗编年剧场电影模式';
      cinemaBtn.innerHTML = '🎬 编年剧场';
      cinemaBtn.addEventListener('click', () => openCinema(0));
      topControls.insertBefore(cinemaBtn, topControls.firstChild);

      sanityPill = document.createElement('button');
      sanityPill.type = 'button';
      sanityPill.className = 'pill-btn';
      sanityPill.id = 'epicSanityPill';
      sanityPill.title = '灵性理智值（直视高序列神明会下降，点击打开净化面板）';
      sanityPill.innerHTML = '🧠 <span id="epicSanityPct">100%</span>';
      sanityPill.addEventListener('click', e => {
        e.stopPropagation();
        sanityPopover.classList.toggle('open');
        sfx('playUiClick');
      });
      topControls.insertBefore(sanityPill, topControls.firstChild);
    }

    document.addEventListener('click', e => {
      if (sanityPopover.classList.contains('open') && !sanityPopover.contains(e.target) && e.target !== sanityPill) {
        sanityPopover.classList.remove('open');
      }
    });

    function syncSanityUI() {
      const v = Math.max(0, Math.min(100, Math.round(sanityState.value)));
      sanityState.value = v;
      const pctEl = document.getElementById('epicSanityPct');
      const valEl = document.getElementById('sanityValLabel');
      const fillEl = document.getElementById('sanityMeterFill');
      const fxBtn = document.getElementById('epicSanityFxBtn');
      if (pctEl) pctEl.textContent = `${v}%`;
      if (valEl) valEl.textContent = `${v}%`;
      if (fillEl) fillEl.style.width = `${v}%`;
      if (fxBtn) fxBtn.textContent = sanityState.fxEnabled ? '特效:开' : '特效:关';
      if (sanityPill) {
        sanityPill.classList.toggle('warn', v <= 70 && v > 35);
        sanityPill.classList.toggle('danger', v <= 35);
      }
      const corrupt = sanityState.fxEnabled ? Math.max(0, (100 - v) / 100) : 0;
      document.documentElement.style.setProperty('--corruption-lvl', corrupt.toFixed(3));
    }

    function applySanityDrainForChar(charObj) {
      if (!charObj || !app.getDivineTier) return;
      const now = Date.now();
      if (now - sanityState.lastDrainAt < 500) return;
      const tier = app.getDivineTier(charObj);
      let delta = 0;
      if (tier === 'pillar' || charObj.faction === 'outer') delta = -18;
      else if (tier === 'god' || tier === 'truegod') delta = -12;
      else if (tier === 'angel') delta = -5;
      if (delta === 0) return;
      sanityState.lastDrainAt = now;
      sanityState.value = Math.max(12, sanityState.value + delta);
      syncSanityUI();
      if (sanityState.fxEnabled && sanityState.value <= 65) {
        if (typeof app.spawnWhisper === 'function') {
          app.spawnWhisper(`「直视${charObj.name.split('（')[0]}的尊容，灵性理智降至 ${sanityState.value}%」`);
        }
        if (sanityState.value <= 45) sfx('playCosmicBell');
      }
    }

    function purifySanity() {
      sanityState.value = 100;
      syncSanityUI();
      sfx('playCopperWhistle');
      setTimeout(() => sfx('playStarChime'), 160);
      purifyWave.classList.add('active');
      setTimeout(() => purifyWave.classList.remove('active'), 680);
      if (typeof app.spawnWhisper === 'function') {
        app.spawnWhisper('🌫 「不属于这个时代的愚者……灰雾降临，理智已恢复 100%」');
      }
      sanityPopover.classList.remove('open');
    }

    document.getElementById('epicPurifyBtn')?.addEventListener('click', purifySanity);
    document.getElementById('epicSanityFxBtn')?.addEventListener('click', () => {
      sanityState.fxEnabled = !sanityState.fxEnabled;
      localStorage.setItem('lotm_sanity_fx', sanityState.fxEnabled ? '1' : '0');
      syncSanityUI();
      sfx('playUiClick');
    });

    // Hook app.openDrawer + listen to lotm:charopen so peeking at gods from anywhere drains sanity
    if (typeof app.openDrawer === 'function') {
      const origOpenDrawer = app.openDrawer;
      app.openDrawer = function (charId) {
        const res = origOpenDrawer.apply(this, arguments);
        const c = getChar(charId);
        if (c) applySanityDrainForChar(c);
        return res;
      };
    }
    window.addEventListener('lotm:charopen', e => {
      const c = getChar(e.detail && e.detail.id);
      if (c) applySanityDrainForChar(c);
    });
    syncSanityUI();

    /* ============================================================
       C. Grand Gallery Museum Lightbox (80 Oil Paintings + 4K Export)
       ============================================================ */
    const museumModal = document.createElement('div');
    museumModal.id = 'epicMuseumModal';
    museumModal.setAttribute('aria-hidden', 'true');
    museumModal.innerHTML = `
      <div class="em-topbar">
        <div class="em-brand">
          <span>🏛 典藏油画光雕馆 · GRAND GALLERY</span>
          <span id="emCounter" style="font-size:0.78rem;color:rgba(243,234,216,0.68);font-variant-numeric:tabular-nums;">1 / ${CHARS.length}</span>
        </div>
        <div class="em-actions">
          <button type="button" class="pill-btn" id="emAutoBtn">▶ 自动巡展</button>
          <button type="button" class="pill-btn" id="emExportWallpaperBtn" style="border-color:rgba(245,200,118,0.65);color:#fef08a;">📥 导出典藏壁纸 (1080×1920)</button>
          <button type="button" class="pill-btn" id="emOpenDrawerBtn">📖 完整档案</button>
          <button type="button" class="pill-btn" id="emCloseBtn">✕ 关闭 (ESC)</button>
        </div>
      </div>
      <div class="em-stage">
        <button type="button" class="em-nav-btn" id="emPrevBtn" title="上一幅 (←)">‹</button>
        <div class="em-center">
          <div class="em-frame-wrap">
            <div class="em-painting-card" id="emPaintingCard">
              <img id="emMainImg" src="" alt="" />
              <div class="em-foil-glare" id="emFoilGlare"></div>
            </div>
          </div>
          <div class="em-info-panel">
            <div class="em-tier-row" id="emTierRow"></div>
            <h2 class="em-title" id="emCharTitle"></h2>
            <div class="em-subtitle" id="emCharSubtitle"></div>
            <div class="em-quote" id="emCharQuote"></div>
            <div class="em-bio" id="emCharBio"></div>
            <div class="em-meta-grid">
              <div class="em-meta-box"><span>所属途径</span><strong id="emPathway"></strong></div>
              <div class="em-meta-box"><span>巅峰 / 当前序列</span><strong id="emSeq"></strong></div>
              <div class="em-meta-box"><span>登场卷次</span><strong id="emBooks"></strong></div>
              <div class="em-meta-box"><span>阵营归属</span><strong id="emFaction"></strong></div>
            </div>
          </div>
        </div>
        <button type="button" class="em-nav-btn" id="emNextBtn" title="下一幅 (→)">›</button>
      </div>
      <div class="em-filmstrip" id="emFilmstrip"></div>
    `;
    document.body.appendChild(museumModal);

    let museumIdx = 0;
    let museumAutoTimer = null;
    let quoteTimer = null;

    function buildFilmstrip() {
      const strip = document.getElementById('emFilmstrip');
      if (!strip || strip.childElementCount > 0) return;
      strip.innerHTML = CHARS.map((c, i) => `
        <button type="button" class="em-thumb" data-midx="${i}" title="${esc(c.name.split('（')[0])}">
          <img src="portraits/${esc(c.id)}.jpg" loading="lazy" alt="${esc(c.name.split('（')[0])}">
        </button>
      `).join('');
      strip.querySelectorAll('.em-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
          showMuseumAt(Number(btn.dataset.midx));
        });
      });
    }

    function typeQuote(text) {
      clearInterval(quoteTimer);
      const el = document.getElementById('emCharQuote');
      if (!el) return;
      const full = String(text || '“赞美愚者。”');
      el.textContent = '';
      let i = 0;
      quoteTimer = setInterval(() => {
        i += 2;
        el.textContent = full.slice(0, i);
        if (i >= full.length) clearInterval(quoteTimer);
      }, 22);
    }

    function showMuseumAt(idx) {
      museumIdx = ((idx % CHARS.length) + CHARS.length) % CHARS.length;
      const c = CHARS[museumIdx];
      if (!c) return;
      const img = document.getElementById('emMainImg');
      if (img) {
        img.src = `portraits/${c.id}.jpg`;
        img.alt = c.name;
      }
      document.getElementById('emCounter').textContent = `${museumIdx + 1} / ${CHARS.length}`;
      document.getElementById('emCharTitle').textContent = c.name;
      document.getElementById('emCharSubtitle').textContent = `${c.tarot || '隐秘档案'}${c.alias ? ' · ' + c.alias : ''}`;
      document.getElementById('emCharBio').textContent = c.bio || '';
      document.getElementById('emPathway').textContent = c.pathway || '未知';
      document.getElementById('emSeq').textContent = c.seqCurrent || '未知';
      document.getElementById('emBooks').textContent = c.books && c.books.length === 2 ? '《诡秘之主》·《宿命之环》' : (c.books && c.books[0] === 2 ? '《宿命之环》' : '《诡秘之主》');
      const facObj = app.FACTIONS && app.FACTIONS[c.faction];
      document.getElementById('emFaction').textContent = facObj ? facObj.name : (c.faction || '中立');

      const tierRow = document.getElementById('emTierRow');
      const tier = app.getDivineTier ? app.getDivineTier(c) : 'mortal';
      const tierLabelMap = { pillar: '👑 支柱 / 旧日', god: '✦ 序列0 真神', truegod: '✦ 序列0 真神', angel: '❖ 天使阶位', saint: '◈ 半神圣者', mortal: '• 非凡者' };
      tierRow.innerHTML = `<span class="mini-tag" style="border-color:rgba(245,200,118,0.55);color:#fde68a;">${tierLabelMap[tier] || '• 典藏'}</span>` +
        `<span class="mini-tag">${esc(c.tarot || 'TAROT')}</span>`;

      typeQuote(c.quote);
      applySanityDrainForChar(c);
      sfx('playPageTurn');

      // Highlight filmstrip thumb
      const strip = document.getElementById('emFilmstrip');
      if (strip) {
        strip.querySelectorAll('.em-thumb').forEach((el, i) => {
          el.classList.toggle('active', i === museumIdx);
        });
        const activeThumb = strip.querySelector('.em-thumb.active');
        if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }

    function openMuseum(charId) {
      buildFilmstrip();
      const idx = charId ? CHARS.findIndex(c => c.id === charId) : 0;
      museumModal.classList.add('open');
      museumModal.setAttribute('aria-hidden', 'false');
      showMuseumAt(idx >= 0 ? idx : 0);
    }

    function closeMuseum() {
      stopMuseumAuto();
      clearInterval(quoteTimer);
      museumModal.classList.remove('open');
      museumModal.setAttribute('aria-hidden', 'true');
      sfx('playUiClick');
    }

    function stopMuseumAuto() {
      if (museumAutoTimer) {
        clearInterval(museumAutoTimer);
        museumAutoTimer = null;
      }
      const btn = document.getElementById('emAutoBtn');
      if (btn) btn.textContent = '▶ 自动巡展';
    }

    // 3D Holographic Foil & Tilt tracking on painting card
    const paintCard = document.getElementById('emPaintingCard');
    if (paintCard) {
      paintCard.addEventListener('pointermove', e => {
        const rect = paintCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 14;
        const ry = (px - 0.5) * 16;
        paintCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.02)`;
        paintCard.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        paintCard.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });
      paintCard.addEventListener('pointerleave', () => {
        paintCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      });
    }

    // Export 1080×1920 Collector Tarot Phone Wallpaper PNG
    async function exportCollectorWallpaper(c) {
      if (!c) return;
      sfx('playWaxSeal');
      const W = 1080, H = 1920;
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      const ctx = cv.getContext('2d');

      // Deep obsidian parchment backdrop
      const bg = ctx.createRadialGradient(W / 2, H * 0.36, 80, W / 2, H * 0.45, H * 0.72);
      bg.addColorStop(0, '#1c2235');
      bg.addColorStop(0.55, '#0b0e18');
      bg.addColorStop(1, '#05070c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle gilded outer & inner frames
      ctx.strokeStyle = 'rgba(245, 200, 118, 0.72)';
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, W - 84, H - 84);
      ctx.strokeStyle = 'rgba(245, 200, 118, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(58, 58, W - 116, H - 116);

      // Top header
      ctx.fillStyle = 'rgba(245, 200, 118, 0.85)';
      ctx.font = '600 28px "Cinzel", serif';
      ctx.textAlign = 'center';
      ctx.fillText('LORD OF THE MYSTERIES · COLLECTOR TAROT', W / 2, 118);

      // Load oil portrait
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = `portraits/${c.id}.jpg`;
      }).catch(() => null);

      const pw = 840, ph = 1120, px = (W - pw) / 2, py = 160;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 44;
      ctx.fillStyle = '#0d111c';
      ctx.fillRect(px - 10, py - 10, pw + 20, ph + 20);
      ctx.restore();

      if (img) {
        ctx.drawImage(img, px, py, pw, ph);
      }
      ctx.strokeStyle = '#f5c876';
      ctx.lineWidth = 4;
      ctx.strokeRect(px - 4, py - 4, pw + 8, ph + 8);

      // Character title & tarot subtitle
      ctx.fillStyle = '#fef3c7';
      ctx.font = '700 62px "Noto Serif SC", serif';
      ctx.fillText(c.name.split('（')[0], W / 2, 1378);

      ctx.fillStyle = '#f5c876';
      ctx.font = '500 32px "Noto Serif SC", serif';
      ctx.fillText(`${c.tarot || ''} · ${c.pathway || ''}`, W / 2, 1440);

      // Quote wrapped
      ctx.fillStyle = 'rgba(243, 234, 216, 0.88)';
      ctx.font = 'italic 30px "Noto Serif SC", serif';
      const quote = c.quote || c.bio || '';
      const maxChars = 26;
      const lines = [];
      for (let i = 0; i < quote.length && lines.length < 4; i += maxChars) {
        lines.push(quote.slice(i, i + maxChars));
      }
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, W / 2, 1525 + idx * 48);
      });

      // Crimson wax seal emblem at bottom
      ctx.beginPath();
      ctx.arc(W / 2, 1785, 42, 0, Math.PI * 2);
      ctx.fillStyle = '#881337';
      ctx.fill();
      ctx.strokeStyle = '#f5c876';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.font = '700 28px "Cinzel", serif';
      ctx.fillText('✦', W / 2, 1795);

      const url = cv.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `LOTM_Tarot_${c.id}_1080x1920.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    document.getElementById('emPrevBtn')?.addEventListener('click', () => showMuseumAt(museumIdx - 1));
    document.getElementById('emNextBtn')?.addEventListener('click', () => showMuseumAt(museumIdx + 1));
    document.getElementById('emCloseBtn')?.addEventListener('click', closeMuseum);
    document.getElementById('emOpenDrawerBtn')?.addEventListener('click', () => {
      const c = CHARS[museumIdx];
      closeMuseum();
      if (c) app.openDrawer(c.id);
    });
    document.getElementById('emExportWallpaperBtn')?.addEventListener('click', () => {
      exportCollectorWallpaper(CHARS[museumIdx]);
    });
    document.getElementById('emAutoBtn')?.addEventListener('click', () => {
      if (museumAutoTimer) {
        stopMuseumAuto();
      } else {
        document.getElementById('emAutoBtn').textContent = '⏸ 暂停巡展';
        museumAutoTimer = setInterval(() => showMuseumAt(museumIdx + 1), 4200);
      }
    });

    // Inject "🏛 美术馆巡展 (80幅)" button into #view-gallery toolbar
    const galleryFilterBar = document.querySelector('#view-gallery .toolbar, #view-gallery .section-head, #view-gallery .filter-bar');
    if (galleryFilterBar && !document.getElementById('openGrandGalleryBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'openGrandGalleryBtn';
      btn.className = 'btn-primary';
      btn.style.cssText = 'padding:7px 14px;font-size:0.82rem;white-space:nowrap;';
      btn.innerHTML = `🏛 美术馆巡展 (${CHARS.length}幅)`;
      btn.addEventListener('click', () => openMuseum(CHARS[0]?.id));
      galleryFilterBar.appendChild(btn);
    }

    /* ============================================================
       D. Five-Epoch Canon Chronicle Cinema Theater
       ============================================================ */
    const CINEMA_ACTS = [
      {
        era: 'FIRST EPOCH · 第一纪',
        title: '混沌海与最初造物主',
        bgm: 'grayfog',
        slides: [
          { id: 'ga', text: '旧日终结，最初造物主苏醒又分裂，源质散落星空，全知全能者与福生玄黄天尊在第一纪展开宿命死斗。' },
          { id: 'cw', text: '源堡之主「福生玄黄天尊」在灰雾之上悬挂光茧，布下横跨五个纪元的复活后手。' },
          { id: 'mgod', text: '星空之外，堕落母神凝视着被撕裂的源质，欲望母树与宿命之环在屏障外虎视眈眈。' },
          { id: 'mtod', text: '猩红的欲望枝桠穿透星界裂隙，玫瑰学派与囚犯途径的悲剧自此埋下伏笔。' },
          { id: 'coi', text: '宿命之环缓缓转动——因果、宿命与轮回的阴影将在第五纪末降临特里尔与科尔杜。' }
        ]
      },
      {
        era: 'SECOND EPOCH · 第二纪',
        title: '黑暗纪元与八大古神',
        bgm: 'evernight_lullaby',
        slides: [
          { id: 'flegrea', text: '疯狂与混沌统治大地，毁灭魔狼弗雷格拉执掌占卜家与不眠者权柄，人类只是古神的奴隶。' },
          { id: 'aurmir', text: '巨人王奥尔米尔在白银城建立暮色王庭，以战神之姿统御北大陆的巨人群落。' },
          { id: 'ankewelt', text: '空想之龙安格尔威德在心灵之海编织梦境与真实，留下格罗塞尔游记与众神遗迹。' },
          { id: 'soniathrym', text: '精灵王苏尼亚索列姆号令风暴与海洋，在狂雷骇浪中守护西大陆残存的精灵海民。' },
          { id: 'evernight', text: '自光茧苏醒的黑夜女神阿曼妮西斯悄然崛起，在黑暗与隐秘中为人类的黎明落子。' }
        ]
      },
      {
        era: 'THIRD EPOCH · 第三纪',
        title: '灾变纪元与远古太阳神',
        bgm: 'fool_apotheosis',
        slides: [
          { id: 'adam', text: '远古太阳神走出混沌海，击杀古神、解放人类，并孕育出空想天使亚当与时天使阿蒙。' },
          { id: 'dante_grisha', text: '为了压制体内苏醒的原初意志，远古太阳神分离出暗天使萨斯利尔，制定了惊天的陨落计划。' },
          { id: 'amon', text: '单片眼镜后的笑容从未停歇——“错误”与“偷盗者”的化身，在历史阴影中戏弄万物。' },
          { id: 'ouroboros', text: '命运天使乌洛琉斯以无限尾蛇之姿侍奉造物主，与水银之蛇威尔展开跨纪元的宿命角逐。' },
          { id: 'true_creator', text: '蔷薇救赎背刺之夜，三神分食权柄，远古太阳神残存的人性与极致的怨恨化作了倒吊的真实造物主。' }
        ]
      },
      {
        era: 'FOURTH EPOCH · 第四纪',
        title: '众神纪元与四皇之战',
        bgm: 'v2_mirror_city',
        slides: [
          { id: 'solomon', text: '黑皇帝所罗门以扭曲与律令建立庞大帝国，在九座陵寝之间一次次逆转生死。' },
          { id: 'alista', text: '血皇帝亚利斯塔·图铎疯狂踏上红祭司途径，在鲜血与烈焰中点燃席卷北大陆的四皇之战。' },
          { id: 'trunsoest', text: '夜皇特伦索斯特联合七神与图铎颠覆所罗门，执掌秩序天平，铸就第四纪的短暂盛世。' },
          { id: 'salinger', text: '冥皇萨林格尔妄图融合唯一性与永暗之河，引发苍白之灾，最终在七神围攻下陨落南大陆。' },
          { id: 'bethel', text: '亚伯拉罕家族的门先生伯特利自我放逐于星空深处，以疯狂的呓语抵御堕落母神的污染。' }
        ]
      },
      {
        era: 'FIFTH EPOCH · 第五纪',
        title: '黑铁纪元：愚者登神与宿命之环',
        bgm: 'grayfog',
        slides: [
          { id: 'roselle', text: '蒸汽与机械照亮工业时代，罗塞尔大帝留下无数穿越者日记，却在月亮之上触碰了最深的禁忌。' },
          { id: 'klein', text: '廷根市的转运仪式开启了灰雾之上的塔罗会——周明瑞以愚者之名，一步步走上抵御末日的神座。' },
          { id: 'audrey', text: '正义、倒吊人、太阳、星星、魔术师……塔罗会的二十二张高背椅汇聚起第五纪最耀眼的微光。' },
          { id: 'lumian', text: '愚者沉睡之后，科尔杜的梦魇点燃了新的宿命——卢米安·李带着姐姐的执念踏入特里尔的地下迷雾。' },
          { id: 'franca', text: '芙兰卡、简娜、安东尼与塔罗会的新旧成员携手迎战末日星空——“我们是守护者，也是一群时刻对抗危险和疯狂的可怜虫。”' }
        ]
      }
    ];

    const cinemaModal = document.createElement('div');
    cinemaModal.id = 'epicCinemaModal';
    cinemaModal.setAttribute('aria-hidden', 'true');
    cinemaModal.innerHTML = `
      <div class="ec-header">
        <div style="font-family:'Cinzel','Noto Serif SC',serif;color:#f5c876;font-size:0.95rem;letter-spacing:0.08em;">
          🎬 五纪史诗编年剧场 · CANON CHRONICLE CINEMA
        </div>
        <div class="ec-acts" id="ecActsBar">
          ${CINEMA_ACTS.map((a, i) => `<button type="button" class="ec-act-btn" data-act="${i}">第${['一', '二', '三', '四', '五'][i]}纪</button>`).join('')}
        </div>
        <button type="button" class="pill-btn" id="ecCloseBtn">✕ 退出剧场 (ESC)</button>
      </div>
      <div class="ec-main">
        <div class="ec-constellation-box">
          <canvas id="ecConstellationCanvas"></canvas>
          <div class="ec-era-overlay">
            <span class="ec-era-badge" id="ecEraBadge"></span>
            <div class="ec-era-title" id="ecEraTitle"></div>
          </div>
        </div>
        <div class="ec-showcase">
          <div class="ec-portrait-stage">
            <img id="ecPortraitImg" src="" alt="">
          </div>
          <div class="ec-caption-box">
            <div class="ec-char-name" id="ecCharName"></div>
            <div class="ec-char-role" id="ecCharRole"></div>
            <div class="ec-narration" id="ecNarration"></div>
          </div>
        </div>
      </div>
      <div class="ec-footer">
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-primary" id="ecPlayPauseBtn" style="padding:6px 14px;font-size:0.8rem;">⏸ 暂停</button>
          <button type="button" class="pill-btn" id="ecPrevSlideBtn">‹ 上一幕</button>
          <button type="button" class="pill-btn" id="ecNextSlideBtn">下一幕 ›</button>
          <button type="button" class="pill-btn" id="ecSpeedBtn">1.0×</button>
        </div>
        <div class="ec-progress-wrap"><div class="ec-progress-fill" id="ecProgressFill"></div></div>
        <div id="ecSlideCounter" style="font-size:0.78rem;color:rgba(245,200,118,0.85);font-variant-numeric:tabular-nums;">1 / 25</div>
      </div>
    `;
    document.body.appendChild(cinemaModal);

    let cinemaActIdx = 0;
    let cinemaSlideIdx = 0;
    let cinemaPlaying = false;
    let cinemaSpeed = 1.0;
    let cinemaTimer = null;
    let cinemaRaf = null;
    const cinemaImgCache = new Map();

    function getCinemaImg(id) {
      if (cinemaImgCache.has(id)) return cinemaImgCache.get(id);
      const im = new Image();
      im.src = `portraits/${id}.jpg`;
      cinemaImgCache.set(id, im);
      return im;
    }

    function drawCinemaConstellation(ts) {
      if (!cinemaModal.classList.contains('open')) return;
      const cv = document.getElementById('ecConstellationCanvas');
      if (!cv) return;
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(200, Math.round(rect.width));
      const h = Math.max(200, Math.round(rect.height));
      if (cv.width !== w * dpr || cv.height !== h * dpr) {
        cv.width = w * dpr;
        cv.height = h * dpr;
      }
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const act = CINEMA_ACTS[cinemaActIdx];
      const t = ts * 0.001;
      const cx = w / 2, cy = h * 0.56;
      const rx = Math.min(w * 0.34, 175), ry = Math.min(h * 0.30, 145);

      // Ambient starfield
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 97.3) % w);
        const sy = ((i * 53.7) % h);
        const tw = 0.25 + 0.45 * Math.abs(Math.sin(t * 0.8 + i));
        ctx.fillStyle = `rgba(245, 200, 118, ${tw * 0.45})`;
        ctx.fillRect(sx, sy, 1.8, 1.8);
      }

      // Orbit ring
      ctx.strokeStyle = 'rgba(245, 200, 118, 0.16)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      const pts = act.slides.map((s, idx) => {
        const ang = -Math.PI / 2 + (idx / act.slides.length) * Math.PI * 2 + Math.sin(t * 0.35) * 0.06;
        return {
          slide: s,
          idx,
          x: cx + Math.cos(ang) * rx,
          y: cy + Math.sin(ang) * ry
        };
      });

      // Fate threads between consecutive nodes
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const lit = (i === cinemaSlideIdx || (i + 1) % pts.length === cinemaSlideIdx);
        ctx.strokeStyle = lit ? 'rgba(245, 200, 118, 0.72)' : 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = lit ? 2.2 : 1.0;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Portrait medallions on constellation nodes
      pts.forEach(p => {
        const active = p.idx === cinemaSlideIdx;
        const r = active ? 32 : 20;
        if (active) {
          ctx.save();
          ctx.strokeStyle = 'rgba(245, 200, 118, 0.55)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 7 + Math.sin(t * 3) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const im = getCinemaImg(p.slide.id);
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = '#0d111c';
        ctx.fill();
        if (im && im.complete && im.naturalWidth > 0) {
          ctx.clip();
          ctx.drawImage(im, p.x - r, p.y - r, r * 2, r * 2);
        }
        ctx.restore();
        ctx.strokeStyle = active ? '#fef08a' : 'rgba(245, 200, 118, 0.5)';
        ctx.lineWidth = active ? 2.8 : 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.stroke();

        const c = getChar(p.slide.id);
        ctx.fillStyle = active ? '#fef3c7' : 'rgba(226, 218, 202, 0.72)';
        ctx.font = `${active ? '700 13px' : '500 11px'} "Noto Serif SC", serif`;
        ctx.textAlign = 'center';
        ctx.fillText(c ? c.name.split('（')[0] : p.slide.id, p.x, p.y + r + 16);
      });

      cinemaRaf = requestAnimationFrame(drawCinemaConstellation);
    }

    function renderCinemaSlide() {
      const act = CINEMA_ACTS[cinemaActIdx];
      const slide = act.slides[cinemaSlideIdx];
      const c = getChar(slide.id);
      document.getElementById('ecEraBadge').textContent = act.era;
      document.getElementById('ecEraTitle').textContent = act.title;
      document.getElementById('ecPortraitImg').src = `portraits/${slide.id}.jpg`;
      document.getElementById('ecCharName').textContent = c ? c.name : slide.id;
      document.getElementById('ecCharRole').textContent = c ? `${c.tarot || ''} · ${c.pathway || ''} · ${c.seqCurrent || ''}` : '';
      document.getElementById('ecNarration').textContent = slide.text;

      document.querySelectorAll('.ec-act-btn').forEach((b, i) => b.classList.toggle('active', i === cinemaActIdx));

      let totalBefore = 0, totalAll = 0;
      CINEMA_ACTS.forEach((a, i) => {
        if (i < cinemaActIdx) totalBefore += a.slides.length;
        totalAll += a.slides.length;
      });
      const currentNum = totalBefore + cinemaSlideIdx + 1;
      document.getElementById('ecSlideCounter').textContent = `${currentNum} / ${totalAll}`;
      document.getElementById('ecProgressFill').style.width = `${(currentNum / totalAll) * 100}%`;

      if (window.GothicAudio && window.GothicAudio.playTrackById && cinemaSlideIdx === 0 && act.bgm) {
        try { window.GothicAudio.playTrackById(act.bgm); } catch (_) {}
      }
    }

    function stepCinema(dir) {
      const act = CINEMA_ACTS[cinemaActIdx];
      cinemaSlideIdx += dir;
      if (cinemaSlideIdx >= act.slides.length) {
        cinemaActIdx = (cinemaActIdx + 1) % CINEMA_ACTS.length;
        cinemaSlideIdx = 0;
      } else if (cinemaSlideIdx < 0) {
        cinemaActIdx = (cinemaActIdx - 1 + CINEMA_ACTS.length) % CINEMA_ACTS.length;
        cinemaSlideIdx = CINEMA_ACTS[cinemaActIdx].slides.length - 1;
      }
      renderCinemaSlide();
      sfx('playPageTurn');
    }

    function scheduleCinemaTick() {
      clearTimeout(cinemaTimer);
      if (!cinemaPlaying) return;
      cinemaTimer = setTimeout(() => {
        stepCinema(1);
        scheduleCinemaTick();
      }, Math.round(5200 / cinemaSpeed));
    }

    function openCinema(actIndex = 0) {
      cinemaActIdx = actIndex;
      cinemaSlideIdx = 0;
      cinemaPlaying = true;
      document.getElementById('ecPlayPauseBtn').textContent = '⏸ 暂停';
      cinemaModal.classList.add('open');
      cinemaModal.setAttribute('aria-hidden', 'false');
      renderCinemaSlide();
      scheduleCinemaTick();
      cancelAnimationFrame(cinemaRaf);
      cinemaRaf = requestAnimationFrame(drawCinemaConstellation);
      sfx('playCosmicBell');
    }

    function closeCinema() {
      cinemaPlaying = false;
      clearTimeout(cinemaTimer);
      cancelAnimationFrame(cinemaRaf);
      cinemaModal.classList.remove('open');
      cinemaModal.setAttribute('aria-hidden', 'true');
      sfx('playUiClick');
    }

    document.getElementById('ecCloseBtn')?.addEventListener('click', closeCinema);
    document.getElementById('ecPrevSlideBtn')?.addEventListener('click', () => { stepCinema(-1); scheduleCinemaTick(); });
    document.getElementById('ecNextSlideBtn')?.addEventListener('click', () => { stepCinema(1); scheduleCinemaTick(); });
    document.getElementById('ecPlayPauseBtn')?.addEventListener('click', () => {
      cinemaPlaying = !cinemaPlaying;
      document.getElementById('ecPlayPauseBtn').textContent = cinemaPlaying ? '⏸ 暂停' : '▶ 播放';
      scheduleCinemaTick();
      sfx('playUiClick');
    });
    document.getElementById('ecSpeedBtn')?.addEventListener('click', () => {
      const speeds = [0.75, 1.0, 1.5];
      cinemaSpeed = speeds[(speeds.indexOf(cinemaSpeed) + 1) % speeds.length];
      document.getElementById('ecSpeedBtn').textContent = `${cinemaSpeed.toFixed(cinemaSpeed === 1 ? 1 : 2)}×`;
      scheduleCinemaTick();
      sfx('playUiClick');
    });
    document.querySelectorAll('.ec-act-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cinemaActIdx = Number(btn.dataset.act);
        cinemaSlideIdx = 0;
        renderCinemaSlide();
        scheduleCinemaTick();
        sfx('playStarChime');
      });
    });

    // Global keyboard shortcuts for Museum & Cinema
    window.addEventListener('keydown', e => {
      if (museumModal.classList.contains('open')) {
        if (e.key === 'Escape') closeMuseum();
        else if (e.key === 'ArrowRight') showMuseumAt(museumIdx + 1);
        else if (e.key === 'ArrowLeft') showMuseumAt(museumIdx - 1);
      } else if (cinemaModal.classList.contains('open')) {
        if (e.key === 'Escape') closeCinema();
        else if (e.key === 'ArrowRight') { stepCinema(1); scheduleCinemaTick(); }
        else if (e.key === 'ArrowLeft') { stepCinema(-1); scheduleCinemaTick(); }
        else if (e.key === ' ') {
          e.preventDefault();
          cinemaPlaying = !cinemaPlaying;
          document.getElementById('ecPlayPauseBtn').textContent = cinemaPlaying ? '⏸ 暂停' : '▶ 播放';
          scheduleCinemaTick();
        }
      }
    });

    window.LOTMEpic = {
      openMuseum,
      closeMuseum,
      openCinema,
      closeCinema,
      purifySanity,
      getSanity: () => sanityState.value,
      exportCollectorWallpaper
    };
  }

  if (window.LOTMApp) bootEpicSuite();
  else window.addEventListener('lotm:ready', bootEpicSuite, { once: true });
})();
