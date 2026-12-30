/* =========================================================
   الصفحات الأساسية: الرئيسية، بياناتي، المهمات، العادات
   ========================================================= */

window.MozaPages = window.MozaPages || {};

// Small helper for escaping HTML safely
function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
window.esc = esc;

function progressRingSVG(pct, size = 64, stroke = 6, color = '#C89B5E') {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const off = circ - (clamped / 100) * circ;
  return `<svg width="${size}" height="${size}" style="transform:rotate(-90deg)">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="rgba(158,115,57,0.18)" stroke-width="${stroke}" fill="none"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="${color}" stroke-width="${stroke}" fill="none"
      stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset .6s ease"/>
  </svg>`;
}
window.progressRingSVG = progressRingSVG;

/* ---------------- 1. HOME ---------------- */
window.MozaPages.home = {
  render() {
    const st = window.MozaStore.state;
    const tk = window.MozaStore.todayKey();
    const name = st.profile.name || 'مريم';
    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? 'صباح الخير والسكينة' : hour < 17 ? 'طاب يومكِ بالبركة' : 'مساء الطمأنينة والهدوء';

    const welcomeList = window.MOZA_DATA.welcomes;
    const idx = new Date().getDate() % welcomeList.length;
    const welcomeMsg = welcomeList[idx].replace(/\{name\}/g, esc(name));

    const dayTasks = st.tasks.filter((t) => t.period === 'day');
    const doneTasks = dayTasks.filter((t) => t.done).length;
    const taskPct = dayTasks.length ? Math.round((doneTasks / dayTasks.length) * 100) : 0;

    const pObj = st.worship.prayers[tk] || {};
    const prayedCount = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].filter((k) => pObj[k]).length;

    const habitDone = st.habits.filter((h) => h.days && h.days[tk]).length;
    const habitPct = st.habits.length ? Math.round((habitDone / st.habits.length) * 100) : 0;

    const cards = window.MOZA_DATA.faithCards;
    const dailyCard = cards[new Date().getDate() % cards.length];

    const upcomingExam = [...st.study.exams]
      .filter((e) => e.date >= tk)
      .sort((a, b) => a.date.localeCompare(b.date))[0];
    let examDaysText = 'لا امتحانات قريبة';
    if (upcomingExam) {
      const diff = Math.ceil((new Date(upcomingExam.date) - new Date(tk)) / 86400000);
      examDaysText = diff === 0 ? 'اليوم!' : `بعد ${diff} يوم`;
    }

    const ic = window.MozaIcons;

    return `
      <div class="stack">
        <!-- Hero Greeting -->
        <section class="hero-card">
          <div style="position:relative;z-index:1">
            <div class="hero-greeting">${timeGreeting} · ${esc(window.MozaStore.hijriDate())}</div>
            <h1 class="hero-title">أهلاً يا ${esc(name)} في موزة</h1>
            <p class="hero-quote">${welcomeMsg}</p>
            <div class="hero-meta">
              <span class="hero-pill">${ic.calendar} ${esc(window.MozaStore.gregorianDate())}</span>
              <button class="hero-pill" style="cursor:pointer" data-nav="worship">
                ${ic.headphones} استماع هادئ للقرآن
              </button>
            </div>
          </div>
          <div class="hero-logo-wrap">
            <img src="./icons/logo.png" alt="أيقونة موزة" />
          </div>
        </section>

        <!-- Daily Gentle Snapshot -->
        <section class="grid grid-4">
          <button class="stat-card" style="text-align:right" data-nav="tasks">
            <div class="row-between">
              <span class="stat-lbl">مهمات اليوم</span>
              <div class="ring-wrap">${progressRingSVG(taskPct, 44, 5, '#0E4347')}<span class="ring-center text-xs fw-bold">${taskPct}%</span></div>
            </div>
            <div class="stat-val">${doneTasks}/${dayTasks.length}</div>
          </button>
          <button class="stat-card" style="text-align:right" data-nav="worship">
            <div class="row-between">
              <span class="stat-lbl">الصلوات اليوم</span>
              <div class="ring-wrap">${progressRingSVG((prayedCount/5)*100, 44, 5, '#C89B5E')}<span class="ring-center text-xs fw-bold">${prayedCount}/5</span></div>
            </div>
            <div class="stat-val">${prayedCount === 5 ? 'مكتملة' : `${5 - prayedCount} متبقية`}</div>
          </button>
          <button class="stat-card" style="text-align:right" data-nav="habits">
            <div class="row-between">
              <span class="stat-lbl">العادات اليومية</span>
              <div class="ring-wrap">${progressRingSVG(habitPct, 44, 5, '#2C6E58')}<span class="ring-center text-xs fw-bold">${habitPct}%</span></div>
            </div>
            <div class="stat-val">${habitDone}/${st.habits.length}</div>
          </button>
          <button class="stat-card" style="text-align:right" data-nav="study">
            <div class="row-between">
              <span class="stat-lbl">أقرب امتحان</span>
              <span class="qt-icon qt-brown" style="width:36px;height:36px;border-radius:11px">${ic.bookOpen}</span>
            </div>
            <div class="stat-val" style="font-size:1.18rem">${esc(examDaysText)}</div>
          </button>
        </section>

        <!-- Quick Navigation Tiles -->
        <section>
          <div class="section-title"><h2>${ic.compass} تنقّل سريع</h2></div>
          <div class="quick-grid">
            <button class="quick-tile" data-nav="worship"><span class="qt-icon qt-petrol">${ic.moon}</span><span>العبادات والمصحف</span></button>
            <button class="quick-tile" data-nav="tasks"><span class="qt-icon qt-gold">${ic.checkSquare}</span><span>المهمات</span></button>
            <button class="quick-tile" data-nav="study"><span class="qt-icon qt-brown">${ic.bookOpen}</span><span>الدراسة</span></button>
            <button class="quick-tile" data-nav="cycle"><span class="qt-icon qt-rose">${ic.heart}</span><span>دورتي والروتين</span></button>
            <button class="quick-tile" data-nav="habits"><span class="qt-icon qt-sage">${ic.flame}</span><span>العادات</span></button>
            <button class="quick-tile" data-nav="expenses"><span class="qt-icon qt-gold">${ic.wallet}</span><span>المصروفات</span></button>
            <button class="quick-tile" data-nav="projects"><span class="qt-icon qt-brown">${ic.lightbulb}</span><span>المشروعات</span></button>
            <button class="quick-tile" data-nav="mind"><span class="qt-icon qt-petrol">${ic.wind}</span><span>اليقظة والأصوات</span></button>
          </div>
        </section>

        <!-- Today's Focus + Inspirational Faith Card -->
        <section class="grid grid-2">
          <div class="card">
            <div class="section-title">
              <h3>${ic.checkCircle} أهم مهماتكِ اليوم</h3>
              <button class="btn btn-sm btn-soft" data-nav="tasks">الكل</button>
            </div>
            <div class="stack-sm">
              ${dayTasks.length ? dayTasks.slice(0, 4).map((t) => `
                <div class="item-row ${t.done ? 'done' : ''}">
                  <button class="check-btn ${t.done ? 'checked' : ''}" data-home-task="${t.id}" aria-label="إنجاز المهمة">
                    ${ic.check}
                  </button>
                  <div style="flex:1;min-width:0">
                    <div class="item-title fw-bold text-sm">${esc(t.title)}</div>
                    <div class="row-wrap" style="margin-top:4px">
                      <span class="badge badge-gold">${esc(t.category)}</span>
                      ${t.time ? `<span class="text-xs text-soft">${esc(t.time)}</span>` : ''}
                    </div>
                  </div>
                </div>
              `).join('') : `<div class="empty-state">لا توجد مهمات لليوم بعد — أضيفي مهمة صغيرة مريحة!</div>`}
            </div>
          </div>

          <div class="faith-card">
            <div class="row-between">
              <span class="badge badge-brown">${ic.sparkles} بطاقة إيمانية اليوم</span>
              <span class="badge badge-gold">${esc(dailyCard.tag)}</span>
            </div>
            <div class="fw-bold text-petrol" style="font-size:1.05rem">${esc(dailyCard.name)}</div>
            <div class="fc-quote">${esc(dailyCard.quote)}</div>
            <p class="text-sm text-muted">${esc(dailyCard.lesson)}</p>
            <div class="row-between" style="margin-top:auto;padding-top:6px">
              <button class="btn btn-sm btn-outline" data-nav="worship" data-worship-tab="cards">المزيد من البطاقات</button>
              <button class="btn btn-sm btn-soft" id="home-share-card">${ic.share} مشاركة</button>
            </div>
          </div>
        </section>

        <!-- Gentle Audio Quick Start -->
        <section class="card-gold row-between" style="flex-wrap:wrap;gap:14px">
          <div class="row" style="gap:14px">
            <div class="qt-icon qt-petrol" style="width:52px;height:52px">${ic.headphones}</div>
            <div>
              <div class="fw-bold text-petrol" style="font-size:1.02rem">لحظة سكينة مع القرآن أو أصوات الطبيعة</div>
              <div class="text-sm text-muted">تلاوة ماهر المعيقلي، الحصري بالتجويد للحفظ، أو مطر وأمواج هادئة بدون موسيقى.</div>
            </div>
          </div>
          <div class="row-wrap">
            <button class="btn btn-primary btn-sm" id="home-play-maher">${ic.play} ماهر المعيقلي</button>
            <button class="btn btn-brown btn-sm" id="home-play-husary">${ic.play} الحصري مجود</button>
            <button class="btn btn-outline btn-sm" data-nav="mind">أصوات النوم</button>
          </div>
        </section>
      </div>
    `;
  },
  bind() {
    document.querySelectorAll('[data-home-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-home-task');
        const t = window.MozaStore.state.tasks.find((x) => x.id === id);
        if (t) {
          t.done = !t.done;
          window.MozaStore.save();
          if (t.done) window.MozaUI.toast('أحسنتِ يا بطلة! خطوة مباركة');
          window.MozaApp.rerender();
        }
      });
    });
    const cards = window.MOZA_DATA.faithCards;
    const dailyCard = cards[new Date().getDate() % cards.length];
    document.getElementById('home-share-card')?.addEventListener('click', () => {
      const txt = `${dailyCard.name}\n${dailyCard.quote}\n\n${dailyCard.lesson}\n— من تطبيق موزة`;
      window.MozaUI.copyText(txt, 'تم نسخ البطاقة الإيمانية لمشاركتها');
    });
    document.getElementById('home-play-maher')?.addEventListener('click', () => {
      window.MozaAudio.playSurah(1, 'maher');
    });
    document.getElementById('home-play-husary')?.addEventListener('click', () => {
      window.MozaAudio.playSurah(1, 'husary_mojawwad');
    });
  }
};

