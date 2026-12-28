/* 余好 MIA ✳ — editable UI reference interactions
   Deliberately small and dependency-free: header, hero glyph cycle, reveal,
   working project search/filter, mobile menu, copy-email. */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  const EMAIL = 'yuhao20050928@outlook.com';
  const SCRIPT_SRC = document.currentScript ? document.currentScript.src : '';

  /* ---------------- header: 92 → 68px on scroll, frosted in the video ---------------- */
  const header = $('#siteHeader');
  let headerTicking = false;
  const syncHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    headerTicking = false;
  };
  addEventListener('scroll', () => {
    if (headerTicking) return;
    headerTicking = true;
    requestAnimationFrame(syncHeader);
  }, { passive: true });
  syncHeader();

  /* ---------------- mobile menu ---------------- */
  const menuButton = $('#menuButton');
  const mobileNav = $('#mobileNav');
  function setMenu(open, restoreFocus) {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    mobileNav.hidden = !open;
    body.classList.toggle('menu-open', open);
    if (open) setTimeout(() => { const first = $('a', mobileNav); if (first) first.focus(); }, 20);
    else if (restoreFocus) menuButton.focus({ preventScroll: true });
  }
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true', true));
    $$('a', mobileNav).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) setMenu(false, true);
    });
    addEventListener('resize', () => { if (innerWidth >= 900 && !mobileNav.hidden) setMenu(false); }, { passive: true });
  }

  /* ---------------- hero glyph slot: the name stays still while Mia's own
     project marks hop in one after another (no star in the production hero) ---------------- */
  const heroMark = $('.hero-slot-inner');
  const marks = [
    { text: 'ESG', ink: '#f2b8c6', bg: '#1f2a44', size: '.43em' },
    { text: 'FRH', ink: '#fbe9d5', bg: '#b5482f', size: '.43em' },
    { text: 'SW', ink: '#fff1f4', bg: '#c22f5b', size: '.54em' },
    { text: 'P4', ink: '#eaf4ec', bg: '#2f6b5a', size: '.54em' },
    { text: 'P5', ink: '#3a2e22', bg: '#e4dccb', size: '.54em' }
  ];
  if (heroMark) {
    let markIndex = 0;
    const showMark = (index, animate) => {
      const mark = marks[index];
      heroMark.textContent = mark.text;
      heroMark.style.color = mark.ink;
      heroMark.style.background = mark.bg;
      heroMark.style.fontSize = mark.size;
      if (animate && typeof heroMark.animate === 'function' && !reduceMotion.matches) {
        heroMark.animate([
          { opacity: 0, transform: 'translateY(18%) scale(.72)', filter: 'blur(7px)' },
          { opacity: 1, transform: 'scale(1.02)', filter: 'blur(0)', offset: .55 },
          { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' }
        ], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    };
    showMark(0, false);
    setInterval(() => {
      if (document.hidden || reduceMotion.matches) return;
      markIndex = (markIndex + 1) % marks.length;
      showMark(markIndex, true);
    }, 2800);
  }

  /* ---------------- scroll reveal: blur 8px + rise, as used throughout the recording ---------------- */
  const revealItems = $$('[data-reveal]');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: .06 });
    revealItems.forEach((item) => revealer.observe(item));
  }

  /* ---------------- project library: real search + ability filters ---------------- */
  const grid = $('#projectGrid');
  const cards = grid ? $$('.project-card', grid) : [];
  const filterButtons = $$('.filter-pill');
  const searchInput = $('#projectSearch');
  const status = $('#filterStatus');
  const empty = $('#emptyState');
  const reset = $('#resetFilters');
  const capNames = {
        c1: 'C1 需求分析与成果复查',
    c2: 'C2 成本测算与定价',
        c3: 'C3 市场研究与竞品分析',
        c4: 'C4 产品策略与用户增长',
    c5: 'C5 数据清洗与实证分析',
    c6: 'C6 流程搭建与运营复盘'
  };
  let activeFilter = 'all';
  const normalize = (value) => value.toLowerCase().replace(/\s+/g, '');

  function applyFilters(animate) {
    const query = normalize(searchInput.value.trim());
    let visible = 0;
    cards.forEach((card) => {
      const caps = (card.dataset.caps || '').split(/\s+/);
      const matchesAbility = activeFilter === 'all' || caps.includes(activeFilter);
      const haystack = normalize(card.textContent + ' ' + card.dataset.project + ' ' + (card.dataset.keywords || ''));
      const show = matchesAbility && (!query || haystack.includes(query));
      if (show) {
        const wasHidden = card.hidden;
        card.hidden = false;
        visible++;
        if (animate && wasHidden && typeof card.animate === 'function') {
          card.animate([
            { opacity: 0, transform: 'translateY(16px) scale(.985)' },
            { opacity: 1, transform: 'none' }
          ], { duration: reduceMotion.matches ? 1 : 460, easing: 'cubic-bezier(.16,1,.3,1)' });
        }
      } else {
        card.hidden = true;
      }
    });
    filterButtons.forEach((button) => {
      const on = button.dataset.filter === activeFilter;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', String(on));
    });
    grid.hidden = visible === 0;
    empty.hidden = visible !== 0;
    if (!status) return;
    if (!visible) status.textContent = query ? `没有找到“${searchInput.value.trim()}”对应的案例。` : '没有找到对应案例。';
    else if (query && activeFilter === 'all') status.textContent = `找到 ${visible} 个案例 · 匹配“${searchInput.value.trim()}”`;
    else if (query) status.textContent = `${capNames[activeFilter]} · 找到 ${visible} 个案例`;
    else if (activeFilter === 'all') status.textContent = '全部 5 个项目 · 按证据权重固定排序';
    else status.textContent = `${capNames[activeFilter]} · 显示 ${visible} 个案例`;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      applyFilters(true);
    });
  });
  if (searchInput) searchInput.addEventListener('input', () => applyFilters(true));
  if (reset) reset.addEventListener('click', () => {
    activeFilter = 'all';
    searchInput.value = '';
    applyFilters(true);
    try { history.replaceState({ cap: 'all' }, '', location.pathname); } catch (_) {}
    searchInput.focus({ preventScroll: true });
  });
  if (grid && searchInput && status) applyFilters(false);

  /* “/” jumps to search, as in a reference-library directory */
  addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || !searchInput) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    event.preventDefault();
    searchInput.focus();
  });

  /* ---------------- copy email, with honest success state and fallback ---------------- */
  const toast = $('#toast');
  let toastTimer = 0;
  function showToast(message, duration = 2400) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
  }
  function legacyCopy(value) {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
    area.remove();
    return copied;
  }
  async function copyEmail(button) {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
        copied = true;
      }
    } catch (_) {}
    if (!copied) copied = legacyCopy(EMAIL);
    if (copied) {
      const label = button.querySelector('span');
      const original = label ? label.textContent : button.textContent;
      if (label) label.textContent = '已复制 ✓'; else button.textContent = '已复制 ✓';
      showToast('邮箱已复制：' + EMAIL);
      setTimeout(() => {
        if (label) label.textContent = original; else button.textContent = original;
      }, 2200);
    } else {
      showToast('没复制成功，请手动选择邮箱：' + EMAIL, 5000);
    }
  }
  $$('[data-copy-email]').forEach((button) => button.addEventListener('click', () => copyEmail(button)));

  /* ---------------- reading progress ---------------- */
  const progress = $('#scroll-progress');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    };
    addEventListener('scroll', updateProgress, { passive: true });
    addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------------- privacy-friendly event hook (opt-in analytics at deploy) ---------------- */
  window.trackEvent = function (name, data) {
    try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data || {}); } catch (_) {}
  };
  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-event]');
    if (!el) return;
    const payload = Object.assign({}, el.dataset); delete payload.event;
    window.trackEvent(el.dataset.event, payload);
  }, { passive: true });

  /* ---------------- StreamWise pricing: monthly / annual, both from the approved plan ---------------- */
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-billing]');
    if (!btn) return;
    const card = btn.closest('.chart-card') || document;
    const mode = btn.dataset.billing === 'annual' ? 'annual' : 'monthly';
    $$('[data-billing]', card).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    $$('[data-monthly]', card).forEach(el => { el.textContent = '¥' + (mode === 'annual' ? el.dataset.annual : el.dataset.monthly); });
    $$('[data-unit]', card).forEach(el => { el.textContent = mode === 'annual' ? '/年' : '/月'; });
    const hint = $('[data-billing-hint]', card);
    if (hint) hint.textContent = mode === 'annual' ? '年付方案：Basic ¥168 / Pro ¥628 / Enterprise ¥2180' : '月付方案：Basic ¥15 / Pro ¥58 / Enterprise ¥198';
    window.trackEvent('pricing_toggle', { plan: mode });
  });

  /* ---------------- archive filter: state in the URL, works from file:// as well ---------------- */
  if (document.body.classList.contains('library-page') && grid && searchInput && status) {
    const valid = ['all', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
    const idFromUrl = () => {
      const id = new URLSearchParams(location.search).get('cap') || 'all';
      return valid.includes(id) ? id : 'invalid';
    };
    const renderFromUrl = (push) => {
      const raw = idFromUrl();
      const invalid = raw === 'invalid';
      activeFilter = invalid ? 'all' : raw;
      applyFilters(false);
      if (invalid) {
        if (status) status.textContent = '没有这个筛选条件，已为你显示全部 5 个项目。';
        if (push) {
          try { history.replaceState({ cap: 'all' }, '', location.pathname); } catch (_) {}
        }
      }
    };
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.filter || 'all';
        const url = id === 'all' ? location.pathname : `?cap=${id}`;
        try { history.pushState({ cap: id }, '', url); } catch (_) { location.href = url; }
        window.trackEvent('library_filter', { ability: id });
      });
    });
    addEventListener('popstate', () => renderFromUrl(false));
    renderFromUrl(true);
  }

  /* ---------------- original A.R.I.A. character motion (desktop, fine pointer, no reduced motion) ---------------- */
  const canvas = $('#bg');
  if (canvas && document.body.classList.contains('home')) {
    const desktop = matchMedia('(min-width: 1200px) and (hover: hover) and (pointer: fine)');
    const connection = navigator.connection;
    const hero = canvas.closest('.hero-person');
    let visible = !('IntersectionObserver' in window), scheduled = false;
    const eligible = () => visible && !document.hidden && desktop.matches && !reduceMotion.matches && !(connection && connection.saveData);
    function start() {
      scheduled = false;
      if (!eligible() || window.__miaMotionLoading) return;
      window.__miaMotionLoading = true;
      const s = document.createElement('script');
      s.src = new URL('aria-motion-v10.js', SCRIPT_SRC || location.href).href;
      s.async = true;
      s.onerror = () => { window.__miaMotionLoading = false; };
      document.head.appendChild(s);
    }
    function syncMotion() {
      const active = eligible();
      canvas.dataset.motionActive = String(active);
      canvas.dispatchEvent(new Event('mia:motion'));
      if (!active || scheduled || window.__miaMotionLoading) return;
      scheduled = true;
      if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1800 });
      else setTimeout(start, 250);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[entries.length - 1].isIntersecting;
        syncMotion();
      }).observe(hero);
    }
    for (const query of [desktop, reduceMotion]) {
      if (query.addEventListener) query.addEventListener('change', syncMotion);
      else query.addListener(syncMotion);
    }
    if (connection && connection.addEventListener) connection.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncMotion);
    syncMotion();
  }
})();
