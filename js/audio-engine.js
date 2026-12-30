/* =========================================================
   مشغّل القرآن الصوتي + مولّد أصوات الطبيعة (بدون موسيقى 100%)
   ========================================================= */

window.MozaAudio = {
  // Verified high-speed CDN streams
  reciters: {
    maher: {
      id: 'maher',
      name: 'الشيخ ماهر المعيقلي',
      desc: 'تلاوة مرتّلة كاملة · جودة عالية (أحدث نسخة)',
      base: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/'
    },
    husary_mojawwad: {
      id: 'husary_mojawwad',
      name: 'الشيخ الحصري (مجود بالتجويد)',
      desc: 'المصحف المجود لإتقان أحكام التجويد ومخارج الحروف',
      base: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r2/'
    },
    husary_murattal: {
      id: 'husary_murattal',
      name: 'الشيخ الحصري (مرتل للحفظ)',
      desc: 'تلاوة تعليمية متأنية مثالية للحفظ والمراجعة اليومية',
      base: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/'
    }
  },

  audio: new Audio(),
  currentSurah: 1,
  currentReciter: 'maher',
  isPlaying: false,
  repeat: false,
  playbackRate: 1,
  sleepTimerId: null,
  sleepEndAt: null,
  onChange: null,

  init() {
    this.audio.preload = 'metadata';
    this.currentReciter = (window.MozaStore && window.MozaStore.state.prefs.reciter) || 'maher';

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.updateMiniPlayer();
      if (this.onChange) this.onChange();
    });
    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.updateMiniPlayer();
      if (this.onChange) this.onChange();
    });
    this.audio.addEventListener('timeupdate', () => {
      const bar = document.getElementById('mp-prog-bar');
      if (bar && this.audio.duration) {
        bar.style.width = ((this.audio.currentTime / this.audio.duration) * 100).toFixed(2) + '%';
      }
      const seek = document.getElementById('qa-seek');
      const cur = document.getElementById('qa-cur');
      const dur = document.getElementById('qa-dur');
      if (seek && this.audio.duration) seek.value = (this.audio.currentTime / this.audio.duration) * 100;
      if (cur) cur.textContent = this.fmtTime(this.audio.currentTime);
      if (dur && this.audio.duration) dur.textContent = this.fmtTime(this.audio.duration);
    });
    this.audio.addEventListener('ended', () => {
      if (this.repeat) {
        this.audio.currentTime = 0;
        this.audio.play().catch(() => {});
      } else {
        this.next();
      }
    });
    this.audio.addEventListener('error', () => {
      this.isPlaying = false;
      if (window.MozaUI) {
        window.MozaUI.toast('تعذّر تشغيل الصوت الآن — تحققي من الاتصال بالإنترنت وحاولي مرة أخرى');
      }
      this.updateMiniPlayer();
    });
  },

  pad3(n) { return String(n).padStart(3, '0'); },

  getUrl(reciterId, surahNum) {
    const r = this.reciters[reciterId] || this.reciters.maher;
    return `${r.base}${this.pad3(surahNum)}.mp3`;
  },

  playSurah(surahNum, reciterId) {
    if (reciterId && this.reciters[reciterId]) {
      this.currentReciter = reciterId;
      window.MozaStore.state.prefs.reciter = reciterId;
      window.MozaStore.save();
    }
    this.currentSurah = Math.max(1, Math.min(114, Number(surahNum) || 1));
    const url = this.getUrl(this.currentReciter, this.currentSurah);
    if (this.audio.src !== url) {
      this.audio.src = url;
    }
    this.audio.playbackRate = this.playbackRate;
    document.body.classList.add('has-player');
    document.getElementById('mini-player').classList.add('show');
    this.audio.play().catch(() => {
      if (window.MozaUI) window.MozaUI.toast('اضغطي زر التشغيل مرة أخرى لبدء التلاوة');
    });
    this.updateMiniPlayer();
    if (this.onChange) this.onChange();
  },

  toggle() {
    if (!this.audio.src) {
      this.playSurah(this.currentSurah, this.currentReciter);
      return;
    }
    if (this.audio.paused) this.audio.play().catch(() => {});
    else this.audio.pause();
  },

  next() {
    const nextNum = this.currentSurah >= 114 ? 1 : this.currentSurah + 1;
    this.playSurah(nextNum, this.currentReciter);
  },

  prev() {
    const prevNum = this.currentSurah <= 1 ? 114 : this.currentSurah - 1;
    this.playSurah(prevNum, this.currentReciter);
  },

  setRate(rate) {
    this.playbackRate = Number(rate) || 1;
    this.audio.playbackRate = this.playbackRate;
  },

  seekPct(pct) {
    if (this.audio.duration) {
      this.audio.currentTime = (Number(pct) / 100) * this.audio.duration;
    }
  },

  closePlayer() {
    this.audio.pause();
    document.getElementById('mini-player').classList.remove('show');
    document.body.classList.remove('has-player');
  },

  setSleepTimer(minutes) {
    clearTimeout(this.sleepTimerId);
    this.sleepTimerId = null;
    this.sleepEndAt = null;
    if (!minutes) {
      if (window.MozaUI) window.MozaUI.toast('تم إلغاء مؤقّت النوم');
      return;
    }
    this.sleepEndAt = Date.now() + minutes * 60 * 1000;
    this.sleepTimerId = setTimeout(() => {
      this.audio.pause();
      window.MozaNature.stopAll();
      this.sleepEndAt = null;
      if (window.MozaUI) window.MozaUI.toast('انتهى مؤقّت النوم — تصبحين على خير وسكينة يا مريم');
    }, minutes * 60 * 1000);
    if (window.MozaUI) window.MozaUI.toast(`سيتم إيقاف الصوت تلقائياً بعد ${minutes} دقيقة`);
  },

  fmtTime(sec) {
    if (!isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  },

  updateMiniPlayer() {
    const meta = (window.SURAH_META || []).find((s) => s.n === this.currentSurah);
    const rec = this.reciters[this.currentReciter] || this.reciters.maher;
    const tEl = document.getElementById('mp-title');
    const sEl = document.getElementById('mp-sub');
    const btn = document.getElementById('mp-toggle');
    if (tEl) tEl.textContent = meta ? meta.name : `سورة ${this.currentSurah}`;
    if (sEl) sEl.textContent = rec.name;
    if (btn && window.MozaIcons) {
      btn.innerHTML = this.isPlaying ? window.MozaIcons.pause : window.MozaIcons.play;
    }
  }
};

