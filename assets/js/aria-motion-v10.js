(function(){
  var C=863.8,X0=514,EYES=[[[720.2,296.8],[843.5,288.2]],[[720.9,296.8],[844.1,288.1]],[[721.7,296.8],[844.7,288.0]],[[723.3,297.0],[845.7,288.2]],[[724.8,297.1],[846.7,288.5]],[[727.4,297.5],[847.3,288.5]],[[730.2,297.8],[848.1,288.5]],[[731.9,297.4],[849.3,288.5]],[[733.7,297.0],[850.6,288.5]],[[734.3,297.3],[852.1,288.5]],[[735.0,297.6],[853.6,288.5]],[[735.5,297.6],[854.5,288.4]],[[736.1,297.6],[855.5,288.4]],[[738.0,297.1],[857.6,288.4]],[[740.1,296.6],[859.9,288.3]],[[741.1,296.6],[860.9,288.2]],[[742.2,296.6],[862.0,288.1]],[[742.5,297.2],[863.6,288.5]],[[742.9,297.8],[865.3,288.8]],[[744.2,297.4],[866.9,288.9]],[[745.5,297.0],[868.5,289.0]],[[747.5,297.2],[871.0,289.2]],[[749.5,297.5],[873.5,289.5]],[[751.5,296.8],[875.5,289.2]],[[753.6,296.0],[877.6,289.0]],[[754.8,296.4],[880.3,288.9]],[[756.1,296.8],[883.1,288.8]],[[757.4,296.7],[884.7,289.0]],[[758.8,296.6],[886.3,289.1]],[[760.4,296.6],[888.3,289.0]],[[762.1,296.6],[890.3,288.8]],[[763.5,296.6],[891.9,288.8]],[[765.1,296.5],[893.7,288.7]],[[767.0,295.8],[895.7,288.6]],[[769.0,295.0],[897.8,288.6]],[[770.4,294.9],[899.3,288.6]],[[771.9,294.8],[900.9,288.5]],[[772.2,293.2],[902.9,288.5]],[[772.5,291.6],[904.9,288.5]],[[774.6,292.9],[907.4,288.5]],[[776.7,294.1],[910.0,288.5]],[[780.1,294.0],[913.0,288.2]],[[783.5,293.8],[916.1,288.0]],[[784.9,294.0],[918.1,287.9]],[[786.5,294.1],[920.3,287.8]],[[788.4,294.2],[923.5,286.0]],[[790.5,294.3],[926.9,284.1]],[[792.5,294.1],[928.0,285.7]],[[794.6,293.9],[929.3,287.3]],[[797.3,293.5],[931.4,287.6]],[[800.2,293.2],[933.6,287.9]],[[802.0,293.5],[935.8,287.8]],[[803.8,293.9],[937.9,287.7]],[[806.1,293.8],[939.4,287.9]],[[808.4,293.7],[941.0,288.1]],[[810.8,293.1],[942.3,288.5]],[[813.4,292.6],[943.7,288.8]],[[815.6,292.8],[946.0,288.8]],[[817.9,293.0],[948.5,288.7]],[[820.0,292.9],[947.7,288.9]],[[822.3,292.8],[947.1,289.1]],[[824.6,292.7],[950.5,289.0]],[[827.1,292.6],[954.0,288.8]],[[829.3,292.6],[956.2,289.0]],[[831.6,292.6],[958.6,289.1]],[[834.5,292.3],[960.5,289.0]],[[837.3,292.0],[962.3,288.8]],[[839.1,292.1],[964.9,289.0]],[[840.9,292.3],[967.4,289.2]],[[843.6,292.4],[969.3,289.8]],[[846.5,292.4],[971.3,290.3]],[[848.2,292.4],[973.5,290.4]],[[850.0,292.4],[975.8,290.4]],[[852.3,292.4],[978.2,290.2]],[[854.8,292.5],[980.8,290.0]],[[856.8,292.5],[982.5,289.9]],[[858.9,292.5],[984.3,289.7]],[[861.4,292.5],[986.4,289.9]],[[863.9,292.5],[988.6,290.1]],[[866.2,292.2],[988.5,289.2]],[[868.5,292.0],[988.4,288.3]],[[871.0,292.1],[989.4,287.9]],[[873.6,292.2],[990.5,287.4]],[[876.1,292.3],[991.6,287.2]],[[878.7,292.4],[992.7,287.0]],[[881.7,292.1],[993.9,284.9]],[[884.8,291.9],[995.3,282.7]],[[887.1,291.8],[996.3,281.9]],[[889.6,291.7],[997.4,281.1]],[[892.4,291.6],[999.3,282.7]],[[895.3,291.6],[1001.2,284.3]],[[897.8,291.6],[1002.2,284.3]],[[900.3,291.6],[1003.2,284.3]],[[901.9,292.3],[1004.0,284.3]],[[903.5,293.0],[1004.9,284.3]],[[905.5,292.6],[1006.0,283.4]],[[907.6,292.3],[1007.2,282.4]],[[910.7,292.1],[1008.6,282.2]],[[913.9,291.9],[1010.2,282.0]],[[916.0,291.8],[1012.0,282.6]],[[918.2,291.7],[1013.9,283.2]],[[920.9,291.4],[1014.7,282.0]],[[923.7,291.1],[1015.6,280.9]],[[926.2,291.2],[1017.6,282.5]],[[928.6,291.3],[1019.5,284.2]],[[930.2,292.1],[1020.4,284.2]],[[931.9,292.9],[1021.4,284.2]],[[933.4,293.5],[1022.2,282.5]],[[935.0,294.2],[1023.2,280.8]],[[937.4,294.2],[1024.9,282.0]],[[939.9,294.2],[1026.6,283.2]],[[941.8,294.2],[1027.7,282.8]],[[943.8,294.2],[1028.8,282.3]],[[946.0,294.2],[1030.1,282.6]],[[948.5,294.2],[1031.6,282.9]],[[950.3,294.2],[1033.4,283.0]],[[952.1,294.2],[1035.2,283.2]],[[955.6,293.5],[1035.9,283.2]],[[959.1,292.8],[1036.6,283.2]],[[960.6,292.8],[1037.6,283.8]],[[962.1,292.8],[1038.7,284.4]]];
  const base = new URL('../aria/v10/', document.currentScript.src);
  var cv = document.getElementById('bg'), ctx = cv.getContext('2d', { alpha: false });
  if (!ctx) return;

  // Keep the original eye coordinates and pivot in stage space; the offscreen
  // canvas only needs the transparent foreground, not the empty left margin.
  var scene = document.createElement('canvas');
  scene.width = 1280 - X0; scene.height = 720;
  var sctx = scene.getContext('2d');
  var patch = document.createElement('canvas');
  patch.width = 65; patch.height = 51;
  var P = patch.getContext('2d', { willReadFrequently: true });

  if (!P || !sctx) return;
  var N = EYES.length - 1, REST = 32;
  var TURN_MIN = 0, TURN_MAX = 98;             // keep both eyes readable at the far right
  var PIVOT_X = 935, PIVOT_Y = 718, BLEED = 34; // hidden lower bleed prevents a cut edge while leaning
  const offline = false; // build-direct selects per-image data URL wrappers.
  const LIMIT = 24, PARALLEL = 3;
  const bitmaps = new Map(), pending = new Set(), failed = new Set();
  let back = null, revealStart = 0, pausedAt = 0, raf = 0, active = false;
  let loading = false, calm = false, painted = REST, peak = 0;
  let wanted = [], planKey = '';

  async function image(name) {
    let url = new URL(name, base).href;
    if (offline) {
      const tag = document.createElement('script');
      tag.src = url + '.js';
      try {
        await new Promise((resolve, reject) => {
          tag.onload = resolve;
          tag.onerror = reject;
          document.head.appendChild(tag);
        });
        url = tag.poseURL;
        if (!url) throw Error('Missing offline pose');
      } finally { tag.remove(); }
    }
    const im = new Image();
    im.decoding = 'async';
    await new Promise((resolve, reject) => {
      im.onload = resolve;
      im.onerror = reject;
      im.src = url;
    });
    return typeof createImageBitmap === 'function' ? createImageBitmap(im) : im;
  }

  // Pin the resting pose; prefer current, predicted and target poses over stale work.
  function pump() {
    if (!active) return;
    for (const i of wanted) {
      if (pending.size >= PARALLEL) break;
      if (bitmaps.has(i) || pending.has(i) || failed.has(i)) continue;
      pending.add(i);
      image(i + '.webp').then(bitmap => {
        if (bitmaps.size >= LIMIT) {
          const victim = [...bitmaps.keys()].find(k => k !== REST && k !== painted && !wanted.includes(k));
          const old = bitmaps.get(victim);
          if (old.close) old.close();
          bitmaps.delete(victim);
        }
        bitmaps.set(i, bitmap);
        peak = Math.max(peak, bitmaps.size);
      }).catch(() => { failed.add(i); }).finally(() => { pending.delete(i); pump(); });
    }
  }
  function plan(index) {
    const target = Math.round(goal);
    const ahead = clamp(Math.round(head.p + head.v * 0.085), TURN_MIN, TURN_MAX);
    const key = [index, ahead, target].join(':');
    if (key === planKey) return;
    planKey = key;
    const dir = Math.sign(ahead - index) || Math.sign(target - index) || 1;
    const list = [index, ahead, target, index + dir, index - dir];
    if (Math.abs(target - index) > 6) {
      list.push(Math.round((index + target) / 2));
      for (let n = 2; n <= 8; n++) list.push(index + n * dir);
    }
    wanted = [...new Set(list)].filter(i => i >= TURN_MIN && i <= TURN_MAX);
    pump();
  }
  function sync() {
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    active = cv.dataset.motionActive === 'true' && !document.hidden && !calm;
    if (!active) {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!pausedAt) pausedAt = performance.now();
      document.documentElement.classList.remove('aria-enhanced');
      release();
      trail.length = 0;
      last = 0;
      return;
    }
    if (!back) {
      if (loading) return;
      loading = true;
      Promise.all([image('back.jpg'), image(REST + '.webp')]).then(([bg, first]) => {
        back = bg;
        bitmaps.set(REST, first);
        peak = 1;
        sync();
      }).catch(() => {
        loading = false;
        document.documentElement.classList.remove('aria-enhanced');
      });
      return;
    }
    const now = performance.now();
    if (!revealStart) revealStart = now;
    else if (pausedAt) revealStart += now - pausedAt;
    pausedAt = 0;
    if (!raf) raf = requestAnimationFrame(tick);
    pump();
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smooth(a, b, v) {
    var t = clamp((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  var seed = 20261226;
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  // w = natural frequency, z = damping ratio (slightly below 1 gives a soft settle).
  function spring(o, goal, w, z, dt, top, lo, hi) {
    o.v = clamp(o.v + (w * w * (goal - o.p) - 2 * z * w * o.v) * dt, -top, top);
    o.p += o.v * dt;
    if (Number.isFinite(lo)) {
      const bounded = clamp(o.p, lo, hi);
      if (bounded !== o.p) o.v = 0;
      o.p = bounded;
    }
  }
  function yawFor(t) {
    return clamp(t < 0 ? REST * (1 + t) : REST + (TURN_MAX - REST) * t, TURN_MIN, TURN_MAX);
  }

  var head = { p: REST, v: 0 }, roll = { p: 0, v: 0 }, pitch = { p: 0, v: 0 };
  var shift = { p: 0, v: 0 }, eyeX = { p: 0, v: 0 }, eyeY = { p: 0, v: 0 };
  var tx = 0, ty = 0, goal = REST, delayed = REST, trail = [], last = 0, clock = 0;
  var pointerActive = false, idleWeight = 1;
  var saccadeX = 0, saccadeY = 0, nextSaccade = 0;
  var viewFaceX = 863.8, sceneKey = '', frameCount = 0, lastTick = 0;

  var touchHold = 0;
  function release() {
    clearTimeout(touchHold);
    pointerActive = false;
    tx = 0; ty = 0;
  }
  function touchRelease(e) {
    if (e.pointerType === 'mouse') return;
    clearTimeout(touchHold);
    touchHold = setTimeout(release, 2200);
  }
  function leave(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    release();
  }
  function look(e) {
    if (!active || !Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
    var W = innerWidth, H = innerHeight;
    var k = Math.max(W / 1280, H / 720), ox = (W - 1280 * k) * 0.7, oy = (H - 720 * k) / 2;
    var face = clamp(viewFaceX, W * 0.15, W * 0.85), x = e.clientX;
    pointerActive = true;
    tx = clamp(x < face ? (x - face) / (face * 0.85) : (x - face) / ((W - face) * 0.9), -1, 1);
    ty = clamp(Math.tanh(((e.clientY - oy) / k - 292) / 224), -1, 1);
  }
  ['pointermove', 'pointerdown'].forEach(function (type) {
    addEventListener(type, look, { passive: true });
  });
  addEventListener('pointerup', touchRelease, { passive: true });
  addEventListener('pointercancel', function (e) {
    if (e.pointerType !== 'mouse') release();
  }, { passive: true });
  addEventListener('blur', release);
  document.documentElement.addEventListener('pointerleave', leave);
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) release(); });
  // Eye pixels are constant until the pose changes; avoid reading the large
  // compositing canvas back to the CPU on every gaze update.
  const eyeSources = [null, null], out = P.createImageData(65, 51);
  // Conservative elliptical socket masks. The old radial warp reached 30 px,
  // including eyelids and skin, and clamping to a 65 x 51 patch is not an eye
  // boundary. These masks keep all brow / lid / skin pixels exactly unchanged.
  function socket(index, side) {
    const [cx, cy] = EYES[index][side];
    return { x: cx - (side ? 5 : 4), y: cy + 1, rx: side ? 34 : 29, ry: side ? 24 : 23 };
  }
  function boundGaze(x, y) {
    // Do not add the already-baked rightward gaze a second time. Keep a small
    // rigid-looking range for these painted, non-skeletal frames.
    return { x: clamp(x, -6, 3), y: clamp(y, -2.8, 2.8) };
  }
  function moveEye(index, side, dx, dy, capture) {
    const [cx, cy] = EYES[index][side], shape = socket(index, side);
    var x0 = Math.round(cx) - 32 - X0, y0 = Math.round(cy) - 25, w = 65, h = 51;
    if (!eyeSources[side] || eyeSources[side].index !== index) {
      P.clearRect(0, 0, w, h);
      P.drawImage(bitmaps.get(index), x0, y0, w, h, 0, 0, w, h);
      eyeSources[side] = { index, data: P.getImageData(0, 0, w, h).data };
    }
    const bounded = boundGaze(dx, dy);
    dx = bounded.x;
    dy = bounded.y;
    var a = eyeSources[side].data, b = out.data;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var rx = x0 + X0 + x - shape.x, ry = y0 + y - shape.y;
      var radius = Math.hypot(rx / shape.rx, ry / shape.ry);
      // The outermost ring is fixed: interpolation cannot cross the socket.
      var f = 1 - smooth(0.62, 1, radius), q = (y * w + x) * 4;
      var sx = clamp(x - dx * f, 0, w - 1.001), sy = clamp(y - dy * f, 0, h - 1.001);
      var ix = sx | 0, iy = sy | 0, u = sx - ix, v = sy - iy, p = (iy * w + ix) * 4;
      for (var c = 0; c < 4; c++) {
        b[q + c] = (a[p + c] * (1 - u) + a[p + 4 + c] * u) * (1 - v)
          + (a[p + w * 4 + c] * (1 - u) + a[p + w * 4 + 4 + c] * u) * v;
      }
    }
    P.putImageData(out, 0, 0);
    if (capture) return { source: Array.from(a), output: Array.from(out.data), mask: shape, gaze: bounded, origin: [x0 + X0, y0] };
    sctx.drawImage(patch, x0, y0);
  }

  function frameNear(j) {
    if (bitmaps.has(j)) return j;
    for (var d = 1; d <= N; d++) {
      if (bitmaps.has(j - d)) return j - d;
      if (bitmaps.has(j + d)) return j + d;
    }
    return -1;
  }

  function tick(now) {
    if (!active) return;
    raf = requestAnimationFrame(tick);
    var dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (!revealStart) return;
    clock = calm ? 0 : Math.max(0, (now - revealStart) / 1000);
    frameCount++;

    // Autonomous life only takes over when no pointer is present. While the
    // visitor is pointing, the gaze stays locked on the cursor.
    var idleGoal = pointerActive ? 0 : 1;
    if (calm) idleWeight = 0;
    else idleWeight += (idleGoal - idleWeight) * (1 - Math.exp(-dt * (idleGoal ? 1.8 : 4.8)));
    var env = calm ? 0 : smooth(0.8, 2.6, clock);
    var idleX = (0.17 * Math.sin(clock * 0.42 + 0.4) + 0.055 * Math.sin(clock * 0.23 + 2.0)) * idleWeight * env;
    var idleY = (0.12 * Math.sin(clock * 0.35 + 1.2) + 0.04 * Math.sin(clock * 0.56 + 0.3)) * idleWeight * env;
    var ex = pointerActive ? tx : tx * (1 - idleWeight) + idleX;
    var ey = pointerActive ? ty : ty * (1 - idleWeight) + idleY;

    goal = yawFor(ex);
    trail.push([now, goal]);
    var delay = calm ? 0 : 110;
    while (trail.length && now - trail[0][0] >= delay) delayed = trail.shift()[1];
    if (calm) { delayed = goal; trail.length = 0; }

    var yawBias = goal >= REST
      ? (goal - REST) / (TURN_MAX - REST)
      : (goal - REST) / (REST - TURN_MIN);
    yawBias = clamp(yawBias, -1, 1);
    var follow = calm ? 0.2 : 1;
    var rollGoal = follow * (0.045 * ex + 0.010 * yawBias)
      + follow * 0.011 * idleWeight * env * Math.sin(clock * 0.29 + 0.6);
    var shiftGoal = follow * (6.5 * ex + 2.0 * yawBias);
    var pitchGoal = follow * 7.2 * ey;

    if (!calm && now >= nextSaccade) {
      saccadeX = (rnd() * 2 - 1) * 1.05;
      saccadeY = (rnd() * 2 - 1) * 0.55;
      nextSaccade = now + 1300 + rnd() * 2300;
    }
    if (calm) { saccadeX = 0; saccadeY = 0; }
    var remaining = goal - head.p;
    // Keep the gaze spring bounded too, including rapid reversals and overshoot.
    var lead = clamp(ex * 4.5 + remaining * 0.06, -4, 3);
    var eyeGoalX = boundGaze(lead + (calm ? 0 : saccadeX), 0).x;
    var eyeGoalY = boundGaze(0, ey * 2.8 + (calm ? 0 : saccadeY)).y;

    for (var left = dt; left > 0;) {
      var s = Math.min(left, 1 / 120);
      spring(head, delayed, 7.6, 1.0, s, 135);
      spring(roll, rollGoal, 5.7, 0.80, s, 0.85);
      spring(pitch, pitchGoal, 5.0, 0.84, s, 55);
      spring(shift, shiftGoal, 4.1, 0.90, s, 48);
      spring(eyeX, eyeGoalX, 28, 0.86, s, 280, -6, 3);
      spring(eyeY, eyeGoalY, 28, 0.86, s, 280, -2.8, 2.8);
      left -= s;
    }

    var j = clamp(Math.round(head.p), 0, N);
    if (window.__miaFirstFrame) plan(j);
    j = frameNear(j);
    if (j < 0) return;
    painted = j;
    var dx = eyeX.p;
    if (dx > 0) dx *= 1 - 0.7 * smooth(30, 70, j);   // footage is already looking right in turned frames
    dx -= 7 * smooth(16, 50, j) * (1 - smooth(58, 85, j)); // reset the recorded side glance near front
    const bounded = boundGaze(dx, eyeY.p);
    dx = bounded.x;
    var dy = bounded.y, far = 1 - smooth(72, 88, j);
    var key = j + ',' + dx.toFixed(2) + ',' + dy.toFixed(2);
    if (key !== sceneKey) {
      sctx.clearRect(0, 0, scene.width, scene.height);
      sctx.drawImage(bitmaps.get(j), 0, 0);
      moveEye(j, 0, dx, dy);
      if (far > 0) moveEye(j, 1, dx * far, dy * far);
      sceneKey = key;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.drawImage(back, 0, 0); // Opaque JPEG already covers the full stage.

    var enterT = calm ? 1 : clamp((now - revealStart) / 700, 0, 1);
    var enterE = 1 - Math.pow(1 - enterT, 3);
    var breath = calm ? 0 : Math.sin(clock * 1.55);
    var breath2 = calm ? 0 : Math.sin(clock * 1.55 - 0.65);
    var sx = (1 + 0.0034 * breath) * (0.986 + 0.014 * enterE);
    var sy = (1 + 0.0038 * breath2 - pitch.p / 7.2 * 0.0064) * (0.986 + 0.014 * enterE);
    var bob = 1.7 * breath2;

    ctx.save();
    ctx.globalAlpha = enterE;
    ctx.translate(PIVOT_X + shift.p, PIVOT_Y + BLEED + pitch.p + bob + (1 - enterE) * 26);
    ctx.rotate(roll.p + (calm ? 0 : (1 - enterE) * 0.008));
    ctx.scale(sx, sy);
    ctx.translate(-PIVOT_X, -PIVOT_Y);
    ctx.drawImage(scene, X0, 0);
    ctx.restore();

    // Hold the poster until the reference frame is truly painted at a visible opacity.
    if (enterE > 0.55 && !document.documentElement.classList.contains('aria-enhanced')) {
      if (!window.__miaFirstFrame) window.__miaFirstFrame = performance.now();
      document.documentElement.classList.add('aria-enhanced');
    }

    var W = innerWidth, H = innerHeight, k = Math.max(W / 1280, H / 720), ox = (W - 1280 * k) * 0.7;
    viewFaceX = ox + k * (PIVOT_X + shift.p + Math.cos(roll.p) * (C - PIVOT_X) - Math.sin(roll.p) * (300 - PIVOT_Y));
    lastTick = now;
  }
  cv.addEventListener('mia:motion', sync);
  sync();

  if (location.hash === '#motion-debug') {
    Object.defineProperty(window, '__miaMotion', {
      configurable: true,
      value: {
        // Test the production renderer without drawing a synthetic test eye.
        auditGaze: async function (index, side, dx, dy) {
          if (!Number.isInteger(index) || index < 0 || index > N || ![0, 1].includes(side)) throw Error('Invalid eye');
          const old = bitmaps.get(index);
          bitmaps.set(index, await image(index + '.webp'));
          const result = moveEye(index, side, dx, dy, true);
          eyeSources[side] = null;
          if (old) bitmaps.set(index, old); else bitmaps.delete(index);
          return result;
        },
        snapshot: function () {
          return {
            frame: clamp(Math.round(head.p), 0, N), head: head.p, goal: goal, delayed: delayed,
            roll: roll.p, pitch: pitch.p, shift: shift.p, eyeX: eyeX.p, eyeY: eyeY.p,
            tx: tx, ty: ty, idleWeight: idleWeight, pointerActive: pointerActive, calm: calm,
            ready: bitmaps.size, total: EYES.length, loaded: !!back && bitmaps.has(REST), revealStart,
            active, painted, peak, limit: LIMIT, pending: pending.size, failed: failed.size,
            framesPainted: frameCount, lastTick: lastTick, viewFaceX: viewFaceX
          };
        }
      }
    });
  }

})();
