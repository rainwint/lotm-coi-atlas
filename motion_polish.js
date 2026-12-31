// ============================================================
// 诡秘之主 × 宿命之环 — 界面动效与微交互精修引擎 (motion_polish.js)
// 1. 顶部导航灵光滑块 (.nav-slider)
// 2. 四套主题切换全屏「灵性涟漪扩散波」 (#themeWaveOverlay)
// 3. 鼠标「灵视微光追焦」卡片边框 (Spotlight Border)
// 4. IntersectionObserver 滚动交错浮现 (含零卡死保底 timer)
// 5. 按钮金色灵性波纹 & KPI 动态数字滚表
// ============================================================
(function () {
  const prefersReduced = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function getLevel() {
    if (prefersReduced()) return 'off';
    return document.documentElement.getAttribute('data-motion') || 'cinema';
  }

  // ============================================================
  // 1. 顶部导航灵光指示滑块
  // ============================================================
  let syncNavSliderFn = () => {};
  function initNavSlider() {
    const nav = document.querySelector('.nav-tabs');
    if (!nav) return;
    let slider = nav.querySelector('.nav-slider');
    if (!slider) {
      slider = document.createElement('span');
      slider.className = 'nav-slider';
      slider.setAttribute('aria-hidden', 'true');
      nav.insertBefore(slider, nav.firstChild);
    }

    const sync = () => {
      const active = nav.querySelector('.nav-tab.active');
      if (!active) {
        slider.style.opacity = '0';
        return;
      }
      const x = active.offsetLeft;
      const w = active.offsetWidth;
      slider.style.opacity = '1';
      slider.style.width = `${w}px`;
      slider.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    syncNavSliderFn = sync;
    // 双帧测量确保字体/布局稳定
    requestAnimationFrame(() => requestAnimationFrame(sync));
    window.addEventListener('resize', () => requestAnimationFrame(sync));
    window.addEventListener('lotm:viewchange', () => requestAnimationFrame(sync));
    nav.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => requestAnimationFrame(sync));
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(sync));
    }
  }

  // ============================================================
  // 2. 四套主题切换全屏「灵性涟漪扩散波」
  // ============================================================
  function initThemeMistWave() {
    const wave = document.getElementById('themeWaveOverlay');
    const toggle = document.getElementById('themeToggle');
    if (!wave || !toggle) return;
    let timer = null;

    toggle.addEventListener('click', () => {
      if (getLevel() === 'off') return;
      const rect = toggle.getBoundingClientRect();
      wave.style.setProperty('--wx', `${Math.round(rect.left + rect.width / 2)}px`);
      wave.style.setProperty('--wy', `${Math.round(rect.top + rect.height / 2)}px`);
      wave.classList.remove('wave-active');
      void wave.offsetWidth;
      wave.classList.add('wave-active');
      clearTimeout(timer);
      timer = setTimeout(() => wave.classList.remove('wave-active'), 680);
    });
  }

  // ============================================================
  // 3. 鼠标「灵视微光追焦」卡片边框 (Spotlight Border)
  // ============================================================
  const SPOTLIGHT_SELECTOR =
    '.atlas-card, .game-card, .home-daily-card, .home-launch-tile, .route-guide-card, .ls-choice-card, .ls-action-btn, .if-step-card, .quest-card, .mirror-card, .path-card';

  function initCursorSpotlight() {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    let pending = false;
    let lastEvent = null;

    document.addEventListener('pointermove', (e) => {
      if (getLevel() !== 'cinema') return;
      lastEvent = e;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        const ev = lastEvent;
        if (!ev) return;
        const card = ev.target && ev.target.closest ? ev.target.closest(SPOTLIGHT_SELECTOR + ', .tarot-card') : null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        const lx = ev.clientX - r.left;
        card.style.setProperty('--mx', `${Math.round(lx)}px`);
        card.style.setProperty('--my', `${Math.round(ev.clientY - r.top)}px`);
        if (card.classList.contains('tarot-card')) {
          const pct = Math.max(0, Math.min(100, Math.round((lx / Math.max(1, r.width)) * 100)));
          card.style.setProperty('--foil-x', `${pct}%`);
        }
      });
    }, { passive: true });
  }

  // ============================================================
  // 4. IntersectionObserver 滚动交错浮现（含零卡死保底机制）
  // ============================================================
  const REVEAL_SELECTOR =
    '.atlas-card, .game-card, .home-daily-card, .home-launch-tile, .route-guide-card, .ls-choice-card, .if-step-card, .quest-card, .timeline-card, .mirror-card, .foreshadow-card, .volume-card, .ach-card, .diary-item';

  let observer = null;
  let revealNowFn = () => {};

  function initScrollReveal() {
    const forceShowAll = (scope = document) => {
      scope.querySelectorAll('.mp-reveal').forEach(el => {
        el.classList.add('mp-revealed');
        el.style.transitionDelay = '';
      });
    };

    if (!('IntersectionObserver' in window)) {
      revealNowFn = forceShowAll;
      return;
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.transitionDelay = `${Math.min(i * 35, 210)}ms`;
        el.classList.add('mp-revealed');
        observer.unobserve(el);
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -16px 0px' });

    const scanActivePanel = () => {
      const panel = document.querySelector('.view-panel.active');
      if (!panel) return;
      const cards = panel.querySelectorAll(REVEAL_SELECTOR);
      if (getLevel() === 'off') {
        cards.forEach(c => {
          c.classList.add('mp-reveal', 'mp-revealed');
          c.style.transitionDelay = '';
        });
        return;
      }

      const vh = window.innerHeight || 900;
      let visIdx = 0;
      cards.forEach(c => {
        if (c.classList.contains('mp-revealed')) return;
        c.classList.add('mp-reveal');
        const rect = c.getBoundingClientRect();
        if (rect.top < vh + 40 && rect.bottom > -20) {
          c.style.transitionDelay = `${Math.min(visIdx * 28, 220)}ms`;
          visIdx++;
          requestAnimationFrame(() => c.classList.add('mp-revealed'));
        } else {
          observer.observe(c);
        }
      });

      // 安全保底：避免任何异步渲染/筛选卡片停留在不可见态
      setTimeout(() => forceShowAll(panel), 520);
    };

    revealNowFn = () => {
      if (getLevel() === 'off') forceShowAll(document);
      else scanActivePanel();
    };

    setTimeout(scanActivePanel, 80);
    window.addEventListener('lotm:viewchange', () => setTimeout(scanActivePanel, 45));
    window.addEventListener('lotm:motionchange', () => {
      if (getLevel() === 'off') forceShowAll(document);
    });
  }

  // ============================================================
  // 5. 按钮金色灵性波纹反馈
  // ============================================================
  function initSpiritRipples() {
    document.addEventListener('pointerdown', (e) => {
      if (getLevel() === 'off') return;
      const btn = e.target && e.target.closest ? e.target.closest('.btn-primary, .ls-action-btn, .home-launch-tile') : null;
      if (!btn || btn.disabled) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 1.35;
      const ripple = document.createElement('span');
      ripple.className = 'spirit-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - r.left - size / 2}px`;
      ripple.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }, { passive: true });
  }

  // ============================================================
  // 6. KPI 动态数字滚表
  // ============================================================
  function animateCount(el) {
    if (!el || getLevel() === 'off') return;
    const raw = (el.textContent || '').trim();
    if (!/^\d+$/.test(raw)) return;
    const target = Number(raw);
    if (!target || target <= 1 || el.dataset.mpCounted === raw) return;
    el.dataset.mpCounted = raw;

    const startTime = performance.now();
    const dur = 520;
    const startVal = Math.max(0, Math.floor(target * 0.35));

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(startVal + (target - startVal) * eased));
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  }

  function initCountUpKPIs() {
    const ids = ['statChars', 'statRels', 'statUnlocked', 'gameScoreTotal'];
    const run = () => {
      if (getLevel() === 'off') return;
      ids.forEach(id => animateCount(document.getElementById(id)));
    };
    setTimeout(run, 160);
    window.addEventListener('lotm:viewchange', (e) => {
      const v = e.detail && e.detail.viewName;
      if (v === 'graph' || v === 'games' || v === 'home') {
        setTimeout(run, 90);
      }
    });
  }

  function boot() {
    initNavSlider();
    initThemeMistWave();
    initCursorSpotlight();
    initScrollReveal();
    initSpiritRipples();
    initCountUpKPIs();
    window.LOTMMotion = {
      getLevel,
      syncNavSlider: syncNavSliderFn,
      revealNow: revealNowFn
    };
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
