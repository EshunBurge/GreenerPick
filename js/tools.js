/* GreenerPick calculators. Plain arithmetic, all inputs editable. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var n = function (i) { var v = parseFloat($(i).value); return isFinite(v) ? v : 0; };
  var d = function (x) { return '$' + Math.round(x).toLocaleString('en-US'); };
  var row = function (l, v) { return '<div><small>' + l + '</small><strong>' + v + '</strong></div>'; };
  function ev() {
    var mi = n('ev-mi'), gas = mi / Math.max(n('ev-mpg'), 1) * n('ev-gas'), el = mi / Math.max(n('ev-eff'), .1) * n('ev-kwh');
    $('ev-out').innerHTML = row('Gas car per year', d(gas)) + row('EV per year', d(el)) + row('You save per year', d(gas - el)) + row('Over 8 years', d((gas - el) * 8));
  }
  function ch() {
    var kwh = n('ch-b') * Math.max(n('ch-z') - n('ch-a'), 0) / 100 / 0.9;
    $('ch-out').innerHTML = row('Energy from the wall', kwh.toFixed(1) + ' kWh') + row('Cost per charge', '$' + (kwh * n('ch-p')).toFixed(2)) + row('Time', (kwh / Math.max(n('ch-kw'), .1)).toFixed(1) + ' h');
  }
  function so() {
    var cost = n('so-kw') * 1000 * n('so-w') - n('so-r'), kwh = n('so-kw') * n('so-h') * 365 * 0.85, sav = kwh * n('so-p');
    $('so-out').innerHTML = row('Net cost', d(cost)) + row('Power per year', Math.round(kwh).toLocaleString('en-US') + ' kWh') + row('Savings per year', d(sav)) + row('Payback', sav > 0 ? (cost / sav).toFixed(1) + ' years' : 'n/a');
  }
  function hp() {
    var mm = n('hp-n'), gas = mm * 10 / Math.max(n('hp-f') / 100, .1) * n('hp-g'), el = mm * 293.07 / Math.max(n('hp-c'), .1) * n('hp-p');
    $('hp-out').innerHTML = row('Gas furnace per year', d(gas)) + row('Heat pump per year', d(el)) + row('Difference', (gas - el >= 0 ? 'saves ' : 'costs ') + d(Math.abs(gas - el)));
  }
  var f = { ev: ev, chg: ch, sol: so, hp: hp };
  Array.prototype.forEach.call(document.querySelectorAll('.tool'), function (s) {
    var fn = f[s.dataset.t]; s.addEventListener('input', fn); fn();
  });
})();