/* =========================================================
   مولّد أصوات طبيعية حقيقية (بدون موسيقى تماماً، يعمل أوفلاين!)
   Rain • Ocean Waves • Soft Wind • Flowing Stream • Pink Noise
   ========================================================= */
window.MozaNature = {
  ctx: null,
  active: {}, // { id: { gain, nodes, vol } }
  sounds: [
    { id: 'rain', name: 'مطر هادئ', desc: 'قطرات مطر ناعمة على النافذة للتركيز والنوم', icon: 'cloudRain' },
    { id: 'ocean', name: 'أمواج البحر', desc: 'تلاطم أمواج ساكنة بإيقاع تنفس مريح', icon: 'waves' },
    { id: 'stream', name: 'جدول ماء جاري', desc: 'خرير مياه عذبة يصفي الذهن من الضجيج', icon: 'droplet' },
    { id: 'breeze', name: 'نسيم الليل', desc: 'ريح ليلية خفيفة عبر أوراق الشجر', icon: 'wind' },
    { id: 'pink', name: 'همس سكون وردي', desc: 'صوت طبيعي متوازن يحجب الضوضاء لنوم عميق', icon: 'moon' }
  ],

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  makeNoiseBuffer(ctx, type = 'pink') {
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const out = buf.getChannelData(0);
    if (type === 'white') {
      for (let i = 0; i < len; i++) out[i] = Math.random() * 2 - 1;
    } else if (type === 'pink') {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.045;
        b6 = w * 0.115926;
      }
    } else {
      // brownian noise for waves/wind
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        out[i] = (last + 0.02 * w) / 1.02;
        last = out[i];
        out[i] *= 2.8;
      }
    }
    return buf;
  },

  toggleSound(id, defaultVol = 0.55) {
    if (this.active[id]) {
      this.stopSound(id);
      return false;
    }
    const ctx = this.ensureCtx();
    const gain = ctx.createGain();
    gain.gain.value = defaultVol * 0.65;
    gain.connect(ctx.destination);

    const nodes = [];
    const src = ctx.createBufferSource();
    src.loop = true;

    if (id === 'rain') {
      src.buffer = this.makeNoiseBuffer(ctx, 'white');
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 600;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 2600;
      src.connect(hp); hp.connect(lp); lp.connect(gain);
      nodes.push(hp, lp);
    } else if (id === 'ocean') {
      src.buffer = this.makeNoiseBuffer(ctx, 'brown');
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 420;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine'; lfo.frequency.value = 0.11;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain); lfoGain.connect(lp.frequency);
      const ampLfo = ctx.createOscillator();
      ampLfo.type = 'sine'; ampLfo.frequency.value = 0.11;
      const ampMod = ctx.createGain();
      ampMod.gain.value = 0.25;
      ampLfo.connect(ampMod); ampMod.connect(gain.gain);
      lfo.start(); ampLfo.start();
      src.connect(lp); lp.connect(gain);
      nodes.push(lp, lfo, lfoGain, ampLfo, ampMod);
    } else if (id === 'stream') {
      src.buffer = this.makeNoiseBuffer(ctx, 'pink');
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 0.7;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine'; lfo.frequency.value = 0.35;
      const lfoG = ctx.createGain(); lfoG.gain.value = 320;
      lfo.connect(lfoG); lfoG.connect(bp.frequency); lfo.start();
      src.connect(bp); bp.connect(gain);
      nodes.push(bp, lfo, lfoG);
    } else if (id === 'breeze') {
      src.buffer = this.makeNoiseBuffer(ctx, 'pink');
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 560;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine'; lfo.frequency.value = 0.08;
      const lfoG = ctx.createGain(); lfoG.gain.value = 320;
      lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start();
      src.connect(lp); lp.connect(gain);
      nodes.push(lp, lfo, lfoG);
    } else {
      src.buffer = this.makeNoiseBuffer(ctx, 'pink');
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 900;
      src.connect(lp); lp.connect(gain);
      nodes.push(lp);
    }

    src.start();
    nodes.push(src);
    this.active[id] = { gain, nodes, vol: defaultVol };
    return true;
  },

  setVolume(id, vol) {
    const v = Math.max(0, Math.min(1, Number(vol)));
    if (this.active[id]) {
      this.active[id].vol = v;
      this.active[id].gain.gain.setTargetAtTime(v * 0.65, this.ctx.currentTime, 0.08);
    }
  },

  stopSound(id) {
    const item = this.active[id];
    if (!item) return;
    try {
      item.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      setTimeout(() => {
        item.nodes.forEach((n) => {
          try { if (n.stop) n.stop(); n.disconnect(); } catch (_) {}
        });
        try { item.gain.disconnect(); } catch (_) {}
      }, 150);
    } catch (_) {}
    delete this.active[id];
  },

  stopAll() {
    Object.keys(this.active).forEach((id) => this.stopSound(id));
  },

  isPlaying(id) {
    return !!this.active[id];
  }
};
