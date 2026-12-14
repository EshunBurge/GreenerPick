/* GreenerPick matching engine (cars).
   1. Hard gates: seats, price and range are checked first; if too few cars pass, the gates are loosened step by step and the result says so.
   2. Every car gets a 0-1 utility for each criterion. Missing numbers are estimated (0-60 from power) or scored neutrally, and flagged.
   3. Weights come from the answers (charging habits and the "most important" pick shift them), then are normalised to 100%.
   4. Score = weighted sum. Reasons come from the criteria where this car beats the typical eligible car by the most weight.
   5. Alternatives are chosen to differ (cheaper, longer range, quicker) instead of being the next three near-identical cars. */
(function (root) {
  'use strict';
  var SPORT = { Sport: 1, Coupe: 1, Convertible: 1 }, UTIL = { Truck: 1, Pickup: 1, Van: 1 };
  var PREMIUM = { 'Mercedes-Benz': 1, BMW: 1, Audi: 1, Porsche: 1, Lucid: 1, Genesis: 1, Cadillac: 1, 'Land Rover': 1, Lexus: 1, Maserati: 1, 'Rolls-Royce': 1, Volvo: 1, Polestar: 1 };
  var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var CRIT = ['price', 'range', 'size', 'use', 'perf', 'charge', 'space', 'style', 'brand', 'fresh'];
  var LABEL = { price: 'Price', range: 'Range', size: 'Size', use: 'Use case', perf: 'Performance', charge: 'Charging speed', space: 'Cargo space', style: 'Luxury', brand: 'Brand fit', fresh: 'Fresh data' };

  function carSize(c) { if (UTIL[c.type]) return 5; if (SPORT[c.type] || c.type === 'Hatchback') return c.seats && c.seats <= 4 ? 1 : 2; if (c.type === 'Sedan' || c.type === 'Wagon') return 2; return (c.seats >= 7 || c.trunk >= 85) ? 4 : 3; }
  function zero60(c) { if (c.zero60 != null) return { v: c.zero60, est: false }; if (c.hp) return { v: clamp(3.0 + (620 - c.hp) * 0.0095, 2.2, 10), est: true }; return null; }

  function utilities(c, a, ctx) {
    var u = {}, est = [];
    // price: cheaper is better inside the budget; each % over costs a lot
    if (c.price <= a.budget) u.price = clamp(1 - 0.55 * (c.price / a.budget), 0, 1);
    else u.price = 0.42 * Math.exp(-2.2 * ((c.price - a.budget) / a.budget));
    // range: full marks plus a little for headroom; below need falls off quadratically
    if (c.range == null) { u.range = 0.4; est.push('range unknown'); }
    else if (c.range >= a.range) u.range = 0.82 + 0.18 * clamp((c.range - a.range) / Math.max(60, a.range * 0.5), 0, 1);
    else u.range = 0.82 * Math.pow(c.range / a.range, 3);
    var sd = Math.abs(a.size - carSize(c)); u.size = [1, 0.72, 0.4, 0.15, 0][Math.min(4, sd)];
    var use = 0.7;
    if (a.use === 'work') use = UTIL[c.type] ? 1 : 0.1;
    else if (a.use === 'adventure') use = /SUV|Jeep|Truck|Pickup/.test(c.type) ? 1 : (c.type === 'Wagon' ? 0.55 : 0.25);
    else if (a.use === 'family') use = (SPORT[c.type] || (c.seats != null && c.seats < 5)) ? 0.1 : (c.seats >= 6 ? 1 : 0.85);
    else if (a.use === 'commute') use = c.range && c.range >= 200 ? 0.9 : 0.6;
    u.use = use;
    var z = zero60(c); if (!z) { u.perf = 0.4; est.push('no performance data'); } else { u.perf = clamp((8.5 - z.v) / 6, 0, 1); if (z.est) est.push('0–60 estimated from power'); }
    if (c.kw != null) u.charge = clamp(c.kw / 250, 0, 1); else if (c.charge != null) u.charge = clamp(1 - (c.charge - 18) / 40, 0.1, 1); else { u.charge = 0.5; est.push('charging speed unknown'); }
    u.space = c.trunk == null ? 0.45 : clamp(c.trunk / 100, 0, 1);
    u.brand = a.brand === 'premium' ? (PREMIUM[c.brand] ? 1 : 0.15) : a.brand === 'mainstream' ? (PREMIUM[c.brand] ? 0.15 : 1) : 0.5;
    u.fresh = c.upd ? 1 : 0.35;
    u.style = (PREMIUM[c.brand] ? 1 : 0) * 0.7 + (c.price >= 60000 ? 0.3 : c.price >= 45000 ? 0.15 : 0);
    return { u: u, est: est, z: z };
  }

  function weights(a) {
    var w = { price: 0.22, range: 0.18, size: 0.1, use: 0.1, perf: 0.04 + 0.05 * (a.perf - 1) / 1, charge: 0.07, space: 0.05, style: 0.02 + 0.045 * (a.style - 1), brand: a.brand === 'premium' || a.brand === 'mainstream' ? 0.1 : 0, fresh: a.fresh === 'fresh' ? 0.05 : 0 };
    if (a.cargo === 'small') w.space *= 0.4; else if (a.cargo === 'large') w.space *= 3;
    if (a.perf <= 2) w.price += 0.04;
    if (a.charging === 'road') { w.charge *= 2.8; w.range *= 1.3; }
    else if (a.charging === 'public') { w.charge *= 2.2; w.range *= 1.1; }
    else w.charge *= 0.8;
    if (a.use === 'family' || a.use === 'work') w.space *= 2;
    var P = { price: 'price', range: 'range', charge: 'charge', space: 'space', perf: 'perf' }[a.priority]; if (P) w[P] += 0.14;
    if (a.tune) for (var t in a.tune) if (w[t] != null) w[t] *= a.tune[t];
    var sum = 0, k; for (k in w) sum += w[k]; for (k in w) w[k] /= sum;
    return w;
  }

  function gate(c, a, level) {   // level 0 strict .. 3 loose
    var over = [1.12, 1.25, 1.5, 9][level], rng = [0.85, 0.75, 0.6, 0][level];
    if (c.seats != null && c.seats < a.seats - (level >= 3 ? 1 : 0)) return false;
    if (c.price > a.budget * over) return false;
    if (c.range != null && c.range < a.range * rng) return false;
    if (a.use === 'work' && level < 3 && !UTIL[c.type]) return false;
    return true;
  }

  function run(a, all) {
    var level = 0, pool;
    for (; level < 4; level++) { pool = all.filter(function (c) { return gate(c, a, level); }); if (pool.length >= (a.use === 'work' ? 3 : 6)) break; }
    if (pool.length < 3) pool = all.slice();
    var w = weights(a), rows = pool.map(function (c) { var r = utilities(c, a); r.c = c; return r; });
    var mean = {}; CRIT.forEach(function (k) { mean[k] = rows.reduce(function (s, r) { return s + r.u[k]; }, 0) / rows.length; });
    rows.forEach(function (r) {
      r.s = 0; r.contrib = {};
      CRIT.forEach(function (k) { r.s += w[k] * r.u[k]; r.contrib[k] = w[k] * (r.u[k] - mean[k]); });
    });
    rows.sort(function (x, y) { return y.s - x.s || x.c.price - y.c.price; });
    return { rows: rows, w: w, level: level, pool: pool.length };
  }

  function reasons(r, a) {
    var c = r.c, out = [], miss = [];
    var keys = CRIT.slice().sort(function (x, y) { return r.contrib[y] - r.contrib[x]; });
    function text(k) {
      switch (k) {
        case 'price': return c.price <= a.budget ? money(c.price) + ', ' + money(a.budget - c.price) + ' under budget' : null;
        case 'range': return c.rangeEst ? 'Gas engine, no range worry' : c.range ? c.range + ' mi range' + (c.range >= a.range ? '' : '') : null;
        case 'size': return carSize(c) === a.size ? 'The size you asked for' : null;
        case 'use': return { work: 'Built for work', adventure: 'Ready for adventures', family: 'Family-friendly', commute: 'Easy daily driver' }[a.use];
        case 'perf': return r.z ? '0–60 in ' + (r.z.est ? '~' : '') + r.z.v.toFixed(1) + ' s' : null;
        case 'charge': return c.kw ? 'Charges at up to ' + c.kw + ' kW' : null;
        case 'space': return c.trunk ? c.trunk + ' cu ft of cargo' : null;
        case 'style': return PREMIUM[c.brand] ? 'Premium feel' : null;
        case 'brand': return a.brand === 'premium' ? 'Premium brand' : a.brand === 'mainstream' ? 'Mainstream brand' : null;
        case 'fresh': return c.upd ? 'Price checked Dec 2026' : null;
      }
    }
    keys.forEach(function (k) { if (r.contrib[k] > 0.004 && out.length < 4) { var t = text(k); if (t) out.push(t); } });
    if (c.seats >= 6 && a.seats >= 6) out.push(c.seats + ' seats');
    if (c.price > a.budget) miss.push('about ' + money(c.price - a.budget) + ' over budget');
    if (c.range != null && c.range < a.range) miss.push((a.range - c.range) + ' mi short of your range goal');
    if (c.seats != null && c.seats < a.seats) miss.push('fewer seats than you wanted');
    if (!miss.length) { var worst = keys[keys.length - 1]; if (r.contrib[worst] < -0.012) miss.push({ price: 'pricier than most matches', range: 'less range than most matches', size: 'a different size than asked', use: 'less suited to your main use', perf: 'slower than most matches', charge: 'slower charging than most matches', space: 'less cargo room', style: 'less luxurious', brand: 'not the kind of brand you wanted', fresh: 'older price data' }[worst]); }
    return { why: out, miss: miss };
  }

  function pickAlternatives(rows, best, a) {
    var chosen = [], floor = best.s * 0.82;
    function add(label, fn) {
      var cand = rows.filter(function (r) { return r !== best && chosen.every(function (x) { return x.r !== r; }) && r.s >= floor && fn(r); });
      if (cand.length) chosen.push({ label: label, r: cand[0] });
    }
    var cheaper = rows.filter(function (r) { return r.c.price < best.c.price * 0.9; }).length;
    if (cheaper) add('Lower price', function (r) { return r.c.price < best.c.price * 0.9; });
    add('More range', function (r) { return r.c.range && best.c.range && r.c.range > best.c.range * 1.08; });
    add('Quicker', function (r) { return r.z && best.z && r.z.v < best.z.v - 0.4; });
    for (var i = 0; chosen.length < 3 && i < rows.length; i++) { var r = rows[i]; if (r !== best && chosen.every(function (x) { return x.r !== r; })) chosen.push({ label: 'Also close', r: r }); }
    return chosen.slice(0, 3);
  }

  function rankCars(a, all) {
    all = all.map(function (c) { return (c.fuel === 'HEV' || c.fuel === 'PHEV') && c.range == null ? Object.assign({}, c, { range: 450, rangeEst: true }) : c; });
    var res = run(a, all), rows = res.rows, best = rows[0];
    var top = rows[0].s, second = rows[1] ? rows[1].s : 0, gap = top - second;
    var pct = function (r) { return Math.round(clamp(r.s / 0.92, 0, 1) * 100); };   // 0.92 = a car that is excellent on everything you weighted
    var rs = reasons(best, a);
    var alts = pickAlternatives(rows, best, a).map(function (x) {
      var d = [], c = x.r.c, b = best.c;
      d.push(c.price === b.price ? 'same price' : (c.price < b.price ? money(b.price - c.price) + ' less' : money(c.price - b.price) + ' more'));
      if (c.range && b.range && c.range !== b.range) d.push(Math.abs(c.range - b.range) + ' mi ' + (c.range > b.range ? 'more' : 'less') + ' range');
      return { label: x.label, car: c, pct: pct(x.r), why: reasons(x.r, a).why.slice(0, 3), delta: d.join(' · ') };
    });
    // sensitivity: what changes if the budget stretches to the next step?
    var steps = [30000, 50000, 75000, 100000, 150000], next = steps.filter(function (s) { return s > a.budget; })[0], sens = null;
    if (next && a.budget < 1e8) { var a2 = JSON.parse(JSON.stringify(a)); a2.budget = next; var r2 = run(a2, all).rows[0]; if (r2.c.id !== best.c.id) sens = { budget: next, car: r2.c, pct: pct(r2) }; }
    var estimated = best.est.slice();
    var conf = gap > 0.05 ? 'Clear winner' : gap > 0.015 ? 'Strong match' : 'Close call';
    return { top: rows.slice(0, 5).map(function (r) { return { car: r.c, pct: pct(r) }; }), best: best.c, pct: pct(best), why: rs.why, miss: rs.miss, alts: alts, sens: sens, conf: conf, loosened: res.level, pool: res.pool, total: all.length, weights: CRIT.map(function (k) { return { k: k, label: LABEL[k], w: res.w[k] }; }).sort(function (x, y) { return y.w - x.w; }), estimated: estimated, runnerUp: rows[1] && rows[1].c };
  }

  var api = { rankCars: rankCars, weights: weights, carSize: carSize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GP_MATCH = api;
})(typeof window !== 'undefined' ? window : this);
