(function () {
  const root = document.documentElement;
  const TITLES = {
    zh: '張維羽 Weiyu Chang｜數據與 AI 解決方案顧問',
    en: 'Weiyu (Wies) Chang | Data & AI Solutions Consultant'
  };

  // ---- Language: ?lang= > saved choice > browser language ----
  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'zh' || q === 'en') return q;
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  }
  function setLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    document.title = TITLES[lang];
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  setLang(pickLang());
  document.getElementById('langToggle').addEventListener('click', function () {
    setLang(root.dataset.lang === 'zh' ? 'en' : 'zh');
  });

  // ---- Mobile menu ----
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  burger.addEventListener('click', function () {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // ---- Nav border on scroll ----
  const nav = document.querySelector('.nav');
  const onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Reveal on scroll ----
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Popovers (contact, resume download): a button opens the panel named by aria-controls ----
  const pBtns = document.querySelectorAll('.js-pop');
  const cPop = document.getElementById('contactPop');
  let anchor = null, openPanel = null;
  function place() {
    const r = anchor.getBoundingClientRect();
    const w = openPanel.offsetWidth;
    openPanel.style.top = (r.bottom + 10) + 'px';
    openPanel.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px';
  }
  function setPop(btn) {
    if (openPanel) openPanel.hidden = true;
    pBtns.forEach(function (b) { b.setAttribute('aria-expanded', String(b === btn)); });
    anchor = btn;
    openPanel = btn ? document.getElementById(btn.getAttribute('aria-controls')) : null;
    if (openPanel) { openPanel.hidden = false; place(); }
  }
  pBtns.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      setPop(anchor === b && openPanel && !openPanel.hidden ? null : b);
    });
  });
  document.addEventListener('click', function (e) { if (openPanel && !openPanel.contains(e.target)) setPop(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setPop(null); });
  window.addEventListener('scroll', function () { if (openPanel) place(); }, { passive: true });
  window.addEventListener('resize', function () { if (openPanel) setPop(null); });
  cPop.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      const zh = root.dataset.lang === 'zh';
      const original = b.innerHTML;
      const done = function () {
        b.classList.add('done');
        b.textContent = zh ? '已複製 ✓' : 'Copied ✓';
        setTimeout(function () { b.classList.remove('done'); b.innerHTML = original; }, 2000);
      };
      (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(done, function () {
        const t = document.createElement('textarea');
        t.value = b.dataset.copy; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        t.remove();
      });
    });
  });

  // ---- Expandable case details: one click opens/closes the whole row ----
  const accs = document.querySelectorAll('.acc');
  accs.forEach(function (a) {
    a.querySelector('.acc__head').addEventListener('click', function () {
      const open = !a.classList.contains('open');
      accs.forEach(function (x) {
        x.classList.toggle('open', open);
        x.querySelector('.acc__head').setAttribute('aria-expanded', String(open));
        x.querySelectorAll('.acc__more .zh').forEach(function (e) { e.textContent = open ? '收合' : '展開細節'; });
        x.querySelectorAll('.acc__more .en').forEach(function (e) { e.textContent = open ? 'Hide details' : 'Show details'; });
      });
    });
  });

  // ---- Demo screenshot switcher + lightbox ----
  document.querySelectorAll('.demo__media').forEach(function (m) {
    const tabs = m.querySelectorAll('.shot');
    const imgs = m.querySelectorAll('.demo__img');
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        const i = Number(b.dataset.shot);
        tabs.forEach(function (x) { x.classList.toggle('is-active', x === b); });
        imgs.forEach(function (x, k) { x.classList.toggle('is-active', k === i); });
      });
    });
  });
  const lb = document.getElementById('lightbox');
  if (lb && lb.showModal) {
    const lbImg = lb.querySelector('img');
    document.querySelectorAll('[data-zoom]').forEach(function (img) {
      img.addEventListener('click', function () { lbImg.src = img.src; lbImg.alt = img.alt; lb.showModal(); });
    });
    lb.addEventListener('click', function () { lb.close(); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