/* ---------------- 2. TASKS (Day / Week / Month / Year) ---------------- */
window.MozaPages.tasks = {
  activePeriod: 'day',
  render() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    const periods = [
      { id: 'day', label: 'اليوم' },
      { id: 'week', label: 'الأسبوع' },
      { id: 'month', label: 'الشهر' },
      { id: 'year', label: 'العام' }
    ];
    const items = st.tasks.filter((t) => t.period === this.activePeriod);
    const done = items.filter((t) => t.done).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    const prioMap = {
      high: { label: 'مهم جداً', cls: 'badge-rose' },
      med: { label: 'متوسط', cls: 'badge-gold' },
      low: { label: 'هادئ', cls: 'badge-petrol' }
    };

    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>إدارة المهمات والأهداف</h1>
            <p>خططي ليومكِ وأسبوعكِ وشهركِ وعامكِ بهدوء مع إشعارات التنبيه في ستارة الهاتف.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-outline btn-sm" id="btn-test-notif">${ic.bell} ${st.prefs.notifications ? 'اختبار إشعار' : 'تفعيل الإشعارات'}</button>
            <button class="btn btn-primary" id="btn-add-task">${ic.plus} مهمة جديدة</button>
          </div>
        </div>

        <div class="tabs">
          ${periods.map((p) => {
            const c = st.tasks.filter((t) => t.period === p.id && !t.done).length;
            return `<button class="tab-btn ${this.activePeriod === p.id ? 'active' : ''}" data-tperiod="${p.id}">
              ${p.label} ${c ? `<span class="badge badge-petrol">${c}</span>` : ''}
            </button>`;
          }).join('')}
        </div>

        <div class="card">
          <div class="row-between" style="margin-bottom:10px">
            <span class="fw-bold text-brown">إنجاز ${periods.find((p) => p.id === this.activePeriod).label}: ${done} من ${items.length}</span>
            <span class="badge badge-gold">${pct}%</span>
          </div>
          <div class="progress"><span style="width:${pct}%"></span></div>
        </div>

        <div class="stack-sm">
          ${items.length ? items.map((t) => {
            const pr = prioMap[t.priority] || prioMap.med;
            return `
              <div class="item-row ${t.done ? 'done' : ''}">
                <button class="check-btn ${t.done ? 'checked' : ''}" data-task-toggle="${t.id}">${ic.check}</button>
                <div style="flex:1;min-width:0">
                  <div class="item-title fw-bold">${esc(t.title)}</div>
                  <div class="row-wrap" style="margin-top:6px">
                    <span class="badge badge-petrol">${esc(t.category)}</span>
                    <span class="badge ${pr.cls}">${pr.label}</span>
                    ${t.time ? `<span class="badge badge-brown">${ic.clock} ${esc(t.time)}</span>` : ''}
                    ${t.notify ? `<span class="text-xs text-gold" title="تنبيه مفعّل">${ic.bell}</span>` : ''}
                  </div>
                </div>
                <div class="row">
                  <button class="icon-btn" style="width:34px;height:34px" data-task-edit="${t.id}" title="تعديل">${ic.edit}</button>
                  <button class="icon-btn" style="width:34px;height:34px;color:var(--danger)" data-task-del="${t.id}" title="حذف">${ic.trash}</button>
                </div>
              </div>
            `;
          }).join('') : `
            <div class="empty-state">
              ${ic.checkSquare}
              <p>لا توجد مهمات في هذه الفترة بعد.<br/>أضيفي خطوتكِ الصغيرة القادمة لتشعري بالوضوح والراحة.</p>
            </div>
          `}
        </div>
      </div>
    `;
  },
  openModal(task = null) {
    const isEdit = !!task;
    const t = task || {
      title: '', period: this.activePeriod, category: 'شخصي',
      priority: 'med', time: '', date: window.MozaStore.todayKey(), notify: true
    };
    window.MozaUI.openModal(isEdit ? 'تعديل المهمة' : 'إضافة مهمة جديدة', `
      <form id="task-form" class="stack-sm" style="gap:12px">
        <div class="field"><label>عنوان المهمة</label><input class="input" name="title" required value="${esc(t.title)}" placeholder="مثال: مراجعة الفصل الثاني" /></div>
        <div class="grid grid-2">
          <div class="field"><label>الفترة</label>
            <select class="select" name="period">
              <option value="day" ${t.period==='day'?'selected':''}>اليوم</option>
              <option value="week" ${t.period==='week'?'selected':''}>الأسبوع</option>
              <option value="month" ${t.period==='month'?'selected':''}>الشهر</option>
              <option value="year" ${t.period==='year'?'selected':''}>العام</option>
            </select>
          </div>
          <div class="field"><label>التصنيف</label>
            <select class="select" name="category">
              ${['دراسة','عبادة','شخصي','مشروع','صحة','منزل'].map((c) => `<option value="${c}" ${t.category===c?'selected':''}>${c}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="grid grid-2">
          <div class="field"><label>الأولوية</label>
            <select class="select" name="priority">
              <option value="high" ${t.priority==='high'?'selected':''}>مهم جداً</option>
              <option value="med" ${t.priority==='med'?'selected':''}>متوسط</option>
              <option value="low" ${t.priority==='low'?'selected':''}>هادئ</option>
            </select>
          </div>
          <div class="field"><label>وقت التنبيه (اختياري)</label><input class="input" type="time" name="time" value="${esc(t.time || '')}" /></div>
        </div>
        <div class="field"><label>التاريخ</label><input class="input" type="date" name="date" value="${esc(t.date || window.MozaStore.todayKey())}" /></div>
        <label class="row-between card-soft" style="cursor:pointer">
          <span class="text-sm fw-bold">إرسال إشعار في ستارة الهاتف عند موعد المهمة</span>
          <label class="switch"><input type="checkbox" name="notify" ${t.notify?'checked':''} /><span></span></label>
        </label>
        <div class="row" style="justify-content:flex-end;margin-top:6px">
          <button type="button" class="btn btn-outline" onclick="MozaUI.closeModal()">إلغاء</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'حفظ التعديلات' : 'إضافة المهمة'}</button>
        </div>
      </form>
    `);
    document.getElementById('task-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = {
        id: isEdit ? t.id : window.MozaStore.uid('t'),
        title: fd.get('title').trim(),
        period: fd.get('period'),
        category: fd.get('category'),
        priority: fd.get('priority'),
        time: fd.get('time'),
        date: fd.get('date'),
        notify: fd.get('notify') === 'on',
        done: isEdit ? t.done : false
      };
      if (!payload.title) return;
      if (isEdit) {
        const idx = window.MozaStore.state.tasks.findIndex((x) => x.id === t.id);
        if (idx > -1) window.MozaStore.state.tasks[idx] = payload;
      } else {
        window.MozaStore.state.tasks.unshift(payload);
      }
      if (payload.notify && !window.MozaStore.state.prefs.notifications) {
        await window.MozaStore.requestNotifications();
      }
      window.MozaStore.save();
      this.activePeriod = payload.period;
      window.MozaUI.closeModal();
      window.MozaUI.toast(isEdit ? 'تم تحديث المهمة' : 'أُضيفت المهمة بنجاح');
      window.MozaApp.rerender();
    });
  },
  bind() {
    document.querySelectorAll('[data-tperiod]').forEach((b) => {
      b.addEventListener('click', () => {
        this.activePeriod = b.getAttribute('data-tperiod');
        window.MozaApp.rerender();
      });
    });
    document.getElementById('btn-add-task')?.addEventListener('click', () => this.openModal());
    document.getElementById('btn-test-notif')?.addEventListener('click', async () => {
      const res = await window.MozaStore.requestNotifications();
      if (res.ok) {
        const sent = window.MozaStore.sendNotification('موزة تذكّركِ بلطف', 'إشعارات التنبيه تعمل الآن بنجاح في هاتفكِ يا ' + (window.MozaStore.state.profile.name || 'مريم') + '!', 'tasks');
        window.MozaUI.toast(sent ? 'تم إرسال إشعار تجريبي!' : 'الإشعارات مفعّلة في هذا الجهاز');
      } else {
        window.MozaUI.toast('يرجى السماح بالإشعارات من إعدادات المتصفح');
      }
      window.MozaApp.rerender();
    });
    document.querySelectorAll('[data-task-toggle]').forEach((b) => {
      b.addEventListener('click', () => {
        const t = window.MozaStore.state.tasks.find((x) => x.id === b.getAttribute('data-task-toggle'));
        if (t) { t.done = !t.done; window.MozaStore.save(); window.MozaApp.rerender(); }
      });
    });
    document.querySelectorAll('[data-task-edit]').forEach((b) => {
      b.addEventListener('click', () => {
        const t = window.MozaStore.state.tasks.find((x) => x.id === b.getAttribute('data-task-edit'));
        if (t) this.openModal(t);
      });
    });
    document.querySelectorAll('[data-task-del]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-task-del');
        window.MozaStore.state.tasks = window.MozaStore.state.tasks.filter((x) => x.id !== id);
        window.MozaStore.save();
        window.MozaUI.toast('تم حذف المهمة');
        window.MozaApp.rerender();
      });
    });
  }
};

