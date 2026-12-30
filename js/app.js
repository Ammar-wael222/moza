/* =========================================================
   الأيقونات الموحّدة، الموجّه الرئيسي، النوافذ، والمشاركة والتثبيت
   ========================================================= */

function svgIcon(paths, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
}

window.MozaIcons = {
  home: svgIcon('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9.5 20v-6h5v6"/>'),
  checkSquare: svgIcon('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m8 12.2 2.7 2.8 5.5-6"/>'),
  checkCircle: svgIcon('<circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.5 4.8-5.2"/>'),
  check: svgIcon('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 'ic-sm'),
  flame: svgIcon('<path d="M12 21c4 0 7-3 7-7 0-4.2-3.5-7.4-5.5-10.5-.4 2.3-1.8 3.6-3 4.3-.4-1.5-.8-2.6-1.5-3.8C6.6 7 5 10.3 5 14c0 4 3 7 7 7Z"/>'),
  moon: svgIcon('<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z"/>'),
  bookOpen: svgIcon('<path d="M2.5 6a3 3 0 0 1 3-1.5H12v15H5.5a3 3 0 0 0-3 1.5Z"/><path d="M21.5 6a3 3 0 0 0-3-1.5H12v15h6.5a3 3 0 0 1 3 1.5Z"/>'),
  heart: svgIcon('<path d="M12 20s-7.5-4.7-9-9.5C1.9 7 4.2 4 7.5 4c2 0 3.5 1.1 4.5 2.6C13 5.1 14.5 4 16.5 4 19.8 4 22.1 7 21 10.5 19.5 15.3 12 20 12 20Z"/>'),
  wallet: svgIcon('<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><path d="M16 14.5h2"/>'),
  lightbulb: svgIcon('<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0 0 12 3Z"/>'),
  wind: svgIcon('<path d="M4 9h11a2.5 2.5 0 1 0-2.5-2.5"/><path d="M4 13h14.5a2.5 2.5 0 1 1-2.5 2.5"/><path d="M4 17h7.5"/>'),
  user: svgIcon('<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>'),
  sunMoon: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2"/><path d="M12 19.5v2"/><path d="M4.6 4.6l1.4 1.4"/><path d="M18 18l1.4 1.4"/><path d="M2.5 12h2"/><path d="M19.5 12h2"/>'),
  share: svgIcon('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.9 7.5-4.3"/><path d="m8.2 13.1 7.5 4.3"/>'),
  grid: svgIcon('<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'),
  headphones: svgIcon('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'),
  play: svgIcon('<polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/>', 'ic-sm'),
  pause: svgIcon('<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>', 'ic-sm'),
  skipNext: svgIcon('<polygon points="6,5 15,12 6,19" fill="currentColor" stroke="none"/><line x1="18" y1="5" x2="18" y2="19"/>', 'ic-sm'),
  skipPrev: svgIcon('<polygon points="18,5 9,12 18,19" fill="currentColor" stroke="none"/><line x1="6" y1="5" x2="6" y2="19"/>', 'ic-sm'),
  x: svgIcon('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>', 'ic-sm'),
  plus: svgIcon('<path d="M12 5v14"/><path d="M5 12h14"/>', 'ic-sm'),
  edit: svgIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', 'ic-sm'),
  trash: svgIcon('<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>', 'ic-sm'),
  bell: svgIcon('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21a2 2 0 0 0 4 0"/>', 'ic-sm'),
  clock: svgIcon('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>', 'ic-sm'),
  calendar: svgIcon('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17"/><path d="M8 3v4"/><path d="M16 3v4"/>', 'ic-sm'),
  sparkles: svgIcon('<path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.7Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>', 'ic-sm'),
  compass: svgIcon('<circle cx="12" cy="12" r="9"/><polygon points="10,10 15.5,8.5 14,14 8.5,15.5"/>', 'ic-sm'),
  star: svgIcon('<polygon points="12,3 14.9,8.9 21.5,9.8 16.7,14.5 17.8,21 12,17.9 6.2,21 7.3,14.5 2.5,9.8 9.1,8.9"/>', 'ic-sm'),
  bookmark: svgIcon('<path d="M6 4h12v17l-6-4-6 4Z"/>', 'ic-sm'),
  repeat: svgIcon('<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>', 'ic-sm'),
  refresh: svgIcon('<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 5v6h-6"/>', 'ic-sm'),
  shield: svgIcon('<path d="M12 3 4.5 6.5v5.8c0 4.5 3.1 7.7 7.5 9.2 4.4-1.5 7.5-4.7 7.5-9.2V6.5Z"/>', 'ic-sm'),
  download: svgIcon('<path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19h14"/>', 'ic-sm'),
  upload: svgIcon('<path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M5 19h14"/>', 'ic-sm'),
  cloudRain: svgIcon('<path d="M17.5 15a4 4 0 0 0-.5-8 5.5 5.5 0 0 0-10.7-1A3.8 3.8 0 0 0 6 15Z"/><path d="M8 18l-1 3"/><path d="M12 18l-1 3"/><path d="M16 18l-1 3"/>'),
  waves: svgIcon('<path d="M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>'),
  droplet: svgIcon('<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z"/>'),
  feather: svgIcon('<path d="M20.2 4.8a5.5 5.5 0 0 0-7.8 0L4 13.2V20h6.8l8.4-8.4a5.5 5.5 0 0 0 1-6.8Z"/><path d="M15 9 4 20"/>'),
  activity: svgIcon('<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21"/>')
};

/* ---------- UI Helpers (Modal & Toast & Copy) ---------- */
window.MozaUI = {
  toast(msg) {
    const wrap = document.getElementById('toast-wrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = '0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  },

  openModal(title, html) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    const bd = document.getElementById('modal-backdrop');
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
  },

  closeModal() {
    const bd = document.getElementById('modal-backdrop');
    bd.classList.remove('open');
    bd.setAttribute('aria-hidden', 'true');
  },

  async copyText(text, successMsg = 'تم النسخ بنجاح') {
    try {
      await navigator.clipboard.writeText(text);
      this.toast(successMsg);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      this.toast(successMsg);
    }
  },

  openMoreMenu() {
    const ic = window.MozaIcons;
    const items = [
      { id: 'habits', label: 'العادات اليومية', icon: ic.flame },
      { id: 'cycle', label: 'دورتي والروتين', icon: ic.heart },
      { id: 'expenses', label: 'المصروفات', icon: ic.wallet },
      { id: 'projects', label: 'المشروعات والأفكار', icon: ic.lightbulb },
      { id: 'mind', label: 'اليقظة والأصوات', icon: ic.wind },
      { id: 'profile', label: 'بياناتي وتفضيلاتي', icon: ic.user }
    ];
    this.openModal('المزيد من أقسام موزة', `
      <div class="more-grid">
        ${items.map((it) => `
          <button class="more-item" data-more-nav="${it.id}">
            <span class="qt-icon qt-petrol" style="width:36px;height:36px;border-radius:11px">${it.icon}</span>
            <span>${it.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="divider"></div>
      <button class="btn btn-gold btn-block" id="more-open-share">${ic.share} تثبيت التطبيق ومشاركة الرابط</button>
    `);
    document.querySelectorAll('[data-more-nav]').forEach((b) => b.addEventListener('click', () => {
      this.closeModal();
      window.MozaApp.navigate(b.getAttribute('data-more-nav'));
    }));
    document.getElementById('more-open-share')?.addEventListener('click', () => this.openShareModal());
  },

  openShareModal() {
    const ic = window.MozaIcons;
    const shareUrl = window.location.href.split('#')[0];
    const waText = `أهلاً يا مريم، أهديكِ تطبيق «موزة» رفيقكِ الشخصي اليومي للعبادات، الدراسة، المهمات، العادات، والسكينة. افتحي الرابط ثم اضغطي «إضافة إلى الشاشة الرئيسية» لتثبيته على هاتفكِ، وستصلكِ التحديثات تلقائياً بإذن الله:\n${shareUrl}`;
    const waLink = `https://wa.me/?text=${encodeURIComponent(waText)}`;
    const canInstall = !!window.MozaStore.deferredPrompt;

    this.openModal('تثبيت ومشاركة تطبيق موزة', `
      <div class="stack" style="gap:14px">
        <div class="row" style="gap:12px">
          <img src="./icons/logo.png" alt="موزة" style="width:58px;height:58px;border-radius:16px" />
          <div>
            <div class="fw-bold text-petrol">موزة — رفيقة ${esc(window.MozaStore.state.profile.name || 'مريم')}</div>
            <div class="text-xs text-muted">تطبيق ويب تقدّمي (PWA) آمن، يعمل أوفلاين ويتحدث تلقائياً!</div>
          </div>
        </div>

        ${canInstall ? `
          <button class="btn btn-primary btn-block" id="btn-pwa-install">${ic.download} تثبيت موزة على الهاتف الآن</button>
        ` : ''}

        <div class="field">
          <label>رابط التطبيق للمشاركة</label>
          <div class="mono-box" id="share-url-box">${esc(shareUrl)}</div>
        </div>

        <div class="grid grid-2">
          <button class="btn btn-outline" id="btn-copy-link">${ic.share} نسخ الرابط</button>
          <a class="btn btn-wa" href="${waLink}" target="_blank" rel="noopener">إرسال واتساب</a>
        </div>

        <div class="card-soft stack-sm">
          <div class="fw-bold text-sm text-brown">طريقة التثبيت على الهاتف:</div>
          <div class="text-xs text-muted">• <strong>أندرويد (Chrome):</strong> اضغطي القائمة (⋮) ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</div>
          <div class="text-xs text-muted">• <strong>آيفون (Safari):</strong> اضغطي زر المشاركة (□↑) أسفل الشاشة ثم «إضافة إلى الصفحة الرئيسية».</div>
        </div>

        <div class="card-gold row-between" style="padding:12px 14px;flex-wrap:wrap;gap:8px">
          <div class="text-xs text-brown">الإصدار الحالي: <strong>v${esc(window.MozaStore.version)}</strong><br/>عند أي تحديث جديد يصلكِ إشعار تلقائي!</div>
          <button class="btn btn-sm btn-primary" id="btn-check-upd-modal">${ic.refresh} فحص تحديث</button>
        </div>
      </div>
    `);

    document.getElementById('btn-copy-link')?.addEventListener('click', () => this.copyText(shareUrl, 'تم نسخ رابط التطبيق — جاهز للإرسال واتساب!'));
    document.getElementById('btn-pwa-install')?.addEventListener('click', async () => {
      const dp = window.MozaStore.deferredPrompt;
      if (!dp) return;
      dp.prompt();
      const { outcome } = await dp.userChoice;
      if (outcome === 'accepted') this.toast('مبارك! جارٍ تثبيت موزة على جهازكِ');
      window.MozaStore.deferredPrompt = null;
      this.closeModal();
    });
    document.getElementById('btn-check-upd-modal')?.addEventListener('click', async () => {
      const r = await window.MozaStore.checkRemoteVersion(false);
      if (r.updated) { this.toast('يتوفر تحديث جديد! انظري الشريط العلوي'); this.closeModal(); }
      else if (r.offline) this.toast('لا يوجد اتصال الآن — التطبيق يعمل بدون إنترنت');
      else this.toast('تطبيق موزة محدّث لآخر إصدار بالفعل');
    });
  }
};

/* ---------- Main App Router ---------- */
window.MozaApp = {
  route: 'home',
  meta: {
    home: { title: 'موزة', sub: 'مساحتكِ الهادئة، يا {name}' },
    tasks: { title: 'المهمات والأهداف', sub: 'خطوات واضحة لليوم والأسبوع والشهر والعام' },
    habits: { title: 'العادات اليومية', sub: 'استمرارية هادئة تبنيكِ كل يوم' },
    worship: { title: 'العبادات والمصحف', sub: 'صلاة • أذكار • تجويد • تلاوات • بطاقات' },
    study: { title: 'الدراسة والامتحانات', sub: 'تنظيم المواد والتركيز بلا توتر' },
    cycle: { title: 'دورتي والروتين', sub: 'رعاية يومية دافئة وخاصة بكِ' },
    expenses: { title: 'المصروفات', sub: 'وعي مالي بسيط ومريح' },
    projects: { title: 'المشروعات والأفكار', sub: 'من فكرة جميلة إلى أثر حقيقي' },
    mind: { title: 'اليقظة والأصوات', sub: 'صفاء الذهن وأصوات طبيعية بدون موسيقى' },
    profile: { title: 'بياناتي وتفضيلاتي', sub: 'خصّصي موزة لتشبهكِ' }
  },

  init() {
    window.MozaStore.init();
    window.MozaAudio.init();
    this.hydrateStaticIcons();
    this.bindShell();

    // Register SW & check live updates
    window.MozaStore.registerSW();
    setTimeout(() => window.MozaStore.checkRemoteVersion(false), 3000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        window.MozaStore.checkRemoteVersion(false);
      }
    });

    // Capture Android/Chrome install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.MozaStore.deferredPrompt = e;
    });

    // Hash routing
    window.addEventListener('hashchange', () => {
      const h = (location.hash || '#home').slice(1);
      if (this.meta[h] && h !== this.route) this.navigate(h, false);
    });

    const initial = (location.hash || '#home').slice(1);
    this.navigate(this.meta[initial] ? initial : 'home', false);
    const vEl = document.getElementById('footer-ver');
    if (vEl) vEl.textContent = 'v' + window.MozaStore.version;
    const subEl = document.getElementById('sidebar-user-sub');
    if (subEl) subEl.textContent = `رفيقة ${window.MozaStore.state.profile.name || 'مريم'} اليومية`;
  },

  hydrateStaticIcons() {
    document.querySelectorAll('[data-ic]').forEach((el) => {
      const name = el.getAttribute('data-ic');
      if (window.MozaIcons[name]) el.innerHTML = window.MozaIcons[name];
    });
  },

  bindShell() {
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        const dest = navBtn.getAttribute('data-nav');
        const wTab = navBtn.getAttribute('data-worship-tab');
        if (wTab && window.MozaPages.worship) window.MozaPages.worship.tab = wTab;
        this.navigate(dest);
      }
    });
    document.getElementById('btn-theme')?.addEventListener('click', () => window.MozaStore.toggleTheme());
    document.getElementById('btn-share-modal')?.addEventListener('click', () => window.MozaUI.openShareModal());
    document.getElementById('btn-more-menu')?.addEventListener('click', () => window.MozaUI.openMoreMenu());
    document.getElementById('modal-close')?.addEventListener('click', () => window.MozaUI.closeModal());
    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') window.MozaUI.closeModal();
    });
    document.getElementById('btn-apply-update')?.addEventListener('click', () => window.MozaStore.applyUpdate());
    document.getElementById('btn-dismiss-update')?.addEventListener('click', () => {
      document.getElementById('update-banner').classList.remove('show');
    });

    // Mini Player controls
    document.getElementById('mp-toggle')?.addEventListener('click', () => window.MozaAudio.toggle());
    document.getElementById('mp-next')?.addEventListener('click', () => window.MozaAudio.next());
    document.getElementById('mp-prev')?.addEventListener('click', () => window.MozaAudio.prev());
    document.getElementById('mp-close')?.addEventListener('click', () => window.MozaAudio.closePlayer());
    document.getElementById('mp-open-page')?.addEventListener('click', () => {
      window.MozaPages.worship.tab = 'audio';
      this.navigate('worship');
    });

    window.MozaAudio.onChange = () => {
      if (this.route === 'worship' && window.MozaPages.worship.tab === 'audio') {
        const tg = document.getElementById('qa-toggle');
        if (tg) tg.innerHTML = window.MozaAudio.isPlaying ? window.MozaIcons.pause : window.MozaIcons.play;
      }
    };
  },

  navigate(route, pushHash = true) {
    if (!window.MozaPages[route]) route = 'home';
    if (this.route === 'mind' && route !== 'mind') window.MozaPages.mind.stopBreath();
    this.route = route;
    if (pushHash && location.hash !== '#' + route) history.replaceState(null, '', '#' + route);

    // Update topbar
    const m = this.meta[route] || this.meta.home;
    const uname = window.MozaStore.state.profile.name || 'مريم';
    document.getElementById('topbar-title').textContent = m.title;
    document.getElementById('topbar-sub').textContent = m.sub.replace('{name}', uname);

    // Highlight active nav items
    document.querySelectorAll('.side-btn, .bnav-btn').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      btn.classList.toggle('active', target === route);
    });
    const moreBtn = document.getElementById('btn-more-menu');
    if (moreBtn) {
      moreBtn.classList.toggle('active', ['habits', 'cycle', 'expenses', 'projects', 'mind', 'profile'].includes(route));
    }

    this.rerender();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  rerender() {
    const view = document.getElementById('app-view');
    const page = window.MozaPages[this.route];
    if (!view || !page) return;
    view.innerHTML = page.render();
    if (page.bind) page.bind();
    // Load default starter surah data when opening mushaf first time
    if (this.route === 'worship' && page.tab === 'mushaf' && !page.surahData && !page.surahLoading) {
      page.loadSurah(page.surahNum);
    }
  }
};

document.addEventListener('DOMContentLoaded', () => window.MozaApp.init());
