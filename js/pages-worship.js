/* =========================================================
   صفحة العبادات الشاملة: الصلاة والسنن، الأذكار، المصحف بالتجويد،
   معاني الكلمات، التفسير المختصر، الأحاديث، القرآن الصوتي، البطاقات
   ========================================================= */

window.MozaPages = window.MozaPages || {};

// Safe parser for alquran.cloud tajweed markup: [code(:id)[text]
function parseTajweed(raw) {
  const rules = window.MOZA_DATA.tajweedRules;
  let out = '';
  let i = 0;
  while (i < raw.length) {
    if (raw[i] === '[') {
      const openInner = raw.indexOf('[', i + 1);
      if (openInner !== -1) {
        const tag = raw.slice(i + 1, openInner);
        const code = tag[0];
        // Find matching closing ]
        const closeIdx = raw.indexOf(']', openInner + 1);
        if (closeIdx !== -1) {
          const inner = raw.slice(openInner + 1, closeIdx);
          const rule = rules[code];
          if (rule) {
            out += `<span class="${rule.cls}" title="${esc(rule.label)}">${esc(inner)}</span>`;
          } else {
            out += esc(inner);
          }
          i = closeIdx + 1;
          continue;
        }
      }
    }
    out += esc(raw[i]);
    i++;
  }
  return out;
}

