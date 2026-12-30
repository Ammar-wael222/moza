/* =========================================================
   صفحات التنظيم والحياة: الدراسة، الدورة والروتين، المصروفات، المشروعات
   ========================================================= */

window.MozaPages = window.MozaPages || {};

/* ---------------- 1. STUDY ORGANIZER ---------------- */
window.MozaPages.study = {
  tab: 'subjects',
  timerSec: 25 * 60,
  timerPreset: 25,
  timerRunning: false,
  timerInterval: null,

  fmt(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  },

  render() {
    const ic = window.MozaIcons;
    const tabs = [
      { id: 'subjects', label: 'المواد الدراسية' },
      { id: 'plan', label: 'الجدول والخطة' },
      { id: 'pomodoro', label: 'مؤقّت المذاكرة' },
      { id: 'exams', label: 'الامتحانات' }
    ];
    let body = '';
    if (this.tab === 'subjects') body = this.renderSubjects();
    else if (this.tab === 'plan') body = this.renderPlan();
    else if (this.tab === 'pomodoro') body = this.renderPomodoro();
    else body = this.renderExams();

    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>تنظيم الدراسة والامتحانات</h1>
            <p>رتّبي موادكِ وخططكِ ومواعيد اختباراتكِ بهدوء — فالعلم بالتنظيم والبركة.</p>
          </div>
        </div>
        <div class="tabs">
          ${tabs.map((t) => `<button class="tab-btn ${this.tab===t.id?'active':''}" data-stab="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${body}
      </div>
    `;
  },

  renderSubjects() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    return `
      <div class="stack">
        <div class="row-between">
          <span class="text-sm text-muted">عدد المواد: <strong>${st.study.subjects.length}</strong> · مذاكرة اليوم: <strong>${st.study.focusMinutesToday} دقيقة</strong></span>
          <button class="btn btn-primary btn-sm" id="btn-add-subject">${ic.plus} إضافة مادة</button>
        </div>
        <div class="grid grid-2">
          ${st.study.subjects.length ? st.study.subjects.map((sub) => `
            <div class="card stack-sm" style="border-top:4px solid ${esc(sub.color || '#0E4347')}">
              <div class="row-between">
                <div>
                  <h3 class="text-petrol fw-bold">${esc(sub.name)}</h3>
                  ${sub.teacher ? `<div class="text-xs text-soft">${esc(sub.teacher)}</div>` : ''}
                </div>
                <button class="icon-btn" style="width:32px;height:32px;color:var(--danger)" data-sub-del="${sub.id}">${ic.trash}</button>
              </div>
              <div class="row-between text-xs text-muted">
                <span>التقدّم في المنهج</span>
                <span class="fw-bold text-gold">${sub.progress}%</span>
              </div>
              <div class="progress"><span style="width:${sub.progress}%"></span></div>
              <div class="row-between" style="margin-top:4px">
                <input type="range" class="range" min="0" max="100" value="${sub.progress}" data-sub-prog="${sub.id}" style="flex:1" />
                <span class="text-xs text-brown">${sub.doneHours || 0}/${sub.targetHours || 10} س</span>
              </div>
              ${sub.notes ? `<p class="text-xs text-muted">${esc(sub.notes)}</p>` : ''}
            </div>
          `).join('') : `<div class="empty-state" style="grid-column:1/-1">أضيفي موادكِ الدراسية لتبدأي متابعة التقدّم والمذاكرة.</div>`}
        </div>
      </div>
    `;
  },

  renderPlan() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    return `
      <div class="stack">
        <div class="row-between">
          <span class="fw-bold text-brown">خطة المذاكرة الأسبوعية</span>
          <button class="btn btn-primary btn-sm" id="btn-add-slot">${ic.plus} إضافة جلسة</button>
        </div>
        <div class="stack-sm">
          ${st.study.schedule.length ? st.study.schedule.map((sc) => `
            <div class="item-row" style="align-items:center">
              <span class="badge badge-petrol">${esc(sc.day)}</span>
              <div style="flex:1;min-width:0">
                <div class="fw-bold text-sm">${esc(sc.subject)} ${sc.topic ? `— ${esc(sc.topic)}` : ''}</div>
                <div class="text-xs text-soft">${esc(sc.slot)}</div>
              </div>
              <button class="icon-btn" style="width:32px;height:32px;color:var(--danger)" data-slot-del="${sc.id}">${ic.trash}</button>
            </div>
          `).join('') : `<div class="empty-state">أضيفي جلسات مذاكرتكِ الأسبوعية بخطوات مريحة.</div>`}
        </div>
      </div>
    `;
  },

  renderPomodoro() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    return `
      <div class="card" style="text-align:center;padding:30px 20px">
        <div class="row-wrap" style="justify-content:center;margin-bottom:18px">
          ${[
            { m: 25, l: 'تركيز 25 د' },
            { m: 50, l: 'عميق 50 د' },
            { m: 15, l: 'خفيف 15 د' },
            { m: 5, l: 'استراحة 5 د' }
          ].map((p) => `<button class="chip ${this.timerPreset===p.m?'active':''}" data-preset="${p.m}">${p.l}</button>`).join('')}
        </div>
        <div class="tasbih-orb" style="cursor:default">
          <div class="tasbih-count" id="pomo-display" style="font-variant-numeric:tabular-nums">${this.fmt(this.timerSec)}</div>
          <div class="text-xs" style="opacity:.85;margin-top:6px">${this.timerRunning ? 'وقت التركيز الهادئ...' : 'جاهزة للبدء؟'}</div>
        </div>
        <div class="row-wrap" style="justify-content:center;margin-top:20px">
          <button class="btn btn-primary btn-lg" id="pomo-toggle">${this.timerRunning ? ic.pause : ic.play} ${this.timerRunning ? 'إيقاف مؤقت' : 'ابدئي الآن'}</button>
          <button class="btn btn-outline" id="pomo-reset">${ic.refresh} إعادة</button>
        </div>
        <div class="divider"></div>
        <div class="row-wrap" style="justify-content:center;gap:18px">
          <span class="badge badge-gold">دقائق اليوم: ${st.study.focusMinutesToday} د</span>
          <span class="badge badge-petrol">مجموع الجلسات: ${st.study.totalFocusSessions}</span>
        </div>
      </div>
    `;
  },

  renderExams() {
    const st = window.MozaStore.state;
    const tk = window.MozaStore.todayKey();
    const ic = window.MozaIcons;
    const sorted = [...st.study.exams].sort((a, b) => a.date.localeCompare(b.date));
    return `
      <div class="stack">
        <div class="row-between">
          <span class="fw-bold text-brown">جدول الامتحانات والعدّ التنازلي</span>
          <button class="btn btn-primary btn-sm" id="btn-add-exam">${ic.plus} إضافة امتحان</button>
        </div>
        <div class="grid grid-2">
          ${sorted.length ? sorted.map((ex) => {
            const diff = Math.ceil((new Date(ex.date) - new Date(tk)) / 86400000);
            const badgeCls = diff < 0 ? 'badge-brown' : diff <= 3 ? 'badge-rose' : diff <= 10 ? 'badge-warn' : 'badge-petrol';
            const badgeTxt = diff < 0 ? 'انتهى' : diff === 0 ? 'اليوم!' : `متبقي ${diff} يوم`;
            return `
              <div class="card stack-sm">
                <div class="row-between">
                  <span class="badge ${badgeCls}">${badgeTxt}</span>
                  <button class="icon-btn" style="width:30px;height:30px;color:var(--danger)" data-exam-del="${ex.id}">${ic.trash}</button>
                </div>
                <div class="fw-bold text-petrol">${esc(ex.title)}</div>
                <div class="text-xs text-muted">${esc(ex.subject)} · ${esc(ex.date)}</div>
                <div class="row-between text-xs"><span>الجاهزية</span><span class="fw-bold text-gold">${ex.ready || 0}%</span></div>
                <div class="progress"><span style="width:${ex.ready || 0}%"></span></div>
                ${ex.notes ? `<div class="text-xs text-soft">${esc(ex.notes)}</div>` : ''}
              </div>
            `;
          }).join('') : `<div class="empty-state" style="grid-column:1/-1">لا توجد امتحانات مسجلة حالياً — أضيفي مواعيدكِ لتستعدي بلا توتر.</div>`}
        </div>
      </div>
    `;
  },

  bind() {
    const st = window.MozaStore.state;
    document.querySelectorAll('[data-stab]').forEach((b) => b.addEventListener('click', () => {
      this.tab = b.getAttribute('data-stab'); window.MozaApp.rerender();
    }));
    document.getElementById('btn-add-subject')?.addEventListener('click', () => {
      window.MozaUI.openModal('إضافة مادة دراسية', `
        <form id="sub-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>اسم المادة</label><input class="input" name="name" required /></div>
          <div class="grid grid-2">
            <div class="field"><label>الأستاذ / الدكتورة</label><input class="input" name="teacher" /></div>
            <div class="field"><label>ساعات الهدف</label><input class="input" type="number" name="target" value="10" /></div>
          </div>
          <div class="field"><label>ملاحظات</label><input class="input" name="notes" /></div>
          <div class="field"><label>لون التمييز</label>
            <div class="row-wrap">
              ${['#0E4347','#724326','#C89B5E','#2C6E58','#9E5661'].map((c,i) => `
                <label style="cursor:pointer"><input type="radio" name="color" value="${c}" ${i===0?'checked':''} /> <span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${c};vertical-align:middle"></span></label>
              `).join('')}
            </div>
          </div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">حفظ المادة</button></div>
        </form>
      `);
      document.getElementById('sub-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        st.study.subjects.push({
          id: window.MozaStore.uid('s'), name: fd.get('name').trim(),
          teacher: fd.get('teacher').trim(), targetHours: Number(fd.get('target')) || 10,
          doneHours: 0, progress: 0, color: fd.get('color') || '#0E4347', notes: fd.get('notes').trim()
        });
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    });
    document.querySelectorAll('[data-sub-prog]').forEach((inp) => inp.addEventListener('change', () => {
      const s = st.study.subjects.find((x) => x.id === inp.getAttribute('data-sub-prog'));
      if (s) { s.progress = Number(inp.value); window.MozaStore.save(); window.MozaApp.rerender(); }
    }));
    document.querySelectorAll('[data-sub-del]').forEach((b) => b.addEventListener('click', () => {
      st.study.subjects = st.study.subjects.filter((x) => x.id !== b.getAttribute('data-sub-del'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));

    document.getElementById('btn-add-slot')?.addEventListener('click', () => {
      window.MozaUI.openModal('إضافة جلسة للمخطط الأسبوعي', `
        <form id="slot-form" class="stack-sm" style="gap:12px">
          <div class="grid grid-2">
            <div class="field"><label>اليوم</label><select class="select" name="day">${['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map((d)=>`<option>${d}</option>`).join('')}</select></div>
            <div class="field"><label>الوقت</label><input class="input" name="slot" placeholder="مثال: 05:00 مساءً" required /></div>
          </div>
          <div class="field"><label>المادة</label><input class="input" name="subject" required /></div>
          <div class="field"><label>الموضوع</label><input class="input" name="topic" /></div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">إضافة</button></div>
        </form>
      `);
      document.getElementById('slot-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        st.study.schedule.push({ id: window.MozaStore.uid('sc'), day: fd.get('day'), slot: fd.get('slot'), subject: fd.get('subject'), topic: fd.get('topic') });
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    });
    document.querySelectorAll('[data-slot-del]').forEach((b) => b.addEventListener('click', () => {
      st.study.schedule = st.study.schedule.filter((x) => x.id !== b.getAttribute('data-slot-del'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));

    // Pomodoro
    document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
      clearInterval(this.timerInterval); this.timerRunning = false;
      this.timerPreset = Number(b.getAttribute('data-preset'));
      this.timerSec = this.timerPreset * 60;
      window.MozaApp.rerender();
    }));
    document.getElementById('pomo-toggle')?.addEventListener('click', () => {
      if (this.timerRunning) {
        clearInterval(this.timerInterval); this.timerRunning = false;
      } else {
        this.timerRunning = true;
        this.timerInterval = setInterval(() => {
          if (this.timerSec > 0) {
            this.timerSec--;
            const el = document.getElementById('pomo-display');
            if (el) el.textContent = this.fmt(this.timerSec);
          } else {
            clearInterval(this.timerInterval); this.timerRunning = false;
            if (this.timerPreset >= 15) {
              st.study.focusMinutesToday += this.timerPreset;
              st.study.totalFocusSessions += 1;
              window.MozaStore.save();
            }
            window.MozaStore.sendNotification('انتهت جلسة المذاكرة', 'أحسنتِ يا مريم! خذي استراحة لطيفة الآن.', 'study');
            window.MozaUI.toast('أحسنتِ! انتهت جلسة المذاكرة بنجاح');
            this.timerSec = this.timerPreset * 60;
            window.MozaApp.rerender();
          }
        }, 1000);
      }
      window.MozaApp.rerender();
    });
    document.getElementById('pomo-reset')?.addEventListener('click', () => {
      clearInterval(this.timerInterval); this.timerRunning = false;
      this.timerSec = this.timerPreset * 60;
      window.MozaApp.rerender();
    });

    // Exams
    document.getElementById('btn-add-exam')?.addEventListener('click', () => {
      window.MozaUI.openModal('إضافة امتحان جديد', `
        <form id="exam-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>اسم الامتحان</label><input class="input" name="title" required placeholder="مثال: نهائي الكيمياء" /></div>
          <div class="grid grid-2">
            <div class="field"><label>المادة</label><input class="input" name="subject" required /></div>
            <div class="field"><label>التاريخ</label><input class="input" type="date" name="date" required value="${window.MozaStore.todayKey(7)}" /></div>
          </div>
          <div class="field"><label>نسبة الجاهزية %</label><input class="input" type="number" min="0" max="100" name="ready" value="20" /></div>
          <div class="field"><label>ملاحظات</label><input class="input" name="notes" /></div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">حفظ</button></div>
        </form>
      `);
      document.getElementById('exam-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        st.study.exams.push({ id: window.MozaStore.uid('ex'), title: fd.get('title'), subject: fd.get('subject'), date: fd.get('date'), ready: Number(fd.get('ready')) || 0, notes: fd.get('notes') });
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    });
    document.querySelectorAll('[data-exam-del]').forEach((b) => b.addEventListener('click', () => {
      st.study.exams = st.study.exams.filter((x) => x.id !== b.getAttribute('data-exam-del'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
  }
};

/* ---------------- 2. CYCLE TRACKER, ROUTINE & HYGIENE ---------------- */
window.MozaPages.cycle = {
  tab: 'cycle',
  getCycleInfo() {
    const c = window.MozaStore.state.cycle;
    const len = Number(c.cycleLength) || 28;
    const pLen = Number(c.periodLength) || 5;
    const start = new Date(c.lastStart + 'T00:00:00');
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const rawDiff = Math.floor((now - start) / 86400000);
    const dayInCycle = ((rawDiff % len) + len) % len + 1;
    const daysUntilNext = len - dayInCycle + 1;
    const nextDate = new Date(now.getTime() + daysUntilNext * 86400000);
    let phase = 'luteal';
    if (dayInCycle <= pLen) phase = 'period';
    else if (dayInCycle <= 13) phase = 'follicular';
    else if (dayInCycle <= 16) phase = 'ovulation';
    return { dayInCycle, daysUntilNext, nextDate, phase, len, pLen, start };
  },
  render() {
    const ic = window.MozaIcons;
    const tabs = [
      { id: 'cycle', label: 'متابعة الدورة' },
      { id: 'routine', label: 'الروتين اليومي' },
      { id: 'hygiene', label: 'النظافة والعناية' }
    ];
    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>دورتي، الروتين والعناية</h1>
            <p>اهتمي بصحتكِ وأنوثتكِ وراحتكِ اليومية بكل لطف وخصوصية.</p>
          </div>
          <button class="btn btn-sm btn-outline" id="btn-discreet-toggle">${ic.shield} ${window.MozaStore.state.prefs.discreetCycle ? 'إظهار التواريخ' : 'إخفاء للخصوصية'}</button>
        </div>
        <div class="tabs">
          ${tabs.map((t) => `<button class="tab-btn ${this.tab===t.id?'active':''}" data-cytab="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${this.tab === 'cycle' ? this.renderCycle() : this.tab === 'routine' ? this.renderRoutine() : this.renderHygiene()}
      </div>
    `;
  },
  renderCycle() {
    const st = window.MozaStore.state;
    const tk = window.MozaStore.todayKey();
    const ic = window.MozaIcons;
    const info = this.getCycleInfo();
    const tip = window.MOZA_DATA.cycleTips[info.phase];
    const hidden = st.prefs.discreetCycle;
    const moodToday = (st.cycle.moods && st.cycle.moods[tk]) || { mood: '', symptoms: [], note: '' };
    const moodsList = ['هادئة', 'نشيطة', 'ممتنة', 'متعبة', 'حساسة', 'قلقة'];
    const sympList = ['مغص خفيف', 'صداع', 'انتفاخ', 'رغبة بالراحة', 'ألم ظهر', 'طبيعي جداً'];

    // Build simple 30-day cycle calendar view starting from current month
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth();
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDow; i++) cells.push(`<div></div>`);
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(y, m, d);
      const diff = Math.floor((dt - info.start) / 86400000);
      const cDay = ((diff % info.len) + info.len) % info.len + 1;
      let cls = 'cal-day';
      if (!hidden) {
        if (cDay <= info.pLen) cls += diff >= 0 && diff < info.pLen ? ' period' : ' predicted';
        else if (cDay >= 12 && cDay <= 16) cls += ' fertile';
      }
      if (d === now.getDate()) cls += ' today';
      cells.push(`<div class="${cls}">${d}</div>`);
    }

    return `
      <div class="grid grid-2">
        <div class="card stack" style="text-align:center">
          <div class="phase-ring" style="border-color:${tip.color}">
            <div class="text-xs text-soft">${hidden ? 'وضع الخصوصية' : `اليوم ${info.dayInCycle} من ${info.len}`}</div>
            <div class="fw-bold" style="color:${tip.color};font-size:1.15rem;padding:0 8px">${hidden ? 'محمي' : tip.title.split('(')[0]}</div>
            <div class="text-xs text-muted">${hidden ? 'اضغطي إظهار' : `القادمة بعد ${info.daysUntilNext} يوم`}</div>
          </div>
          <div class="card-soft" style="text-align:right">
            <div class="fw-bold text-sm" style="color:${tip.color}">${esc(tip.title)}</div>
            <p class="text-sm text-muted" style="margin-top:4px">${esc(tip.desc)}</p>
            <div class="divider"></div>
            <p class="text-xs text-brown">${esc(tip.worship)}</p>
          </div>
          <div class="row-wrap" style="justify-content:center">
            <button class="btn btn-primary btn-sm" id="btn-log-period-today">${ic.heart} تسجيل بداية الدورة اليوم</button>
            <button class="btn btn-outline btn-sm" id="btn-cycle-settings">تعديل البيانات</button>
          </div>
        </div>

        <div class="stack">
          <div class="card">
            <div class="section-title">
              <h3>تقويم الشهر</h3>
              ${!hidden ? `<span class="text-xs text-rose">الوردي: حيض · البترولي: إباضة</span>` : ''}
            </div>
            <div class="cycle-cal">
              ${['ح','ن','ث','ر','خ','ج','س'].map((h) => `<div class="cal-head">${h}</div>`).join('')}
              ${cells.join('')}
            </div>
          </div>

          <div class="card stack-sm">
            <div class="fw-bold text-brown">مزاجكِ وأعراضكِ اليوم</div>
            <div class="row-wrap">
              ${moodsList.map((md) => `<button class="chip ${moodToday.mood===md?'active':''}" data-mood="${md}">${md}</button>`).join('')}
            </div>
            <div class="text-xs text-soft" style="margin-top:4px">الأعراض</div>
            <div class="row-wrap">
              ${sympList.map((sy) => `<button class="chip ${(moodToday.symptoms||[]).includes(sy)?'active':''}" data-symp="${sy}">${sy}</button>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  },
  renderRoutine() {
    const c = window.MozaStore.state.cycle;
    const tk = window.MozaStore.todayKey();
    const ic = window.MozaIcons;
    const listBlock = (title, key, arr) => `
      <div class="card stack-sm">
        <div class="row-between">
          <h3 class="fw-bold text-petrol">${title}</h3>
          <button class="btn btn-sm btn-soft" data-add-rt="${key}">${ic.plus} إضافة</button>
        </div>
        ${arr.map((it) => {
          const isDone = !!(it.done && it.done[tk]);
          return `
            <div class="item-row ${isDone?'done':''}" style="align-items:center">
              <button class="check-btn ${isDone?'checked':''}" data-rt-toggle="${key}|${it.id}">${ic.check}</button>
              <span class="item-title text-sm fw-bold" style="flex:1">${esc(it.text)}</span>
              <button class="icon-btn" style="width:28px;height:28px;color:var(--danger)" data-rt-del="${key}|${it.id}">${ic.trash}</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    return `<div class="grid grid-2">${listBlock('روتين الصباح اللطيف', 'routineMorning', c.routineMorning)}${listBlock('روتين المساء والنوم', 'routineEvening', c.routineEvening)}</div>`;
  },
  renderHygiene() {
    const c = window.MozaStore.state.cycle;
    const tk = window.MozaStore.todayKey();
    const ic = window.MozaIcons;
    return `
      <div class="card stack-sm">
        <div class="row-between">
          <div><h3 class="fw-bold text-petrol">النظافة العامة والعناية الشخصية</h3><p class="text-xs text-muted">«النظافة من الإيمان» — خطوات أسبوعية ويومية تمنحكِ انتعاشاً وثقة.</p></div>
          <button class="btn btn-sm btn-soft" data-add-rt="routineHygiene">${ic.plus} إضافة بند</button>
        </div>
        ${c.routineHygiene.map((it) => {
          const isDone = !!(it.done && it.done[tk]);
          return `
            <div class="item-row ${isDone?'done':''}" style="align-items:center">
              <button class="check-btn ${isDone?'checked':''}" data-rt-toggle="routineHygiene|${it.id}">${ic.check}</button>
              <span class="item-title text-sm fw-bold" style="flex:1">${esc(it.text)}</span>
              <button class="icon-btn" style="width:28px;height:28px;color:var(--danger)" data-rt-del="routineHygiene|${it.id}">${ic.trash}</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },
  bind() {
    const st = window.MozaStore.state;
    const tk = window.MozaStore.todayKey();
    document.querySelectorAll('[data-cytab]').forEach((b) => b.addEventListener('click', () => { this.tab = b.getAttribute('data-cytab'); window.MozaApp.rerender(); }));
    document.getElementById('btn-discreet-toggle')?.addEventListener('click', () => {
      st.prefs.discreetCycle = !st.prefs.discreetCycle; window.MozaStore.save(); window.MozaApp.rerender();
    });
    document.getElementById('btn-log-period-today')?.addEventListener('click', () => {
      st.cycle.history.unshift(st.cycle.lastStart);
      st.cycle.lastStart = tk;
      window.MozaStore.save();
      window.MozaUI.toast('تم تسجيل بداية الدورة اليوم — اعتني بنفسكِ بدفء وراحة');
      window.MozaApp.rerender();
    });
    document.getElementById('btn-cycle-settings')?.addEventListener('click', () => {
      window.MozaUI.openModal('إعدادات متابعة الدورة', `
        <form id="cy-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>تاريخ بداية آخر دورة</label><input class="input" type="date" name="lastStart" value="${esc(st.cycle.lastStart)}" required /></div>
          <div class="grid grid-2">
            <div class="field"><label>طول الدورة المعتاد (أيام)</label><input class="input" type="number" min="20" max="45" name="cycleLength" value="${st.cycle.cycleLength}" /></div>
            <div class="field"><label>مدة الدورة (أيام)</label><input class="input" type="number" min="2" max="12" name="periodLength" value="${st.cycle.periodLength}" /></div>
          </div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">حفظ</button></div>
        </form>
      `);
      document.getElementById('cy-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        st.cycle.lastStart = fd.get('lastStart');
        st.cycle.cycleLength = Number(fd.get('cycleLength')) || 28;
        st.cycle.periodLength = Number(fd.get('periodLength')) || 5;
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    });
    document.querySelectorAll('[data-mood]').forEach((b) => b.addEventListener('click', () => {
      st.cycle.moods[tk] = st.cycle.moods[tk] || { mood: '', symptoms: [], note: '' };
      st.cycle.moods[tk].mood = b.getAttribute('data-mood');
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-symp]').forEach((b) => b.addEventListener('click', () => {
      st.cycle.moods[tk] = st.cycle.moods[tk] || { mood: '', symptoms: [], note: '' };
      const s = b.getAttribute('data-symp');
      const arr = st.cycle.moods[tk].symptoms || [];
      st.cycle.moods[tk].symptoms = arr.includes(s) ? arr.filter((x) => x !== s) : [...arr, s];
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-rt-toggle]').forEach((b) => b.addEventListener('click', () => {
      const [key, id] = b.getAttribute('data-rt-toggle').split('|');
      const item = st.cycle[key].find((x) => x.id === id);
      if (item) { item.done = item.done || {}; item.done[tk] = !item.done[tk]; window.MozaStore.save(); window.MozaApp.rerender(); }
    }));
    document.querySelectorAll('[data-rt-del]').forEach((b) => b.addEventListener('click', () => {
      const [key, id] = b.getAttribute('data-rt-del').split('|');
      st.cycle[key] = st.cycle[key].filter((x) => x.id !== id);
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-add-rt]').forEach((b) => b.addEventListener('click', () => {
      const key = b.getAttribute('data-add-rt');
      window.MozaUI.openModal('إضافة خطوة روتين جديدة', `
        <form id="rt-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>اسم الخطوة</label><input class="input" name="text" required /></div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">إضافة</button></div>
        </form>
      `);
      document.getElementById('rt-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const text = new FormData(e.target).get('text').trim();
        if (text) st.cycle[key].push({ id: window.MozaStore.uid('r'), text, done: {} });
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    }));
  }
};

/* ---------------- 3. EXPENSES TRACKER ---------------- */
window.MozaPages.expenses = {
  filterCat: 'الكل',
  render() {
    const st = window.MozaStore.state;
    const cur = st.prefs.currency || 'ج.م';
    const ic = window.MozaIcons;
    const inc = st.expenses.filter((e) => e.type === 'income').reduce((s, e) => s + Number(e.amount || 0), 0);
    const expList = st.expenses.filter((e) => e.type === 'expense');
    const exp = expList.reduce((s, e) => s + Number(e.amount || 0), 0);
    const bal = inc - exp;

    const cats = ['دراسة', 'شخصي', 'مشاريع'];
    const catColors = { 'دراسة': '#0E4347', 'شخصي': '#C89B5E', 'مشاريع': '#724326' };
    const byCat = cats.map((c) => ({
      name: c,
      color: catColors[c],
      val: expList.filter((e) => e.category === c).reduce((s, e) => s + Number(e.amount || 0), 0)
    }));

    // Build crisp SVG donut chart
    const total = exp || 1;
    let offset = 0;
    const R = 42, C = 2 * Math.PI * R;
    const slices = byCat.map((s) => {
      const len = (s.val / total) * C;
      const el = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${s.color}" stroke-width="16" stroke-dasharray="${len} ${C}" stroke-dashoffset="${-offset}" />`;
      offset += len;
      return el;
    }).join('');

    const shown = st.expenses.filter((e) => this.filterCat === 'الكل' || e.category === this.filterCat);

    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>متابعة المصروفات والميزانية</h1>
            <p>تابعي مصروفاتكِ الدراسية والشخصية والمشاريع بكل وعي ووضوح.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-outline btn-sm" id="btn-export-csv">${ic.download} تصدير CSV</button>
            <button class="btn btn-primary" id="btn-add-exp">${ic.plus} إضافة عملية</button>
          </div>
        </div>

        <div class="grid grid-3">
          <div class="card-petrol">
            <div class="text-xs" style="opacity:.8">المتبقي حالياً</div>
            <div style="font-size:1.75rem;font-weight:800;color:var(--gold-400)">${bal.toLocaleString()} ${cur}</div>
          </div>
          <div class="card">
            <div class="text-xs text-muted">إجمالي الدخل / المصروف</div>
            <div class="stat-val" style="color:var(--success)">${inc.toLocaleString()} ${cur}</div>
          </div>
          <div class="card">
            <div class="text-xs text-muted">إجمالي المصروفات</div>
            <div class="stat-val" style="color:var(--rose)">${exp.toLocaleString()} ${cur}</div>
          </div>
        </div>

        <div class="grid grid-2">
          <div class="card row" style="gap:20px;flex-wrap:wrap;justify-content:center">
            <div style="position:relative;width:120px;height:120px">
              <svg viewBox="0 0 120 120" style="width:100%;height:100%;transform:rotate(-90deg)">
                <circle cx="60" cy="60" r="${R}" fill="none" stroke="rgba(158,115,57,0.14)" stroke-width="16" />
                ${exp > 0 ? slices : ''}
              </svg>
              <div class="ring-center text-xs fw-bold text-brown">التوزيع</div>
            </div>
            <div class="stack-sm" style="min-width:160px;flex:1">
              ${byCat.map((c) => `
                <div class="row-between">
                  <span class="row" style="gap:8px"><i style="width:10px;height:10px;border-radius:50%;background:${c.color};display:inline-block"></i><strong class="text-sm">${c.name}</strong></span>
                  <span class="text-sm text-muted">${c.val.toLocaleString()} ${cur}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card stack-sm">
            <div class="row-wrap">
              ${['الكل','دراسة','شخصي','مشاريع'].map((c) => `<button class="chip ${this.filterCat===c?'active':''}" data-efilt="${c}">${c}</button>`).join('')}
            </div>
            <div class="stack-sm" style="max-height:260px;overflow-y:auto">
              ${shown.length ? shown.map((e) => `
                <div class="item-row" style="align-items:center;padding:10px 12px">
                  <div style="flex:1;min-width:0">
                    <div class="fw-bold text-sm">${esc(e.title)}</div>
                    <div class="text-xs text-soft">${esc(e.category)} · ${esc(e.date)}</div>
                  </div>
                  <span class="fw-bold text-sm" style="color:${e.type==='income'?'var(--success)':'var(--rose)'}">${e.type==='income'?'+':'-'}${Number(e.amount).toLocaleString()} ${cur}</span>
                  <button class="icon-btn" style="width:28px;height:28px;color:var(--danger)" data-exp-del="${e.id}">${ic.trash}</button>
                </div>
              `).join('') : `<div class="empty-state">لا توجد عمليات في هذا التصنيف.</div>`}
            </div>
          </div>
        </div>
      </div>
    `;
  },
  bind() {
    const st = window.MozaStore.state;
    document.querySelectorAll('[data-efilt]').forEach((b) => b.addEventListener('click', () => { this.filterCat = b.getAttribute('data-efilt'); window.MozaApp.rerender(); }));
    document.getElementById('btn-add-exp')?.addEventListener('click', () => {
      window.MozaUI.openModal('إضافة مصروف أو دخل جديد', `
        <form id="exp-form" class="stack-sm" style="gap:12px">
          <div class="grid grid-2">
            <div class="field"><label>النوع</label><select class="select" name="type"><option value="expense">مصروف</option><option value="income">دخل / مصروف شهري</option></select></div>
            <div class="field"><label>الفئة</label><select class="select" name="category"><option>دراسة</option><option>شخصي</option><option>مشاريع</option></select></div>
          </div>
          <div class="field"><label>الوصف</label><input class="input" name="title" required placeholder="مثال: كتب جامعية" /></div>
          <div class="grid grid-2">
            <div class="field"><label>المبلغ</label><input class="input" type="number" step="0.01" min="0" name="amount" required /></div>
            <div class="field"><label>التاريخ</label><input class="input" type="date" name="date" value="${window.MozaStore.todayKey()}" /></div>
          </div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">حفظ العملية</button></div>
        </form>
      `);
      document.getElementById('exp-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        st.expenses.unshift({
          id: window.MozaStore.uid('e'), type: fd.get('type'), category: fd.get('category'),
          title: fd.get('title').trim(), amount: Number(fd.get('amount')) || 0, date: fd.get('date')
        });
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    });
    document.querySelectorAll('[data-exp-del]').forEach((b) => b.addEventListener('click', () => {
      st.expenses = st.expenses.filter((x) => x.id !== b.getAttribute('data-exp-del'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.getElementById('btn-export-csv')?.addEventListener('click', () => {
      const rows = [['النوع','الفئة','الوصف','المبلغ','التاريخ'], ...st.expenses.map((e) => [e.type==='income'?'دخل':'مصروف', e.category, e.title, e.amount, e.date])];
      const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = `moza-expenses-${window.MozaStore.todayKey()}.csv`;
      a.click();
    });
  }
};

/* ---------------- 4. PROJECTS & IDEAS VAULT ---------------- */
window.MozaPages.projects = {
  tab: 'projects',
  render() {
    const ic = window.MozaIcons;
    const tabs = [
      { id: 'projects', label: 'المشروعات الشخصية' },
      { id: 'ideas', label: 'بنك الأفكار والمخططات' }
    ];
    return `
      <div class="stack">
        <div class="page-head">
          <div>
            <h1>المشروعات والأفكار</h1>
            <p>حوّلي أفكاركِ الجميلة ومخططاتكِ إلى مشاريع واقعية ذات أثر.</p>
          </div>
          <button class="btn btn-primary" id="btn-add-proj-item">${ic.plus} ${this.tab==='projects'?'مشروع جديد':'فكرة جديدة'}</button>
        </div>
        <div class="tabs">
          ${tabs.map((t) => `<button class="tab-btn ${this.tab===t.id?'active':''}" data-ptab="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${this.tab === 'projects' ? this.renderProjects() : this.renderIdeas()}
      </div>
    `;
  },
  renderProjects() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    const sBadge = { 'فكرة': 'badge-gold', 'تخطيط': 'badge-brown', 'قيد التنفيذ': 'badge-petrol', 'مكتمل': 'badge-success' };
    return `
      <div class="grid grid-2">
        ${st.projects.length ? st.projects.map((p) => {
          const total = (p.tasks || []).length;
          const done = (p.tasks || []).filter((t) => t.done).length;
          const pct = total ? Math.round((done / total) * 100) : (p.progress || 0);
          return `
            <div class="card stack-sm">
              <div class="row-between">
                <span class="badge ${sBadge[p.status] || 'badge-gold'}">${esc(p.status)}</span>
                <button class="icon-btn" style="width:30px;height:30px;color:var(--danger)" data-proj-del="${p.id}">${ic.trash}</button>
              </div>
              <h3 class="text-petrol fw-bold">${esc(p.title)}</h3>
              <p class="text-sm text-muted">${esc(p.desc || '')}</p>
              <div class="row-between text-xs"><span>الإنجاز</span><span class="fw-bold text-gold">${pct}%</span></div>
              <div class="progress"><span style="width:${pct}%"></span></div>
              <div class="stack-sm" style="margin-top:4px">
                ${(p.tasks || []).map((tk) => `
                  <button class="item-row ${tk.done?'done':''}" data-ptask-toggle="${p.id}|${tk.id}" style="padding:8px 10px;width:100%;text-align:right;align-items:center">
                    <span class="check-btn ${tk.done?'checked':''}" style="width:20px;height:20px;border-radius:6px">${ic.check}</span>
                    <span class="item-title text-xs fw-bold" style="flex:1">${esc(tk.text)}</span>
                  </button>
                `).join('')}
              </div>
              <button class="btn btn-sm btn-soft" data-ptask-add="${p.id}">${ic.plus} إضافة خطوة</button>
            </div>
          `;
        }).join('') : `<div class="empty-state" style="grid-column:1/-1">ابدئي أول مشروع شخصي لكِ اليوم!</div>`}
      </div>
    `;
  },
  renderIdeas() {
    const st = window.MozaStore.state;
    const ic = window.MozaIcons;
    return `
      <div class="grid grid-2">
        ${st.ideas.length ? st.ideas.map((id) => `
          <div class="card-gold stack-sm">
            <div class="row-between">
              <span class="badge badge-petrol">${esc(id.category || 'فكرة')}</span>
              <button class="icon-btn" style="width:30px;height:30px;color:var(--danger)" data-idea-del="${id.id}">${ic.trash}</button>
            </div>
            <h3 class="text-brown fw-bold">${esc(id.title)}</h3>
            <p class="text-sm text-muted">${esc(id.note || '')}</p>
            <button class="btn btn-sm btn-outline" data-idea-promote="${id.id}">تحويل إلى مشروع</button>
          </div>
        `).join('') : `<div class="empty-state" style="grid-column:1/-1">دوّني هنا كل فكرة أو مقترح يخطر ببالكِ حتى لا يضيع.</div>`}
      </div>
    `;
  },
  bind() {
    const st = window.MozaStore.state;
    document.querySelectorAll('[data-ptab]').forEach((b) => b.addEventListener('click', () => { this.tab = b.getAttribute('data-ptab'); window.MozaApp.rerender(); }));
    document.getElementById('btn-add-proj-item')?.addEventListener('click', () => {
      if (this.tab === 'projects') {
        window.MozaUI.openModal('مشروع شخصي جديد', `
          <form id="proj-form" class="stack-sm" style="gap:12px">
            <div class="field"><label>اسم المشروع</label><input class="input" name="title" required /></div>
            <div class="field"><label>الحالة</label><select class="select" name="status"><option>فكرة</option><option>تخطيط</option><option>قيد التنفيذ</option><option>مكتمل</option></select></div>
            <div class="field"><label>وصف مختصر</label><textarea class="textarea" name="desc"></textarea></div>
            <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">إنشاء المشروع</button></div>
          </form>
        `);
        document.getElementById('proj-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          st.projects.unshift({ id: window.MozaStore.uid('p'), title: fd.get('title'), status: fd.get('status'), desc: fd.get('desc'), tasks: [] });
          window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
        });
      } else {
        window.MozaUI.openModal('فكرة أو مقترح جديد', `
          <form id="idea-form" class="stack-sm" style="gap:12px">
            <div class="field"><label>عنوان الفكرة</label><input class="input" name="title" required /></div>
            <div class="field"><label>المجال</label><input class="input" name="category" placeholder="مثال: تعلم، محتوى، دراسة..." /></div>
            <div class="field"><label>التفاصيل</label><textarea class="textarea" name="note"></textarea></div>
            <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">حفظ الفكرة</button></div>
          </form>
        `);
        document.getElementById('idea-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          st.ideas.unshift({ id: window.MozaStore.uid('id'), title: fd.get('title'), category: fd.get('category') || 'فكرة', note: fd.get('note') });
          window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
        });
      }
    });
    document.querySelectorAll('[data-proj-del]').forEach((b) => b.addEventListener('click', () => {
      st.projects = st.projects.filter((x) => x.id !== b.getAttribute('data-proj-del'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-ptask-toggle]').forEach((b) => b.addEventListener('click', () => {
      const [pid, tid] = b.getAttribute('data-ptask-toggle').split('|');
      const p = st.projects.find((x) => x.id === pid);
      const t = p && p.tasks.find((x) => x.id === tid);
      if (t) { t.done = !t.done; window.MozaStore.save(); window.MozaApp.rerender(); }
    }));
    document.querySelectorAll('[data-ptask-add]').forEach((b) => b.addEventListener('click', () => {
      const pid = b.getAttribute('data-ptask-add');
      window.MozaUI.openModal('إضافة خطوة للمشروع', `
        <form id="pt-form" class="stack-sm" style="gap:12px">
          <div class="field"><label>الخطوة</label><input class="input" name="text" required /></div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">إضافة</button></div>
        </form>
      `);
      document.getElementById('pt-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const p = st.projects.find((x) => x.id === pid);
        if (p) { p.tasks = p.tasks || []; p.tasks.push({ id: window.MozaStore.uid('pt'), text: new FormData(e.target).get('text'), done: false }); }
        window.MozaStore.save(); window.MozaUI.closeModal(); window.MozaApp.rerender();
      });
    }));
    document.querySelectorAll('[data-idea-del]').forEach((b) => b.addEventListener('click', () => {
      st.ideas = st.ideas.filter((x) => x.id !== b.getAttribute('data-idea-del'));
      window.MozaStore.save(); window.MozaApp.rerender();
    }));
    document.querySelectorAll('[data-idea-promote]').forEach((b) => b.addEventListener('click', () => {
      const id = b.getAttribute('data-idea-promote');
      const item = st.ideas.find((x) => x.id === id);
      if (item) {
        st.projects.unshift({ id: window.MozaStore.uid('p'), title: item.title, status: 'تخطيط', desc: item.note, tasks: [] });
        st.ideas = st.ideas.filter((x) => x.id !== id);
        this.tab = 'projects';
        window.MozaStore.save();
        window.MozaUI.toast('تم تحويل الفكرة إلى مشروع جديد!');
        window.MozaApp.rerender();
      }
    }));
  }
};
