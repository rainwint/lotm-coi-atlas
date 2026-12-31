// ============================================================
// 诡秘之主 × 宿命之环 — 交互引擎
// ============================================================
(function () {
  const CHARS = window.CHARACTERS || [];
  const CHAR_MAP = Object.fromEntries(CHARS.map(c => [c.id, c]));
  const RELS = window.RELATIONS || [];
  const FACTIONS = window.FACTIONS || {};
  const REL_TYPES = window.RELATION_TYPES || {};
  const STATUS_LABELS = window.STATUS_LABELS || {};

  // 已实际生成的 AI 古典油画肖像清单（其余使用定制古铜塔罗徽章图版，放同名 .jpg 即可自动覆盖）
  const GENERATED_ART = new Set([
    'adam', 'alfred_hall', 'alger', 'alista', 'alzuhod', 'amon', 'anderson',
    'ankewelt', 'anthony', 'anthony_stevenson', 'antigonus', 'arianna', 'arodes', 'aucuses',
    'audrey', 'aurmir', 'aurore', 'azik', 'badheil', 'benson', 'bernadette',
    'bethel', 'blatov_ivan', 'botis', 'cattleya', 'charlie', 'cheek', 'coi',
    'colin', 'crestet', 'cw', 'daly', 'danitz', 'dante_grisha', 'derrick',
    'dunn', 'edwina', 'elland', 'emlyn', 'evernight', 'farbauti', 'flegrea',
    'fors', 'franca', 'frank', 'frye', 'ga', 'gandalf', 'gardner',
    'george3', 'glaint', 'goddess_of_fate', 'gregrace', 'groselle', 'guillaume', 'hazel',
    'hdo', 'hela', 'herabergen', 'hermes', 'hiddensage', 'hilarion', 'hvin_rambis',
    'ian_wright', 'ince', 'jahn_kottman', 'jenna', 'kalvetua', 'katarina', 'kenley',
    'klein', 'kvastir', 'lanevus', 'leodero', 'leonard', 'lilith', 'liv_daisy',
    'loki', 'lovia', 'ludwell', 'ludwig', 'lugano', 'lumian', 'maric',
    'medici', 'megose', 'melissa', 'mgod', 'mike_joseph', 'monarch_of_decay', 'mr_a',
    'mtod', 'nast', 'nim', 'old_kohler', 'oldneil', 'original_creator', 'ouroboros',
    'pallez', 'primordial_hunger', 'pualis', 'qilangos', 'ravings', 'reinette', 'roselle',
    'roxanne', 'ryan_leah', 'salinger', 'senor', 'sharron', 'solomon', 'son_of_chaos',
    'soniathrym', 'stanton', 'stelyn', 'stiano', 'supernova', 'susanna', 'susie',
    'termiboros', 'tolzna', 'tracy', 'trissy', 'true_creator', 'trunsoest', 'utravsky',
    'welch', 'will', 'xio', 'zaratul'
  ]);

  const WHISPER_TEXTS = [
    '“不要直视星空……”',
    '“福生玄黄天尊……”',
    '“凡成环者，永无出口。”',
    '“祂在注视着你。”',
    '“赞美堕落与新生……”',
    '“你听到门后的敲击声了吗？”',
    '“你的灵性正在溢出……”',
    '“这是一个合理的发展。”'
  ];

  // 状态
  const state = {
    theme: localStorage.getItem('lotm_theme') || 'book1',
    view: 'graph',
    era: 'all',
    faction: 'all',
    search: '',
    hiddenRelTypes: new Set(),
    spoilerHide: false,
    sanity: 100,
    unlocked: new Set(JSON.parse(localStorage.getItem('lotm_unlocked') || '[]')),
    favorites: new Set(JSON.parse(localStorage.getItem('lotm_favorites') || '[]')),
    notes: JSON.parse(localStorage.getItem('lotm_notes') || '{}'),
    galleryOnlyFav: false,
    score: Number(localStorage.getItem('lotm_score') || 0),
    selectedCharId: null,
    hoveredCharId: null,
    collapsedFactions: new Set(),
    // 图谱缩放/平移
    zoom: 1,
    panX: 0,
    panY: 0
  };

  // ============================================================
  // 四级神性位格判定：pillar (支柱/旧日) / god (序列0真神/古神) / angel (序列1-2天使) / mortal (凡人/中低序列)
  // ============================================================
  const PILLAR_IDS = new Set(['klein', 'cw', 'ga', 'mgod', 'mtod', 'coi', 'evernight', 'adam']);
  const GOD_IDS = new Set([
    'true_creator', 'amon', 'leodero', 'aucuses', 'herabergen', 'lilith', 'cheek',
    'alista', 'solomon', 'trunsoest', 'salinger', 'badheil', 'stiano', 'roselle',
    'aurmir', 'flegrea', 'ankewelt', 'soniathrym'
  ]);
  const ANGEL_IDS = new Set([
    'will', 'ouroboros', 'medici', 'bethel', 'zaratul', 'pallez', 'arianna',
    'antigonus', 'reinette', 'dante_grisha', 'hiddensage', 'termiboros',
    'audrey', 'alger', 'derrick', 'fors', 'leonard', 'bernadette', 'azik', 'lumian'
  ]);
  const TIER_META = {
    pillar: { id: 'pillar', label: '👑 支柱 / 旧日', short: '👑 支柱', color: '#f4c95d', sub: '神话生物形态 · 宇宙至高权柄 · 直视需守人性锚点' },
    god:    { id: 'god',    label: '✦ 序列0 · 真神 / 古神', short: '✦ 真神', color: '#e5c158', sub: '完整神话生物 · 执掌单一或双途径终极概念' },
    angel:  { id: 'angel',  label: '◈ 序列1–2 · 天使', short: '◈ 天使', color: '#93c5fd', sub: '高维神话存在 · 超越凡俗生死的星界执棋者' },
    mortal: { id: 'mortal', label: '· 半神 / 凡人', short: '', color: '#c58f5a', sub: '' }
  };

  function getDivineTier(c) {
    if (!c) return 'mortal';
    const seq = c.seqCurrent || '';
    if (PILLAR_IDS.has(c.id) || /支柱|原初旧日/.test(seq)) return 'pillar';
    if (GOD_IDS.has(c.id) || /序列0|真神|古神/.test(seq)) return 'god';
    if (ANGEL_IDS.has(c.id) || /天使|序列1|序列2/.test(seq)) return 'angel';
    return 'mortal';
  }

  // ============================================================
  // 肖像渲染器：优先加载油画 .jpg，否则渲染高定古铜塔罗徽章 SVG
  // ============================================================
  function getFactionColor(factionId) {
    return (FACTIONS[factionId] && FACTIONS[factionId].color) || '#d4af37';
  }

  function getPathwayEmblem(pathwayText, color) {
    const p = pathwayText || '';
    // 12 种途径专属神秘学矢量徽记
    if (p.includes('宿命之环') || p.includes('舞蹈')) {
      return `<path d="M110,162 C110,132 146,132 150,162 C154,192 190,192 190,162 C190,132 154,132 150,162 C146,192 110,192 110,162 Z" fill="none" stroke="${color}" stroke-width="3.2"/>
              <circle cx="150" cy="162" r="48" fill="none" stroke="${color}" stroke-opacity="0.5" stroke-dasharray="3 5" stroke-width="1.5"/>`;
    }
    if (p.includes('占卜家') || p.includes('愚者')) {
      return `<path d="M98,162 Q150,118 202,162 Q150,206 98,162 Z" fill="none" stroke="${color}" stroke-width="2.6"/>
              <circle cx="150" cy="162" r="16" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2"/>
              <circle cx="150" cy="162" r="5" fill="${color}"/>
              <circle cx="150" cy="112" r="9" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    }
    if (p.includes('猎人') || p.includes('红祭司')) {
      return `<path d="M150,104 L164,142 L150,220 L136,142 Z" fill="${color}" fill-opacity="0.2" stroke="${color}" stroke-width="2.2"/>
              <path d="M126,184 Q150,126 174,184 Q150,168 126,184 Z" fill="${color}" fill-opacity="0.45"/>
              <line x1="118" y1="142" x2="182" y2="142" stroke="${color}" stroke-width="1.6"/>`;
    }
    if (p.includes('魔女') || p.includes('刺客')) {
      return `<polygon points="150,102 192,162 150,222 108,162" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2.2"/>
              <path d="M132,126 L154,162 L138,188 M168,134 L154,162 L174,178" fill="none" stroke="${color}" stroke-width="1.6"/>`;
    }
    if (p.includes('观众') || p.includes('空想家')) {
      return `<path d="M116,198 Q150,114 196,108 Q174,160 116,198 Z" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="2"/>
              <line x1="110" y1="206" x2="186" y2="118" stroke="${color}" stroke-width="1.6"/>
              <line x1="118" y1="212" x2="184" y2="212" stroke="${color}" stroke-opacity="0.7" stroke-width="1.5"/>`;
    }
    if (p.includes('学徒') || p.includes('门')) {
      return `<rect x="122" y="116" width="56" height="90" rx="28" fill="none" stroke="${color}" stroke-width="2.4"/>
              <line x1="150" y1="116" x2="150" y2="206" stroke="${color}" stroke-opacity="0.65" stroke-width="1.5"/>
              <circle cx="150" cy="161" r="8" fill="${color}" fill-opacity="0.35" stroke="${color}"/>`;
    }
    if (p.includes('偷盗者') || p.includes('错误')) {
      return `<circle cx="150" cy="154" r="32" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2.6"/>
              <path d="M182,154 Q188,196 176,222" fill="none" stroke="${color}" stroke-width="1.8" stroke-dasharray="3 3"/>
              <line x1="150" y1="154" x2="150" y2="130" stroke="${color}" stroke-width="2"/>
              <line x1="150" y1="154" x2="168" y2="164" stroke="${color}" stroke-width="2"/>`;
    }
    if (p.includes('太阳')) {
      return `<circle cx="150" cy="162" r="24" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="2.4"/>
              <g stroke="${color}" stroke-width="2">${[0,45,90,135,180,225,270,315].map(a => `<line x1="150" y1="128" x2="150" y2="108" transform="rotate(${a} 150 162)"/>`).join('')}</g>`;
    }
    if (p.includes('水手') || p.includes('暴君')) {
      return `<path d="M150,104 L132,162 L152,162 L140,218 L174,148 L152,148 Z" fill="${color}" fill-opacity="0.35" stroke="${color}" stroke-width="2"/>`;
    }
    if (p.includes('收尸人') || p.includes('死神')) {
      return `<path d="M150,118 C178,118 192,142 184,174 L164,198 L136,198 L116,174 C108,142 122,118 150,118 Z" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="2"/>
              <circle cx="136" cy="158" r="6" fill="${color}"/><circle cx="164" cy="158" r="6" fill="${color}"/>`;
    }
    if (p.includes('命运之轮') || p.includes('怪物')) {
      return `<circle cx="150" cy="162" r="42" fill="none" stroke="${color}" stroke-width="2.8" stroke-dasharray="14 6"/>
              <polygon points="150,124 182,182 118,182" fill="none" stroke="${color}" stroke-opacity="0.7" stroke-width="1.6"/>`;
    }
    // 窥秘人 / 黑暗 / 通用星盘徽记
    return `<circle cx="150" cy="162" r="40" fill="none" stroke="${color}" stroke-width="2"/>
            <ellipse cx="150" cy="162" rx="46" ry="18" fill="none" stroke="${color}" stroke-opacity="0.7" stroke-width="1.5" transform="rotate(-24 150 162)"/>
            <polygon points="150,128 158,154 184,162 158,170 150,196 142,170 116,162 142,154" fill="${color}" fill-opacity="0.35"/>`;
  }

  function makeTarotCrestSVG(c) {
    const color = getFactionColor(c.faction);
    const glyph = c.books.includes(2) && !c.books.includes(1) ? '♾' : (c.faction === 'cosmic' ? '☽' : (c.faction === 'church' ? '✦' : '◈'));
    const romanMap = ['0','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ','Ⅸ','Ⅹ','Ⅺ','Ⅻ'];
    const numMatch = (c.seqCurrent || '').match(/序列(\d)/);
    const numeral = c.status === 'cosmic' ? '∞' : (numMatch ? (romanMap[Number(numMatch[1])] || numMatch[1]) : '✦');
    const bgDark = c.faction === 'trier' ? '#210c12' : (c.faction === 'cosmic' ? '#170c24' : '#0f1420');
    const safeName = c.name.replace(/&/g, '&amp;');
    const safeTarot = (c.tarot || '').replace(/&/g, '&amp;');
    const latinSub = (c.faction === 'cosmic' ? 'EX ASTRIS TENEBRAE' : (c.faction === 'trier' ? 'CIRCULUS INEVITABILIS' : (c.faction === 'church' ? 'LUX ET UMBRA' : 'SUPER NEBULAM GRISEAM')));
    // 彩绘玻璃放射光线与星象刻度
    const rays = [0,30,60,90,120,150,180,210,240,270,300,330].map(a =>
      `<line x1="150" y1="162" x2="150" y2="54" stroke="${color}" stroke-opacity="0.11" stroke-width="1.1" transform="rotate(${a} 150 162)"/>`
    ).join('');
    const ticks = Array.from({ length: 24 }, (_, i) => {
      const a = i * 15;
      const len = i % 3 === 0 ? 8 : 4;
      return `<line x1="150" y1="${162 - 90}" x2="150" y2="${162 - 90 + len}" stroke="${color}" stroke-opacity="${i % 3 === 0 ? 0.58 : 0.28}" stroke-width="1" transform="rotate(${a} 150 162)"/>`;
    }).join('');
    const nameFontSize = c.name.length > 12 ? 12.5 : (c.name.length > 9 ? 15.5 : (c.name.length > 6 ? 18.5 : 22));
    return `
      <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safeName}">
        <defs>
          <radialGradient id="tg-${c.id}" cx="50%" cy="38%" r="68%">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.38"/>
            <stop offset="52%" stop-color="${bgDark}" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#06070a" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="300" height="400" fill="url(#tg-${c.id})"/>
        ${rays}
        <!-- 维多利亚铜版画双层框与四角雕花 -->
        <rect x="10" y="10" width="280" height="380" rx="11" fill="none" stroke="${color}" stroke-opacity="0.68" stroke-width="1.6"/>
        <rect x="18" y="18" width="264" height="364" rx="7" fill="none" stroke="${color}" stroke-opacity="0.34" stroke-width="0.95"/>
        <path d="M18,46 L46,18 M282,46 L254,18 M18,354 L46,382 M282,354 L254,382" stroke="${color}" stroke-opacity="0.65" stroke-width="1.2"/>
        <circle cx="24" cy="24" r="3" fill="${color}" fill-opacity="0.8"/><circle cx="276" cy="24" r="3" fill="${color}" fill-opacity="0.8"/>
        <circle cx="24" cy="376" r="3" fill="${color}" fill-opacity="0.8"/><circle cx="276" cy="376" r="3" fill="${color}" fill-opacity="0.8"/>
        <!-- 顶部罗马数字铭牌 -->
        <path d="M108,22 L192,22 L182,42 L118,42 Z" fill="${bgDark}" stroke="${color}" stroke-opacity="0.6" stroke-width="1"/>
        <text x="150" y="36" text-anchor="middle" fill="${color}" font-family="Cinzel, Georgia, serif" font-size="13" font-weight="700" letter-spacing="2">${numeral}</text>
        <!-- 星象刻度外环 -->
        <circle cx="150" cy="162" r="92" fill="none" stroke="${color}" stroke-opacity="0.28" stroke-width="1.1"/>
        ${ticks}
        <circle cx="150" cy="162" r="76" fill="none" stroke="${color}" stroke-opacity="0.54" stroke-width="1.4"/>
        <circle cx="150" cy="162" r="59" fill="none" stroke="${color}" stroke-opacity="0.25" stroke-width="0.9" stroke-dasharray="3 4"/>
        <!-- 途径专属铜版徽记 -->
        ${getPathwayEmblem(c.pathway, color)}
        <text x="32" y="60" fill="${color}" fill-opacity="0.72" font-size="13">${glyph}</text>
        <text x="256" y="60" fill="${color}" fill-opacity="0.72" font-size="13">${glyph}</text>
        <!-- 拉丁铭文丝带 -->
        <text x="150" y="272" text-anchor="middle" fill="${color}" font-family="Cinzel, Georgia, serif" font-size="8.8" opacity="0.76" letter-spacing="1.8">${latinSub}</text>
        <path d="M46,284 L254,284" stroke="${color}" stroke-opacity="0.45" stroke-width="1"/>
        <!-- 底部人物与塔罗铭牌 -->
        <rect x="34" y="294" width="232" height="72" rx="6" fill="rgba(0,0,0,0.38)" stroke="${color}" stroke-opacity="0.42" stroke-width="1"/>
        <text x="150" y="325" text-anchor="middle" fill="#f6ecdc" font-family="Noto Serif SC, serif" font-size="${nameFontSize}" font-weight="700">${safeName}</text>
        <text x="150" y="350" text-anchor="middle" fill="${color}" font-family="Cinzel, Noto Serif SC, serif" font-size="11.5" letter-spacing="1.4" opacity="0.94">${safeTarot}</text>
      </svg>`;
  }

  function renderPortraitHTML(c) {
    if (GENERATED_ART.has(c.id)) {
      return `<img src="${c.portrait}" alt="${c.name}" loading="lazy" />`;
    }
    return makeTarotCrestSVG(c);
  }

  // ============================================================
  // 主题、剧透、灵性值控制
  // ============================================================
  const THEME_ORDER = ['book1', 'book2', 'sefirah', 'forsaken'];
  const THEME_LABELS = {
    book1: '雾都黑金',
    book2: '特里尔绯红',
    sefirah: '源堡银白',
    forsaken: '白银雷暴'
  };

  function applyTheme(t) {
    const valid = THEME_LABELS[t] ? t : 'book1';
    state.theme = valid;
    document.documentElement.setAttribute('data-theme', valid);
    localStorage.setItem('lotm_theme', valid);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = THEME_LABELS[valid];
    }
    if (window.GothicAudio && window.GothicAudio.playTrackById) {
      const trackMap = {
        book1: 'night7',
        book2: 'v2_trier_opera',
        sefirah: 'grayfog',
        forsaken: 'silvercity'
      };
      window.GothicAudio.playTrackById(trackMap[valid] || 'night7');
    }
  }

  function updateSanity(delta, reason) {
    state.sanity = Math.max(12, Math.min(100, state.sanity + delta));
    const fill = document.getElementById('sanityFill');
    const num = document.getElementById('sanityNum');
    if (fill) {
      fill.style.width = `${state.sanity}%`;
      fill.classList.toggle('low', state.sanity < 55);
    }
    if (num) num.textContent = String(state.sanity);
    document.body.classList.toggle('corrupted', state.sanity < 65);
    if (delta < 0) spawnWhisper(reason || WHISPER_TEXTS[Math.floor(Math.random() * WHISPER_TEXTS.length)]);
  }

  function spawnWhisper(text) {
    const layer = document.getElementById('whisperLayer');
    if (!layer) return;
    while (layer.children.length >= 3) {
      layer.firstChild.remove();
    }
    const el = document.createElement('div');
    el.className = 'whisper-float';
    el.textContent = text;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  function addScore(pts) {
    state.score += pts;
    localStorage.setItem('lotm_score', String(state.score));
    const el = document.getElementById('gameScoreTotal');
    if (el) el.textContent = String(state.score);
  }

  function unlockCharacter(id) {
    if (!state.unlocked.has(id)) {
      state.unlocked.add(id);
      localStorage.setItem('lotm_unlocked', JSON.stringify([...state.unlocked]));
      updateGlobalStats();
      window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'unlock', charId: id, xp: 18 } }));
    }
  }

  function updateGlobalStats() {
    document.getElementById('statChars').textContent = String(CHARS.length);
    document.getElementById('statRels').textContent = String(RELS.length);
    document.getElementById('statUnlocked').textContent = `${state.unlocked.size}/${CHARS.length}`;
    document.getElementById('galleryUnlockedCount').textContent = `${state.unlocked.size} / ${CHARS.length}`;
    document.getElementById('gameScoreTotal').textContent = String(state.score);
  }

  // ============================================================
  // 初始化下拉筛选
  // ============================================================
  function populateFactionSelect(selectId) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    Object.values(FACTIONS).forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.name;
      sel.appendChild(opt);
    });
  }

  // ============================================================
  // 视图切换
  // ============================================================
  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.nav-tab[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    document.querySelectorAll('.view-panel').forEach(p => p.classList.toggle('active', p.id === `view-${viewName}`));
    if (viewName === 'map') renderWorldMap();
    if (viewName === 'table') { renderBronzeTable(); renderDisguises(); renderMemes(); renderOrgs(); }
    if (viewName === 'chronicles') renderChronicles();
    if (viewName === 'paths') renderTimeline();
    if (viewName === 'atlas') renderAtlas();
    if (viewName === 'gallery') renderGallery();
    if (viewName === 'graph') applyGraphFilters();
    if (window.GothicAudio && window.GothicAudio.playTrackById) {
      const sceneMap = {
        table: 'grayfog',
        map: 'pirate',
        chronicles: 'fool_apotheosis',
        career: 'evernight_lullaby',
        mirror: 'v2_mirror_city'
      };
      if (sceneMap[viewName]) window.GothicAudio.playTrackById(sceneMap[viewName]);
    }
    window.dispatchEvent(new CustomEvent('lotm:viewchange', { detail: { viewName } }));
  }

  // ============================================================
  // 视图一：交互式星图（分环星座布局 + 可拖拽 + 缩放平移）
  // ============================================================
  const GRAPH_W = 1200;
  const GRAPH_H = 1200;
  const CX = GRAPH_W / 2;
  const CY = GRAPH_H / 2;
  let simNodes = [];
  let nodeEls = new Map();
  let edgeEls = [];
  let labelEls = [];
  let draggingNode = null;
  let panning = false;
  let panStart = { x: 0, y: 0 };

  function computeInitialPositions() {
    // 1:1 宽敞方形星象布局：克莱恩偏左中、卢米安偏右中，四大外围阵营舒展环绕
    const positions = {};
    const groupOffsets = {
      tarot:  { cx: 415, cy: 595, rx: 230, ry: 235, startAngle: -Math.PI / 2 },
      trier:  { cx: 790, cy: 605, rx: 205, ry: 215, startAngle: -Math.PI / 2 },
      tingen: { cx: 142, cy: 600, rx: 70,  ry: 345, startAngle: -Math.PI / 2 },
      legend: { cx: 565, cy: 135, rx: 395, ry: 38,  startAngle: 0 },
      church: { cx: 600, cy: 1025, rx: 410, ry: 36, startAngle: 0 },
      cosmic: { cx: 1072, cy: 600, rx: 68, ry: 335, startAngle: -Math.PI / 2 }
    };

    const grouped = {};
    CHARS.forEach(c => {
      if (!grouped[c.faction]) grouped[c.faction] = [];
      grouped[c.faction].push(c);
    });

    Object.entries(grouped).forEach(([faction, list]) => {
      const cfg = groupOffsets[faction];
      list.forEach((c, idx) => {
        if (c.id === 'klein') {
          positions[c.id] = { x: 415, y: 595 };
          return;
        }
        if (c.id === 'lumian') {
          positions[c.id] = { x: 790, y: 605 };
          return;
        }
        if (faction === 'legend') {
          // 顶部大帝/古神/天使多节点改为 3 行交错排布，彻底避开右上角雷达图
          const cols = Math.ceil(list.length / 3);
          const row = idx % 3;
          const col = Math.floor(idx / 3);
          const t = cols <= 1 ? 0.5 : col / (cols - 1);
          const xMin = row === 0 ? 195 : 135;
          const xMax = row === 0 ? 945 : 955;
          positions[c.id] = {
            x: xMin + t * (xMax - xMin),
            y: 88 + row * 68
          };
          return;
        }
        if (faction === 'church') {
          const t = list.length === 1 ? 0.5 : idx / (list.length - 1);
          const stagger = idx % 2 === 0 ? -36 : 36;
          positions[c.id] = {
            x: cfg.cx - cfg.rx + t * cfg.rx * 2,
            y: cfg.cy + stagger
          };
          return;
        }
        if (faction === 'tingen') {
          // 100 人满编防拥挤：廷根与盟友采用 3 列交错排布
          const rows = Math.ceil(list.length / 3);
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const t = rows <= 1 ? 0.5 : row / (rows - 1);
          positions[c.id] = {
            x: 78 + col * 58,
            y: 235 + t * 735 + (col === 1 ? 22 : 0)
          };
          return;
        }
        if (faction === 'cosmic') {
          // 100 人满编防拥挤：星空外神与古神采用 3 列交错排布
          const rows = Math.ceil(list.length / 3);
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const t = rows <= 1 ? 0.5 : row / (rows - 1);
          positions[c.id] = {
            x: 998 + col * 60,
            y: 235 + t * 735 + (col === 1 ? 22 : 0)
          };
          return;
        }
        const angle = cfg.startAngle + (idx / list.length) * Math.PI * 2;
        positions[c.id] = {
          x: cfg.cx + Math.cos(angle) * cfg.rx,
          y: cfg.cy + Math.sin(angle) * cfg.ry
        };
      });
    });

    simNodes = CHARS.map(c => ({
      ...c,
      x: (positions[c.id] && positions[c.id].x) || CX + (Math.random() - 0.5) * 400,
      y: (positions[c.id] && positions[c.id].y) || CY + (Math.random() - 0.5) * 400,
      r: (c.id === 'klein' || c.id === 'lumian') ? 26 : (c.faction === 'cosmic' || c.faction === 'church' ? 19 : 16)
    }));
    relaxLayout(42, false);
  }

  // 轻量化力导向防重叠舒展算法
  function relaxLayout(iterations = 55, redraw = true) {
    const padX = 56, padY = 56;
    for (let it = 0; it < iterations; it++) {
      for (let i = 0; i < simNodes.length; i++) {
        for (let j = i + 1; j < simNodes.length; j++) {
          const a = simNodes[i], b = simNodes[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let dist = Math.hypot(dx, dy);
          const minDist = a.r + b.r + 36;
          if (dist < 0.01) { dx = 1; dy = 0.2; dist = 1.02; }
          if (dist < minDist) {
            const push = (minDist - dist) * 0.42;
            const nx = dx / dist, ny = dy / dist;
            if (a.id !== 'klein' && a.id !== 'lumian') { a.x -= nx * push; a.y -= ny * push; }
            if (b.id !== 'klein' && b.id !== 'lumian') { b.x += nx * push; b.y += ny * push; }
          }
        }
      }
      simNodes.forEach(n => {
        n.x = Math.max(padX, Math.min(GRAPH_W - padX, n.x));
        n.y = Math.max(padY, Math.min(GRAPH_H - padY, n.y));
      });
    }
    if (redraw) {
      simNodes.forEach(n => {
        const g = nodeEls.get(n.id);
        if (g) g.setAttribute('transform', `translate(${n.x},${n.y})`);
      });
      edgeEls.forEach(({ rel, line, lbl }) => {
        const a = simNodes.find(x => x.id === rel.from);
        const b = simNodes.find(x => x.id === rel.to);
        if (!a || !b) return;
        line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
        line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
        lbl.setAttribute('x', (a.x + b.x) / 2); lbl.setAttribute('y', (a.y + b.y) / 2 - 4);
      });
      renderClusterNebulas();
      renderMinimap();
    }
  }

  function renderClusterChips() {
    const bar = document.getElementById('clusterChips');
    if (!bar) return;
    const counts = {};
    CHARS.forEach(c => counts[c.faction] = (counts[c.faction] || 0) + 1);
    bar.innerHTML = `<span style="font-size:0.74rem;color:var(--text-muted);margin-right:4px;">阵营聚落：</span>` +
      Object.values(FACTIONS).map(f => {
        const col = state.collapsedFactions.has(f.id);
        return `<button class="cluster-chip ${col ? 'collapsed' : ''}" data-cfac="${f.id}">
          <span class="cluster-dot" style="background:${f.color}"></span>
          <span>${f.name} (${counts[f.id] || 0})${col ? ' · 已折' : ''}</span>
        </button>`;
      }).join('') +
      `<button class="btn-ghost" id="expandAllClustersBtn" style="padding:3px 9px;font-size:0.72rem;margin-left:auto;">全部展开</button>`;

    bar.querySelectorAll('[data-cfac]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.cfac;
        if (state.collapsedFactions.has(fid)) state.collapsedFactions.delete(fid);
        else state.collapsedFactions.add(fid);
        renderClusterChips();
        applyGraphFilters();
      });
    });
    const exp = document.getElementById('expandAllClustersBtn');
    if (exp) exp.addEventListener('click', () => {
      state.collapsedFactions.clear();
      renderClusterChips();
      applyGraphFilters();
    });
  }

  function renderClusterNebulas() {
    const nodeLayer = document.getElementById('nodeLayer');
    if (!nodeLayer) return;
    nodeLayer.querySelectorAll('.cluster-nebula').forEach(el => el.remove());
    state.collapsedFactions.forEach(fid => {
      const f = FACTIONS[fid];
      const members = simNodes.filter(n => n.faction === fid && (state.era === 'all' || n.books.includes(Number(state.era))));
      if (!f || !members.length) return;
      const mx = members.reduce((s, n) => s + n.x, 0) / members.length;
      const my = members.reduce((s, n) => s + n.y, 0) / members.length;
      const g = svgEl('g', { class: 'cluster-nebula', transform: `translate(${mx},${my})` });
      g.appendChild(svgEl('circle', { r: 44, fill: f.color, opacity: 0.16 }));
      g.appendChild(svgEl('circle', { r: 32, fill: '#12151f', stroke: f.color, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }));
      const t1 = svgEl('text', { y: -2, 'text-anchor': 'middle', fill: f.color, 'font-size': 11, 'font-weight': 700 });
      t1.textContent = f.name.split(' · ')[0];
      const t2 = svgEl('text', { y: 15, 'text-anchor': 'middle', fill: '#f5eadb', 'font-size': 10 });
      t2.textContent = `${members.length} 人 · 展开`;
      g.appendChild(t1); g.appendChild(t2);
      g.addEventListener('click', () => {
        state.collapsedFactions.delete(fid);
        renderClusterChips();
        applyGraphFilters();
      });
      nodeLayer.appendChild(g);
    });
  }

  function renderMinimap() {
    const mm = document.getElementById('graphMinimap');
    if (!mm) return;
    mm.innerHTML = '';
    simNodes.forEach(n => {
      const vis = nodeEls.get(n.id)?.style.display !== 'none';
      if (!vis) return;
      mm.appendChild(svgEl('circle', {
        cx: n.x, cy: n.y,
        r: (n.id === 'klein' || n.id === 'lumian') ? 16 : 9,
        fill: getFactionColor(n.faction), opacity: 0.85
      }));
    });
    const vx = -state.panX / state.zoom;
    const vy = -state.panY / state.zoom;
    const vw = GRAPH_W / state.zoom;
    const vh = GRAPH_H / state.zoom;
    mm.appendChild(svgEl('rect', {
      x: vx, y: vy, width: vw, height: vh,
      fill: 'rgba(212,175,55,0.08)', stroke: '#f1d176', 'stroke-width': 6
    }));
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function renderGraphLegend() {
    const leg = document.getElementById('graphLegend');
    leg.innerHTML = '';
    Object.values(REL_TYPES).forEach(rt => {
      const item = document.createElement('div');
      item.className = 'legend-item';
      item.innerHTML = `<span class="legend-line" style="border-color:${rt.color}; border-top-style:${rt.dash ? 'dashed' : 'solid'}"></span><span>${rt.label}</span>`;
      item.addEventListener('click', () => {
        if (state.hiddenRelTypes.has(rt.id)) state.hiddenRelTypes.delete(rt.id);
        else state.hiddenRelTypes.add(rt.id);
        item.classList.toggle('dim', state.hiddenRelTypes.has(rt.id));
        applyGraphFilters();
      });
      leg.appendChild(item);
    });
  }

  function drawGraph() {
    const bgRings = document.getElementById('bgRings');
    const edgeLayer = document.getElementById('edgeLayer');
    const labelLayer = document.getElementById('edgeLabelLayer');
    const nodeLayer = document.getElementById('nodeLayer');
    bgRings.innerHTML = '';
    edgeLayer.innerHTML = '';
    labelLayer.innerHTML = '';
    nodeLayer.innerHTML = '';
    nodeEls.clear();
    edgeEls = [];
    labelEls = [];

    // 背景星轨（1:1 同心圆星象）
    [220, 385, 535].forEach((r, i) => {
      bgRings.appendChild(svgEl('circle', {
        cx: CX, cy: CY, r,
        fill: 'none',
        stroke: 'rgba(212,175,55,0.09)',
        'stroke-dasharray': i === 1 ? '4 6' : ''
      }));
    });
    const t1 = svgEl('text', { x: 415, y: 330, 'text-anchor': 'middle', fill: 'rgba(212,175,55,0.34)', 'font-size': 13, 'letter-spacing': 3 });
    t1.textContent = 'TAROT CLUB · 塔罗会';
    const t2 = svgEl('text', { x: 790, y: 365, 'text-anchor': 'middle', fill: 'rgba(224,82,99,0.36)', 'font-size': 13, 'letter-spacing': 3 });
    t2.textContent = 'TRIER CREW · 特里尔小队';
    bgRings.appendChild(t1);
    bgRings.appendChild(t2);

    const nodeMap = Object.fromEntries(simNodes.map(n => [n.id, n]));

    // 绘制连线
    RELS.forEach(rel => {
      const a = nodeMap[rel.from];
      const b = nodeMap[rel.to];
      if (!a || !b) return;
      const rt = REL_TYPES[rel.type] || REL_TYPES.bond;
      const line = svgEl('line', {
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        stroke: rt.color,
        'stroke-width': 1.35,
        'stroke-opacity': 0.42,
        'stroke-dasharray': rt.dash,
        class: 'edge-line'
      });
      edgeLayer.appendChild(line);

      const lbl = svgEl('text', {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2 - 4,
        'text-anchor': 'middle',
        class: 'edge-label'
      });
      lbl.textContent = rel.label;
      labelLayer.appendChild(lbl);

      edgeEls.push({ rel, line, lbl });
    });

    // 绘制节点
    simNodes.forEach(n => {
      const fColor = getFactionColor(n.faction);
      const g = svgEl('g', {
        transform: `translate(${n.x},${n.y})`,
        class: 'node-group',
        'data-id': n.id
      });

      // 外光环
      g.appendChild(svgEl('circle', {
        r: n.r + 6,
        fill: fColor,
        opacity: (n.id === 'klein' || n.id === 'lumian') ? 0.22 : 0.1
      }));

      // 四级神性位格视觉分层（支柱/旧日、真神/古神、天使、凡人）
      const tier = getDivineTier(n);
      g.classList.add(`tier-node-${tier}`);
      if (tier === 'pillar') {
        g.appendChild(svgEl('circle', {
          r: n.r + 14, fill: 'none', stroke: '#c084fc',
          'stroke-opacity': 0.72, 'stroke-width': 1.5, 'stroke-dasharray': '7 4',
          class: 'deity-orbit-reverse'
        }));
        g.appendChild(svgEl('circle', {
          r: n.r + 9, fill: 'none', stroke: '#f4c95d',
          'stroke-opacity': 0.82, 'stroke-width': 1.4, 'stroke-dasharray': '4 3',
          class: 'deity-orbit-ring'
        }));
        const crown = svgEl('text', {
          y: -(n.r + 12), 'text-anchor': 'middle', 'font-size': 12, class: 'node-crown'
        });
        crown.textContent = '👑';
        g.appendChild(crown);
      } else if (tier === 'god') {
        g.appendChild(svgEl('circle', {
          r: n.r + 10, fill: 'none', stroke: '#e5c158',
          'stroke-opacity': 0.68, 'stroke-width': 1.35, 'stroke-dasharray': '5 4',
          class: 'deity-orbit-ring'
        }));
      } else if (tier === 'angel') {
        g.appendChild(svgEl('circle', {
          r: n.r + 7, fill: 'none', stroke: '#93c5fd',
          'stroke-opacity': 0.56, 'stroke-width': 1.15,
          class: 'angel-halo'
        }));
      }
      // 陨落角色淡灰纪念外环
      if (n.status === 'fallen') {
        g.appendChild(svgEl('circle', {
          r: n.r + 4.5,
          fill: 'none',
          stroke: 'rgba(210,210,220,0.45)',
          'stroke-width': 1,
          'stroke-dasharray': '2 3'
        }));
      }

      // 神性阶位光环（支柱紫金旋转星环 / 真神鎏金日轮 / 天使银辉翼环）
      const nTier = getDivineTier(n);
      if (nTier === 'pillar') {
        g.appendChild(svgEl('circle', {
          r: n.r + 6.5,
          fill: 'none',
          stroke: '#c084fc',
          'stroke-width': 1.5,
          'stroke-dasharray': '5 3',
          'stroke-opacity': 0.82,
          class: 'graph-halo-pillar'
        }));
        g.appendChild(svgEl('circle', {
          r: n.r + 3.5,
          fill: 'none',
          stroke: '#f5c876',
          'stroke-width': 1.1,
          'stroke-opacity': 0.72
        }));
      } else if (nTier === 'god' || nTier === 'truegod') {
        g.appendChild(svgEl('circle', {
          r: n.r + 5.2,
          fill: 'none',
          stroke: '#f5c876',
          'stroke-width': 1.4,
          'stroke-dasharray': '8 4',
          'stroke-opacity': 0.78,
          class: 'graph-halo-truegod'
        }));
      } else if (nTier === 'angel') {
        g.appendChild(svgEl('circle', {
          r: n.r + 4.2,
          fill: 'none',
          stroke: '#93c5fd',
          'stroke-width': 1.15,
          'stroke-dasharray': '3 3',
          'stroke-opacity': 0.65
        }));
      }

      // 主圆
      g.appendChild(svgEl('circle', {
        r: n.r,
        fill: '#111620',
        stroke: nTier === 'pillar' ? '#e9d5ff' : ((nTier === 'god' || nTier === 'truegod') ? '#fde68a' : fColor),
        'stroke-width': (n.id === 'klein' || n.id === 'lumian' || nTier === 'pillar') ? 2.8 : 2.0
      }));

      // 如果有已生成油画，裁剪成圆形头像；否则显示首字
      if (GENERATED_ART.has(n.id)) {
        const clipId = `clip-${n.id}`;
        const clip = svgEl('clipPath', { id: clipId });
        clip.appendChild(svgEl('circle', { r: n.r - 1.5 }));
        g.appendChild(clip);
        const img = svgEl('image', {
          href: n.portrait,
          x: -(n.r - 1.5),
          y: -(n.r - 1.5),
          width: (n.r - 1.5) * 2,
          height: (n.r - 1.5) * 2,
          preserveAspectRatio: 'xMidYMid slice',
          'clip-path': `url(#${clipId})`
        });
        g.appendChild(img);
      } else {
        const txt = svgEl('text', {
          y: 5,
          'text-anchor': 'middle',
          fill: fColor,
          'font-size': (n.id === 'klein' || n.id === 'lumian') ? 16 : 13,
          'font-weight': 700
        });
        txt.textContent = n.name.slice(0, 1);
        g.appendChild(txt);
      }

      // 第二部新增小标记
      if (n.books.length === 1 && n.books[0] === 2) {
        g.appendChild(svgEl('circle', { cx: n.r - 2, cy: -(n.r - 2), r: 4.2, fill: '#e05263', stroke: '#fff', 'stroke-width': 0.8 }));
      }

      // 姓名标签
      const nameTxt = svgEl('text', {
        y: n.r + 14,
        'text-anchor': 'middle',
        fill: '#f0e6d2',
        'font-size': (n.id === 'klein' || n.id === 'lumian') ? 13 : 11,
        'font-weight': (n.id === 'klein' || n.id === 'lumian') ? 700 : 400
      });
      nameTxt.textContent = n.name.split('（')[0].split('·')[0];
      g.appendChild(nameTxt);

      // 交互事件
      g.addEventListener('pointerenter', e => handleNodeHover(n, e));
      g.addEventListener('pointermove', e => moveTooltip(e));
      g.addEventListener('pointerleave', () => handleNodeLeave());
      g.addEventListener('pointerdown', e => startDragNode(n, e));

      nodeLayer.appendChild(g);
      nodeEls.set(n.id, g);
    });

    updateViewportTransform();
    applyGraphFilters();
  }

  function updateConnectedEdges(nodeId) {
    const n = simNodes.find(x => x.id === nodeId);
    if (!n) return;
    edgeEls.forEach(({ rel, line, lbl }) => {
      if (rel.from === nodeId) {
        line.setAttribute('x1', n.x);
        line.setAttribute('y1', n.y);
      }
      if (rel.to === nodeId) {
        line.setAttribute('x2', n.x);
        line.setAttribute('y2', n.y);
      }
      if (rel.from === nodeId || rel.to === nodeId) {
        const x1 = Number(line.getAttribute('x1'));
        const y1 = Number(line.getAttribute('y1'));
        const x2 = Number(line.getAttribute('x2'));
        const y2 = Number(line.getAttribute('y2'));
        lbl.setAttribute('x', (x1 + x2) / 2);
        lbl.setAttribute('y', (y1 + y2) / 2 - 4);
      }
    });
  }

  function applyGraphFilters() {
    const q = state.search.trim().toLowerCase();
    const visibleIds = new Set();
    simNodes.forEach(n => {
      const eraOk = state.era === 'all' || n.books.includes(Number(state.era));
      const facOk = state.faction === 'all' || n.faction === state.faction;
      const collapsed = state.collapsedFactions.has(n.faction) && !q;
      const qOk = !q || [n.name, n.en, n.alias, n.pathway, n.tarot].join(' ').toLowerCase().includes(q);
      const isVisible = eraOk && facOk && qOk && !collapsed;
      if (isVisible) visibleIds.add(n.id);
      const el = nodeEls.get(n.id);
      if (el) el.style.display = isVisible ? '' : 'none';
    });

    edgeEls.forEach(({ rel, line, lbl }) => {
      const eraOk = state.era === 'all' || rel.books.includes(Number(state.era));
      const relOk = !state.hiddenRelTypes.has(rel.type);
      const show = eraOk && relOk && visibleIds.has(rel.from) && visibleIds.has(rel.to);
      line.style.display = show ? '' : 'none';
      lbl.style.display = show ? '' : 'none';
    });
    renderClusterNebulas();
    renderMinimap();
  }

  function handleNodeHover(node, e) {
    state.hoveredCharId = node.id;
    const neighbors = new Set([node.id]);
    edgeEls.forEach(({ rel, line, lbl }) => {
      const connected = rel.from === node.id || rel.to === node.id;
      line.classList.toggle('highlighted', connected);
      line.classList.toggle('dimmed', !connected);
      lbl.classList.toggle('show', connected);
      if (connected) {
        neighbors.add(rel.from);
        neighbors.add(rel.to);
      }
    });
    nodeEls.forEach((el, id) => {
      el.classList.toggle('dimmed', !neighbors.has(id));
    });

    const tt = document.getElementById('graphTooltip');
    tt.querySelector('.tt-name').textContent = `${node.name} · ${node.tarot}`;
    const role = (node.eraRole[state.era] || node.eraRole[2] || node.eraRole[1] || '');
    tt.querySelector('.tt-sub').textContent = `${node.pathway} ｜ ${role}`;
    tt.classList.add('show');
    moveTooltip(e);
  }

  function moveTooltip(e) {
    const wrap = document.getElementById('graphWrap').getBoundingClientRect();
    const tt = document.getElementById('graphTooltip');
    const x = Math.min(wrap.width - 250, Math.max(12, e.clientX - wrap.left + 16));
    const y = Math.min(wrap.height - 90, Math.max(12, e.clientY - wrap.top + 14));
    tt.style.left = `${x}px`;
    tt.style.top = `${y}px`;
  }

  function handleNodeLeave() {
    state.hoveredCharId = null;
    edgeEls.forEach(({ line, lbl }) => {
      line.classList.remove('highlighted', 'dimmed');
      lbl.classList.remove('show');
    });
    nodeEls.forEach(el => el.classList.remove('dimmed'));
    document.getElementById('graphTooltip').classList.remove('show');
  }

  function updateViewportTransform() {
    const vp = document.getElementById('viewport');
    vp.setAttribute('transform', `translate(${state.panX},${state.panY}) scale(${state.zoom})`);
    renderMinimap();
  }

  function clientToSvg(e) {
    const svg = document.getElementById('graphSvg');
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const inv = svg.getScreenCTM().inverse();
    const p = pt.matrixTransform(inv);
    return { x: (p.x - state.panX) / state.zoom, y: (p.y - state.panY) / state.zoom };
  }

  let dragStartPos = { x: 0, y: 0 };
  let didDragMove = false;

  function startDragNode(node, e) {
    e.stopPropagation();
    draggingNode = node;
    didDragMove = false;
    dragStartPos = { x: e.clientX, y: e.clientY };
  }

  function bindGraphEvents() {
    const svg = document.getElementById('graphSvg');
    svg.addEventListener('pointerdown', e => {
      if (e.target === svg || e.target.closest('#bgRings')) {
        panning = true;
        panStart = { x: e.clientX - state.panX, y: e.clientY - state.panY };
      }
    });
    window.addEventListener('pointermove', e => {
      if (draggingNode) {
        if (Math.hypot(e.clientX - dragStartPos.x, e.clientY - dragStartPos.y) > 4) didDragMove = true;
        const p = clientToSvg(e);
        draggingNode.x = p.x;
        draggingNode.y = p.y;
        const g = nodeEls.get(draggingNode.id);
        if (g) g.setAttribute('transform', `translate(${p.x},${p.y})`);
        updateConnectedEdges(draggingNode.id);
      } else if (panning) {
        state.panX = e.clientX - panStart.x;
        state.panY = e.clientY - panStart.y;
        updateViewportTransform();
      }
    });
    window.addEventListener('pointerup', () => {
      if (draggingNode && !didDragMove) {
        openDrawer(draggingNode.id);
      }
      draggingNode = null;
      panning = false;
    });

    svg.addEventListener('wheel', e => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      state.zoom = Math.max(0.45, Math.min(2.6, state.zoom * delta));
      updateViewportTransform();
    }, { passive: false });

    document.getElementById('zoomInBtn').addEventListener('click', () => {
      state.zoom = Math.min(2.6, state.zoom * 1.18);
      updateViewportTransform();
    });
    document.getElementById('zoomOutBtn').addEventListener('click', () => {
      state.zoom = Math.max(0.45, state.zoom * 0.85);
      updateViewportTransform();
    });
    document.getElementById('zoomResetBtn').addEventListener('click', () => {
      state.zoom = 1; state.panX = 0; state.panY = 0;
      updateViewportTransform();
    });
    document.getElementById('resetLayoutBtn').addEventListener('click', () => {
      computeInitialPositions();
      state.zoom = 1; state.panX = 0; state.panY = 0;
      drawGraph();
    });
  }

  // ============================================================
  // 人物详情滑出抽屉
  // ============================================================
  function openDrawer(charId) {
    const c = CHAR_MAP[charId];
    if (!c) return;
    state.selectedCharId = charId;
    window.dispatchEvent(new CustomEvent('lotm:charopen', { detail: { id: charId } }));

    // 音效联动
    if (window.GothicAudio) {
      if (c.danger >= 3 && window.GothicAudio.playTrackById) window.GothicAudio.playTrackById('v3_mgod_gaze');
      if (window.GothicAudio.playDrawerSlide) window.GothicAudio.playDrawerSlide(true);
      if (c.danger >= 2) window.GothicAudio.playCosmicBell();
    }

    // 浏览外神或高危存在时触发灵性下降与低语
    if (c.danger >= 2) {
      updateSanity(-c.danger * 6, c.quote);
    }
    window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'read_char', charId: c.id, xp: 6 } }));

    const isFav = state.favorites.has(c.id);
    const savedNote = state.notes[c.id] || '';

    const f = FACTIONS[c.faction];
    const st = STATUS_LABELS[c.status] || { label: c.status, cls: '' };
    const hideStatus = state.spoilerHide && c.statusSpoiler;
    const hideEnding = state.spoilerHide;

    const connected = RELS.filter(r => r.from === c.id || r.to === c.id).map(r => {
      const otherId = r.from === c.id ? r.to : r.from;
      const other = CHAR_MAP[otherId];
      if (!other) return '';
      const rt = REL_TYPES[r.type] || REL_TYPES.bond;
      return `<button class="rel-chip" data-open="${other.id}" style="border-left: 3px solid ${rt.color}">
        <strong>${other.name.split('（')[0]}</strong>
        <span style="color:var(--text-muted)">${r.label}</span>
      </button>`;
    }).join('');

    const stepsHTML = (c.progression || []).map(p => {
      const mask = state.spoilerHide && p.spoiler ? 'spoiler-masked' : '';
      return `<div class="path-step">
        <div class="step-top">
          <span class="step-era">${p.era}</span>
          <span class="step-seq">${p.seq}</span>
          ${p.spoiler && state.spoilerHide ? '<span class="spoiler-note">防剧透 · 点击揭晓</span>' : ''}
        </div>
        <div class="step-title ${mask}">${p.title}</div>
        <div class="step-event ${mask}">${p.event}</div>
      </div>`;
    }).join('');

    const tierKey = getDivineTier(c);
    const tierInfo = TIER_META[tierKey] || TIER_META.mortal;
    const tierBannerHTML = tierKey !== 'mortal'
      ? `<div class="drawer-tier-banner tier-${tierKey}">
           <strong>${tierInfo.label}</strong>
           <span>${tierInfo.sub}</span>
         </div>`
      : '';

    const drawerContent = document.getElementById('drawerContent');
    drawerContent.innerHTML = `
      ${tierBannerHTML}
      <div class="drawer-hero">
        <div class="drawer-portrait">${renderPortraitHTML(c)}</div>
        <div>
          <h2>${c.name}</h2>
          <div class="drawer-en">${c.en}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <span class="mini-tag">${c.tarot}</span>
            <span class="mini-tag" style="border-color:${f.color};color:${f.color}">${f.name}</span>
            <span class="status-pill ${st.cls} ${hideStatus ? 'spoiler-masked' : ''}">${st.label}</span>
            <button class="fav-btn ${isFav ? 'active' : ''}" id="drawerFavBtn">${isFav ? '★ 已收藏' : '☆ 收藏'}</button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;">
            <div><strong>别名：</strong>${c.alias}</div>
            <div><strong>途径：</strong>${c.pathway}</div>
            <div><strong>当前位阶：</strong><span class="${hideStatus ? 'spoiler-masked' : ''}">${c.seqCurrent}</span></div>
            <div><strong>登场卷数：</strong>${c.books.map(b => b === 1 ? '第一部《诡秘之主》' : '第二部《宿命之环》').join(' / ')}</div>
          </div>
        </div>
      </div>

      <blockquote class="drawer-quote">${c.quote}</blockquote>

      <div class="drawer-block">
        <h4>人物小传</h4>
        <p>${c.bio}</p>
      </div>

      <div class="drawer-block">
        <h4>双部结局与身份真相 ${hideEnding ? '<span class="spoiler-note">防剧透 · 点击下方揭晓</span>' : ''}</h4>
        <p class="${hideEnding ? 'spoiler-masked' : ''}">${c.endingSpoiler}</p>
      </div>

      <div class="drawer-block">
        <h4>发展路径与晋升时间线</h4>
        <div class="path-steps">${stepsHTML}</div>
      </div>

      <div class="drawer-block">
        <h4>关键因果关联 (${RELS.filter(r => r.from === c.id || r.to === c.id).length})</h4>
        <div class="rel-chips">${connected || '<span style="color:var(--text-muted)">暂无记录</span>'}</div>
      </div>

      <div class="drawer-block">
        <h4>我的读后笔记（自动保存在本地浏览器）</h4>
        <textarea class="note-area" id="drawerNoteArea" placeholder="记下你对「${c.name.split('（')[0]}」的印象、名场面或吐槽…">${savedNote.replace(/</g, '&lt;')}</textarea>
      </div>
    `;

    const favBtn = document.getElementById('drawerFavBtn');
    if (favBtn) favBtn.addEventListener('click', () => {
      if (state.favorites.has(c.id)) state.favorites.delete(c.id);
      else state.favorites.add(c.id);
      localStorage.setItem('lotm_favorites', JSON.stringify([...state.favorites]));
      const active = state.favorites.has(c.id);
      favBtn.classList.toggle('active', active);
      favBtn.textContent = active ? '★ 已收藏' : '☆ 收藏';
      if (state.view === 'gallery') renderGallery();
    });
    const noteArea = document.getElementById('drawerNoteArea');
    if (noteArea) noteArea.addEventListener('input', () => {
      state.notes[c.id] = noteArea.value;
      localStorage.setItem('lotm_notes', JSON.stringify(state.notes));
    });

    drawerContent.querySelectorAll('.spoiler-masked').forEach(el => {
      el.addEventListener('click', () => el.classList.toggle('revealed'));
    });
    drawerContent.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.open));
    });

    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('charDrawer').classList.add('open');
  }

  function closeDrawer() {
    const wasOpen = document.getElementById('charDrawer').classList.contains('open');
    document.getElementById('drawerBackdrop').classList.remove('open');
    document.getElementById('charDrawer').classList.remove('open');
    if (wasOpen && window.GothicAudio && window.GothicAudio.playDrawerSlide) {
      window.GothicAudio.playDrawerSlide(false);
    }
  }

  // ============================================================
  // 视图二：发展路径时间轴
  // ============================================================
  function renderTimeline() {
    const grid = document.getElementById('timelineGrid');
    const q = (document.getElementById('pathSearch').value || '').trim().toLowerCase();
    const fac = document.getElementById('pathFactionFilter').value;
    const bf = document.getElementById('pathBookFilter').value;

    const list = CHARS.filter(c => {
      const qOk = !q || [c.name, c.pathway, c.alias, c.bio].join(' ').toLowerCase().includes(q);
      const fOk = fac === 'all' || c.faction === fac;
      const bOk = bf === 'all'
        || (bf === '1' && c.books.length === 1 && c.books[0] === 1)
        || (bf === '2' && c.books.length === 1 && c.books[0] === 2)
        || (bf === 'both' && c.books.length === 2);
      return qOk && fOk && bOk;
    });

    grid.innerHTML = list.map(c => {
      const steps = c.progression.map(p => {
        const mask = state.spoilerHide && p.spoiler ? 'spoiler-masked' : '';
        return `<div class="path-step">
          <div class="step-top">
            <span class="step-era">${p.era}</span>
            <span class="step-seq">${p.seq}</span>
          </div>
          <div class="step-title ${mask}">${p.title}</div>
          <div class="step-event ${mask}">${p.event}</div>
        </div>`;
      }).join('');

      return `<article class="path-card">
        <div class="path-head" data-open="${c.id}">
          <div class="mini-portrait">${renderPortraitHTML(c)}</div>
          <div class="path-meta">
            <h3>${c.name} <span class="mini-tag" style="margin-left:6px;">${c.books.length === 2 ? '双部' : `第${c.books[0]}部`}</span></h3>
            <div class="pathway-tag">${c.pathway}</div>
            <div class="pathway-tag" style="color:var(--accent-secondary);margin-top:2px;">${c.eraRole[2] || c.eraRole[1]}</div>
          </div>
        </div>
        <div class="path-steps">${steps}</div>
      </article>`;
    }).join('');

    grid.querySelectorAll('[data-museum]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (window.LOTMEpic && window.LOTMEpic.openMuseum) {
          window.LOTMEpic.openMuseum(btn.dataset.museum);
        }
      });
    });
    grid.querySelectorAll('[data-open]').forEach(el => {
      el.addEventListener('click', () => {
        const cid = el.dataset.open;
        openDrawer(cid);
        window.dispatchEvent(new CustomEvent('lotm:charopen', { detail: { id: cid } }));
      });
    });
    grid.querySelectorAll('.spoiler-masked').forEach(el => {
      el.addEventListener('click', () => el.classList.toggle('revealed'));
    });
  }

  // ============================================================
  // 视图三：塔罗图鉴墙
  // ============================================================
  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    const q = (document.getElementById('gallerySearch').value || '').trim().toLowerCase();
    const fac = document.getElementById('galleryFactionFilter').value;
    const st = document.getElementById('galleryStatusFilter').value;
    const tierSel = document.getElementById('galleryTierFilter');
    const tierVal = tierSel ? tierSel.value : 'all';

    const list = CHARS.filter(c => {
      const qOk = !q || [c.name, c.alias, c.tarot, c.quote, c.bio, c.pathway].join(' ').toLowerCase().includes(q);
      const fOk = fac === 'all' || c.faction === fac;
      const sOk = st === 'all' || c.status === st;
      const tOk = tierVal === 'all' || getDivineTier(c) === tierVal;
      const favOk = !state.galleryOnlyFav || state.favorites.has(c.id);
      return qOk && fOk && sOk && tOk && favOk;
    });

    grid.innerHTML = list.map(c => {
      const unlocked = state.unlocked.has(c.id);
      const stInfo = STATUS_LABELS[c.status] || { label: '', cls: '' };
      const tKey = getDivineTier(c);
      const tInfo = TIER_META[tKey];
      return `<article class="tarot-card tier-${tKey}" data-card-id="${c.id}">
        <div class="tarot-card-inner">
          <div class="tarot-face tarot-face-front" data-open="${c.id}">
            <div class="tarot-frame">
              ${renderPortraitHTML(c)}
              <div class="tarot-badge-top">
                <span class="mini-tag">${c.books.length === 2 ? 'Ⅰ·Ⅱ' : (c.books[0] === 1 ? 'Ⅰ' : 'Ⅱ')}</span>
                ${tInfo.short ? `<span class="tier-pill tier-pill-${tKey}">${tInfo.short}</span>` : ''}
                <span class="status-pill ${stInfo.cls} ${state.spoilerHide && c.statusSpoiler ? 'spoiler-masked' : ''}">${stInfo.label}</span>
              </div>
              <button type="button" class="tarot-flip-btn" data-flip="${c.id}" data-sfx-custom="1" title="3D 翻面查看背面档案">↻ 翻面</button>
              ${unlocked ? '<div class="unlocked-seal" title="已通过猜谜点亮金印">✦</div>' : ''}
            </div>
            <div class="tarot-info">
              <h3>${c.name.split('（')[0]}</h3>
              <div class="tarot-title">${c.tarot}</div>
              <p class="tarot-bio-snippet">${c.bio}</p>
            </div>
          </div>
          <div class="tarot-face tarot-face-back">
            <div>
              <div class="tarot-back-sigil">◎</div>
              <div class="mini-tag">${c.tarot}</div>
              <h3 style="color:var(--accent-bright);margin-top:8px;font-size:1.08rem;">${c.name.split('（')[0]}</h3>
              <div style="font-size:0.74rem;color:var(--text-muted);margin-top:4px;">${c.pathway}</div>
            </div>
            <div style="font-size:0.78rem;color:var(--text-main);line-height:1.65;font-style:italic;padding:10px 6px;border-top:1px dashed var(--border-subtle);border-bottom:1px dashed var(--border-subtle);">
              ${c.quote}
            </div>
            <div style="display:flex;flex-direction:column;gap:7px;">
              <div style="font-size:0.72rem;color:var(--accent-secondary);">${c.seqCurrent}</div>
              <div style="display:flex;gap:6px;justify-content:center;">
                <button class="btn-primary" data-open="${c.id}" style="padding:5px 10px;font-size:0.74rem;">完整档案</button>
                <button type="button" class="btn-ghost" data-museum="${c.id}" data-sfx-custom="1" style="padding:5px 9px;font-size:0.74rem;border-color:rgba(245,200,118,0.45);color:#fef08a;">🏛 鉴赏</button>
                <button type="button" class="btn-ghost" data-flip="${c.id}" data-sfx-custom="1" style="padding:5px 9px;font-size:0.74rem;">↻ 转回</button>
              </div>
            </div>
          </div>
        </div>
      </article>`;
    }).join('');

    grid.querySelectorAll('[data-flip]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const card = btn.closest('.tarot-card');
        if (card) {
          const inner = card.querySelector('.tarot-card-inner');
          if (inner) inner.style.transform = '';
          card.classList.toggle('flipped');
        }
        if (window.GothicAudio) window.GothicAudio.playCardFlip();
      });
    });
    grid.querySelectorAll('[data-museum]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (window.LOTMEpic && window.LOTMEpic.openMuseum) {
          window.LOTMEpic.openMuseum(btn.dataset.museum);
        }
      });
    });
    grid.querySelectorAll('[data-open]').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('[data-flip]')) return;
        openDrawer(el.dataset.open);
      });
    });
  }

  // ============================================================
  // 视图二·补：途径与魔药总览
  // ============================================================
  function renderAtlas() {
    const container = document.getElementById('atlasContainer');
    if (!container) return;
    const atlas = window.PATHWAY_ATLAS || [];
    container.innerHTML = atlas.map(g => `
      <div class="atlas-group">
        <div class="atlas-group-title" style="border-left-color:${g.color}">${g.group}</div>
        <div class="atlas-grid">
          ${g.pathways.map(pw => `
            <article class="atlas-card">
              <h3 style="color:${g.color}">${pw.name}</h3>
              <div class="seq-pills">
                ${pw.seqs.map((s, idx) => {
                  const isHigh = s.startsWith('0 ') || s.startsWith('1 ') || s.startsWith('2 ');
                  return `<span class="seq-pill ${isHigh ? 'high' : ''}">${s}</span>`;
                }).join('')}
              </div>
              <div class="atlas-chars">
                ${pw.chars.map(id => {
                  const c = CHAR_MAP[id];
                  if (!c) return '';
                  return `<button class="rel-chip" data-open="${c.id}">
                    <span>${c.name.split('（')[0]}</span>
                  </button>`;
                }).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.open));
    });

    // 渲染源质与经典封印物
    const artBox = document.getElementById('artifactsContainer');
    if (artBox) {
      const items = window.SEFIROT_AND_ARTIFACTS || [];
      artBox.innerHTML = items.map(it => {
        const owner = CHAR_MAP[it.owner];
        return `<article class="atlas-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <h3 style="color:${it.color};margin:0;">${it.name}</h3>
            <span class="mini-tag" style="border-color:${it.color};color:${it.color}">${it.type}</span>
          </div>
          <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:10px;">${it.desc}</p>
          ${owner ? `<div class="atlas-chars"><button class="rel-chip" data-open="${owner.id}">关联人物：<strong>${owner.name.split('（')[0]}</strong></button></div>` : ''}
        </article>`;
      }).join('');
      artBox.querySelectorAll('[data-open]').forEach(btn => {
        btn.addEventListener('click', () => openDrawer(btn.dataset.open));
      });
    }

    // 渲染尊名祈祷词集
    const honBox = document.getElementById('honorificsContainer');
    if (honBox) {
      const hons = window.HONORIFIC_NAMES || [];
      honBox.innerHTML = hons.map((h, i) => `
        <article class="atlas-card" style="cursor:pointer;border-left:3px solid ${h.color}" data-hon="${i}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <h3 style="color:${h.color};margin:0;">${h.name}</h3>
            <span class="mini-tag" style="border-color:${h.color};color:${h.color}">${h.danger >= 2 ? '高危·勿念' : '正神/友方'}</span>
          </div>
          <div style="font-size:0.84rem;color:var(--text-main);line-height:1.75;font-style:italic;">
            ${h.lines.map(l => `<div>“${l}”</div>`).join('')}
          </div>
        </article>`).join('');
      honBox.querySelectorAll('[data-hon]').forEach(card => {
        card.addEventListener('click', () => {
          const h = hons[Number(card.dataset.hon)];
          if (h.danger >= 2) {
            if (window.GothicAudio) window.GothicAudio.playCosmicBell();
            updateSanity(-14, `“${h.lines[2] || h.name}”`);
          } else {
            if (window.GothicAudio) window.GothicAudio.playCardFlip();
            openDrawer(h.charId);
          }
        });
      });
    }

    // 渲染扮演法核心准则速查
    const actBox = document.getElementById('actingRulesContainer');
    if (actBox) {
      const rules = window.ACTING_RULES || [];
      actBox.innerHTML = rules.map(r => `
        <article class="atlas-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <h3 style="color:var(--accent-bright);margin:0;">${r.pathway}</h3>
            <span class="mini-tag">${r.seq}</span>
          </div>
          <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">${r.rule}</p>
        </article>`).join('');
    }
  }

  // ============================================================
  // 视图：古羊皮纸世界海图（中世纪奥术波特兰海图 + 地标 / 妖物双图层）
  // ============================================================
  let worldMapState = { showLandmarks: true, showMyths: true, activeId: 'backlund', lightboxBound: false, controlsBound: false };

  function renderWorldMap() {
    const svg = document.getElementById('worldMapSvg');
    if (!svg) return;
    svg.innerHTML = '';
    const locs = window.WORLD_MAP_LOCATIONS || [];
    const myths = window.WORLD_MAP_MYTHS || [];

    // SVG defs：暗金光晕、柔和边缘暗角
    const defs = svgEl('defs', {});
    const vignette = svgEl('radialGradient', { id: 'mapVignetteGrad', cx: '50%', cy: '50%', r: '72%' });
    vignette.appendChild(svgEl('stop', { offset: '62%', 'stop-color': '#0b0806', 'stop-opacity': '0' }));
    vignette.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#0b0806', 'stop-opacity': '0.38' }));
    defs.appendChild(vignette);

    const glow = svgEl('filter', { id: 'mapGoldGlow', x: '-40%', y: '-40%', width: '180%', height: '180%' });
    glow.appendChild(svgEl('feGaussianBlur', { stdDeviation: '2.4', result: 'blur' }));
    const merge = svgEl('feMerge', {});
    merge.appendChild(svgEl('feMergeNode', { in: 'blur' }));
    merge.appendChild(svgEl('feMergeNode', { in: 'SourceGraphic' }));
    glow.appendChild(merge);
    defs.appendChild(glow);
    svg.appendChild(defs);

    // 1. 中世纪奥术古羊皮纸世界海图底画
    svg.appendChild(svgEl('image', {
      href: 'assets/world_map_parchment.jpg?v=1',
      x: 0, y: 0, width: 920, height: 520,
      preserveAspectRatio: 'xMidYMid slice'
    }));

    // 柔和暗角压边，增强羊皮纸纵深与文字对比
    svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 920, height: 520, fill: 'url(#mapVignetteGrad)', 'pointer-events': 'none' }));

    // 嵌入画框顶部与底部空白卷轴铭牌的古籍中文标题
    const topBanner = svgEl('text', {
      x: 458, y: 31, 'text-anchor': 'middle',
      fill: '#3c2614', 'font-size': 13.5, 'font-weight': 700, 'letter-spacing': 3.5,
      'font-family': '"Noto Serif SC", "Songti SC", serif',
      'pointer-events': 'none'
    });
    topBanner.textContent = '世界古海图';
    svg.appendChild(topBanner);

    const botBanner = svgEl('text', {
      x: 458, y: 496, 'text-anchor': 'middle',
      fill: '#462c17', 'font-size': 10.5, 'font-weight': 700, 'letter-spacing': 1.4,
      'font-family': '"Cinzel", "Noto Serif SC", serif',
      'pointer-events': 'none'
    });
    botBanner.textContent = 'V · 1349–1360';
    svg.appendChild(botBanner);

    // 极淡的古典黄金虚线航道（不喧宾夺主）
    const routeLayer = svgEl('g', { id: 'mapBaseRoutesLayer', 'pointer-events': 'none' });
    [['tingen','backlund'],['backlund','trier'],['trier','cordu'],['backlund','fog_sea'],['backlund','sea'],['sea','rorsted'],['sea','south'],['sea','forsaken'],['forsaken','giant_court'],['forsaken','cosmos']].forEach(([a, b]) => {
      const la = locs.find(x => x.id === a);
      const lb = locs.find(x => x.id === b);
      if (la && lb) {
        routeLayer.appendChild(svgEl('line', {
          x1: la.x, y1: la.y, x2: lb.x, y2: lb.y,
          stroke: 'rgba(245, 214, 130, 0.28)',
          'stroke-dasharray': '4 5',
          'stroke-width': 1.15
        }));
      }
    });
    svg.appendChild(routeLayer);

    const mythsLayer = svgEl('g', { id: 'mapMythsLayer', style: worldMapState.showMyths ? '' : 'display:none;' });
    const landmarksLayer = svgEl('g', { id: 'mapLandmarksLayer', style: worldMapState.showLandmarks ? '' : 'display:none;' });

    function estimatePillWidth(str, fontSize) {
      let w = 0;
      for (const ch of str) w += /[\u4e00-\u9fff]/.test(ch) ? fontSize * 1.04 : fontSize * 0.58;
      return Math.ceil(w + 12);
    }

    function appendLabelPill(parent, text, color, pos, baseOffset, fontSize, isMyth) {
      const pw = estimatePillWidth(text, fontSize);
      const ph = fontSize + 7;
      let tx = 0, ty = -baseOffset - ph / 2;
      if (pos === 'bottom') ty = baseOffset + ph / 2;
      else if (pos === 'left') { tx = -baseOffset - pw / 2; ty = 0; }
      else if (pos === 'right') { tx = baseOffset + pw / 2; ty = 0; }

      const pill = svgEl('g', { class: isMyth ? 'map-pill map-myth-pill' : 'map-pill', transform: `translate(${tx},${ty})` });
      pill.appendChild(svgEl('rect', {
        x: -pw / 2, y: -ph / 2, width: pw, height: ph, rx: 4.5, ry: 4.5,
        fill: isMyth ? 'rgba(20, 12, 22, 0.86)' : 'rgba(18, 12, 8, 0.84)',
        stroke: color, 'stroke-opacity': isMyth ? 0.72 : 0.62, 'stroke-width': 0.9
      }));
      const lbl = svgEl('text', {
        y: fontSize * 0.36, 'text-anchor': 'middle',
        fill: isMyth ? '#fcefd6' : '#f7ecd6',
        'font-size': fontSize, 'font-weight': 700,
        'font-family': '"Noto Serif SC", "PingFang SC", sans-serif'
      });
      lbl.textContent = text;
      pill.appendChild(lbl);
      parent.appendChild(pill);
    }

    function setActivePin(id) {
      worldMapState.activeId = id;
      svg.querySelectorAll('.map-pin, .map-myth-pin').forEach(el => {
        el.classList.toggle('is-active', el.dataset.mapId === id);
      });
    }

    const showLoc = loc => {
      const card = document.getElementById('mapDetailCard');
      if (!card) return;
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="mini-tag" style="border-color:${loc.color};color:${loc.color}">${loc.region}</span>
          <span style="font-size:0.7rem;color:var(--text-muted);letter-spacing:0.06em;">地标坐标 · X${loc.x} Y${loc.y}</span>
        </div>
        <h3 style="color:${loc.color};font-size:1.28rem;margin:8px 0 6px;">${loc.name}</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.68;margin-bottom:14px;">${loc.desc}</p>
        <div style="font-size:0.78rem;color:var(--accent-bright);margin-bottom:8px;letter-spacing:0.06em;">常驻 / 关联人物 (${loc.chars.length})</div>
        <div class="rel-chips">
          ${loc.chars.map(id => {
            const c = CHAR_MAP[id];
            return c ? `<button class="rel-chip" data-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
          }).join('')}
        </div>`;
      card.querySelectorAll('[data-open]').forEach(btn => {
        btn.addEventListener('click', () => openDrawer(btn.dataset.open));
      });
    };

    const showMyth = myth => {
      const card = document.getElementById('mapDetailCard');
      if (!card) return;
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="mini-tag" style="border-color:${myth.color};color:${myth.color};background:rgba(20,12,24,0.55);">${myth.glyph} ${myth.category}</span>
          <span class="map-threat-badge" style="color:${myth.color};border-color:${myth.color};">⚠ ${myth.threat}</span>
        </div>
        <h3 style="color:${myth.color};font-size:1.24rem;margin:9px 0 4px;">${myth.name}</h3>
        <div style="font-size:0.75rem;color:var(--accent-bright);margin-bottom:8px;opacity:0.9;">海域 / 方位：${myth.region}</div>
        <p style="font-size:0.86rem;color:#eadfca;line-height:1.68;margin-bottom:14px;">${myth.desc}</p>
        <div style="font-size:0.78rem;color:var(--accent-bright);margin-bottom:8px;letter-spacing:0.06em;">关联神祇 / 人物 (${myth.chars.length})</div>
        <div class="rel-chips">
          ${myth.chars.map(id => {
            const c = CHAR_MAP[id];
            return c ? `<button class="rel-chip" data-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
          }).join('')}
        </div>`;
      card.querySelectorAll('[data-open]').forEach(btn => {
        btn.addEventListener('click', () => openDrawer(btn.dataset.open));
      });
    };

    // 2. 传说妖物与神祇印记层（菱形奥术铭牌）
    myths.forEach(myth => {
      const g = svgEl('g', {
        class: 'map-myth-pin' + (worldMapState.activeId === myth.id ? ' is-active' : ''),
        transform: `translate(${myth.x},${myth.y})`,
        'data-map-id': myth.id
      });
      g.appendChild(svgEl('circle', { r: 17, fill: myth.color, class: 'myth-halo', opacity: 0.14 }));
      g.appendChild(svgEl('polygon', {
        points: '0,-13 13,0 0,13 -13,0',
        fill: 'rgba(18, 11, 20, 0.9)',
        stroke: myth.color,
        'stroke-width': 1.6,
        filter: 'url(#mapGoldGlow)'
      }));
      g.appendChild(svgEl('polygon', {
        points: '0,-9.5 9.5,0 0,9.5 -9.5,0',
        fill: 'none',
        stroke: 'rgba(255, 244, 214, 0.35)',
        'stroke-width': 0.8
      }));
      const ico = svgEl('text', {
        y: 4.5, 'text-anchor': 'middle', 'font-size': 11.5, 'pointer-events': 'none'
      });
      ico.textContent = myth.glyph;
      g.appendChild(ico);
      appendLabelPill(g, myth.shortName || myth.name, myth.color, myth.labelPos || 'bottom', 16, 9.8, true);

      g.addEventListener('click', () => {
        if (window.GothicAudio) window.GothicAudio.playCardFlip();
        setActivePin(myth.id);
        showMyth(myth);
      });
      mythsLayer.appendChild(g);
    });
    svg.appendChild(mythsLayer);

    // 3. 18 处关键地理坐标层（黄铜火漆罗盘钉）
    locs.forEach(loc => {
      const g = svgEl('g', {
        class: 'map-pin' + (worldMapState.activeId === loc.id ? ' is-active' : ''),
        transform: `translate(${loc.x},${loc.y})`,
        'data-map-id': loc.id
      });
      g.appendChild(svgEl('circle', { r: 14, fill: loc.color, class: 'pulse', opacity: 0.22 }));
      g.appendChild(svgEl('circle', { r: 9.5, fill: 'none', stroke: loc.color, 'stroke-width': 1.1, 'stroke-opacity': 0.8, class: 'pin-reticle' }));
      g.appendChild(svgEl('circle', { r: 6.2, fill: loc.color, stroke: '#1b1108', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('circle', { r: 2.3, fill: '#fff8e7' }));
      appendLabelPill(g, loc.shortName || loc.name, loc.color, loc.labelPos || 'top', 13, 10.2, false);

      g.addEventListener('click', () => {
        if (window.GothicAudio) window.GothicAudio.playCardFlip();
        setActivePin(loc.id);
        showLoc(loc);
      });
      landmarksLayer.appendChild(g);
    });
    svg.appendChild(landmarksLayer);

    // 默认展示当前选中条目（首次为贝克兰德）
    const activeMyth = myths.find(m => m.id === worldMapState.activeId);
    const activeLoc = locs.find(l => l.id === worldMapState.activeId) || locs[1] || locs[0];
    if (activeMyth) showMyth(activeMyth);
    else if (activeLoc) { setActivePin(activeLoc.id); showLoc(activeLoc); }

    // 绑定图层开关与全屏鉴赏灯箱（只绑定一次）
    if (!worldMapState.controlsBound) {
      worldMapState.controlsBound = true;
      const lmBtn = document.getElementById('mapToggleLandmarksBtn');
      const myBtn = document.getElementById('mapToggleMythsBtn');
      const fsBtn = document.getElementById('mapFullscreenBtn');

      if (lmBtn) lmBtn.addEventListener('click', () => {
        worldMapState.showLandmarks = !worldMapState.showLandmarks;
        lmBtn.classList.toggle('active', worldMapState.showLandmarks);
        const layer = document.getElementById('mapLandmarksLayer');
        if (layer) layer.style.display = worldMapState.showLandmarks ? '' : 'none';
      });
      if (myBtn) myBtn.addEventListener('click', () => {
        worldMapState.showMyths = !worldMapState.showMyths;
        myBtn.classList.toggle('active', worldMapState.showMyths);
        const layer = document.getElementById('mapMythsLayer');
        if (layer) layer.style.display = worldMapState.showMyths ? '' : 'none';
      });
      if (fsBtn) fsBtn.addEventListener('click', () => openWorldMapLightbox());
    }
  }

  function openWorldMapLightbox() {
    openArtworkLightbox({
      src: 'assets/world_map_parchment.jpg?v=1',
      title: '🜁 中世纪奥术波特兰海图 · 典藏原画',
      subtitle: '支持滚轮/按钮缩放与按住拖拽细观妖物、铭文与星界细节',
      alt: '诡秘之主与宿命之环 中世纪奥术古羊皮纸世界海图'
    });
  }

  function openArtworkLightbox(opts) {
    const { src, title, subtitle, alt } = opts || {};
    const modal = document.getElementById('worldMapLightbox');
    const stage = document.getElementById('worldMapLightboxStage');
    const img = document.getElementById('worldMapLightboxImg');
    const closeBtn = document.getElementById('worldMapLightboxClose');
    const titleEl = modal && modal.querySelector('.map-lightbox-title span');
    const subEl = modal && modal.querySelector('.map-lightbox-title small');
    if (!modal || !stage || !img) return;
    if (src) img.src = src;
    if (alt) img.alt = alt;
    if (titleEl && title) titleEl.textContent = title;
    if (subEl && subtitle) subEl.textContent = subtitle;

    let scale = 1, tx = 0, ty = 0, dragging = false, sx = 0, sy = 0, stx = 0, sty = 0;
    const apply = () => {
      img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      stage.style.cursor = scale > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in';
      modal.querySelectorAll('[data-map-zoom]').forEach(btn => {
        btn.classList.toggle('active', Math.abs(parseFloat(btn.dataset.mapZoom) - scale) < 0.08);
      });
    };

    if (!worldMapState.lightboxBound) {
      worldMapState.lightboxBound = true;
      const setZoom = z => {
        scale = Math.max(1, Math.min(3, z));
        if (scale === 1) { tx = 0; ty = 0; }
        apply();
      };
      modal.querySelectorAll('[data-map-zoom]').forEach(btn => {
        btn.addEventListener('click', () => setZoom(parseFloat(btn.dataset.mapZoom) || 1));
      });
      stage.addEventListener('wheel', e => {
        e.preventDefault();
        setZoom(scale + (e.deltaY < 0 ? 0.25 : -0.25));
      }, { passive: false });
      stage.addEventListener('pointerdown', e => {
        if (scale <= 1) return;
        dragging = true; sx = e.clientX; sy = e.clientY; stx = tx; sty = ty;
        stage.setPointerCapture(e.pointerId);
        apply();
      });
      stage.addEventListener('pointermove', e => {
        if (!dragging) return;
        tx = stx + (e.clientX - sx);
        ty = sty + (e.clientY - sy);
        apply();
      });
      const endDrag = () => { dragging = false; apply(); };
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);
      stage.addEventListener('dblclick', () => setZoom(scale > 1.2 ? 1 : 1.8));
      const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      };
      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
      });
      modal._resetMapView = () => { scale = 1; tx = 0; ty = 0; apply(); };
    }

    if (modal._resetMapView) modal._resetMapView();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (window.GothicAudio) window.GothicAudio.playCardFlip();
  }

  // ============================================================
  // 互动游戏 5：宿命对决 / 推演生成器
  // ============================================================
  function getPowerTier(c) {
    if (c.status === 'cosmic' || (c.seqCurrent || '').includes('支柱')) return 100;
    if ((c.seqCurrent || '').includes('旧日')) return 95;
    if ((c.seqCurrent || '').includes('序列0') || (c.seqCurrent || '').includes('真神')) return 90;
    if ((c.seqCurrent || '').includes('天使之王') || (c.seqCurrent || '').includes('序列1')) return 82;
    if ((c.seqCurrent || '').includes('天使') || (c.seqCurrent || '').includes('序列2')) return 72;
    if ((c.seqCurrent || '').includes('序列3') || (c.seqCurrent || '').includes('半神')) return 62;
    if ((c.seqCurrent || '').includes('序列4')) return 56;
    if ((c.seqCurrent || '').includes('序列5')) return 46;
    if ((c.seqCurrent || '').includes('序列6') || (c.seqCurrent || '').includes('序列7')) return 34;
    if (c.id === 'benson') return 8;
    return 24;
  }

  function initDuelSimulator() {
    const sA = document.getElementById('duelA');
    const sB = document.getElementById('duelB');
    const btn = document.getElementById('duelRunBtn');
    const out = document.getElementById('duelResult');
    if (!sA || !sB || !btn || !out) return;
    sA.innerHTML = ''; sB.innerHTML = '';
    CHARS.forEach(c => {
      const label = c.name.split('（')[0];
      const o1 = document.createElement('option'); o1.value = c.id; o1.textContent = label;
      const o2 = document.createElement('option'); o2.value = c.id; o2.textContent = label;
      sA.appendChild(o1); sB.appendChild(o2);
    });
    sA.value = 'klein';
    sB.value = 'amon';

    const run = () => {
      const a = CHAR_MAP[sA.value];
      const b = CHAR_MAP[sB.value];
      if (!a || !b) return;
      if (a.id === b.id) {
        out.innerHTML = `<div class="clue-item">自己打自己？这很「错误」途径，建议换两位不同人物推演！</div>`;
        return;
      }
      const eggs = window.DUEL_EASTER_EGGS || [];
      const egg = eggs.find(e => (e.a === a.id && e.b === b.id) || (e.a === b.id && e.b === a.id));
      const pA = getPowerTier(a);
      const pB = getPowerTier(b);
      const total = Math.max(1, pA + pB);
      const pctA = Math.round((pA / total) * 100);
      const pctB = 100 - pctA;
      const verdict = egg
        ? egg.text
        : (Math.abs(pA - pB) <= 10
          ? `两位存在位阶极为接近，胜负高度取决于情报准备、封印物搭配与“人性锚点”的博弈。`
          : `${pA > pB ? a.name.split('（')[0] : b.name.split('（')[0]} 在位阶权柄上占据明显上风，但诡秘世界从不缺少“以下克上”的奇迹。`);

      out.innerHTML = `
        <div style="margin-top:8px;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);border:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:5px;">
            <strong style="color:var(--accent-bright)">${a.name.split('（')[0]} (${pctA}%)</strong>
            <strong style="color:var(--accent-secondary)">${b.name.split('（')[0]} (${pctB}%)</strong>
          </div>
          <div style="height:8px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;display:flex;margin-bottom:10px;">
            <div style="width:${pctA}%;background:var(--accent);"></div>
            <div style="width:${pctB}%;background:var(--accent-secondary);"></div>
          </div>
          <div style="font-size:0.83rem;color:var(--text-main);line-height:1.6;">${verdict}</div>
        </div>`;
      if (window.GothicAudio) {
        if (a.danger >= 2 || b.danger >= 2) window.GothicAudio.playCosmicBell();
        else window.GothicAudio.playCardFlip();
      }
    };
    btn.addEventListener('click', run);
    run();
  }

  // ============================================================
  // 视图二·专题：青铜长桌（源堡神殿俯瞰油画 + 22 席位人物油画徽章）
  // ============================================================
  function renderBronzeTable() {
    const svg = document.getElementById('bronzeTableSvg');
    if (!svg) return;
    svg.innerHTML = '';
    const seats = window.TAROT_SEATS || [];

    // SVG defs：暗金光晕、柔和边缘暗角与圆形头像裁剪
    const defs = svgEl('defs', {});
    const vignette = svgEl('radialGradient', { id: 'tableVignetteGrad', cx: '50%', cy: '50%', r: '72%' });
    vignette.appendChild(svgEl('stop', { offset: '62%', 'stop-color': '#090705', 'stop-opacity': '0' }));
    vignette.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#090705', 'stop-opacity': '0.42' }));
    defs.appendChild(vignette);

    const glow = svgEl('filter', { id: 'tableGoldGlow', x: '-40%', y: '-40%', width: '180%', height: '180%' });
    glow.appendChild(svgEl('feGaussianBlur', { stdDeviation: '2.6', result: 'blur' }));
    const merge = svgEl('feMerge', {});
    merge.appendChild(svgEl('feMergeNode', { in: 'blur' }));
    merge.appendChild(svgEl('feMergeNode', { in: 'SourceGraphic' }));
    glow.appendChild(merge);
    defs.appendChild(glow);

    const clipHead = svgEl('clipPath', { id: 'tablePortraitHead' });
    clipHead.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 28 }));
    defs.appendChild(clipHead);

    const clipSeat = svgEl('clipPath', { id: 'tablePortraitSeat' });
    clipSeat.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 21 }));
    defs.appendChild(clipSeat);
    svg.appendChild(defs);

    // 1. 源堡神殿俯瞰油画底图
    svg.appendChild(svgEl('image', {
      href: 'assets/bronze_table_sefirah.jpg?v=1',
      x: 0, y: 0, width: 1100, height: 540,
      preserveAspectRatio: 'xMidYMid slice'
    }));
    svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 1100, height: 540, fill: 'url(#tableVignetteGrad)', 'pointer-events': 'none' }));

    // 中央青铜长桌烫金铭牌（轻透底衬保证对比度）
    const plaque = svgEl('g', { transform: 'translate(550,270)', 'pointer-events': 'none' });
    plaque.appendChild(svgEl('rect', {
      x: -186, y: -34, width: 372, height: 68, rx: 12,
      fill: 'rgba(18, 12, 8, 0.56)', stroke: 'rgba(218, 180, 82, 0.42)', 'stroke-width': 1
    }));
    const title = svgEl('text', {
      y: -4, 'text-anchor': 'middle', fill: '#f3d780',
      'font-family': 'Cinzel, Noto Serif SC, serif', 'font-size': 21, 'letter-spacing': 5, 'font-weight': 700
    });
    title.textContent = 'TAROT CLUB · 灰雾之上';
    const sub = svgEl('text', {
      y: 20, 'text-anchor': 'middle', fill: 'rgba(245, 232, 206, 0.8)',
      'font-size': 11.8, 'letter-spacing': 2
    });
    sub.textContent = '点击任意高背石椅人物徽章查阅档案';
    plaque.appendChild(title);
    plaque.appendChild(sub);
    svg.appendChild(plaque);

    // 绑定全屏鉴赏按钮（只绑定一次）
    const tableFsBtn = document.getElementById('tableFullscreenBtn');
    if (tableFsBtn && !tableFsBtn.dataset.bound) {
      tableFsBtn.dataset.bound = '1';
      tableFsBtn.addEventListener('click', () => openArtworkLightbox({
        src: 'assets/bronze_table_sefirah.jpg?v=1',
        title: '🏛 灰雾之上 · 源堡青铜长桌与 22 石椅原画',
        subtitle: '严格对称俯瞰视角 · 支持滚轮/按钮缩放与拖拽鉴赏',
        alt: '灰雾之上源堡神殿青铜长桌与二十二把高背石椅俯瞰油画'
      }));
    }

    // 2. 将 22 个席位精准嵌入油画对应高背石椅
    seats.forEach(s => {
      let x = 550, y = 270;
      const isEnd = s.pos === 'head' || s.pos === 'foot';
      if (s.pos === 'head') { x = 104; y = 268; }
      else if (s.pos === 'foot') { x = 996; y = 268; }
      else if (s.side === 'left') { x = 231 + s.slot * 70.8; y = 114; }
      else if (s.side === 'right') { x = 234 + s.slot * 70; y = 426; }

      const playerSeat = window.LOTMImmersion && window.LOTMImmersion.getCareerSeat ? window.LOTMImmersion.getCareerSeat() : null;
      const isPlayerChair = !s.charId && s.num === 'V' && playerSeat;
      const c = s.charId ? CHAR_MAP[s.charId] : null;
      const stroke = isPlayerChair ? playerSeat.color : (c ? getFactionColor(c.faction) : '#9a8b73');
      const occupied = Boolean(c || isPlayerChair);
      const r = isEnd ? 28 : 21;
      const g = svgEl('g', {
        class: `table-seat ${occupied ? 'is-occupied' : 'empty'}`,
        transform: `translate(${x},${y})`
      });

      if (occupied) {
        g.appendChild(svgEl('circle', {
          r: r + 7, fill: stroke, opacity: isEnd ? 0.24 : 0.14, class: 'seat-halo'
        }));
      }

      if (c) {
        // 人物真实油画肖像徽章
        g.appendChild(svgEl('circle', { r: r + 2.6, fill: '#120d0a', stroke, 'stroke-width': isEnd ? 2.6 : 1.9, filter: isEnd ? 'url(#tableGoldGlow)' : '' }));
        g.appendChild(svgEl('image', {
          href: `portraits/${c.id}.jpg`,
          x: -r, y: -r, width: r * 2, height: r * 2,
          preserveAspectRatio: 'xMidYMin slice',
          'clip-path': isEnd ? 'url(#tablePortraitHead)' : 'url(#tablePortraitSeat)'
        }));
        if (isEnd) {
          g.appendChild(svgEl('circle', { r: r + 5.5, fill: 'none', stroke: 'rgba(248, 224, 148, 0.5)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }));
        }
      } else if (isPlayerChair) {
        g.appendChild(svgEl('circle', { r: r + 2, fill: 'rgba(28, 18, 34, 0.9)', stroke, 'stroke-width': 2.2, filter: 'url(#tableGoldGlow)' }));
        const star = svgEl('text', { y: 6, 'text-anchor': 'middle', fill: stroke, 'font-size': 18 });
        star.textContent = '✦';
        g.appendChild(star);
      } else {
        // 空席：古铜虚线封印徽章
        g.appendChild(svgEl('circle', { r: r - 3, fill: 'rgba(18, 14, 10, 0.56)', stroke: 'rgba(196, 174, 130, 0.42)', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }));
        const emptyT = svgEl('text', { y: 4, 'text-anchor': 'middle', fill: 'rgba(220, 204, 172, 0.58)', 'font-size': 9 });
        emptyT.textContent = '空席';
        g.appendChild(emptyT);
      }

      // 罗马数字角标
      const badgeY = -r - (isEnd ? 9 : 8);
      g.appendChild(svgEl('rect', {
        x: -16, y: badgeY - 7, width: 32, height: 13, rx: 4,
        fill: 'rgba(16, 11, 8, 0.9)', stroke, 'stroke-width': 0.85, 'stroke-opacity': occupied ? 0.85 : 0.4
      }));
      const numT = svgEl('text', {
        y: badgeY + 3, 'text-anchor': 'middle', fill: occupied ? '#f8e4a8' : '#b8a98e',
        'font-family': 'Cinzel, serif', 'font-size': 8.8, 'font-weight': 700
      });
      numT.textContent = s.num;
      g.appendChild(numT);

      // 底部席位铭牌胶囊（保证 100% 清晰可读）
      const labelStr = isPlayerChair
        ? '你的席位'
        : (c ? `${s.name}·${c.name.split('（')[0].split('·')[0]}` : s.name);
      const pw = Math.max(46, Math.ceil(labelStr.length * 9.8 + 10));
      const plateY = r + (isEnd ? 15 : 13);
      g.appendChild(svgEl('rect', {
        x: -pw / 2, y: plateY - 8, width: pw, height: 16, rx: 4,
        fill: occupied ? 'rgba(16, 11, 8, 0.88)' : 'rgba(16, 12, 9, 0.68)',
        stroke, 'stroke-opacity': occupied ? 0.65 : 0.3, 'stroke-width': 0.85
      }));
      const nameT = svgEl('text', {
        y: plateY + 3.4, 'text-anchor': 'middle',
        fill: occupied ? '#f7ecd6' : 'rgba(218, 204, 178, 0.72)',
        'font-size': isEnd ? 9.8 : 8.8, 'font-weight': 700
      });
      nameT.textContent = labelStr;
      g.appendChild(nameT);

      const tip = svgEl('title', {});
      tip.textContent = isPlayerChair ? `专属席位 · ${playerSeat.title}（点击前往非凡生涯）` : `${s.num} · ${s.name} — ${s.note}`;
      g.appendChild(tip);

      if (c) g.addEventListener('click', () => {
        if (window.GothicAudio) window.GothicAudio.playCardFlip();
        openDrawer(c.id);
      });
      else if (isPlayerChair) g.addEventListener('click', () => switchView('career'));
      svg.appendChild(g);
    });
  }

  function renderDisguises() {
    const box = document.getElementById('disguiseContainer');
    if (!box) return;
    const list = window.DISGUISES || [];
    box.innerHTML = list.map((d, di) => `
      <article class="disguise-card">
        <h3 style="cursor:pointer" data-open="${d.charId}">${d.title}</h3>
        <div class="disguise-tabs" data-di="${di}">
          ${d.forms.map((f, fi) => `<button class="disguise-tab ${fi === 0 ? 'active' : ''}" data-fi="${fi}">${f.name}</button>`).join('')}
        </div>
        <div class="disguise-detail" id="disg-detail-${di}">
          <span class="mini-tag" style="margin-right:6px;">${d.forms[0].tag}</span>${d.forms[0].desc}
        </div>
      </article>`).join('');

    box.querySelectorAll('[data-open]').forEach(el => {
      el.addEventListener('click', () => openDrawer(el.dataset.open));
    });
    box.querySelectorAll('.disguise-tabs').forEach(tabRow => {
      const di = Number(tabRow.dataset.di);
      tabRow.querySelectorAll('.disguise-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          const fi = Number(btn.dataset.fi);
          tabRow.querySelectorAll('.disguise-tab').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const f = list[di].forms[fi];
          document.getElementById(`disg-detail-${di}`).innerHTML =
            `<span class="mini-tag" style="margin-right:6px;">${f.tag}</span>${f.desc}`;
        });
      });
    });
  }

  function renderMemes() {
    const box = document.getElementById('memesContainer');
    if (!box) return;
    const list = window.MEMES || [];
    box.innerHTML = list.map(m => {
      const c = CHAR_MAP[m.charId];
      return `<article class="atlas-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <h3 style="color:var(--accent-bright);margin:0;">“${m.term}”</h3>
          <span class="mini-tag">${m.src}</span>
        </div>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:10px;">${m.desc}</p>
        ${c ? `<div class="atlas-chars"><button class="rel-chip" data-open="${c.id}">典故人物：<strong>${c.name.split('（')[0]}</strong></button></div>` : ''}
      </article>`;
    }).join('');
    box.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.open));
    });
  }

  function renderOrgs() {
    const box = document.getElementById('orgsContainer');
    if (!box) return;
    const list = window.SECRET_ORGS || [];
    box.innerHTML = list.map(org => `
      <article class="atlas-card" style="border-left:3px solid ${org.color}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
          <h3 style="color:${org.color};margin:0;">${org.name}</h3>
          <span class="mini-tag" style="border-color:${org.color};color:${org.color};white-space:nowrap;">${org.tag}</span>
        </div>
        <div style="font-size:0.74rem;color:var(--text-dim);margin-bottom:6px;">活跃纪元：${org.era}</div>
        <p style="font-size:0.83rem;color:var(--text-muted);line-height:1.6;margin-bottom:10px;">${org.desc}</p>
        <div class="atlas-chars">
          ${org.members.map(id => {
            const c = CHAR_MAP[id];
            return c ? `<button class="rel-chip" data-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
          }).join('')}
        </div>
      </article>`).join('');
    box.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.open));
    });
  }

  // ============================================================
  // 视图二·新：全书大事记时间线
  // ============================================================
  function renderChronicles() {
    const container = document.getElementById('chroniclesContainer');
    if (!container) return;
    const data = window.CHRONICLES || [];
    container.innerHTML = data.map(era => `
      <div class="chronicle-era">
        <div class="chronicle-era-head" style="border-bottom-color:${era.color}">
          <h3 style="color:${era.color}">${era.era}</h3>
          <span>${era.period}</span>
        </div>
        <div class="chronicle-rail" style="border-left-color:${era.color}">
          ${era.events.map(ev => {
            const mask = state.spoilerHide && ev.spoiler ? 'spoiler-masked' : '';
            return `<article class="chronicle-item">
              <div class="chronicle-year" style="color:${era.color}">${ev.year}${ev.spoiler && state.spoilerHide ? ' <span class="spoiler-note">防剧透 · 点击揭晓</span>' : ''}</div>
              <h4 class="${mask}">${ev.title}</h4>
              <p class="${mask}">${ev.desc}</p>
              <div class="rel-chips">
                ${ev.chars.map(id => {
                  const c = CHAR_MAP[id];
                  return c ? `<button class="rel-chip" data-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
                }).join('')}
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.open));
    });
    container.querySelectorAll('.spoiler-masked').forEach(el => {
      el.addEventListener('click', () => el.classList.toggle('revealed'));
    });
  }

  // ============================================================
  // 双人最短因果路径查找器 (BFS) & 一键聚焦 1 跳关系圈
  // ============================================================
  function populatePathFinderSelects() {
    const s1 = document.getElementById('pfStart');
    const s2 = document.getElementById('pfEnd');
    if (!s1 || !s2) return;
    s1.innerHTML = ''; s2.innerHTML = '';
    CHARS.forEach(c => {
      const label = c.name.split('（')[0];
      const o1 = document.createElement('option'); o1.value = c.id; o1.textContent = label;
      const o2 = document.createElement('option'); o2.value = c.id; o2.textContent = label;
      s1.appendChild(o1); s2.appendChild(o2);
    });
    s1.value = 'benson';
    s2.value = 'coi';
  }

  function findShortestPath(startId, endId) {
    if (startId === endId) return { nodes: [startId], edges: [] };
    const adj = {};
    CHARS.forEach(c => adj[c.id] = []);
    RELS.forEach((r, idx) => {
      if (adj[r.from]) adj[r.from].push({ to: r.to, rel: r, idx });
      if (adj[r.to]) adj[r.to].push({ to: r.from, rel: r, idx });
    });
    const queue = [[startId]];
    const edgePath = [[]];
    const visited = new Set([startId]);
    while (queue.length) {
      const path = queue.shift();
      const ePath = edgePath.shift();
      const curr = path[path.length - 1];
      for (const step of (adj[curr] || [])) {
        if (visited.has(step.to)) continue;
        const np = [...path, step.to];
        const ne = [...ePath, step.rel];
        if (step.to === endId) return { nodes: np, edges: ne };
        visited.add(step.to);
        queue.push(np);
        edgePath.push(ne);
      }
    }
    return null;
  }

  function highlightPathResult(res) {
    const out = document.getElementById('pfResult');
    if (!res) {
      out.textContent = '两位人物之间暂无直接连通的因果路径。';
      return;
    }
    const nodeSet = new Set(res.nodes);
    const edgeSet = new Set(res.edges.map(r => `${r.from}-${r.to}-${r.label}`));
    nodeEls.forEach((el, id) => {
      el.classList.toggle('dimmed', !nodeSet.has(id));
    });
    edgeEls.forEach(({ rel, line, lbl }) => {
      const hit = edgeSet.has(`${rel.from}-${rel.to}-${rel.label}`);
      line.classList.toggle('highlighted', hit);
      line.classList.toggle('dimmed', !hit);
      lbl.classList.toggle('show', hit);
    });
    out.innerHTML = `<span style="color:var(--accent-secondary)">${res.edges.length} 跳：</span>` +
      res.nodes.map((id, i) => {
        const name = (CHAR_MAP[id]?.name || id).split('（')[0];
        const relTxt = res.edges[i] ? `<span style="color:var(--text-dim);font-size:0.72rem;"> —(${res.edges[i].label})→ </span>` : '';
        return `<span class="pf-step-badge" style="cursor:pointer" data-pf-open="${id}">${name}</span>${relTxt}`;
      }).join('');
    out.querySelectorAll('[data-pf-open]').forEach(el => {
      el.addEventListener('click', () => openDrawer(el.dataset.pfOpen));
    });
  }

  function clearGraphHighlight() {
    nodeEls.forEach(el => el.classList.remove('dimmed'));
    edgeEls.forEach(({ line, lbl }) => {
      line.classList.remove('highlighted', 'dimmed');
      lbl.classList.remove('show');
    });
    const out = document.getElementById('pfResult');
    if (out) out.textContent = '';
  }

  function focusOneHop(centerId) {
    const neighbors = new Set([centerId]);
    edgeEls.forEach(({ rel, line, lbl }) => {
      const hit = rel.from === centerId || rel.to === centerId;
      line.classList.toggle('highlighted', hit);
      line.classList.toggle('dimmed', !hit);
      lbl.classList.toggle('show', hit);
      if (hit) { neighbors.add(rel.from); neighbors.add(rel.to); }
    });
    nodeEls.forEach((el, id) => {
      el.classList.toggle('dimmed', !neighbors.has(id));
    });
    const c = CHAR_MAP[centerId];
    const out = document.getElementById('pfResult');
    if (c && out) {
      out.innerHTML = `已聚焦 <span class="pf-step-badge">${c.name.split('（')[0]}</span> 的 1 跳直连因果圈（共 ${neighbors.size - 1} 人）`;
    }
  }

  // ============================================================
  // 互动游戏 4：塔罗每日命运抽签 + PNG 纪念卡导出
  // ============================================================
  function exportDestinyCardPNG({ title, subtitle, char, lines }) {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    const isBook2 = state.theme === 'book2';
    const accent = isBook2 ? '#e05263' : '#d4af37';

    // 背景
    const grad = ctx.createLinearGradient(0, 0, 720, 960);
    grad.addColorStop(0, isBook2 ? '#1e0b11' : '#0f141e');
    grad.addColorStop(1, '#07080b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 720, 960);

    // 烫金外框
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 664, 904);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(42, 42, 636, 876);

    // 标题
    ctx.fillStyle = accent;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('LORD OF MYSTERIES × CIRCLE OF INEVITABILITY', 360, 98);
    ctx.fillStyle = '#f5eadb';
    ctx.font = 'bold 44px "Noto Serif SC", serif';
    ctx.fillText(title, 360, 162);
    ctx.fillStyle = accent;
    ctx.font = '24px "Noto Serif SC", serif';
    ctx.fillText(subtitle, 360, 206);

    // 中心徽章圆
    ctx.beginPath();
    ctx.arc(360, 390, 128, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.font = 'bold 104px "Noto Serif SC", serif';
    ctx.fillText(char ? char.name.slice(0, 1) : '◎', 360, 425);

    ctx.fillStyle = '#f5eadb';
    ctx.font = 'bold 34px "Noto Serif SC", serif';
    ctx.fillText(char ? char.name : '灰雾启示', 360, 578);
    if (char) {
      ctx.fillStyle = accent;
      ctx.font = '20px Georgia, serif';
      ctx.fillText(char.tarot, 360, 614);
    }

    // 分割线
    ctx.beginPath();
    ctx.moveTo(140, 646);
    ctx.lineTo(580, 646);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.stroke();

    // 文案行
    ctx.fillStyle = '#e6dac5';
    ctx.font = '22px "Noto Serif SC", serif';
    let y = 700;
    lines.forEach(line => {
      // 简单按 22 字换行
      const chunks = line.match(/.{1,24}/g) || [line];
      chunks.forEach(ch => {
        ctx.fillText(ch, 360, y);
        y += 34;
      });
      y += 10;
    });

    const link = document.createElement('a');
    link.download = `诡秘命运签_${char ? char.id : 'tarot'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function renderDailyFortune(drawNew = false) {
    const body = document.getElementById('dailyBody');
    const dateBadge = document.getElementById('dailyDateBadge');
    if (!body) return;
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    if (dateBadge) dateBadge.textContent = dateStr;

    const fortunes = window.DAILY_FORTUNES || [];
    const saved = drawNew ? null : JSON.parse(localStorage.getItem('lotm_daily') || 'null');
    let picked = saved && saved.date === dateStr ? saved : null;
    if (!picked) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      const f = fortunes[Math.floor(Math.random() * fortunes.length)];
      picked = { date: dateStr, charId: char.id, f };
      localStorage.setItem('lotm_daily', JSON.stringify(picked));
      if (drawNew) addScore(5);
    }
    const c = CHAR_MAP[picked.charId] || CHARS[0];
    const f = picked.f;

    body.innerHTML = `
      <div class="daily-fortune-box">
        <div class="daily-portrait">${renderPortraitHTML(c)}</div>
        <div style="font-size:0.82rem;display:flex;flex-direction:column;gap:6px;">
          <div style="color:var(--accent-bright);font-weight:700;font-size:0.98rem;">${f.omen}</div>
          <div><strong>今日守护牌：</strong>${c.name.split('（')[0]} · ${c.tarot}</div>
          <div><strong style="color:#86efac;">宜：</strong>${f.do}</div>
          <div><strong style="color:#fca5a5;">忌：</strong>${f.avoid}</div>
          <div style="color:var(--text-muted);font-style:italic;margin-top:2px;">“${f.tip}”</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button class="btn-primary" id="dailyRedrawBtn">再抽一张命运签</button>
        <button class="btn-ghost" id="dailySavePngBtn">保存纪念卡 PNG</button>
        <button class="btn-ghost" id="dailyOpenCharBtn">查看人物</button>
      </div>`;

    document.getElementById('dailyRedrawBtn').addEventListener('click', () => renderDailyFortune(true));
    document.getElementById('dailyOpenCharBtn').addEventListener('click', () => openDrawer(c.id));
    document.getElementById('dailySavePngBtn').addEventListener('click', () => {
      exportDestinyCardPNG({
        title: f.omen,
        subtitle: `${dateStr} · 塔罗每日命运签`,
        char: c,
        lines: [`宜：${f.do}`, `忌：${f.avoid}`, `箴言：“${f.tip}”`]
      });
    });
  }

  // ============================================================
  // 互动游戏 1：灵视测验（扮演法途径测试）
  // ============================================================
  let quizIdx = 0;
  let quizScores = {};

  function renderQuiz() {
    const qs = window.QUIZ_DATA.questions;
    const body = document.getElementById('quizBody');
    const badge = document.getElementById('quizStepBadge');
    const bar = document.getElementById('quizProgressBar');

    if (quizIdx >= qs.length) {
      badge.textContent = '已完成';
      bar.style.width = '100%';
      const bestKey = Object.entries(quizScores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'fool';
      const res = window.QUIZ_DATA.results[bestKey];
      const refChar = CHAR_MAP[res.charId];
      addScore(30);
      body.innerHTML = `
        <div style="text-align:center;padding:8px 4px;">
          <div style="width:110px;height:146px;margin:0 auto 12px;border-radius:10px;border:1px solid var(--border-strong);overflow:hidden;">
            ${refChar ? renderPortraitHTML(refChar) : ''}
          </div>
          <div class="mini-tag" style="margin-bottom:6px;">${res.tarot}</div>
          <h4 style="font-size:1.2rem;color:var(--accent-bright);margin-bottom:4px;">${res.pathway}</h4>
          <div style="font-size:0.8rem;color:var(--accent-secondary);margin-bottom:10px;">起始魔药：${res.seq9}</div>
          <p style="font-size:0.84rem;color:var(--text-muted);text-align:left;margin-bottom:14px;">${res.desc}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            ${refChar ? `<button class="btn-primary" id="quizOpenChar">查看代表人物</button>` : ''}
            <button class="btn-ghost" id="quizSavePng">保存结果卡 PNG</button>
            <button class="btn-ghost" id="quizRetry">重新测验</button>
          </div>
        </div>`;
      if (refChar) document.getElementById('quizOpenChar').addEventListener('click', () => openDrawer(refChar.id));
      document.getElementById('quizSavePng').addEventListener('click', () => {
        exportDestinyCardPNG({
          title: res.pathway,
          subtitle: `起始魔药：${res.seq9}`,
          char: refChar,
          lines: [res.desc]
        });
      });
      document.getElementById('quizRetry').addEventListener('click', () => {
        quizIdx = 0; quizScores = {}; renderQuiz();
      });
      return;
    }

    const q = qs[quizIdx];
    badge.textContent = `${quizIdx + 1} / ${qs.length}`;
    bar.style.width = `${Math.round(((quizIdx + 1) / qs.length) * 100)}%`;
    body.innerHTML = `
      <div style="font-size:0.9rem;color:var(--text-main);margin-bottom:12px;">${q.text}</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${q.options.map((opt, i) => `<button class="quiz-option" data-oi="${i}">${opt.label}</button>`).join('')}
      </div>`;
    body.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const scores = q.options[Number(btn.dataset.oi)].scores;
        Object.entries(scores).forEach(([k, v]) => quizScores[k] = (quizScores[k] || 0) + v);
        quizIdx++;
        renderQuiz();
      });
    });
  }

  // ============================================================
  // 互动游戏 2：塔罗线索猜谜（答对解锁图鉴金印）
  // ============================================================
  let guessTarget = null;
  let guessRevealed = 1;
  let guessStreak = 0;

  function startGuessRound() {
    const pool = CHARS.filter(c => c.clues && c.clues.length >= 2);
    guessTarget = pool[Math.floor(Math.random() * pool.length)];
    guessRevealed = 1;

    const distractors = [];
    while (distractors.length < 3) {
      const cand = pool[Math.floor(Math.random() * pool.length)];
      if (cand.id !== guessTarget.id && !distractors.some(d => d.id === cand.id)) distractors.push(cand);
    }
    const opts = [guessTarget, ...distractors].sort(() => Math.random() - 0.5);
    renderGuessBody(opts, false);
  }

  function renderGuessBody(opts, done, correct = false) {
    const body = document.getElementById('guessBody');
    document.getElementById('guessStreakBadge').textContent = `连胜 ${guessStreak}`;
    const cluesHTML = guessTarget.clues.slice(0, guessRevealed).map((cl, i) =>
      `<div class="clue-item"><strong>线索 ${i + 1}：</strong>${cl}</div>`
    ).join('');

    body.innerHTML = `
      <div class="guess-stage">
        <div class="guess-portrait ${done ? '' : 'blur'}">${renderPortraitHTML(guessTarget)}</div>
        <div class="clue-list">
          ${cluesHTML}
          ${!done && guessRevealed < guessTarget.clues.length
            ? `<button class="btn-ghost" id="moreClueBtn" style="align-self:flex-start;">再揭晓一条线索</button>` : ''}
        </div>
      </div>
      ${done ? `
        <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:${correct ? 'rgba(22,101,52,0.32)' : 'rgba(159,18,57,0.32)'};font-size:0.84rem;">
          ${correct
            ? `✦ 猜对了！正是 <strong>${guessTarget.name}</strong>，已点亮图鉴金印并获得 20 积分！`
            : `差一点点，正确答案是 <strong>${guessTarget.name}</strong>（${guessTarget.tarot}）。`}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;">
          <button class="btn-primary" id="nextGuessBtn">下一题</button>
          <button class="btn-ghost" id="viewGuessCharBtn">查看档案</button>
        </div>`
      : `<div class="guess-options" style="margin-top:12px;">
          ${opts.map(o => `<button class="quiz-option" data-gid="${o.id}">${o.name.split('（')[0]}</button>`).join('')}
        </div>`}`;

    const moreBtn = document.getElementById('moreClueBtn');
    if (moreBtn) moreBtn.addEventListener('click', () => { guessRevealed++; renderGuessBody(opts, false); });

    body.querySelectorAll('[data-gid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.gid === guessTarget.id;
        if (ok) {
          guessStreak++;
          addScore(20);
          unlockCharacter(guessTarget.id);
        } else {
          guessStreak = 0;
        }
        renderGuessBody(opts, true, ok);
      });
    });

    const nextBtn = document.getElementById('nextGuessBtn');
    if (nextBtn) nextBtn.addEventListener('click', startGuessRound);
    const viewBtn = document.getElementById('viewGuessCharBtn');
    if (viewBtn) viewBtn.addEventListener('click', () => openDrawer(guessTarget.id));
  }

  // ============================================================
  // 互动游戏 3：因果连线挑战（限时配对）
  // ============================================================
  let matchLevelIdx = 0;
  let matchSelectedLeft = null;
  let matchDone = new Set();
  let matchTimer = null;
  let matchTimeLeft = 45;

  function renderMatchIntro() {
    clearInterval(matchTimer);
    document.getElementById('matchTimerBadge').textContent = '45s';
    const lvl = window.CONNECTION_CHALLENGES[matchLevelIdx % window.CONNECTION_CHALLENGES.length];
    document.getElementById('matchBody').innerHTML = `
      <div style="padding:12px;border-radius:10px;background:rgba(0,0,0,0.28);font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">
        当前关卡：<strong style="color:var(--accent-bright)">${lvl.title}</strong><br/>
        将左侧人物与右侧对应的「因果关系描述」一一配对。
      </div>
      <button class="btn-primary" id="startMatchBtn">开始限时挑战</button>`;
    document.getElementById('startMatchBtn').addEventListener('click', startMatchGame);
  }

  function startMatchGame() {
    const lvl = window.CONNECTION_CHALLENGES[matchLevelIdx % window.CONNECTION_CHALLENGES.length];
    matchSelectedLeft = null;
    matchDone = new Set();
    matchTimeLeft = 45;
    const leftItems = lvl.pairs.map((p, i) => ({ idx: i, char: CHAR_MAP[p.leftId] }));
    const rightItems = lvl.pairs.map((p, i) => ({ idx: i, char: CHAR_MAP[p.rightId], rel: p.rel })).sort(() => Math.random() - 0.5);

    const draw = () => {
      document.getElementById('matchTimerBadge').textContent = `${matchTimeLeft}s`;
      const body = document.getElementById('matchBody');
      if (matchDone.size === lvl.pairs.length) {
        clearInterval(matchTimer);
        addScore(25);
        window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'match_win', xp: 26 } }));
        body.innerHTML = `
          <div style="padding:14px;border-radius:10px;background:rgba(22,101,52,0.3);font-size:0.88rem;margin-bottom:12px;">
            ✦ 因果全部连通！剩余 ${matchTimeLeft}s，获得 25 积分！
          </div>
          <button class="btn-primary" id="nextMatchBtn">挑战下一关</button>`;
        document.getElementById('nextMatchBtn').addEventListener('click', () => {
          matchLevelIdx++;
          startMatchGame();
        });
        return;
      }

      if (matchTimeLeft <= 0) {
        clearInterval(matchTimer);
        body.innerHTML = `
          <div style="padding:14px;border-radius:10px;background:rgba(159,18,57,0.3);font-size:0.88rem;margin-bottom:12px;">
            宿命沙漏耗尽……完成了 ${matchDone.size}/${lvl.pairs.length} 组配对。
          </div>
          <button class="btn-primary" id="retryMatchBtn">再来一次</button>`;
        document.getElementById('retryMatchBtn').addEventListener('click', startMatchGame);
        return;
      }

      body.innerHTML = `
        <div style="font-size:0.8rem;color:var(--accent-secondary);margin-bottom:8px;">${lvl.title}</div>
        <div class="match-cols">
          <div class="match-col">
            ${leftItems.map(it => `<button class="match-node ${matchDone.has(it.idx) ? 'matched' : ''} ${matchSelectedLeft === it.idx ? 'selected' : ''}" data-li="${it.idx}">${it.char.name.split('（')[0]}</button>`).join('')}
          </div>
          <div class="match-col">
            ${rightItems.map(it => `<button class="match-node ${matchDone.has(it.idx) ? 'matched' : ''}" data-ri="${it.idx}">${it.char.name.split('（')[0]} · ${it.rel}</button>`).join('')}
          </div>
        </div>`;

      body.querySelectorAll('[data-li]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.li);
          if (matchDone.has(i)) return;
          matchSelectedLeft = i;
          draw();
        });
      });

      body.querySelectorAll('[data-ri]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ri = Number(btn.dataset.ri);
          if (matchDone.has(ri) || matchSelectedLeft === null) return;
          if (ri === matchSelectedLeft) {
            matchDone.add(ri);
            matchSelectedLeft = null;
            draw();
          } else {
            btn.classList.add('wrong');
            updateSanity(-5);
            setTimeout(() => btn.classList.remove('wrong'), 380);
          }
        });
      });
    };

    clearInterval(matchTimer);
    matchTimer = setInterval(() => {
      matchTimeLeft--;
      const tb = document.getElementById('matchTimerBadge');
      if (tb) tb.textContent = `${matchTimeLeft}s`;
      if (matchTimeLeft <= 0) draw();
    }, 1000);
    draw();
  }

  // ============================================================
  // 初始化启动
  // ============================================================
  function init() {
    applyTheme(state.theme);
    populateFactionSelect('factionFilter');
    populateFactionSelect('pathFactionFilter');
    populateFactionSelect('galleryFactionFilter');
    updateGlobalStats();

    // 顶部导航
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // 多辑主题歌单播放器（第一辑 12 首 + 第二/三辑预告 + 联播/全部循环/单曲循环/随机）
    const bgmBtn = document.getElementById('bgmToggle');
    const player = document.getElementById('musicPlayer');
    const mpList = document.getElementById('mpList');
    const mpAlbums = document.getElementById('mpAlbums');
    const mpModes = document.getElementById('mpModes');
    const mpTitle = document.getElementById('mpTitle');
    const mpSub = document.getElementById('mpSub');
    const mpPlay = document.getElementById('mpPlay');
    const mpVol = document.getElementById('mpVolume');
    const mpProgFill = document.getElementById('mpProgressFill');
    const mpTimeText = document.getElementById('mpTimeText');

    function fmtSec(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }

    function updateProgressBar(p) {
      if (!p) return;
      if (mpProgFill) mpProgFill.style.width = `${Math.max(0, Math.min(100, (p.progress || 0) * 100)).toFixed(1)}%`;
      if (mpTimeText) mpTimeText.textContent = `${fmtSec(p.elapsedSec)} / ${fmtSec(p.totalSec)}`;
    }

    function renderMusicPlayer(st) {
      if (!st || !mpList) return;
      bgmBtn.classList.toggle('active', st.enabled);
      document.getElementById('bgmLabel').textContent = st.enabled ? st.track.title.split(' · ')[0] : '雾都歌单';
      mpTitle.textContent = st.track.title;
      mpSub.textContent = st.track.subtitle;
      mpPlay.textContent = st.enabled ? '❚❚' : '▶';
      mpVol.value = String(st.volume);

      if (mpModes) {
        mpModes.querySelectorAll('[data-pmode]').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.pmode === st.playMode);
        });
      }

      const albums = st.albums || [];
      if (mpAlbums && albums.length) {
        mpAlbums.innerHTML = albums.map(al => {
          const mark = al.id === st.activeAlbumId && st.enabled ? '♪ ' : '';
          return `<button class="mp-album-tab ${al.id === st.viewAlbumId ? 'active' : ''}" data-album-id="${al.id}" title="${al.fullTitle}">${mark}${al.name} (${al.tracks.length})</button>`;
        }).join('');
        mpAlbums.querySelectorAll('[data-album-id]').forEach(btn => {
          btn.addEventListener('click', () => window.GothicAudio.setViewAlbum(btn.dataset.albumId));
        });
      }

      const banner = document.getElementById('mpAlbumBanner');
      const curViewAlbum = albums.find(a => a.id === st.viewAlbumId) || albums[0];
      if (banner && curViewAlbum) {
        banner.innerHTML = `
          <div class="mp-album-banner-title">${curViewAlbum.fullTitle}</div>
          ${curViewAlbum.enTitle ? `<div class="mp-album-banner-en">${curViewAlbum.enTitle}</div>` : ''}`;
      }

      const viewTracks = st.viewTracks || st.tracks;
      mpList.innerHTML = viewTracks.map((tr, i) => {
        const isPlayingThis = st.viewAlbumId === st.activeAlbumId && i === st.trackIdx;
        return `
        <button class="mp-track ${isPlayingThis ? 'active' : ''}" data-track-idx="${i}">
          <div>
            <div class="mp-track-name">${isPlayingThis && st.enabled ? '♪ ' : ''}${String(i + 1).padStart(2, '0')} · ${tr.title}</div>
            <div class="mp-track-desc">${tr.subtitle}</div>
          </div>
          <span class="mp-track-tag">${tr.tag}</span>
        </button>`;
      }).join('');

      mpList.querySelectorAll('[data-track-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.GothicAudio.selectTrackInAlbum(st.viewAlbumId, Number(btn.dataset.trackIdx), true);
        });
      });

      const autoBtn = document.getElementById('mpAutoSceneBtn');
      if (autoBtn) {
        autoBtn.classList.toggle('active', Boolean(st.autoScene));
        autoBtn.textContent = st.autoScene ? '场景联动·开' : '场景联动·关';
      }
      updateProgressBar(st);
    }

    if (bgmBtn && window.GothicAudio && player) {
      window.GothicAudio.onChange(renderMusicPlayer);
      window.GothicAudio.onProgress(updateProgressBar);
      renderMusicPlayer(window.GothicAudio.getState());

      const autoBtn = document.getElementById('mpAutoSceneBtn');
      if (autoBtn) autoBtn.addEventListener('click', () => window.GothicAudio.toggleAutoScene());

      const diagEl = document.getElementById('mpAudioDiag');
      const renderAudioDiag = (d) => {
        if (!diagEl || !d) return;
        const vPct = Math.round((d.volume || 0) * 100);
        const sPct = Math.round((d.sfxVolume || 0) * 100);
        const khz = d.sampleRate ? `${Math.round(d.sampleRate / 100) / 10}kHz` : '';
        if (d.ctxState === 'running' && d.clockAdvancing === false) {
          diagEl.style.color = '#fda4af';
          diagEl.textContent = `⚠ Safari 音频时钟未推进 (${khz})：请检查 Safari 地址栏右侧是否有静音图标、设置→网站→自动播放是否为「允许所有自动播放」，或检查 macOS 输出设备/音量。`;
        } else if (d.ctxState === 'running') {
          diagEl.style.color = '#86efac';
          const detail = khz ? ` (${khz}${d.clockAdvancing ? ' · 时钟正常' : ''})` : '';
          diagEl.textContent = `✓ 音频引擎运行中${detail} · 歌单音量 ${vPct}% · 音效${d.sfxEnabled ? '开' : '关'} (${sPct}%)`;
        } else if (d.ctxState === 'suspended') {
          diagEl.style.color = '#fde68a';
          diagEl.textContent = '⚠ 音频引擎被浏览器挂起，请点击「🔔 试音」或「▶」唤醒声音输出。';
        } else {
          diagEl.style.color = 'var(--text-muted)';
          diagEl.textContent = '点击「🔔 试音」可播放测试钟声并检测输出状态。';
        }
      };

      const testBtn = document.getElementById('mpTestAudioBtn');
      if (testBtn && window.GothicAudio.playTestChime) {
        testBtn.addEventListener('click', () => {
          window.GothicAudio.playTestChime().then(renderAudioDiag);
        });
      }
      window.GothicAudio.onChange(() => {
        if (window.GothicAudio.enabled && window.GothicAudio.getAudioDiag) {
          renderAudioDiag(window.GothicAudio.getAudioDiag());
        }
      });

      if (mpModes) {
        mpModes.querySelectorAll('[data-pmode]').forEach(btn => {
          btn.addEventListener('click', () => window.GothicAudio.setPlayMode(btn.dataset.pmode));
        });
      }
      bgmBtn.addEventListener('click', () => {
        const opening = !player.classList.contains('open');
        player.classList.toggle('open', opening);
      });
      document.getElementById('mpClose').addEventListener('click', () => player.classList.remove('open'));
      mpPlay.addEventListener('click', () => window.GothicAudio.toggle());
      document.getElementById('mpPrev').addEventListener('click', () => window.GothicAudio.prev());
      document.getElementById('mpNext').addEventListener('click', () => window.GothicAudio.next());
      mpVol.addEventListener('input', e => window.GothicAudio.setVolume(e.target.value));
      const localInput = document.getElementById('mpLocalInput');
      if (localInput) {
        localInput.addEventListener('change', e => {
          const file = e.target.files && e.target.files[0];
          if (file) window.GothicAudio.loadLocalFile(file);
        });
      }
    }

    // 导出 / 导入个人图鉴进度（金印 + 收藏 + 笔记 + 积分）
    const exportBtn = document.getElementById('exportDataBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const payload = {
          unlocked: [...state.unlocked],
          favorites: [...state.favorites],
          notes: state.notes,
          score: state.score
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'lotm_coi_progress.json';
        a.click();
      });
    }
    const importInput = document.getElementById('importDataInput');
    if (importInput) {
      importInput.addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const d = JSON.parse(reader.result);
            if (Array.isArray(d.unlocked)) {
              state.unlocked = new Set(d.unlocked);
              localStorage.setItem('lotm_unlocked', JSON.stringify([...state.unlocked]));
            }
            if (Array.isArray(d.favorites)) {
              state.favorites = new Set(d.favorites);
              localStorage.setItem('lotm_favorites', JSON.stringify([...state.favorites]));
            }
            if (d.notes && typeof d.notes === 'object') {
              state.notes = d.notes;
              localStorage.setItem('lotm_notes', JSON.stringify(state.notes));
            }
            if (typeof d.score === 'number') {
              state.score = d.score;
              localStorage.setItem('lotm_score', String(state.score));
            }
            updateGlobalStats();
            renderGallery();
            spawnWhisper('“命运记录已成功恢复。”');
          } catch (_) {
            spawnWhisper('“解析失败，请确认是有效的 JSON 备份文件。”');
          }
        };
        reader.readAsText(file);
      });
    }

    // 收藏筛选按钮
    const favFilterBtn = document.getElementById('galleryFavBtn');
    if (favFilterBtn) {
      favFilterBtn.addEventListener('click', () => {
        state.galleryOnlyFav = !state.galleryOnlyFav;
        favFilterBtn.classList.toggle('active', state.galleryOnlyFav);
        renderGallery();
      });
    }

    // 四套主题循环切换
    document.getElementById('themeToggle').addEventListener('click', () => {
      const idx = THEME_ORDER.indexOf(state.theme);
      applyTheme(THEME_ORDER[(idx + 1) % THEME_ORDER.length]);
    });

    // 防剧透开关
    document.getElementById('spoilerToggle').addEventListener('click', () => {
      state.spoilerHide = !state.spoilerHide;
      document.getElementById('spoilerToggle').classList.toggle('active', state.spoilerHide);
      document.getElementById('spoilerLabel').textContent = state.spoilerHide ? '防剧透已开' : '完整剧透';
      if (state.view === 'paths') renderTimeline();
      if (state.view === 'gallery') renderGallery();
      if (state.selectedCharId && document.getElementById('charDrawer').classList.contains('open')) {
        openDrawer(state.selectedCharId);
      }
    });

    // 点击灵性值恢复理智
    document.getElementById('sanityBox').addEventListener('click', () => {
      updateSanity(25);
      spawnWhisper('“赞美愚者先生，你的思绪已恢复清明。”');
    });
    document.getElementById('gameWhisperBtn').addEventListener('click', () => {
      updateSanity(-18);
    });

    // 星图筛选
    document.querySelectorAll('.era-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.era-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.era = btn.dataset.era;
        applyGraphFilters();
      });
    });
    document.getElementById('graphSearch').addEventListener('input', e => {
      state.search = e.target.value;
      applyGraphFilters();
    });
    document.getElementById('factionFilter').addEventListener('change', e => {
      state.faction = e.target.value;
      applyGraphFilters();
    });

    // 路径与图鉴筛选
    ['pathSearch', 'pathFactionFilter', 'pathBookFilter'].forEach(id => {
      document.getElementById(id).addEventListener('input', renderTimeline);
      document.getElementById(id).addEventListener('change', renderTimeline);
    });
    ['gallerySearch', 'galleryFactionFilter', 'galleryStatusFilter', 'galleryTierFilter'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.addEventListener('input', renderGallery); el.addEventListener('change', renderGallery); }
    });

    // 抽屉关闭与全局快捷键
    document.getElementById('drawerClose').addEventListener('click', closeDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
        e.preventDefault();
        const activePanel = document.querySelector('.view-panel.active');
        const input = activePanel && activePanel.querySelector('input[type="search"]');
        if (input) input.focus();
      }
    });

    // 因果寻径与 1 跳聚焦
    populatePathFinderSelects();
    document.getElementById('pfRunBtn').addEventListener('click', () => {
      const a = document.getElementById('pfStart').value;
      const b = document.getElementById('pfEnd').value;
      highlightPathResult(findShortestPath(a, b));
      window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'path_find' } }));
    });
    document.getElementById('pfClearBtn').addEventListener('click', clearGraphHighlight);
    document.getElementById('focusKleinBtn').addEventListener('click', () => focusOneHop('klein'));
    document.getElementById('focusLumianBtn').addEventListener('click', () => focusOneHop('lumian'));

    // 初始化关系星图与五个小游戏
    computeInitialPositions();
    renderClusterChips();
    renderGraphLegend();
    drawGraph();
    bindGraphEvents();

    // 智能舒展 & 鹰眼雷达点击平移
    const relaxBtn = document.getElementById('relaxLayoutBtn');
    if (relaxBtn) relaxBtn.addEventListener('click', () => relaxLayout(55, true));
    const mmWrap = document.getElementById('graphMinimapWrap');
    const mmSvg = document.getElementById('graphMinimap');
    if (mmWrap && mmSvg) {
      mmWrap.addEventListener('click', e => {
        const rect = mmSvg.getBoundingClientRect();
        const gx = ((e.clientX - rect.left) / rect.width) * GRAPH_W;
        const gy = ((e.clientY - rect.top) / rect.height) * GRAPH_H;
        state.panX = (GRAPH_W / 2) - gx * state.zoom;
        state.panY = (GRAPH_H / 2) - gy * state.zoom;
        updateViewportTransform();
      });
    }
    renderQuiz();
    startGuessRound();
    renderMatchIntro();
    renderDailyFortune(false);
    initDuelSimulator();

    function addCustomCharacter(charObj, relList = []) {
      if (!charObj || !charObj.id) return false;
      const existingIdx = CHARS.findIndex(c => c.id === charObj.id);
      if (existingIdx >= 0) {
        CHARS[existingIdx] = charObj;
        for (let i = RELS.length - 1; i >= 0; i--) {
          if (RELS[i].from === charObj.id || RELS[i].to === charObj.id) RELS.splice(i, 1);
        }
      } else {
        CHARS.push(charObj);
      }
      CHAR_MAP[charObj.id] = charObj;
      relList.forEach(r => {
        if (r && CHAR_MAP[r.from] && CHAR_MAP[r.to]) RELS.push(r);
      });
      computeInitialPositions();
      drawGraph();
      populatePathFinderSelects();
      updateGlobalStats();
      renderGallery();
      renderTimeline();
      return true;
    }

    function removeCustomCharacter(charId) {
      const idx = CHARS.findIndex(c => c.id === charId);
      if (idx < 0) return false;
      CHARS.splice(idx, 1);
      delete CHAR_MAP[charId];
      for (let i = RELS.length - 1; i >= 0; i--) {
        if (RELS[i].from === charId || RELS[i].to === charId) RELS.splice(i, 1);
      }
      computeInitialPositions();
      drawGraph();
      populatePathFinderSelects();
      updateGlobalStats();
      renderGallery();
      renderTimeline();
      return true;
    }

    // 暴露轻量全局桥接对象，供 immersive.js / quality_upgrade.js / atelier_and_pwa.js 零耦合联动
    window.LOTMApp = {
      openDrawer,
      switchView,
      state,
      CHARS,
      CHAR_MAP,
      RELS,
      FACTIONS,
      nodeEls,
      edgeEls,
      simNodes,
      updateSanity,
      spawnWhisper,
      addScore,
      renderBronzeTable,
      openArtworkLightbox,
      applyGraphFilters,
      findShortestPath,
      getFactionColor,
      renderPortraitHTML,
      svgEl,
      renderWorldMap,
      updateViewportTransform,
      addCustomCharacter,
      removeCustomCharacter,
      getDivineTier,
      applyTheme
    };
    window.dispatchEvent(new CustomEvent('lotm:ready'));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
