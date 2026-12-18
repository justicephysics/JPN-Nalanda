(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(mode, persist) {
    const isNight = mode === 'night';
    root.setAttribute('data-theme', isNight ? 'night' : 'warm');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isNight));
      toggleBtn.setAttribute('aria-label', isNight ? 'Switch to Warm Study mode' : 'Switch to Night Study mode');
    }
    if (themeIcon) themeIcon.textContent = isNight ? '☀' : '☾';
    if (themeLabel) themeLabel.textContent = isNight ? 'Warm Study' : 'Night Study';
    if (persist) {
      try {
        localStorage.setItem('jpn-hub-theme', isNight ? 'night' : 'warm');
        localStorage.setItem('jpn-landing-theme', isNight ? 'night' : 'day');
      } catch (_) {}
    }
  }

  let initial = 'warm';
  try {
    const paramTheme = new URLSearchParams(window.location.search).get('theme');
    const saved = paramTheme || localStorage.getItem('jpn-hub-theme') || localStorage.getItem('jpn-landing-theme');
    if (saved === 'night') initial = 'night';
  } catch (_) {}
  applyTheme(initial, false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme');
      applyTheme(current === 'night' ? 'warm' : 'night', true);
    });
  }

  // Text Size Percentage Control (90% .. 150%)
  const FONT_STEPS = [90, 100, 115, 125, 140, 150];
  const fontDecBtn = document.getElementById('fontDec');
  const fontIncBtn = document.getElementById('fontInc');
  const fontResetBtn = document.getElementById('fontReset');

  function applyFontScale(pct, persist) {
    const clamped = FONT_STEPS.includes(pct) ? pct : 100;
    root.style.fontSize = clamped + '%';
    if (fontResetBtn) {
      fontResetBtn.textContent = clamped + '%';
      fontResetBtn.setAttribute('aria-label', 'Text size ' + clamped + '%, click to reset to 100%');
    }
    if (fontDecBtn) fontDecBtn.disabled = clamped <= FONT_STEPS[0];
    if (fontIncBtn) fontIncBtn.disabled = clamped >= FONT_STEPS[FONT_STEPS.length - 1];
    if (persist) {
      try { localStorage.setItem('jpn-hub-font-scale', String(clamped)); } catch (_) {}
    }
  }

  let initialScale = 100;
  try {
    const savedScale = parseInt(localStorage.getItem('jpn-hub-font-scale'), 10);
    if (FONT_STEPS.includes(savedScale)) initialScale = savedScale;
  } catch (_) {}
  applyFontScale(initialScale, false);

  function currentScaleIndex() {
    const cur = parseInt((fontResetBtn && fontResetBtn.textContent) || '100', 10);
    const idx = FONT_STEPS.indexOf(cur);
    return idx === -1 ? 1 : idx;
  }

  if (fontDecBtn) {
    fontDecBtn.addEventListener('click', function () {
      const idx = currentScaleIndex();
      if (idx > 0) applyFontScale(FONT_STEPS[idx - 1], true);
    });
  }
  if (fontIncBtn) {
    fontIncBtn.addEventListener('click', function () {
      const idx = currentScaleIndex();
      if (idx < FONT_STEPS.length - 1) applyFontScale(FONT_STEPS[idx + 1], true);
    });
  }
  if (fontResetBtn) {
    fontResetBtn.addEventListener('click', function () {
      applyFontScale(100, true);
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'Menu';
      });
    });
  }

  // Reading progress bar on book / long-study pages
  const progressBar = document.getElementById('readProgressBar');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (h.scrollTop / max) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }, { passive: true });
  }

  // Generic tab / filter controller
  document.querySelectorAll('[data-tab-group]').forEach(function (group) {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = group.querySelectorAll('[data-tab-panel]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (p) {
          const match = p.getAttribute('data-tab-panel') === target;
          p.hidden = !match;
        });
      });
    });
  });

  // Library / Shelf filter pills
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    const buttons = group.querySelectorAll('[data-filter]');
    const cards = group.querySelectorAll('[data-category]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        cards.forEach(function (card) {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          card.hidden = !(val === 'all' || cats.includes(val));
        });
      });
    });
  });

  // Footer year
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
}());