window.MozaPages.worship = {
  tab: 'prayers',      // prayers | adhkar | mushaf | audio | cards
  adhkarCat: 'morning',
  surahNum: 1,
  surahData: null,
  surahLoading: false,
  showTajweed: true,
  showTafsir: true,
  cardFilter: 'الكل',
  surahSearch: '',
  adhkarCounters: {},

  render() {
    const ic = window.MozaIcons;
    const tabs = [
      { id: 'prayers', label: 'الصلاة والورد', icon: ic.moon },
      { id: 'adhkar', label: 'الأذكار', icon: ic.sparkles },
      { id: 'mushaf', label: 'المصحف بالتجويد', icon: ic.bookOpen },
      { id: 'audio', label: 'القرآن الصوتي', icon: ic.headphones },
      { id: 'cards', label: 'بطاقات إيمانية', icon: ic.star }
    ];

    let body = '';
    if (this.tab === 'prayers') body = this.renderPrayers();
    else if (this.tab === 'adhkar') body = this.renderAdhkar();
    else if (this.tab === 'mushaf') body = this.renderMushaf();
    else if (this.tab === 'audio') body = this.renderAudio();
    else if (this.tab === 'cards') body = this.renderCards();

    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>واحة العبادات والقرآن</h1>
            <p>ألا بذكر الله تطمئن القلوب — كل عباداتكِ ووردكِ وتلاواتكِ في مكان واحد هادئ.</p>
          </div>
        </div>
        <div class="tabs">
          ${tabs.map((t) => `<button class="tab-btn ${this.tab === t.id ? 'active' : ''}" data-wtab="${t.id}">${t.icon}<span>${t.label}</span></button>`).join('')}
        </div>
        ${body}
      </div>
    `;
  },

  renderPrayers() {
    const st = window.MozaStore.state;
    const tk = window.MozaStore.todayKey();
    const ic = window.MozaIcons;
    const pObj = st.worship.prayers[tk] || {};
    const sObj = st.worship.sunnah[tk] || {};

    const fard = [
      { id: 'fajr', name: 'الفجر' },
      { id: 'dhuhr', name: 'الظهر' },
      { id: 'asr', name: 'العصر' },
      { id: 'maghrib', name: 'المغرب' },
      { id: 'isha', name: 'العشاء' }
    ];
    const sunnah = [
      { id: 'duha', name: 'صلاة الضحى' },
      { id: 'rawatib', name: 'السنن الرواتب' },
      { id: 'witr', name: 'الوتر' },
      { id: 'qiyam', name: 'قيام الليل' }
    ];

    const khatmahPct = Math.min(100, Math.round((st.worship.wirdCurrentPage / 604) * 100));
    const wirdDoneToday = !!st.worship.wirdLog[tk];

    return `
      <div class="grid grid-2">
        <div class="card stack-sm">
          <div class="section-title"><h3>${ic.moon} الصلوات المفروضة والسنن</h3></div>
          <div class="stack-sm">
            ${fard.map((p) => `
              <button class="item-row ${pObj[p.id] ? 'done' : ''}" data-pray="${p.id}" style="width:100%;text-align:right;align-items:center">
                <span class="check-btn ${pObj[p.id] ? 'checked' : ''}">${ic.check}</span>
                <span class="fw-bold" style="flex:1">${p.name}</span>
                <span class="badge ${pObj[p.id] ? 'badge-success' : 'badge-gold'}">${pObj[p.id] ? 'أُدّيت' : 'لم تُسجّل'}</span>
              </button>
            `).join('')}
          </div>
          <div class="divider"></div>
          <div class="text-sm fw-bold text-brown">السنن والنوافل</div>
          <div class="row-wrap">
            ${sunnah.map((s) => `<button class="chip ${sObj[s.id] ? 'active' : ''}" data-sunnah="${s.id}">${sObj[s.id] ? ic.check : ''} ${s.name}</button>`).join('')}
          </div>
        </div>

        <div class="stack">
          <!-- Wird Tracker -->
          <div class="card-gold stack-sm">
            <div class="row-between">
              <div class="fw-bold text-petrol">${ic.bookOpen} الورد القرآني اليومي</div>
              <span class="badge badge-petrol">صفحة ${st.worship.wirdCurrentPage} / 604</span>
            </div>
            <div class="progress"><span style="width:${khatmahPct}%"></span></div>
            <div class="text-xs text-muted">تقدّم الختمة: ${khatmahPct}% · وردكِ اليومي: ${st.worship.wirdDailyPages} صفحات</div>
            <div class="row-wrap" style="margin-top:4px">
              <button class="btn btn-primary btn-sm" id="btn-wird-done">${ic.check} ${wirdDoneToday ? 'تم تسجيل ورد اليوم (+)' : 'أتممتُ ورد اليوم'}</button>
              <button class="btn btn-outline btn-sm" id="btn-wird-settings">تعديل الصفحة/الهدف</button>
            </div>
          </div>

          <!-- Digital Tasbih -->
          <div class="card" style="text-align:center">
            <div class="row-between" style="margin-bottom:10px">
              <select class="select" id="tasbih-phrase" style="max-width:210px;padding:7px 10px;font-size:.86rem">
                ${[
                  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
                  'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
                  'الْحَمْدُ لِلَّهِ',
                  'اللَّهُ أَكْبَرُ',
                  'لَا إِلَهَ إِلَّا اللَّهُ',
                  'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'
                ].map((ph) => `<option value="${esc(ph)}" ${st.worship.tasbihPhrase===ph?'selected':''}>${esc(ph)}</option>`).join('')}
              </select>
              <button class="btn btn-sm btn-outline" id="btn-tasbih-reset">تصفير</button>
            </div>
            <button class="tasbih-orb" id="btn-tasbih-tap" aria-label="اضغطي للتسبيح">
              <div class="tasbih-count" id="tasbih-num">${st.worship.tasbihCount}</div>
              <div class="text-xs" style="opacity:.85;margin-top:6px">الهدف: ${st.worship.tasbihTarget}</div>
            </button>
            <div class="row-wrap" style="justify-content:center;margin-top:12px">
              ${[33, 99, 100].map((tg) => `<button class="chip ${st.worship.tasbihTarget===tg?'active':''}" data-ttarget="${tg}">${tg}</button>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderAdhkar() {
    const ic = window.MozaIcons;
    const cats = [
      { id: 'morning', label: 'أذكار الصباح' },
      { id: 'evening', label: 'أذكار المساء' },
      { id: 'afterPrayer', label: 'بعد الصلاة' },
      { id: 'sleep', label: 'أذكار النوم' }
    ];
    const list = window.MOZA_DATA.adhkar[this.adhkarCat] || [];

    return `
      <div class="stack">
        <div class="row-between" style="flex-wrap:wrap;gap:10px">
          <div class="row-wrap">
            ${cats.map((c) => `<button class="chip ${this.adhkarCat===c.id?'active':''}" data-acat="${c.id}">${c.label}</button>`).join('')}
          </div>
          <button class="btn btn-sm btn-outline" id="btn-adhkar-reset">${ic.refresh} إعادة العدادات</button>
        </div>

        <div class="stack-sm">
          ${list.map((a, i) => {
            const key = `${this.adhkarCat}_${i}`;
            const left = this.adhkarCounters[key] != null ? this.adhkarCounters[key] : a.count;
            const done = left <= 0;
            return `
              <div class="card ${done ? 'card-soft' : ''}" style="${done ? 'opacity:.68' : ''}">
                <p style="font-family:var(--font-serif);font-size:1.25rem;line-height:2;color:var(--text)">${esc(a.text)}</p>
                <div class="divider"></div>
                <div class="row-between" style="flex-wrap:wrap;gap:10px">
                  <span class="text-xs text-muted">${esc(a.benefit)}</span>
                  <button class="btn ${done ? 'btn-soft' : 'btn-primary'} btn-sm" data-dhikr-tap="${key}" data-dhikr-init="${a.count}">
                    ${done ? `${ic.check} تم` : `اضغطي (${left} / ${a.count})`}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  renderMushaf() {
    const ic = window.MozaIcons;
    const st = window.MozaStore.state;
    const metaList = window.SURAH_META || [];
    const curMeta = metaList.find((s) => s.n === this.surahNum) || metaList[0];
    const data = this.surahData || window.STARTER_SURAHS[String(this.surahNum)] || null;
    const wm = window.MOZA_DATA.wordMeanings[String(this.surahNum)] || [];
    const hadith = window.MOZA_DATA.relatedHadiths[String(this.surahNum)] || window.MOZA_DATA.relatedHadiths.default;

    return `
      <div class="stack">
        <!-- Mushaf Controls -->
        <div class="card stack-sm">
          <div class="row-between" style="flex-wrap:wrap;gap:10px">
            <div class="row" style="flex:1;min-width:200px">
              <select class="select" id="mushaf-surah-select">
                ${metaList.map((s) => `<option value="${s.n}" ${s.n===this.surahNum?'selected':''}>${s.n}. ${esc(s.name)} (${s.type} · ${s.ayahs} آية)</option>`).join('')}
              </select>
            </div>
            <div class="row-wrap">
              <button class="btn btn-sm ${this.showTajweed ? 'btn-primary' : 'btn-outline'}" id="btn-toggle-tj">أحكام التجويد</button>
              <button class="btn btn-sm ${this.showTafsir ? 'btn-brown' : 'btn-outline'}" id="btn-toggle-tf">التفسير المختصر</button>
              <button class="btn btn-sm btn-gold" id="btn-play-this-surah">${ic.play} استماع</button>
            </div>
          </div>

          <div class="row-between" style="flex-wrap:wrap;gap:10px">
            <div class="row">
              <span class="text-xs text-muted">حجم الخط</span>
              <button class="icon-btn" style="width:30px;height:30px" id="qfont-dec">-</button>
              <span class="text-xs fw-bold">${st.prefs.quranSize}px</span>
              <button class="icon-btn" style="width:30px;height:30px" id="qfont-inc">+</button>
            </div>
            <div class="row-wrap">
              <button class="btn btn-sm btn-outline" id="surah-prev">السابقة</button>
              <button class="btn btn-sm btn-outline" id="surah-next">التالية</button>
              ${st.worship.wirdLastSurah ? `<button class="btn btn-sm btn-soft" id="btn-go-bookmark">${ic.bookmark} آخر علامة (${st.worship.wirdLastSurah}:${st.worship.wirdLastAyah})</button>` : ''}
            </div>
          </div>

          ${this.showTajweed ? `
            <div class="tajweed-legend">
              <span class="tj-key"><i class="tj-swatch" style="background:#168068"></i>غنة / إخفاء</span>
              <span class="tj-key"><i class="tj-swatch" style="background:#0B7285"></i>إدغام</span>
              <span class="tj-key"><i class="tj-swatch" style="background:#B45309"></i>إقلاب</span>
              <span class="tj-key"><i class="tj-swatch" style="background:#1A5FB4"></i>قلقلة</span>
              <span class="tj-key"><i class="tj-swatch" style="background:#9D4E15"></i>مد طبيعي</span>
              <span class="tj-key"><i class="tj-swatch" style="background:#8B1E3F"></i>مد لازم/متصل</span>
              <span class="tj-key"><i class="tj-swatch" style="background:#9C9286"></i>همزة وصل / لام شمسية</span>
            </div>
          ` : ''}
        </div>

        <!-- Surah Paper -->
        <div class="quran-paper">
          <div class="row-between" style="margin-bottom:8px;flex-wrap:wrap;gap:8px">
            <span class="badge badge-petrol">${curMeta ? curMeta.type : ''} · ${curMeta ? curMeta.ayahs : ''} آية</span>
            <h2 style="font-family:var(--font-serif);font-size:1.55rem;color:var(--brown-800)">${curMeta ? esc(curMeta.name) : ''}</h2>
            <span class="badge badge-gold">رقم ${this.surahNum}</span>
          </div>
          ${this.surahNum !== 1 && this.surahNum !== 9 ? `<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>` : ''}

          ${this.surahLoading ? `
            <div class="empty-state"><p>جارٍ تحميل السورة وأحكام التجويد والتفسير المختصر...</p></div>
          ` : data ? `
            <div>
              ${data.ayahs.map((a) => {
                const isBm = st.worship.wirdLastSurah === this.surahNum && st.worship.wirdLastAyah === a.num;
                const cleanText = this.showTajweed ? parseTajweed(a.tj) : esc(a.tj.replace(/\[[a-z](?::\d+)?\[/g, '').replace(/\]/g, ''));
                return `
                  <div class="ayah-block ${isBm ? 'bookmarked' : ''}">
                    <div class="quran-text">
                      ${cleanText}
                      <span class="ayah-num">${a.num}</span>
                      <button class="icon-btn" style="display:inline-flex;width:28px;height:28px;vertical-align:middle" data-bm="${a.num}" title="حفظ علامة القراءة">${ic.bookmark}</button>
                    </div>
                    ${this.showTafsir && a.tf ? `<div class="text-sm text-muted" style="margin-top:8px;background:var(--surface-alt);padding:9px 12px;border-radius:11px"><strong>التفسير المختصر:</strong> ${esc(a.tf)}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="empty-state">
              <p>تعذّر تحميل هذه السورة الآن — تحققي من الاتصال بالإنترنت. السور المتاحة دون إنترنت: الفاتحة، العصر، الكوثر، الإخلاص، الفلق، الناس.</p>
            </div>
          `}
        </div>

        <!-- Word Meanings & Related Hadith -->
        <div class="grid grid-2">
          ${wm.length ? `
            <div class="card">
              <div class="section-title"><h3>${ic.bookOpen} معاني الكلمات</h3></div>
              <div class="stack-sm">
                ${wm.map((item) => `
                  <div class="card-soft" style="padding:10px 12px">
                    <span class="fw-bold text-petrol">${esc(item.w)}:</span>
                    <span class="text-sm text-muted"> ${esc(item.m)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div class="card-gold" style="${wm.length ? '' : 'grid-column:1 / -1'}">
            <div class="section-title"><h3>${ic.sparkles} حديث مناسب للسورة</h3></div>
            <p style="font-family:var(--font-serif);font-size:1.15rem;line-height:1.9;color:var(--brown-900)">${esc(hadith.text)}</p>
            <div class="text-xs text-gold fw-bold" style="margin-top:8px">المصدر: ${esc(hadith.src)}</div>
          </div>
        </div>
      </div>
    `;
  },

  renderAudio() {
    const ic = window.MozaIcons;
    const eng = window.MozaAudio;
    const rec = eng.reciters[eng.currentReciter];
    const metaList = window.SURAH_META || [];
    const filtered = metaList.filter((s) => !this.surahSearch || s.name.includes(this.surahSearch) || String(s.n) === this.surahSearch);
    const curMeta = metaList.find((s) => s.n === eng.currentSurah) || metaList[0];

    return `
      <div class="stack">
        <!-- Reciter Selector -->
        <div class="grid grid-3">
          ${Object.values(eng.reciters).map((r) => `
            <button class="card ${eng.currentReciter===r.id ? 'card-petrol' : ''}" data-reciter="${r.id}" style="text-align:right;cursor:pointer">
              <div class="row-between">
                <span class="qt-icon ${eng.currentReciter===r.id?'qt-gold':'qt-petrol'}" style="width:40px;height:40px">${ic.headphones}</span>
                ${eng.currentReciter===r.id ? `<span class="badge badge-gold">مُختار</span>` : ''}
              </div>
              <div class="fw-bold" style="margin-top:10px;font-size:.98rem">${esc(r.name)}</div>
              <div class="text-xs" style="margin-top:4px;opacity:.8">${esc(r.desc)}</div>
            </button>
          `).join('')}
        </div>

        <!-- Full Inline Player -->
        <div class="card-petrol stack-sm">
          <div class="row-between" style="flex-wrap:wrap;gap:10px;position:relative;z-index:1">
            <div>
              <div class="text-xs" style="color:var(--gold-400)">${esc(rec.name)}</div>
              <h2 style="font-family:var(--font-serif);font-size:1.55rem">${curMeta ? esc(curMeta.name) : ''}</h2>
            </div>
            <div class="row">
              <button class="mp-btn" id="qa-prev">${ic.skipNext}</button>
              <button class="mp-btn play" id="qa-toggle" style="width:52px;height:52px">${eng.isPlaying ? ic.pause : ic.play}</button>
              <button class="mp-btn" id="qa-next">${ic.skipPrev}</button>
            </div>
          </div>
          <div style="position:relative;z-index:1">
            <input type="range" class="range" id="qa-seek" min="0" max="100" value="0" />
            <div class="row-between text-xs" style="opacity:.82;margin-top:4px">
              <span id="qa-cur">0:00</span>
              <span id="qa-dur">0:00</span>
            </div>
          </div>
          <div class="row-wrap" style="justify-content:space-between;position:relative;z-index:1">
            <div class="row-wrap">
              <button class="hero-pill" id="qa-repeat" style="${eng.repeat?'background:var(--gold-400);color:#2F2016;font-weight:700':''}">${ic.repeat} تكرار للحفظ</button>
              <select id="qa-rate" class="hero-pill" style="background:rgba(255,255,255,.14);border:1px solid rgba(220,180,119,.3);color:#FCF5E9">
                ${[0.75, 1, 1.25, 1.5].map((rt) => `<option value="${rt}" style="color:#222" ${eng.playbackRate===rt?'selected':''}>السرعة ${rt}x</option>`).join('')}
              </select>
            </div>
            <select id="qa-sleep" class="hero-pill" style="background:rgba(255,255,255,.14);border:1px solid rgba(220,180,119,.3);color:#FCF5E9">
              <option value="0" style="color:#222">مؤقّت النوم: إيقاف</option>
              <option value="15" style="color:#222">بعد 15 دقيقة</option>
              <option value="30" style="color:#222">بعد 30 دقيقة</option>
              <option value="60" style="color:#222">بعد 60 دقيقة</option>
            </select>
          </div>
        </div>

        <!-- Surah Search & List -->
        <input class="input" id="qa-search" placeholder="ابحثي باسم السورة أو رقمها..." value="${esc(this.surahSearch)}" />
        <div class="grid grid-3">
          ${filtered.map((s) => `
            <button class="item-row ${eng.currentSurah===s.n?'bookmarked':''}" data-play-surah="${s.n}" style="width:100%;text-align:right;align-items:center">
              <span class="ayah-num" style="margin:0">${s.n}</span>
              <div style="flex:1;min-width:0">
                <div class="fw-bold text-sm">${esc(s.name)}</div>
                <div class="text-xs text-soft">${s.type} · ${s.ayahs} آية</div>
              </div>
              <span class="text-petrol">${eng.currentSurah===s.n && eng.isPlaying ? ic.pause : ic.play}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderCards() {
    const ic = window.MozaIcons;
    const st = window.MozaStore.state;
    const favs = st.worship.favFaithCards || [];
    const all = window.MOZA_DATA.faithCards;
    const tags = ['الكل', 'المفضلة', ...Array.from(new Set(all.map((c) => c.tag)))];
    const shown = all.filter((c, i) => {
      if (this.cardFilter === 'الكل') return true;
      if (this.cardFilter === 'المفضلة') return favs.includes(i);
      return c.tag === this.cardFilter;
    });

    return `
      <div class="stack">
        <div class="row-wrap">
          ${tags.map((tg) => `<button class="chip ${this.cardFilter===tg?'active':''}" data-cfilter="${esc(tg)}">${esc(tg)}</button>`).join('')}
        </div>
        <div class="grid grid-2">
          ${shown.length ? shown.map((c) => {
            const origIdx = all.indexOf(c);
            const isFav = favs.includes(origIdx);
            return `
              <article class="faith-card">
                <div class="row-between">
                  <span class="badge badge-gold">${esc(c.tag)}</span>
                  <button class="icon-btn" style="width:34px;height:34px;color:${isFav?'var(--rose)':'var(--text-soft)'}" data-cfav="${origIdx}" title="حفظ في المفضلة">${ic.heart}</button>
                </div>
                <div>
                  <h3 class="text-petrol" style="font-size:1.1rem;font-weight:800">${esc(c.name)}</h3>
                  <div class="text-xs text-brown">${esc(c.role)}</div>
                </div>
                <div class="fc-quote">${esc(c.quote)}</div>
                <p class="text-sm text-muted">${esc(c.lesson)}</p>
                <div class="row" style="margin-top:auto;padding-top:6px">
                  <button class="btn btn-sm btn-soft" data-cshare="${origIdx}">${ic.share} نسخ للمشاركة</button>
                </div>
              </article>
            `;
          }).join('') : `<div class="empty-state" style="grid-column:1/-1">لا توجد بطاقات في المفضلة بعد — اضغطي علامة القلب لحفظ بطاقاتكِ المفضلة.</div>`}
        </div>
      </div>
    `;
  },

  async loadSurah(num) {
    this.surahNum = Math.max(1, Math.min(114, Number(num) || 1));
    // Check offline starter first
    if (window.STARTER_SURAHS[String(this.surahNum)]) {
      this.surahData = window.STARTER_SURAHS[String(this.surahNum)];
      this.surahLoading = false;
      window.MozaApp.rerender();
      return;
    }
    this.surahLoading = true;
    this.surahData = null;
    window.MozaApp.rerender();
    try {
      const [rTj, rTf] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${this.surahNum}/quran-tajweed`),
        fetch(`https://api.alquran.cloud/v1/surah/${this.surahNum}/ar.muyassar`)
      ]);
      const dTj = (await rTj.json()).data;
      const dTf = (await rTf.json()).data;
      this.surahData = {
        n: this.surahNum,
        name: dTj.name,
        type: dTj.revelationType === 'Meccan' ? 'مكية' : 'مدنية',
        ayahs: dTj.ayahs.map((a, i) => ({
          num: a.numberInSurah,
          tj: a.text,
          tf: dTf && dTf.ayahs[i] ? dTf.ayahs[i].text : ''
        }))
      };
    } catch (_) {
      this.surahData = null;
    }
    this.surahLoading = false;
    window.MozaApp.rerender();
  },

  bind() {
    const st = window.MozaStore.state;
    const tk = window.MozaStore.todayKey();

    document.querySelectorAll('[data-wtab]').forEach((b) => {
      b.addEventListener('click', () => {
        this.tab = b.getAttribute('data-wtab');
        if (this.tab === 'mushaf' && !this.surahData) this.loadSurah(this.surahNum);
        else window.MozaApp.rerender();
      });
    });

    // Prayers & Sunnah
    document.querySelectorAll('[data-pray]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.getAttribute('data-pray');
        st.worship.prayers[tk] = st.worship.prayers[tk] || {};
        st.worship.prayers[tk][k] = !st.worship.prayers[tk][k];
        window.MozaStore.save();
        if (st.worship.prayers[tk][k]) window.MozaUI.toast('تقبّل الله منكِ صلاتكِ يا مريم');
        window.MozaApp.rerender();
      });
    });
    document.querySelectorAll('[data-sunnah]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.getAttribute('data-sunnah');
        st.worship.sunnah[tk] = st.worship.sunnah[tk] || {};
        st.worship.sunnah[tk][k] = !st.worship.sunnah[tk][k];
        window.MozaStore.save();
        window.MozaApp.rerender();
      });
    });

    // Wird
    document.getElementById('btn-wird-done')?.addEventListener('click', () => {
      st.worship.wirdLog[tk] = true;
      st.worship.wirdCurrentPage = Math.min(604, Number(st.worship.wirdCurrentPage) + Number(st.worship.wirdDailyPages || 4));
      window.MozaStore.save();
      window.MozaUI.toast('مبارك لكِ إتمام وردكِ اليومي! زادكِ الله نوراً');
      window.MozaApp.rerender();
    });
    document.getElementById('btn-wird-settings')?.addEventListener('click', () => {
      window.MozaUI.openModal('إعدادات الورد القرآني', `
        <form id="wird-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>الصفحة الحالية (1 إلى 604)</label><input class="input" type="number" min="1" max="604" name="page" value="${st.worship.wirdCurrentPage}" /></div>
          <div class="field"><label>هدفكِ اليومي (عدد الصفحات)</label><input class="input" type="number" min="1" max="40" name="daily" value="${st.worship.wirdDailyPages}" /></div>
          <div class="row" style="justify-content:flex-end">
            <button type="submit" class="btn btn-primary">حفظ</button>
          </div>
        </form>
      `);
      document.getElementById('wird-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        st.worship.wirdCurrentPage = Math.max(1, Math.min(604, Number(fd.get('page')) || 1));
        st.worship.wirdDailyPages = Math.max(1, Math.min(40, Number(fd.get('daily')) || 4));
        window.MozaStore.save();
        window.MozaUI.closeModal();
        window.MozaApp.rerender();
      });
    });

    // Tasbih
    document.getElementById('tasbih-phrase')?.addEventListener('change', (e) => {
      st.worship.tasbihPhrase = e.target.value;
      window.MozaStore.save();
    });
    document.getElementById('btn-tasbih-tap')?.addEventListener('click', () => {
      st.worship.tasbihCount = (st.worship.tasbihCount || 0) + 1;
      window.MozaStore.save();
      if (navigator.vibrate) navigator.vibrate(18);
      const nEl = document.getElementById('tasbih-num');
      if (nEl) nEl.textContent = st.worship.tasbihCount;
      if (st.worship.tasbihCount === Number(st.worship.tasbihTarget)) {
        if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
        window.MozaUI.toast('تقبّل الله منكِ! أتممتِ الهدف');
      }
    });
    document.getElementById('btn-tasbih-reset')?.addEventListener('click', () => {
      st.worship.tasbihCount = 0; window.MozaStore.save(); window.MozaApp.rerender();
    });
    document.querySelectorAll('[data-ttarget]').forEach((b) => b.addEventListener('click', () => {
      st.worship.tasbihTarget = Number(b.getAttribute('data-ttarget'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));

    // Adhkar
    document.querySelectorAll('[data-acat]').forEach((b) => b.addEventListener('click', () => {
      this.adhkarCat = b.getAttribute('data-acat'); window.MozaApp.rerender();
    }));
    document.getElementById('btn-adhkar-reset')?.addEventListener('click', () => {
      this.adhkarCounters = {}; window.MozaApp.rerender();
    });
    document.querySelectorAll('[data-dhikr-tap]').forEach((b) => b.addEventListener('click', () => {
      const k = b.getAttribute('data-dhikr-tap');
      const init = Number(b.getAttribute('data-dhikr-init')) || 1;
      const cur = this.adhkarCounters[k] != null ? this.adhkarCounters[k] : init;
      if (cur > 0) {
        this.adhkarCounters[k] = cur - 1;
        if (navigator.vibrate) navigator.vibrate(14);
        window.MozaApp.rerender();
      }
    }));

    // Mushaf
    document.getElementById('mushaf-surah-select')?.addEventListener('change', (e) => this.loadSurah(e.target.value));
    document.getElementById('btn-toggle-tj')?.addEventListener('click', () => { this.showTajweed = !this.showTajweed; window.MozaApp.rerender(); });
    document.getElementById('btn-toggle-tf')?.addEventListener('click', () => { this.showTafsir = !this.showTafsir; window.MozaApp.rerender(); });
    document.getElementById('btn-play-this-surah')?.addEventListener('click', () => window.MozaAudio.playSurah(this.surahNum, st.prefs.reciter || 'maher'));
    document.getElementById('surah-prev')?.addEventListener('click', () => this.loadSurah(this.surahNum <= 1 ? 114 : this.surahNum - 1));
    document.getElementById('surah-next')?.addEventListener('click', () => this.loadSurah(this.surahNum >= 114 ? 1 : this.surahNum + 1));
    document.getElementById('qfont-inc')?.addEventListener('click', () => {
      st.prefs.quranSize = Math.min(42, (st.prefs.quranSize || 27) + 2);
      window.MozaStore.save(); window.MozaStore.applyTheme(); window.MozaApp.rerender();
    });
    document.getElementById('qfont-dec')?.addEventListener('click', () => {
      st.prefs.quranSize = Math.max(19, (st.prefs.quranSize || 27) - 2);
      window.MozaStore.save(); window.MozaStore.applyTheme(); window.MozaApp.rerender();
    });
    document.getElementById('btn-go-bookmark')?.addEventListener('click', () => this.loadSurah(st.worship.wirdLastSurah));
    document.querySelectorAll('[data-bm]').forEach((b) => b.addEventListener('click', () => {
      st.worship.wirdLastSurah = this.surahNum;
      st.worship.wirdLastAyah = Number(b.getAttribute('data-bm'));
      window.MozaStore.save();
      window.MozaUI.toast(`تم حفظ العلامة عند الآية ${st.worship.wirdLastAyah}`);
      window.MozaApp.rerender();
    }));

    // Audio
    document.querySelectorAll('[data-reciter]').forEach((b) => b.addEventListener('click', () => {
      const rid = b.getAttribute('data-reciter');
      window.MozaAudio.currentReciter = rid;
      st.prefs.reciter = rid;
      window.MozaStore.save();
      if (window.MozaAudio.isPlaying) window.MozaAudio.playSurah(window.MozaAudio.currentSurah, rid);
      else window.MozaApp.rerender();
    }));
    document.getElementById('qa-toggle')?.addEventListener('click', () => window.MozaAudio.toggle());
    document.getElementById('qa-next')?.addEventListener('click', () => window.MozaAudio.next());
    document.getElementById('qa-prev')?.addEventListener('click', () => window.MozaAudio.prev());
    document.getElementById('qa-seek')?.addEventListener('input', (e) => window.MozaAudio.seekPct(e.target.value));
    document.getElementById('qa-repeat')?.addEventListener('click', () => {
      window.MozaAudio.repeat = !window.MozaAudio.repeat;
      window.MozaUI.toast(window.MozaAudio.repeat ? 'تم تفعيل تكرار السورة للحفظ' : 'تم إيقاف التكرار');
      window.MozaApp.rerender();
    });
    document.getElementById('qa-rate')?.addEventListener('change', (e) => window.MozaAudio.setRate(e.target.value));
    document.getElementById('qa-sleep')?.addEventListener('change', (e) => window.MozaAudio.setSleepTimer(Number(e.target.value)));
    document.getElementById('qa-search')?.addEventListener('input', (e) => {
      this.surahSearch = e.target.value;
      window.MozaApp.rerender();
      const inp = document.getElementById('qa-search');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    document.querySelectorAll('[data-play-surah]').forEach((b) => b.addEventListener('click', () => {
      window.MozaAudio.playSurah(Number(b.getAttribute('data-play-surah')), window.MozaAudio.currentReciter);
    }));

    // Faith Cards
    document.querySelectorAll('[data-cfilter]').forEach((b) => b.addEventListener('click', () => {
      this.cardFilter = b.getAttribute('data-cfilter'); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-cfav]').forEach((b) => b.addEventListener('click', () => {
      const idx = Number(b.getAttribute('data-cfav'));
      st.worship.favFaithCards = st.worship.favFaithCards || [];
      if (st.worship.favFaithCards.includes(idx)) st.worship.favFaithCards = st.worship.favFaithCards.filter((x) => x !== idx);
      else st.worship.favFaithCards.push(idx);
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-cshare]').forEach((b) => b.addEventListener('click', () => {
      const c = window.MOZA_DATA.faithCards[Number(b.getAttribute('data-cshare'))];
      if (c) window.MozaUI.copyText(`${c.name}\n${c.quote}\n\n${c.lesson}\n— من تطبيق موزة`, 'تم نسخ البطاقة الإيمانية');
    }));
  }
};
