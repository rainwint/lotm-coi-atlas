// ============================================================
// 诡秘之主 × 宿命之环 — 博物馆级体验套件 (museum_suite.js)
// 1. 轻敲眉心 · 全站灵视透视镜 (快捷键 V)
// 2. 卢浮宫典藏画册翻书 2.0（左图右文+首字下沉+火漆印）+ 实体 PDF 打印工坊 + 3×3 样张预览
// 3. 深夜伴读暗房模式 + 15/30/60 分钟音乐渐弱助眠定时器
// 4. 星图电影级自动导览 (Cinema Camera Tour)
// ============================================================
(function () {
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sfx(name) {
    if (window.GothicAudio && typeof window.GothicAudio[name] === 'function') {
      window.GothicAudio[name]();
    }
  }

  // ============================================================
  // 1. 轻敲眉心 · 全站灵视透视镜 (快捷键 V)
  // ============================================================
  function initSpiritVisionLens() {
    const app = window.LOTMApp;
    const btn = document.getElementById('spiritLensBtn');
    const label = document.getElementById('lensLabel');
    const ring = document.getElementById('spiritLensRing');
    const hud = document.getElementById('spiritLensHud');
    if (!app || !ring || !hud) return;

    let active = false;
    let rafPending = false;
    let lastE = null;

    function toggleLens(next) {
      active = next !== undefined ? Boolean(next) : !active;
      document.body.classList.toggle('spirit-lens-on', active);
      btn?.classList.toggle('active', active);
      if (label) label.textContent = active ? '灵视已开 (V)' : '灵视透镜 (V)';
      if (active) {
        sfx('playMirrorRipple');
        if (app.spawnWhisper) app.spawnWhisper('◎ 轻敲眉心两下——灵视已开启（再按 V 关闭）');
      } else {
        hud.style.opacity = '0';
      }
    }

    btn?.addEventListener('click', () => toggleLens());

    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() !== 'v' || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      toggleLens();
    });

    document.addEventListener('pointermove', (e) => {
      if (!active) return;
      lastE = e;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const ev = lastE;
        if (!ev) return;
        ring.style.left = `${ev.clientX}px`;
        ring.style.top = `${ev.clientY}px`;

        let text = '';
        let auraCol = '#fde68a';
        const card = ev.target && ev.target.closest ? ev.target.closest('.tarot-card, .atlas-card, .table-seat') : null;
        if (card) {
          if (card.classList.contains('tarot-card')) {
            const nameEl = card.querySelector('.tarot-name, h3, strong');
            const name = nameEl ? nameEl.textContent.trim().split('（')[0] : '';
            const c = (app.CHARS || []).find(x => x.name.startsWith(name));
            if (c) {
              const tier = app.getDivineTier ? app.getDivineTier(c) : 'mortal';
              auraCol = tier === 'pillar' ? '#c084fc' : (tier === 'god' ? '#facc15' : (tier === 'angel' ? '#60a5fa' : '#4ade80'));
              const qEntry = (window.CHAR_QUOTES || {})[c.id];
              text = `<strong>灵体色层 · ${tier === 'pillar' ? '不可直视的旧日紫金' : tier === 'god' ? '璀璨真神金辉' : tier === 'angel' ? '星界天使蔚蓝' : '凡人暖玉灵光'}</strong><span>${escHtml((qEntry && qEntry.highlight || c.bio || c.pathway || '').slice(0, 56))}</span>`;
            }
          } else if (card.classList.contains('atlas-card')) {
            const h3 = card.querySelector('h3');
            auraCol = '#fb7185';
            text = `<strong>隐秘灵性印记</strong><span>${escHtml(h3 ? h3.textContent.trim() : '古老典籍')} · 隐隐泛起历史余波与污染警戒</span>`;
          }
        }

        if (text) {
          hud.innerHTML = `<i style="background:${auraCol}"></i><div>${text}</div>`;
          hud.style.left = `${Math.min(window.innerWidth - 290, ev.clientX + 28)}px`;
          hud.style.top = `${Math.max(12, ev.clientY - 24)}px`;
          hud.style.opacity = '1';
        } else {
          hud.style.opacity = '0';
        }
      });
    }, { passive: true });
  }

  // ============================================================
  // 2. 卢浮宫典藏画册翻书 2.0 & 实体 PDF 打印工坊 + 3×3 样张预览
  // ============================================================
  function initGrimoireAndPrintStudio() {
    const app = window.LOTMApp;
    const root = document.getElementById('grimoireRoot');
    const printBox = document.getElementById('printBookContainer');
    if (!app || !root || !printBox) return;

    let bookId = 'chars'; // chars | volumes | diaries | artifacts
    let spreadIdx = 0;
    let showPreview = false;

    function getDeckCards(scope) {
      if (scope === 'tarot') {
        const ids = [...new Set((window.TAROT_SEATS || []).map(s => s.charId).filter(Boolean))];
        return ids.map(id => app.CHAR_MAP[id]).filter(Boolean);
      }
      if (scope === 'oil') {
        const oilSet = new Set(['alger','alista','amon','anthony','aucuses','audrey','cattleya','cheek','derrick','franca','herabergen','jenna','klein','leonard','lilith','maric','medici','mgod','pallez','sharron','will','xio']);
        return (app.CHARS || []).filter(c => oilSet.has(c.id));
      }
      return [...(app.CHARS || [])];
    }

    function getTextPages() {
      if (bookId === 'volumes') {
        return (window.BOOK_VOLUMES || []).map(v => ({
          kicker: v.book === 1 ? '第一部 · 诡秘之主' : '第二部 · 宿命之环',
          title: v.title,
          sub: `${v.stage} · ${v.seqArc}`,
          body: `主要马甲：${v.disguise}\n宿敌：${v.antagonist}\n高光名场面：${v.highlight}`
        }));
      }
      if (bookId === 'diaries') {
        const all = [...(window.ROSELLE_DIARIES || []), ...(window.ROSELLE_DIARY_ARCHIVE || [])];
        return all.map(d => ({
          kicker: d.date || '罗塞尔手书',
          title: d.title,
          sub: '黄涛 · 泛黄中文羊皮纸原件',
          body: d.text
        }));
      }
      return (window.SEALED_ARTIFACTS_ARCHIVE || []).map(a => ({
        kicker: `${a.grade} · ${a.origin || '教会秘藏'}`,
        title: a.code === '神奇物品' ? a.name : `${a.code} · ${a.name}`,
        sub: a.book === 2 ? '第二部专属器物' : (a.book === 'both' ? '双部贯通器物' : '第一部经典器物'),
        body: `【能力】${a.ability}\n\n【代价】${a.downside}\n\n【收容】${a.containment}`
      }));
    }

    function renderSpreadHtml() {
      if (bookId === 'chars') {
        const chars = app.CHARS || [];
        if (spreadIdx >= chars.length) spreadIdx = 0;
        const c = chars[spreadIdx];
        if (!c) return { html: '', totalSpreads: 1, counter: '0 / 0' };
        const tier = app.getDivineTier ? app.getDivineTier(c) : 'mortal';
        const sealLabel = tier === 'pillar' ? '支柱 · 旧日' : (tier === 'god' ? '序列0 · 真神' : (tier === 'angel' ? '天使位阶' : '非凡图录'));
        const qEntry = (window.CHAR_QUOTES || {})[c.id];
        const quote = qEntry && qEntry.quotes && qEntry.quotes[0] ? qEntry.quotes[0].text : '';
        return {
          totalSpreads: chars.length,
          counter: `第 ${spreadIdx + 1} / ${chars.length} 位`,
          html: `
            <div class="grimoire-spread">
              <article class="grimoire-page left art-page">
                <div class="gp-portrait-frame">
                  ${app.renderPortraitHTML ? app.renderPortraitHTML(c) : ''}
                  <span class="gp-wax-seal seal-${tier}">${sealLabel}</span>
                </div>
                <div class="gp-plate-cap">PLATE ${String(spreadIdx + 1).padStart(2, '0')} · ${escHtml((c.en || c.alias || c.tarot || '').toUpperCase())}</div>
                <div class="gp-num">— ${spreadIdx * 2 + 1} —</div>
              </article>
              <div class="grimoire-spine"></div>
              <article class="grimoire-page right text-page">
                <div class="gp-kicker">${escHtml(c.pathway || '未知途径')} · ${escHtml(c.seqCurrent || '')}</div>
                <h3>${escHtml(c.name.split('（')[0])}</h3>
                <div class="gp-sub">${escHtml(c.alias || c.tarot || '星界铭文档案')}</div>
                <p class="gp-dropcap">${escHtml(c.bio || c.summary || '')}</p>
                ${quote ? `<blockquote class="gp-quote-box">${escHtml(quote)}</blockquote>` : ''}
                <button class="pill-btn" id="grimOpenCharBtn" style="margin-top:12px;">展开完整人物档案 →</button>
                <div class="gp-num">— ${spreadIdx * 2 + 2} —</div>
              </article>
            </div>`,
          activeCharId: c.id
        };
      }

      const pages = getTextPages();
      const totalSpreads = Math.max(1, Math.ceil(pages.length / 2));
      if (spreadIdx >= totalSpreads) spreadIdx = 0;
      const left = pages[spreadIdx * 2];
      const right = pages[spreadIdx * 2 + 1];
      return {
        totalSpreads,
        counter: `第 ${spreadIdx * 2 + 1}–${Math.min(pages.length, spreadIdx * 2 + 2)} / ${pages.length} 页`,
        html: `
          <div class="grimoire-spread">
            <article class="grimoire-page left">
              ${left ? `
                <div class="gp-kicker">${escHtml(left.kicker)}</div>
                <h3>${escHtml(left.title)}</h3>
                <div class="gp-sub">${escHtml(left.sub)}</div>
                <p class="gp-dropcap">${escHtml(left.body)}</p>
                <div class="gp-num">— ${spreadIdx * 2 + 1} —</div>` : ''}
            </article>
            <div class="grimoire-spine"></div>
            <article class="grimoire-page right">
              ${right ? `
                <div class="gp-kicker">${escHtml(right.kicker)}</div>
                <h3>${escHtml(right.title)}</h3>
                <div class="gp-sub">${escHtml(right.sub)}</div>
                <p class="gp-dropcap">${escHtml(right.body)}</p>
                <div class="gp-num">— ${spreadIdx * 2 + 2} —</div>` : `<div class="gp-end">✦ 本卷完 ✦</div>`}
            </article>
          </div>`
      };
    }

    function renderPreviewHtml() {
      if (!showPreview) return '';
      const scope = document.getElementById('printDeckScope')?.value || 'tarot';
      const sample = getDeckCards(scope).slice(0, 6);
      const backs = [0, 1, 2].map(() => `
        <div class="tarot-prev-cell back">
          <span>◎</span>
          <small>源堡 · 灰雾</small>
        </div>`).join('');
      return `
        <div class="tarot-preview-grid" id="tarotSheetPreview">
          ${sample.map(c => `
            <div class="tarot-prev-cell">
              <div class="tprev-art">${app.renderPortraitHTML ? app.renderPortraitHTML(c) : ''}</div>
              <strong>${escHtml(c.name.split('（')[0])}</strong>
            </div>`).join('')}
          ${backs}
        </div>`;
    }

    function render() {
      const prevScope = document.getElementById('printDeckScope')?.value || 'tarot';
      const sp = renderSpreadHtml();

      root.innerHTML = `
        <div class="grimoire-toolbar">
          <div class="era-switch">
            <button class="era-btn ${bookId === 'chars' ? 'active' : ''}" data-gbook="chars">80 人物画册</button>
            <button class="era-btn ${bookId === 'volumes' ? 'active' : ''}" data-gbook="volumes">16 卷分卷拆解</button>
            <button class="era-btn ${bookId === 'diaries' ? 'active' : ''}" data-gbook="diaries">18 篇罗塞尔日记</button>
            <button class="era-btn ${bookId === 'artifacts' ? 'active' : ''}" data-gbook="artifacts">68 件封印物密档</button>
          </div>
          <div class="grimoire-pager">
            <button class="btn-ghost" id="grimPrevBtn" ${spreadIdx <= 0 ? 'disabled' : ''}>← 上一页</button>
            <span>${sp.counter}</span>
            <button class="btn-ghost" id="grimNextBtn" ${spreadIdx >= sp.totalSpreads - 1 ? 'disabled' : ''}>下一页 →</button>
          </div>
        </div>

        <div class="grimoire-book" id="grimoireBook">${sp.html}</div>

        <div class="print-studio-grid">
          <section class="print-card">
            <h3>❖ 一键排版《双部精装典藏设定全书》PDF</h3>
            <p>自动生成复古封面、目录与清晰双栏印刷排印，调用浏览器「另存为 PDF」即可直接装订收藏。</p>
            <div class="print-checks">
              <label><input type="checkbox" id="pcChars" checked /> 80 位人物志</label>
              <label><input type="checkbox" id="pcArts" checked /> 68 件封印物</label>
              <label><input type="checkbox" id="pcRituals" checked /> 22 途径晋升仪式</label>
              <label><input type="checkbox" id="pcDiaries" checked /> 18 篇罗塞尔日记</label>
              <label><input type="checkbox" id="pcMessengers" checked /> 16 大灵界信使</label>
              <label><input type="checkbox" id="pcRelLore" /> 60 段关系小传</label>
            </div>
            <button class="btn-primary" id="printBookBtn">✦ 生成精装书册 PDF</button>
          </section>

          <section class="print-card">
            <h3>◈ 一键排版《3×3 可裁切实体塔罗牌组》PDF</h3>
            <p>自动按标准卡面 3×3 排版并附带裁切虚线与统一黑金源堡牌背页，打印裁开即得实体典藏桌游牌！</p>
            <div class="print-checks" style="align-items:center;">
              <select id="printDeckScope" class="select-input">
                <option value="tarot" ${prevScope === 'tarot' ? 'selected' : ''}>22 大阿卡那核心人物</option>
                <option value="oil" ${prevScope === 'oil' ? 'selected' : ''}>已生成油画立绘（22 张）</option>
                <option value="all" ${prevScope === 'all' ? 'selected' : ''}>全员 80 张人物塔罗卡</option>
              </select>
              <button class="btn-ghost" id="previewTarotSheetBtn" style="padding:6px 12px;font-size:0.78rem;">${showPreview ? '隐藏样张' : '◎ 预览 3×3 样张'}</button>
            </div>
            <div id="tarotPreviewMount">${showPreview ? renderPreviewHtml() : ''}</div>
            <button class="btn-primary" id="printTarotDeckBtn">✦ 生成实体塔罗牌组 PDF</button>
          </section>
        </div>`;

      root.querySelectorAll('[data-gbook]').forEach(btn => {
        btn.addEventListener('click', () => {
          bookId = btn.dataset.gbook;
          spreadIdx = 0;
          sfx('playPageTurn');
          render();
        });
      });

      const flip = (delta) => {
        const next = spreadIdx + delta;
        if (next < 0 || next >= sp.totalSpreads) return;
        const bookEl = document.getElementById('grimoireBook');
        if (bookEl) bookEl.classList.add(delta > 0 ? 'flip-next' : 'flip-prev');
        sfx('playPageTurn');
        setTimeout(() => { spreadIdx = next; render(); }, 180);
      };

      document.getElementById('grimPrevBtn')?.addEventListener('click', () => flip(-1));
      document.getElementById('grimNextBtn')?.addEventListener('click', () => flip(1));
      document.getElementById('grimOpenCharBtn')?.addEventListener('click', () => {
        if (sp.activeCharId) app.openDrawer(sp.activeCharId);
      });
      document.getElementById('previewTarotSheetBtn')?.addEventListener('click', () => {
        showPreview = !showPreview;
        sfx('playPageTurn');
        render();
      });
      document.getElementById('printDeckScope')?.addEventListener('change', () => {
        if (showPreview) {
          const mount = document.getElementById('tarotPreviewMount');
          if (mount) mount.innerHTML = renderPreviewHtml();
        }
      });
      document.getElementById('printBookBtn')?.addEventListener('click', generateFullBookPdf);
      document.getElementById('printTarotDeckBtn')?.addEventListener('click', generateTarotDeckPdf);
    }

    function runPrint(html) {
      printBox.innerHTML = html;
      document.body.classList.add('printing-book');
      setTimeout(() => window.print(), 120);
    }

    function buildFullBookHtml() {
      const incChars = document.getElementById('pcChars')?.checked ?? true;
      const incArts = document.getElementById('pcArts')?.checked ?? true;
      const incRit = document.getElementById('pcRituals')?.checked ?? true;
      const incDia = document.getElementById('pcDiaries')?.checked ?? true;
      const incMsg = document.getElementById('pcMessengers')?.checked ?? true;
      const incRel = document.getElementById('pcRelLore')?.checked ?? true;

      const ARTIFACT_ART = new Set([
        'sa_hunger', 'sa_008', 'sa_005', 'sa_dice', 'sa_002', 'sa_seaskepter',
        'sa_azik_whistle', 'sa_lies', 'sa_blasphemy_cards', 'sa_lifestaff',
        'sa_deathknell', 'sa_fallen_mercury',
        'sa_arodes', 'sa_168', 'sa_001', 'sa_003',
        'sa_062', 'sa_amon_monocle', 'sa_ship_future', 'sa_ship_golden_dream'
      ]);
      const artsList = window.SEALED_ARTIFACTS_ARCHIVE || [];
      const totalPaintings = app.CHARS.length + ARTIFACT_ART.size;

      const parts = [`
        <div class="pb-cover">
          <div class="pb-eyebrow">LORD OF MYSTERIES × CIRCLE OF INEVITABILITY</div>
          <h1>诡秘之主 × 宿命之环<br/>${totalPaintings} 幅全彩精装典藏设定全书</h1>
          <p>收录 ${app.CHARS.length} 人物油画 · ${app.RELS.length} 因果连线 · ${artsList.length} 封印物神器（含 ${ARTIFACT_ART.size} 幅静物油画）· 9/9 九大源质 · ${(window.SECRET_ORGS || []).length} 隐秘组织</p>
          <div class="pb-date">编印日期：${new Date().toLocaleDateString('zh-CN')}</div>
        </div>`];

      if (incChars) {
        const factions = app.FACTIONS || {};
        const groups = Object.keys(factions);
        let charHtml = '';
        groups.forEach(fk => {
          const list = app.CHARS.filter(c => c.faction === fk);
          if (!list.length) return;
          charHtml += `<h3 class="pb-faction-title">${escHtml(factions[fk].name || fk)}（${list.length} 位）</h3>`;
          charHtml += list.map(c => {
            const q = (window.CHAR_QUOTES && window.CHAR_QUOTES[c.id]?.quotes?.[0]?.text) || c.quote || '';
            return `<div class="pb-entry-art">
              <img src="portraits/${escHtml(c.id)}.jpg" alt="${escHtml(c.name)}">
              <div>
                <strong>${escHtml(c.name)}</strong>
                <small>${escHtml(c.tarot || '')} · ${escHtml(c.pathway || '')} · ${escHtml(c.seqCurrent || '')}</small>
                <p>${escHtml((c.bio || c.summary || '').slice(0, 120))}</p>
                ${q ? `<em>${escHtml(q)}</em>` : ''}
              </div>
            </div>`;
          }).join('');
        });
        parts.push(`<section class="pb-chapter"><h2>卷一 · 全彩人物档案志（${app.CHARS.length} 位 · 全幅古典油画）</h2><div class="pb-char-grid">${charHtml}</div></section>`);
      }
      if (incArts) {
        parts.push(`<section class="pb-chapter"><h2>卷二 · 封印物与神奇物品档案室（${artsList.length} 件 · 含 ${ARTIFACT_ART.size} 幅静物油画）</h2><div class="pb-char-grid">` +
          artsList.map(a => ARTIFACT_ART.has(a.id)
            ? `<div class="pb-entry-art"><img src="artifacts/${escHtml(a.id)}.jpg?v=2" alt="${escHtml(a.name)}"><div><strong>${escHtml(a.code)} · ${escHtml(a.name)}</strong><small>${escHtml(a.grade)} · ${escHtml(a.origin || '')}</small><p>能力：${escHtml(a.ability)}｜代价：${escHtml(a.downside)}</p></div></div>`
            : `<div class="pb-entry"><strong>${escHtml(a.code)} · ${escHtml(a.name)}</strong><small>${escHtml(a.grade)} · ${escHtml(a.origin || '')}</small><p>能力：${escHtml(a.ability)}｜代价：${escHtml(a.downside)}</p></div>`).join('') +
          `</div></section>`);
      }
      if (incRit) {
        parts.push(`<section class="pb-chapter"><h2>卷三 · 22 途径中高级晋升仪式全典</h2><div class="pb-two-col">` +
          (window.PROMOTION_RITUALS || []).map(p => `<div class="pb-entry"><strong>${escHtml(p.pathway)}（${escHtml(p.sefirot)}）</strong><p>${(p.rituals || []).map(r => `${escHtml(r.seq)}·${escHtml(r.name)}`).join('；')}</p></div>`).join('') +
          `</div></section>`);
      }
      if (incDia) {
        const all = [...(window.ROSELLE_DIARIES || []), ...(window.ROSELLE_DIARY_ARCHIVE || [])];
        parts.push(`<section class="pb-chapter"><h2>卷四 · 罗塞尔大帝日记全辑（${all.length} 篇）</h2>` +
          all.map(d => `<div class="pb-entry"><strong>${escHtml(d.date)} · ${escHtml(d.title)}</strong><p>${escHtml(d.text)}</p></div>`).join('') +
          `</section>`);
      }
      if (incMsg) {
        parts.push(`<section class="pb-chapter"><h2>卷五 · 灵界特色信使图鉴（${(window.SPIRIT_MESSENGERS || []).length} 位）</h2><div class="pb-two-col">` +
          (window.SPIRIT_MESSENGERS || []).map(m => `<div class="pb-entry"><strong>${escHtml(m.name)}</strong><p>${escHtml(m.trait || '')}。报酬：${escHtml(m.fee || '')}</p></div>`).join('') +
          `</div></section>`);
      }
      if (incRel) {
        parts.push(`<section class="pb-chapter"><h2>卷六 · 双人因果渊源小传（${(window.RELATION_LORE || []).length} 段）</h2><div class="pb-two-col">` +
          (window.RELATION_LORE || []).map(r => `<div class="pb-entry"><strong>${escHtml(r.title)}</strong><p>${escHtml(r.summary)}</p></div>`).join('') +
          `</div></section>`);
      }
      return parts.join('');
    }

    function generateFullBookPdf() {
      runPrint(buildFullBookHtml());
    }
    window.LOTMPrintBook = generateFullBookPdf;
    window.LOTMPrintBookHtml = buildFullBookHtml;

    function generateTarotDeckPdf() {
      const scope = document.getElementById('printDeckScope')?.value || 'tarot';
      const cards = getDeckCards(scope);
      const chunks = [];
      for (let i = 0; i < cards.length; i += 9) chunks.push(cards.slice(i, i + 9));
      const pagesHtml = chunks.map(group => `
        <div class="pb-tarot-sheet">
          ${group.map(c => `
            <div class="pb-tarot-cell">
              <div class="pb-tarot-art">${app.renderPortraitHTML ? app.renderPortraitHTML(c) : ''}</div>
              <strong>${escHtml(c.name.split('（')[0])}</strong>
              <small>${escHtml((c.pathway || '').split(' / ')[0])} · ${escHtml((c.seqCurrent || '').split(' ')[0])}</small>
            </div>`).join('')}
        </div>`).join('');

      const backSheet = `<div class="pb-tarot-sheet">${Array.from({ length: 9 }, () => `
        <div class="pb-tarot-cell back">
          <div class="pb-back-sigil">◎</div>
          <strong>源堡 · 灰雾</strong>
          <small>LORD OF MYSTERIES</small>
        </div>`).join('')}</div>`;

      runPrint(pagesHtml + backSheet);
    }

    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-book');
    });

    render();
  }

  // ============================================================
  // 3. 深夜伴读暗房模式 & 15/30/60 分钟音乐渐弱助眠定时
  // ============================================================
  function initLateNightMode() {
    const btn = document.getElementById('nightReadBtn');
    const bar = document.getElementById('nightReadBar');
    const exitBtn = document.getElementById('nightReadExitBtn');
    const status = document.getElementById('nightTimerStatus');
    if (!btn || !bar) return;

    let on = false;
    let sleepTimer = null;
    let remainSec = 0;

    function fmt(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function clearSleep() {
      if (sleepTimer) { clearInterval(sleepTimer); sleepTimer = null; }
      remainSec = 0;
      if (status) status.textContent = '未定时';
      bar.querySelectorAll('[data-sleep]').forEach(b => b.classList.remove('active'));
    }

    function setNightMode(next) {
      on = next !== undefined ? Boolean(next) : !on;
      document.body.classList.toggle('night-reading-mode', on);
      btn.classList.toggle('active', on);
      bar.classList.toggle('open', on);
      if (on) {
        if (window.GothicAudio && window.GothicAudio.setSoundscape) {
          window.GothicAudio.setSoundscape('rain', 0.3);
          window.GothicAudio.setSoundscape('fire', 0.24);
        }
        sfx('playMirrorRipple');
      } else {
        clearSleep();
      }
    }

    btn.addEventListener('click', () => setNightMode());
    exitBtn?.addEventListener('click', () => setNightMode(false));

    bar.querySelectorAll('[data-sleep]').forEach(tb => {
      tb.addEventListener('click', () => {
        const mins = Number(tb.dataset.sleep) || 15;
        clearSleep();
        tb.classList.add('active');
        remainSec = mins * 60;
        if (status) status.textContent = `倒计时 ${fmt(remainSec)}`;
        sleepTimer = setInterval(() => {
          remainSec -= 1;
          if (status) status.textContent = `倒计时 ${fmt(Math.max(0, remainSec))}`;
          if (remainSec <= 0) {
            clearSleep();
            if (window.GothicAudio) {
              if (window.GothicAudio.setVolume) window.GothicAudio.setVolume(0.1);
              if (window.GothicAudio.enabled && window.GothicAudio.toggle) window.GothicAudio.toggle();
            }
            if (status) status.textContent = '已轻柔入眠 ✦';
          }
        }, 1000);
      });
    });
  }

  // ============================================================
  // 4. 星图电影级自动镜头导览 (Cinema Camera Tour)
  // ============================================================
  function initCinemaTour() {
    const app = window.LOTMApp;
    const btn = document.getElementById('cinemaTourBtn');
    const bar = document.getElementById('cinemaTourBar');
    if (!app || !btn || !bar) return;

    const CHAPTERS = [
      {
        title: '第一幕 · 廷根微光',
        narration: '1349年夏，周明瑞于黑荆棘安保公司醒来——灰眸队长邓恩与老尼尔照亮了他最初的非凡之路。',
        focusIds: ['klein', 'dunn', 'oldneil', 'daly', 'leonard'],
        zoom: 1.75
      },
      {
        title: '第二幕 · 灰雾初聚',
        narration: '周一 15:00 青铜长桌之上，“正义”“倒吊人”“太阳”“魔术师”接连落座，改变双部纪元的秘密结社就此诞生。',
        focusIds: ['klein', 'audrey', 'alger', 'derrick', 'fors', 'xio', 'emlyn'],
        zoom: 1.5
      },
      {
        title: '第三幕 · 源堡死战',
        narration: '阿蒙轻轻扶正水晶单片眼镜，天尊意志在梦境深处低语——愚者押上全部人性守住那顶沉重的冠冕。',
        focusIds: ['klein', 'amon', 'cw', 'adam', 'pallez'],
        zoom: 1.85
      },
      {
        title: '第四幕 · 众神黄昏',
        narration: '黑夜女神布局千年收束永暗权柄，大地母神莉莉丝揭开惊天身份反转，第四纪余波在神战中清算。',
        focusIds: ['evernight', 'lilith', 'leodero', 'aucuses', 'herabergen', 'badheil'],
        zoom: 1.55
      },
      {
        title: '第五幕 · 特里尔绯红',
        narration: '1358年，走出科尔杜废墟的卢米安与芙兰卡、简娜在地下墓穴与镜中特里尔交锋红天使梅迪奇。',
        focusIds: ['lumian', 'aurore', 'franca', 'jenna', 'medici', 'alista'],
        zoom: 1.75
      },
      {
        title: '第六幕 · 星空与宿命',
        narration: '堕落母神、欲望母树与宿命之环静静悬于星界之外——双部群星汇聚，迎接属于人类的终局破晓。',
        focusIds: ['mgod', 'mtod', 'coi', 'ga', 'cw', 'klein', 'lumian'],
        zoom: 1.15
      }
    ];

    let active = false;
    let idx = 0;
    let paused = false;
    let autoTimer = null;
    let animRaf = null;

    function clearHighlight() {
      app.nodeEls?.forEach(el => el.classList.remove('dimmed'));
      app.edgeEls?.forEach(({ line, lbl }) => { line.classList.remove('highlighted', 'dimmed'); lbl.classList.remove('show'); });
    }

    function animateCamera(targetZoom, targetPanX, targetPanY, dur = 820) {
      if (animRaf) cancelAnimationFrame(animRaf);
      const startZ = app.state.zoom || 1;
      const startX = app.state.panX || 0;
      const startY = app.state.panY || 0;
      const t0 = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const ease = 1 - Math.pow(1 - t, 3);
        app.state.zoom = startZ + (targetZoom - startZ) * ease;
        app.state.panX = startX + (targetPanX - startX) * ease;
        app.state.panY = startY + (targetPanY - startY) * ease;
        if (app.updateViewportTransform) app.updateViewportTransform();
        if (t < 1) animRaf = requestAnimationFrame(step);
      };
      animRaf = requestAnimationFrame(step);
    }

    function goChapter(nextIdx) {
      idx = (nextIdx + CHAPTERS.length) % CHAPTERS.length;
      const ch = CHAPTERS[idx];
      const keep = new Set(ch.focusIds);
      const pts = (app.simNodes || []).filter(n => keep.has(n.id));
      const cx = pts.length ? pts.reduce((s, n) => s + n.x, 0) / pts.length : 600;
      const cy = pts.length ? pts.reduce((s, n) => s + n.y, 0) / pts.length : 600;
      const tx = 600 - cx * ch.zoom;
      const ty = 600 - cy * ch.zoom;

      app.nodeEls?.forEach((el, id) => el.classList.toggle('dimmed', !keep.has(id)));
      app.edgeEls?.forEach(({ rel, line, lbl }) => {
        const hit = keep.has(rel.from) && keep.has(rel.to);
        line.classList.toggle('highlighted', hit);
        line.classList.toggle('dimmed', !hit);
        lbl.classList.toggle('show', hit);
      });

      animateCamera(ch.zoom, tx, ty);
      bar.innerHTML = `
        <div class="ct-copy">
          <strong>${escHtml(ch.title)}</strong>
          <span>${escHtml(ch.narration)}</span>
        </div>
        <div class="ct-actions">
          <button class="btn-ghost" id="ctPrevBtn">◀</button>
          <button class="btn-ghost" id="ctPauseBtn">${paused ? '▶ 继续' : '⏸ 暂停'}</button>
          <button class="btn-ghost" id="ctNextBtn">▶</button>
          <button class="btn-primary" id="ctEndBtn">✕ 结束导览</button>
        </div>`;

      document.getElementById('ctPrevBtn')?.addEventListener('click', () => { goChapter(idx - 1); resetAuto(); });
      document.getElementById('ctNextBtn')?.addEventListener('click', () => { goChapter(idx + 1); resetAuto(); });
      document.getElementById('ctPauseBtn')?.addEventListener('click', () => {
        paused = !paused;
        resetAuto();
        goChapter(idx);
      });
      document.getElementById('ctEndBtn')?.addEventListener('click', stopTour);
    }

    function resetAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      if (active && !paused) {
        autoTimer = setInterval(() => goChapter(idx + 1), 4800);
      }
    }

    function startTour() {
      if (window.LOTM3D && window.LOTM3D.isActive()) window.LOTM3D.set3DMode(false);
      active = true;
      paused = false;
      btn.classList.add('active');
      bar.classList.add('open');
      sfx('playCosmicBell');
      goChapter(0);
      resetAuto();
    }

    function stopTour() {
      active = false;
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      if (animRaf) { cancelAnimationFrame(animRaf); animRaf = null; }
      btn.classList.remove('active');
      bar.classList.remove('open');
      clearHighlight();
      animateCamera(1, 0, 0, 520);
    }

    btn.addEventListener('click', () => (active ? stopTour() : startTour()));
  }

  function boot() {
    initSpiritVisionLens();
    initGrimoireAndPrintStudio();
    initLateNightMode();
    initCinemaTour();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
