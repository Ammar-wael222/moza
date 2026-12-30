/* =========================================================
   مخزن البيانات المحلي، الإشعارات، والتحديثات الحية لموزة
   ========================================================= */

const MOZA_STORAGE_KEY = 'moza_state_v1';
const MOZA_APP_VERSION = '1.0.0';

function todayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultState() {
  const tk = todayKey();
  return {
    profile: {
      name: 'مريم',
      age: '',
      study: '',
      major: '',
      hobbies: ['القراءة', 'التدوين', 'تعلم اللغات'],
      bio: 'أسعى لأن أكون نسخة أهدأ وأقوى وأقرب إلى الله كل يوم.',
      prefTime: 'صباحاً',
      tone: 'لطيف ومحفّز'
    },
    prefs: {
      theme: 'light',
      quranSize: 27,
      reciter: 'maher',
      discreetCycle: false,
      notifications: false,
      currency: 'ج.م',
      monthlyBudget: 1500
    },
    tasks: [
      { id: 't1', title: 'قراءة أذكار الصباح والورد اليومي', period: 'day', category: 'عبادة', priority: 'high', time: '07:00', date: tk, done: false, notify: true },
      { id: 't2', title: 'مراجعة محاضرة واحدة وتلخيص نقاطها', period: 'day', category: 'دراسة', priority: 'high', time: '10:30', date: tk, done: false, notify: true },
      { id: 't3', title: 'مشي أو تمدد خفيف لمدة 20 دقيقة', period: 'day', category: 'صحة', priority: 'med', time: '17:30', date: tk, done: false, notify: false },
      { id: 't4', title: 'ترتيب خطة الأسبوع ومراجعة الأولويات', period: 'week', category: 'شخصي', priority: 'med', time: '', date: tk, done: false, notify: false },
      { id: 't5', title: 'إنهاء قراءة كتاب واحد هذا الشهر', period: 'month', category: 'شخصي', priority: 'med', time: '', date: tk, done: false, notify: false },
      { id: 't6', title: 'ختم القرآن الكريم وحفظ جزء جديد', period: 'year', category: 'عبادة', priority: 'high', time: '', date: tk, done: false, notify: false }
    ],
    habits: [
      { id: 'h1', name: 'القراءة اليومية (20 دقيقة)', icon: 'bookOpen', color: '#0E4347', days: {} },
      { id: 'h2', name: 'الاستماع المفيد (قرآن / بودكاست)', icon: 'headphones', color: '#724326', days: {} },
      { id: 'h3', name: 'الرياضة أو المشي اليومي', icon: 'activity', color: '#2C6E58', days: {} },
      { id: 'h4', name: 'شرب 8 أكواب ماء', icon: 'droplet', color: '#1F7278', days: {} },
      { id: 'h5', name: 'تدوين الامتنان واليوميات', icon: 'feather', color: '#B28342', days: {} }
    ],
    worship: {
      prayers: {}, // { 'YYYY-MM-DD': { fajr: true, dhuhr: false, ... } }
      sunnah: {},  // { 'YYYY-MM-DD': { duha: false, rawatib: false, witr: false, qiyam: false } }
      adhkarDone: {}, // { 'YYYY-MM-DD': { morning: false, evening: false, afterPrayer: false, sleep: false } }
      tasbihCount: 0,
      tasbihTarget: 33,
      tasbihPhrase: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      wirdDailyPages: 4,
      wirdCurrentPage: 1,
      wirdLastSurah: 1,
      wirdLastAyah: 1,
      wirdLog: {}, // { 'YYYY-MM-DD': true }
      favFaithCards: []
    },
    cycle: {
      lastStart: todayKey(-12),
      cycleLength: 28,
      periodLength: 5,
      history: [],
      moods: {}, // { 'YYYY-MM-DD': { mood: 'هادئة', symptoms: ['تعب خفيف'], note: '' } }
      routineMorning: [
        { id: 'rm1', text: 'غسل الوجه بالماء الفاتر والغسول اللطيف', done: {} },
        { id: 'rm2', text: 'تنظيف الأسنان والعناية بالفم', done: {} },
        { id: 'rm3', text: 'ترطيب البشرة وواقي الشمس', done: {} },
        { id: 'rm4', text: 'ترتيب السرير وتهوية الغرفة', done: {} }
      ],
      routineEvening: [
        { id: 're1', text: 'إزالة الشوائب وتنظيف البشرة مساءً', done: {} },
        { id: 're2', text: 'استحمام دافئ مريح وعناية بالجسد', done: {} },
        { id: 're3', text: 'ترطيب اليدين والوجه قبل النوم', done: {} },
        { id: 're4', text: 'تجهيز ملابس وأغراض الغد بهدوء', done: {} }
      ],
      routineHygiene: [
        { id: 'rh1', text: 'عناية بالشعر وحمام زيت أسبوعي', done: {} },
        { id: 'rh2', text: 'تغيير أغطية الوسادة والملاءات', done: {} },
        { id: 'rh3', text: 'تقليم الأظافر والعناية بالقدمين', done: {} },
        { id: 'rh4', text: 'تنظيم المكتب والحقيبة الشخصية', done: {} }
      ]
    },
    study: {
      subjects: [
        { id: 's1', name: 'المادة الأولى', teacher: '', targetHours: 10, doneHours: 2.5, progress: 25, color: '#0E4347', notes: '' },
        { id: 's2', name: 'المادة الثانية', teacher: '', targetHours: 8, doneHours: 3, progress: 40, color: '#724326', notes: '' }
      ],
      exams: [
        { id: 'ex1', title: 'اختبار منتصف الفصل', subject: 'المادة الأولى', date: todayKey(14), ready: 40, notes: 'مراجعة الفصول الثلاثة الأولى' }
      ],
      schedule: [
        { id: 'sc1', day: 'السبت', slot: '10:00 صباحاً', subject: 'المادة الأولى', topic: 'ملخص وتطبيق عملي' },
        { id: 'sc2', day: 'الإثنين', slot: '04:00 عصراً', subject: 'المادة الثانية', topic: 'حل تمارين سابقة' }
      ],
      focusMinutesToday: 0,
      focusDate: tk,
      totalFocusSessions: 0
    },
    expenses: [
      { id: 'e1', type: 'income', category: 'شخصي', amount: 1500, title: 'مصروف الشهر', date: tk, note: '' },
      { id: 'e2', type: 'expense', category: 'دراسة', amount: 120, title: 'كتب ومطبوعات دراسية', date: tk, note: '' },
      { id: 'e3', type: 'expense', category: 'شخصي', amount: 85, title: 'مستلزمات عناية يومية', date: tk, note: '' }
    ],
    projects: [
      {
        id: 'p1',
        title: 'مشروعي الإبداعي الأول',
        status: 'تخطيط',
        category: 'مشروع شخصي',
        desc: 'تطوير فكرة هادفة تجمع بين شغفي وفائدة الآخرين.',
        progress: 25,
        tasks: [
          { id: 'pt1', text: 'تحديد الفكرة والجمهور المستهدف', done: true },
          { id: 'pt2', text: 'كتابة خطة بسيطة للبدء خلال أسبوعين', done: false },
          { id: 'pt3', text: 'تنفيذ أول نموذج صغير ومشاركته', done: false }
        ]
      }
    ],
    ideas: [
      { id: 'id1', title: 'دفتر رقمي لملخصاتي الدراسية', category: 'دراسة', note: 'تجميع الملخصات وتنسيقها بألوان هادئة للمراجعة السريعة.' },
      { id: 'id2', title: 'روتين أسبوعي بدون شاشة ساعة كاملة', category: 'صحة ذهنية', note: 'تخصيص وقت للرسم أو القراءة أو التأمل بعيداً عن الهاتف.' }
    ],
    mind: {
      brainDumps: [],
      groundingDate: ''
    },
    meta: {
      lastWelcomeIndex: 0,
      installedVersion: MOZA_APP_VERSION
    }
  };
}

