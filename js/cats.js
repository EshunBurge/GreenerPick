/* Category config shared by the home page, explorer and quiz. */
(function () {
  'use strict';
  var D = window.GP_DATA || {};
  var $ = function (n) { return n == null ? null : '$' + Math.round(n).toLocaleString('en-US'); };
  var u = function (s, d) { return function (n) { return n == null ? null : (d != null ? (+n).toFixed(d) : n) + s; }; };
  var t = function (v) { return v == null || v === '' ? null : String(v); };
  var bn = function (r) { return r.brand + ' ' + r.name; };

  var cats = [
    { id: 'cars', roman: 'I', label: 'Cars', blurb: 'Electric cars, plug-in hybrids and hybrids on sale in the US, from sub-$30,000 hatchbacks to six-figure flagships. Rows marked “Updated” were re-checked in Dec 2026.', items: window.GP_CARS || [], title: function (r) { return r.name; }, sub: function (r) { return r.type + ' · ' + r.year; },
      filters: [['brand', 'All brands'], ['type', 'All body types'], ['fuel', 'All fuel types']],
      cols: [['year', 'Model yr', function (v) { return v; }, 0], ['price', 'Price', $, 'low'], ['range', 'Range', u(' mi'), 'high'], ['evRange', 'Electric-only', u(' mi'), 'high'], ['mpg', 'Mpg', u(' mpg'), 'high'], ['hp', 'Power', u(' hp'), 'high'], ['seats', 'Seats', t, 0], ['type', 'Body', t, 0], ['fuel', 'Fuel', t, 0]],
      extra: [['note', 'Note', t], ['zero60', '0–60', u(' s', 1)], ['trunk', 'Cargo', u(' cu ft')], ['charge', 'Fast-charge time', u(' min')], ['kw', 'Peak DC power', u(' kW')], ['top', 'Top speed', u(' mph')]],
      foot: 'Fuel: EV = fully electric, PHEV = plug-in hybrid, HEV = hybrid that never plugs in. For hybrids, range is blank (they refuel at a gas station) and mpg is the combined EPA figure; plug-in hybrids also show electric-only miles. Prices are MSRP, including destination where the source said so. “Updated” rows were checked in Dec 2026; older rows come from the 2024–25 EcoMatch table and may have changed. Range is EPA unless noted as an estimate. Top speeds from the old table that looked wrong were removed.' },
    { id: 'mobility', roman: 'II', label: 'E-bikes & scooters', blurb: 'Electric bikes and scooters that testers keep picking. Specs the makers or reviewers did not publish are left blank rather than guessed.', items: D.mobility || [], title: bn, sub: function (r) { return r.kind; },
      filters: [['kind', 'All kinds'], ['brand', 'All brands']],
      cols: [['kind', 'Kind', t, 0], ['price', 'Price', $, 'low'], ['range', 'Claimed range', u(' mi'), 'high'], ['top', 'Top speed', u(' mph'), 'high'], ['wh', 'Battery', u(' Wh'), 'high'], ['motor', 'Motor', u(' W'), 'high'], ['lb', 'Weight', u(' lb'), 'low']],
      foot: 'Scooter and e-bike ranges are claims; real range falls with speed, hills and rider weight.' },
    { id: 'solar', roman: 'III', label: 'Solar panels', blurb: 'Rooftop panels compared on efficiency, price per watt and warranty. Higher efficiency means more power from limited roof space.', items: D.solar || [], title: bn, sub: function (r) { return r.tech; },
      filters: [['brand', 'All brands'], ['tech', 'All cell types']],
      cols: [['watts', 'Power', u(' W'), 'high'], ['eff', 'Efficiency', u('%', 1), 'high'], ['perW', 'Panel cost', function (n) { return n == null ? null : '$' + n.toFixed(2) + '/W'; }, 'low'], ['warranty', 'Warranty', u(' yr'), 'high'], ['tech', 'Cell type', t, 0]],
      foot: 'Per-watt costs are for panels as quoted on EnergySage, not whole installed systems. Federal solar credits ended after 2025; check DSIRE and your utility before you budget.' },
    { id: 'battery', roman: 'IV', label: 'Home batteries', blurb: 'Batteries that store solar power or ride out an outage. Capacity is how long they last; continuous power is how much they can run at once.', items: D.battery || [], title: bn, sub: function (r) { return r.chem; },
      filters: [['brand', 'All brands']],
      cols: [['kwh', 'Capacity', u(' kWh', 1), 'high'], ['kw', 'Continuous', u(' kW', 2), 'high'], ['price', 'Installed (typ.)', $, 'low'], ['warranty', 'Warranty', t, 0], ['chem', 'Chemistry', t, 0]],
      foot: 'Installed prices vary a lot by home and installer; treat them as ballparks.' },
    { id: 'heatpump', roman: 'V', label: 'Heat pumps', blurb: 'Whole-home heating and cooling in one machine. Higher SEER2 means cheaper cooling, higher HSPF2 cheaper heating; the minimum temperature matters in cold regions.', items: D.heatpump || [], title: bn, sub: function (r) { return r.type; },
      filters: [['brand', 'All brands'], ['type', 'All types']],
      cols: [['type', 'Type', t, 0], ['seer2', 'SEER2', u('', 1), 'high'], ['hspf2', 'HSPF2', u('', 1), 'high'], ['minF', 'Min. temp', u('°F'), 'low'], ['cost', 'Typical cost', t, 0]],
      foot: 'Efficiency ratings vary by exact model and size. ENERGY STAR needs at least 15.2 SEER2 and 7.8 HSPF2 for ducted split systems.' },
    { id: 'hpwh', roman: 'VI', label: 'Water heaters', blurb: 'Heat pump water heaters use roughly a quarter of the electricity of a standard electric tank. UEF is the efficiency score: a regular electric tank is about 0.92.', items: D.hpwh || [], title: bn, sub: function (r) { return r.gal + ' gal'; },
      filters: [['brand', 'All brands']],
      cols: [['gal', 'Tank', u(' gal'), 0], ['uef', 'UEF', u('', 2), 'high'], ['fhr', 'First hour', u(' gal'), 'high'], ['price', 'Unit price', $, 'low'], ['db', 'Noise', u(' dB'), 'low']],
      foot: 'UEF figures differ between reviewers; where they disagreed the table shows a middle value and the notes say so. Installation is extra.' },
    { id: 'charger', roman: 'VII', label: 'EV chargers', blurb: 'Level 2 home chargers. Most cars gain roughly 30–45 miles of range per hour on a 48-amp unit, but your car’s onboard charger sets the real limit.', items: D.charger || [], title: bn, sub: function (r) { return r.plug; },
      filters: [['brand', 'All brands'], ['plug', 'All plug types']],
      cols: [['amps', 'Amps', u(' A'), 'high'], ['kw', 'Power', u(' kW', 1), 'high'], ['plug', 'Plug', t, 0], ['install', 'Install', t, 0], ['cable', 'Cable', u(' ft'), 'high'], ['price', 'Price', $, 'low'], ['warranty', 'Warranty', t, 0]],
      foot: 'A 48 A charger needs a 60 A circuit. Installation by an electrician is extra.' },
    { id: 'home', roman: 'VIII', label: 'Home tech', blurb: 'Induction cooktops, heat pump dryers and smart thermostats: the small electric upgrades that make a home easier to run on clean power.', items: D.home || [], title: bn, sub: function (r) { return r.kind; },
      filters: [['kind', 'All kinds'], ['brand', 'All brands']],
      cols: [['kind', 'Kind', t, 0], ['price', 'Price', $, 'low'], ['spec', 'Key spec', t, 0]],
      foot: 'Appliance prices swing with sales and retailers. Several picks come from Consumer Reports and Reviewed.com 2026 rankings.' },
    { id: 'sat', roman: 'IX', label: 'Satellites', blurb: 'The satellites that watch the planet’s forests, oceans, ice, air and weather. Some are retiring, one was lost, and new ones are arriving. This is why the data behind green choices exists at all.', items: D.sat || [], title: function (r) { return r.name; }, sub: function (r) { return r.agency; },
      filters: [['theme', 'All themes'], ['tag', 'All statuses'], ['agency', 'All agencies']], defaultView: 'cards',
      cols: [['agency', 'Agency', t, 0], ['launched', 'Launched', t, 0], ['theme', 'Theme', t, 0], ['status', 'Status', t, 0], ['orbit', 'Orbit', t, 0]], extra: [['measures', 'What it measures', t]],
      foot: 'Status is from agency pages and news as of Dec 2026 and can change. Where we could not confirm a 2026 status we say so.' },
    { id: 'incent', roman: 'X', label: 'Incentives', blurb: 'What federal credits and rebates still exist. Most federal tax credits ended in 2025 and 2026; rebates and state or utility programs are what is left.', items: D.incent || [], title: function (r) { return r.name; }, sub: function (r) { return r.kind; },
      filters: [['kind', 'All kinds'], ['applies', 'Applies to'], ['tag', 'All statuses']], defaultView: 'table',
      cols: [['kind', 'Kind', t, 0], ['applies', 'Applies to', t, 0], ['value', 'Value', t, 0], ['status', 'Status', t, 0], ['ends', 'Cut-off', t, 0]], extra: [],
      foot: 'Checked Dec 2026 against IRS Fact Sheet FS-2025-05 and recent guides. Programs change; confirm on IRS.gov, DSIRE and your utility before you buy.' },
    { id: 'power', roman: 'XI', label: 'Portable power', blurb: 'Battery power stations for outages, camping, vans and job sites. Watt-hours is how long they last; AC watts is how much they can run at once.', items: D.power || [], title: bn, sub: function (r) { return r.chem || ''; },
      filters: [['brand', 'All brands']],
      cols: [['wh', 'Capacity', u(' Wh'), 'high'], ['ac', 'AC output', u(' W'), 'high'], ['price', 'Price', $, 'low'], ['lb', 'Weight', u(' lb'), 'low'], ['chem', 'Chemistry', t, 0]], extra: [],
      foot: 'Prices swing with sales; blanks mean we have not verified a figure. Sources: 2026 buyer guides from GearJunkie, PopSci, TechRadar, NBC Select and The Gadgeteer.' },
    { id: 'moto', roman: 'XII', label: 'Electric motorcycles', blurb: 'Street, adventure and off-road electric motorcycles. Range is the maker or tester claim and drops sharply on the highway.', items: D.moto || [], title: bn, sub: function (r) { return r.kind; },
      filters: [['kind', 'All kinds'], ['brand', 'All brands']],
      cols: [['kind', 'Kind', t, 0], ['price', 'Price', $, 'low'], ['range', 'Range', u(' mi'), 'high'], ['hp', 'Power', u(' hp'), 'high'], ['top', 'Top speed', u(' mph'), 'high'], ['lb', 'Weight', u(' lb'), 'low']], extra: [],
      foot: '2026 prices are estimates from buyer guides. Confirm with a dealer.' },
    { id: 'lawn', roman: 'XIII', label: 'Lawn mowers', blurb: 'Battery lawn mowers that now match gas on cutting power for most yards under three quarters of an acre.', items: D.lawn || [], title: bn, sub: function (r) { return r.drive; },
      filters: [['brand', 'All brands'], ['drive', 'All drive types']],
      cols: [['deck', 'Deck', u(' in'), 'high'], ['volt', 'Battery', u(' V'), 0], ['runtime', 'Runtime', u(' min'), 'high'], ['drive', 'Drive', t, 0], ['price', 'Price', $, 'low']], extra: [],
      foot: 'Runtimes are makers’ claims on the included battery. Blank cells were not verified.' }
  ];
  cats.forEach(function (c) { c.items.forEach(function (r, i) { r._i = i; }); });
  window.GP_CATS = cats;
  window.GP_FMT = { money: $ };
})();
