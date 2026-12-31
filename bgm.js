// ============================================================
// 诡秘之主 × 宿命之环 — 三辑 36 首原创原声 Web Audio 合成引擎
// 配合 music_albums.js 使用：第一辑 / 第二辑 / 第三辑（每辑 12 首全可播）
// 支持：顺序联播 / 全部循环 / 单曲循环 / 随机漫游 / 场景自动配乐联动 / 本地音频导入
// ============================================================
(function () {
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  class GothicPlaylistAudio {
    constructor() {
      this.albums = window.MUSIC_ALBUMS || [];
      this.scores = window.MUSIC_SCORES || {};
      this.activeAlbumId = (this.albums[0] && this.albums[0].id) || 'vol1';
      this.viewAlbumId = this.activeAlbumId;
      this.tracks = (this.albums[0] && this.albums[0].tracks) || [];
      this.currentTrackIdx = 0;
      this.playMode = localStorage.getItem('lotm_playmode') || 'all'; // seq | all | one | shuffle
      this.autoScene = localStorage.getItem('lotm_autoscene') !== '0';
      this.sfxEnabled = localStorage.getItem('lotm_sfx') !== '0';
      this.sfxVolume = Number(localStorage.getItem('lotm_sfx_volume') || 0.78);
      this.sfxListeners = new Set();
      const savedVol = Number(localStorage.getItem('lotm_volume'));
      this.volume = (Number.isFinite(savedVol) && savedVol >= 0.05) ? Math.min(1, savedVol) : 0.68;
      this.ctx = null;
      this.masterGain = null;
      this.bgmGain = null;
      this.sfxGain = null;
      this.sfxComp = null;
      this.reverbNode = null;
      this.noiseNode = null;
      this.enabled = false;
      this.loopTimer = null;
      this.step = 0;
      this.listeners = new Set();
      this.progressListeners = new Set();
      this.localAudio = new Audio();
      this.localAudio.loop = (this.playMode === 'one');
      this.localAudio.addEventListener('ended', () => this.handleTrackEnded());
      this.localAudio.addEventListener('timeupdate', () => this.emitProgress());
      this.localTrackUrl = null;
      this.isLocalMode = false;
      this.analyser = null;
      this._fadeToken = 0;
      this.soundscapeLevels = { rain: 0, fire: 0, mist: 0, clock: 0 };
      this.soundscapeNodes = {};
      this._ducked = false;
      this._gestureUnlocked = false;
      this._bindGestureUnlock();
    }

    _playSilentUnlock() {
      if (!this.ctx) return;
      try {
        const buf = this.ctx.createBuffer(1, 1, this.ctx.sampleRate || 44100);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch (_) {}
    }

    _bindGestureUnlock() {
      const events = ['click', 'mousedown', 'touchend', 'keydown'];
      const unlock = () => {
        if (this.ctx && this.ctx.state === 'running') {
          events.forEach(ev => window.removeEventListener(ev, unlock, true));
          return;
        }
        if (!this.ensureContext()) return;
        this._playSilentUnlock();
        const p = this.ctx.resume();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (this.ctx && this.ctx.state === 'running') {
              this._gestureUnlocked = true;
              events.forEach(ev => window.removeEventListener(ev, unlock, true));
            }
          }).catch(() => {});
        }
      };
      events.forEach(ev => window.addEventListener(ev, unlock, { capture: true, passive: true }));
    }

    setDucking(active) {
      this._ducked = Boolean(active);
      const factor = this._ducked ? 0.24 : 1;
      const target = this.volume * factor;
      this.localAudio.volume = target;
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(target * 1.45, this.ctx.currentTime, 0.16);
      }
    }

    getAnalyser() {
      return this.analyser;
    }

    getSoundscapes() {
      return { ...this.soundscapeLevels };
    }

    getAlbum(albumId) {
      return this.albums.find(a => a.id === albumId) || this.albums[0];
    }

    onChange(fn) { this.listeners.add(fn); }
    onProgress(fn) { this.progressListeners.add(fn); }
    emit() { this.listeners.forEach(fn => fn(this.getState())); this.emitProgress(); }
    emitProgress() {
      const p = this.getProgress();
      this.progressListeners.forEach(fn => fn(p));
    }

    getTrackDurationSec(track) {
      if (!track || track.mood === 'local') {
        return Number.isFinite(this.localAudio.duration) ? this.localAudio.duration : 0;
      }
      const subdiv = track.stepsPerBar === 16 ? 4 : 2;
      const stepSec = (60 / track.bpm) / subdiv;
      return track.bars * track.stepsPerBar * stepSec;
    }

    getProgress() {
      const track = this.tracks[this.currentTrackIdx];
      if (!track) return { progress: 0, elapsedSec: 0, totalSec: 0 };
      if (this.isLocalMode) {
        const total = Number.isFinite(this.localAudio.duration) ? this.localAudio.duration : 0;
        const elapsed = this.localAudio.currentTime || 0;
        return { progress: total > 0 ? Math.min(1, elapsed / total) : 0, elapsedSec: elapsed, totalSec: total };
      }
      const totalSteps = track.bars * track.stepsPerBar;
      const totalSec = this.getTrackDurationSec(track);
      const frac = totalSteps > 0 ? (this.step % totalSteps) / totalSteps : 0;
      return { progress: frac, elapsedSec: frac * totalSec, totalSec };
    }

    getState() {
      const prog = this.getProgress();
      const viewAlbum = this.getAlbum(this.viewAlbumId);
      const activeAlbum = this.getAlbum(this.activeAlbumId);
      return {
        enabled: this.enabled,
        track: this.tracks[this.currentTrackIdx],
        trackIdx: this.currentTrackIdx,
        volume: this.volume,
        tracks: this.tracks,
        albums: this.albums,
        activeAlbumId: this.activeAlbumId,
        activeAlbumName: activeAlbum ? activeAlbum.name : '第一辑',
        viewAlbumId: this.viewAlbumId,
        viewTracks: viewAlbum ? viewAlbum.tracks : this.tracks,
        playMode: this.playMode,
        autoScene: this.autoScene,
        ...prog
      };
    }

    setPlayMode(mode) {
      if (!['seq', 'all', 'one', 'shuffle'].includes(mode)) return;
      this.playMode = mode;
      localStorage.setItem('lotm_playmode', mode);
      this.localAudio.loop = (mode === 'one');
      this.emit();
    }

    toggleAutoScene() {
      this.autoScene = !this.autoScene;
      localStorage.setItem('lotm_autoscene', this.autoScene ? '1' : '0');
      this.emit();
      return this.autoScene;
    }

    setViewAlbum(albumId) {
      if (!this.albums.some(a => a.id === albumId)) return;
      this.viewAlbumId = albumId;
      this.emit();
    }

    handleTrackEnded() {
      const count = this.tracks.length;
      if (count === 0) return;
      if (this.playMode === 'one') {
        if (this.isLocalMode) {
          this.localAudio.currentTime = 0;
          this.localAudio.play().catch(() => {});
        } else {
          this.step = 0;
          this.emitProgress();
        }
        return;
      }
      if (this.playMode === 'shuffle' && count > 1) {
        let nextIdx = this.currentTrackIdx;
        while (nextIdx === this.currentTrackIdx) nextIdx = Math.floor(Math.random() * count);
        this.selectTrack(nextIdx, true);
        return;
      }
      if (this.playMode === 'seq') {
        if (this.currentTrackIdx < count - 1) this.selectTrack(this.currentTrackIdx + 1, true);
        else { this.step = 0; this.stop(); }
        return;
      }
      this.selectTrack((this.currentTrackIdx + 1) % count, true);
    }

    createHallImpulse(duration = 2.6, decay = 2.8) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
        }
      }
      return impulse;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 4;
        this.masterGain = this.ctx.createGain(); this.masterGain.gain.value = this.volume * 1.45;
        this.bgmGain = this.ctx.createGain(); this.bgmGain.gain.value = 0.0;
        this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = this.sfxVolume * 1.45;
        this.sfxComp = this.ctx.createDynamicsCompressor();
        this.sfxComp.threshold.value = -12; this.sfxComp.knee.value = 14; this.sfxComp.ratio.value = 3;
        this.bgmGain.connect(comp);
        try {
          this.reverbNode = this.ctx.createConvolver();
          this.reverbNode.buffer = this.createHallImpulse(2.6, 2.7);
          const revGain = this.ctx.createGain(); revGain.gain.value = 0.42;
          this.bgmGain.connect(this.reverbNode);
          this.reverbNode.connect(revGain);
          revGain.connect(comp);
        } catch (_) {
          this.reverbNode = null;
        }
        comp.connect(this.masterGain);
        this.sfxGain.connect(this.sfxComp);
        // Safari/WebKit 安全直连：主输出与音效直达 destination，频谱分析仪采用并联旁路抽头
        this.masterGain.connect(this.ctx.destination);
        this.sfxComp.connect(this.ctx.destination);
        try {
          this.analyser = this.ctx.createAnalyser();
          this.analyser.fftSize = 64;
          this.analyser.smoothingTimeConstant = 0.82;
          this.masterGain.connect(this.analyser);
          this.sfxComp.connect(this.analyser);
        } catch (_) {
          this.analyser = null;
        }
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }

    // ============ 4 轨环境白噪音混音台（独立于主歌单运行） ============
    _createNoiseBuffer(seconds = 3, brown = false) {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (brown) {
          last = (last + 0.028 * w) / 1.028;
          d[i] = last * 2.4;
        } else {
          d[i] = w;
        }
      }
      return buf;
    }

    _stopSoundscapeNode(kind) {
      const entry = this.soundscapeNodes[kind];
      if (!entry) return;
      if (entry.timer) clearInterval(entry.timer);
      (entry.sources || []).forEach(s => {
        try { s.stop(); } catch (_) {}
        try { s.disconnect(); } catch (_) {}
      });
      if (entry.gain) {
        try { entry.gain.disconnect(); } catch (_) {}
      }
      delete this.soundscapeNodes[kind];
    }

    setSoundscape(kind, rawLevel) {
      if (!['rain', 'fire', 'mist', 'clock'].includes(kind)) return;
      const level = Math.max(0, Math.min(1, Number(rawLevel) || 0));
      this.soundscapeLevels[kind] = level;

      if (level <= 0.005) {
        this._stopSoundscapeNode(kind);
        return;
      }
      if (!this.ensureContext()) return;

      let entry = this.soundscapeNodes[kind];
      if (entry && entry.gain) {
        entry.gain.gain.setTargetAtTime(level * entry.scale, this.ctx.currentTime, 0.12);
        return;
      }

      if (kind === 'rain') {
        const src = this.ctx.createBufferSource();
        src.buffer = this._createNoiseBuffer(3, false);
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1400;
        filter.Q.value = 0.8;
        const gain = this.ctx.createGain();
        const scale = 0.18;
        gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        gain.gain.setTargetAtTime(level * scale, this.ctx.currentTime, 0.2);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start();
        this.soundscapeNodes.rain = { sources: [src], gain, scale };
      } else if (kind === 'fire') {
        const src = this.ctx.createBufferSource();
        src.buffer = this._createNoiseBuffer(3, true);
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 190;
        const gain = this.ctx.createGain();
        const scale = 0.34;
        gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        gain.gain.setTargetAtTime(level * scale, this.ctx.currentTime, 0.25);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start();
        const crackleTimer = setInterval(() => {
          const lv = this.soundscapeLevels.fire || 0;
          if (!this.ctx || lv <= 0.005 || Math.random() > 0.52) return;
          const now = this.ctx.currentTime;
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(1400 + Math.random() * 1400, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.025 * lv, now + 0.002);
          g.gain.exponentialRampToValueAtTime(0.0002, now + 0.025);
          o.connect(g); g.connect(this.masterGain);
          o.start(now); o.stop(now + 0.03);
        }, 380);
        this.soundscapeNodes.fire = { sources: [src], gain, scale, timer: crackleTimer };
      } else if (kind === 'mist') {
        const src = this.ctx.createBufferSource();
        src.buffer = this._createNoiseBuffer(4, true);
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 220;
        const drone = this.ctx.createOscillator();
        drone.type = 'sine';
        drone.frequency.value = 55;
        const droneGain = this.ctx.createGain();
        droneGain.gain.value = 0.08;
        const gain = this.ctx.createGain();
        const scale = 0.30;
        gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        gain.gain.setTargetAtTime(level * scale, this.ctx.currentTime, 0.35);
        src.connect(filter);
        filter.connect(gain);
        drone.connect(droneGain);
        droneGain.connect(gain);
        gain.connect(this.masterGain);
        src.start();
        drone.start();
        this.soundscapeNodes.mist = { sources: [src, drone], gain, scale };
      } else if (kind === 'clock') {
        const gain = this.ctx.createGain();
        const scale = 0.38;
        gain.gain.value = level * scale;
        gain.connect(this.masterGain);
        let tickOdd = false;
        const timer = setInterval(() => {
          const lv = this.soundscapeLevels.clock || 0;
          if (!this.ctx || lv <= 0.005) return;
          const now = this.ctx.currentTime;
          const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
          o.type = 'square';
          o.frequency.setValueAtTime(tickOdd ? 1520 : 1180, now);
          f.type = 'bandpass';
          f.frequency.value = tickOdd ? 2100 : 1550;
          f.Q.value = 6.5;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.095, now + 0.003);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
          o.connect(f); f.connect(g); g.connect(gain);
          o.start(now); o.stop(now + 0.045);
          tickOdd = !tickOdd;
        }, 1000);
        this.soundscapeNodes.clock = { sources: [], gain, scale, timer };
      }
      window.dispatchEvent(new CustomEvent('lotm:action', { detail: { type: 'soundscape' } }));
    }

    startAmbience(freq = 360, level = 0.09) {
      this.stopAmbience();
      if (!this.ctx) return;
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (last + 0.025 * white) / 1.025;
        last = data[i];
        data[i] *= 1.6;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const filter = this.ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = freq;
      const g = this.ctx.createGain(); g.gain.value = level;
      src.connect(filter); filter.connect(g); g.connect(this.bgmGain);
      src.start(); this.noiseNode = src;
    }

    stopAmbience() {
      if (this.noiseNode) {
        try { this.noiseNode.stop(); } catch (_) {}
        this.noiseNode.disconnect(); this.noiseNode = null;
      }
    }

    playPiano(freq, when, dur = 0.9, vol = 0.14, bright = 2200) {
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o1.type = 'triangle'; o1.frequency.setValueAtTime(freq, when);
      o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 2, when);
      f.type = 'lowpass'; f.frequency.setValueAtTime(bright, when);
      f.frequency.exponentialRampToValueAtTime(380, when + dur);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0007, when + dur);
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.bgmGain);
      o1.start(when); o2.start(when); o1.stop(when + dur + 0.05); o2.stop(when + dur + 0.05);
    }

    playHarpsichord(freq, when, dur = 0.42, vol = 0.065) {
      const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, when);
      f.type = 'bandpass'; f.frequency.value = Math.min(3400, freq * 3.2); f.Q.value = 1.6;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0005, when + dur);
      o.connect(f); f.connect(g); g.connect(this.bgmGain);
      o.start(when); o.stop(when + dur + 0.05);
    }

    playOrganChord(notes, when, dur = 3.2, vol = 0.045) {
      notes.forEach((m, idx) => {
        const freq = mtof(m);
        const o = this.ctx.createOscillator(), oSub = this.ctx.createOscillator();
        const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, when);
        oSub.type = 'sine'; oSub.frequency.setValueAtTime(freq * 0.5, when);
        f.type = 'lowpass'; f.frequency.setValueAtTime(780, when);
        const v = vol * (idx === 0 ? 1.1 : 0.85);
        g.gain.setValueAtTime(0.0001, when);
        g.gain.linearRampToValueAtTime(v, when + 0.38);
        g.gain.setValueAtTime(v * 0.9, when + dur * 0.72);
        g.gain.exponentialRampToValueAtTime(0.0006, when + dur);
        o.connect(f); oSub.connect(f); f.connect(g); g.connect(this.bgmGain);
        o.start(when); oSub.start(when); o.stop(when + dur + 0.1); oSub.stop(when + dur + 0.1);
      });
    }

    playPizzicato(freq, when, vol = 0.14) {
      const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(freq, when);
      f.type = 'lowpass'; f.frequency.setValueAtTime(900, when); f.frequency.exponentialRampToValueAtTime(180, when + 0.22);
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0006, when + 0.26);
      o.connect(f); f.connect(g); g.connect(this.bgmGain);
      o.start(when); o.stop(when + 0.3);
    }

    playMusicBox(freq, when, dur = 1.45, vol = 0.095) {
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), g = this.ctx.createGain();
      o1.type = 'sine'; o1.frequency.setValueAtTime(freq, when);
      o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 3, when);
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0004, when + dur);
      o1.connect(g); o2.connect(g); g.connect(this.bgmGain);
      o1.start(when); o2.start(when); o1.stop(when + dur + 0.05); o2.stop(when + dur + 0.05);
    }

    playAccordionLead(freq, when, dur = 0.72, vol = 0.075) {
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o1.type = 'sawtooth'; o1.frequency.setValueAtTime(freq, when);
      o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 1.004, when);
      f.type = 'lowpass'; f.frequency.setValueAtTime(1450, when);
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0008, when + dur);
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.bgmGain);
      o1.start(when); o2.start(when); o1.stop(when + dur + 0.05); o2.stop(when + dur + 0.05);
    }

    playClockTick(when, accent = false) {
      const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(accent ? 1760 : 1280, when);
      f.type = 'bandpass'; f.frequency.value = accent ? 2400 : 1550; f.Q.value = 7;
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(accent ? 0.045 : 0.024, when + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.04);
      o.connect(f); f.connect(g); g.connect(this.bgmGain);
      o.start(when); o.stop(when + 0.05);
    }

    playHeartbeatKick(when, vol = 0.22) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(98, when); o.frequency.exponentialRampToValueAtTime(36, when + 0.18);
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, when + 0.26);
      o.connect(g); g.connect(this.bgmGain);
      o.start(when); o.stop(when + 0.28);
    }

    playBronzeBell(freq, when, dur = 3.0, vol = 0.09) {
      [1, 1.5, 2.02, 2.71].forEach((ratio, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(freq * ratio, when);
        g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol / (i + 1), when + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0004, when + dur / (i * 0.4 + 1));
        o.connect(g); g.connect(this.bgmGain);
        o.start(when); o.stop(when + dur + 0.1);
      });
    }

    getNoiseBuf() {
      if (!this.noiseBuf) {
        const len = Math.floor(this.ctx.sampleRate * 0.25);
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
      return this.noiseBuf;
    }

    playSnare(when, vol = 0.15) {
      const n = this.ctx.createBufferSource(); n.buffer = this.getNoiseBuf();
      const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1850; f.Q.value = 1.2;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.004); g.gain.exponentialRampToValueAtTime(0.0006, when + 0.14);
      n.connect(f); f.connect(g); g.connect(this.bgmGain);
      n.start(when); n.stop(when + 0.16);
      const body = this.ctx.createOscillator(), bg = this.ctx.createGain();
      body.type = 'triangle'; body.frequency.setValueAtTime(195, when); body.frequency.exponentialRampToValueAtTime(98, when + 0.07);
      bg.gain.setValueAtTime(vol * 0.65, when); bg.gain.exponentialRampToValueAtTime(0.0006, when + 0.09);
      body.connect(bg); bg.connect(this.bgmGain);
      body.start(when); body.stop(when + 0.1);
    }

    playHiHat(when, open = false, vol = 0.04) {
      const n = this.ctx.createBufferSource(); n.buffer = this.getNoiseBuf();
      const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6800;
      const g = this.ctx.createGain(), dur = open ? 0.15 : 0.04;
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0005, when + dur);
      n.connect(f); f.connect(g); g.connect(this.bgmGain);
      n.start(when); n.stop(when + dur + 0.02);
    }

    playTypewriter(when, bell = false) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      if (bell) {
        o.type = 'sine'; o.frequency.setValueAtTime(2480, when);
        g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(0.055, when + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0004, when + 0.55);
        o.connect(g); g.connect(this.bgmGain); o.start(when); o.stop(when + 0.6); return;
      }
      const f = this.ctx.createBiquadFilter();
      o.type = 'square'; o.frequency.setValueAtTime(920 + Math.random() * 480, when);
      f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = 3;
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(0.048, when + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0005, when + 0.028);
      o.connect(f); f.connect(g); g.connect(this.bgmGain); o.start(when); o.stop(when + 0.036);
    }

    playOperaticPad(notes, when, dur = 2.6, vol = 0.048) {
      notes.forEach((m, idx) => {
        const freq = mtof(m + 12);
        const o = this.ctx.createOscillator(), lfo = this.ctx.createOscillator(), lfoG = this.ctx.createGain();
        const f1 = this.ctx.createBiquadFilter(), f2 = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, when);
        lfo.type = 'sine'; lfo.frequency.value = 5.4; lfoG.gain.value = freq * 0.008;
        lfo.connect(lfoG); lfoG.connect(o.frequency);
        f1.type = 'bandpass'; f1.frequency.value = 720; f1.Q.value = 3.2;
        f2.type = 'bandpass'; f2.frequency.value = 1180; f2.Q.value = 3.6;
        const v = vol * (idx === 0 ? 1 : 0.78);
        g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(v, when + 0.36);
        g.gain.setValueAtTime(v * 0.85, when + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0006, when + dur);
        o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g); g.connect(this.bgmGain);
        o.start(when); lfo.start(when); o.stop(when + dur + 0.1); lfo.stop(when + dur + 0.1);
      });
    }

    tick() {
      if (!this.enabled || !this.ctx) return;
      const track = this.tracks[this.currentTrackIdx];
      const sc = track && this.scores[track.id];
      if (!track || !sc) return;
      const now = this.ctx.currentTime + 0.025;
      const totalSteps = track.bars * track.stepsPerBar;
      const s = this.step % totalSteps;
      const rawBar = Math.floor(s / track.stepsPerBar);
      const bar = rawBar % sc.chords.length;
      const melStep = sc.melody ? (s % sc.melody.length) : 0;
      const isSecondHalf = rawBar >= Math.floor(track.bars / 2);
      const beat = s % track.stepsPerBar;
      const subdiv = track.stepsPerBar === 16 ? 4 : 2;
      const stepSec = (60 / track.bpm) / subdiv;
      const chord = sc.chords[bar];

      if (track.mood === 'detective') {
        const isIntro = rawBar < 2, isChorus = rawBar >= 8 && rawBar < 14, isOutro = rawBar >= 14;
        if ((isIntro || isOutro) && [0,2,3,5,7,9,11,13].includes(beat)) this.playTypewriter(now, false);
        if ((isIntro || isOutro) && beat === 15) this.playTypewriter(now, true);
        if (isIntro && beat === 0) this.playHeartbeatKick(now, 0.14);
        const riffIdx = sc.riff ? sc.riff[beat] : (beat % chord.length);
        const chordTone = chord[riffIdx % chord.length] + (riffIdx === 3 ? 12 : 0);
        if (!isIntro || beat % 4 === 0) this.playHarpsichord(mtof(chordTone), now, stepSec * (isIntro ? 2.8 : 1.55), isChorus ? 0.1 : (isIntro ? 0.095 : (isOutro ? 0.065 : 0.085)));
        if (!isIntro && !isOutro) {
          if (beat === 0 || beat === 6 || beat === 10 || (isChorus && beat === 14)) this.playHeartbeatKick(now, isChorus ? 0.24 : 0.19);
          if (beat === 4 || beat === 12) this.playSnare(now, isChorus ? 0.16 : 0.13);
          if (beat % 2 === 0 || (isChorus && beat === 11)) this.playHiHat(now, beat === 14, beat % 4 === 2 ? 0.046 : 0.028);
          if (beat === 0 || beat === 6 || beat === 8 || beat === 12) this.playPizzicato(mtof(sc.bass[bar] + (beat === 6 ? 7 : (beat === 12 ? 12 : 0))), now, isChorus ? 0.21 : 0.17);
        }
        if (isChorus && beat === 0) this.playOperaticPad(chord, now, stepSec * 15.8, 0.052);
        if (isOutro && beat === 0) this.playBronzeBell(mtof(sc.bass[bar] + 24), now, 4.0, 0.075);
        const mNote = sc.barMelodies && sc.barMelodies[rawBar] && sc.barMelodies[rawBar][beat];
        if (mNote != null) {
          if (isChorus) { this.playPiano(mtof(mNote), now, stepSec * 5.2, 0.165, 2900); this.playPiano(mtof(mNote - 12), now, stepSec * 4.8, 0.088, 1750); }
          else this.playPiano(mtof(mNote), now, stepSec * 4.8, 0.135, 2250);
        }
      } else if (track.mood === 'waltz') {
        if (beat === 0) {
          this.playPizzicato(mtof(sc.bass[bar]), now, isSecondHalf ? 0.2 : 0.16);
          this.playHeartbeatKick(now, isSecondHalf ? 0.12 : 0.08);
          if (isSecondHalf) this.playOrganChord(chord, now, stepSec * 5.8, 0.028);
        } else if (beat === 2 || beat === 4) chord.forEach(n => this.playPiano(mtof(n), now, 0.24, isSecondHalf ? 0.07 : 0.05, 1750));
        const mNote = sc.melody[melStep];
        if (mNote != null) {
          this.playAccordionLead(mtof(mNote), now, stepSec * 2.2, 0.082);
          if (isSecondHalf) this.playMusicBox(mtof(mNote + 12), now, stepSec * 1.8, 0.048);
          else this.playPiano(mtof(mNote), now, stepSec * 2.0, 0.05, 1800);
        }
        if (beat === 0 && bar % 2 === 0) this.playClockTick(now, true);
      } else if (track.mood === 'organ') {
        if (beat === 0) {
          this.playOrganChord(chord, now, stepSec * 8.2, isSecondHalf ? 0.052 : 0.038);
          if (bar % 2 === 0 || isSecondHalf) this.playBronzeBell(mtof(sc.bass[bar] + 24), now, 4.2, 0.068);
        }
        this.playMusicBox(mtof(chord[beat % chord.length] + (isSecondHalf ? 24 : 12)), now, stepSec * 3.0, 0.055);
        const mNote = sc.melody[melStep];
        if (mNote != null) this.playPiano(mtof(mNote), now, stepSec * 3.8, isSecondHalf ? 0.14 : 0.1, 1600);
      } else if (track.mood === 'musicbox') {
        if (beat === 0) this.playOrganChord([sc.bass[bar], sc.bass[bar] + 7], now, stepSec * 8.0, isSecondHalf ? 0.046 : 0.032);
        this.playPiano(mtof(chord[beat % chord.length] + (isSecondHalf ? 12 : 0)), now, stepSec * 2.2, 0.065, 1300);
        const mNote = sc.melody[melStep];
        if (mNote != null) { this.playMusicBox(mtof(mNote), now, 1.65, 0.105); if (isSecondHalf) this.playPiano(mtof(mNote - 12), now, stepSec * 2.4, 0.06, 1500); }
      } else if (track.mood === 'cosmic') {
        if (beat === 0) {
          this.playOrganChord(chord, now, stepSec * 8.5, isSecondHalf ? 0.06 : 0.044);
          this.playHeartbeatKick(now, isSecondHalf ? 0.28 : 0.22);
          this.playHeartbeatKick(now + 0.24, isSecondHalf ? 0.18 : 0.13);
        }
        if (beat === 4) this.playBronzeBell(mtof(sc.melody[melStep] || 64), now, 3.8, isSecondHalf ? 0.095 : 0.07);
        if (beat % 2 === 1) this.playHarpsichord(mtof(chord[beat % chord.length] + (isSecondHalf ? 24 : 12)), now, 0.5, 0.04);
      } else if (track.mood === 'anthem') {
        if (beat === 0) {
          this.playOrganChord(chord, now, stepSec * 7.8, isSecondHalf ? 0.056 : 0.042);
          this.playHeartbeatKick(now, 0.19);
          if (bar % 2 === 0 || isSecondHalf) this.playBronzeBell(mtof(sc.bass[bar] + 24), now, 3.2, 0.065);
        }
        if (beat === 4) this.playHeartbeatKick(now, 0.13);
        if (beat % 2 === 1) this.playClockTick(now, beat === 3 || beat === 7);
        const mNote = sc.melody[melStep];
        if (mNote != null) { this.playPiano(mtof(mNote), now, stepSec * 2.6, isSecondHalf ? 0.16 : 0.12, 2600); this.playMusicBox(mtof(mNote + 12), now, stepSec * 2.0, isSecondHalf ? 0.075 : 0.05); }
      } else if (track.mood === 'pirate') {
        if (beat === 0 || beat === 3) {
          this.playPizzicato(mtof(sc.bass[bar] + (beat === 3 ? 7 : 0)), now, isSecondHalf ? 0.2 : 0.16);
          this.playHeartbeatKick(now, beat === 0 ? 0.15 : 0.09);
        } else this.playHarpsichord(mtof(chord[beat % chord.length] + (isSecondHalf ? 12 : 0)), now, 0.25, 0.048);
        if (beat === 0 && (bar % 4 === 0 || isSecondHalf)) this.playBronzeBell(mtof(64), now, 3.0, 0.065);
        const mNote = sc.melody[melStep];
        if (mNote != null) this.playAccordionLead(mtof(mNote), now, stepSec * 1.9, isSecondHalf ? 0.098 : 0.08);
      } else if (track.mood === 'jazz') {
        if (beat % 2 === 0) this.playPizzicato(mtof(sc.bass[bar] + [0,3,5,7][beat / 2]), now, 0.15);
        if (beat === 0 || beat === 3 || beat === 6) chord.forEach(n => this.playPiano(mtof(n), now, stepSec * 1.8, isSecondHalf ? 0.06 : 0.045, 1350));
        if (beat % 2 === 1) this.playClockTick(now, beat === 3 || beat === 7);
        const mNote = sc.melody[melStep];
        if (mNote != null) this.playPiano(mtof(mNote + (isSecondHalf ? 12 : 0)), now, stepSec * 2.5, 0.135, 2000);
      } else if (track.mood === 'lullaby') {
        if (beat === 0) {
          this.playOperaticPad(chord, now, stepSec * 8.4, isSecondHalf ? 0.048 : 0.036);
          if (bar % 4 === 0) this.playBronzeBell(mtof(sc.bass[bar] + 24), now, 4.5, 0.06);
        }
        this.playMusicBox(mtof(chord[beat % chord.length] + 12), now, 1.8, 0.048);
        const mNote = sc.melody[melStep];
        if (mNote != null) this.playPiano(mtof(mNote), now, stepSec * 3.8, isSecondHalf ? 0.13 : 0.1, 1450);
      } else if (track.mood === 'trickster') {
        if (beat === 0 || beat === 3 || beat === 6) this.playClockTick(now, beat === 0);
        if (beat === 1 || beat === 5) this.playClockTick(now, false);
        if (beat === 0 || beat === 4) this.playPizzicato(mtof(sc.bass[bar] + (beat === 4 ? 7 : 0)), now, 0.18);
        this.playHarpsichord(mtof(chord[(beat * 2) % chord.length] + (isSecondHalf ? 12 : 0)), now, stepSec * 1.15, 0.06);
        const mNote = sc.melody[melStep];
        if (mNote != null) this.playPiano(mtof(mNote), now, stepSec * 1.6, isSecondHalf ? 0.145 : 0.12, 2700);
      } else if (track.mood === 'pastoral') {
        if (beat === 0) {
          this.playPizzicato(mtof(sc.bass[bar]), now, isSecondHalf ? 0.2 : 0.14);
          if (isSecondHalf) { this.playOrganChord(chord, now, stepSec * 6.0, 0.042); this.playHeartbeatKick(now, 0.16); }
        } else if (beat === 2 || beat === 4) this.playPiano(mtof(chord[(beat / 2) % chord.length] + 12), now, 0.45, 0.052, 1450);
        const mNote = sc.melody[melStep];
        if (mNote != null) { if (isSecondHalf) this.playAccordionLead(mtof(mNote), now, stepSec * 2.4, 0.088); else this.playMusicBox(mtof(mNote), now, 1.7, 0.095); }
      } else if (track.mood === 'apotheosis') {
        if (beat === 0) {
          this.playOrganChord(chord, now, stepSec * 8.2, isSecondHalf ? 0.058 : 0.046);
          this.playOperaticPad(chord, now, stepSec * 8.0, isSecondHalf ? 0.05 : 0.036);
          this.playHeartbeatKick(now, isSecondHalf ? 0.26 : 0.2);
          if (bar % 2 === 0 || isSecondHalf) this.playBronzeBell(mtof(sc.bass[bar] + 24), now, 3.8, 0.075);
        }
        if (beat === 4) { this.playSnare(now, isSecondHalf ? 0.15 : 0.1); this.playHeartbeatKick(now, 0.14); }
        if (beat % 2 === 0) this.playHarpsichord(mtof(chord[beat % chord.length] + 12), now, stepSec * 1.4, 0.055);
        const mNote = sc.melody[melStep];
        if (mNote != null) { this.playPiano(mtof(mNote), now, stepSec * 2.8, isSecondHalf ? 0.175 : 0.145, 2900); this.playPiano(mtof(mNote - 12), now, stepSec * 2.6, isSecondHalf ? 0.095 : 0.07, 1800); }
      }

      this.step++;
      this.emitProgress();
      if (this.step >= totalSteps) {
        this.step = 0;
        this.handleTrackEnded();
      }
    }

    restartLoop() {
      clearInterval(this.loopTimer);
      if (!this.enabled || this.isLocalMode) return;
      const track = this.tracks[this.currentTrackIdx];
      const subdiv = track.stepsPerBar === 16 ? 4 : 2;
      const stepMs = Math.round(((60 / track.bpm) / subdiv) * 1000);
      this.step = 0;
      const ambMap = {
        detective: [380, 0.09], waltz: [480, 0.06], organ: [260, 0.12], musicbox: [300, 0.055],
        cosmic: [210, 0.15], anthem: [320, 0.05], pirate: [420, 0.11], jazz: [520, 0.045],
        lullaby: [240, 0.08], trickster: [460, 0.055], pastoral: [360, 0.075], apotheosis: [300, 0.09]
      };
      const [af, al] = ambMap[track.mood] || [340, 0.09];
      this.startAmbience(af, al);
      this.tick();
      this.loopTimer = setInterval(() => this.tick(), stepMs);
    }

    start() {
      if (this.isLocalMode && this.localTrackUrl) {
        this.enabled = true; this.localAudio.volume = this.volume;
        this.localAudio.play().catch(() => {}); this.emit(); return true;
      }
      if (!this.ensureContext()) return false;
      this.enabled = true;
      const rampBgm = () => {
        if (!this.enabled || !this.ctx || !this.bgmGain) return;
        const now = this.ctx.currentTime;
        this.bgmGain.gain.cancelScheduledValues(now);
        this.bgmGain.gain.setValueAtTime(Math.max(0.6, this.bgmGain.gain.value), now);
        this.bgmGain.gain.linearRampToValueAtTime(1.15, now + 0.12);
      };
      if (this.ctx.state !== 'running') {
        this._playSilentUnlock();
        rampBgm();
        this.ctx.resume().then(() => {
          rampBgm();
          if (this.enabled && this.step === 0) this.restartLoop();
          this.emit();
        }).catch(() => {});
      } else {
        rampBgm();
      }
      this.restartLoop(); this.emit(); return true;
    }

    stop() {
      this.enabled = false;
      clearInterval(this.loopTimer);
      this.localAudio.pause();
      if (this.ctx && this.bgmGain) {
        const now = this.ctx.currentTime;
        this.bgmGain.gain.cancelScheduledValues(now);
        this.bgmGain.gain.setTargetAtTime(0.0, now, 0.25);
      }
      setTimeout(() => { if (!this.enabled) this.stopAmbience(); }, 450);
      this.emit();
    }

    toggle() { return this.enabled ? (this.stop(), false) : this.start(); }

    loadLocalFile(file) {
      if (!file) return;
      if (this.localTrackUrl) URL.revokeObjectURL(this.localTrackUrl);
      this.localTrackUrl = URL.createObjectURL(file);
      const localId = 'local-user-track';
      const vol1 = this.getAlbum('vol1');
      if (!vol1) return;
      const existing = vol1.tracks.findIndex(t => t.id === localId);
      const entry = {
        id: localId, title: file.name.replace(/\.[^.]+$/, ''),
        subtitle: '本地导入音频 · 支持循环播放与音量调节', tag: '本地音频',
        bpm: 0, stepsPerBar: 8, bars: 1, mood: 'local'
      };
      if (existing >= 0) vol1.tracks[existing] = entry;
      else vol1.tracks.unshift(entry);
      this.activeAlbumId = 'vol1';
      this.viewAlbumId = 'vol1';
      this.tracks = vol1.tracks;
      this.currentTrackIdx = this.tracks.findIndex(t => t.id === localId);
      this.isLocalMode = true;
      clearInterval(this.loopTimer); this.stopAmbience();
      this.localAudio.src = this.localTrackUrl;
      this.localAudio.loop = (this.playMode === 'one');
      this.localAudio.volume = this.volume;
      this.enabled = true; this.localAudio.play().catch(() => {}); this.emit();
    }

    selectTrackInAlbum(albumId, idx, autoPlay = true) {
      const al = this.getAlbum(albumId);
      if (!al) return;
      this.activeAlbumId = al.id;
      this.viewAlbumId = al.id;
      this.tracks = al.tracks;
      this.selectTrack(idx, autoPlay);
    }

    selectTrack(idx, autoPlay = true) {
      if (!this.tracks.length) return;
      this.currentTrackIdx = (idx + this.tracks.length) % this.tracks.length;
      const chosen = this.tracks[this.currentTrackIdx];
      this.isLocalMode = chosen.mood === 'local';
      if (this.isLocalMode) {
        clearInterval(this.loopTimer); this.stopAmbience();
        if (autoPlay && this.localTrackUrl) {
          this.enabled = true; this.localAudio.volume = this.volume; this.localAudio.play().catch(() => {});
        }
        this.emit(); return;
      }
      this.localAudio.pause();
      if (autoPlay) {
        if (!this.enabled) {
          this.start();
        } else if (this.ctx && this.bgmGain) {
          const token = ++this._fadeToken;
          const now = this.ctx.currentTime;
          this.bgmGain.gain.cancelScheduledValues(now);
          this.bgmGain.gain.setTargetAtTime(0.04, now, 0.06);
          setTimeout(() => {
            if (this._fadeToken !== token || !this.enabled || this.isLocalMode) return;
            this.restartLoop();
            const t2 = this.ctx.currentTime;
            this.bgmGain.gain.cancelScheduledValues(t2);
            this.bgmGain.gain.setTargetAtTime(0.88, t2, 0.28);
            this.emit();
          }, 140);
          this.emit();
        } else {
          this.restartLoop();
          this.emit();
        }
      } else this.emit();
    }

    // 场景自动配乐联动：仅在播放器已开启且开启 autoScene 时平滑切曲
    playTrackById(trackId, force = false) {
      if (!force && (!this.enabled || !this.autoScene || this.isLocalMode)) return false;
      for (const al of this.albums) {
        const idx = al.tracks.findIndex(t => t.id === trackId);
        if (idx >= 0) {
          if (this.activeAlbumId === al.id && this.currentTrackIdx === idx && this.enabled) return true;
          this.selectTrackInAlbum(al.id, idx, true);
          return true;
        }
      }
      return false;
    }

    next() { this.selectTrack(this.currentTrackIdx + 1, true); }
    prev() { this.selectTrack(this.currentTrackIdx - 1, true); }

    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, Number(v)));
      localStorage.setItem('lotm_volume', String(this.volume));
      const target = this.volume * (this._ducked ? 0.24 : 1);
      this.localAudio.volume = target;
      if (this.ctx && this.masterGain) this.masterGain.gain.setTargetAtTime(target * 1.45, this.ctx.currentTime, 0.08);
      this.emit();
    }

    onSfxChange(fn) {
      if (typeof fn === 'function') this.sfxListeners.add(fn);
    }

    _emitSfx() {
      const payload = { enabled: this.sfxEnabled, volume: this.sfxVolume };
      this.sfxListeners.forEach(fn => { try { fn(payload); } catch (_) {} });
    }

    setSfxEnabled(on) {
      this.sfxEnabled = Boolean(on);
      localStorage.setItem('lotm_sfx', this.sfxEnabled ? '1' : '0');
      this._emitSfx();
    }

    toggleSfx() {
      this.setSfxEnabled(!this.sfxEnabled);
      if (this.sfxEnabled) this.playUiClick();
      return this.sfxEnabled;
    }

    setSfxVolume(v) {
      this.sfxVolume = Math.max(0, Math.min(1, Number(v)));
      localStorage.setItem('lotm_sfx_volume', String(this.sfxVolume));
      if (this.ctx && this.sfxGain) {
        this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 1.45, this.ctx.currentTime, 0.05);
      }
      this._emitSfx();
    }

    getAudioDiag() {
      return {
        ctxState: this.ctx ? this.ctx.state : 'uninitialized',
        enabled: this.enabled,
        volume: this.volume,
        sfxEnabled: this.sfxEnabled,
        sfxVolume: this.sfxVolume
      };
    }

    playTestChime() {
      if (!this.ensureContext()) return Promise.resolve(this.getAudioDiag());
      this._playSilentUnlock();
      const playNotesAndCheck = () => {
        if (!this.ctx) return Promise.resolve(this.getAudioDiag());
        const t0 = this.ctx.currentTime;
        const now = t0 + 0.02;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const t = now + i * 0.095;
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.26, t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0005, t + 0.68);
          // 试音直达硬件 destination，跳过压缩/混响/分析仪用于纯净排查
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(t);
          o.stop(t + 0.72);
        });
        return new Promise(resolve => {
          setTimeout(() => {
            resolve({
              ...this.getAudioDiag(),
              clockAdvancing: Boolean(this.ctx && this.ctx.currentTime > t0 + 0.05),
              sampleRate: this.ctx ? this.ctx.sampleRate : 0
            });
          }, 220);
        });
      };
      if (this.ctx.state === 'running') return playNotesAndCheck();
      return this.ctx.resume()
        .then(() => playNotesAndCheck())
        .catch(() => this.getAudioDiag());
    }

    _readySfx() {
      if (!this.sfxEnabled) return false;
      if (!this.ensureContext()) return false;
      return Boolean(this.ctx && this.sfxGain);
    }

    _withRunningCtx(fn) {
      if (!this._readySfx()) return;
      if (this.ctx.state === 'running') {
        fn(this.ctx.currentTime);
        return;
      }
      this.ctx.resume().then(() => {
        if (this.ctx && this.sfxEnabled) fn(this.ctx.currentTime);
      }).catch(() => {});
    }

    // 1. 真实纸牌清脆翻面声（硬卡纸瞬态摩擦 + 轻弹共鸣）
    playCardFlip() {
      this._withRunningCtx(now => {
      const src = this.ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(0.08, false);
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2200, now);
      hp.frequency.exponentialRampToValueAtTime(4200, now + 0.055);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.24, now + 0.008);
      ng.gain.exponentialRampToValueAtTime(0.0005, now + 0.072);
      src.connect(hp); hp.connect(ng); ng.connect(this.sfxGain);
      src.start(now); src.stop(now + 0.08);

      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(420, now + 0.005);
      o.frequency.exponentialRampToValueAtTime(175, now + 0.065);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.15, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.085);
      o.connect(g); g.connect(this.sfxGain);
      o.start(now); o.stop(now + 0.095);

      const ping = this.ctx.createOscillator(), pg = this.ctx.createGain();
      ping.type = 'sine';
      ping.frequency.setValueAtTime(1318, now + 0.025);
      pg.gain.setValueAtTime(0.0001, now + 0.025);
      pg.gain.linearRampToValueAtTime(0.045, now + 0.032);
      pg.gain.exponentialRampToValueAtTime(0.0004, now + 0.14);
      ping.connect(pg); pg.connect(this.sfxGain);
      ping.start(now + 0.025); ping.stop(now + 0.15);
      });
    }

    // 2. 沉重青铜巨门洞开声（石材摩擦 + 青铜门轴轰鸣 + 灰雾涌入）
    playDoorOpen() {
      this._withRunningCtx(now => {
      // 石材低频摩擦
      const stone = this.ctx.createBufferSource();
      stone.buffer = this._createNoiseBuffer(1.25, true);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(95, now);
      lp.frequency.exponentialRampToValueAtTime(290, now + 0.55);
      lp.frequency.exponentialRampToValueAtTime(70, now + 1.2);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.0001, now);
      sg.gain.linearRampToValueAtTime(0.38, now + 0.14);
      sg.gain.exponentialRampToValueAtTime(0.0008, now + 1.22);
      stone.connect(lp); lp.connect(sg); sg.connect(this.sfxGain);
      stone.start(now); stone.stop(now + 1.25);

      // 金属门轴低吟
      const hinge = this.ctx.createOscillator();
      const hbp = this.ctx.createBiquadFilter();
      const hg = this.ctx.createGain();
      hinge.type = 'sawtooth';
      hinge.frequency.setValueAtTime(165, now + 0.08);
      hinge.frequency.linearRampToValueAtTime(238, now + 0.65);
      hinge.frequency.exponentialRampToValueAtTime(132, now + 1.05);
      hbp.type = 'bandpass'; hbp.frequency.value = 460; hbp.Q.value = 4.5;
      hg.gain.setValueAtTime(0.0001, now + 0.08);
      hg.gain.linearRampToValueAtTime(0.11, now + 0.25);
      hg.gain.exponentialRampToValueAtTime(0.0005, now + 1.08);
      hinge.connect(hbp); hbp.connect(hg); hg.connect(this.sfxGain);
      hinge.start(now + 0.08); hinge.stop(now + 1.12);

      // 巨门震颤次低音
      const boom = this.ctx.createOscillator(), bg = this.ctx.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(64, now);
      boom.frequency.exponentialRampToValueAtTime(28, now + 0.72);
      bg.gain.setValueAtTime(0.0001, now);
      bg.gain.linearRampToValueAtTime(0.36, now + 0.03);
      bg.gain.exponentialRampToValueAtTime(0.0006, now + 0.85);
      boom.connect(bg); bg.connect(this.sfxGain);
      boom.start(now); boom.stop(now + 0.88);

      // 门后灰雾气息
      const air = this.ctx.createBufferSource();
      air.buffer = this._createNoiseBuffer(1.0, false);
      const abp = this.ctx.createBiquadFilter();
      abp.type = 'bandpass';
      abp.frequency.setValueAtTime(520, now + 0.2);
      abp.frequency.exponentialRampToValueAtTime(1280, now + 0.9);
      abp.Q.value = 0.8;
      const ag = this.ctx.createGain();
      ag.gain.setValueAtTime(0.0001, now + 0.2);
      ag.gain.linearRampToValueAtTime(0.12, now + 0.52);
      ag.gain.exponentialRampToValueAtTime(0.0005, now + 1.12);
      air.connect(abp); abp.connect(ag); ag.connect(this.sfxGain);
      air.start(now + 0.2); air.stop(now + 1.15);
      });
    }

    // 3. 古籍羊皮纸双层翻页沙沙声
    playPageTurn() {
      this._withRunningCtx(now => {
      const stages = [
        { delay: 0.0, freq: 1380, q: 1.5, dur: 0.11, vol: 0.22 },
        { delay: 0.06, freq: 2150, q: 1.9, dur: 0.12, vol: 0.26 }
      ];
      stages.forEach(st => {
        const src = this.ctx.createBufferSource();
        src.buffer = this._createNoiseBuffer(st.dur + 0.02, false);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(st.freq, now + st.delay);
        bp.frequency.exponentialRampToValueAtTime(st.freq * 1.45, now + st.delay + st.dur);
        bp.Q.value = st.q;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now + st.delay);
        g.gain.linearRampToValueAtTime(st.vol, now + st.delay + 0.022);
        g.gain.exponentialRampToValueAtTime(0.0005, now + st.delay + st.dur);
        src.connect(bp); bp.connect(g); g.connect(this.sfxGain);
        src.start(now + st.delay); src.stop(now + st.delay + st.dur + 0.02);
      });
      });
    }

    // 4. 青铜长桌厚重叩击声（指节闷响 + 中空青铜泛音长尾）
    playTableKnock() {
      this._withRunningCtx(now => {
      const thump = this.ctx.createOscillator(), tg = this.ctx.createGain();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(160, now);
      thump.frequency.exponentialRampToValueAtTime(64, now + 0.14);
      tg.gain.setValueAtTime(0.0001, now);
      tg.gain.linearRampToValueAtTime(0.34, now + 0.006);
      tg.gain.exponentialRampToValueAtTime(0.0006, now + 0.24);
      thump.connect(tg); tg.connect(this.sfxGain);
      thump.start(now); thump.stop(now + 0.26);

      [196, 294, 418, 587].forEach((freq, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = i === 0 ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(freq, now);
        const dur = 1.45 / (i * 0.45 + 1);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.18 / (i + 1), now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0004, now + dur);
        o.connect(g); g.connect(this.sfxGain);
        o.start(now); o.stop(now + dur + 0.05);
      });
      });
    }

    // 5. 维多利亚黄铜怀表机括轻响（导航与筛选专用，克制雅致）
    playUiClick() {
      this._withRunningCtx(now => {
      const o = this.ctx.createOscillator(), bp = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'square';
      o.frequency.setValueAtTime(2150, now);
      o.frequency.exponentialRampToValueAtTime(1420, now + 0.022);
      bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 3.6;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.13, now + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.036);
      o.connect(bp); bp.connect(g); g.connect(this.sfxGain);
      o.start(now); o.stop(now + 0.042);
      });
    }

    // 6. 档案抽屉与水晶展柜阻尼滑轨声
    playDrawerSlide(opening = true) {
      this._withRunningCtx(now => {
      const src = this.ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(0.2, false);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(opening ? 320 : 720, now);
      bp.frequency.exponentialRampToValueAtTime(opening ? 760 : 250, now + 0.16);
      bp.Q.value = 1.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.175);
      src.connect(bp); bp.connect(g); g.connect(this.sfxGain);
      src.start(now); src.stop(now + 0.19);

      // 柔和木质限位轻磕
      const stop = this.ctx.createOscillator(), sg = this.ctx.createGain();
      stop.type = 'sine';
      stop.frequency.setValueAtTime(opening ? 135 : 98, now + 0.14);
      stop.frequency.exponentialRampToValueAtTime(58, now + 0.21);
      sg.gain.setValueAtTime(0.0001, now + 0.14);
      sg.gain.linearRampToValueAtTime(0.12, now + 0.148);
      sg.gain.exponentialRampToValueAtTime(0.0005, now + 0.22);
      stop.connect(sg); sg.connect(this.sfxGain);
      stop.start(now + 0.14); stop.stop(now + 0.23);
      });
    }

    // 7. 深红星辰与灵视晶莹共鸣声
    playStarChime() {
      this._withRunningCtx(now => {
      [587.33, 880, 1174.66].forEach((freq, i) => {
        const t = now + i * 0.045;
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.14 / (i * 0.3 + 1), t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0004, t + 0.52);
        o.connect(g); g.connect(this.sfxGain);
        o.start(t); o.stop(t + 0.56);
      });
      });
    }

    // 8. 火漆印章与金印点亮声（沉稳闷响 + 金石清音和弦）
    playWaxSeal() {
      this._withRunningCtx(now => {
      const thud = this.ctx.createOscillator(), tg = this.ctx.createGain();
      thud.type = 'triangle';
      thud.frequency.setValueAtTime(125, now);
      thud.frequency.exponentialRampToValueAtTime(52, now + 0.12);
      tg.gain.setValueAtTime(0.0001, now);
      tg.gain.linearRampToValueAtTime(0.3, now + 0.006);
      tg.gain.exponentialRampToValueAtTime(0.0005, now + 0.16);
      thud.connect(tg); tg.connect(this.sfxGain);
      thud.start(now); thud.stop(now + 0.18);

      [659.25, 987.77, 1318.51].forEach((freq, i) => {
        const t = now + 0.06 + i * 0.035;
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0004, t + 0.58);
        o.connect(g); g.connect(this.sfxGain);
        o.start(t); o.stop(t + 0.62);
      });
      });
    }

    // 9. 维多利亚金镑银币清脆落袋声
    playCoinClink() {
      this._withRunningCtx(now => {
      [2650, 3420, 4180].forEach((freq, i) => {
        const t = now + i * 0.04;
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t);
        o.frequency.exponentialRampToValueAtTime(freq * 1.015, t + 0.14);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11 / (i * 0.25 + 1), t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0004, t + 0.26);
        o.connect(g); g.connect(this.sfxGain);
        o.start(t); o.stop(t + 0.28);
      });
      });
    }

    // 10. 魔药坩埚冒泡与晋升和弦（result: null | true | false）
    playPotionBubble(result = null) {
      this._withRunningCtx(now => {
      [220, 310, 420, 560].forEach((f, i) => {
        const t = now + i * 0.07;
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 1.48, t + 0.075);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.14, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 0.095);
        o.connect(g); g.connect(this.sfxGain);
        o.start(t); o.stop(t + 0.11);
      });

      if (result === true) {
        const t0 = now + 0.3;
        [261.63, 392.0, 523.25, 659.25].forEach((f, i) => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = i < 2 ? 'triangle' : 'sine';
          o.frequency.setValueAtTime(f, t0);
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(0.12 / (i * 0.25 + 1), t0 + 0.08);
          g.gain.exponentialRampToValueAtTime(0.0004, t0 + 1.25);
          o.connect(g); g.connect(this.sfxGain);
          o.start(t0); o.stop(t0 + 1.3);
        });
      } else if (result === false) {
        const t0 = now + 0.24;
        const pop = this.ctx.createBufferSource();
        pop.buffer = this._createNoiseBuffer(0.36, false);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1600, t0);
        lp.frequency.exponentialRampToValueAtTime(220, t0 + 0.32);
        const pg = this.ctx.createGain();
        pg.gain.setValueAtTime(0.3, t0);
        pg.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.34);
        pop.connect(lp); lp.connect(pg); pg.connect(this.sfxGain);
        pop.start(t0); pop.stop(t0 + 0.36);

        const drop = this.ctx.createOscillator(), dg = this.ctx.createGain();
        drop.type = 'sawtooth';
        drop.frequency.setValueAtTime(210, t0);
        drop.frequency.exponentialRampToValueAtTime(55, t0 + 0.28);
        dg.gain.setValueAtTime(0.14, t0);
        dg.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.3);
        drop.connect(dg); dg.connect(this.sfxGain);
        drop.start(t0); drop.stop(t0 + 0.32);
      }
      });
    }

    // 11. 3v3 灰雾牌局战斗音效组
    playBattleSfx(kind = 'atk') {
      this._withRunningCtx(now => {
      if (kind === 'fire') {
        const n = this.ctx.createBufferSource();
        n.buffer = this._createNoiseBuffer(0.34, false);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(420, now);
        bp.frequency.exponentialRampToValueAtTime(1450, now + 0.14);
        bp.frequency.exponentialRampToValueAtTime(260, now + 0.32);
        bp.Q.value = 0.9;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.28, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0006, now + 0.33);
        n.connect(bp); bp.connect(g); g.connect(this.sfxGain);
        n.start(now); n.stop(now + 0.35);
      } else if (kind === 'shield') {
        const n = this.ctx.createBufferSource();
        n.buffer = this._createNoiseBuffer(0.1, false);
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2800;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.2, now);
        ng.gain.exponentialRampToValueAtTime(0.0005, now + 0.09);
        n.connect(hp); hp.connect(ng); ng.connect(this.sfxGain);
        n.start(now); n.stop(now + 0.1);
        [330, 495].forEach(f => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(f, now + 0.02);
          g.gain.setValueAtTime(0.0001, now + 0.02);
          g.gain.linearRampToValueAtTime(0.14, now + 0.05);
          g.gain.exponentialRampToValueAtTime(0.0005, now + 0.42);
          o.connect(g); g.connect(this.sfxGain);
          o.start(now + 0.02); o.stop(now + 0.45);
        });
      } else if (kind === 'heal') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          const t = now + i * 0.055;
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.13, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0004, t + 0.55);
          o.connect(g); g.connect(this.sfxGain);
          o.start(t); o.stop(t + 0.58);
        });
      } else if (kind === 'steal') {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(1180, now);
        o.frequency.exponentialRampToValueAtTime(340, now + 0.22);
        o.frequency.exponentialRampToValueAtTime(920, now + 0.34);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.18, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.36);
        o.connect(g); g.connect(this.sfxGain);
        o.start(now); o.stop(now + 0.38);
      } else if (kind === 'win') {
        [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
          const t = now + i * 0.075;
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.15, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0004, t + 0.9);
          o.connect(g); g.connect(this.sfxGain);
          o.start(t); o.stop(t + 0.95);
        });
      } else if (kind === 'lose') {
        this.playCosmicBell();
      } else if (kind === 'hit') {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(140, now);
        o.frequency.exponentialRampToValueAtTime(48, now + 0.14);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.16);
        o.connect(g); g.connect(this.sfxGain);
        o.start(now); o.stop(now + 0.18);
      } else {
        const crack = this.ctx.createBufferSource();
        crack.buffer = this._createNoiseBuffer(0.14, false);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 1650; bp.Q.value = 0.8;
        const cg = this.ctx.createGain();
        cg.gain.setValueAtTime(0.32, now);
        cg.gain.exponentialRampToValueAtTime(0.0006, now + 0.13);
        crack.connect(bp); bp.connect(cg); cg.connect(this.sfxGain);
        crack.start(now); crack.stop(now + 0.15);

        const punch = this.ctx.createOscillator(), pg = this.ctx.createGain();
        punch.type = 'sine';
        punch.frequency.setValueAtTime(220, now);
        punch.frequency.exponentialRampToValueAtTime(52, now + 0.12);
        pg.gain.setValueAtTime(0.28, now);
        pg.gain.exponentialRampToValueAtTime(0.0005, now + 0.14);
        punch.connect(pg); pg.connect(this.sfxGain);
        punch.start(now); punch.stop(now + 0.15);
      }
      });
    }

    // 12. 3D 源堡神殿石板脚步回响
    playFootstep() {
      this._withRunningCtx(now => {
      const pitchJit = 0.92 + Math.random() * 0.16;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(118 * pitchJit, now);
      o.frequency.exponentialRampToValueAtTime(48 * pitchJit, now + 0.085);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.16, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.13);
      o.connect(g); g.connect(this.sfxGain);
      o.start(now); o.stop(now + 0.15);

      const n = this.ctx.createBufferSource();
      n.buffer = this._createNoiseBuffer(0.07, true);
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 480;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.1, now);
      ng.gain.exponentialRampToValueAtTime(0.0004, now + 0.065);
      n.connect(lp); lp.connect(ng); ng.connect(this.sfxGain);
      n.start(now); n.stop(now + 0.075);
      });
    }

    playMirrorRipple() {
      this._withRunningCtx(now => {
      [659.25, 880, 1174.66, 1318.51].forEach((freq, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = i % 2 === 0 ? 'sine' : 'triangle';
        const t = now + i * 0.055;
        o.frequency.setValueAtTime(freq, t);
        o.frequency.exponentialRampToValueAtTime(freq * 1.03, t + 0.25);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 0.44);
        o.connect(g); g.connect(this.sfxGain); o.start(t); o.stop(t + 0.48);
      });
      });
    }

    playLightningZap() {
      this._withRunningCtx(now => {
      const src = this.ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(0.28, false);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.frequency.exponentialRampToValueAtTime(360, now + 0.24);
      bp.Q.value = 1.6;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.3, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      src.connect(bp); bp.connect(ng); ng.connect(this.sfxGain);
      src.start(now); src.stop(now + 0.28);

      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(980, now);
      o.frequency.exponentialRampToValueAtTime(110, now + 0.2);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      o.connect(g); g.connect(this.sfxGain); o.start(now); o.stop(now + 0.24);
      });
    }

    playQuillScratch() {
      this._withRunningCtx(now => {
      const src = this.ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(0.11, false);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'highpass';
      bp.frequency.value = 2800;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.1);
      src.connect(bp); bp.connect(g); g.connect(this.sfxGain);
      src.start(now); src.stop(now + 0.11);
      });
    }

    playCopperWhistle() {
      this._withRunningCtx(now => {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(1120, now);
      o.frequency.linearRampToValueAtTime(1165, now + 0.18);
      o.frequency.exponentialRampToValueAtTime(980, now + 0.55);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.15, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.62);
      o.connect(g); g.connect(this.sfxGain); o.start(now); o.stop(now + 0.65);
      });
    }

    playCosmicBell() {
      this._withRunningCtx(now => {
      [110, 116.54, 164.81].forEach((freq, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = i === 0 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(i === 0 ? 0.28 : 0.12, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0006, now + 2.4);
        o.connect(g); g.connect(this.sfxGain); o.start(now); o.stop(now + 2.5);
      });
      });
    }
  }

  window.GothicAudio = new GothicPlaylistAudio();
})();
