/* Mia portfolio — home project library.
   The shelf is an enhancement: project links, titles and dates are present in
   the HTML, and the no-script fallback links straight to every case study. */
(function () {
  'use strict';

  const lib = document.getElementById('vhs');
  const dataElement = document.getElementById('vhs-data');
  const detail = document.getElementById('vhs-detail');
  if (!lib || !dataElement || !detail) return;

  let projects;
  try { projects = JSON.parse(dataElement.textContent); } catch (_) { return; }
  if (!Array.isArray(projects) || !projects.length) return;

  const shelf = lib.querySelector('.vhs-shelf');
  const stage = lib.querySelector('.vhs-stage');
  const play = lib.querySelector('.vhs-play');
  const time = lib.querySelector('.vhs-time');
  const dot = lib.querySelector('.vhs-time .dot');
  const prevButton = lib.querySelector('.vhs-arrow.l');
  const nextButton = lib.querySelector('.vhs-arrow.r');
  const close = detail.querySelector('.vhs-close');
  const dossierLink = detail.querySelector('.go');
  const dossierImage = detail.querySelector('image');
  const inkMask = detail.querySelector('mask g');
  const buttons = Array.from(time.querySelectorAll('button[data-href]'));
  if (!shelf || !stage || !play || !time || !dot || !prevButton || !nextButton || !close ||
      !dossierLink || !dossierImage || !inkMask || buttons.length !== projects.length) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FULL_INSET = 'inset(0px 0px 0px 0px)';
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduce = motionQuery.matches;
  const onMotionChange = (event) => { reduce = event.matches; };
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
  else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

  const cursor = document.createElement('div');
  cursor.className = 'vhs-cur';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.textContent = '打开';
  // The overlay lives at body level so `inert` can cover the rest of the page.
  document.body.append(detail, cursor);

  const N = projects.length;
  const TOTAL = N * 4; // four loops of the shelf give every neighbour a real face to show

  const xml = (value) => String(value).replace(/[<>&"']/g, (char) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;'
  }[char]));
  const svgUri = (w, h, body) => 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h +
    '" font-family="PingFang SC,Microsoft YaHei,sans-serif">' + body + '</svg>'
  );
  const text = (x, y, size, fill, value, more) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" ' + (more || '') + '>' + xml(value) + '</text>';

  projects.forEach((project, index) => {
    const bg = project.colors[0];
    const fg = project.colors[1];
    const number = '0' + (index + 1);
    project.cover = svgUri(474, 900,
      '<rect width="474" height="900" fill="' + bg + '"/>' +
      '<rect x="22" y="22" width="430" height="856" fill="none" stroke="' + fg + '" stroke-opacity=".5"/>' +
      text(44, 84, 24, fg, 'CASE ' + number, 'letter-spacing="4"') +
      text(44, 170, project.name.length > 8 ? 58 : 66, fg, project.name, 'font-weight="800"') +
      text(44, 230, 32, fg, project.title) +
      '<circle cx="237" cy="480" r="170" fill="' + fg + '" fill-opacity=".12"/>' +
      text(237, 520, project.metric.length > 4 ? 110 : 140, fg, project.metric, 'text-anchor="middle" font-weight="800"') +
      text(237, 590, 28, fg, project.unit, 'text-anchor="middle"') +
      text(44, 790, 28, fg, project.sub) +
      text(44, 840, 22, fg, project.date, 'letter-spacing="2"')
    );
    project.spine = svgUri(142, 840,
      '<rect width="142" height="840" fill="' + bg + '"/>' +
      '<path d="M14 92H128M14 748H128" stroke="' + fg + '"/>' +
      text(71, 64, 36, fg, number, 'text-anchor="middle"') +
      text(0, 0, 54, fg, project.name, 'transform="translate(52 120) rotate(90)" font-weight="800"') +
      text(71, 800, 24, fg, project.date.slice(0, 4), 'text-anchor="middle"')
    );
  });

  let s = N;
  let T = N;
  let active = -1;
  let hover = -1;
  let H = 0;
  let spineWidth = 0;
  let coverWidth = 0;
  let spread = 0;
  let spreadTable = [];
  let drag = false;
  let dragId = null;
  let moved = false;
  let dragStartX = 0;
  let dragStartT = 0;
  let pointerX = 0;
  let pointerY = 0;
  let localX = 0;
  let localY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let over = false;
  let open = false;
  let closing = false;
  let raf = 0;
  let last = 0;
  let cursorX = 0;
  let cursorY = 0;
  let lastFocus = null;
  const tapes = [];

  const relative = (index, center) => {
    let value = ((index - center) % TOTAL + TOTAL) % TOTAL;
    return value >= TOTAL / 2 ? value - TOTAL : value;
  };
  const smoothStep = (value) => value * value * (3 - 2 * value);
  const clamp01 = (value) => Math.min(1, Math.max(0, value));
  const perspective = 1400;

  function go(target) { T = target; }

  function jump(index) {
    let delta = ((index - Math.round(T)) % N + N) % N;
    if (delta > N / 2) delta -= N;
    go(Math.round(T) + delta);
  }

  buttons.forEach((button, index) => {
    button.style.left = (N > 1 ? index / (N - 1) * 100 : 0) + '%';
    button.addEventListener('click', () => jump(index));
  });

  for (let index = 0; index < TOTAL; index++) {
    const project = projects[index % N];
    const tape = document.createElement('div');
    tape.className = 'vhs-tape';
    const spine = document.createElement('div');
    spine.className = 'vhs-face sp';
    spine.style.backgroundImage = 'url("' + project.spine + '")';
    const cover = document.createElement('div');
    cover.className = 'vhs-face cv';
    cover.style.backgroundImage = 'url("' + project.cover + '")';
    tape.append(spine, cover);
    tape.addEventListener('pointerenter', () => { hover = index; });
    tape.addEventListener('pointerleave', () => { if (hover === index) hover = -1; });
    tape.addEventListener('click', (event) => {
      if (moved || event.pointerType === 'touch' || event.pointerType === 'pen') return;
      const delta = relative(index, s);
      if (Math.abs(delta) < 0.5) show();
      else go(Math.round(T + delta));
    });
    stage.appendChild(tape);
    tapes.push({ el: tape, v: index, lift: 0 });
  }

  function measure() {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;height:var(--H)';
    lib.appendChild(probe);
    H = probe.offsetHeight;
    probe.remove();
    if (!H) return;
    spineWidth = H * 142 / 840;
    coverWidth = H * 474 / 900;
    spread = H * (window.innerWidth < 768 ? 1.05 : 1.3);
    spreadTable = [];
    for (let u = 0, accumulated = 0; u <= spread * 3; u += 2) {
      spreadTable.push(accumulated);
      accumulated += 2 / (1 + Math.pow(u / spread, 1.6));
    }
    lib.style.setProperty('--ws', spineWidth + 'px');
    lib.style.setProperty('--d', coverWidth + 'px');
  }

  function swapCaption(element, value, direction) {
    const previous = Array.from(element.children);
    const next = document.createElement('span');
    next.textContent = value;
    element.appendChild(next);
    if (!previous.length || reduce || typeof next.animate !== 'function') {
      previous.forEach((old) => old.remove());
      return;
    }
    const timing = { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' };
    next.animate([{ transform: 'translateY(' + direction * 105 + '%)' }, { transform: 'none' }], timing);
    previous.forEach((old) => {
      const animation = old.animate([{ transform: 'none' }, { transform: 'translateY(' + -direction * 105 + '%)' }], timing);
      animation.onfinish = () => old.remove();
      animation.oncancel = () => old.remove();
    });
  }

  function setInert(inert) {
    Array.from(document.body.children).forEach((element) => {
      if (element !== detail && element !== cursor) element.inert = inert;
    });
  }

  function syncActive(index) {
    if (index === active) return;
    const direction = Math.sign(T - s) || 1;
    const project = projects[index];
    active = index;
    swapCaption(lib.querySelector('.vhs-cap .t'), project.name + ' · ' + project.title, direction);
    swapCaption(lib.querySelector('.vhs-cap .s'), project.sub, direction);
    swapCaption(lib.querySelector('.vhs-cap .y'), project.date, direction);
    play.setAttribute('aria-label', '打开 ' + project.name + ' 的项目简介');
    buttons.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  function frame(now) {
    if (open) { raf = 0; return; }
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const follow = reduce ? 1 : 1 - Math.exp(-dt * (drag ? 18 : 5.2));
    s += (T - s) * follow;
    if (Math.abs(T - s) < 0.0001) s = T;

    const activeIndex = ((Math.round(s) % N) + N) % N;
    syncActive(activeIndex);

    let marker = ((s % N) + N) % N;
    if (marker > N - 1) marker = N - 1; // a wrap resets to the first tick; never run backwards
    dot.style.left = (N > 1 ? marker / (N - 1) : 0) * 100 + '%';

    const width = lib.clientWidth;
    const mid = (H + 100) / 2;
    const half = coverWidth * 0.55;
    const ease = 1 - Math.exp(-dt * 7);
    over = !open && Math.abs(localX - width / 2) < half && Math.abs(localY - mid) < H * 0.55 && Math.abs(T - s) < 0.3;
    tiltY += ((over ? (localX - width / 2) / half * 8 : (localX - width / 2) / width * 4) - tiltY) * ease;
    tiltX += ((over ? -(localY - mid) / (H / 2) * 5 : 0) - tiltX) * ease;

    for (const tape of tapes) {
      const r = relative(tape.v, s);
      const distance = Math.abs(r);
      const presence = smoothStep(Math.max(0, 1 - distance));
      const bend = distance >= 1 ? Math.sign(r) * 0.5 : (r + Math.sin(Math.PI * r) / Math.PI) / 2;
      const gap = H * 0.035;
      const u = r * (spineWidth + gap) + (coverWidth - spineWidth + gap * 1.4) * bend;
      if (Math.abs(u) > spread * 1.95) { tape.el.style.visibility = 'hidden'; continue; }
      tape.el.style.visibility = '';
      tape.lift += ((tape.v === hover && distance > 0.5 ? 1 : 0) - tape.lift) * (1 - Math.exp(-dt * 12));
      const scale = 1 / (1 + Math.pow(Math.abs(u) / spread, 1.6));
      const inverse = 1 / scale;
      const z = perspective * (1 - inverse) + presence * H * 0.1;
      const tableIndex = Math.min(spreadTable.length - 1, Math.abs(u) / 2 | 0);
      const x = Math.sign(u) * spreadTable[tableIndex] * inverse;
      const y = (H * 0.5 * (1 - scale) * 0.42 + presence * H * 0.012 - tape.lift * H * 0.05) * inverse;
      const rotationY = Math.sign(u) * Math.min(1, Math.abs(u) / spread) * 26 * (1 - presence) - 90 * presence + tiltY * presence;
      tape.el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px) rotateX(' + tiltX * presence + 'deg) rotateY(' + rotationY + 'deg)';
      tape.el.style.zIndex = String(Math.round(3000 + z));
      tape.el.children[0].style.setProperty('--shade', String(Math.min(0.6, presence * 0.55 + (1 - scale) * 0.32)));
      tape.el.children[1].style.setProperty('--shade', String((1 - presence) * 0.82));
    }

    play.style.left = (width / 2 - coverWidth / 2 - 28) + 'px';
    play.style.top = (mid + H * 0.34) + 'px';
    play.style.transform = 'scale(' + (open ? 0 : smoothStep(Math.max(0, 1 - Math.abs(T - s) * 3))) + ')';

    cursorX += (pointerX - cursorX) * 0.3;
    cursorY += (pointerY - cursorY) * 0.3;
    cursor.style.transform = 'translate(' + cursorX + 'px,' + cursorY + 'px)';
    cursor.classList.toggle('open', over);
    raf = seen ? requestAnimationFrame(frame) : 0;
  }

  let seen = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      const entry = entries[0];
      seen = Boolean(entry && entry.isIntersecting);
      if (seen && !raf && !open) { last = 0; raf = requestAnimationFrame(frame); }
    }).observe(lib);
  } else {
    seen = true;
  }

  measure();
  if (!H) { lib.classList.add('vhs-ready'); return; }
  prevButton.addEventListener('click', () => go(Math.round(T) - 1));
  nextButton.addEventListener('click', () => go(Math.round(T) + 1));
  play.addEventListener('click', show);

  shelf.addEventListener('pointerdown', (event) => {
    if (drag || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag = true;
    dragId = event.pointerId;
    moved = false;
    dragStartX = event.clientX;
    dragStartT = T;
  });
  addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== dragId) return;
    const dx = event.clientX - dragStartX;
    if (Math.abs(dx) > 5) moved = true;
    if (moved) T = dragStartT - dx / (spineWidth + H * 0.035);
  });
  function endDrag(event) {
    if (!drag || event.pointerId !== dragId) return;
    const wasMoving = moved;
    const pointerType = event.pointerType;
    drag = false;
    dragId = null;
    T = Math.round(T);
    // Touch pointers are implicitly captured, so activate once from pointerup
    // instead of also reacting to the synthetic click that follows.
    if (event.type === 'pointerup' && !wasMoving && pointerType !== 'mouse') activateAt(event.clientX, event.clientY);
    setTimeout(() => { moved = false; }, 0); // let the click that follows a drag see `moved` first
  }
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  function activateAt(clientX, clientY) {
    const rect = shelf.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const mid = (H + 100) / 2;
    if (Math.abs(x - rect.width / 2) < coverWidth * 0.55 && Math.abs(y - mid) < H * 0.55) show();
    else if (y > 0 && y < H + 100) go(Math.round(T) + (x >= rect.width / 2 ? 1 : -1));
  }

  lib.addEventListener('pointermove', (event) => {
    const rect = lib.getBoundingClientRect();
    localX = event.clientX - rect.left;
    localY = event.clientY - rect.top;
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursor.style.display = event.pointerType === 'mouse' && event.target.closest('.vhs-shelf') && !open ? 'grid' : 'none';
  });
  lib.addEventListener('pointerleave', () => { cursor.style.display = 'none'; });

  // A vertical wheel still scrolls the page. Horizontal gestures (or Shift + wheel) shelve through it.
  let wheelTimer = 0;
  lib.addEventListener('wheel', (event) => {
    if (open) return;
    const amount = event.shiftKey ? (event.deltaY || event.deltaX) : event.deltaX;
    if (!amount) return;
    if (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    if (event.ctrlKey) return; // pinch zoom belongs to the browser
    event.preventDefault();
    T += amount / (spineWidth + H * 0.035) * 0.5;
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => { T = Math.round(T); }, 160);
  }, { passive: false });

  lib.addEventListener('keydown', (event) => {
    if (open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') { go(Math.round(T) + 1); event.preventDefault(); }
    else if (event.key === 'ArrowLeft') { go(Math.round(T) - 1); event.preventDefault(); }
    else if (event.key === 'Home') { jump(0); event.preventDefault(); }
    else if (event.key === 'End') { jump(N - 1); event.preventDefault(); }
    else if (event.key === 'Enter' && event.target === lib) { show(); event.preventDefault(); }
  });

  const inkDelays = [[150, 330, 0], [340, 600, 120], [250, 120, 220], [90, 760, 300], [400, 250, 360], [260, 860, 420], [230, 470, 180]];

  function coverInset() {
    const nearest = tapes.reduce((best, tape) => Math.abs(relative(tape.v, s)) < Math.abs(relative(best.v, s)) ? tape : best);
    const rect = nearest.el.children[1].getBoundingClientRect();
    return 'inset(' + rect.top + 'px ' + (window.innerWidth - rect.right) + 'px ' +
      (window.innerHeight - rect.bottom) + 'px ' + rect.left + 'px)';
  }

  function show() {
    if (open || closing || active < 0) return;
    open = true;
    lastFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : lib;
    T = Math.round(T);
    const project = projects[active];
    const href = buttons[active].dataset.href;
    const set = (selector, value) => { detail.querySelector(selector).textContent = value; };
    set('.k', project.tag);
    set('h3', project.name + '：' + project.title);
    set('.m', project.date + ' · ' + project.sub);
    set('.p', project.summary);
    const list = detail.querySelector('ul');
    list.replaceChildren(...project.points.map((point) => {
      const item = document.createElement('li');
      item.textContent = point;
      return item;
    }));
    if (href) dossierLink.setAttribute('href', href);
    dossierLink.setAttribute('aria-label', '看 ' + project.name + ' 完整案例');
    dossierImage.setAttribute('href', project.cover);
    inkMask.replaceChildren(...inkDelays.map(([cx, cy]) => {
      const circle = document.createElementNS(SVG_NS, 'circle');
      circle.setAttribute('cx', String(cx));
      circle.setAttribute('cy', String(cy));
      circle.setAttribute('r', '0');
      circle.setAttribute('fill', '#fff');
      return circle;
    }));

    const from = coverInset();
    cursor.style.display = 'none';
    document.documentElement.classList.add('vhs-modal-open');
    setInert(true);
    detail.removeAttribute('aria-hidden');
    detail.classList.add('show');
    detail.scrollTop = 0;

    if (typeof detail.animate === 'function') {
      detail.animate([{ clipPath: from }, { clipPath: FULL_INSET }], { duration: reduce ? 1 : 1050, easing: 'cubic-bezier(.76,0,.18,1)' });
      Array.from(detail.querySelector('.txt').children).forEach((element, index) => {
        element.animate(
          [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }],
          { duration: reduce ? 1 : 800, delay: reduce ? 0 : 600 + index * 75, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }
        );
      });
    }

    const inkStart = performance.now() + (reduce ? -5000 : 500);
    function ink(now) {
      const elapsed = now - inkStart;
      Array.from(inkMask.children).forEach((circle, index) => {
        const progress = clamp01((elapsed - inkDelays[index][2]) / 1250);
        const radius = 720 * (1 - Math.pow(1 - progress, 3));
        circle.setAttribute('r', radius.toFixed(2));
      });
      if (open && !closing && elapsed < 2450) requestAnimationFrame(ink);
    }
    ink(performance.now());
    close.focus({ preventScroll: true });
  }

  function hide() {
    if (!open || closing) return;
    closing = true;
    cursor.style.display = 'none';
    function finish() {
      if (!open) return;
      open = false;
      closing = false;
      document.documentElement.classList.remove('vhs-modal-open');
      detail.classList.remove('show');
      detail.setAttribute('aria-hidden', 'true');
      setInert(false);
      const returnTo = lastFocus;
      lastFocus = null;
      if (returnTo && returnTo.isConnected && typeof returnTo.focus === 'function') returnTo.focus({ preventScroll: true });
      else lib.focus({ preventScroll: true });
      last = 0;
      if (seen && !raf) raf = requestAnimationFrame(frame);
    }
    if (typeof detail.animate !== 'function' || reduce) { finish(); return; }
    const animation = detail.animate([{ clipPath: FULL_INSET }, { clipPath: coverInset() }],
      { duration: 850, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'forwards' });
    animation.onfinish = () => { animation.cancel(); finish(); };
  }

  close.addEventListener('click', hide);
  addEventListener('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') { event.preventDefault(); hide(); return; }
    if (event.key !== 'Tab') return;
    const focusable = [close, dossierLink].filter((element) => !element.disabled && element.getClientRects().length);
    if (!focusable.length) { event.preventDefault(); return; }
    const first = focusable[0];
    const lastItem = focusable[focusable.length - 1];
    if (!detail.contains(document.activeElement)) { event.preventDefault(); first.focus({ preventScroll: true }); }
    else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); lastItem.focus({ preventScroll: true }); }
    else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); first.focus({ preventScroll: true }); }
  });
  document.addEventListener('focusin', (event) => {
    if (open && !closing && (event.target === detail || !detail.contains(event.target))) close.focus({ preventScroll: true });
  });

  addEventListener('resize', () => {
    measure();
    if (!open) { last = 0; if (seen && !raf) raf = requestAnimationFrame(frame); }
  }, { passive: true });

  // Draw once before revealing the shelf, so the first visible frame is already arranged.
  frame(performance.now());
  lib.classList.add('vhs-ready');
  if (seen && !raf) { last = 0; raf = requestAnimationFrame(frame); }
})();
