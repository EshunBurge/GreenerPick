/* GreenerPick matcher: (A) 7-question car quiz scored against the live car database, (B) 5-question home plan. */
(function () {
  'use strict';
  var D = window.GP_DATA, allCars = window.GP_CARS.filter(function (c) { return c.fuel !== 'Hydrogen'; }), cars = allCars;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  var QS = {
    car: [
      { k: 'power', q: 'What kind of powertrain are you open to?', a: [['Fully electric only', 'ev'], ['Electric or plug-in hybrid', 'ev+phev'], ['Plug-in hybrid only', 'phev'], ['Regular hybrid only (no plugging in)', 'hev'], ['Anything that is green', 'any']] },
      { k: 'budget', q: 'What is your budget for the car?', a: [['Under $30,000', 30000], ['$30,000 to $50,000', 50000], ['$50,000 to $75,000', 75000], ['$75,000 to $100,000', 100000], ['More than $100,000', 1e9]] },
      { k: 'range', q: 'How much range do you need?', a: [['Under 200 miles is fine', 150], ['200–250 miles', 200], ['250–300 miles', 250], ['300–350 miles', 300], ['More than 350 miles', 350]] },
      { k: 'size', q: 'What size vehicle do you want?', a: [['Compact car', 1], ['Mid-size car', 2], ['Crossover / SUV', 3], ['Large SUV', 4], ['Truck or van', 5]] },
      { k: 'seats', q: 'How many seats do you need?', a: [['2', 2], ['4', 4], ['5', 5], ['6–7', 6], ['8 or more', 8]] },
      { k: 'use', q: 'What will you use it for most?', a: [['Daily commute', 'commute'], ['Family transport', 'family'], ['Weekend adventures', 'adventure'], ['Work and hauling', 'work']] },
      { k: 'charging', q: 'How will you mostly charge?', a: [['At home overnight', 'home'], ['At work or public chargers', 'public'], ['Lots of long road trips', 'road']] },
      { k: 'priority', q: 'If you had to pick one thing, what matters most?', a: [['The lowest price', 'price'], ['The longest range', 'range'], ['Fast charging', 'charge'], ['Space and comfort', 'space'], ['Performance', 'perf']] },
      { k: 'cargo', q: 'How much cargo room do you need?', a: [['Just groceries', 'small'], ['Weekly shop and sports gear', 'mid'], ['Strollers, luggage, big loads', 'large']] },
      { k: 'brand', q: 'What kind of brand do you like?', a: [['Premium and luxury', 'premium'], ['Mainstream and practical', 'mainstream'], ['No preference', 'any']] },
      { k: 'fresh', q: 'How much do you want up-to-date prices?', a: [['Only rows re-checked this month', 'fresh'], ['Any row is fine', 'any']] },
      { k: 'perf', q: 'How much does performance matter?', a: [['Not at all', 1], ['A little', 2], ['It matters', 3], ['A lot', 4], ['Give me the fastest', 5]] },
      { k: 'style', q: 'How much do looks and luxury matter?', a: [['Not important', 1], ['Somewhat', 2], ['Important', 3], ['Very important', 4], ['Extremely', 5]] }
    ],
    ride: [
      { k: 'budget', q: 'What is your budget?', a: [['Under $700', 700], ['$700 to $1,500', 1500], ['$1,500 to $3,000', 3000], ['More than $3,000', 1e9]] },
      { k: 'range', q: 'How far is a typical ride?', a: [['Under 10 miles', 10], ['10–20 miles', 20], ['20–40 miles', 40], ['Over 40 miles', 60]] },
      { k: 'hills', q: 'How hilly is your route?', a: [['Flat', 1], ['Some hills', 2], ['Steep hills', 3]] },
      { k: 'carry', q: 'Do you need to carry or fold it?', a: [['Light and portable matters', 'light'], ['I will lock it outside', 'park'], ['Neither', 'none']] },
      { k: 'speed', q: 'How fast do you want to go?', a: [['Walking-bike pace is fine (up to 15 mph)', 15], ['Keep up with city traffic (20 mph)', 20], ['As fast as it will go (28 mph)', 28]] },
      { k: 'rider', q: 'How heavy are you, with a bag?', a: [['Under 160 lb', 150], ['160 to 220 lb', 190], ['Over 220 lb', 250]] },
      { k: 'motorimp', q: 'How much does motor power matter?', a: [['Not much', 0.3], ['Somewhat', 1], ['A lot', 2]] },
      { k: 'rangeimp', q: 'How bad is running out of battery?', a: [['I can always plug in', 0.5], ['Annoying', 1], ['A real problem', 2]] },
      { k: 'priceimp', q: 'How strict is your budget?', a: [['I can stretch for the right one', 0.6], ['Fairly strict', 1], ['Hard limit', 2]] }
    ],
    home: [
      { k: 'heat', q: 'What heats your home today?', a: [['Gas furnace or boiler', 'gas'], ['Oil or propane', 'oil'], ['Electric baseboard or resistance', 'resist'], ['A heat pump already', 'hp'], ['Not sure / I rent', 'unsure']] },
      { k: 'water', q: 'How is your hot water made?', a: [['Gas tank', 'gas'], ['Electric tank', 'elec'], ['Gas tankless', 'tankless'], ['Heat pump water heater', 'hp'], ['Not sure / I rent', 'unsure']] },
      { k: 'roof', q: 'How is your roof for sun?', a: [['Sunny and mostly unshaded', 'sun'], ['Partly shaded', 'part'], ['Shaded, no roof, or renting', 'none']] },
      { k: 'ev', q: 'Do you drive, or plan to drive, an EV?', a: [['I have one', 'now'], ['Within two years', 'soon'], ['Not yet', 'no']] },
      { k: 'home', q: 'What kind of home do you have?', a: [['Detached house', 'house'], ['Townhouse or duplex', 'town'], ['Apartment or condo', 'apt']] },
      { k: 'climate', q: 'How cold are your winters?', a: [['Mild, rarely below freezing', 'mild'], ['Cold, a few weeks below freezing', 'cold'], ['Very cold, below 0 °F', 'frigid']] },
      { k: 'panel', q: 'How old is your electrical panel?', a: [['Under 15 years, 200 A', 'new'], ['Older, 100 A', 'old'], ['No idea', 'unsure']] },
      { k: 'goal', q: 'What matters most?', a: [['Lower monthly bills', 'bills'], ['Power during outages', 'backup'], ['Cutting emissions', 'co2'], ['Lowest upfront cost', 'cheap']] },
      { k: 'own', q: 'Do you own the place?', a: [['I own it', 'own'], ['I rent', 'rent'], ['I rent, but my landlord is open to upgrades', 'rentok']] },
      { k: 'bill', q: 'What is your electric and gas bill each month, combined?', a: [['Under $150', 'low'], ['$150 to $300', 'mid'], ['Over $300', 'high']] },
      { k: 'stove', q: 'What do you cook on?', a: [['Gas', 'gas'], ['Electric coil or radiant', 'elec'], ['Induction already', 'ind']] },
      { k: 'dryer', q: 'What dries your clothes?', a: [['Gas dryer', 'gas'], ['Standard electric dryer', 'elec'], ['Heat pump dryer or a line', 'hp']] },
      { k: 'cool', q: 'How hot are your summers?', a: [['Mild', 'mild'], ['Hot for a few weeks', 'hot'], ['Hot for months', 'vhot']] },
      { k: 'budget', q: 'How much could you spend on upgrades this year?', a: [['Under $2,000', 'xs'], ['$2,000 to $10,000', 'm'], ['$10,000 to $30,000', 'l'], ['More than $30,000', 'xl']] },
      { k: 'out', q: 'How often does your power go out?', a: [['Almost never', 'never'], ['A few times a year', 'some'], ['Often or for days', 'often']] }
    ]
  };

  var mode = null, i = 0, picks = [], pre = {}, modeLabel = '';
  var choose = $('choose'), box = $('question-box'), result = $('result');
  var qtitle = $('qtitle'), answersEl = $('answers'), nextBtn = $('next'), backBtn = $('back');

  document.addEventListener('click', function (e) { var b = e.target.closest('[data-mode]'); if (b) { var p = {}; try { p = b.dataset.pre ? JSON.parse(b.dataset.pre) : {}; } catch (x) {} start(b.dataset.mode, p, b.dataset.label); } });
  $('again').addEventListener('click', function () { result.classList.add('hidden'); box.classList.add('hidden'); choose.classList.remove('hidden'); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  function start(m, p, label) { mode = m; pre = p || {}; if (APPL[m]) pre.kind = APPL[m]; modeLabel = label || LAB[m] || (CFG[m] && CFG[m].label) || 'Match'; i = 0; picks = []; choose.classList.add('hidden'); result.classList.add('hidden'); box.classList.remove('hidden'); show(); window.scrollTo({ top: 0 }); }
  nextBtn.addEventListener('click', function () { if (i < QS[mode].length - 1) { i++; show(); } else finish(); });
  backBtn.addEventListener('click', function () { if (i > 0) { i--; show(); } else { box.classList.add('hidden'); choose.classList.remove('hidden'); } });

  function show() {
    var list = QS[mode], q = list[i];
    $('qcount').textContent = modeLabel + ' · Question ' + (i + 1) + ' of ' + list.length;
    $('qfill').style.width = (i / list.length * 100) + '%';
    qtitle.textContent = q.q; answersEl.innerHTML = '';
    q.a.forEach(function (a, k) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'answer' + (picks[i] === k ? ' picked' : ''); b.textContent = a[0];
      b.addEventListener('click', function () { picks[i] = k; Array.prototype.forEach.call(answersEl.children, function (c, n) { c.classList.toggle('picked', n === k); }); nextBtn.disabled = false; });
      answersEl.appendChild(b);
    });
    nextBtn.disabled = picks[i] === undefined; nextBtn.textContent = i === QS[mode].length - 1 ? 'See my results' : 'Next';
    box.classList.remove('fade-in'); void box.offsetWidth; box.classList.add('fade-in');
  }
  function answers() { var o = {}; QS[mode].forEach(function (q, n) { o[q.k] = q.a[picks[n]][1]; }); for (var k in pre) o[k] = pre[k]; return o; }
  function finish() { box.classList.add('hidden'); result.classList.remove('hidden'); $('qfill').style.width = '100%'; (({ car: carResult, home: homeResult, ride: rideResult }[mode]) || function (a) { genResult(mode, a, pre); })(answers()); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* ---------- car result (engine lives in match.js) ---------- */
  var stat = function (v, l) { return v == null ? '' : '<div class="stat"><small>' + l + '</small><strong>' + esc(v) + '</strong></div>'; };
  function resHtml(r) {
    var c = r.best;
    var note = r.loosened > 0 ? '<p class="mnote">Nothing in the database met every answer, so we relaxed ' + (r.loosened >= 3 ? 'budget, range and seats' : 'budget and range') + ' to find the closest options. Trade-offs are listed below.</p>' : '';
    return note + '<div class="match-hero"><div class="mtop"><p class="eyebrow">Your best match</p><div class="score"><b data-count="' + r.pct + '">' + r.pct + '</b><span>match<br>' + esc(r.conf) + '</span></div></div><h3>' + esc(c.name) + '</h3>' +
      '<div class="why">' + r.why.slice(0, 5).map(function (x) { return '<span class="pill">' + esc(x) + '</span>'; }).join('') + r.miss.slice(0, 2).map(function (m) { return '<span class="pill warn">Trade-off: ' + esc(m) + '</span>'; }).join('') + '</div>' +
      '<div class="stat-row">' + stat(money(c.price), 'Price') + stat(c.range ? c.range + ' mi' : null, 'Range') + stat(c.zero60 ? c.zero60 + ' s' : null, '0–60') + stat(c.seats, 'Seats') + stat(c.hp ? c.hp + ' hp' : null, 'Power') + stat(c.kw ? c.kw + ' kW' : null, 'Fast charge') + '</div>' +
      (c.note ? '<p class="mnote2">' + esc(c.note) + '</p>' : '') +
      '<p style="margin:14px 0 0"><span class="pill ' + (c.upd ? 'new' : 'old') + '">' + (c.upd ? 'Checked Dec 2026' : '2024–25 data') + '</span>' + (r.estimated.length ? ' <span class="pill">Estimated: ' + esc(r.estimated.join(', ')) + '</span>' : '') + '</p>' +
      '<p style="margin:22px 0 0"><a class="btn" href="explore.html#cars">See it in the database</a></p></div>' +
      (r.sens ? '<p class="sens"><b>If you stretch the budget to ' + money(r.sens.budget) + '</b>, the pick changes to the <b>' + esc(r.sens.car.name) + '</b> (' + r.sens.pct + '% match).</p>' : '') +
      '<div><p class="eyebrow">Different ways to be right</p><div class="cards">' + r.alts.map(function (t) {
        return '<div class="gcard" style="cursor:default"><span class="sub">' + esc(t.label) + '</span><h3>' + esc(t.car.name) + '</h3><p>' + esc(t.why.join(' · ')) + '</p><div class="kv"><div><b>' + money(t.car.price) + '</b><span>Price</span></div><div><b>' + (t.car.range ? t.car.range + ' mi' : '—') + '</b><span>Range</span></div><div><b>' + t.pct + '%</b><span>Match</span></div></div><p class="delta">vs your pick: ' + esc(t.delta) + '</p></div>'; }).join('') + '</div></div>';
  }
  function howHtml(r) {
    return '<p class="eyebrow">How we weighed your answers</p><div class="wbars">' + r.weights.slice(0, 6).map(function (x) { return '<div class="wb"><span>' + esc(x.label) + '</span><i><b style="width:' + Math.round(x.w * 100 * 2.2) + '%"></b></i><em>' + Math.round(x.w * 100) + '%</em></div>'; }).join('') + '</div>' +
      '<p class="ex-foot">We scored ' + r.total + ' cars; ' + r.pool + ' passed your hard limits. Hydrogen cars are left out, and hybrids are included only if you chose them. Prices are MSRP. Rows marked 2024–25 may have changed since.</p>';
  }
  var BUD = [15000, 200000], tuneA = null;
  function poolFor(a) {
    var p = a.power || 'ev', ok = p === 'any' ? ['EV', 'PHEV', 'HEV'] : p === 'ev+phev' ? ['EV', 'PHEV'] : [p.toUpperCase()];
    return allCars.filter(function (c) { return ok.indexOf(c.fuel) > -1 && c.price != null; });
  }
  function carResult(a) {
    a.power = a.power || 'ev';
    tuneA = JSON.parse(JSON.stringify(a)); tuneA.tune = { price: 1, charge: 1, space: 1, perf: 1 };
    var bud = a.budget > 1e8 ? 200000 : a.budget;
    $('result-body').innerHTML = '<div class="mc"><div id="mres"></div>' +
      '<div class="tune"><div class="tune-h"><p class="eyebrow">Fine-tune it live</p><button type="button" class="btn ghost sm" id="share">Copy link to this result</button></div><div class="tune-g">' +
      '<label>Budget <b id="tb">' + money(bud) + '</b><input type="range" id="t-budget" min="' + BUD[0] + '" max="' + BUD[1] + '" step="5000" value="' + bud + '"></label>' +
      '<label>Range goal <b id="tr">' + a.range + ' mi</b><input type="range" id="t-range" min="100" max="450" step="10" value="' + a.range + '"></label>' +
      '<label>Price matters <b id="tp">Normal</b><input type="range" id="t-price" min="0" max="3" step="1" value="1" data-k="price"></label>' +
      '<label>Charging speed <b id="tc">Normal</b><input type="range" id="t-charge" min="0" max="3" step="1" value="1" data-k="charge"></label>' +
      '<label>Cargo space <b id="ts">Normal</b><input type="range" id="t-space" min="0" max="3" step="1" value="1" data-k="space"></label>' +
      '<label>Performance <b id="tf">Normal</b><input type="range" id="t-perf" min="0" max="3" step="1" value="1" data-k="perf"></label></div></div>' +
      '<div class="how" id="mhow"></div></div>';
    var LV = ['Ignore', 'Normal', 'More', 'Most'], MUL = [0.05, 1, 2, 3.5], idMap = { price: 'tp', charge: 'tc', space: 'ts', perf: 'tf' }, prev = null, tmr;
    function paint() {
      var r = window.GP_MATCH.rankCars(tuneA, poolFor(tuneA)); $('mres').innerHTML = resHtml(r); $('mhow').innerHTML = howHtml(r);
      var b = $('mres').querySelector('.score b'); if (b) { var n = +b.dataset.count, t0 = performance.now(); (function tick(now) { var p = Math.min(1, (now - t0) / 700); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0); }
      var h = $('mres').querySelector('h3'); if (h && prev && prev !== r.best.id) { h.classList.remove('swap'); void h.offsetWidth; h.classList.add('swap'); } prev = r.best.id;
      try { history.replaceState(null, '', '#r=' + encodeURIComponent(JSON.stringify({ b: tuneA.budget, r: tuneA.range, z: tuneA.size, s: tuneA.seats, u: tuneA.use, p: tuneA.perf, y: tuneA.style, c: tuneA.charging, o: tuneA.priority, w: tuneA.power, g: tuneA.cargo, n: tuneA.brand, f: tuneA.fresh, t: tuneA.tune }))); } catch (e) {}
    }
    $('result-body').addEventListener('input', function (e) {
      var t = e.target; if (t.id === 't-budget') { tuneA.budget = +t.value; $('tb').textContent = money(+t.value); } else if (t.id === 't-range') { tuneA.range = +t.value; $('tr').textContent = t.value + ' mi'; }
      else if (t.dataset && t.dataset.k) { tuneA.tune[t.dataset.k] = MUL[+t.value]; $(idMap[t.dataset.k]).textContent = LV[+t.value]; }
      clearTimeout(tmr); tmr = setTimeout(paint, 60);
    });
    $('share').addEventListener('click', function () { var u = location.href; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { $('share').textContent = 'Link copied'; }, function () { $('share').textContent = 'Copy it from the address bar'; }); setTimeout(function () { $('share').textContent = 'Copy link to this result'; }, 2200); });
    paint();
  }
  /* open a shared result link */
  (function () {
    var m = /#r=(.+)$/.exec(location.hash); if (!m) return;
    try { var o = JSON.parse(decodeURIComponent(m[1])); mode = 'car'; choose.classList.add('hidden'); result.classList.remove('hidden'); carResult({ budget: o.b, range: o.r, size: o.z, seats: o.s, use: o.u, perf: o.p, style: o.y, charging: o.c, priority: o.o, power: o.w, cargo: o.g, brand: o.n, fresh: o.f });
      if (o.t) { Object.keys(o.t).forEach(function (k) { var el = $('t-' + k); if (el) { var lv = [0.05, 1, 2, 3.5].indexOf(o.t[k]); el.value = lv < 0 ? 1 : lv; el.dispatchEvent(new Event('input', { bubbles: true })); } }); }
      $('t-budget').value = o.b > 1e8 ? 200000 : o.b; } catch (e) {}
  })();
  /* keyboard: 1-5 pick, Enter / right arrow next, left arrow back */
  document.addEventListener('keydown', function (e) {
    if (box.classList.contains('hidden') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    var n = parseInt(e.key, 10); if (n >= 1 && n <= answersEl.children.length) { answersEl.children[n - 1].click(); }
    else if ((e.key === 'Enter' || e.key === 'ArrowRight') && !nextBtn.disabled) nextBtn.click(); else if (e.key === 'ArrowLeft') backBtn.click();
  });

  /* ---------- home plan ---------- */
  function range(list, k) { var v = list.map(function (r) { return r[k]; }).filter(function (x) { return typeof x === 'number'; }); return v.length ? [Math.min.apply(null, v), Math.max.apply(null, v)] : null; }
  function fr(r) { return r ? money(r[0]) + '–' + money(r[1]) : ''; }
  function rideResult(a) {
    a.kind = a.kind || 'any';
    var items = (D.mobility || []).filter(function (r) { return a.kind === 'any' || (a.kind === 'bike' ? /bike/i.test(r.kind) : /scooter/i.test(r.kind)); });
    if (!items.length) items = D.mobility.slice();
    var sc = items.map(function (r) {
      var s = 0, why = [];
      if (r.price != null) { var over = r.price / a.budget; s += r.price <= a.budget ? 0.3 + 0.2 * (r.price / a.budget) : -1.5 * (a.priceimp || 1) * (over - 1); if (r.price <= a.budget) why.push(money(r.price) + ', within budget'); }
      if (r.range != null) { s += (Math.min(r.range / a.range, 1.5) * 0.4 - (r.range < a.range ? 0.4 : 0)) * (a.rangeimp || 1); if (r.range >= a.range) why.push('Claimed range ' + r.range + ' mi covers your rides'); }
      if (r.top && a.speed) { s += r.top >= a.speed ? 0.2 : -0.3 * (a.speed - r.top) / a.speed * 3; if (r.top >= 25 && a.speed >= 28) why.push('Tops out at ' + r.top + ' mph'); }
      if (r.motor && a.rider > 200) s += Math.min(r.motor / 750, 1.3) * 0.15;
      if (a.motorimp && r.motor) s += Math.min(r.motor / 750, 1.3) * 0.25 * a.motorimp;
      if (a.hills > 1 && r.motor) { s += Math.min(r.motor / 750, 1.3) * 0.2 * a.hills; if (r.motor >= 750) why.push(r.motor + ' W motor for hills'); }
      if (a.carry === 'light' && r.lb) { s += (60 - Math.min(r.lb, 80)) / 60 * 0.5; if (r.lb < 45) why.push('Light at ' + r.lb + ' lb'); }
      return { r: r, s: s, why: why };
    }).sort(function (x, y) { return y.s - x.s; });
    var top = sc.slice(0, 3);
    var h = '<div class="plan">' + top.map(function (t, n) {
      var r = t.r;
      return '<div class="step"><div class="n">' + (n + 1) + '</div><div><h3>' + esc(r.brand + ' ' + r.name) + '</h3><p>' + esc(r.note || '') + '</p><div class="facts">' + [r.price != null ? money(r.price) : null, r.range != null ? r.range + ' mi claimed' : null, r.top ? r.top + ' mph' : null, r.lb ? r.lb + ' lb' : null].filter(Boolean).map(function (f) { return '<span class="pill">' + esc(f) + '</span>'; }).join('') + t.why.slice(0, 3).map(function (f) { return '<span class="pill">' + esc(f) + '</span>'; }).join('') + '</div></div></div>';
    }).join('') + '</div><p class="ex-foot">Range numbers are makers’ claims. Real range is lower at speed, uphill and with a heavier rider. <a href="explore.html#mobility">See all ' + D.mobility.length + ' models</a>.</p>';
    $('result-body').innerHTML = h;
  }

  /* ---------- generic matchers for every other product category ---------- */
  var LAB = { car: 'Car match', home: 'Home plan', ride: 'Ride match' };
  var num = function (v) { return typeof v === 'number' && isFinite(v) ? v : null; };
  var B = function (t, vals) { return [['Under ' + money(vals[0]), vals[0]], [money(vals[0]) + ' to ' + money(vals[1]), vals[1]], [money(vals[1]) + ' to ' + money(vals[2]), vals[2]], ['Over ' + money(vals[2]) + ' is fine', 1e9]]; };
  var PRI = function (arr) { return { k: 'pri', q: 'If you had to pick one thing, what matters most?', a: arr }; };
  var parseCost = function (c) { var m = /\$([\d,]+)/.exec(c || ''); return m ? +m[1].replace(/,/g, '') : null; };
  var CFG = {
    solar: { cat: 'solar', label: 'Solar panels', pool: function () { return D.solar; }, price: function (r) { return num(r.perW) && num(r.watts) ? r.perW * r.watts : null; }, priceNote: 'panel cost',
      qs: [{ k: 'roof', q: 'How much roof space do you have?', a: [['Tight, I need every watt', 'tight'], ['Enough for a normal system', 'ok'], ['Lots of room', 'lots']] },
        { k: 'budget', q: 'What is your budget per panel?', a: [['Under $1,000', 1000], ['$1,000 to $1,100', 1100], ['Any price', 1e9]] },
        PRI([['Highest efficiency', 'eff'], ['Lowest price', 'price'], ['Longest warranty', 'warranty'], ['Most power per panel', 'watts']])],
      crit: { eff: ['eff', 1, 'Efficiency'], price: ['perW', -1, 'Price per watt'], warranty: ['warranty', 1, 'Warranty'], watts: ['watts', 1, 'Power per panel'] },
      w: function (a) { var w = { eff: a.roof === 'tight' ? 2 : a.roof === 'lots' ? 0.4 : 1, price: a.roof === 'lots' ? 1.6 : 0.8, warranty: 0.6, watts: 0.5 }; w[a.pri] += 2; return w; } },
    battery: { cat: 'battery', label: 'Home batteries', pool: function () { return D.battery; }, price: function (r) { return num(r.price); }, priceNote: 'installed price',
      qs: [{ k: 'need', q: 'What do you want it to run in an outage?', a: [['Fridge, lights, router', 'ess'], ['Most of the house', 'most'], ['Whole house including AC', 'all']] },
        { k: 'budget', q: 'What is your budget, installed?', a: B('', [10000, 14000, 18000]) },
        PRI([['Most storage', 'kwh'], ['Most power at once', 'kw'], ['Lowest price', 'price'], ['Longest warranty', 'warranty']])],
      crit: { kwh: ['kwh', 1, 'Capacity'], kw: ['kw', 1, 'Continuous power'], price: ['price', -1, 'Price'], warranty: ['wyr', 1, 'Warranty'] },
      w: function (a) { var w = { kwh: a.need === 'ess' ? 0.6 : 1.6, kw: a.need === 'all' ? 2 : 0.9, price: a.need === 'ess' ? 1.4 : 0.6, warranty: 0.5 }; w[a.pri] += 2; return w; } },
    heatpump: { cat: 'heatpump', label: 'Heat pumps', pool: function (a) { return D.heatpump.filter(function (r) { return a.type === 'any' || new RegExp(a.type, 'i').test(r.type || ''); }); }, price: function (r) { return parseCost(r.cost); }, priceNote: 'starting cost',
      qs: [{ k: 'type', q: 'What kind of system do you want?', a: [['Ductless mini-split (no ducts)', 'ductless'], ['Ducted (uses your ducts)', 'ducted'], ['Either', 'any']] },
        { k: 'climate', q: 'How cold are your winters?', a: [['Mild, rarely freezing', 'mild'], ['Cold, a few weeks below freezing', 'cold'], ['Very cold, below 0 °F', 'frigid']] },
        { k: 'budget', q: 'What is your budget, installed?', a: [['Under $8,000', 8000], ['$8,000 to $14,000', 14000], ['$14,000 to $20,000', 20000], ['Any price', 1e9]] },
        PRI([['Lowest heating bill', 'hspf2'], ['Lowest cooling bill', 'seer2'], ['Works in the cold', 'minF'], ['Lowest price', 'price']])],
      crit: { hspf2: ['hspf2', 1, 'Heating efficiency'], seer2: ['seer2', 1, 'Cooling efficiency'], minF: ['minF', -1, 'Cold-weather limit'], price: ['cost', -1, 'Price'] },
      w: function (a) { var w = { hspf2: 1, seer2: 1, minF: a.climate === 'frigid' ? 2.2 : a.climate === 'cold' ? 1.2 : 0.2, price: 0.6 }; w[a.pri] += 2; return w; } },
    hpwh: { cat: 'hpwh', label: 'Heat pump water heaters', pool: function (a) { return D.hpwh.filter(function (r) { return !num(r.gal) || (a.size === 'small' ? r.gal <= 50 : a.size === 'large' ? r.gal >= 65 : true); }); }, price: function (r) { return num(r.price); }, priceNote: 'unit price',
      qs: [{ k: 'size', q: 'How big is your household?', a: [['1–2 people (about 50 gallons)', 'small'], ['3–4 people (50–65 gallons)', 'mid'], ['5 or more (65+ gallons)', 'large']] },
        { k: 'budget', q: 'What is your budget for the unit?', a: [['Under $1,300', 1300], ['$1,300 to $1,800', 1800], ['Any price', 1e9]] },
        PRI([['Lowest running cost', 'uef'], ['Lowest price', 'price'], ['Quiet operation', 'db'], ['Fast recovery', 'fhr']])],
      crit: { uef: ['uef', 1, 'Efficiency (UEF)'], price: ['price', -1, 'Price'], db: ['db', -1, 'Noise'], fhr: ['fhr', 1, 'Hot water per hour'] },
      w: function (a) { var w = { uef: 1.2, price: 0.8, db: 0.4, fhr: a.size === 'large' ? 1.4 : 0.5 }; w[a.pri] += 2; return w; } },
    charger: { cat: 'charger', label: 'EV chargers', pool: function (a) { return D.charger.filter(function (r) { return a.plug === 'any' || new RegExp(a.plug, 'i').test(r.plug || ''); }); }, price: function (r) { return num(r.price); }, priceNote: 'price before install',
      qs: [{ k: 'plug', q: 'What plug does your car use?', a: [['Tesla / NACS', 'NACS'], ['J1772 (most other EVs)', 'J1772'], ['Not sure / either', 'any']] },
        { k: 'amps', q: 'How fast do you need to charge?', a: [['Overnight is fine (32 A)', 32], ['Faster (40 A)', 40], ['As fast as the panel allows (48 A)', 48]] },
        { k: 'budget', q: 'What is your budget for the charger?', a: [['Under $300', 300], ['$300 to $500', 500], ['Any price', 1e9]] },
        PRI([['Lowest price', 'price'], ['Fastest', 'kw'], ['Longest cable', 'cable'], ['Best warranty', 'warranty']])],
      crit: { price: ['price', -1, 'Price'], kw: ['kw', 1, 'Charging speed'], cable: ['cable', 1, 'Cable length'], warranty: ['wyr', 1, 'Warranty'] },
      w: function (a) { var w = { price: 0.8, kw: a.amps >= 48 ? 1.6 : 0.4, cable: 0.4, warranty: 0.4 }; w[a.pri] += 2; return w; } },
    power: { cat: 'power', label: 'Portable power stations', pool: function () { return D.power; }, price: function (r) { return num(r.price); }, priceNote: 'price',
      qs: [{ k: 'need', q: 'What do you want to power?', a: [['Phones, laptop, router', 300], ['A fridge or CPAP overnight', 1000], ['Tools or a weekend off-grid', 2000], ['Most of a home in an outage', 3500]] },
        { k: 'budget', q: 'What is your budget?', a: [['Under $400', 400], ['$400 to $1,000', 1000], ['Any price', 1e9]] },
        PRI([['Lowest price', 'price'], ['Most capacity', 'wh'], ['Most output', 'ac'], ['Lightest', 'lb']])],
      crit: { price: ['price', -1, 'Price'], wh: ['wh', 1, 'Capacity'], ac: ['ac', 1, 'Output'], lb: ['lb', -1, 'Weight'] },
      gate: function (r, a) { return !num(r.wh) || r.wh >= a.need * 0.7; },
      w: function (a) { var w = { price: 0.8, wh: 1, ac: 0.8, lb: 0.4 }; w[a.pri] += 2; return w; } },
    moto: { cat: 'moto', label: 'Electric motorcycles', pool: function (a) { return D.moto.filter(function (r) { return a.kind === 'any' || r.kind === a.kind; }); }, price: function (r) { return num(r.price); }, priceNote: 'price',
      qs: [{ k: 'kind', q: 'What kind of riding?', a: [['City and commuting', 'Commuter'], ['Street and sport', 'Street'], ['Touring', 'Touring'], ['Adventure', 'Adventure'], ['Off-road', 'Off-road'], ['Show me everything', 'any']] },
        { k: 'budget', q: 'What is your budget?', a: [['Under $10,000', 10000], ['$10,000 to $16,000', 16000], ['$16,000 to $24,000', 24000], ['Any price', 1e9]] },
        PRI([['Longest range', 'range'], ['Most power', 'hp'], ['Lowest price', 'price'], ['Lightest', 'lb']])],
      crit: { range: ['range', 1, 'Range'], hp: ['hp', 1, 'Power'], price: ['price', -1, 'Price'], lb: ['lb', -1, 'Weight'] },
      w: function (a) { var w = { range: 1, hp: 0.8, price: 0.8, lb: 0.3 }; w[a.pri] += 2; return w; } },
    lawn: { cat: 'lawn', label: 'Lawn mowers', pool: function (a) { return D.lawn.filter(function (r) { return a.size !== 'big' || r.drive === 'Riding' || r.deck >= 21; }).filter(function (r) { return a.drive === 'any' || (a.drive === 'push' ? r.drive === 'Push' : r.drive !== 'Push'); }); }, price: function (r) { return num(r.price); }, priceNote: 'price',
      qs: [{ k: 'size', q: 'How big is your yard?', a: [['Small (under 1/4 acre)', 'small'], ['Medium (up to 3/4 acre)', 'mid'], ['Big (over 3/4 acre)', 'big']] },
        { k: 'drive', q: 'Push or self-propelled?', a: [['Push', 'push'], ['Self-propelled or riding', 'self'], ['Either', 'any']] },
        { k: 'budget', q: 'What is your budget?', a: [['Under $400', 400], ['$400 to $800', 800], ['Any price', 1e9]] },
        PRI([['Longest runtime', 'runtime'], ['Lowest price', 'price'], ['Biggest deck', 'deck'], ['Highest voltage / power', 'volt']])],
      crit: { runtime: ['runtime', 1, 'Runtime'], price: ['price', -1, 'Price'], deck: ['deck', 1, 'Deck width'], volt: ['volt', 1, 'Battery voltage'] },
      w: function (a) { var w = { runtime: a.size === 'small' ? 0.4 : 1, price: 0.8, deck: 0.5, volt: 0.4 }; w[a.pri] += 2; return w; } },
    appl: { cat: 'home', label: 'Home appliances', pool: function (a) { return D.home.filter(function (r) { return new RegExp(a.kind, 'i').test(r.kind || ''); }); }, price: function (r) { return num(r.price); }, priceNote: 'price',
      qs: [{ k: 'budget', q: 'What is your budget?', a: [['Under $1,000', 1000], ['$1,000 to $2,000', 2000], ['$2,000 to $3,500', 3500], ['Any price', 1e9]] },
        PRI([['Lowest price', 'price'], ['Best known models', 'any']])],
      crit: { price: ['price', -1, 'Price'] }, w: function (a) { return { price: a.pri === 'price' ? 2.5 : 1 }; } }
  };
  var CP = { moto: 0 };
  var APPL = { thermo: 'thermostat', dryer: 'dryer', induction: 'induction' };
  Object.keys(APPL).forEach(function (k) { CFG[k] = CFG.appl; });
  CFG.thermo = Object.assign({}, CFG.appl, { qs: [{ k: 'budget', q: 'What is your budget?', a: [['Under $100', 100], ['$100 to $200', 200], ['$200 to $300', 300], ['Any price', 1e9]] }, PRI([['Lowest price', 'price'], ['Best known models', 'any']])] });
  var IMP = [['Not important', 0.2], ['A little', 0.6], ['Somewhat', 1], ['Quite important', 1.6], ['Critical', 2.4]];
  Object.keys(CFG).forEach(function (k) {
    if (k === 'appl') return;
    var cfg = CFG[k], extra = [];
    Object.keys(cfg.crit).forEach(function (c) { if (c !== 'price') extra.push({ k: 'imp_' + c, q: 'How important is ' + cfg.crit[c][2].toLowerCase() + '?', a: IMP }); });
    if (cfg.crit.price) extra.push({ k: 'imp_price', q: 'How important is a low price?', a: IMP });
    if (k === 'appl' || k === 'dryer' || k === 'induction' || k === 'thermo') extra.push({ k: 'pick', q: 'Do you want a model that reviewers singled out?', a: [['Not necessary', 'no'], ['Prefer one', 'some'], ['Only top picks', 'yes']] });
    extra.push({ k: 'verify', q: 'What if a spec has not been verified?', a: [['Still show it', 'ok'], ['Rank those models lower', 'strict']] });
    QS[k] = cfg.qs.concat(extra);
  });
  document.querySelectorAll('.pbtn[data-mode]').forEach(function (b) { var s = b.querySelector('small'), l = QS[b.dataset.mode]; if (s && l) s.textContent = l.length + ' questions'; });
  function pct(vals, v) { if (v == null) return 0.35; var n = 0, e = 0; vals.forEach(function (x) { if (x < v) n++; else if (x === v) e++; }); return vals.length > 1 ? (n + e / 2) / vals.length : 0.6; }
  function genResult(m, a, pre) {
    var cfg = CFG[m]; a = a || {}; for (var k in pre) a[k] = pre[k];
    var pool = cfg.pool(a).slice(); if (!pool.length) pool = (cfg.cat === 'home' ? D.home : D[cfg.cat]).slice();
    var w = cfg.w(a), crit = cfg.crit, vals = {};
    Object.keys(crit).forEach(function (c) { if (a['imp_' + c] != null) w[c] *= a['imp_' + c]; });
    Object.keys(crit).forEach(function (c) { vals[c] = pool.map(function (r) { return getv(r, crit[c][0], cfg); }).filter(function (x) { return x != null; }); });
    var rows = pool.map(function (r) {
      var s = 0, tw = 0, parts = [], miss = [];
      Object.keys(crit).forEach(function (c) { var v = getv(r, crit[c][0], cfg); var p = pct(vals[c], v); if (crit[c][1] < 0) p = v == null ? 0.35 : 1 - p; s += w[c] * p; tw += w[c]; parts.push([c, w[c] * p, p, v]); if (v == null) miss.push(crit[c][2]); });
      var pr = cfg.price(r), bud = a.budget, over = pr != null && bud && pr > bud * 1.15;
      if (over) s -= 1.2 * tw * Math.min((pr / bud - 1.15), 1);
      if (pr == null && bud && bud < 1e8) s -= 0.1 * tw;
      if (a.pick && a.pick !== 'no') { var pk = /best|top|pick|consensus|favorite|winner/i.test(r.note || ''); s += (pk ? 0.25 : -0.1 * (a.pick === 'yes' ? 2 : 1)) * tw; }
      if (a.verify === 'strict' && miss.length) s -= 0.25 * tw * miss.length;
      if (cfg.gate && !cfg.gate(r, a)) s -= 0.5 * tw;
      return { r: r, s: Math.max(s / tw, 0), parts: parts, miss: miss, pr: pr, over: over };
    }).sort(function (x, y) { return y.s - x.s; });
    var top = rows.slice(0, 3), mx = top[0] ? top[0].s : 1;
    var label = function (t) { return t.r.brand ? t.r.brand + ' ' + t.r.name : t.r.name; };
    var h = '<div class="match-hero"><div class="mtop"><p class="eyebrow">Your best match</p><div class="score"><b>' + Math.round(Math.min(top[0].s, 1) * 100) + '</b><span>match</span></div></div><h2>' + esc(label(top[0])) + '</h2><p>' + esc(top[0].r.note || '') + '</p><div class="why">' + reasons(top[0], cfg, crit, a).map(function (x) { return '<span class="pill">' + esc(x) + '</span>'; }).join('') + '</div></div>';
    h += '<div class="plan">' + top.slice(1).map(function (t, n) { return '<div class="step"><div class="n">' + (n + 2) + '</div><div><h3>' + esc(label(t)) + '</h3><p>' + esc(t.r.note || '') + '</p><div class="facts">' + reasons(t, cfg, crit, a).map(function (x) { return '<span class="pill">' + esc(x) + '</span>'; }).join('') + '</div></div></div>'; }).join('') + '</div>';
    var unk = top.filter(function (t) { return t.miss.length; }).length;
    h += '<p class="ex-foot">Ranked against ' + pool.length + ' ' + esc(cfg.label.toLowerCase()) + ' in our database. ' + (unk ? 'Some specs are not verified for these models, so they are treated as average and flagged. ' : '') + 'Prices are typical, not quotes. <a href="explore.html#' + cfg.cat + '">See all ' + D[cfg.cat === 'home' ? 'home' : cfg.cat].length + ' in the explorer</a>.</p>';
    $('result-body').innerHTML = h;
  }
  function getv(r, f, cfg) { if (f === 'wyr') { var m = /(\d+)/.exec(r.warranty || ''); return m ? +m[1] : null; } if (f === 'cost') return parseCost(r.cost); return num(r[f]); }
  function reasons(t, cfg, crit, a) {
    var out = [], sorted = t.parts.slice().sort(function (x, y) { return y[1] - x[1]; });
    sorted.forEach(function (p) { if (out.length < 3 && p[3] != null && p[2] >= 0.55) out.push(crit[p[0]][2] + ': ' + fmtv(p[0], p[3], t.r, crit)); });
    if (t.pr != null) out.push(money(t.pr) + ' ' + cfg.priceNote);
    if (t.over) out.push('Over your budget');
    if (t.miss.length) out.push('Not verified: ' + t.miss.slice(0, 2).join(', '));
    return out;
  }
  function fmtv(c, v, r, crit) { var f = crit[c][0]; return f === 'perW' ? '$' + v.toFixed(2) + '/W' : f === 'wyr' ? v + ' yr' : f === 'cost' ? money(v) : f === 'price' ? money(v) : (v + ({ eff: '%', watts: ' W', kwh: ' kWh', kw: ' kW', minF: '°F', range: ' mi', hp: ' hp', lb: ' lb', wh: ' Wh', ac: ' W', runtime: ' min', deck: ' in', volt: ' V', cable: ' ft', uef: '', fhr: ' gal/h', db: ' dB', hspf2: '', seer2: '' }[f] || '')); }
  function homeResult(a) {
    var steps = [], skip = [];
    var hp = D.heatpump, wh = D.hpwh, ch = D.charger, ba = D.battery, so = D.solar, ho = D.home;
    var topHp = hp.slice().sort(function (x, y) { return (y.hspf2 || 0) - (x.hspf2 || 0); })[0];
    if (a.heat === 'hp') skip.push({ t: 'Heat pump heating', p: 'You already have one. Nothing to do here.' });
    else steps.push({ pr: a.heat === 'resist' ? 10 : a.heat === 'oil' ? 9 : a.heat === 'gas' ? 7 : 5, t: 'Swap to a heat pump', cat: 'heatpump',
      p: a.heat === 'resist' ? 'Electric resistance heat is the least efficient way to heat a home, so a heat pump has the biggest payoff.' : a.heat === 'oil' ? 'Oil and propane are costly and carbon-heavy; a heat pump replaces both heating and cooling.' : a.heat === 'gas' ? 'A cold-climate heat pump can replace the furnace and the air conditioner. Compare running costs with your local gas price.' : 'Ask your landlord or an installer what your building supports.',
      facts: ['Top efficiency here: HSPF2 ' + topHp.hspf2 + ' (' + topHp.brand + ' ' + topHp.name + ')', 'Examples: ' + hp.filter(function (x) { return /per ton/.test(x.cost || ''); }).slice(0, 2).map(function (x) { return x.brand + ' ' + x.name + ' ' + x.cost; }).join('; ')] });
    if (a.water === 'hp') skip.push({ t: 'Heat pump water heater', p: 'You already have one.' });
    else steps.push({ pr: a.water === 'elec' ? 9 : a.water === 'gas' || a.water === 'tankless' ? 6 : 4, t: 'Replace the water heater with a heat pump model', cat: 'hpwh',
      p: a.water === 'elec' ? 'A standard electric tank has a UEF of about 0.92. Heat pump models score around 3.5–4.0, so they use roughly a quarter of the electricity. Do this when your tank is due.' : 'Heat pump water heaters are the efficient electric choice when a gas tank wears out; check you have the space and a 240 V circuit.',
      facts: ['Unit price ' + fr(range(wh, 'price')), 'UEF up to ' + Math.max.apply(null, wh.map(function (x) { return x.uef || 0; }))] });
    if (a.roof === 'none') skip.push({ t: 'Rooftop solar', p: 'With a shaded roof or as a renter, look at community solar or a green power plan from your utility instead.' });
    else steps.push({ pr: a.roof === 'sun' ? (a.goal === 'bills' || a.goal === 'co2' ? 9 : 7) : 4, t: a.roof === 'sun' ? 'Add rooftop solar' : 'Get a solar quote for the sunny part of your roof', cat: 'solar',
      p: a.roof === 'sun' ? 'Panels are the way to make the rest of the list cheaper to run. Compare efficiency if your roof space is tight.' : 'Partial shade cuts output. Ask installers for a shade analysis and consider micro-inverters or optimizers.',
      facts: ['Panel cost about ' + '$' + range(so, 'perW')[0].toFixed(2) + '–$' + range(so, 'perW')[1].toFixed(2) + ' per watt', 'Efficiency up to ' + Math.max.apply(null, so.map(function (x) { return x.eff || 0; })) + '%'] });
    if (a.goal === 'backup' || (a.goal === 'bills' && a.roof !== 'none')) steps.push({ pr: a.goal === 'backup' ? 9 : 5, t: 'Add a home battery', cat: 'battery',
      p: a.goal === 'backup' ? 'A battery keeps the fridge, lights and router on during an outage. Size it for the circuits you care about.' : 'With solar, a battery lets you use daytime power at night. Worth it mainly where evening rates are high.',
      facts: ['Installed about ' + fr(range(ba, 'price')), 'From ' + Math.min.apply(null, ba.map(function (x) { return x.kwh; })) + ' to ' + Math.max.apply(null, ba.map(function (x) { return x.kwh; })) + ' kWh per unit'] });
    if (a.ev !== 'no') steps.push({ pr: a.ev === 'now' ? 9 : 6, t: a.ev === 'now' ? 'Install a Level 2 home charger' : 'Plan for a Level 2 charger', cat: 'charger',
      p: 'Overnight charging at home is the cheapest, easiest way to fuel an EV. Have an electrician check your panel for a 48 A, 60 A circuit.',
      facts: ['Chargers ' + fr(range(ch, 'price')) + ' before install', 'Up to ' + Math.max.apply(null, ch.map(function (x) { return x.kw; })) + ' kW'] });
    if (a.ev === 'soon' || a.ev === 'no') steps.push({ pr: 3, t: 'Look at electric cars for when you’re ready', cat: 'cars', p: 'No rush. Browse prices and range now so you know what’s coming.', facts: [window.GP_CARS.length + ' models in the database'] });
    steps.push({ pr: 4, t: 'Easy wins: smart thermostat, induction cooktop, heat pump dryer', cat: 'home', p: 'These are small and often the cheapest to start with. A thermostat is an afternoon’s work; the others make sense when the old appliance fails.', facts: ['Thermostats from ' + money(Math.min.apply(null, ho.filter(function (x) { return /thermostat/i.test(x.kind); }).map(function (x) { return x.price; })))] });
    if (a.own === 'rent') steps.forEach(function (s) { if (s.cat === 'heatpump' || s.cat === 'hpwh' || s.cat === 'solar' || s.cat === 'battery') s.pr -= 4; if (s.cat === 'home' || s.cat === 'charger') s.pr += 1; });
    if (a.bill === 'high') steps.forEach(function (s) { if (s.cat === 'heatpump' || s.cat === 'solar') s.pr += 1.5; });
    if (a.bill === 'low') steps.forEach(function (s) { if (s.cat === 'solar' || s.cat === 'battery') s.pr -= 1.5; });
    if (a.cool === 'vhot') steps.forEach(function (s) { if (s.cat === 'solar') s.pr += 1; if (s.cat === 'heatpump') s.p += ' Long hot summers mean the cooling efficiency (SEER2) matters as much as the heating number.'; });
    if (a.out === 'often') steps.forEach(function (s) { if (s.cat === 'battery') s.pr += 3; }); else if (a.out === 'never') steps.forEach(function (s) { if (s.cat === 'battery' && a.goal !== 'backup') s.pr -= 1.5; });
    if (a.budget === 'xs') steps.forEach(function (s) { if (s.cat === 'home') s.pr += 3; if (s.cat === 'solar' || s.cat === 'battery' || s.cat === 'heatpump') s.pr -= 3; });
    if (a.budget === 'xl') steps.forEach(function (s) { if (s.cat === 'solar' || s.cat === 'heatpump' || s.cat === 'battery') s.pr += 1; });
    var hot = [a.stove === 'gas' ? 'induction cooktop' : null, a.dryer === 'gas' || a.dryer === 'elec' ? 'heat pump dryer' : null].filter(Boolean);
    if (hot.length) steps.forEach(function (s) { if (s.cat === 'home') { s.pr += 1.5; s.p += ' You told us you cook or dry with gas or old electric, so ' + hot.join(' and ') + ' are the swaps that fit you.'; } });
    if (a.goal === 'cheap') steps.forEach(function (s) { if (s.cat === 'home' || s.cat === 'cars') s.pr += 3; if (s.cat === 'solar' || s.cat === 'battery') s.pr -= 2; });
    if (a.home === 'apt') steps.forEach(function (s) { if (s.cat === 'solar' || s.cat === 'battery') s.pr -= 3; });
    if (a.climate === 'frigid') steps.forEach(function (s) { if (s.cat === 'heatpump') s.p += ' In very cold climates choose a model rated for low temperatures, and check its minimum operating temperature.'; });
    if (a.panel === 'old' && (a.ev !== 'no' || a.heat !== 'hp')) steps.unshift({ pr: 8.5, t: 'Check your electrical panel first', cat: 'charger', p: 'A 100 A panel can limit a heat pump, charger and induction cooktop together. An electrician can check the load and, if needed, add a load manager or upgrade the panel.', facts: ['Do this before the other work'] });
    steps.sort(function (x, y) { return y.pr - x.pr; });
    var h = '<div class="plan">' + steps.map(function (s, n) {
      return '<div class="step"><div class="n">' + (n + 1) + '</div><div><h3>' + esc(s.t) + '</h3><p>' + esc(s.p) + '</p><div class="facts">' + (s.facts || []).map(function (f) { return '<span class="pill">' + esc(f) + '</span>'; }).join('') + '</div><a class="btn gold" href="explore.html#' + s.cat + '">Compare options</a></div></div>';
    }).join('') + skip.map(function (s) { return '<div class="step skip"><div class="n">✓</div><div><h3>' + esc(s.t) + '</h3><p>' + esc(s.p) + '</p></div></div>'; }).join('') + '</div>' +
      '<p class="ex-foot">Most federal tax credits for these upgrades have ended; rebates and state or utility programs may still help (see <a href="explore.html#incent">Incentives</a>). This is a starting order, not a quote. Costs are ranges from our databases; installers, local incentives and your home will change them. Get at least three quotes for anything installed.</p>';
    $('result-body').innerHTML = h;
  }
})();
/* filter the first-question product buttons */
(function () {
  var inp = document.getElementById('psearch'); if (!inp) return;
  inp.addEventListener('input', function () {
    var q = inp.value.trim().toLowerCase(), any = false;
    [].forEach.call(document.querySelectorAll('.pbtn'), function (b) { var ok = !q || b.textContent.toLowerCase().indexOf(q) > -1; b.style.display = ok ? '' : 'none'; if (ok) any = true; });
    [].forEach.call(document.querySelectorAll('.pgrid'), function (g) { var vis = [].some.call(g.children, function (c) { return c.style.display !== 'none'; }); g.style.display = vis ? '' : 'none'; if (g.previousElementSibling) g.previousElementSibling.style.display = vis ? '' : 'none'; });
    document.getElementById('pnone').classList.toggle('hidden', any);
  });
})();
