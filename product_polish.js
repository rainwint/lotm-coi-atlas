// ============================================================
// 诡秘之主 × 宿命之环 — 产品级跃升套件 (product_polish.js)
// 1. 全局浮层协调器（彻底消灭歌单 / 魔镜阿罗德斯 / 抽屉重叠）
// 2. 3 步电影级初次漫游导览（#tourOverlay）
// 3. 220 序列全景矩阵 & 横向同序列天梯 & 双途径逐级对照器 (#view-matrix220)
// 4. 贝克兰德侦探事务所 · 红线证据板悬疑探案 (#view-detective)
// 5. 灰雾跨设备同步密匙 Modal (#syncKeyModal)
// ============================================================
(function () {
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sfx(name, arg) {
    if (window.GothicAudio && typeof window.GothicAudio[name] === 'function') {
      window.GothicAudio[name](arg);
    }
  }

  function b64EncodeUtf8(str) {
    try {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    } catch (_) {
      return '';
    }
  }

  function b64DecodeUtf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  // ============================================================
  // 1. 全局浮层协调器（彻底杜绝遮挡与叠层）
  // ============================================================
  function initOverlayCoordinator() {
    const mp = document.getElementById('musicPlayer');
    const arrodes = document.getElementById('arrodesDrawer');
    const charDrawer = document.getElementById('charDrawer');
    const toolsPop = document.getElementById('toolsPopover');
    const toolsBtn = document.getElementById('toolsMenuBtn');
    const nightBar = document.getElementById('nightReadBar');

    function closeTools() {
      if (toolsPop && toolsPop.classList.contains('open')) {
        toolsPop.classList.remove('open');
        if (toolsBtn) toolsBtn.setAttribute('aria-expanded', 'false');
      }
    }

    function syncClasses() {
      document.body.classList.toggle('mp-open', Boolean(mp && mp.classList.contains('open')));
      document.body.classList.toggle('arrodes-open', Boolean(arrodes && arrodes.classList.contains('open')));
      document.body.classList.toggle('drawer-open', Boolean(charDrawer && charDrawer.classList.contains('open')));
      document.body.classList.toggle('nightbar-open', Boolean(nightBar && nightBar.classList.contains('open')));
    }

    if (mp) {
      new MutationObserver(() => {
        if (mp.classList.contains('open')) {
          if (arrodes && arrodes.classList.contains('open')) arrodes.classList.remove('open');
          closeTools();
        }
        syncClasses();
      }).observe(mp, { attributes: true, attributeFilter: ['class'] });
    }
    if (arrodes) {
      new MutationObserver(() => {
        if (arrodes.classList.contains('open')) {
          if (mp && mp.classList.contains('open')) mp.classList.remove('open');
          closeTools();
        }
        syncClasses();
      }).observe(arrodes, { attributes: true, attributeFilter: ['class'] });
    }
    if (charDrawer) {
      new MutationObserver(() => {
        if (charDrawer.classList.contains('open')) closeTools();
        syncClasses();
      }).observe(charDrawer, { attributes: true, attributeFilter: ['class'] });
    }
    if (nightBar) {
      new MutationObserver(syncClasses).observe(nightBar, { attributes: true, attributeFilter: ['class'] });
    }
    syncClasses();
  }

  // ============================================================
  // 2. 3 步电影级初次漫游导览
  // ============================================================
  function initFirstTimeTour() {
    const overlay = document.getElementById('tourOverlay');
    const openBtn = document.getElementById('tourOpenBtn');
    if (!overlay) return;

    const STEPS = [
      {
        title: '第一步 · 3D 源堡圣殿与独立拟真音效',
        desc: '点击顶部「❖ 3D神殿」可进入 WebGL 源堡青铜长桌圣殿（支持 WASD 漫步与把玩桌面圣物）；旁边的「🔊 音效·开」独立控制 17 组拟真音效，快捷键 M 一键静音。',
        target: '#palaceOpenBtn'
      },
      {
        title: '第二步 · 80 人关系星图 & 220 序列百科矩阵',
        desc: '四大主空间汇聚了双部 80 位核心人物与 191 条因果星轨。前往「典籍图鉴 → 220 序列全景矩阵」即可横向对照 22+1 条途径从序列 9 到序列 0 的全部魔药权柄。',
        target: '.nav-tabs'
      },
      {
        title: '第三步 · 牌局 2.0 · 红线侦探案卷 · 跨设备同步',
        desc: '在「非凡生涯」体验五幕 3v3 牌局、16 道控火炼金与侦探红线破案；在「⋯ 工具箱」里可生成「🔑 灰雾同步码」跨设备无痛迁移全部进度与收藏！',
        target: '#toolsMenuBtn'
      }
    ];

    let stepIdx = 0;

    function clearHighlight() {
      document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
    }

    function renderStep() {
      const st = STEPS[stepIdx];
      clearHighlight();
      const targetEl = document.querySelector(st.target);
      if (targetEl) targetEl.classList.add('tour-highlight');

      overlay.innerHTML = `
        <div class="tour-card" role="dialog" aria-label="漫游导览">
          <div class="tour-dots">${STEPS.map((_, i) => `<i class="${i === stepIdx ? 'active' : ''}"></i>`).join('')}</div>
          <h3>${escHtml(st.title)}</h3>
          <p>${escHtml(st.desc)}</p>
          <div class="tour-actions">
            <button type="button" class="btn-ghost" id="tourSkipBtn">跳过导览</button>
            <button type="button" class="btn-primary" id="tourNextBtn">${stepIdx >= STEPS.length - 1 ? '✦ 开始探索灰雾' : '下一步 →'}</button>
          </div>
        </div>`;

      document.getElementById('tourSkipBtn')?.addEventListener('click', closeTour);
      document.getElementById('tourNextBtn')?.addEventListener('click', () => {
        if (stepIdx < STEPS.length - 1) {
          stepIdx += 1;
          sfx('playUiClick');
          renderStep();
        } else {
          sfx('playWaxSeal');
          closeTour();
        }
      });
    }

    function openTour() {
      stepIdx = 0;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      renderStep();
    }

    function closeTour() {
      clearHighlight();
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      localStorage.setItem('lotm_tour_done', '1');
    }

    openBtn?.addEventListener('click', () => {
      document.getElementById('toolsPopover')?.classList.remove('open');
      openTour();
    });
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeTour();
    });
    window.LOTMTour = { openTour, closeTour };
  }

  // ============================================================
  // 3. 220 序列全景矩阵 & 横向同序列天梯 & 双途径逐级对照器
  // ============================================================
  function initMatrix220() {
    const root = document.getElementById('matrix220Root');
    const data = window.MATRIX_220_PATHWAYS || [];
    const app = window.LOTMApp;
    if (!root || !data.length || !app) return;

    const sefList = ['全部源质', ...new Set(data.map(p => p.sefirot))];
    let mode = 'matrix'; // matrix | ladder | compare
    let sefFilter = '全部源质';
    let tierFilter = 'all'; // all | low | demigod | angel | god
    let query = '';
    let selectedCell = { pwId: data[0].id, n: 0 };
    let ladderSeq = 0;
    let cmpA = 'fool';
    let cmpB = 'error';

    function matchTier(n) {
      if (tierFilter === 'all') return true;
      if (tierFilter === 'low') return n >= 5;
      if (tierFilter === 'demigod') return n === 4 || n === 3;
      if (tierFilter === 'angel') return n === 2 || n === 1;
      return n === 0;
    }

    function render() {
      root.innerHTML = `
        <div class="m220-shell">
          <div class="m220-mode-bar">
            <button type="button" class="era-btn ${mode === 'matrix' ? 'active' : ''}" data-mm="matrix">⊞ 全景 220 魔药矩阵 (${data.length * 10} 节点)</button>
            <button type="button" class="era-btn ${mode === 'ladder' ? 'active' : ''}" data-mm="ladder">≡ 横向同序列天梯对照</button>
            <button type="button" class="era-btn ${mode === 'compare' ? 'active' : ''}" data-mm="compare">⇄ 双途径逐级对照器</button>
          </div>
          ${mode === 'matrix' ? renderMatrixView() : (mode === 'ladder' ? renderLadderView() : renderCompareView())}
        </div>`;

      root.querySelectorAll('[data-mm]').forEach(b => {
        b.addEventListener('click', () => { mode = b.dataset.mm; sfx('playUiClick'); render(); });
      });

      if (mode === 'matrix') {
        document.getElementById('m220Search')?.addEventListener('input', (e) => {
          query = e.target.value;
          render();
          const inp = document.getElementById('m220Search');
          if (inp) { inp.focus(); inp.setSelectionRange(query.length, query.length); }
        });
        root.querySelectorAll('[data-msef]').forEach(b => {
          b.addEventListener('click', () => { sefFilter = b.dataset.msef; sfx('playUiClick'); render(); });
        });
        root.querySelectorAll('[data-mtier]').forEach(b => {
          b.addEventListener('click', () => { tierFilter = b.dataset.mtier; sfx('playUiClick'); render(); });
        });
        root.querySelectorAll('[data-mcell]').forEach(b => {
          b.addEventListener('click', () => {
            const [pwId, n] = b.dataset.mcell.split(':');
            selectedCell = { pwId, n: Number(n) };
            sfx('playStarChime');
            render();
          });
        });
      } else if (mode === 'ladder') {
        root.querySelectorAll('[data-lseq]').forEach(b => {
          b.addEventListener('click', () => { ladderSeq = Number(b.dataset.lseq); sfx('playUiClick'); render(); });
        });
      } else {
        document.getElementById('m220CmpA')?.addEventListener('change', (e) => { cmpA = e.target.value; sfx('playUiClick'); render(); });
        document.getElementById('m220CmpB')?.addEventListener('change', (e) => { cmpB = e.target.value; sfx('playUiClick'); render(); });
      }

      root.querySelectorAll('[data-mopen]').forEach(b => {
        b.addEventListener('click', () => app.openDrawer(b.dataset.mopen));
      });
    }

    function renderDetailBanner() {
      const pw = data.find(p => p.id === selectedCell.pwId) || data[0];
      const sq = pw.seq.find(s => s.n === selectedCell.n) || pw.seq[0];
      const adjNames = (pw.adjacent || []).map(id => (data.find(x => x.id === id) || {}).name).filter(Boolean);
      return `
        <div class="m220-detail" style="border-left:4px solid ${pw.color}">
          <div>
            <div class="m220-detail-kicker">${escHtml(pw.sefirot)} · ${escHtml(pw.outer)} · 序列 ${sq.n}</div>
            <h3 style="color:${pw.color}">${escHtml(sq.name)} <small>（${escHtml(pw.name)}）</small></h3>
            <p>${escHtml(sq.role)} ｜ <strong>神位/掌控：</strong>${escHtml(pw.god)} ｜ <strong>相邻途径：</strong>${adjNames.length ? adjNames.join(' / ') : '无（孤立源质）'}</p>
          </div>
          <div class="rel-chips">
            ${(pw.charIds || []).map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button type="button" class="rel-chip" data-mopen="${c.id}">${escHtml(c.name.split('（')[0])}</button>` : '';
            }).join('')}
          </div>
        </div>`;
    }

    function renderMatrixView() {
      const q = query.trim().toLowerCase();
      const filtered = data.filter(pw => {
        const sOk = sefFilter === '全部源质' || pw.sefirot === sefFilter;
        const qOk = !q || pw.name.toLowerCase().includes(q) || pw.sefirot.toLowerCase().includes(q) || pw.seq.some(s => s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q));
        return sOk && qOk;
      });
      const seqCols = [9,8,7,6,5,4,3,2,1,0].filter(matchTier);

      return `
        <div class="m220-filters">
          <input id="m220Search" class="search-input" style="max-width:240px;" type="search" value="${escHtml(query)}" placeholder="搜魔药名/权柄（如：奇迹师、魔女）…" />
          <div class="era-switch">
            <button type="button" class="era-btn ${tierFilter === 'all' ? 'active' : ''}" data-mtier="all">全部 9→0</button>
            <button type="button" class="era-btn ${tierFilter === 'low' ? 'active' : ''}" data-mtier="low">低中 9–5</button>
            <button type="button" class="era-btn ${tierFilter === 'demigod' ? 'active' : ''}" data-mtier="demigod">半神 4–3</button>
            <button type="button" class="era-btn ${tierFilter === 'angel' ? 'active' : ''}" data-mtier="angel">天使 2–1</button>
            <button type="button" class="era-btn ${tierFilter === 'god' ? 'active' : ''}" data-mtier="god">真神 0</button>
          </div>
        </div>
        <div class="m220-sef-row">
          ${sefList.map(sf => `<button type="button" class="filter-pill ${sefFilter === sf ? 'active' : ''}" data-msef="${escHtml(sf)}">${escHtml(sf)}</button>`).join('')}
        </div>
        ${renderDetailBanner()}
        <div class="m220-table-wrap">
          <table class="m220-table">
            <thead>
              <tr>
                <th class="m220-sticky">途径 / 源质</th>
                ${seqCols.map(n => `<th>序列 ${n}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${filtered.map(pw => `
                <tr>
                  <td class="m220-sticky" style="border-left:3px solid ${pw.color}">
                    <strong style="color:${pw.color}">${escHtml(pw.name)}</strong>
                    <small>${escHtml(pw.sefirot)}</small>
                  </td>
                  ${seqCols.map(n => {
                    const sq = pw.seq.find(x => x.n === n);
                    const isSel = selectedCell.pwId === pw.id && selectedCell.n === n;
                    const hit = q && sq && sq.name.toLowerCase().includes(q);
                    return `<td>
                      <button type="button" class="m220-cell ${isSel ? 'selected' : ''} ${hit ? 'hit' : ''} ${n === 0 ? 'god' : (n <= 2 ? 'angel' : '')}" data-mcell="${pw.id}:${n}">
                        ${escHtml(sq ? sq.name : '-')}
                      </button>
                    </td>`;
                  }).join('')}
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    }

    function renderLadderView() {
      return `
        <div class="m220-sef-row" style="margin-bottom:14px;">
          ${[9,8,7,6,5,4,3,2,1,0].map(n => `<button type="button" class="era-btn ${ladderSeq === n ? 'active' : ''}" data-lseq="${n}">序列 ${n}${n === 0 ? ' · 真神' : (n <= 2 ? ' · 天使' : (n <= 4 ? ' · 半神' : ''))}</button>`).join('')}
        </div>
        <div class="m220-ladder-grid">
          ${data.map(pw => {
            const sq = pw.seq.find(x => x.n === ladderSeq);
            return `<article class="m220-ladder-card" style="border-top:3px solid ${pw.color}">
              <div class="m220-ladder-head">
                <strong style="color:${pw.color}">${escHtml(sq ? sq.name : '')}</strong>
                <span>${escHtml(pw.name)}</span>
              </div>
              <p>${escHtml(sq ? sq.role : '')}</p>
              <div class="m220-ladder-foot">
                <small>${escHtml(pw.sefirot)}</small>
                <div class="rel-chips">
                  ${(pw.charIds || []).slice(0, 2).map(id => {
                    const c = app.CHAR_MAP[id];
                    return c ? `<button type="button" class="rel-chip" data-mopen="${c.id}">${escHtml(c.name.split('（')[0])}</button>` : '';
                  }).join('')}
                </div>
              </div>
            </article>`;
          }).join('')}
        </div>`;
    }

    function renderCompareView() {
      const a = data.find(x => x.id === cmpA) || data[0];
      const b = data.find(x => x.id === cmpB) || data[1];
      const isAdj = a.id !== b.id && a.sefirot === b.sefirot && (a.adjacent || []).includes(b.id);
      const opts = (sel) => data.map(p => `<option value="${p.id}" ${p.id === sel ? 'selected' : ''}>${escHtml(p.name)}（${escHtml(p.sefirot)}）</option>`).join('');
      return `
        <div class="m220-cmp-bar">
          <select id="m220CmpA" class="select-input">${opts(cmpA)}</select>
          <span style="color:var(--accent-bright);font-weight:700;">⇄</span>
          <select id="m220CmpB" class="select-input">${opts(cmpB)}</select>
          <span class="mini-tag" style="border-color:${a.id === b.id ? '#94a3b8' : (isAdj ? '#86efac' : '#fda4af')};color:${a.id === b.id ? '#cbd5e1' : (isAdj ? '#86efac' : '#fda4af')}">
            ${a.id === b.id ? '◎ 同一途径' : (isAdj ? '✅ 同源质 · 高序列可安全相邻互换' : '⚠ 非相邻途径 · 强转极易失控')}
          </span>
        </div>
        <div class="m220-table-wrap">
          <table class="m220-table m220-cmp-table">
            <thead>
              <tr>
                <th>序列</th>
                <th style="color:${a.color}">${escHtml(a.name)}</th>
                <th style="color:${b.color}">${escHtml(b.name)}</th>
              </tr>
            </thead>
            <tbody>
              ${[9,8,7,6,5,4,3,2,1,0].map(n => {
                const sa = a.seq.find(x => x.n === n);
                const sb = b.seq.find(x => x.n === n);
                return `<tr>
                  <td><strong>Seq ${n}</strong></td>
                  <td><strong style="color:${a.color}">${escHtml(sa.name)}</strong><div class="m220-cmp-role">${escHtml(sa.role)}</div></td>
                  <td><strong style="color:${b.color}">${escHtml(sb.name)}</strong><div class="m220-cmp-role">${escHtml(sb.role)}</div></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`;
    }

    render();
  }

  // ============================================================
  // 4. 贝克兰德侦探事务所 · 红线证据板悬疑探案
  // ============================================================
  function initDetectiveBoard() {
    const root = document.getElementById('detectiveRoot');
    const cases = window.DETECTIVE_CASES || [];
    const app = window.LOTMApp;
    if (!root || !cases.length || !app) return;

    let solved = new Set();
    try { solved = new Set(JSON.parse(localStorage.getItem('lotm_detective_solved') || '[]')); } catch (_) {}
    function saveSolved() {
      try { localStorage.setItem('lotm_detective_solved', JSON.stringify([...solved])); } catch (_) {}
    }

    let caseIdx = 0;
    let hiddenRevealed = new Set();
    let selectedClue = null;
    let threads = {}; // caseId -> [{a, b}]
    let feedback = '';
    let feedbackTone = '';

    function getThreads(cid) {
      if (!threads[cid]) threads[cid] = [];
      return threads[cid];
    }

    function drawThreadsSvg(c) {
      const board = document.getElementById('detectiveCorkboard');
      const svg = document.getElementById('detectiveThreadSvg');
      if (!board || !svg) return;
      const br = board.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${Math.max(10, Math.round(br.width))} ${Math.max(10, Math.round(br.height))}`);
      const list = getThreads(c.id);
      svg.innerHTML = list.map(pair => {
        const ea = board.querySelector(`[data-clue-id="${pair.a}"]`);
        const eb = board.querySelector(`[data-clue-id="${pair.b}"]`);
        if (!ea || !eb) return '';
        const ra = ea.getBoundingClientRect();
        const rb = eb.getBoundingClientRect();
        const x1 = ra.left - br.left + ra.width * 0.5;
        const y1 = ra.top - br.top + 14;
        const x2 = rb.left - br.left + rb.width * 0.5;
        const y2 = rb.top - br.top + 14;
        const isKey = c.keyPairs.some(k => (k.a === pair.a && k.b === pair.b) || (k.a === pair.b && k.b === pair.a));
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isKey ? '#fde047' : '#e11d48'}" stroke-width="${isKey ? 3 : 2.2}" stroke-dasharray="${isKey ? 'none' : '5 4'}" opacity="0.9"/>
                <circle cx="${x1}" cy="${y1}" r="5" fill="#fb7185"/>
                <circle cx="${x2}" cy="${y2}" r="5" fill="#fb7185"/>`;
      }).join('');
    }

    function exportCasePoster(c) {
      const W = 900, H = 1280;
      const cvs = document.createElement('canvas');
      cvs.width = W; cvs.height = H;
      const ctx = cvs.getContext('2d');
      ctx.fillStyle = '#0e1118'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.strokeStyle = 'rgba(212,175,55,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(56, 56, W - 112, H - 112);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#d4af37'; ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText('BACKLUND DETECTIVE AGENCY · 结案卷宗', W / 2, 130);
      ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 42px "Noto Serif SC", serif';
      ctx.fillText(c.title, W / 2, 220);
      ctx.fillStyle = '#94a3b8'; ctx.font = '22px "Noto Serif SC", serif';
      ctx.fillText(`${c.era} · ${c.difficulty}`, W / 2, 270);

      ctx.fillStyle = 'rgba(225,29,72,0.88)';
      ctx.beginPath(); ctx.arc(W / 2, 420, 74, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff1f2'; ctx.font = 'bold 34px "Noto Serif SC", serif';
      ctx.fillText('已破案', W / 2, 432);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 26px "Noto Serif SC", serif';
      ctx.fillText(`真凶：${c.solution.culprit}`, 104, 570);
      ctx.fillText(`作案途径：${c.solution.pathway}`, 104, 626);
      ctx.fillText(`核心动机：${c.solution.motive}`, 104, 682);

      ctx.fillStyle = '#e2e8f0'; ctx.font = '22px "Noto Serif SC", serif';
      const ep = c.epilogue;
      let y = 768;
      for (let i = 0; i < ep.length; i += 24) {
        ctx.fillText(ep.slice(i, i + 24), 104, y);
        y += 42;
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#d4af37'; ctx.font = 'italic 22px "Noto Serif SC", serif';
      ctx.fillText('“首席侦探已签字盖章 · 灰雾之上见证”', W / 2, 1140);

      const link = document.createElement('a');
      link.download = `LOTM_Detective_${c.id}.png`;
      link.href = cvs.toDataURL('image/png');
      link.click();
      sfx('playWaxSeal');
    }

    function render() {
      const c = cases[caseIdx];
      const isHiddenOpen = hiddenRevealed.has(c.id);
      const isSolved = solved.has(c.id);
      const list = getThreads(c.id);
      const matchedInsights = c.keyPairs.filter(k =>
        list.some(p => (p.a === k.a && p.b === k.b) || (p.a === k.b && p.b === k.a))
      );

      root.innerHTML = `
        <div class="det-shell">
          <div class="det-case-tabs">
            ${cases.map((cs, i) => `
              <button type="button" class="era-btn ${i === caseIdx ? 'active' : ''}" data-dcase="${i}">
                ${solved.has(cs.id) ? '✓ ' : '🔍 '}${escHtml(cs.title)}
              </button>`).join('')}
            <span class="mini-tag">已结案 ${solved.size} / ${cases.length}</span>
          </div>

          <div class="det-brief" style="border-left:4px solid ${c.color}">
            <div>
              <strong>${escHtml(c.title)}</strong> · <small>${escHtml(c.era)} · ${escHtml(c.difficulty)}</small>
              <p>${escHtml(c.brief)}</p>
            </div>
            <button type="button" class="btn-ghost" id="detClearThreadsBtn">清除红线 (${list.length})</button>
          </div>

          <div class="det-corkboard" id="detectiveCorkboard">
            <svg class="det-thread-svg" id="detectiveThreadSvg" aria-hidden="true"></svg>
            <div class="det-clues-grid">
              ${c.clues.map(cl => `
                <button type="button" class="det-clue-card ${selectedClue === cl.id ? 'selected' : ''}" data-clue-id="${cl.id}">
                  <span class="det-pin">●</span>
                  <div class="det-clue-tag">${escHtml(cl.tag)}</div>
                  <p>${escHtml(cl.text)}</p>
                </button>`).join('')}

              ${isHiddenOpen ? `
                <button type="button" class="det-clue-card hidden-open ${selectedClue === c.hiddenClue.id ? 'selected' : ''}" data-clue-id="${c.hiddenClue.id}">
                  <span class="det-pin gold">●</span>
                  <div class="det-clue-tag">${escHtml(c.hiddenClue.tag)}</div>
                  <p>${escHtml(c.hiddenClue.text)}</p>
                </button>` : `
                <button type="button" class="det-clue-card hidden-locked" id="detRevealHiddenBtn" data-sfx-custom="1">
                  <div class="det-clue-tag">🔮 未解锁灵视线索</div>
                  <p>点击施展「灵摆占卜 / 灵视回溯」揭露案发瞬间的隐藏真相！</p>
                </button>`}
            </div>
          </div>

          <div class="det-insights">
            ${matchedInsights.length
              ? matchedInsights.map(k => `<div class="det-insight-item">✦ ${escHtml(k.insight)}</div>`).join('')
              : `<div class="det-insight-tip">💡 操作提示：先后点击两张线索卡即可拉起红线！找出两组矛盾关联（${matchedInsights.length}/${c.keyPairs.length}）即可解锁关键推论突破。</div>`}
          </div>

          <div class="det-verdict-box">
            <h4>⚖ 签署结案逮捕令</h4>
            <div class="det-verdict-grid">
              <label><span>真凶嫌疑人</span><select id="detCulprit" class="select-input">${c.suspects.map(x => `<option value="${escHtml(x)}">${escHtml(x)}</option>`).join('')}</select></label>
              <label><span>作案途径</span><select id="detPathway" class="select-input">${c.pathways.map(x => `<option value="${escHtml(x)}">${escHtml(x)}</option>`).join('')}</select></label>
              <label><span>核心动机</span><select id="detMotive" class="select-input">${c.motives.map(x => `<option value="${escHtml(x)}">${escHtml(x)}</option>`).join('')}</select></label>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px;">
              <button type="button" class="btn-primary" id="detSubmitBtn" data-sfx-custom="1">✦ 签署结案逮捕令</button>
              ${isSolved ? `<button type="button" class="btn-ghost" id="detExportPosterBtn" data-sfx-custom="1">📜 导出结案卷宗 PNG</button>` : ''}
            </div>
            ${feedback ? `<div class="det-feedback ${feedbackTone}">${escHtml(feedback)}</div>` : ''}
            ${isSolved ? `<div class="det-epilogue">✓ 已结案：${escHtml(c.epilogue)}</div>` : ''}
          </div>
        </div>`;

      root.querySelectorAll('[data-dcase]').forEach(btn => {
        btn.addEventListener('click', () => {
          caseIdx = Number(btn.dataset.dcase);
          selectedClue = null;
          feedback = '';
          sfx('playPageTurn');
          render();
        });
      });

      document.getElementById('detRevealHiddenBtn')?.addEventListener('click', () => {
        hiddenRevealed.add(c.id);
        sfx('playStarChime');
        render();
      });

      document.getElementById('detClearThreadsBtn')?.addEventListener('click', () => {
        threads[c.id] = [];
        selectedClue = null;
        sfx('playUiClick');
        render();
      });

      root.querySelectorAll('[data-clue-id]').forEach(card => {
        card.addEventListener('click', () => {
          const cid = card.dataset.clueId;
          if (!selectedClue) {
            selectedClue = cid;
            sfx('playUiClick');
            render();
            return;
          }
          if (selectedClue === cid) {
            selectedClue = null;
            render();
            return;
          }
          const arr = getThreads(c.id);
          const exists = arr.some(p => (p.a === selectedClue && p.b === cid) || (p.a === cid && p.b === selectedClue));
          if (!exists) {
            arr.push({ a: selectedClue, b: cid });
            sfx('playQuillScratch');
          }
          selectedClue = null;
          render();
        });
      });

      document.getElementById('detSubmitBtn')?.addEventListener('click', () => {
        const cul = document.getElementById('detCulprit').value;
        const pw = document.getElementById('detPathway').value;
        const mot = document.getElementById('detMotive').value;
        if (cul === c.solution.culprit && pw === c.solution.pathway && mot === c.solution.motive) {
          const first = !solved.has(c.id);
          solved.add(c.id);
          saveSolved();
          feedback = first ? '🏆 推理无懈可击！案件圆满告破（因果积分 +60，魔药消化度 +30%）。' : '✓ 再次复核完全正确！';
          feedbackTone = 'ok';
          sfx('playWaxSeal');
          if (first) {
            if (app.addScore) app.addScore(60);
            window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'detective_solve', caseId: c.id, xp: 30 } }));
          }
        } else {
          feedback = '⚠ 证词与物证尚有破绽，请再拉红线核对线索（提示：别忘了解锁灵摆/灵视隐藏线索！）。';
          feedbackTone = 'bad';
          sfx('playLightningZap');
          if (app.updateSanity) app.updateSanity(-5, '“推理误入歧途，耳边传来轻微的嘲笑声……”');
        }
        render();
      });

      document.getElementById('detExportPosterBtn')?.addEventListener('click', () => exportCasePoster(c));

      requestAnimationFrame(() => drawThreadsSvg(c));
    }

    window.addEventListener('resize', () => {
      if (app.state && app.state.view === 'detective') drawThreadsSvg(cases[caseIdx]);
    });
    window.addEventListener('lotm:viewchange', (e) => {
      if (e.detail && e.detail.viewName === 'detective') setTimeout(() => drawThreadsSvg(cases[caseIdx]), 60);
    });
    render();
  }

  // ============================================================
  // 5. 灰雾跨设备同步密匙 Modal (#syncKeyModal)
  // ============================================================
  const SYNC_KEYS = [
    'lotm_unlocked', 'lotm_achievements', 'lotm_diaries', 'lotm_career',
    'lotm_battle_tower', 'lotm_brewed_potions', 'lotm_lifesim_endings',
    'lotm_detective_solved', 'lotm_score', 'lotm_favorites', 'lotm_notes'
  ];

  function initGrayFogSyncModal() {
    const modal = document.getElementById('syncKeyModal');
    const closeBtn = document.getElementById('syncKeyClose');
    const body = document.getElementById('syncKeyBody');
    const openBtn = document.getElementById('syncKeyOpenBtn');
    const app = window.LOTMApp;
    if (!modal || !body) return;

    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      sfx('playDrawerSlide', false);
    }

    function open() {
      document.getElementById('toolsPopover')?.classList.remove('open');
      render();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      sfx('playDrawerSlide', true);
    }

    function buildSyncKey() {
      const data = {};
      SYNC_KEYS.forEach(k => {
        const v = localStorage.getItem(k);
        if (v !== null) data[k] = v;
      });
      return 'LOTM-SYNC-' + b64EncodeUtf8(JSON.stringify({ v: 1, t: Date.now(), d: data }));
    }

    function render(msg = '', tone = '', codeVal = '') {
      body.innerHTML = `
        <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.6;margin-bottom:12px;">
          无需登录服务器：将你的金印、勋章、闯关塔、魔药配方、侦探破案与收藏笔记打包成一段加密短密匙，在手机/电脑之间无缝同步。
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <button type="button" class="btn-primary" id="syncGenBtn" data-sfx-custom="1">✦ 生成灰雾同步密匙</button>
          <button type="button" class="btn-ghost" id="syncCopyBtn" data-sfx-custom="1">📋 复制密匙</button>
        </div>
        <textarea id="syncCodeArea" class="note-area" style="min-height:96px;font-family:monospace;font-size:0.74rem;" placeholder="点击「生成灰雾同步密匙」导出，或在此粘贴其他设备的 LOTM-SYNC-... 密匙进行导入">${escHtml(codeVal)}</textarea>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;">
          <button type="button" class="btn-primary" id="syncImportBtn" data-sfx-custom="1">↓ 导入并恢复进度</button>
        </div>
        ${msg ? `<div style="margin-top:8px;font-size:0.8rem;color:${tone === 'ok' ? '#86efac' : '#fda4af'};">${escHtml(msg)}</div>` : ''}`;

      document.getElementById('syncGenBtn')?.addEventListener('click', () => {
        const key = buildSyncKey();
        sfx('playWaxSeal');
        render(`✓ 已生成同步密匙（${key.length} 字符），点击「复制密匙」即可保存或发到另一台设备！`, 'ok', key);
      });
      document.getElementById('syncCopyBtn')?.addEventListener('click', () => {
        const area = document.getElementById('syncCodeArea');
        const txt = (area && area.value.trim()) || '';
        if (!txt) { render('请先生成或粘贴一段密匙！', 'bad', ''); return; }
        navigator.clipboard?.writeText(txt).catch(() => {});
        area.select();
        sfx('playUiClick');
        render('✓ 已尝试复制到剪贴板（文本框已全选，可手动 Cmd+C）。', 'ok', txt);
      });
      document.getElementById('syncImportBtn')?.addEventListener('click', () => {
        const raw = (document.getElementById('syncCodeArea')?.value || '').trim();
        if (!raw.startsWith('LOTM-SYNC-')) {
          render('⚠ 密匙格式无效：请确认以 LOTM-SYNC- 开头。', 'bad', raw);
          return;
        }
        try {
          const parsed = JSON.parse(b64DecodeUtf8(raw.slice('LOTM-SYNC-'.length)));
          if (!parsed || !parsed.d) throw new Error('empty');
          Object.entries(parsed.d).forEach(([k, v]) => {
            if (SYNC_KEYS.includes(k) && typeof v === 'string') localStorage.setItem(k, v);
          });
          sfx('playWaxSeal');
          render('✦ 灰雾同步成功！建议刷新一次页面以完整加载所有已恢复数据。', 'ok', raw);
          if (app && app.spawnWhisper) app.spawnWhisper('✦ 灰雾跨设备同步已生效！刷新页面即可查看完整进度。');
        } catch (_) {
          render('⚠ 密匙解码失败，请确认粘贴完整无缺漏。', 'bad', raw);
        }
      });
    }

    openBtn?.addEventListener('click', open);
    closeBtn?.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    window.LOTMSync = { open, close, buildSyncKey };
  }

  function boot() {
    initOverlayCoordinator();
    initFirstTimeTour();
    initMatrix220();
    initDetectiveBoard();
    initGrayFogSyncModal();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