/* ---------------- 3. HABITS ---------------- */
window.MozaPages.habits = {
  calcStreak(daysObj) {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const k = window.MozaStore.todayKey(-i);
      if (daysObj && daysObj[k]) streak++;
      else if (i > 0) break;
    }
    return streak;
  },
  render() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    const last7 = [];
    const dayNames = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7.push({ key: window.MozaStore.todayKey(-i), lbl: dayNames[d.getDay()], isToday: i === 0 });
    }
    const tk = window.MozaStore.todayKey();
    const todayDone = st.habits.filter((h) => h.days && h.days[tk]).length;
    const pct = st.habits.length ? Math.round((todayDone / st.habits.length) * 100) : 0;

    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>بناء العادات اليومية</h1>
            <p>أحبّ الأعمال إلى الله أدومها وإن قلّ.. تابعي القراءة والاستماع والرياضة وعاداتكِ الجميلة.</p>
          </div>
          <button class="btn btn-primary" id="btn-add-habit">${ic.plus} عادة جديدة</button>
        </div>

        <div class="card-gold row-between" style="flex-wrap:wrap;gap:16px">
          <div class="row" style="gap:16px">
            <div class="ring-wrap">${progressRingSVG(pct, 74, 7, '#0E4347')}<span class="ring-center fw-bold text-petrol">${pct}%</span></div>
            <div>
              <div class="fw-bold text-brown" style="font-size:1.1rem">إنجاز عادات اليوم</div>
              <div class="text-sm text-muted">أنجزتِ ${todayDone} من أصل ${st.habits.length} عادات مباركة</div>
            </div>
          </div>
          <span class="badge badge-petrol">${ic.flame} استمرارية هادئة</span>
        </div>

        <div class="stack-sm">
          ${st.habits.map((h) => {
            const streak = this.calcStreak(h.days);
            const isDoneToday = !!(h.days && h.days[tk]);
            return `
              <div class="card" style="padding:16px">
                <div class="row-between" style="flex-wrap:wrap;gap:12px">
                  <div class="row" style="min-width:0;flex:1">
                    <button class="check-btn ${isDoneToday ? 'checked' : ''}" data-habit-today="${h.id}" aria-label="تسجيل اليوم">${ic.check}</button>
                    <div style="min-width:0">
                      <div class="fw-bold">${esc(h.name)}</div>
                      <div class="text-xs text-gold fw-bold">${ic.flame} سلسلة مستمرة: ${streak} يوم</div>
                    </div>
                  </div>
                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <div class="habit-days">
                      ${last7.map((d) => `
                        <button class="h-day ${h.days && h.days[d.key] ? 'done' : ''}" data-habit-day="${h.id}|${d.key}" title="${d.key}" style="${d.isToday ? 'border-color:var(--gold-500);border-width:2px' : ''}">
                          ${d.lbl}
                        </button>
                      `).join('')}
                    </div>
                    <button class="icon-btn" style="width:32px;height:32px;color:var(--danger)" data-habit-del="${h.id}" title="حذف">${ic.trash}</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },
  bind() {
    document.getElementById('btn-add-habit')?.addEventListener('click', () => {
      window.MozaUI.openModal('إضافة عادة جديدة', `
        <form id="habit-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>اسم العادة</label><input class="input" name="name" required placeholder="مثال: حفظ نصف صفحة قرآن / تمارين تنفس" /></div>
          <div class="row" style="justify-content:flex-end">
            <button type="button" class="btn btn-outline" onclick="MozaUI.closeModal()">إلغاء</button>
            <button type="submit" class="btn btn-primary">حفظ العادة</button>
          </div>
        </form>
      `);
      document.getElementById('habit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = new FormData(e.target).get('name').trim();
        if (!name) return;
        window.MozaStore.state.habits.push({ id: window.MozaStore.uid('h'), name, icon: 'star', color: '#0E4347', days: {} });
        window.MozaStore.save();
        window.MozaUI.closeModal();
        window.MozaUI.toast('أُضيفت العادة بنجاح');
        window.MozaApp.rerender();
      });
    });
    const toggle = (hid, dkey) => {
      const h = window.MozaStore.state.habits.find((x) => x.id === hid);
      if (!h) return;
      h.days = h.days || {};
      h.days[dkey] = !h.days[dkey];
      window.MozaStore.save();
      if (h.days[dkey]) window.MozaUI.toast('رائعة! كل يوم يبني إنساناً أجمل');
      window.MozaApp.rerender();
    };
    document.querySelectorAll('[data-habit-today]').forEach((b) => b.addEventListener('click', () => toggle(b.getAttribute('data-habit-today'), window.MozaStore.todayKey())));
    document.querySelectorAll('[data-habit-day]').forEach((b) => b.addEventListener('click', () => {
      const [hid, dk] = b.getAttribute('data-habit-day').split('|');
      toggle(hid, dk);
    }));
    document.querySelectorAll('[data-habit-del]').forEach((b) => b.addEventListener('click', () => {
      const id = b.getAttribute('data-habit-del');
      window.MozaStore.state.habits = window.MozaStore.state.habits.filter((x) => x.id !== id);
      window.MozaStore.save();
      window.MozaApp.rerender();
    }));
  }
};

/* ---------------- 4. PROFILE & PREFERENCES ---------------- */
window.MozaPages.profile = {
  render() {
    const st = window.MozaStore.state;
    const p = st.profile;
    const pr = st.prefs;
    const ic = window.MozaIcons;
    const suggestions = window.MOZA_DATA.hobbySuggestions;

    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>بياناتي الشخصية وتفضيلاتي</h1>
            <p>خصّصي موزة لتشبهكِ وتناسب إيقاع حياتكِ ودراستكِ.</p>
          </div>
          <span class="badge badge-gold">النسخة ${esc(window.MozaStore.version)}</span>
        </div>

        <form id="profile-form" class="card stack">
          <div class="row" style="gap:14px">
            <img src="./icons/logo.png" alt="موزة" style="width:68px;height:68px;border-radius:20px;box-shadow:var(--shadow-sm)" />
            <div>
              <div class="fw-bold text-petrol" style="font-size:1.25rem">${esc(p.name || 'مريم')}</div>
              <div class="text-sm text-muted">${esc(p.study || 'أضيفي مرحلتكِ الدراسية')} ${p.age ? `· ${esc(p.age)} سنة` : ''}</div>
            </div>
          </div>

          <div class="grid grid-2">
            <div class="field"><label>الاسم</label><input class="input" name="name" value="${esc(p.name)}" /></div>
            <div class="field"><label>السن</label><input class="input" type="number" min="10" max="90" name="age" value="${esc(p.age)}" placeholder="مثال: 20" /></div>
            <div class="field"><label>المرحلة الدراسية</label><input class="input" name="study" value="${esc(p.study)}" placeholder="مثال: جامعية / ثانوي" /></div>
            <div class="field"><label>التخصص أو القسم</label><input class="input" name="major" value="${esc(p.major)}" placeholder="مثال: صيدلة / هندسة / آداب" /></div>
            <div class="field"><label>وقتكِ المفضل للإنجاز</label>
              <select class="select" name="prefTime">
                ${['صباحاً','ظهراً','عصراً','مساءً','بعد الفجر'].map((o) => `<option ${p.prefTime===o?'selected':''}>${o}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>عملة المصروفات</label>
              <select class="select" name="currency">
                ${['ج.م','ر.س','د.إ','د.ك','د.أ','$'].map((o) => `<option ${pr.currency===o?'selected':''}>${o}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="field"><label>رسالتي الشخصية لنفسي</label><textarea class="textarea" name="bio">${esc(p.bio)}</textarea></div>

          <div class="field">
            <label>هواياتي واهتماماتي</label>
            <div class="row-wrap" id="hobby-chips">
              ${Array.from(new Set([...suggestions, ...(p.hobbies || [])])).map((hb) => `
                <button type="button" class="chip ${(p.hobbies || []).includes(hb) ? 'active' : ''}" data-hobby="${esc(hb)}">${esc(hb)}</button>
              `).join('')}
            </div>
            <div class="row" style="margin-top:8px">
              <input class="input" id="custom-hobby-input" placeholder="أضيفي هواية أخرى..." />
              <button type="button" class="btn btn-outline" id="btn-add-hobby-tag">${ic.plus} إضافة</button>
            </div>
          </div>

          <div class="divider"></div>
          <div class="stack-sm">
            <label class="row-between card-soft" style="cursor:pointer">
              <div><div class="fw-bold text-sm">الوضع المسائي المريح للعين</div><div class="text-xs text-soft">ألوان بترولية داكنة دافئة للقراءة ليلاً</div></div>
              <label class="switch"><input type="checkbox" id="pref-dark" ${pr.theme==='dark'?'checked':''} /><span></span></label>
            </label>
            <label class="row-between card-soft" style="cursor:pointer">
              <div><div class="fw-bold text-sm">وضع الخصوصية لصفحة الدورة الشهرية</div><div class="text-xs text-soft">إخفاء التواريخ الحساسة بلمسة واحدة</div></div>
              <label class="switch"><input type="checkbox" id="pref-discreet" ${pr.discreetCycle?'checked':''} /><span></span></label>
            </label>
            <label class="row-between card-soft" style="cursor:pointer">
              <div><div class="fw-bold text-sm">تنبيهات المهمات والتحديثات</div><div class="text-xs text-soft">إرسال إشعارات لطيفة في ستارة الهاتف</div></div>
              <label class="switch"><input type="checkbox" id="pref-notif" ${pr.notifications?'checked':''} /><span></span></label>
            </label>
          </div>

          <div class="row" style="justify-content:flex-end">
            <button type="submit" class="btn btn-primary btn-lg">${ic.check} حفظ البيانات</button>
          </div>
        </form>

        <!-- Data Backup & Restore -->
        <div class="card">
          <div class="section-title"><h3>${ic.shield} حفظ بياناتكِ ونقلها</h3></div>
          <p class="text-sm text-muted" style="margin-bottom:12px">بياناتكِ محفوظة بأمان على جهازكِ فقط. يمكنكِ تنزيل نسخة احتياطية أو استعادتها في أي وقت.</p>
          <div class="row-wrap">
            <button class="btn btn-outline btn-sm" id="btn-export-backup">${ic.download} تنزيل نسخة احتياطية</button>
            <label class="btn btn-soft btn-sm" style="cursor:pointer">
              ${ic.upload} استعادة نسخة
              <input type="file" accept=".json" id="input-import-backup" style="display:none" />
            </label>
            <button class="btn btn-gold btn-sm" id="btn-check-update-prof">${ic.refresh} فحص التحديثات</button>
          </div>
        </div>
      </div>
    `;
  },
  bind() {
    const st = window.MozaStore.state;
    document.querySelectorAll('[data-hobby]').forEach((b) => {
      b.addEventListener('click', () => {
        const hb = b.getAttribute('data-hobby');
        st.profile.hobbies = st.profile.hobbies || [];
        if (st.profile.hobbies.includes(hb)) {
          st.profile.hobbies = st.profile.hobbies.filter((x) => x !== hb);
          b.classList.remove('active');
        } else {
          st.profile.hobbies.push(hb);
          b.classList.add('active');
        }
        window.MozaStore.save();
      });
    });
    document.getElementById('btn-add-hobby-tag')?.addEventListener('click', () => {
      const inp = document.getElementById('custom-hobby-input');
      const v = inp.value.trim();
      if (!v) return;
      if (!st.profile.hobbies.includes(v)) st.profile.hobbies.push(v);
      window.MozaStore.save();
      window.MozaApp.rerender();
    });
    document.getElementById('pref-dark')?.addEventListener('change', () => window.MozaStore.toggleTheme());
    document.getElementById('pref-discreet')?.addEventListener('change', (e) => {
      st.prefs.discreetCycle = e.target.checked;
      window.MozaStore.save();
    });
    document.getElementById('pref-notif')?.addEventListener('change', async (e) => {
      if (e.target.checked) {
        const r = await window.MozaStore.requestNotifications();
        window.MozaUI.toast(r.ok ? 'تم تفعيل الإشعارات بنجاح' : 'يرجى السماح بالإشعارات من المتصفح');
        e.target.checked = r.ok;
      } else {
        st.prefs.notifications = false;
        window.MozaStore.save();
      }
    });
    document.getElementById('profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      st.profile.name = fd.get('name').trim() || 'مريم';
      st.profile.age = fd.get('age').trim();
      st.profile.study = fd.get('study').trim();
      st.profile.major = fd.get('major').trim();
      st.profile.prefTime = fd.get('prefTime');
      st.profile.bio = fd.get('bio').trim();
      st.prefs.currency = fd.get('currency');
      window.MozaStore.save();
      document.getElementById('sidebar-user-sub').textContent = `رفيقة ${st.profile.name} اليومية`;
      window.MozaUI.toast('تم حفظ بياناتكِ بنجاح يا ' + st.profile.name);
      window.MozaApp.rerender();
    });
    document.getElementById('btn-export-backup')?.addEventListener('click', () => {
      window.MozaStore.exportBackup();
      window.MozaUI.toast('تم تنزيل النسخة الاحتياطية');
    });
    document.getElementById('input-import-backup')?.addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        await window.MozaStore.importBackup(f);
        window.MozaUI.toast('تمت استعادة البيانات بنجاح!');
        window.MozaApp.rerender();
      } catch (_) {
        window.MozaUI.toast('الملف غير صالح للاستعادة');
      }
    });
    document.getElementById('btn-check-update-prof')?.addEventListener('click', async () => {
      const r = await window.MozaStore.checkRemoteVersion(false);
      if (r.updated) window.MozaUI.toast('يتوفر تحديث جديد! انظري الشريط العلوي');
      else if (r.offline) window.MozaUI.toast('لا يوجد اتصال الآن — التطبيق يعمل بدون إنترنت');
      else window.MozaUI.toast('لديكِ أحدث إصدار من موزة بالفعل');
    });
  }
};
