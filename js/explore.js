/* GreenerPick explorer: category rail, sortable table / card view, detail drawer, compare (up to 3). */
(function () {
  'use strict';
  var cats = window.GP_CATS, byId = {};
  cats.forEach(function (c) { byId[c.id] = c; });
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var cap = function (s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); };

  var state = { cat: cats[0], q: '', f: {}, sort: null, dir: 1, view: 'table', sel: {} };
  var rail = $('rail'), head = $('exhead'), tools = $('extools'), out = $('exout'), count = $('excount'), foot = $('exfoot');
  var drawer = $('drawer'), dbody = $('dbody'), sx = $('scrimx'), tray = $('tray'), modal = $('modal'), mbody = $('mbody');

  function selOf(c) { return state.sel[c.id] || (state.sel[c.id] = []); }
  function fmt(col, r) { var v = r[col[0]]; if (v == null || v === '') return null; return col[2] ? col[2](v) : v; }

  /* ---------- rail ---------- */
  rail.innerHTML = '<small>Index</small>' + cats.map(function (c) {
    return '<button type="button" role="tab" data-cat="' + c.id + '"><i>' + c.roman + '</i>' + esc(c.label) + '<em>' + c.items.length + '</em></button>';
  }).join('');
  rail.addEventListener('click', function (e) { var b = e.target.closest('button[data-cat]'); if (b) go(b.dataset.cat); });

  function go(id, noHash) {
    var c = byId[id] || cats[0];
    state.cat = c; state.q = ''; state.f = {}; state.sort = null; state.dir = 1; state.view = c.defaultView || 'table';
    if (!noHash && location.hash !== '#' + c.id) history.replaceState(null, '', '#' + c.id);
    closeAll(); build(); updateTray();
    document.title = c.label + ' · GreenerPick';
  }
  window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (byId[h] && byId[h] !== state.cat) go(h, true); });

  /* ---------- header + tools ---------- */
  function uniq(c, k) { var m = {}; c.items.forEach(function (r) { if (r[k] != null && r[k] !== '') m[r[k]] = 1; }); return Object.keys(m).sort(function (a, b) { return String(a).localeCompare(String(b)); }); }
  function build() {
    var c = state.cat;
    Array.prototype.forEach.call(rail.children, function (b) { if (b.dataset) b.setAttribute('aria-selected', b.dataset.cat === c.id); });
    var upd = c.id === 'cars' ? c.items.filter(function (r) { return r.upd; }).length : 0;
    head.innerHTML = '<p class="rn"><b>' + c.roman + '</b> ' + esc(c.label) + '</p><h1>' + esc(c.label) + '</h1><p class="lede">' + esc(c.blurb) + '</p>' +
      '<div class="ex-meta"><span class="pill active">' + c.items.length + ' entries</span>' + (upd ? '<span class="pill new">' + upd + ' updated Dec 2026</span>' : '<span class="pill old">Checked Dec 2026</span>') + '</div>';
    var h = '<input type="search" id="q" placeholder="Search ' + esc(c.label.toLowerCase()) + '…" aria-label="Search">';
    c.filters.forEach(function (f) {
      h += '<select data-f="' + f[0] + '" aria-label="' + esc(f[1]) + '"><option value="">' + esc(f[1]) + '</option>' + uniq(c, f[0]).map(function (v) { return '<option value="' + esc(v) + '">' + esc(cap(v)) + '</option>'; }).join('') + '</select>';
    });
    if (c.id === 'cars') h += '<select data-f="upd" aria-label="Data freshness"><option value="">All rows</option><option value="1">Updated Dec 2026 only</option></select>';
    h += '<select id="sortsel" aria-label="Sort by"><option value="">Sort: default</option>' + c.cols.filter(function (k) { return k[3]; }).map(function (k) { return '<option value="' + k[0] + '">Sort: ' + esc(k[1]) + (k[3] === 'low' ? ' (low first)' : ' (high first)') + '</option>'; }).join('') + '</select>';
    h += '<div class="seg" role="group" aria-label="View"><button type="button" data-v="table" aria-pressed="' + (state.view === 'table') + '">Table</button><button type="button" data-v="cards" aria-pressed="' + (state.view === 'cards') + '">Cards</button></div>';
    h += '<button type="button" class="btn ghost sm" id="csv" title="Download the rows you are looking at">Export CSV</button>';
    tools.innerHTML = h;
    foot.innerHTML = '<b>About this data.</b> ' + esc(c.foot);
    render();
  }
  tools.addEventListener('input', function (e) {
    if (e.target.id === 'q') { state.q = e.target.value.trim().toLowerCase(); render(); }
  });
  tools.addEventListener('change', function (e) {
    var t = e.target;
    if (t.dataset.f) { state.f[t.dataset.f] = t.value; render(); }
    else if (t.id === 'sortsel') { var col = state.cat.cols.filter(function (k) { return k[0] === t.value; })[0]; state.sort = t.value || null; state.dir = col && col[3] === 'high' ? -1 : 1; render(); }
  });
  function csv() {
    var c = state.cat, list = rows(), q = function (v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var lines = [['Name'].concat(c.cols.map(function (k) { return k[1]; })).map(q).join(',')];
    list.forEach(function (r) { lines.push([c.title(r)].concat(c.cols.map(function (k) { return fmt(k, r); })).map(q).join(',')); });
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' })); a.download = 'greenerpick-' + c.id + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  }
  document.addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { var q = $('q'); if (q) { e.preventDefault(); q.focus(); } } });
  tools.addEventListener('click', function (e) {
    if (e.target.id === 'csv') { csv(); return; }
    var b = e.target.closest('button[data-v]'); if (!b) return;
    state.view = b.dataset.v; Array.prototype.forEach.call(tools.querySelectorAll('button[data-v]'), function (x) { x.setAttribute('aria-pressed', x === b); }); render();
  });

  /* ---------- data ---------- */
  function rows() {
    var c = state.cat, q = state.q;
    var list = c.items.filter(function (r) {
      for (var k in state.f) { var v = state.f[k]; if (!v) continue; if (k === 'upd') { if (!r.upd) return false; } else if (String(r[k]) !== v) return false; }
      if (!q) return true;
      return (c.title(r) + ' ' + (r.brand || '') + ' ' + (r.kind || '') + ' ' + (r.type || '') + ' ' + (r.theme || '') + ' ' + (r.agency || '') + ' ' + (r.measures || '') + ' ' + (r.note || '')).toLowerCase().indexOf(q) > -1;
    });
    var key = state.sort;
    if (key) list.sort(function (a, b) {
      var x = a[key], y = b[key];
      if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1;
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * state.dir;
      return String(x).localeCompare(String(y), undefined, { numeric: true }) * state.dir;
    });
    else list.sort(function (a, b) { return c.title(a).localeCompare(c.title(b)); });
    return list;
  }

  /* ---------- render ---------- */
  function render() {
    var c = state.cat, list = rows(), sel = selOf(c);
    var statTxt = ''; c.cols.filter(function (k) { return k[3]; }).slice(0, 2).forEach(function (k) {
      var v = list.map(function (r) { return r[k[0]]; }).filter(function (x) { return typeof x === 'number'; }).sort(function (a, b) { return a - b; });
      if (v.length > 2) { var med = v[Math.floor(v.length / 2)], f = function (n) { return fmt(k, (function () { var o = {}; o[k[0]] = n; return o; })()); }; statTxt += '  ·  ' + k[1] + ' median ' + f(med) + ' (' + f(v[0]) + ' to ' + f(v[v.length - 1]) + ')'; }
    });
    count.textContent = 'Showing ' + list.length + ' of ' + c.items.length + statTxt;
    if (!list.length) { out.innerHTML = '<div class="empty">Nothing matches. Try clearing a filter.</div>'; return; }
    if (state.view === 'cards') {
      out.innerHTML = '<div class="cards">' + list.map(function (r) {
        var kv = c.cols.filter(function (k) { return k[3] && fmt(k, r) != null; }).slice(0, 3).map(function (k) { return '<div><b>' + esc(fmt(k, r)) + '</b><span>' + esc(k[1]) + '</span></div>'; }).join('');
        if (c.id === 'sat') kv = '<div><b>' + esc(r.launched) + '</b><span>Launched</span></div><div><b>' + esc(r.theme) + '</b><span>Theme</span></div>';
        return '<article class="gcard" tabindex="0" role="button" data-i="' + r._i + '" aria-label="Details: ' + esc(c.title(r)) + '">' +
          '<span class="cmp"><label><input type="checkbox" class="ck" data-i="' + r._i + '"' + (sel.indexOf(r._i) > -1 ? ' checked' : '') + ' aria-label="Compare ' + esc(c.title(r)) + '"></label></span>' +
          '<span class="sub">' + esc(c.sub(r)) + '</span><h3>' + esc(c.title(r)) + '</h3>' +
          (c.id === 'sat' ? '<span><span class="pill ' + r.tag + '">' + esc(r.status) + '</span></span><p>' + esc(r.measures) + '</p>' : '<p>' + esc((r.note || '').slice(0, 130) + ((r.note || '').length > 130 ? '…' : '')) + '</p>') +
          '<div class="kv">' + kv + '</div></article>';
      }).join('') + '</div>';
      return;
    }
    var th = '<th class="nosort" aria-label="Compare"></th><th data-k="__t" ' + ariaSort('__t') + '>' + (c.id === 'cars' ? 'Model' : c.id === 'sat' ? 'Satellite' : 'Product') + '</th>' +
      c.cols.map(function (k) { return '<th data-k="' + k[0] + '" ' + ariaSort(k[0]) + '>' + esc(k[1]) + '</th>'; }).join('');
    var tb = list.map(function (r) {
      return '<tr tabindex="0" data-i="' + r._i + '"><td><input type="checkbox" class="ck" data-i="' + r._i + '"' + (sel.indexOf(r._i) > -1 ? ' checked' : '') + ' aria-label="Compare ' + esc(c.title(r)) + '"></td>' +
        '<td>' + esc(c.title(r)) + (r.upd ? ' <span class="pill new" style="font-size:.6rem;padding:3px 8px">Updated</span>' : '') + '<small>' + esc(c.sub(r)) + '</small></td>' +
        c.cols.map(function (k) { var v = fmt(k, r); if (k[0] === 'status') return '<td><span class="pill ' + r.tag + '">' + esc(v) + '</span></td>'; return v == null ? '<td class="na">—</td>' : '<td class="' + (typeof r[k[0]] === 'number' ? 'num' : '') + '">' + esc(v) + '</td>'; }).join('') + '</tr>';
    }).join('');
    out.innerHTML = '<div class="ex-tablewrap"><table class="ex-table"><thead><tr>' + th + '</tr></thead><tbody>' + tb + '</tbody></table></div>';
  }
  function ariaSort(k) { return state.sort === k || (k === '__t' && state.sort === '__t') ? 'aria-sort="' + (state.dir > 0 ? 'ascending' : 'descending') + '"' : ''; }

  out.addEventListener('click', function (e) {
    var th = e.target.closest('th[data-k]');
    if (th) {
      var k = th.dataset.k;
      if (k === '__t') { state.sort = null; state.dir = 1; }
      else { var col = state.cat.cols.filter(function (x) { return x[0] === k; })[0]; if (state.sort === k) state.dir = -state.dir; else { state.sort = k; state.dir = col && col[3] === 'high' ? -1 : 1; } }
      var s = $('sortsel'); if (s) s.value = state.sort && state.cat.cols.some(function (x) { return x[0] === state.sort && x[3]; }) ? state.sort : '';
      render(); return;
    }
    var ck = e.target.closest('.ck');
    if (ck) { e.stopPropagation(); toggle(+ck.dataset.i, ck.checked, ck); return; }
    if (e.target.closest('label')) return;
    var el = e.target.closest('[data-i]'); if (el) openDrawer(+el.dataset.i);
  });
  out.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('[data-i]') && e.target.tagName !== 'INPUT') openDrawer(+e.target.dataset.i); });

  /* ---------- compare ---------- */
  function toggle(i, on, box) {
    var sel = selOf(state.cat), p = sel.indexOf(i);
    if (on && p < 0) { if (sel.length >= 3) { if (box) box.checked = false; flash('Compare up to 3 at a time.'); return; } sel.push(i); }
    if (!on && p > -1) sel.splice(p, 1);
    updateTray();
  }
  function flash(m) { var n = $('names'); var o = n.textContent; n.textContent = m; setTimeout(function () { updateTray(); }, 1500); }
  function updateTray() {
    var c = state.cat, sel = selOf(c);
    tray.classList.toggle('on', sel.length > 0);
    $('names').textContent = sel.map(function (i) { return c.title(c.items[i]); }).join('  vs  ') || '';
    $('cmpgo').disabled = sel.length < 2; $('cmpgo').textContent = sel.length < 2 ? 'Pick 1 more' : 'Compare ' + sel.length;
  }
  $('cmpclear').addEventListener('click', function () { state.sel[state.cat.id] = []; render(); updateTray(); });
  $('cmpgo').addEventListener('click', function () {
    var c = state.cat, items = selOf(c).map(function (i) { return c.items[i]; });
    var fields = c.cols.concat(c.extra || []);
    var g = '<div class="cmp-grid" style="grid-template-columns: 170px repeat(' + items.length + ', 1fr)"><div class="h"></div>' + items.map(function (r) { return '<div class="h">' + esc(c.title(r)) + '<small>' + esc(c.sub(r)) + '</small></div>'; }).join('');
    fields.forEach(function (k) {
      var vals = items.map(function (r) { return r[k[0]]; });
      if (vals.every(function (v) { return v == null; })) return;
      var best = null;
      if (k[3] && vals.filter(function (v) { return typeof v === 'number'; }).length >= 2) { var nums = vals.filter(function (v) { return typeof v === 'number'; }); var b = k[3] === 'low' ? Math.min.apply(null, nums) : Math.max.apply(null, nums); if (nums.some(function (n) { return n !== b; })) best = b; }
      g += '<div class="l">' + esc(k[1]) + '</div>' + items.map(function (r, j) { var v = fmt(k, r); return '<div' + (best != null && r[k[0]] === best ? ' class="best"' : '') + '>' + (v == null ? '—' : esc(v)) + '</div>'; }).join('');
    });
    var notes = items.map(function (r) { return r.note ? '<div>' + esc(r.note) + '</div>' : '<div>—</div>'; }).join('');
    g += '<div class="l">Notes</div>' + notes + '</div>';
    mbody.innerHTML = g + '<p class="ex-foot">★ marks the best value in each numeric row (lowest price, highest range, and so on).</p>';
    modal.classList.add('on'); sx.classList.add('on'); $('mclose').focus();
  });

  /* ---------- drawer ---------- */
  var lastFocus = null;
  function openDrawer(i) {
    var c = state.cat, r = c.items[i]; lastFocus = document.activeElement;
    var fields = c.cols.concat(c.extra || []), grid = '', meters = '';
    fields.forEach(function (k) { var v = fmt(k, r); if (v == null) return; grid += '<div><small>' + esc(k[1]) + '</small><b>' + (k[0] === 'status' ? '<span class="pill ' + r.tag + '">' + esc(v) + '</span>' : esc(v)) + '</b></div>'; });
    if (!grid) grid = '<div><small>Details</small><b>—</b></div>';
    c.cols.forEach(function (k) {
      if (!k[3] || typeof r[k[0]] !== 'number') return;
      var vals = c.items.map(function (x) { return x[k[0]]; }).filter(function (v) { return typeof v === 'number'; });
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals); if (mx === mn) return;
      var p = (r[k[0]] - mn) / (mx - mn); if (k[3] === 'low') p = 1 - p;
      var n = Math.max(1, Math.round(p * 5)), seg = ''; for (var j = 0; j < 5; j++) seg += '<i' + (j < n ? ' class="f"' : '') + '></i>';
      meters += '<div class="mt"><span>' + esc(k[1]) + '</span><span class="tr">' + seg + '</span><em>' + (k[3] === 'low' ? 'lower is better' : 'higher is better') + '</em></div>';
    });
    var cmpOn = selOf(c).indexOf(i) > -1;
    dbody.innerHTML = '<p class="sub">' + esc(c.roman + ' · ' + c.label) + '</p><h2>' + esc(c.title(r)) + '</h2>' +
      '<p>' + (r.upd ? '<span class="pill new">Updated Dec 2026</span> ' : c.id === 'cars' ? '<span class="pill old">2024–25 data</span> ' : '') + '<span class="pill">' + esc(c.sub(r)) + '</span></p>' +
      '<div class="specgrid">' + grid + '</div>' + (meters ? '<p class="sub" style="margin:22px 0 8px">How it ranks in ' + esc(c.label.toLowerCase()) + '</p><div class="meters">' + meters + '</div>' : '') +
      (r.note ? '<div class="note-box">' + esc(r.note) + '</div>' : '') +
      '<button class="btn gold" type="button" id="dcmp">' + (cmpOn ? 'Remove from compare' : 'Add to compare') + '</button>' +
      (c.id === 'cars' ? ' <a class="btn ghost" href="quiz.html">Find my match</a>' : '');
    $('dcmp').addEventListener('click', function () { var on = selOf(c).indexOf(i) < 0; toggle(i, on); $('dcmp').textContent = on ? 'Remove from compare' : 'Add to compare'; render(); });
    drawer.classList.add('on'); sx.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); $('dclose').focus();
  }
  function closeAll() { drawer.classList.remove('on'); modal.classList.remove('on'); sx.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} } lastFocus = null; }
  $('dclose').addEventListener('click', closeAll); $('mclose').addEventListener('click', closeAll); sx.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  go((location.hash || '#cars').slice(1), true);
})();
