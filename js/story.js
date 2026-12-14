/* GreenerPick — scroll-controlled story.
   Scrolling scrubs the video (all-intra encode, so any frame seeks instantly)
   and drives each chapter's title + animation from the same smoothed progress. */
(function () {
  'use strict';
  var story = document.getElementById('story');
  var stage = document.getElementById('stage');
  var video = document.getElementById('scrub');
  var hint = document.getElementById('hint');
  var introMark = document.getElementById('introMark') || document.createElement('i');
  var vcard = document.getElementById('vcard');
  var segs = document.getElementById('segs');
  var INTRO = 0, DWELL = 0.08, HOLD = 1.35;                // first 7% of the scroll is a plain cream screen; the video fades in over it
  var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter'));
  var rail = document.querySelector('.rail');
  var stepCount = document.querySelector('.step-count');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DURATION = 10;               // seconds of video; replaced once metadata loads
  var FADE = 0.5;                 // seconds of video time for chapter fade in/out
  var target = 0, cur = 0, last = performance.now();
  var introStart = null, introP = 0, introT = 0, introE = 0;

  var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var ease = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
  var ease4 = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 5); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ---- prepare chapters ---- */
  chapters.forEach(function (ch, i) {
    ch._s = parseFloat(ch.dataset.start);
    ch._e = parseFloat(ch.dataset.end);
    var h = ch.querySelector('[data-words]');
    ch._words = [];
    if (h) {
      var raw = h.textContent.trim().split(/\s+/), hl = false;
      var words = raw.map(function (w) { var st = w.charAt(0) === '_', en = w.charAt(w.length - 1) === '_'; if (st) hl = true; var o = { t: w.replace(/_/g, ''), h: hl }; if (en) hl = false; return o; });
      h.setAttribute('aria-label', words.map(function (w) { return w.t; }).join(' '));
      h.innerHTML = words.map(function (w) { return '<span class="word' + (w.h ? ' hl' : '') + '" aria-hidden="true"><span>' + w.t + '</span></span>'; }).join(' ');
      ch._words = Array.prototype.slice.call(h.querySelectorAll('.word > span'));
    }
    ch._chips = Array.prototype.slice.call(ch.querySelectorAll('[data-chips] .chip'));
    ch._counter = ch.querySelector('[data-counter]');
    ch._energy = Array.prototype.slice.call(ch.querySelectorAll('[data-energy]'));
    ch._energy.forEach(function (p) { var L = p.getTotalLength(); p._L = L; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    ch.querySelectorAll('.sub, .eyebrow, .cta-row').forEach(function (el) { el.style.willChange = 'opacity, transform'; });
  });

  /* ---- chapter dots ---- */
  var labels = ['Hello', 'Your life', 'Compare', 'No compromise', 'Go'];
  chapters.forEach(function (ch, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Go to: ' + labels[i]);
    b.innerHTML = '<span>' + labels[i] + '</span>';
    b.addEventListener('click', function () { goTo(DWELL + (1 - DWELL) * clamp((ch._s + (ch._e - ch._s) * 0.55 - HOLD) / (DURATION - HOLD), 0, 1)); });
    rail.appendChild(b);
  });
  var dots = rail.querySelectorAll('button');
  chapters.forEach(function (ch) {
    var sg = document.createElement('i'); sg.style.flexGrow = (ch._e - ch._s).toFixed(2);
    sg.innerHTML = '<b></b>'; segs.appendChild(sg); ch._seg = sg.firstChild;
  });

  function storyMetrics() {
    var top = story.getBoundingClientRect().top + window.scrollY;
    return { top: top, span: Math.max(1, story.offsetHeight - window.innerHeight) };
  }
  function goTo(p) {
    var m = storyMetrics();
    window.scrollTo({ top: m.top + p * m.span, behavior: reduce ? 'auto' : 'smooth' });
  }
  function readScroll() {
    var m = storyMetrics();
    target = clamp((window.scrollY - m.top) / m.span, 0, 1);
  }

  /* ---- video readiness (incl. iOS, which needs a gesture before it will seek) ---- */
  function ready() { stage.classList.add('ready'); }
  video.addEventListener('loadedmetadata', function () { if (video.duration) DURATION = video.duration; });
  video.addEventListener('loadeddata', ready);
  video.addEventListener('canplay', ready);
  function unlock() {
    var p = video.play();
    if (p && p.then) p.then(function () { video.pause(); }).catch(function () {});
    window.removeEventListener('touchstart', unlock);
    window.removeEventListener('pointerdown', unlock);
  }
  window.addEventListener('touchstart', unlock, { passive: true });
  window.addEventListener('pointerdown', unlock, { passive: true });
  video.load();


  /* ---- the video card travels from section to section ---- */
  var POSES = {
    d: [{ x: 64, y: 62, w: 100 }, { x: 66, y: 52, w: 92 }, { x: 68, y: 52, w: 90 }, { x: 64, y: 52, w: 96 }, { x: 62, y: 52, w: 92 }],
    m: [{ x: 50, y: 78, w: 150 }, { x: 50, y: 78, w: 156 }, { x: 50, y: 78, w: 150 }, { x: 50, y: 78, w: 158 }, { x: 50, y: 78, w: 150 }]
  };
  /* median colour of the video's outer band, 4 samples a second: the stage background follows it so the video melts into the page */
  var EDGE = [[226,223,197],[225,223,196],[225,222,195],[225,222,195],[225,222,195],[225,222,195],[225,222,195],[225,222,195],[226,222,196],[226,222,196],[225,222,195],[225,221,195],[225,221,194],[225,221,194],[225,221,194],[225,221,193],[224,219,193],[224,219,193],[224,219,193],[223,218,192],[223,218,192],[224,218,193],[224,219,193],[224,219,193],[224,219,193],[224,219,192],[224,218,189],[221,211,178],[212,197,161],[203,182,143],[200,175,132],[197,172,130],[193,168,127],[188,165,124],[183,160,120],[181,158,118],[179,157,116],[176,153,116],[176,153,115],[175,152,115]];
  function edgeAt(t) {
    var f = clamp(t * 4, 0, EDGE.length - 1.001), i = Math.floor(f), k = f - i, a = EDGE[i], b = EDGE[i + 1];
    return 'rgb(' + [0, 1, 2].map(function (n) { return Math.round(a[n] + (b[n] - a[n]) * k); }).join(',') + ')';
  }
  var smooth = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  function placeCard(t) {
    var P = window.innerWidth <= 760 ? POSES.m : POSES.d, n = chapters.length, idx = 0, i;
    for (i = 0; i < n; i++) if (t >= chapters[i]._s - 0.001) idx = i;
    var a = P[idx], b = a, k = 0;
    for (i = 0; i < n - 1; i++) {
      var B = chapters[i]._e, d = t - B;
      if (Math.abs(d) < 0.5) { a = P[i]; b = P[i + 1]; k = smooth((d + 0.5) / 1); break; }
    }
    var m = function (f) { return a[f] + (b[f] - a[f]) * k; };
    vcard.style.left = m('x').toFixed(2) + 'vw'; vcard.style.top = m('y').toFixed(2) + 'vh';
    vcard.style.width = m('w').toFixed(2) + 'vw'; vcard.style.setProperty('--s', (1 + 0.08 * clamp(t / DURATION, 0, 1) + 0.12 * (1 - introE) + 0.05 * clamp(cur / DWELL, 0, 1)).toFixed(4));
  }

  /* ---- per-frame update ---- */
  function render(t, p) {
    var activeIdx = 0;
    chapters.forEach(function (ch, i) {
      var inP = clamp((t - ch._s) / FADE, 0, 1);
      var outP = clamp((t - (ch._e - FADE)) / FADE, 0, 1);
      var last = i === chapters.length - 1;
      var first = i === 0;
      if (first) inP = Math.max(inP, introP);      // first title plays on load
      if (last) outP = 0;                          // final chapter stays to the end
      var inside = t >= ch._s - 0.001 && (t < ch._e || last);
      var vis = inside ? ease(inP) * (1 - ease(outP)) : 0;
      if (first && t <= ch._s + 0.001) vis = ease(introP);
      ch.classList.toggle('on', vis > 0.01);
      ch.style.opacity = vis.toFixed(3);
      ch.style.transform = 'none';
      if (inside) activeIdx = i;

      if (vis <= 0.01) return;
      var local = t - ch._s;

      // words rise in one by one
      ch._words.forEach(function (w, k) {
        var wp = ease4(clamp(inP * 1.6 - k * 0.16, 0, 1)), wo = ease4(clamp(outP * 1.6 - k * 0.1, 0, 1));
        w.style.setProperty('--wy', ((1 - wp) * 112 - wo * 112).toFixed(1) + '%');
      });
      // sub-copy / buttons follow the title
      ch.querySelectorAll('.eyebrow, .sub, .cta-row').forEach(function (el, k) {
        var ep = ease(clamp(inP * 1.4 - 0.25 - k * 0.1, 0, 1));
        if (el.classList.contains('eyebrow')) ep = ease(clamp(inP * 1.6, 0, 1));
        el.style.opacity = ep.toFixed(3);
        el.style.transform = 'translateY(' + ((1 - ease4(ep)) * 22 - ease4(outP) * 18).toFixed(1) + 'px)'; el.style.clipPath = 'inset(0 0 ' + ((1 - ease4(ep)) * 100).toFixed(1) + '% 0)';
      });
      // quiz-topic chips pop in with the scroll
      ch._chips.forEach(function (c, k) {
        c.style.setProperty('--co', ease(clamp((local - 0.3 - k * 0.1) / 0.28, 0, 1)).toFixed(3));
      });
      // counter counts up with the scroll
      if (ch._counter) {
        var n = parseInt(ch._counter.dataset.count, 10) || 0;
        ch._counter.querySelector('.num').textContent = Math.round(n * ease(clamp((local - 0.25) / 1.3, 0, 1)));
      }
      // energy lines draw themselves along the scroll
      ch._energy.forEach(function (path, k) {
        path.style.strokeDashoffset = (path._L * (1 - ease(clamp((local - 0.2 - k * 0.1) / 1.0, 0, 1)))).toFixed(1);
      });
    });

    dots.forEach(function (d, i) { d.classList.toggle('active', i === activeIdx); });
    stage.setAttribute('data-theme', chapters[activeIdx].dataset.theme || 'cream');
    placeCard(t);
    var bg = edgeAt(t); stage.style.backgroundColor = bg; document.documentElement.style.setProperty('--stage', bg);
    stepCount.innerHTML = '<i>0</i>' + (activeIdx + 1) + ' / 05';
    chapters.forEach(function (ch) { ch._seg.style.transform = 'scaleX(' + clamp((t - ch._s) / (ch._e - ch._s), 0, 1).toFixed(4) + ')'; });
    hint.style.opacity = p > 0.012 ? 0 : 1;
  }

  function frame(now) {
    var dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (introStart === null && video.readyState >= 2 && !document.body.classList.contains('loading')) introStart = now;
    if (introStart === null && now > 9000) introStart = now;
    var el = introStart === null ? 0 : now - introStart;
    introP = clamp(el / 1300, 0, 1);
    introE = 1 - Math.pow(1 - clamp(el / 2600, 0, 1), 3);        // the vehicle drives in on load
    introT = HOLD * introE;
    // critically-damped-ish follow so scrubbing feels smooth, not steppy
    cur = reduce ? target : lerp(cur, target, 1 - Math.exp(-dt * 7));
    if (Math.abs(cur - target) < 0.00005) cur = target;
    var vp = clamp((cur - DWELL) / (1 - DWELL), 0, 1);
    var t = introT + vp * (DURATION - introT);
    var vOp = ease(clamp(el / 700, 0, 1));
    vcard.style.opacity = (video.readyState >= 2 ? vOp : 0).toFixed(3);
    introMark.style.opacity = (1 - clamp(vOp * 1.15, 0, 1)).toFixed(3);
    introMark.style.transform = 'translateY(' + (-vOp * 40).toFixed(1) + 'px) scale(' + (1 - vOp * 0.06).toFixed(3) + ')';
    if (video.readyState >= 2 && Math.abs(video.currentTime - t) > 1 / 100) {
      try { video.currentTime = Math.min(t, DURATION - 0.001); } catch (e) {}
    }
    render(t, cur);
    requestAnimationFrame(frame);
  }

  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', readScroll);
  readScroll(); cur = target;
  requestAnimationFrame(frame);
})();
