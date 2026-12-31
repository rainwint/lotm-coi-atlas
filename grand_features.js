// ============================================================
// 诡秘之主 × 宿命之环 — 五大终极升维引擎
// 1. 历史孔隙 · 8 大封神名场面沉浸有声剧场
// 2. 任意人物 1跳/2跳 子星图 + 星图海报 PNG 导出
// 3. 灰雾神秘学考级（10 题闯关）+ 烫金结业证书 PNG
// 4. 6 条外神恩赐途径 + 22 条经典途径高序列权柄速查
// 5. ⚙ 灵视外观与星图偏好设置面板
// ============================================================
(function () {
  // ============================================================
  // 1. 历史孔隙沉浸剧场
  // ============================================================
  function initTheater() {
    const listBox = document.getElementById('theaterList');
    const stage = document.getElementById('theaterStage');
    const scenes = window.HISTORICAL_SCENES || [];
    const app = window.LOTMApp;
    if (!listBox || !stage || !scenes.length || !app) return;

    let curScene = scenes[0];
    let lineIdx = 0;
    let playTimer = null;

    function stopAuto() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
    }

    function renderList() {
      listBox.innerHTML = scenes.map(sc => `
        <button class="theater-item ${sc.id === curScene.id ? 'active' : ''}" data-th-id="${sc.id}">
          <div style="font-size:0.7rem;color:${sc.color};margin-bottom:2px;">${sc.book}</div>
          <div style="font-weight:700;font-size:0.9rem;">${sc.title}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">${sc.era}</div>
        </button>`).join('');
      listBox.querySelectorAll('[data-th-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopAuto();
          curScene = scenes.find(s => s.id === btn.dataset.thId) || scenes[0];
          lineIdx = 0;
          if (window.GothicAudio && window.GothicAudio.playTrackById) window.GothicAudio.playTrackById(curScene.trackId);
          renderList();
          renderStage();
        });
      });
    }

    function renderStage() {
      const shown = curScene.lines.slice(0, lineIdx + 1);
      const isEnd = lineIdx >= curScene.lines.length - 1;
      stage.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <div>
              <span class="mini-tag" style="border-color:${curScene.color};color:${curScene.color}">${curScene.era}</span>
              <h3 style="color:${curScene.color};font-size:1.36rem;margin-top:6px;">${curScene.title}</h3>
            </div>
            <button class="voice-btn" id="theaterSpeakBtn">🔊 朗读本幕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${shown.map(l => `
              <div class="theater-line" style="border-left-color:${curScene.color}">
                <div class="theater-speaker" style="color:${curScene.color}">${l.speaker}</div>
                <div class="theater-text">${l.text}</div>
              </div>`).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--border-subtle);padding-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${isEnd
                ? `<button class="btn-primary" id="theaterReplayBtn" style="padding:6px 14px;font-size:0.8rem;">↻ 重映本幕</button>`
                : `<button class="btn-primary" id="theaterNextBtn" style="padding:6px 14px;font-size:0.8rem;">下一幕 (${lineIdx + 1}/${curScene.lines.length}) →</button>`}
              <button class="btn-ghost" id="theaterAutoBtn" style="padding:6px 12px;font-size:0.78rem;">${playTimer ? '❚❚ 暂停自动' : '▶ 自动放映'}</button>
            </div>
            <span style="font-size:0.74rem;color:var(--text-muted);">配乐联动：${curScene.trackId}</span>
          </div>
          <div class="rel-chips">
            ${curScene.chars.map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button class="rel-chip" data-th-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
            }).join('')}
          </div>
        </div>`;

      stage.querySelectorAll('[data-th-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.thOpen));
      });
      const speakBtn = document.getElementById('theaterSpeakBtn');
      if (speakBtn) {
        speakBtn.addEventListener('click', () => {
          const text = curScene.lines.map(l => `${l.speaker}：${l.text}`).join('。');
          if (window.LOTMVoice && window.LOTMVoice.speak) window.LOTMVoice.speak(text, speakBtn);
        });
      }
      const nextBtn = document.getElementById('theaterNextBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          lineIdx++;
          if (lineIdx >= curScene.lines.length - 1) {
            stopAuto();
            window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'theater_end', xp: 15 } }));
          }
          renderStage();
        });
      }
      const replayBtn = document.getElementById('theaterReplayBtn');
      if (replayBtn) {
        replayBtn.addEventListener('click', () => { stopAuto(); lineIdx = 0; renderStage(); });
      }
      const autoBtn = document.getElementById('theaterAutoBtn');
      if (autoBtn) {
        autoBtn.addEventListener('click', () => {
          if (playTimer) { stopAuto(); renderStage(); return; }
          if (lineIdx >= curScene.lines.length - 1) lineIdx = 0;
          playTimer = setInterval(() => {
            if (lineIdx < curScene.lines.length - 1) {
              lineIdx++;
              renderStage();
            } else {
              stopAuto();
              window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'theater_end', xp: 15 } }));
              renderStage();
            }
          }, 3200);
          renderStage();
        });
      }
    }

    renderList();
    renderStage();
  }

  // ============================================================
  // 2. 任意人物 1跳/2跳 子星图 + 星图海报 PNG 导出
  // ============================================================
  function initEgoAndPoster() {
    const sel = document.getElementById('egoCenterSelect');
    const b1 = document.getElementById('ego1HopBtn');
    const b2 = document.getElementById('ego2HopBtn');
    const exportBtn = document.getElementById('exportGraphPngBtn');
    const app = window.LOTMApp;
    if (!sel || !app) return;

    function fillSelect() {
      const prev = sel.value;
      sel.innerHTML = app.CHARS.map(c => `<option value="${c.id}">${c.name.split('（')[0]}</option>`).join('');
      sel.value = prev && app.CHAR_MAP[prev] ? prev : 'amon';
    }
    fillSelect();

    function focusHops(centerId, maxHops) {
      const adj = {};
      app.CHARS.forEach(c => adj[c.id] = []);
      app.RELS.forEach(r => {
        if (adj[r.from]) adj[r.from].push(r.to);
        if (adj[r.to]) adj[r.to].push(r.from);
      });
      const dist = { [centerId]: 0 };
      const q = [centerId];
      while (q.length) {
        const cur = q.shift();
        if (dist[cur] >= maxHops) continue;
        for (const nxt of (adj[cur] || [])) {
          if (dist[nxt] === undefined) { dist[nxt] = dist[cur] + 1; q.push(nxt); }
        }
      }
      const keep = new Set(Object.keys(dist));
      app.nodeEls.forEach((el, id) => {
        el.classList.toggle('dimmed', !keep.has(id));
      });
      app.edgeEls.forEach(({ rel, line, lbl }) => {
        const hit = keep.has(rel.from) && keep.has(rel.to);
        line.classList.toggle('highlighted', hit);
        line.classList.toggle('dimmed', !hit);
        lbl.classList.toggle('show', hit && (maxHops === 1 || rel.from === centerId || rel.to === centerId));
      });
      const c = app.CHAR_MAP[centerId];
      if (c) app.spawnWhisper(`⌖ 已聚焦「${c.name.split('（')[0]}」的 ${maxHops} 跳因果网（共 ${keep.size} 位）`);
    }

    if (b1) b1.addEventListener('click', () => { fillSelect(); focusHops(sel.value, 1); });
    if (b2) b2.addEventListener('click', () => { fillSelect(); focusHops(sel.value, 2); });

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const W = 1400, H = 1540;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const ctx = c.getContext('2d');
        const isBook2 = app.state.theme === 'book2';
        const gold = isBook2 ? '#f4a261' : '#e5c158';

        ctx.fillStyle = isBook2 ? '#12080d' : '#090c14';
        ctx.fillRect(0, 0, W, H);

        // 标题与外框
        ctx.strokeStyle = gold;
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, W - 48, H - 48);
        ctx.textAlign = 'center';
        ctx.fillStyle = gold;
        ctx.font = 'bold 34px Georgia, "Noto Serif SC", serif';
        ctx.fillText('诡秘之主 × 宿命之环 · 全宇宙人物关系星图', W / 2, 86);
        ctx.fillStyle = 'rgba(240,230,210,0.68)';
        ctx.font = '18px "Noto Serif SC", sans-serif';
        ctx.fillText(`收录 ${app.CHARS.length} 位核心人物 · ${app.RELS.length} 条因果连线`, W / 2, 120);

        const ox = 100, oy = 175, scale = 1.0;
        const nodes = app.simNodes.filter(n => app.nodeEls.get(n.id)?.style.display !== 'none');
        const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));

        // 画连线
        app.edgeEls.forEach(({ rel, line }) => {
          if (line.style.display === 'none') return;
          const a = nodeMap[rel.from], b = nodeMap[rel.to];
          if (!a || !b) return;
          ctx.save();
          ctx.strokeStyle = line.getAttribute('stroke') || gold;
          ctx.globalAlpha = line.classList.contains('dimmed') ? 0.08 : (line.classList.contains('highlighted') ? 0.9 : 0.35);
          ctx.lineWidth = line.classList.contains('highlighted') ? 2.2 : 1.1;
          ctx.beginPath();
          ctx.moveTo(ox + a.x * scale, oy + a.y * scale);
          ctx.lineTo(ox + b.x * scale, oy + b.y * scale);
          ctx.stroke();
          ctx.restore();
        });

        // 画节点
        nodes.forEach(n => {
          const el = app.nodeEls.get(n.id);
          const dim = el && el.classList.contains('dimmed');
          const px = ox + n.x * scale, py = oy + n.y * scale;
          const color = app.getFactionColor(n.faction);
          ctx.save();
          ctx.globalAlpha = dim ? 0.18 : 1;
          ctx.fillStyle = '#111620';
          ctx.strokeStyle = color;
          ctx.lineWidth = (n.id === 'klein' || n.id === 'lumian') ? 3.5 : 2.2;
          ctx.beginPath();
          ctx.arc(px, py, n.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = color;
          ctx.font = `bold ${(n.id === 'klein' || n.id === 'lumian') ? 17 : 13}px "Noto Serif SC", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(n.name.slice(0, 1), px, py + 5);
          ctx.fillStyle = '#f5eadb';
          ctx.font = `${(n.id === 'klein' || n.id === 'lumian') ? 15 : 12}px "Noto Serif SC", sans-serif`;
          ctx.fillText(n.name.split('（')[0].split('·')[0], px, py + n.r + 16);
          ctx.restore();
        });

        ctx.fillStyle = 'rgba(240,230,210,0.55)';
        ctx.font = '15px "Noto Serif SC", sans-serif';
        ctx.fillText('导出自《诡秘之主 × 宿命之环》互动设定集 · 赞美愚者', W / 2, H - 56);

        const a = document.createElement('a');
        a.download = '诡秘之主_关系星图海报.png';
        a.href = c.toDataURL('image/png');
        a.click();
        app.spawnWhisper('✦ 关系星图高清海报 PNG 已导出下载！');
      });
    }
  }

  // ============================================================
  // 3. 灰雾神秘学考级 + 烫金结业证书 PNG
  // ============================================================
  function initOccultExam() {
    const box = document.getElementById('examContainer');
    const bank = window.EXAM_QUESTIONS || [];
    const app = window.LOTMApp;
    if (!box || !bank.length || !app) return;

    let qs = [];
    let idx = 0;
    let answers = [];

    function gradeInfo(score) {
      if (score === 10) return { rank: '序列 0 · 真神 / 旧日候补', desc: '全知全能级书友！连原初古神都要对你点头致意。' };
      if (score >= 8) return { rank: '序列 2 · 天使之王', desc: '极深厚的原著造诣，足以在灰雾之上独当一面！' };
      if (score >= 6) return { rank: '序列 4 · 半神圣者', desc: '对双部设定了如指掌，已稳稳踏入高序列行列。' };
      if (score >= 4) return { rank: '序列 7 · 正式非凡者', desc: '表现扎实，再重温几卷细节就能冲击半神。' };
      return { rank: '序列 9 · 见习值夜者', desc: '刚推开神秘世界的大门，欢迎继续翻阅档案成长！' };
    }

    function exportCert(score, rankText) {
      const W = 900, H = 640;
      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#0d1018';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#e5c158';
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.strokeStyle = 'rgba(229,193,88,0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(38, 38, W - 76, H - 76);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#e5c158';
      ctx.font = 'bold 28px Georgia, "Noto Serif SC", serif';
      ctx.fillText('灰雾神秘学考级 · 结业认证书', W / 2, 128);
      ctx.fillStyle = 'rgba(240,230,210,0.68)';
      ctx.font = '16px Georgia, serif';
      ctx.fillText('CERTIFICATE OF MYSTICISM · LOTM × COI', W / 2, 160);

      ctx.fillStyle = '#f5eadb';
      ctx.font = '20px "Noto Serif SC", sans-serif';
      ctx.fillText('经灰雾之上塔罗会核验，授予称号：', W / 2, 246);

      ctx.fillStyle = '#f1d176';
      ctx.font = 'bold 42px "Noto Serif SC", Georgia, serif';
      ctx.fillText(rankText, W / 2, 316);

      ctx.fillStyle = '#8ab89f';
      ctx.font = '24px "Noto Serif SC", sans-serif';
      ctx.fillText(`考核成绩：${score} / 10 题正确（${score * 10} 分）`, W / 2, 382);

      const now = new Date();
      const dStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      ctx.fillStyle = 'rgba(240,230,210,0.65)';
      ctx.font = '16px "Noto Serif SC", sans-serif';
      ctx.fillText(`签发于灰雾之上青铜长桌 · ${dStr}`, W / 2, 476);
      ctx.fillStyle = '#e5c158';
      ctx.font = 'italic 18px "Noto Serif SC", serif';
      ctx.fillText('“赞美愚者！”', W / 2, 526);

      const a = document.createElement('a');
      a.download = '灰雾神秘学考级证书.png';
      a.href = c.toDataURL('image/png');
      a.click();
      app.spawnWhisper('🏅 你的烫金考级证书 PNG 已生成下载！');
    }

    function renderIntro() {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h3 style="color:var(--accent-bright);font-size:1.1rem;margin-bottom:4px;">准备好了吗？题库共 ${bank.length} 题，每次随机抽取 10 题</h3>
            <p style="font-size:0.84rem;color:var(--text-muted);">涵盖魔药、0级封印物、第四纪四皇、第二部特里尔线与经典名梗。</p>
          </div>
          <button class="btn-primary" id="startExamBtn">✦ 开始考级挑战</button>
        </div>`;
      document.getElementById('startExamBtn').addEventListener('click', () => {
        qs = [...bank].sort(() => Math.random() - 0.5).slice(0, 10);
        idx = 0; answers = [];
        renderQuestion();
      });
    }

    function renderQuestion() {
      const q = qs[idx];
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="mini-tag">第 ${idx + 1} / 10 题</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">答题后自动进入下一题</span>
        </div>
        <h3 style="font-size:1.05rem;color:var(--text-main);line-height:1.55;">${q.q}</h3>
        <div class="exam-opt-grid">
          ${q.options.map((opt, oi) => `<button class="quiz-option" data-ex-opt="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>`).join('')}
        </div>`;
      box.querySelectorAll('[data-ex-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          answers.push(Number(btn.dataset.exOpt));
          idx++;
          if (idx < qs.length) renderQuestion();
          else renderResult();
        });
      });
    }

    function renderResult() {
      let score = 0;
      const reviews = qs.map((q, i) => {
        const ok = answers[i] === q.answer;
        if (ok) score++;
        return `<div class="exam-review-item ${ok ? 'ok' : ''}">
          <strong>${ok ? '✓' : '✗'} Q${i + 1}. ${q.q}</strong><br/>
          正确答案：${q.options[q.answer]} — <span style="color:var(--text-muted)">${q.explain}</span>
        </div>`;
      }).join('');
      const g = gradeInfo(score);
      app.addScore(score * 8);
      window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'exam_done', xp: Math.max(10, score * 3) } }));

      box.innerHTML = `
        <div class="exam-result-card">
          <div class="mini-tag" style="margin-bottom:6px;">考核评定完成</div>
          <h3 style="color:var(--accent-bright);font-size:1.35rem;margin-bottom:4px;">${g.rank}</h3>
          <div style="font-size:0.9rem;margin-bottom:6px;">得分：<strong>${score} / 10</strong>（${score * 10} 分） · ${g.desc}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn-primary" id="downloadCertBtn">🏅 下载烫金考级证书 PNG</button>
            <button class="btn-ghost" id="retryExamBtn">↻ 再考一次</button>
          </div>
        </div>
        <div style="max-height:280px;overflow-y:auto;">${reviews}</div>`;

      document.getElementById('downloadCertBtn').addEventListener('click', () => exportCert(score, g.rank));
      document.getElementById('retryExamBtn').addEventListener('click', () => {
        qs = [...bank].sort(() => Math.random() - 0.5).slice(0, 10);
        idx = 0; answers = [];
        renderQuestion();
      });
    }

    renderIntro();
  }

  // ============================================================
  // 4. 外神恩赐途径 & 22 途径高序列权柄速查
  // ============================================================
  function initOuterAndAuthorities() {
    const oGrid = document.getElementById('outerBoonsGrid');
    const aGrid = document.getElementById('highSeqAuthorityGrid');
    const aInput = document.getElementById('authoritySearchInput');
    const app = window.LOTMApp;
    if (!app) return;

    if (oGrid) {
      const list = window.OUTER_BOON_PATHWAYS || [];
      oGrid.innerHTML = list.map(pw => `
        <article class="atlas-card" style="border-left:3px solid ${pw.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <h3 style="color:${pw.color};margin:0;font-size:0.98rem;">${pw.name}</h3>
            <span class="mini-tag" style="border-color:${pw.color};color:${pw.color}">${pw.outer}</span>
          </div>
          <div class="seq-pills" style="margin-bottom:8px;">
            ${pw.seqs.map(s => `<span class="seq-pill">${s}</span>`).join('')}
          </div>
          <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.55;margin-bottom:8px;">${pw.traits}</p>
          <div class="atlas-chars">
            ${(pw.chars || []).map(id => {
              const c = app.CHAR_MAP[id];
              return c ? `<button class="rel-chip" data-ob-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
            }).join('')}
          </div>
        </article>`).join('');
      oGrid.querySelectorAll('[data-ob-open]').forEach(btn => {
        btn.addEventListener('click', () => app.openDrawer(btn.dataset.obOpen));
      });
    }

    if (aGrid) {
      const list = window.HIGH_SEQ_AUTHORITIES || [];
      const render = () => {
        const q = (aInput && aInput.value || '').trim().toLowerCase();
        const filtered = list.filter(it => !q || [it.pathway, it.sefirot, it.seq4, it.seq0].join(' ').toLowerCase().includes(q));
        aGrid.innerHTML = filtered.map(it => `
          <article class="atlas-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <h3 style="color:var(--accent-bright);margin:0;font-size:0.98rem;">${it.pathway}</h3>
              <span class="mini-tag">${it.sefirot}</span>
            </div>
            <div class="artifact-meta-row"><strong>序列 4 质变：</strong>${it.seq4}</div>
            <div class="artifact-meta-row"><strong>序列 0 权柄：</strong>${it.seq0}</div>
          </article>`).join('');
      };
      if (aInput) aInput.addEventListener('input', render);
      render();
    }
  }

  // ============================================================
  // 5. ⚙ 灵视外观与星图偏好设置
  // ============================================================
  function initPreferences() {
    const openBtn = document.getElementById('prefsOpenBtn');
    const modal = document.getElementById('prefsModal');
    const closeBtn = document.getElementById('prefsClose');
    const body = document.getElementById('prefsBody');
    if (!openBtn || !modal || !body) return;

    const defaults = { nodeScale: 1, edgeOpacity: 0.42, alwaysLabels: false, quietMode: false, fontScale: 1, motionLevel: 'cinema' };
    let prefs = Object.assign({}, defaults, JSON.parse(localStorage.getItem('lotm_prefs') || '{}'));

    function applyPrefs() {
      localStorage.setItem('lotm_prefs', JSON.stringify(prefs));
      document.documentElement.style.setProperty('--edge-opacity', String(prefs.edgeOpacity));
      document.documentElement.setAttribute('data-motion', prefs.motionLevel || 'cinema');
      document.body.classList.toggle('always-edge-labels', Boolean(prefs.alwaysLabels));
      document.body.classList.toggle('quiet-mode', Boolean(prefs.quietMode));
      document.documentElement.style.fontSize = `${Math.round(16 * (Number(prefs.fontScale) || 1))}px`;
      window.dispatchEvent(new CustomEvent('lotm:motionchange', { detail: { level: prefs.motionLevel || 'cinema' } }));

      // 安全缩放星图节点内部半径，绝不覆盖外层 translate(x,y)
      document.querySelectorAll('#nodeLayer g.node-group').forEach(g => {
        const s = Number(prefs.nodeScale) || 1;
        g.querySelectorAll('circle').forEach(cir => {
          if (!cir.dataset.origR) cir.dataset.origR = cir.getAttribute('r') || '16';
          cir.setAttribute('r', (Number(cir.dataset.origR) * s).toFixed(1));
        });
        g.querySelectorAll('image').forEach(img => {
          if (!img.dataset.origW) {
            img.dataset.origW = img.getAttribute('width');
            img.dataset.origH = img.getAttribute('height');
            img.dataset.origX = img.getAttribute('x');
            img.dataset.origY = img.getAttribute('y');
          }
          img.setAttribute('width', (Number(img.dataset.origW) * s).toFixed(1));
          img.setAttribute('height', (Number(img.dataset.origH) * s).toFixed(1));
          img.setAttribute('x', (Number(img.dataset.origX) * s).toFixed(1));
          img.setAttribute('y', (Number(img.dataset.origY) * s).toFixed(1));
        });
      });
    }

    function renderPrefs() {
      const sfxVol = window.GothicAudio ? Number(window.GothicAudio.sfxVolume ?? 0.78) : 0.78;
      body.innerHTML = `
        <label class="prefs-row"><span>星图节点大小（${Number(prefs.nodeScale).toFixed(2)}×）</span><input type="range" id="prNodeScale" min="0.75" max="1.35" step="0.05" value="${prefs.nodeScale}" /></label>
        <label class="prefs-row"><span>星图连线透明度（${Math.round(prefs.edgeOpacity * 100)}%）</span><input type="range" id="prEdgeOpacity" min="0.1" max="1" step="0.05" value="${prefs.edgeOpacity}" /></label>
        <label class="prefs-row"><span>交互拟真音效音量（<em id="prSfxVolLabel" style="font-style:normal;">${Math.round(sfxVol * 100)}%</em>）</span><input type="range" id="prSfxVolume" min="0" max="1" step="0.05" value="${sfxVol}" /></label>
        <label class="prefs-row"><span>常驻显示连线关系文字</span><input type="checkbox" id="prAlwaysLabels" ${prefs.alwaysLabels ? 'checked' : ''} /></label>
        <label class="prefs-row"><span>静默护眼（关闭粒子与浮动低语）</span><input type="checkbox" id="prQuiet" ${prefs.quietMode ? 'checked' : ''} /></label>
        <label class="prefs-row"><span>全局字号</span><select id="prFontScale" class="select-input"><option value="1" ${Number(prefs.fontScale) === 1 ? 'selected' : ''}>标准</option><option value="1.08" ${Number(prefs.fontScale) === 1.08 ? 'selected' : ''}>大字护眼</option><option value="1.15" ${Number(prefs.fontScale) === 1.15 ? 'selected' : ''}>超大阅读</option></select></label>
        <label class="prefs-row"><span>界面动效档位</span><select id="prMotionLevel" class="select-input"><option value="cinema" ${prefs.motionLevel === 'cinema' ? 'selected' : ''}>电影级（完整光影与转场）</option><option value="gentle" ${prefs.motionLevel === 'gentle' ? 'selected' : ''}>轻柔（保留基础缓动）</option><option value="off" ${prefs.motionLevel === 'off' ? 'selected' : ''}>关闭（极简护眼无动效）</option></select></label>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;"><button class="btn-ghost" id="prResetBtn">恢复默认设置</button></div>`;

      document.getElementById('prNodeScale').addEventListener('input', e => { prefs.nodeScale = Number(e.target.value); applyPrefs(); renderPrefs(); });
      document.getElementById('prEdgeOpacity').addEventListener('input', e => { prefs.edgeOpacity = Number(e.target.value); applyPrefs(); renderPrefs(); });
      const sfxSlider = document.getElementById('prSfxVolume');
      const sfxLbl = document.getElementById('prSfxVolLabel');
      if (sfxSlider) {
        sfxSlider.addEventListener('input', e => {
          const val = Number(e.target.value);
          if (sfxLbl) sfxLbl.textContent = `${Math.round(val * 100)}%`;
          if (window.GothicAudio && window.GothicAudio.setSfxVolume) window.GothicAudio.setSfxVolume(val);
        });
        sfxSlider.addEventListener('change', () => {
          if (window.GothicAudio && window.GothicAudio.playUiClick) window.GothicAudio.playUiClick();
        });
      }
      document.getElementById('prAlwaysLabels').addEventListener('change', e => { prefs.alwaysLabels = e.target.checked; applyPrefs(); });
      document.getElementById('prQuiet').addEventListener('change', e => { prefs.quietMode = e.target.checked; applyPrefs(); });
      document.getElementById('prFontScale').addEventListener('change', e => { prefs.fontScale = Number(e.target.value); applyPrefs(); });
      document.getElementById('prMotionLevel').addEventListener('change', e => { prefs.motionLevel = e.target.value; applyPrefs(); });
      document.getElementById('prResetBtn').addEventListener('click', () => { prefs = { ...defaults }; applyPrefs(); renderPrefs(); });
    }

    const close = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    openBtn.addEventListener('click', () => { renderPrefs(); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); });
    applyPrefs();
  }

  // ============================================================
  // 6. 《罗塞尔大帝日记全辑》18 篇完整编年馆
  // ============================================================
  function initRoselleArchive() {
    const grid = document.getElementById('diaryArchiveGrid');
    const tabs = document.getElementById('diaryArchiveTabs');
    const input = document.getElementById('diaryArchiveSearch');
    if (!grid) return;

    const stageMap = { d1: 'early', d2: 'early', d3: 'secret', d4: 'secret', d5: 'late', d6: 'late' };
    const extra = (window.ROSELLE_DIARIES || []).map(d => ({
      ...d,
      stage: d.stage || stageMap[d.id] || 'secret',
      tag: '寻宝残页'
    }));
    const full = (window.ROSELLE_DIARY_ARCHIVE || []).map(d => ({
      ...d,
      tag: '典藏补全'
    }));
    const all = [...extra, ...full].sort((a, b) => {
      const ya = Number((a.date || '').match(/\d{4}/)?.[0] || 0);
      const yb = Number((b.date || '').match(/\d{4}/)?.[0] || 0);
      return ya - yb;
    });

    let stage = 'all';

    function openPaper(entry) {
      const modal = document.getElementById('diaryModal');
      if (!modal) return;
      document.getElementById('diaryPaperMeta').textContent = `${entry.date} · ${entry.tag}`;
      document.getElementById('diaryPaperTitle').textContent = entry.title;
      document.getElementById('diaryPaperBody').textContent = entry.text;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      if (window.GothicAudio) window.GothicAudio.playPageTurn();
    }

    function render() {
      const q = (input && input.value || '').trim().toLowerCase();
      const filtered = all.filter(d => {
        const sOk = stage === 'all' || d.stage === stage;
        const qOk = !q || [d.title, d.date, d.text].join(' ').toLowerCase().includes(q);
        return sOk && qOk;
      });
      grid.innerHTML = filtered.map((d, i) => `
        <article class="atlas-card" style="cursor:pointer;border-left:3px solid ${d.stage === 'late' ? '#e05263' : (d.stage === 'secret' ? '#d4af37' : '#8ab89f')}" data-da-idx="${i}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <span style="font-size:0.72rem;color:var(--accent-secondary);">${d.date}</span>
            <span class="mini-tag">${d.tag}</span>
          </div>
          <h3 style="color:var(--accent-bright);font-size:0.96rem;margin:0 0 6px;">${d.title}</h3>
          <p style="font-size:0.79rem;color:var(--text-muted);line-height:1.55;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${d.text}</p>
        </article>`).join('') || '<div style="color:var(--text-muted);font-size:0.84rem;">未找到匹配的日记篇目。</div>';

      grid.querySelectorAll('[data-da-idx]').forEach(card => {
        card.addEventListener('click', () => {
          const item = filtered[Number(card.dataset.daIdx)];
          if (item) openPaper(item);
        });
      });
    }

    if (tabs) {
      tabs.querySelectorAll('[data-dstage]').forEach(btn => {
        btn.addEventListener('click', () => {
          tabs.querySelectorAll('[data-dstage]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          stage = btn.dataset.dstage;
          render();
        });
      });
    }
    if (input) input.addEventListener('input', render);
    render();
  }

  function initHighTierFilter() {
    const btn = document.getElementById('highTierOnlyBtn');
    const app = window.LOTMApp;
    if (!btn || !app || !app.getDivineTier) return;
    let active = false;
    btn.addEventListener('click', () => {
      active = !active;
      btn.classList.toggle('active', active);
      if (!active) {
        app.nodeEls.forEach(el => el.classList.remove('dimmed'));
        app.edgeEls.forEach(({ line, lbl }) => { line.classList.remove('highlighted', 'dimmed'); lbl.classList.remove('show'); });
        return;
      }
      const keep = new Set();
      app.CHARS.forEach(c => {
        if (app.getDivineTier(c) !== 'mortal') keep.add(c.id);
      });
      app.nodeEls.forEach((el, id) => el.classList.toggle('dimmed', !keep.has(id)));
      app.edgeEls.forEach(({ rel, line, lbl }) => {
        const hit = keep.has(rel.from) && keep.has(rel.to);
        line.classList.toggle('highlighted', hit);
        line.classList.toggle('dimmed', !hit);
        lbl.classList.remove('show');
      });
      app.spawnWhisper(`✦ 已切换「高维神战视角」：高亮 ${keep.size} 位天使、真神与旧日支柱`);
    });
  }

  // ============================================================
  // 7. 灵界特色信使图鉴 + 吹响阿兹克铜哨彩蛋
  // ============================================================
  function initSpiritMessengers() {
    const grid = document.getElementById('messengersGrid');
    const summonBtn = document.getElementById('summonMessengerBtn');
    const letterBox = document.getElementById('messengerLetterBox');
    const list = window.SPIRIT_MESSENGERS || [];
    const app = window.LOTMApp;
    if (!grid || !list.length || !app) return;

    grid.innerHTML = list.map(m => `
      <article class="atlas-card" style="border-left:3px solid ${m.color}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:7px;">
          <h3 style="color:${m.color};margin:0;font-size:1rem;">${m.name}</h3>
          <span class="mini-tag" style="border-color:${m.color};color:${m.color};white-space:nowrap;">${m.tag}</span>
        </div>
        ${(m.trait || m.entrance) ? `
        <div style="padding:8px 10px;border-radius:9px;background:rgba(255,255,255,0.04);border:1px solid ${m.color}44;margin-bottom:8px;font-size:0.78rem;line-height:1.55;">
          ${m.trait ? `<div><strong style="color:${m.color}">◈ 特征形态：</strong><span style="color:var(--text-main)">${m.trait}</span></div>` : ''}
          ${m.entrance ? `<div><strong style="color:var(--accent-bright)">✦ 特别出场：</strong><span style="color:var(--text-main)">${m.entrance}</span></div>` : ''}
        </div>` : ''}
        <div class="artifact-meta-row"><strong>外形细节：</strong>${m.appearance}</div>
        <div class="artifact-meta-row"><strong>召唤方式：</strong>${m.chant}</div>
        <div class="artifact-meta-row"><strong>收费/报酬：</strong>${m.fee}</div>
        <div class="artifact-meta-row"><strong>名场面：</strong>${m.scene}</div>
        <div class="atlas-chars" style="margin-top:8px;">
          ${(m.owners || []).map(id => {
            const c = app.CHAR_MAP[id];
            return c ? `<button class="rel-chip" data-msg-open="${c.id}">${c.name.split('（')[0]}</button>` : '';
          }).join('')}
        </div>
      </article>`).join('');

    grid.querySelectorAll('[data-msg-open]').forEach(btn => {
      btn.addEventListener('click', () => app.openDrawer(btn.dataset.msgOpen));
    });

    if (summonBtn && letterBox) {
      summonBtn.addEventListener('click', () => {
        const m = list[Math.floor(Math.random() * list.length)];
        if (window.GothicAudio) {
          if (m.id === 'msg_crow') window.GothicAudio.playCosmicBell();
          else window.GothicAudio.playCopperWhistle();
        }
        letterBox.style.display = 'block';
        letterBox.style.borderColor = m.color;
        letterBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong style="color:${m.color};font-size:1rem;">✉ ${m.name} 降临送达了来信！</strong>
            <button class="voice-btn" id="readMessengerLetterBtn">🔊 朗读来信</button>
          </div>
          <div style="font-size:0.9rem;color:var(--text-main);line-height:1.7;font-style:italic;padding:10px 12px;border-radius:10px;background:rgba(0,0,0,0.28);border-left:3px solid ${m.color};">${m.letter}</div>`;
        const rb = document.getElementById('readMessengerLetterBtn');
        if (rb) {
          rb.addEventListener('click', () => {
            if (window.LOTMVoice && window.LOTMVoice.speak) window.LOTMVoice.speak(m.letter, rb);
          });
        }
        if (m.id === 'msg_crow') app.spawnWhisper('🧐 糟糕！你招来了戴单片眼镜的乌鸦，快捂紧你的钱包与记忆！');
        else app.spawnWhisper(`✉ ${m.name.split('（')[0]} 为你送来一封灵界来信（+5% 消化度）`);
        window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'summon_messenger', xp: 5 } }));
      });
    }
  }

  function boot() {
    initTheater();
    initEgoAndPoster();
    initOccultExam();
    initOuterAndAuthorities();
    initPreferences();
    initRoselleArchive();
    initHighTierFilter();
    initSpiritMessengers();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
