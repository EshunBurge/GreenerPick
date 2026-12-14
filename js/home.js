/* GreenerPick home: loader, data-driven bits (category slabs, floating pills, records, meters), word reveals. */
(function () {
  'use strict';
  var cats = window.GP_CATS, D = window.GP_DATA;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var total = cats.reduce(function (n, c) { return n + c.items.length; }, 0);
  var by = function (id) { return cats.filter(function (c) { return c.id === id; })[0]; };

  document.body.classList.add('home');
  var hdr = document.querySelector('.site-header'), nums = $('numbers'), stg = $('story');
  function hstate() {
    if (!hdr) return; var y = 34, sr = stg.getBoundingClientRect(), dark = false;
    ['numbers', 'orbit', 'cta'].forEach(function (id) { var r = $(id).getBoundingClientRect(); if (r.top < y && r.bottom > y) dark = true; });
    var paper = !dark && sr.bottom < y;
    hdr.classList.toggle('dark', dark); hdr.classList.toggle('paper', paper);
  }
  window.addEventListener('scroll', hstate, { passive: true }); hstate();

  var sc = document.querySelector('[data-counter]'); if (sc) sc.dataset.count = total;
  Array.prototype.forEach.call(document.querySelectorAll('[data-total]'), function (e) { e.textContent = total; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-ncats]'), function (e) { e.textContent = cats.length; });

  /* loader */
  var L = $('loader');
  if (L && getComputedStyle(L).display !== 'none') {
    document.body.classList.add('loading');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches, num = $('lnum'), t0 = performance.now(), dur = reduce ? 500 : 1700, done = false;
    (function tick(now) {
      var p = Math.min(1, (now - t0) / dur), n = Math.round((1 - Math.pow(1 - p, 2.2)) * 100);
      L.style.setProperty('--p', n + '%'); num.textContent = ('00' + n).slice(-3);
      if (p < 1) requestAnimationFrame(tick); else setTimeout(finish, 150);
    })(t0);
    function finish() { if (done) return; done = true; L.classList.add('done'); document.body.classList.remove('loading'); try { sessionStorage.setItem('gp-seen', '1'); } catch (e) {} setTimeout(function () { L.remove(); }, 1500); }
    setTimeout(finish, 4500);
  }

  /* meters in the product chapter: how many entries each database holds */
  var mt = $('meters');
  if (mt) {
    var pick = ['cars', 'sat', 'home', 'charger'].map(by), max = Math.max.apply(null, pick.map(function (c) { return c.items.length; }));
    mt.innerHTML = pick.map(function (c) {
      var n = Math.max(1, Math.round(5 * Math.sqrt(c.items.length / max))), h = '';
      for (var j = 0; j < 5; j++) h += '<i' + (j < n ? ' class="f"' : '') + '></i>';
      return '<div class="mrow"><b>' + esc(c.label) + ' · ' + c.items.length + '</b><span class="tr">' + h + '</span></div>';
    }).join('');
  }

  /* floating category pills (green statement section) */
  var TOP = [[4, 9, -6], [27, 20, 5], [52, 8, -4], [74, 19, 7]], BOT = [[3, 76, 5], [24, 88, -7], [45, 77, 4], [64, 88, -5], [82, 76, 6]];
  function pillHtml(c, pos) { return '<a href="explore.html#' + c.id + '" style="left:' + pos[0] + '%;top:' + pos[1] + '%;--rot:' + pos[2] + 'deg"><b>' + c.roman + '</b>' + esc(c.label) + '</a>'; }
  var ft = $('fltop'), fb = $('flbot');
  if (ft) { ft.innerHTML = cats.slice(0, 4).map(function (c, i) { return pillHtml(c, TOP[i]); }).join(''); fb.innerHTML = cats.slice(4).map(function (c, i) { return pillHtml(c, BOT[i]); }).join(''); }

  /* category list */
  var sl = $('slabs');
  var TH = {"cars": ["assets/img/web-rivian-thumb.jpg", "car"], "solar": ["assets/img/web-solar-thumb.jpg", "solarpanel"], "battery": ["assets/img/web-powerwall-thumb.jpg", "battery"], "heatpump": ["assets/img/web-heatpump-full.jpg", "home"], "charger": ["assets/img/web-charger-thumb.jpg", "truck"], "home": ["assets/img/web-band-full.jpg", "appliances"], "hpwh": ["assets/img/web-hpwh-thumb.jpg", "appliances"], "power": ["assets/img/web-power-thumb.jpg", "trailer"], "mobility": ["assets/img/web-mobility-thumb.jpg", "home"], "sat": ["assets/img/web-sat-thumb.jpg", "home"], "moto": ["assets/img/web-moto-thumb.jpg", "home"], "lawn": ["assets/img/web-lawn-thumb.jpg", "home"], "incent": ["assets/img/web-band-full.jpg", "home"]};
  if (sl) sl.innerHTML = cats.map(function (c) { return '<a href="explore.html#' + c.id + '">' + (TH[c.id] ? '<span class="th" style="background-image:' + (TH[c.id][0] ? 'url(' + TH[c.id][0] + '),' : '') + 'url(assets/img/' + TH[c.id][1] + '.jpg)"></span>' : '<span class="th ph">' + esc(c.roman) + '</span>') + '<span class="rn2">' + esc(c.roman) + '</span><span class="nm">' + esc(c.label) + '<small>' + esc(c.blurb.split('. ')[0].replace(/\.$/, '')) + '</small></span><span class="ct">' + c.items.length + ' entries</span><span class="ar">\u2192</span></a>'; }).join('');

  /* record cards (computed from the data, so they never drift) */
  var rc = $('recs');
  if (rc) {
    var cars = by('cars').items, minC = cars.slice().sort(function (a, b) { return a.price - b.price; })[0], maxR = cars.filter(function (c) { return c.range; }).sort(function (a, b) { return b.range - a.range; })[0];
    var sol = D.solar.filter(function (s) { return s.eff; }).sort(function (a, b) { return b.eff - a.eff; })[0], wh = D.hpwh.filter(function (s) { return s.uef; }).sort(function (a, b) { return b.uef - a.uef; })[0];
    var cd = [['Cars', money(minC.price), 'Cheapest electric car', minC.name + ', ' + minC.year], ['Cars', maxR.range + ' mi', 'Longest range', maxR.name + ', ' + maxR.year], ['Solar', sol.eff + '%', 'Most efficient panel', sol.brand + ' ' + sol.name], ['Water heaters', wh.uef.toFixed(2), 'Best UEF', wh.brand + ' ' + wh.name]];
    rc.innerHTML = cd.map(function (x) { return '<div class="rcard"><span class="pill">' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b><span class="lab">' + esc(x[2]) + '</span><p>' + esc(x[3]) + '</p></div>'; }).join('');
  }

  /* live matcher demo */
  var mout = $('m-out');
  if (mout && window.GP_MATCH) {
    var evs = window.GP_CARS.filter(function (c) { return c.fuel === 'EV'; }), use = 'commute', sizeOf = { commute: 2, family: 3, adventure: 3, work: 5 };
    Array.prototype.forEach.call(document.querySelectorAll('[data-ncars]'), function (e) { e.textContent = evs.length; });
    var pri = 'price', PL = ['', 'None', 'Some', 'Good', 'A lot', 'Max'];
    var paintM = function () {
      var a = { budget: +$('m-budget').value, range: +$('m-range').value, size: sizeOf[use], seats: use === 'family' ? 5 : 4, use: use, perf: +$('m-perf').value, style: 2, charging: 'home', priority: pri, cargo: 'mid', brand: 'any', fresh: 'any' };
      $('m-bt').textContent = money(a.budget); $('m-rt').textContent = a.range + ' mi'; $('m-pt').textContent = PL[a.perf];
      var r = window.GP_MATCH.rankCars(a, evs), list = r.top.slice(0, 5);
      mout.innerHTML = list.map(function (x, i) { return '<li style="animation-delay:' + (i * 60) + 'ms"><span class="n">0' + (i + 1) + '</span><span class="nm">' + esc(x.car.name) + '<small>' + money(x.car.price) + (x.car.range ? ' · ' + x.car.range + ' mi' : '') + (i === 0 && r.why ? ' · ' + esc(r.why[0] || '') : '') + '</small></span><span class="pc">' + Math.round(x.pct) + '%</span><span class="bar"><b style="width:0"></b></span></li>'; }).join('');
      requestAnimationFrame(function () { requestAnimationFrame(function () { Array.prototype.forEach.call(mout.querySelectorAll('.bar b'), function (b, i) { b.style.width = list[i].pct + '%'; }); }); });
      var j = { b: a.budget, r: a.range, z: a.size, s: a.seats, u: a.use, p: a.perf, y: 2, c: 'home', o: pri, g: 'mid', n: 'any', f: 'any' };
      $('m-full').href = 'quiz.html#r=' + encodeURIComponent(JSON.stringify(j));
    };
    ['m-budget', 'm-range', 'm-perf'].forEach(function (id) { $(id).addEventListener('input', paintM); });
    $('m-use').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; use = b.dataset.u; Array.prototype.forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', c === b); }); paintM(); });
    $('m-pri').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; pri = b.dataset.p; Array.prototype.forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', c === b); }); paintM(); });
    paintM();
  }

  /* satellites */
  var ss = $('satstats');
  if (ss && D.sat) {
    var cnt = {}; D.sat.forEach(function (x) { cnt[x.tag] = (cnt[x.tag] || 0) + 1; });
    var nm = { active: 'operating', ending: 'ending soon', retired: 'retired', lost: 'lost', planned: 'planned' };
    ss.innerHTML = Object.keys(cnt).map(function (k) { return '<span><b>' + cnt[k] + '</b>' + (nm[k] || k) + '</span>'; }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-nsat]'), function (e) { e.textContent = D.sat.length; });
  }

  /* count-ups when scrolled into view */
  var cus = document.querySelectorAll('[data-cu]');
  Array.prototype.forEach.call(cus, function (e) {
    var to = e.dataset.cu === 'static' ? +e.dataset.to : parseInt(e.dataset.cu === 'data-total' ? total : cats.length, 10); e._to = to; e._suf = e.dataset.suf || ''; e.textContent = '0' + e._suf;
  });
  function countUp(e) { var t0 = performance.now(), to = e._to; (function tick(now) { var p = Math.min(1, (now - t0) / 1400); e.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))) + e._suf; if (p < 1) requestAnimationFrame(tick); })(t0); }

  /* sharp scroll reveals */
  var rvs = document.querySelectorAll('.rv, .catlist a, .rcard, .nums > div');
  Array.prototype.forEach.call(rvs, function (e, i) { if (!e.classList.contains('rv')) { e.classList.add('rv'); e.style.transitionDelay = ((i % 4) * 70) + 'ms'; } });
  if ('IntersectionObserver' in window) { var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); } }); }, { threshold: .12 }); Array.prototype.forEach.call(document.querySelectorAll('.rv'), function (e) { io2.observe(e); });
    var io3 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { if (e.target._to != null) countUp(e.target); else e.target.classList.add('in'); io3.unobserve(e.target); } }); }, { threshold: .35 });
    Array.prototype.forEach.call(cus, function (e) { io3.observe(e); }); var st3 = document.querySelector('.steps3'); if (st3) io3.observe(st3); }
  else Array.prototype.forEach.call(document.querySelectorAll('.rv'), function (e) { e.classList.add('in'); });

  /* word reveal */
  function wrap(el) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var f = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (w) { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; } var o = document.createElement('span'); o.className = 'w'; var i = document.createElement('span'); i.textContent = w; i.style.setProperty('--i', n++); o.appendChild(i); f.appendChild(o); });
          node.replaceChild(f, ch);
        } else if (ch.nodeType === 1) walk(ch);
      });
    })(el);
  }
  var rv = document.querySelectorAll('.reveal'); Array.prototype.forEach.call(rv, wrap);
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .25 }); Array.prototype.forEach.call(rv, function (e) { io.observe(e); }); }
  else Array.prototype.forEach.call(rv, function (e) { e.classList.add('in'); });
})();

/* parallax, spotlight, magnetic buttons, card tilt */
(function () {
  var pe = Array.prototype.slice.call(document.querySelectorAll('[data-p]')), ticking = false;
  function par() { ticking = false; var vh = window.innerHeight; pe.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return; e.style.transform = 'translateY(' + ((r.top + r.height / 2 - vh / 2) * parseFloat(e.dataset.p)).toFixed(1) + 'px)'; }); }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true }); par();
  Array.prototype.forEach.call(document.querySelectorAll('.spot'), function (s) { s.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }); });
  if (window.matchMedia('(hover: hover)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.btn'), function (b) { b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px'; }); b.addEventListener('pointerleave', function () { b.style.translate = ''; }); });
    Array.prototype.forEach.call(document.querySelectorAll('.tilt, .rcard'), function (t) { t.addEventListener('pointermove', function (e) { var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = 'perspective(900px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg) translateY(-4px)'; }); t.addEventListener('pointerleave', function () { t.style.transform = ''; }); });
  }
})();
