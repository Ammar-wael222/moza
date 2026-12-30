/* =========================================================
   صفحة اليقظة الذهنية، محاربة التعفن الدماغي، والأصوات الطبيعية
   (بدون موسيقى نهائياً — يعمل 100% أوفلاين!)
   ========================================================= */

window.MozaPages = window.MozaPages || {};

window.MozaPages.mind = {
  tab: 'sounds', // sounds | breath | clarity
  breathPattern: '4-7-8',
  breathRunning: false,
  breathPhaseText: 'اضغطي للبدء',
  breathTimer: null,
  focusScore: 0,
  focusPrompt: null,
  volumes: { rain: 55, ocean: 50, stream: 45, breeze: 45, pink: 40 },

  newFocusRound() {
    const colors = [
      { name: 'بترولي', hex: '#0E4347' },
      { name: 'بني', hex: '#724326' },
      { name: 'ذهبي', hex: '#B28342' },
      { name: 'وردي', hex: '#9E5661' },
      { name: 'أخضر', hex: '#2C6E58' }
    ];
    const word = colors[Math.floor(Math.random() * colors.length)];
    const ink = colors[Math.floor(Math.random() * colors.length)];
    this.focusPrompt = { word: word.name, inkName: ink.name, inkHex: ink.hex, options: colors };
  },

  render() {
    const ic = window.MozaIcons;
    const tabs = [
      { id: 'sounds', label: 'أصوات طبيعية للنوم' },
      { id: 'breath', label: 'تمارين التنفس' },
      { id: 'clarity', label: 'مكافحة التشتت والقلق' }
    ];
    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>اليقظة الذهنية والسكينة</h1>
            <p>استعيدي صفاء ذهنكِ من التشتت والتفكير الزائد بأصوات طبيعية هادئة بدون أي موسيقى.</p>
          </div>
          <span class="badge badge-petrol">${ic.shield} 100% بدون موسيقى</span>
        </div>
        <div class="tabs">
          ${tabs.map((t) => `<button class="tab-btn ${this.tab===t.id?'active':''}" data-mtab="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${this.tab === 'sounds' ? this.renderSounds() : this.tab === 'breath' ? this.renderBreath() : this.renderClarity()}
      </div>
    `;
  },

  renderSounds() {
    const ic = window.MozaIcons;
    const nat = window.MozaNature;
    const anyOn = nat.sounds.some((s) => nat.isPlaying(s.id));
    return `
      <div class="stack">
        <div class="card-gold row-between" style="flex-wrap:wrap;gap:12px">
          <div>
            <div class="fw-bold text-petrol">مازج أصوات الطبيعة (يعمل بدون إنترنت)</div>
            <div class="text-xs text-muted">امزجي أكثر من صوت طبيعي معاً بالدرجة التي تريحكِ للمذاكرة أو النوم العميق.</div>
          </div>
          <div class="row-wrap">
            <select class="select" id="nat-sleep" style="width:auto;padding:7px 12px;font-size:.84rem">
              <option value="0">مؤقّت النوم: مفتوح</option>
              <option value="15">إيقاف بعد 15 دقيقة</option>
              <option value="30">إيقاف بعد 30 دقيقة</option>
              <option value="45">إيقاف بعد 45 دقيقة</option>
              <option value="60">إيقاف بعد 60 دقيقة</option>
            </select>
            ${anyOn ? `<button class="btn btn-danger btn-sm" id="nat-stop-all">إيقاف الكل</button>` : ''}
          </div>
        </div>

        <div class="grid grid-2">
          ${nat.sounds.map((s) => {
            const playing = nat.isPlaying(s.id);
            const vol = this.volumes[s.id] ?? 50;
            return `
              <div class="sound-card ${playing ? 'playing' : ''}">
                <div class="row-between">
                  <div class="row">
                    <span class="qt-icon ${playing ? 'qt-petrol' : 'qt-gold'}">${ic[s.icon] || ic.wind}</span>
                    <div>
                      <div class="fw-bold">${esc(s.name)}</div>
                      <div class="text-xs text-soft">${esc(s.desc)}</div>
                    </div>
                  </div>
                  <button class="btn ${playing ? 'btn-primary' : 'btn-outline'} btn-sm" data-nat-toggle="${s.id}">
                    ${playing ? `${ic.pause} إيقاف` : `${ic.play} تشغيل`}
                  </button>
                </div>
                <div class="row">
                  <span class="text-xs text-muted" style="min-width:36px">${vol}%</span>
                  <input type="range" class="range" min="5" max="100" value="${vol}" data-nat-vol="${s.id}" />
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  renderBreath() {
    const ic = window.MozaIcons;
    const patterns = {
      '4-7-8': { name: 'تنفس النوم 4-7-8', desc: 'يهدئ الجهاز العصبي سريعاً ويهيئكِ لنوم عميق.' },
      '4-4-4-4': { name: 'التنفس المربعي', desc: 'يخفض القلق والتوتر ويعيد التركيز خلال دقيقة.' },
      '4-2-6': { name: 'تنفس الصباح اللطيف', desc: 'يجدد طاقتكِ وصفاء ذهنكِ قبل المذاكرة.' }
    };
    const cur = patterns[this.breathPattern];
    return `
      <div class="card" style="text-align:center;padding:28px 18px">
        <div class="row-wrap" style="justify-content:center;margin-bottom:14px">
          ${Object.entries(patterns).map(([k, v]) => `<button class="chip ${this.breathPattern===k?'active':''}" data-bpat="${k}">${v.name}</button>`).join('')}
        </div>
        <p class="text-sm text-muted" style="max-width:460px;margin:0 auto 10px">${cur.desc}</p>
        <div class="breath-stage">
          <div class="breath-halo" id="breath-halo"></div>
          <div class="breath-core" id="breath-core">
            <div class="fw-bold" id="breath-label" style="font-size:1.1rem">${esc(this.breathPhaseText)}</div>
          </div>
        </div>
        <div class="row-wrap" style="justify-content:center">
          <button class="btn btn-primary btn-lg" id="btn-breath-toggle">${this.breathRunning ? `${ic.pause} إيقاف التمرين` : `${ic.play} ابدئي التنفس`}</button>
        </div>
      </div>
    `;
  },

  renderClarity() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    if (!this.focusPrompt) this.newFocusRound();
    const fp = this.focusPrompt;
    return `
      <div class="grid grid-2">
        <!-- Quick Mental Clarity Mini-Exercise (Anti Brain-Rot) -->
        <div class="card stack-sm" style="text-align:center">
          <div class="row-between">
            <h3 class="fw-bold text-petrol">${ic.sparkles} تمرين تنشيط التركيز</h3>
            <span class="badge badge-gold">النقاط: ${this.focusScore}</span>
          </div>
          <p class="text-xs text-muted">تخلصي من الضباب الذهني: اختاري <strong>لون الحبر</strong> الذي كُتبت به الكلمة (وليس معنى الكلمة!).</p>
          <div class="card-soft" style="padding:26px">
            <div style="font-size:2.3rem;font-weight:800;color:${fp.inkHex}">${fp.word}</div>
          </div>
          <div class="row-wrap" style="justify-content:center">
            ${fp.options.map((op) => `<button class="btn btn-outline btn-sm" data-stroop="${op.name}">${op.name}</button>`).join('')}
          </div>
        </div>

        <!-- Grounding 5-4-3-2-1 -->
        <div class="card-gold stack-sm">
          <h3 class="fw-bold text-brown">${ic.compass} تثبيت الحاضر (5-4-3-2-1)</h3>
          <p class="text-xs text-muted">عند التفكير الزائد أو التوتر، عودي إلى هذه اللحظة بهدوء:</p>
          ${[
            '5 أشياء ترينها الآن حولكِ بوضوح',
            '4 أشياء تلمسينها بيديكِ',
            '3 أصوات هادئة تسمعينها الآن',
            '2 رائحتان تميزينهما',
            '1 نفس عميق وحمدٌ لله على هذه اللحظة'
          ].map((txt) => `
            <label class="item-row" style="padding:9px 12px;cursor:pointer;align-items:center">
              <input type="checkbox" style="accent-color:var(--petrol-800);width:18px;height:18px" />
              <span class="text-sm">${txt}</span>
            </label>
          `).join('')}
        </div>

        <!-- Brain Dump & Overthinking Reframe -->
        <div class="card stack-sm" style="grid-column:1 / -1">
          <div class="row-between">
            <h3 class="fw-bold text-petrol">${ic.feather} تفريغ الذهن وتفكيك التفكير الزائد</h3>
            <button class="btn btn-sm btn-soft" id="btn-dump-clear">مسح المساحة</button>
          </div>
          <div class="grid grid-2">
            ${window.MOZA_DATA.overthinkingPrompts.map((pr, i) => `
              <div class="card-soft stack-sm" style="padding:12px">
                <div class="fw-bold text-sm text-brown">${i+1}. ${esc(pr.q)}</div>
                <div class="text-xs text-soft">${esc(pr.hint)}</div>
                <textarea class="textarea" style="min-height:64px" placeholder="اكتبي هنا بحرية..."></textarea>
              </div>
            `).join('')}
          </div>
          <div class="row" style="justify-content:flex-end">
            <button class="btn btn-primary btn-sm" id="btn-save-reflection">حفظ كراحة لقلبكِ اليوم</button>
          </div>
          ${st.mind.brainDumps && st.mind.brainDumps.length ? `
            <div class="text-xs text-gold fw-bold">عدد مرات تفريغ الذهن: ${st.mind.brainDumps.length} مرة</div>
          ` : ''}
        </div>
      </div>
    `;
  },

  startBreath() {
    const seqs = {
      '4-7-8': [{ cls: 'inhale', txt: 'شهيق عميق', sec: 4 }, { cls: 'hold', txt: 'احبسي برفق', sec: 7 }, { cls: 'exhale', txt: 'زفير بطيء', sec: 8 }],
      '4-4-4-4': [{ cls: 'inhale', txt: 'شهيق', sec: 4 }, { cls: 'hold', txt: 'ثبات', sec: 4 }, { cls: 'exhale', txt: 'زفير', sec: 4 }, { cls: 'exhale', txt: 'سكون', sec: 4 }],
      '4-2-6': [{ cls: 'inhale', txt: 'شهيق', sec: 4 }, { cls: 'hold', txt: 'وقفة', sec: 2 }, { cls: 'exhale', txt: 'زفير طويل', sec: 6 }]
    };
    const steps = seqs[this.breathPattern];
    let idx = 0;
    const run = () => {
      if (!this.breathRunning) return;
      const s = steps[idx % steps.length];
      const core = document.getElementById('breath-core');
      const halo = document.getElementById('breath-halo');
      const lbl = document.getElementById('breath-label');
      if (core && halo) {
        core.style.transitionDuration = s.sec + 's';
        halo.style.transitionDuration = s.sec + 's';
        core.className = 'breath-core ' + s.cls;
        halo.className = 'breath-halo ' + s.cls;
      }
      if (lbl) lbl.textContent = `${s.txt} (${s.sec} ث)`;
      idx++;
      this.breathTimer = setTimeout(run, s.sec * 1000);
    };
    run();
  },

  stopBreath() {
    this.breathRunning = false;
    clearTimeout(this.breathTimer);
    this.breathPhaseText = 'اضغطي للبدء';
  },

  bind() {
    document.querySelectorAll('[data-mtab]').forEach((b) => b.addEventListener('click', () => {
      this.stopBreath();
      this.tab = b.getAttribute('data-mtab');
      window.MozaApp.rerender();
    }));

    // Sounds
    document.querySelectorAll('[data-nat-toggle]').forEach((b) => b.addEventListener('click', () => {
      const id = b.getAttribute('data-nat-toggle');
      const vol = (this.volumes[id] ?? 50) / 100;
      window.MozaNature.toggleSound(id, vol);
      window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-nat-vol]').forEach((inp) => inp.addEventListener('input', () => {
      const id = inp.getAttribute('data-nat-vol');
      this.volumes[id] = Number(inp.value);
      window.MozaNature.setVolume(id, this.volumes[id] / 100);
      const lbl = inp.parentElement.querySelector('span');
      if (lbl) lbl.textContent = this.volumes[id] + '%';
    }));
    document.getElementById('nat-stop-all')?.addEventListener('click', () => {
      window.MozaNature.stopAll();
      window.MozaApp.rerender();
    });
    document.getElementById('nat-sleep')?.addEventListener('change', (e) => {
      window.MozaAudio.setSleepTimer(Number(e.target.value));
    });

    // Breath
    document.querySelectorAll('[data-bpat]').forEach((b) => b.addEventListener('click', () => {
      this.stopBreath();
      this.breathPattern = b.getAttribute('data-bpat');
      window.MozaApp.rerender();
    }));
    document.getElementById('btn-breath-toggle')?.addEventListener('click', () => {
      if (this.breathRunning) { this.stopBreath(); window.MozaApp.rerender(); }
      else { this.breathRunning = true; window.MozaApp.rerender(); this.startBreath(); }
    });

    // Clarity
    document.querySelectorAll('[data-stroop]').forEach((b) => b.addEventListener('click', () => {
      const picked = b.getAttribute('data-stroop');
      if (picked === this.focusPrompt.inkName) {
        this.focusScore += 1;
        window.MozaUI.toast('إجابة رائعة! ذهنكِ حاضر ومصفي');
      } else {
        window.MozaUI.toast(`اللون الصحيح كان: ${this.focusPrompt.inkName}`);
      }
      this.newFocusRound();
      window.MozaApp.rerender();
    }));
    document.getElementById('btn-dump-clear')?.addEventListener('click', () => {
      document.querySelectorAll('.textarea').forEach((t) => { t.value = ''; });
      window.MozaUI.toast('أفرغتِ مساحتكِ بهدوء.. خذي نفساً عميقاً');
    });
    document.getElementById('btn-save-reflection')?.addEventListener('click', () => {
      window.MozaStore.state.mind.brainDumps.push({ date: window.MozaStore.todayKey() });
      window.MozaStore.save();
      window.MozaUI.toast('رحم الله قلبكِ وخفف عنكِ.. تم تسجيل لحظة الصفاء');
      window.MozaApp.rerender();
    });
  }
};
