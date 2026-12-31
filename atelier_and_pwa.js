// ============================================================
// 诡秘之主 × 宿命之环 — 四大旗舰升维协同模块
// 1. 周一 15:00 · 塔罗例会沉浸剧场
// 2. 同人角色工坊（实时注入星图 / 图鉴 / 对比 / 本地持久化）
// 3. 灰雾有声剧场（Web Speech API + BGM 自动闪避 Ducking）
// 4. PWA 离线注册 + 移动端底部导航 + 星图双指缩放
// ============================================================
(function () {
  const CUSTOM_KEY = 'lotm_custom_chars';

  // ============================================================
  // 1. 周一 15:00 · 塔罗例会模拟器
  // ============================================================
  function initTarotMeeting() {
    const openBtn = document.getElementById('openTarotMeetingBtn');
    const modal = document.getElementById('tarotMeetingModal');
    const closeBtn = document.getElementById('meetingClose');
    const body = document.getElementById('meetingBody');
    const app = window.LOTMApp;
    if (!openBtn || !modal || !body || !app) return;

    const trades = [
      { id: 't_justice', who: '正义 · 奥黛丽', offer: '支付 1200 金镑', want: '心理炼金会暗线情报 / 读心者进阶线索', reward: '金镑 +1200 · 情报 +1' },
      { id: 't_sun',     who: '太阳 · 戴里克', offer: '白银城古老净化材料', want: '外界关于“太阳”途径神性残响的情报', reward: '神秘材料 +1 · 消化度 +6%' },
      { id: 't_chariot', who: '战车 · 卢米安', offer: '特里尔地下墓穴拓片', want: '“镜中世界”与魔女途径的避险经验', reward: '宿命线索 +1 · 积分 +15' }
    ];

    const state = { step: 0, poseReply: '', diaryNote: '', traded: new Set(), intel: 0, pounds: 0 };

    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    function stepHeader() {
      const names = ['① 齐声致礼', '② 罗塞尔日记', '③ 圆桌交易', '④ 情报与散会'];
      return `<div class="meeting-progress">
        ${names.map((n, i) => `<div class="meeting-step-pill ${i === state.step ? 'active' : (i < state.step ? 'done' : '')}">${n}</div>`).join('')}
      </div>`;
    }

    function render() {
      if (state.step === 0) {
        body.innerHTML = `${stepHeader()}
          <div class="meeting-scene">
            <strong>灰雾之上 · 深红光芒升腾</strong><br/>
            古老雄伟的青铜长桌两侧，一道道虚幻而威严的身影陆续浮现。正义奥黛丽轻提裙摆，倒吊人阿尔杰、太阳戴里克、魔术师佛尔思与战车卢米安齐声起身致礼：<br/>
            <em style="color:var(--accent-bright)">“下午好，愚者先生！”</em>
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">选择你此刻作为「愚者」的仪态回应：</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="quiz-option" data-pose="温和地微微颔首：“无需多礼，本周的例会开始吧。”">温和微微颔首，维持神秘而克制的威严</button>
            <button class="quiz-option" data-pose="轻敲青铜长桌边缘，淡笑不语——让成员自行解读你的深意。">轻敲长桌边缘淡笑不语（经典脑补术！）</button>
            <button class="quiz-option" data-pose="以空灵回声低语：“注意星空，也注意你们身边的镜子。”">赐下一句关于星空与镜中的警示神谕</button>
          </div>`;
        body.querySelectorAll('[data-pose]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.poseReply = btn.dataset.pose;
            state.step = 1;
            if (window.GothicAudio) window.GothicAudio.playCardFlip();
            render();
          });
        });
      } else if (state.step === 1) {
        body.innerHTML = `${stepHeader()}
          <div class="meeting-scene">
            <div style="color:var(--accent-secondary);font-size:0.78rem;margin-bottom:6px;">刚才的回应：${state.poseReply}</div>
            <strong>环节二 · 呈递与审阅罗塞尔日记</strong><br/>
            泛黄的纸页在灰雾中具现出一行行只有你看得懂的中文手书：<br/>
            <em style="color:var(--accent-bright)">“1192 年秋：别轻易相信任何‘巧合’，尤其是当你发现街角那个戴单片眼镜的男人正在对同一只乌鸦笑的时候。”</em>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="quiz-option" data-dnote="给予对方相应的情报酬劳，并暗中记下“单片眼镜”与“巧合”的双重警告。">支付等价报酬，冷静消化日记情报</button>
            <button class="quiz-option" data-dnote="在心中默默吐槽：“大帝当年真是操碎了心……”表面依然古井无波。">表面高深莫测，内心疯狂吐槽老乡</button>
          </div>`;
        body.querySelectorAll('[data-dnote]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.diaryNote = btn.dataset.dnote;
            state.intel += 1;
            state.step = 2;
            render();
          });
        });
      } else if (state.step === 2) {
        body.innerHTML = `${stepHeader()}
          <div class="meeting-scene">
            <strong>环节三 · 圆桌自由交易</strong><br/>
            例会进入最热闹的交易阶段！你可以选择撮合下列任意委托，或直接进入最终情报交换环节。
            <div style="margin-top:6px;font-size:0.78rem;color:var(--accent-bright)">当前筹码：金镑 £${state.pounds} · 情报 ${state.intel} 份 · 已成交 ${state.traded.size}/3</div>
          </div>
          <div class="meeting-trade-grid">
            ${trades.map(tr => {
              const done = state.traded.has(tr.id);
              return `<div class="meeting-trade-card ${done ? 'done' : ''}">
                <div>
                  <div style="font-weight:700;color:var(--accent-bright);font-size:0.86rem;">${tr.who}</div>
                  <div style="font-size:0.78rem;color:var(--text-main);">出价：${tr.offer} ｜ 求购：${tr.want}</div>
                  <div style="font-size:0.72rem;color:var(--text-muted);">回馈：${tr.reward}</div>
                </div>
                ${done
                  ? '<span style="color:#86efac;font-size:0.78rem;">✓ 已成交</span>'
                  : `<button class="btn-primary" data-trade="${tr.id}" style="padding:5px 12px;font-size:0.76rem;">批准交易</button>`}
              </div>`;
            }).join('')}
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button class="btn-primary" id="meetingNextStepBtn">进入情报交换与散会 →</button>
          </div>`;
        body.querySelectorAll('[data-trade]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.trade;
            state.traded.add(id);
            if (id === 't_justice') state.pounds += 1200;
            state.intel += 1;
            if (window.GothicAudio) window.GothicAudio.playCardFlip();
            render();
          });
        });
        document.getElementById('meetingNextStepBtn').addEventListener('click', () => {
          state.step = 3;
          render();
        });
      } else {
        body.innerHTML = `${stepHeader()}
          <div class="meeting-scene">
            <strong>环节四 · 双部世界线情报交换</strong><br/>
            众成员围绕贝克兰德雾霾后续、白银城开拓、特里尔萨瓦党与镜中世界异常展开低声交谈。随着最后一句“愿愚者庇佑”落下，灰雾之上的例会圆满收束。<br/><br/>
            <div style="color:var(--accent-bright)">本次收获：成交 ${state.traded.size} 笔 · 情报 ${state.intel} 份 · 金镑 £${state.pounds}</div>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;">
            <button class="btn-primary" id="meetingFinishBtn">✦ “本周例会到此结束，各位下周见。”</button>
          </div>`;
        document.getElementById('meetingFinishBtn').addEventListener('click', () => {
          app.addScore(35 + state.traded.size * 10);
          app.spawnWhisper('✦ 周一 15:00 塔罗例会圆满落幕！消化度 +25%，因果积分已入账。');
          window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'tarot_meeting', xp: 25 } }));
          if (window.GothicAudio) window.GothicAudio.playCosmicBell();
          close();
        });
      }
    }

    openBtn.addEventListener('click', () => {
      state.step = 0; state.traded.clear(); state.intel = 0; state.pounds = 0;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      if (window.GothicAudio && window.GothicAudio.playTrackById) window.GothicAudio.playTrackById('grayfog');
      render();
    });
  }

  // ============================================================
  // 2. 同人角色工坊 · 实时注入主星图 / 塔罗图鉴 / 双人对比
  // ============================================================
  function initWorkshop() {
    const openBtn = document.getElementById('openWorkshopBtn');
    const modal = document.getElementById('workshopModal');
    const closeBtn = document.getElementById('workshopClose');
    const body = document.getElementById('workshopBody');
    const app = window.LOTMApp;
    if (!openBtn || !modal || !body || !app) return;

    function loadCustomList() {
      try {
        return JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]');
      } catch (_) {
        return [];
      }
    }

    function saveCustomList(list) {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
    }

    // 启动时自动把持久化保存的同人角色重新注入星图
    const savedOnBoot = loadCustomList();
    if (savedOnBoot.length && app.addCustomCharacter) {
      savedOnBoot.forEach(item => app.addCustomCharacter(item.charObj, item.rels || []));
    }

    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    function renderForm(msg = '') {
      const list = loadCustomList();
      const canonChars = app.CHARS.filter(c => !c.isCustom);
      const factionOpts = Object.values(app.FACTIONS).map(f =>
        `<option value="${f.id}">${f.name}</option>`
      ).join('');
      const charOpts = `<option value="">（不关联）</option>` + canonChars.map(c =>
        `<option value="${c.id}">${c.name.split('（')[0]}</option>`
      ).join('');

      body.innerHTML = `
        <form class="workshop-form" id="wsForm">
          <label class="workshop-field"><span>角色姓名 *</span><input id="wsName" class="search-input" required placeholder="例如：艾琳·凡斯" /></label>
          <label class="workshop-field"><span>塔罗代号 / 称号</span><input id="wsTarot" class="search-input" placeholder="例如：Ⅷ · 隐秘学者" /></label>
          <label class="workshop-field"><span>所属途径</span><input id="wsPathway" class="search-input" placeholder="例如：学徒途径（门）" value="学徒途径（门）" /></label>
          <label class="workshop-field"><span>当前序列</span><input id="wsSeq" class="search-input" placeholder="例如：序列5 · 旅行家" value="序列7 · 占星人" /></label>
          <label class="workshop-field"><span>所属阵营</span><select id="wsFaction" class="select-input">${factionOpts}</select></label>
          <label class="workshop-field"><span>当前状态</span><select id="wsStatus" class="select-input"><option value="alive">存活</option><option value="ascended">成神 / 晋升</option><option value="asleep">沉睡</option><option value="fallen">陨落</option></select></label>
          <label class="workshop-field full"><span>代表台词 / 尊名</span><input id="wsQuote" class="search-input" placeholder="“星空之下，门扉为谨慎者而开。”" /></label>
          <label class="workshop-field full"><span>人物简介</span><textarea id="wsBio" class="note-area" placeholder="写下这位原创非凡者的来历、性格或与双部主线的交集…"></textarea></label>
          <div class="workshop-field full">
            <span>关联原著角色（最多选 2 位，将自动生成星图连线）</span>
            <div class="workshop-rel-grid">
              <select id="wsRel1Target" class="select-input">${charOpts}</select>
              <input id="wsRel1Label" class="search-input" placeholder="关系词（如：同门好友）" value="隐秘同盟" />
              <select id="wsRel1Type" class="select-input"><option value="ally">盟友</option><option value="bond">羁绊</option><option value="mentor">师徒/指引</option><option value="rival">宿敌</option></select>
            </div>
            <div class="workshop-rel-grid">
              <select id="wsRel2Target" class="select-input">${charOpts}</select>
              <input id="wsRel2Label" class="search-input" placeholder="关系词（如：情报交易）" value="因果交错" />
              <select id="wsRel2Type" class="select-input"><option value="bond">羁绊</option><option value="ally">盟友</option><option value="mentor">师徒/指引</option><option value="rival">宿敌</option></select>
            </div>
          </div>
          <div class="workshop-field full" style="flex-direction:row;align-items:center;gap:10px;">
            <button type="submit" class="btn-primary">✦ 注入星图与图鉴</button>
            <span style="font-size:0.78rem;color:var(--accent-bright);">${msg}</span>
          </div>
        </form>
        <div class="workshop-saved-list">
          <div style="font-size:0.78rem;color:var(--text-muted);">已创建的原创角色（${list.length} 位）</div>
          ${list.length
            ? list.map(item => `<div class="workshop-saved-item">
                <span><strong style="color:var(--accent-bright)">${item.charObj.name}</strong> · ${item.charObj.pathway} · ${item.charObj.seqCurrent}</span>
                <div style="display:flex;gap:6px;">
                  <button class="pill-btn" data-ws-view="${item.charObj.id}" style="padding:3px 9px;font-size:0.72rem;">查看档案</button>
                  <button class="pill-btn" data-ws-del="${item.charObj.id}" style="padding:3px 9px;font-size:0.72rem;border-color:#e05263;color:#fda4af;">删除</button>
                </div>
              </div>`).join('')
            : '<div style="font-size:0.78rem;color:var(--text-dim);">尚未创建原创角色，填写上方表单即可加入诡秘世界！</div>'}
        </div>`;

      const form = document.getElementById('wsForm');
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('wsName').value.trim();
        if (!name) return;
        const id = 'oc_' + Date.now();
        const pathway = document.getElementById('wsPathway').value.trim() || '未知途径';
        const seqCurrent = document.getElementById('wsSeq').value.trim() || '序列9';
        const faction = document.getElementById('wsFaction').value || 'tarot';
        const status = document.getElementById('wsStatus').value || 'alive';
        const tarot = document.getElementById('wsTarot').value.trim() || '原创 · 非凡者';
        const quote = document.getElementById('wsQuote').value.trim() || '“命运的丝线由此延伸。”';
        const bio = document.getElementById('wsBio').value.trim() || '由书友在同人角色工坊亲手创造的原创非凡者。';

        const charObj = {
          id, name, en: 'Original Character', alias: '同人原创', isCustom: true,
          tarot, faction, books: [1, 2],
          eraRole: { 1: '原创支线登场', 2: '原创支线登场' },
          pathway, seqCurrent, status, statusSpoiler: false, danger: 0,
          portrait: '',
          quote, bio,
          progression: [{ era: '自定义', seq: seqCurrent, title: '踏上非凡之路', event: bio, spoiler: false }]
        };

        const rels = [];
        [['wsRel1Target', 'wsRel1Label', 'wsRel1Type'], ['wsRel2Target', 'wsRel2Label', 'wsRel2Type']].forEach(([tId, lId, tyId]) => {
          const to = document.getElementById(tId).value;
          if (!to) return;
          rels.push({
            from: id, to,
            label: document.getElementById(lId).value.trim() || '羁绊',
            type: document.getElementById(tyId).value || 'bond',
            books: [1, 2]
          });
        });

        app.addCustomCharacter(charObj, rels);
        const nextList = [...loadCustomList(), { charObj, rels }];
        saveCustomList(nextList);
        app.spawnWhisper(`✦ 原创角色「${name}」已成功注入星图与塔罗图鉴！`);
        renderForm(`已注入「${name}」，总收录人物现为 ${app.CHARS.length} 位！`);
      });

      body.querySelectorAll('[data-ws-view]').forEach(btn => {
        btn.addEventListener('click', () => { close(); app.openDrawer(btn.dataset.wsView); });
      });
      body.querySelectorAll('[data-ws-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.wsDel;
          const nextList = loadCustomList().filter(x => x.charObj.id !== cid);
          saveCustomList(nextList);
          app.removeCustomCharacter(cid);
          renderForm(`已移除原创角色，当前共 ${app.CHARS.length} 位人物。`);
        });
      });
    }

    openBtn.addEventListener('click', () => {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      renderForm();
    });
  }

  // ============================================================
  // 3. 灰雾有声剧场 · Web Speech API + Audio Ducking
  // ============================================================
  function initVoiceTheater() {
    const supported = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
    const presets = {
      oracle:   { label: '低沉神谕', rate: 0.86, pitch: 0.72 },
      narrator: { label: '温柔叙事', rate: 0.98, pitch: 1.00 },
      whisper:  { label: '戏谑低语', rate: 1.06, pitch: 1.18 }
    };
    let currentPreset = 'oracle';
    let speakingBtn = null;

    function stop() {
      if (supported) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      if (speakingBtn) {
        speakingBtn.classList.remove('speaking');
        speakingBtn.textContent = speakingBtn.dataset.idleLabel || '🔊 朗读';
        speakingBtn = null;
      }
      if (window.GothicAudio && window.GothicAudio.setDucking) {
        window.GothicAudio.setDucking(false);
      }
    }

    function speak(text, btn) {
      if (!supported) {
        if (window.LOTMApp) window.LOTMApp.spawnWhisper('当前浏览器暂不支持语音合成朗读。');
        return;
      }
      const wasSame = speakingBtn && speakingBtn === btn;
      stop();
      if (wasSame || !text || !text.trim()) return;

      const u = new SpeechSynthesisUtterance(text.trim());
      const p = presets[currentPreset] || presets.oracle;
      u.lang = 'zh-CN';
      u.rate = p.rate;
      u.pitch = p.pitch;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const zh = voices.find(v => (v.lang || '').toLowerCase().includes('zh'));
      if (zh) u.voice = zh;

      if (window.GothicAudio && window.GothicAudio.setDucking) {
        window.GothicAudio.setDucking(true);
      }
      if (btn) {
        btn.dataset.idleLabel = btn.dataset.idleLabel || btn.textContent;
        btn.classList.add('speaking');
        btn.textContent = '⏹ 停止朗读';
        speakingBtn = btn;
      }
      u.onend = () => stop();
      u.onerror = () => stop();
      try {
        window.speechSynthesis.speak(u);
      } catch (_) {
        stop();
      }
    }

    function makeVoiceBar(label, getText) {
      const wrap = document.createElement('div');
      wrap.className = 'voice-bar';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'voice-btn';
      btn.dataset.idleLabel = label;
      btn.textContent = label;
      btn.addEventListener('click', () => speak(getText(), btn));

      const sel = document.createElement('select');
      sel.className = 'voice-preset-select';
      sel.innerHTML = Object.entries(presets).map(([k, info]) =>
        `<option value="${k}" ${k === currentPreset ? 'selected' : ''}>声线：${info.label}</option>`
      ).join('');
      sel.addEventListener('change', () => { currentPreset = sel.value; });

      wrap.appendChild(btn);
      wrap.appendChild(sel);
      return wrap;
    }

    // 挂载到罗塞尔日记弹窗
    const diaryBar = document.getElementById('diaryVoiceBar');
    if (diaryBar && !diaryBar.dataset.bound) {
      diaryBar.dataset.bound = '1';
      diaryBar.appendChild(makeVoiceBar('🔊 朗读日记残页', () => {
        const t = document.getElementById('diaryPaperTitle')?.textContent || '';
        const b = document.getElementById('diaryPaperBody')?.textContent || '';
        return `${t}。${b}`;
      }));
    }

    // 监听人物抽屉内容变化自动挂载朗读按钮
    const drawerContent = document.getElementById('drawerContent');
    if (drawerContent) {
      const drawerObs = new MutationObserver(() => {
        if (!drawerContent.textContent.trim() || drawerContent.querySelector('.voice-bar')) return;
        const bar = makeVoiceBar('🔊 朗读档案与台词', () => {
          const h = drawerContent.querySelector('h2, h3')?.textContent || '';
          const q = drawerContent.querySelector('.drawer-quote')?.textContent || '';
          const bio = drawerContent.querySelector('.drawer-block p')?.textContent || '';
          return `${h}。${q}。${bio}`;
        });
        const firstBlock = drawerContent.querySelector('.drawer-block');
        if (firstBlock) drawerContent.insertBefore(bar, firstBlock);
        else drawerContent.appendChild(bar);
      });
      drawerObs.observe(drawerContent, { childList: true });
    }

    // 监听 4 部互动剧本舞台变化自动挂载朗读按钮
    const storiesBox = document.getElementById('storiesContainer');
    if (storiesBox) {
      const storyObs = new MutationObserver(() => {
        storiesBox.querySelectorAll('.story-box').forEach(stage => {
          const txtEl = stage.querySelector('.story-text');
          if (!txtEl || stage.querySelector('.voice-bar')) return;
          const bar = makeVoiceBar('🔊 朗读本段', () => {
            const sp = stage.querySelector('.story-speaker')?.textContent || '';
            return `${sp}。${txtEl.textContent || ''}`;
          });
          stage.insertBefore(bar, txtEl);
        });
      });
      storyObs.observe(storiesBox, { childList: true, subtree: true });
    }

    window.LOTMVoice = { speak, stop, setPreset: k => { if (presets[k]) currentPreset = k; }, isSupported: supported };
  }

  // ============================================================
  // 4. PWA 离线注册 + 移动端底部导航 + 星图双指缩放
  // ============================================================
  function initPWAAndMobile() {
    // Service Worker 注册（仅 http/https 环境下静默注册）
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // 移动端底部快捷导航栏
    const mobNav = document.getElementById('mobileBottomNav');
    if (mobNav) {
      mobNav.querySelectorAll('[data-mob-space]').forEach(btn => {
        btn.addEventListener('click', () => {
          const space = btn.dataset.mobSpace;
          const topTab = document.querySelector(`.nav-tab[data-space="${space}"]`);
          if (topTab) topTab.click();
          mobNav.querySelectorAll('[data-mob-space]').forEach(b => b.classList.toggle('active', b === btn));
        });
      });
      const musicBtn = mobNav.querySelector('[data-mob-action="music"]');
      if (musicBtn) {
        musicBtn.addEventListener('click', () => {
          const player = document.getElementById('musicPlayer');
          if (player) player.classList.toggle('open');
        });
      }
      window.addEventListener('lotm:viewchange', e => {
        const view = e.detail && e.detail.viewName;
        const map = { graph: 'star', mirror: 'star', map: 'world', table: 'world', gallery: 'codex', paths: 'codex', atlas: 'codex', pantheon: 'codex', chronicles: 'codex', career: 'career', games: 'career' };
        const sp = map[view];
        if (sp) mobNav.querySelectorAll('[data-mob-space]').forEach(b => b.classList.toggle('active', b.dataset.mobSpace === sp));
      });
    }

    // 星图双指触摸缩放（移动端友好）
    const svg = document.getElementById('graphSvg');
    const app = window.LOTMApp;
    if (svg && app && app.updateViewportTransform) {
      let lastDist = null;
      svg.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
          lastDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      }, { passive: true });
      svg.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && lastDist) {
          const dist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          const ratio = dist / lastDist;
          lastDist = dist;
          app.state.zoom = Math.max(0.45, Math.min(2.6, app.state.zoom * ratio));
          app.updateViewportTransform();
        }
      }, { passive: true });
      svg.addEventListener('touchend', () => { lastDist = null; }, { passive: true });
    }
  }

  function boot() {
    initTarotMeeting();
    initWorkshop();
    initVoiceTheater();
    initPWAAndMobile();
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();