function deepMerge(target, source) {
  const out = Array.isArray(target) ? target.slice() : { ...target };
  if (!source || typeof source !== 'object') return out;
  for (const k of Object.keys(source)) {
    if (
      source[k] &&
      typeof source[k] === 'object' &&
      !Array.isArray(source[k]) &&
      target[k] &&
      typeof target[k] === 'object' &&
      !Array.isArray(target[k])
    ) {
      out[k] = deepMerge(target[k], source[k]);
    } else {
      out[k] = source[k];
    }
  }
  return out;
}

window.MozaStore = {
  version: MOZA_APP_VERSION,
  state: null,
  swReg: null,
  waitingSW: null,
  deferredPrompt: null,
  notifiedIds: new Set(),

  init() {
    try {
      const raw = localStorage.getItem(MOZA_STORAGE_KEY);
      if (raw) {
        this.state = deepMerge(defaultState(), JSON.parse(raw));
      } else {
        this.state = defaultState();
        this.save();
      }
    } catch (e) {
      this.state = defaultState();
    }
    // Reset today focus minutes if date rolled over
    if (this.state.study.focusDate !== todayKey()) {
      this.state.study.focusDate = todayKey();
      this.state.study.focusMinutesToday = 0;
      this.save();
    }
    this.applyTheme();
    this.startReminderLoop();
  },

  save() {
    try {
      localStorage.setItem(MOZA_STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  },

  todayKey,

  uid(prefix = 'id') {
    return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  },

  applyTheme() {
    const isDark = this.state.prefs.theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0E1819' : '#0E4347');
    document.documentElement.style.setProperty('--quran-size', (this.state.prefs.quranSize || 27) + 'px');
  },

  toggleTheme() {
    this.state.prefs.theme = this.state.prefs.theme === 'dark' ? 'light' : 'dark';
    this.save();
    this.applyTheme();
    if (window.MozaUI) {
      window.MozaUI.toast(this.state.prefs.theme === 'dark' ? 'تم تفعيل الوضع المسائي المريح للعين' : 'تم تفعيل الوضع النهاري الدافئ');
    }
  },

  hijriDate() {
    try {
      return new Intl.DateTimeFormat('ar-EG-u-ca-islamic', {
        day: 'numeric', month: 'long', year: 'numeric'
      }).format(new Date());
    } catch (_) {
      return '';
    }
  },

  gregorianDate() {
    try {
      return new Intl.DateTimeFormat('ar-EG', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      }).format(new Date());
    } catch (_) {
      return todayKey();
    }
  },

  async requestNotifications() {
    if (!('Notification' in window)) {
      return { ok: false, reason: 'المتصفح لا يدعم الإشعارات' };
    }
    let perm = Notification.permission;
    if (perm === 'default') {
      perm = await Notification.requestPermission();
    }
    const ok = perm === 'granted';
    this.state.prefs.notifications = ok;
    this.save();
    return { ok, perm };
  },

  sendNotification(title, body, hash = 'home', tag = 'moza-alert') {
    if (!('Notification' in window) || Notification.permission !== 'granted') return false;
    try {
      if (this.swReg && this.swReg.active) {
        this.swReg.active.postMessage({
          type: 'SHOW_NOTIFICATION',
          payload: { title, body, tag, url: `./index.html#${hash}` }
        });
        return true;
      }
      new Notification(title, {
        body,
        icon: './icons/icon-192.png',
        dir: 'rtl',
        lang: 'ar',
        tag
      });
      return true;
    } catch (e) {
      return false;
    }
  },

  startReminderLoop() {
    setInterval(() => {
      if (!this.state.prefs.notifications) return;
      const now = new Date();
      const tk = todayKey();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      this.state.tasks.forEach((t) => {
        if (!t.done && t.notify && t.time === hhmm && (!t.date || t.date === tk || t.period === 'day')) {
          const key = `${t.id}_${tk}_${hhmm}`;
          if (!this.notifiedIds.has(key)) {
            this.notifiedIds.add(key);
            this.sendNotification(`تذكير من موزة · ${t.category}`, t.title, 'tasks', key);
          }
        }
      });
    }, 20000);
  },

  exportBackup() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `moza-backup-${todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },

  importBackup(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== 'object') throw new Error('invalid');
          this.state = deepMerge(defaultState(), parsed);
          this.save();
          this.applyTheme();
          resolve(true);
        } catch (e) {
          reject(e);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  },

  // Live Update Registration & version.json polling
  async registerSW() {
    if (!('serviceWorker' in navigator)) return;
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      this.swReg = reg;

      if (reg.waiting) {
        this.waitingSW = reg.waiting;
        this.notifyUpdateAvailable({ version: 'تحديث جديد', notes: ['تحسينات وميزات جديدة جاهزة للتفعيل.'] });
      }

      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            this.waitingSW = nw;
            this.checkRemoteVersion(true);
          }
        });
      });

      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });

      navigator.serviceWorker.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'NAVIGATE' && e.data.hash && window.MozaApp) {
          window.MozaApp.navigate(e.data.hash);
        }
      });
    } catch (e) {
      console.log('SW registration note:', e);
    }
  },

  async checkRemoteVersion(forceBanner = false) {
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return { updated: false };
      const data = await res.json();
      if (forceBanner || (data.version && data.version !== this.version)) {
        this.notifyUpdateAvailable(data);
        return { updated: true, data };
      }
      return { updated: false, data };
    } catch (e) {
      return { updated: false, offline: true };
    }
  },

  notifyUpdateAvailable(data) {
    const banner = document.getElementById('update-banner');
    const title = document.getElementById('update-banner-title');
    const sub = document.getElementById('update-banner-sub');
    const dot = document.getElementById('update-dot');
    if (title) title.textContent = `يتوفر تحديث جديد لتطبيق موزة (${data.version || ''})`;
    if (sub) sub.textContent = (data.notes && data.notes[0]) || 'مزايا وتحسينات جديدة جاهزة لكِ الآن بدون إعادة إرسال الملف.';
    if (banner) banner.classList.add('show');
    if (dot) dot.style.display = 'block';

    // Send real shade notification if allowed
    if (this.state.prefs.notifications) {
      this.sendNotification(
        `تحديث جديد لتطبيق موزة ✨`,
        `الإصدار ${data.version || ''} متاح الآن بمزايا جديدة، اضغطي للتحديث فوراً.`,
        'home',
        'moza-update-' + (data.version || 'new')
      );
    }
  },

  applyUpdate() {
    if (this.waitingSW) {
      this.waitingSW.postMessage({ type: 'SKIP_WAITING' });
    } else if (this.swReg) {
      this.swReg.update().finally(() => {
        if (window.caches) {
          caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).finally(() => window.location.reload());
        } else {
          window.location.reload();
        }
      });
    } else {
      window.location.reload();
    }
  }
};
