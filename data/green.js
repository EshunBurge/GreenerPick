/* GreenerPick green-tech databases (everything except cars, which live in cars.js).
   Figures come from manufacturer pages and 2026 buyer-guide roundups (EnergySage, Consumer Reports via press,
   Reviewed, OutdoorGearLab, NASA, ESA, NOAA, ISRO), checked Dec 2026. Prices are typical US street or installed
   prices, not quotes. Where sources disagreed, the note says so and the field holds a middle value.
   null = not published / not verified. */
window.GP_DATA = {

solar: [
 { brand:'REC', name:'Alpha Pure-RX', watts:470, eff:22.6, perW:2.45, warranty:25, tech:'HJT', note:'Up to 470 W. 0.25%/yr degradation, at least 92% output in year 25. EnergySage’s top overall pick.' },
 { brand:'Maxeon', name:'Maxeon 7', watts:445, eff:24.1, perW:null, warranty:30, tech:'IBC (back-contact)', note:'Highest residential efficiency; 24.1% is real-world per This Old House. Premium price.' },
 { brand:'Maxeon', name:'Maxeon 6', watts:440, eff:22.8, perW:2.73, warranty:40, tech:'IBC (back-contact)', note:'425–440 W. 40-year product and performance warranty is the longest of the group.' },
 { brand:'Qcells', name:'Q.TRON BLK M-G2+', watts:440, eff:22.5, perW:2.43, warranty:25, tech:'TOPCon', note:'At least 90.58% output after 25 years. Best AC-panel pick per EnergySage. Efficiency quoted as 22–22.5%.' },
 { brand:'Canadian Solar', name:'TOPHiKu6 445 W', watts:445, eff:22.9, perW:null, warranty:25, tech:'TOPCon', note:'EnergySage “most popular”. Efficiency range 22.8–23%.' },
 { brand:'SEG Solar', name:'YUKON N 440 W', watts:440, eff:null, perW:null, warranty:null, tech:'N-type', note:'Newer, less established brand; scored 94 by EnergySage.' },
 { brand:'Silfab', name:'Silfab (residential line)', watts:null, eff:21.4, perW:null, warranty:30, tech:'Mono PERC', note:'Up to 21.4% efficiency, up to 30-year warranty (This Old House).' },
 {"brand": "LONGi", "name": "Hi-MO 6", "watts": 440, "eff": 22.5, "perW": null, "warranty": 25, "tech": "HPBC back-contact", "note": "Back-contact cells, all-black look. Specs are typical datasheet values and approximate; confirm on the maker’s datasheet before you buy."},
 {"brand": "Jinko", "name": "Tiger Neo N-type", "watts": 440, "eff": 22.0, "perW": null, "warranty": 25, "tech": "TOPCon", "note": "Widely installed N-type panel. Specs are typical datasheet values and approximate; confirm on the maker’s datasheet before you buy."},
 {"brand": "Trina", "name": "Vertex S+", "watts": 430, "eff": 21.9, "perW": null, "warranty": 25, "tech": "TOPCon", "note": "Residential-size panel from a large manufacturer. Specs are typical datasheet values and approximate; confirm on the maker’s datasheet before you buy."},
 {"brand": "Panasonic", "name": "EverVolt", "watts": null, "eff": null, "perW": null, "warranty": 25, "tech": "HJT", "note": "Premium residential brand; availability in the US has changed, so ask installers what they stock."}
],

battery: [
 { brand:'Tesla', name:'Powerwall 3', kwh:13.5, kw:11.5, chem:'LFP', warranty:'10 yr', price:15300, cycles:null, note:'Built-in solar inverter; stackable. Installed price quotes run about $11,500–$15,400. Round-trip efficiency is quoted from ~90% to 97.5%, depending on whether the inverter is counted.' },
 { brand:'Enphase', name:'IQ Battery 5P', kwh:5, kw:3.84, chem:'LFP', warranty:'15 yr / 6,000 cycles', price:10650, cycles:6000, note:'Modular; stacks to 15+ kWh. Per-unit continuous power 3.84 kW (7.68 kW for 3 s). ~$10,650 is the median installed price with backup, per solar.com.' },
 { brand:'Enphase', name:'IQ Battery 10C', kwh:10, kw:null, chem:'LFP', warranty:'15 yr / 6,000 cycles', price:14250, cycles:6000, note:'Enphase’s whole-home-backup choice. About $1,404 per kWh, 90% round-trip efficiency (EnergySage).' },
 { brand:'FranklinWH', name:'aPower 2', kwh:15, kw:10, chem:'LFP', warranty:'15 yr', price:11000, cycles:null, note:'Most storage per unit; scales to 225 kWh. ~$733/kWh installed is one reviewer’s estimate, so the price here is approximate.' },
 { brand:'sonnen', name:'sonnenCore+ 10', kwh:10, kw:null, chem:'LFP', warranty:'10,000 cycles', price:18000, cycles:10000, note:'10,000-cycle warranty is exceptional. Roughly $1,600–$1,800 per kWh installed.' },
 {"brand": "Tesla", "name": "Powerwall 2", "kwh": 13.5, "kw": 5.0, "chem": "NMC", "warranty": "10 yr", "price": null, "cycles": null, "note": "Previous generation, 7 kW peak. Being replaced by Powerwall 3 in new installs."},
 {"brand": "SolarEdge", "name": "Home Battery 10 kWh", "kwh": 9.7, "kw": 5.0, "chem": "LFP", "warranty": "10 yr", "price": null, "cycles": null, "note": "Works with SolarEdge inverters. Installed prices vary a lot; get quotes."},
 {"brand": "Generac", "name": "PWRcell 2", "kwh": null, "kw": null, "chem": "LFP", "warranty": "10 yr", "price": null, "cycles": null, "note": "Modular system from a backup-power maker. Capacity depends on the number of modules you buy."}
],

heatpump: [
 { brand:'Mitsubishi', name:'Hyper-Heat M-Series', type:'Ductless / ducted', seer2:20, hspf2:10, minF:-13, cost:'$5,000–$8,000 per ton', note:'Rated to −13°F with full heating capacity. Largest cold-climate installer network. SEER2/HSPF2 are approximate by model.' },
 { brand:'Daikin', name:'Aurora', type:'Ductless wall-mount', seer2:24, hspf2:12, minF:-13, cost:'$12,000–$18,000 for 3–4 zones', note:'Top multi-zone cold-climate choice. Needs a Daikin-certified installer.' },
 { brand:'Daikin', name:'Quaternity', type:'Ductless wall-mount', seer2:22.5, hspf2:11, minF:null, cost:null, note:'Premium wall unit.' },
 { brand:'Daikin', name:'Fit', type:'Slim ducted', seer2:18.5, hspf2:10, minF:null, cost:'$4,500–$6,500 per ton', note:'Good efficiency at a lower price; strong for moderate climates.' },
 { brand:'Carrier', name:'Infinity with Greenspeed', type:'Ducted', seer2:22, hspf2:10.5, minF:null, cost:null, note:'Converted from the older 24 SEER / 13 HSPF label. Often paired with gas backup in very cold regions.' },
 { brand:'Fujitsu', name:'Halcyon', type:'Ductless', seer2:22, hspf2:12, minF:-15, cost:'$3,000–$5,000 per ton', note:'Among the lowest rated operating temperatures. HSPF2 shown is the “12+” figure.' },
 { brand:'Goodman', name:'3-ton ducted system', type:'Ducted', seer2:15, hspf2:null, minF:null, cost:'$3,000–$5,000 installed', note:'Budget whole-house option; R-32 refrigerant, 10-year warranty. ENERGY STAR needs at least 15.2 SEER2 / 7.8 HSPF2 for ducted split systems.' },
 {"brand": "Trane", "name": "XV20i", "type": "Ducted split", "seer2": null, "hspf2": null, "minF": null, "cost": "$9,000–$16,000 installed", "note": "Variable-speed ducted system. Pick the cold-climate model if winters are hard. Check AHRI ratings for your exact match."},
 {"brand": "Lennox", "name": "SL25KCV", "type": "Ducted split", "seer2": null, "hspf2": null, "minF": null, "cost": "$10,000–$18,000 installed", "note": "High-efficiency variable-capacity air conditioner and heat pump line. Ratings depend on the indoor unit match."},
 {"brand": "Bosch", "name": "IDS 2.0", "type": "Ducted split", "seer2": null, "hspf2": null, "minF": null, "cost": "$8,000–$15,000 installed", "note": "Inverter-driven line aimed at cold climates. Check AHRI ratings for your exact match."},
 {"brand": "LG", "name": "Art Cool Premier", "type": "Ductless wall-mount", "seer2": null, "hspf2": null, "minF": null, "cost": "$4,000–$7,000 per zone installed", "note": "Ductless wall units; low-ambient models keep heating in cold weather. Confirm minimum temperature by model."}
],

hpwh: [
 { brand:'Rheem', name:'ProTerra 50 gal', gal:50, uef:4.0, fhr:68, price:1600, db:49, note:'Consensus pick across 2026 guides. Built-in LeakGuard and Wi-Fi.' },
 { brand:'A.O. Smith', name:'Voltex AL 50 gal', gal:50, uef:3.75, fhr:65, price:1200, db:50, note:'Best value. Sources list UEF anywhere from 3.45 to 3.88, so 3.75 is a middle figure.' },
 { brand:'A.O. Smith', name:'Voltex 80 gal', gal:80, uef:3.45, fhr:84, price:1600, db:50, note:'Best 80-gallon value.' },
 { brand:'State', name:'ProLine XE Hybrid 50 gal', gal:50, uef:null, fhr:null, price:1050, db:null, note:'Same internals as the A.O. Smith Voltex at the lowest sticker price.' },
 { brand:'Bradford White', name:'AeroTherm 50 gal', gal:50, uef:3.6, fhr:72, price:1800, db:null, note:'Pro-install focus. UEF listed as 3.42–3.75.' },
 { brand:'Rinnai', name:'REHP50 50 gal', gal:50, uef:3.75, fhr:73, price:null, db:null, note:'ENERGY STAR, demand-response ready, 10-year warranty.' },
 { brand:'Rinnai', name:'REHP65 65 gal', gal:65, uef:3.95, fhr:80, price:null, db:null, note:'UEF quoted as 3.90 and 4.00 by different reviewers.' },
 { brand:'Rinnai', name:'REHP80 80 gal', gal:80, uef:4.0, fhr:91, price:null, db:null, note:'Highest first-hour rating on this list.' },
 {"brand": "Rheem", "name": "ProTerra 65 gal", "gal": 65, "uef": null, "fhr": null, "price": null, "db": null, "note": "Larger version of the ProTerra for bigger households. Confirm UEF and price at a retailer."},
 {"brand": "Rheem", "name": "ProTerra 80 gal", "gal": 80, "uef": null, "fhr": null, "price": null, "db": null, "note": "For large households. Needs a bigger space and a 240 V circuit."},
 {"brand": "GE", "name": "GeoSpring / Profile Hybrid", "gal": 50, "uef": null, "fhr": null, "price": null, "db": null, "note": "GE’s hybrid line. Check the current model number and its UEF on the label."}
],

charger: [
 { brand:'Tesla', name:'Wall Connector (Gen 3)', amps:48, kw:11.5, plug:'NACS only', install:'Hardwired', cable:24, price:420, warranty:'4 yr', note:'Matches Tesla app and load management. Price is EnergySage’s Aug 2026 figure; others cite up to $475.' },
 { brand:'Tesla', name:'Universal Wall Connector', amps:48, kw:11.5, plug:'NACS + J1772', install:'Hardwired', cable:24, price:550, warranty:'4 yr', note:'One charger that survives a future car change. Roughly $550–$599.' },
 { brand:'ChargePoint', name:'Home Flex', amps:50, kw:12, plug:'J1772 / NACS', install:'Plug-in or hardwired', cable:23, price:600, warranty:'3 yr', note:'Adjustable 16–50 A. Best app. 50 A needs a 60 A circuit. Street price $494–$699.' },
 { brand:'Emporia', name:'Classic Level 2', amps:40, kw:9.6, plug:'J1772 or NACS', install:'Plug-in (NEMA 14-50)', cable:25, price:449, warranty:'3 yr', note:'$449 J1772 / $479 NACS on Emporia’s own store (Oct 2026). Good solar integration.' },
 { brand:'Wallbox', name:'Pulsar Plus', amps:48, kw:11.5, plug:'J1772', install:'Hardwired', cable:25, price:700, warranty:'3 yr', note:'Compact; power sharing between two chargers.' },
 { brand:'Autel', name:'Level 2 50 A', amps:50, kw:12, plug:'J1772', install:'Hardwired', cable:25, price:499, warranty:'3 yr', note:'Smart via Wi-Fi and Bluetooth.' },
 { brand:'Grizzl-E', name:'Classic', amps:40, kw:9.6, plug:'J1772', install:'Hardwired / plug-in', cable:null, price:425, warranty:null, note:'Rugged, cold-weather friendly.' },
 { brand:'IYILO', name:'Level 2 48 A', amps:48, kw:11.5, plug:'J1772 or NACS', install:'Hardwired or plug-in', cable:null, price:339, warranty:'3 yr', note:'Top-scoring and cheapest in EnergySage’s Aug 2026 test. NEMA 4 enclosure.' },
 { brand:'Leviton', name:'EV48W', amps:48, kw:11.6, plug:'J1772', install:'Hardwired', cable:18, price:749, warranty:'3 yr', note:'Best fit for homes already on the Leviton smart-home app.' },
 {"brand": "Wallbox", "name": "Pulsar Max", "amps": 48, "kw": 11.5, "plug": "J1772", "install": "Hardwired / plug", "cable": null, "price": null, "warranty": null, "note": "Compact Wi-Fi charger with load sharing. Confirm price and warranty with the seller."},
 {"brand": "JuiceBox", "name": "40 / 48", "amps": 48, "kw": 11.5, "plug": "J1772", "install": "Hardwired / plug", "cable": null, "price": null, "warranty": null, "note": "Longtime smart home charger; check support status before buying."}
],

home: [
 { kind:'Induction range', brand:'Frigidaire', name:'Gallery GCFI3060BF', price:1399, spec:'30 in, 5 elements', note:'Consumer Reports’ top induction range of 2026 and the cheapest of its top three.' },
 { kind:'Induction range', brand:'LG', name:'Studio Slide-In Induction', price:2695, spec:'30 in slide-in', note:'Consumer Reports’ #2 induction range.' },
 { kind:'Induction range', brand:'GE', name:'Profile Slide-In Induction', price:3815, spec:'30 in slide-in, 5.3 cu ft, 5 elements', note:'Consumer Reports’ #3 induction range. Street prices vary widely by retailer and model.' },
 { kind:'Induction range', brand:'Samsung', name:'Bespoke NSI6DB990012AA', price:null, spec:'Slide-in, 6.3 cu ft, 5 elements', note:'Reviewed.com’s pick for best induction range overall.' },
 { kind:'Induction range', brand:'Bosch', name:'HIS8655U', price:null, spec:'36 in', note:'Reviewed.com’s best 36-inch induction range.' },
 { kind:'Heat pump dryer', brand:'LG', name:'DLHC1455W', price:1300, spec:'4.2 cu ft, 240 V, 24 in', note:'ENERGY STAR Most Efficient. About 217 kWh/yr per one aggregator. Price $1,200–$1,400.' },
 { kind:'Heat pump dryer', brand:'Samsung', name:'DV45DG6000HW', price:1250, spec:'7.5 cu ft, 240 V', note:'Best full-size pick. About 250 kWh/yr.' },
 { kind:'Heat pump dryer', brand:'Miele', name:'TXR860WP', price:2899, spec:'4.0 cu ft, 120 V', note:'Reviewed Editor’s Choice for ventless dryers (Apr 2026). Plugs into a normal outlet.' },
 { kind:'Heat pump dryer', brand:'GE', name:'Profile PFQ97HSPVDS', price:2098, spec:'4.8 cu ft combo washer-dryer, 120 V', note:'All-in-one; no vent and no 240 V circuit.' },
 { kind:'Heat pump dryer', brand:'Bosch', name:'800 WQB245AXUC', price:2000, spec:'4.0 cu ft, 240 V', note:'Quiet and well designed.' },
 { kind:'Smart thermostat', brand:'Google Nest', name:'Learning Thermostat (4th gen)', price:280, spec:'Learns schedule, Matter, sensor included', note:'Price $250–$280. Top pick in several 2026 roundups.' },
 { kind:'Smart thermostat', brand:'ecobee', name:'Smart Thermostat Premium', price:250, spec:'Air-quality monitor, room sensor, built-in voice', note:'Best multi-platform choice (works with Alexa, Siri and Google).' },
 { kind:'Smart thermostat', brand:'Google Nest', name:'Thermostat', price:140, spec:'No C-wire needed for most homes', note:'Priced about $130–$150.' },
 { kind:'Smart thermostat', brand:'Amazon', name:'Smart Thermostat', price:70, spec:'Honeywell internals, Alexa-first', note:'Budget pick, about $60–$80.' },
 {"kind": "Heat pump dryer", "brand": "Samsung", "name": "Bespoke AI Heat Pump Dryer", "price": null, "spec": "7.6 cu ft", "note": "Heat pump dryers use roughly half the energy of a standard electric dryer. They run longer; no outside vent needed."},
 {"kind": "Induction cooktop", "brand": "GE", "name": "Profile 36 in induction", "price": null, "spec": "36 in, 5 elements", "note": "Induction heats the pan directly. Pans must be magnetic."},
 {"kind": "Smart plug", "brand": "Kasa / TP-Link", "name": "Energy-monitoring plug", "price": null, "spec": "15 A", "note": "Shows what each plugged-in appliance costs to run. A cheap first step."}
],

mobility: [
 { kind:'E-scooter', brand:'Segway', name:'Ninebot Max G3', price:1200, range:50, top:28, wh:597, motor:850, lb:54.2, note:'Best overall scooter in several 2026 tests. 2,000 W peak, hydraulic suspension, self-sealing tires. Often $1,050–$1,200.' },
 { kind:'E-scooter', brand:'Segway', name:'Max G3 Plus', price:1500, range:56, top:28, wh:717, motor:850, lb:55.1, note:'56 mi is Segway’s claim. One tester logged 21.2 mi at a fast pace, so expect far less in hard riding.' },
 { kind:'E-bike', brand:'Priority', name:'Current Plus', price:null, range:null, top:null, wh:720, motor:500, lb:null, note:'500 W mid-drive with 140 Nm torque.' },
 { kind:'E-bike', brand:'Aventon', name:'Level 4 REC', price:null, range:null, top:null, wh:null, motor:null, lb:null, note:'OutdoorGearLab’s best everyday e-bike of 2026.' },
 { kind:'E-bike', brand:'Aventon', name:'Current ADV (e-MTB)', price:null, range:null, top:null, wh:null, motor:750, lb:null, note:'Mid-drive, 750 W peak (850 W boost), 110 Nm. Class 1 value e-mountain bike.' },
 { kind:'E-bike', brand:'Lectric', name:'XP4', price:null, range:null, top:null, wh:null, motor:null, lb:null, note:'OutdoorGearLab’s best e-bike under $1,000.' },
 { kind:'E-bike', brand:'Ride1Up', name:'Roadster V3', price:null, range:null, top:28, wh:null, motor:null, lb:null, note:'Class 2/3 commuter that rides like a normal bike; belt-drive version exists.' },
 { kind:'E-bike', brand:'Specialized', name:'Turbo Vado SL 5.0 EQ', price:null, range:null, top:null, wh:null, motor:null, lb:null, note:'BikeRadar’s best commuter e-bike on test; light Bosch-powered assist.' },
 {"kind": "E-bike", "brand": "Aventon", "name": "Aventure 3", "price": null, "range": null, "top": 28, "wh": null, "motor": 750, "lb": null, "note": "Fat-tire commuter. Confirm price and specs on the maker’s page."},
 {"kind": "E-bike", "brand": "Lectric", "name": "XP Lite 2.0", "price": 799, "range": 45, "top": 20, "wh": 375, "motor": 300, "lb": 49, "note": "Budget folding e-bike with a 48 V system, which most e-bikes under $800 lack. 300 W motor (819 W peak). Range claim is for the standard battery."},
 {"kind": "E-scooter", "brand": "Segway", "name": "Ninebot P65", "price": null, "range": null, "top": null, "wh": null, "motor": null, "lb": null, "note": "Mid-range commuter scooter. Confirm specs and price at the retailer."},
 {"kind": "E-bike", "brand": "Lectric", "name": "XP4 (standard)", "price": 999, "range": 45, "top": 28, "wh": 480, "motor": 500, "lb": null, "note": "Best-selling e-bike in the US per Electrek. 500 W or 750 W motor; the long-range battery model costs $1,299."},
 {"kind": "E-bike", "brand": "Lectric", "name": "XPedition 2.0", "price": null, "range": 75, "top": 28, "wh": 672, "motor": 750, "lb": null, "note": "Cargo-style folding e-bike. 48 V 14 Ah battery with the option of a second battery. Range is a claim."},
 {"kind": "E-bike", "brand": "Trek", "name": "Allant+ 7", "price": 3999, "range": null, "top": null, "wh": null, "motor": null, "lb": null, "note": "Premium commuter with a Bosch Performance Line CX mid-drive motor. Dealer network for service."},
 {"kind": "E-bike", "brand": "Specialized", "name": "Turbo Levo 4", "price": 5000, "range": null, "top": null, "wh": 840, "motor": null, "lb": 52, "note": "Full-suspension e-mountain bike. Price starts at about $5,000 and runs to $12,000; 52 lb is the S-Works build. Optional 280 Wh range extender."}
],

sat: [
 { name:'Landsat 9', agency:'NASA / USGS', launched:'27 Sep 2021', orbit:'705 km, sun-synchronous', theme:'Land', measures:'Land cover, crops, forests, fire scars, water use', status:'Operating', tag:'active', note:'Passed its five-year design life on 27 Sep 2026. With Landsat 8 it covers all land every 8 days.' },
 { name:'Landsat 8', agency:'USGS / NASA', launched:'2013', orbit:'~705 km, sun-synchronous', theme:'Land', measures:'Land surface imaging', status:'Operating', tag:'active', note:'Flies alongside Landsat 9. Landsat 10 is in pre-formulation for about 2030.' },
 { name:'Sentinel-2 (2B and 2C)', agency:'ESA / EU Copernicus', launched:'2B 2017, 2C Jan 2025', orbit:'~786 km, sun-synchronous', theme:'Land', measures:'Optical land imaging, vegetation, coastal', status:'Operating', tag:'active', note:'Sentinel-2C replaced 2A on 21 Jan 2025.' },
 { name:'NISAR', agency:'NASA / ISRO', launched:'30 Jul 2025', orbit:'747 km, sun-synchronous', theme:'Ice and land motion', measures:'Dual L-band and S-band radar: ice sheets, forests, ground movement', status:'Science operations', tag:'active', note:'First satellite with two radar bands. Routine science started Jan 2026. 12-day repeat cycle.' },
 { name:'Biomass', agency:'ESA', launched:'29 Apr 2025', orbit:'Sun-synchronous', theme:'Forests and carbon', measures:'P-band radar to weigh forest carbon', status:'Operating', tag:'active', note:'Public data opened Jan 2026.' },
 { name:'Sentinel-1C and 1D', agency:'ESA / EU Copernicus', launched:'1C Dec 2024, 1D Nov 2025', orbit:'~693 km, sun-synchronous', theme:'Ice and land motion', measures:'C-band radar that sees through cloud and dark', status:'Operating', tag:'active', note:'1D user data opened 17 Apr 2026; 1A was phased out in July 2026.' },
 { name:'PACE', agency:'NASA', launched:'2024', orbit:'Polar', theme:'Ocean and air', measures:'Phytoplankton, aerosols and clouds', status:'Operating', tag:'active', note:'Pairs with SWOT to study ocean physics and biology together.' },
 { name:'SWOT', agency:'NASA / CNES', launched:'Dec 2022', orbit:'Low Earth', theme:'Ocean and water', measures:'Surface water height of oceans, lakes and rivers', status:'Operating', tag:'active', note:'Wide-swath Ka-band radar. WMO lists operations through about 2029.' },
 { name:'Sentinel-6B', agency:'ESA / EUMETSAT / NASA', launched:'17 Nov 2025', orbit:'1,336 km', theme:'Sea level', measures:'Sea-surface height to millimetre precision', status:'Operating', tag:'active', note:'The reference sea-level record continues until at least 2030.' },
 { name:'EarthCARE', agency:'ESA / JAXA', launched:'May 2024', orbit:'Sun-synchronous', theme:'Clouds and radiation', measures:'How clouds and aerosols affect sunlight and heat', status:'Operating', tag:'active', note:'Nearly two years of data by early 2026.' },
 { name:'GOES-19 (GOES East)', agency:'NOAA / NASA', launched:'25 Jun 2024', orbit:'Geostationary, 75.2° W', theme:'Weather', measures:'Hurricanes, lightning, fires, space weather', status:'Operating', tag:'active', note:'Became GOES East on 7 Apr 2025. GOES-16 is the on-orbit backup.' },
 { name:'GPM Core Observatory', agency:'NASA / JAXA', launched:'2014', orbit:'Low Earth', theme:'Water', measures:'Global rain and snow', status:'Operating', tag:'active', note:'WMO OSCAR lists operations to about 2030.' },
 { name:'Terra', agency:'NASA', launched:'18 Dec 1999', orbit:'Sun-synchronous', theme:'Land, air, ocean', measures:'Wildfires, forests, ice, clouds, air pollution', status:'Science ended 1 Dec 2026', tag:'retired', note:'Designed for six years, ran almost 27. New observations stopped on all five instruments. The archive stays free.' },
 { name:'Aqua', agency:'NASA', launched:'2002', orbit:'Sun-synchronous', theme:'Water cycle', measures:'Clouds, rain, ocean and ice', status:'Ending in 2027', tag:'ending', note:'NASA’s projected maximum lifetime is September 2027. Its MODIS instrument carries on Terra’s record for now.' },
 { name:'Aura', agency:'NASA', launched:'2004', orbit:'Sun-synchronous', theme:'Air quality', measures:'Ozone and air chemistry', status:'Ending in 2028', tag:'ending', note:'Projected maximum lifetime August 2028.' },
 { name:'MethaneSAT', agency:'EDF', launched:'Mar 2024', orbit:'Low Earth', theme:'Greenhouse gases', measures:'Methane from oil and gas sites', status:'Lost', tag:'lost', note:'Contact lost 20 Jun 2025; declared likely unrecoverable on 1 Jul. About $88 million. Its collected data is still being analysed.' },
 { name:'Tanager-1', agency:'Carbon Mapper / Planet', launched:'Aug 2024', orbit:'Low Earth', theme:'Greenhouse gases', measures:'Methane and CO₂ super-emitters', status:'In orbit (mid-2025 report)', tag:'active', note:'The only Carbon Mapper satellite up as of mid-2025; a second is planned. Check Carbon Mapper for current status.' },
 { name:'TROPICS', agency:'NASA', launched:'8 May 2025', orbit:'Low Earth', theme:'Weather', measures:'Cyclone structure with microwave radiometers', status:'Ended Nov 2025', tag:'retired', note:'Passivated 12 Nov 2025.' },
 { name:'JPSS-4', agency:'NOAA / NASA', launched:'Planned 2028', orbit:'Polar', theme:'Weather', measures:'Next polar weather and climate satellite', status:'In development', tag:'planned', note:'Solar array test completed.' },
 { name:'Landsat 10', agency:'NASA / USGS', launched:'Planned ~2030', orbit:'Sun-synchronous', theme:'Land', measures:'Continues the 50+ year land record', status:'Pre-formulation', tag:'planned', note:'Approved to enter pre-formulation.' },
 {"name": "Sentinel-3A and 3B", "agency": "ESA / EU Copernicus", "launched": "2016 / 2018", "orbit": "Sun-synchronous", "theme": "Oceans", "measures": "Sea-surface temperature, ocean colour and land surface", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Pair of satellites. Check Copernicus for current status."},
 {"name": "Sentinel-5P", "agency": "ESA", "launched": "Oct 2017", "orbit": "Sun-synchronous", "theme": "Air quality", "measures": "Nitrogen dioxide, ozone, methane and other gases", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Carries the TROPOMI instrument."},
 {"name": "ICESat-2", "agency": "NASA", "launched": "Sep 2018", "orbit": "Polar", "theme": "Ice", "measures": "Ice sheet and sea-ice height with a laser", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Measures ice change very precisely."},
 {"name": "OCO-2", "agency": "NASA", "launched": "Jul 2014", "orbit": "Sun-synchronous", "theme": "Greenhouse gases", "measures": "Atmospheric carbon dioxide", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "NASA’s dedicated carbon dioxide mission. Check NASA for current status."},
 {"name": "GRACE-FO", "agency": "NASA / GFZ", "launched": "May 2018", "orbit": "Polar", "theme": "Water", "measures": "Groundwater and ice mass change from gravity", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Twin satellites that follow each other."},
 {"name": "SMAP", "agency": "NASA", "launched": "Jan 2015", "orbit": "Sun-synchronous", "theme": "Land", "measures": "Soil moisture and freeze-thaw", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Helps with drought and flood forecasts."},
 {"name": "CryoSat-2", "agency": "ESA", "launched": "Apr 2010", "orbit": "Polar", "theme": "Ice", "measures": "Ice thickness at the poles", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Long-running ice mission."},
 {"name": "Suomi NPP", "agency": "NOAA / NASA", "launched": "Oct 2011", "orbit": "Polar", "theme": "Weather", "measures": "Weather and climate imagery", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Early polar satellite of the JPSS family."},
 {"name": "NOAA-20 and NOAA-21", "agency": "NOAA / NASA", "launched": "2017 / 2022", "orbit": "Polar", "theme": "Weather", "measures": "Polar weather, fires and ocean colour", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Operational JPSS satellites."},
 {"name": "GOES-18 (GOES West)", "agency": "NOAA / NASA", "launched": "Mar 2022", "orbit": "Geostationary", "theme": "Weather", "measures": "Western Pacific and North American weather", "status": "In orbit (not re-checked Dec 2026)", "tag": "active", "note": "Pairs with GOES-19 over the east."},
 {"name": "Aeolus", "agency": "ESA", "launched": "Aug 2018", "orbit": "Sun-synchronous", "theme": "Weather", "measures": "Global wind profiles with a laser", "status": "Ended 2023", "tag": "retired", "note": "Mission ended in 2023 after re-entry. A follow-on is planned."}
],

incent: [
 {"name": "30D New clean vehicle credit", "kind": "Federal credit", "applies": "Electric cars", "value": "Up to $7,500", "status": "Ended", "tag": "retired", "ends": "Vehicles acquired after 30 Sep 2025", "note": "Ended early by the 2025 budget law (OBBBA). If you took delivery on or before 30 Sep 2025 you can still claim it on your 2025 return."},
 {"name": "25E Used clean vehicle credit", "kind": "Federal credit", "applies": "Used electric cars", "value": "Up to $4,000", "status": "Ended", "tag": "retired", "ends": "Vehicles acquired after 30 Sep 2025", "note": "Same cut-off as the new-vehicle credit."},
 {"name": "45W Commercial clean vehicle credit", "kind": "Federal credit", "applies": "Business and leased EVs", "value": "Up to $7,500 (light) / $40,000 (heavy)", "status": "Ended", "tag": "retired", "ends": "Vehicles acquired after 30 Sep 2025", "note": "Covered leasing and business purchases."},
 {"name": "30C Home EV charger credit", "kind": "Federal credit", "applies": "EV chargers", "value": "30% up to $1,000 (home)", "status": "Ended", "tag": "retired", "ends": "Property placed in service after 30 Jun 2026", "note": "Chargers placed in service by 30 Jun 2026 may still be claimed on Form 8911."},
 {"name": "25C Heat pump credit", "kind": "Federal credit", "applies": "Heat pumps, heat pump water heaters", "value": "30% up to $2,000 a year", "status": "Ended", "tag": "retired", "ends": "Installed after 31 Dec 2025", "note": "Applied to a 2025 install only. Rewiring America and the IRS both list it as expired."},
 {"name": "25C Home energy audit credit", "kind": "Federal credit", "applies": "Whole home", "value": "Up to $150", "status": "Ended", "tag": "retired", "ends": "After 31 Dec 2025", "note": "Part of the same expired 25C credit."},
 {"name": "25D Residential clean energy credit", "kind": "Federal credit", "applies": "Solar, batteries, geothermal", "value": "30% of cost", "status": "Ended", "tag": "retired", "ends": "Placed in service after 31 Dec 2025", "note": "Installs not finished and switched on by 31 Dec 2025 do not qualify, even if paid for earlier."},
 {"name": "Home energy rebates (HEAR / HEEHRA)", "kind": "Federal-funded rebate", "applies": "Heat pumps, appliances, wiring", "value": "Up to $14,000 total, income-qualified", "status": "Open in some states", "tag": "active", "ends": "State programs, funding varies", "note": "Run by state energy offices for income-qualified households. Whether it is open, and how much, depends on your state."},
 {"name": "Home efficiency rebates (HOMES)", "kind": "Federal-funded rebate", "applies": "Whole-home efficiency", "value": "Varies by state", "status": "Open in some states", "tag": "active", "ends": "State programs, funding varies", "note": "Paid for measured energy savings. Check your state energy office."},
 {"name": "Utility rebates", "kind": "State and utility", "applies": "Heat pumps, insulation, thermostats, chargers", "value": "Varies", "status": "Varies", "tag": "planned", "ends": "Set by each utility", "note": "Many utilities still pay for heat pumps, smart thermostats and EV chargers. Ask yours before you buy."},
 {"name": "State tax credits and rebates", "kind": "State and utility", "applies": "EVs, solar, heat pumps", "value": "Varies", "status": "Varies", "tag": "planned", "ends": "Set by each state", "note": "Look up your address on DSIRE or your state energy office. These change often."}
],

power: [
 {"brand": "Anker", "name": "SOLIX C1000 V2", "wh": 1056, "ac": 1800, "lb": null, "price": null, "chem": "LFP", "note": "GearJunkie’s best overall for 2026. Recharges to full in roughly 1.4 hours in one test."},
 {"brand": "Anker", "name": "SOLIX C2000 Gen 2", "wh": 2048, "ac": 2400, "lb": null, "price": null, "chem": "LFP", "note": "Charges in about 58 minutes; expandable to 4 kWh."},
 {"brand": "Anker", "name": "SOLIX C300 DC", "wh": 288, "ac": 300, "lb": null, "price": null, "chem": "LFP", "note": "Compact; GearJunkie’s best backpack pick."},
 {"brand": "Anker", "name": "SOLIX F3800", "wh": 3840, "ac": 6000, "lb": null, "price": null, "chem": "LFP", "note": "TechRadar’s camping pick. Pairs with Anker’s F800 home power system."},
 {"brand": "EcoFlow", "name": "Delta 2 Max", "wh": 2048, "ac": 2400, "lb": null, "price": null, "chem": "LFP", "note": "Expandable; several 2026 guides call it the best all-rounder."},
 {"brand": "EcoFlow", "name": "Delta 3 Plus", "wh": 1024, "ac": 1800, "lb": null, "price": null, "chem": "LFP", "note": "Recharges in about 55 minutes in one test."},
 {"brand": "Jackery", "name": "Explorer 1000 V2", "wh": 1070, "ac": 1500, "lb": null, "price": 449, "chem": "LFP", "note": "Price is a recent sale listing; list price is higher."},
 {"brand": "Jackery", "name": "Explorer 1000 Plus", "wh": 1264, "ac": 2000, "lb": null, "price": null, "chem": "LFP", "note": "Expandable; praised for battery longevity."},
 {"brand": "Jackery", "name": "Explorer 2000 Plus", "wh": 2042, "ac": 3000, "lb": null, "price": null, "chem": "LFP", "note": "Expandable with add-on batteries."},
 {"brand": "Jackery", "name": "Explorer 300", "wh": 293, "ac": 300, "lb": 7.1, "price": null, "chem": "LFP", "note": "Budget pick: 500 W surge, 6 ports."},
 {"brand": "Bluetti", "name": "Elite 30 V2", "wh": 288, "ac": 600, "lb": 9.4, "price": 239, "chem": "LFP", "note": "Small and cheap; good for routers, laptops and short outages."},
 {"brand": "Bluetti", "name": "AC70", "wh": 768, "ac": 1000, "lb": 22.5, "price": 379, "chem": "LFP", "note": "First step up to real weekend power; list price $379, often discounted."},
 {"brand": "Bluetti", "name": "Elite 200 V2", "wh": null, "ac": null, "lb": null, "price": null, "chem": "LFP", "note": "PopSci’s best overall for 2026. Check the maker’s page for current capacity and price."},
 {"brand": "Bluetti", "name": "AC200L", "wh": 2048, "ac": 2400, "lb": null, "price": null, "chem": "LFP", "note": "Large capacity with dual-charging flexibility."},
 {"brand": "DJI", "name": "Power 1000 Mini", "wh": null, "ac": null, "lb": null, "price": null, "chem": null, "note": "Work-focused pick with USB-C charging. Check the maker’s page for specs."},
 {"brand": "Westinghouse", "name": "iGen200s", "wh": null, "ac": 200, "lb": null, "price": null, "chem": null, "note": "NBC Select’s budget pick."}
],

moto: [
 {"brand": "LiveWire", "name": "S2 Del Mar", "price": 15500, "range": 110, "hp": 80, "lb": 430, "top": null, "kind": "Street", "note": "Urban sport bike. Range is city; mixed riding is lower. Prices are estimates for 2026."},
 {"brand": "LiveWire", "name": "ONE", "price": 13999, "range": null, "hp": null, "lb": null, "top": null, "kind": "Street", "note": "Price was cut to $13,999 from $29,799 at launch."},
 {"brand": "Zero", "name": "SR/F", "price": 20000, "range": 100, "hp": 110, "lb": null, "top": 124, "kind": "Street", "note": "Benchmark electric naked bike. Reviews list range from 100 to 120 miles; 5-year battery warranty."},
 {"brand": "Zero", "name": "DSR/X", "price": 22995, "range": 179, "hp": null, "lb": null, "top": null, "kind": "Adventure", "note": "Up to 179 miles in city riding."},
 {"brand": "Energica", "name": "Experia", "price": 23750, "range": 261, "hp": null, "lb": null, "top": null, "kind": "Touring", "note": "Longest range of the group, up to 261 miles in city riding."},
 {"brand": "Ryvid", "name": "Anthem", "price": 8995, "range": null, "hp": null, "lb": null, "top": null, "kind": "Commuter", "note": "Lower price, removable battery, adjustable seat."},
 {"brand": "Stark", "name": "Varg", "price": 12900, "range": null, "hp": 80, "lb": null, "top": null, "kind": "Off-road", "note": "Electric motocross bike; runs 1 to 2 hours depending on how hard you ride."},
 {"brand": "Honda", "name": "WN7", "price": null, "range": null, "hp": null, "lb": null, "top": null, "kind": "Street", "note": "Approachable power with a big dealer network. Check Honda for specs and price."},
 {"brand": "Sur-Ron", "name": "Light Bee X", "price": null, "range": null, "hp": null, "lb": null, "top": null, "kind": "Off-road", "note": "Popular lightweight trail bike with a big community. Check the maker for specs."}
],

lawn: [
 {"brand": "EGO", "name": "Power+ LM2156SP", "deck": 21, "volt": 56, "ah": 10.0, "runtime": 75, "drive": "Self-propelled", "price": 1399, "note": "Up to 75 minutes on the 10 Ah battery per the maker; held up in spring testing."},
 {"brand": "EGO", "name": "Power+ LM2135SP", "deck": 21, "volt": 56, "ah": 7.5, "runtime": 60, "drive": "Self-propelled", "price": 600, "note": "Select Cut blades. Often the best-overall pick. Price is approximate."},
 {"brand": "EGO", "name": "Power+ LM2114", "deck": 21, "volt": 56, "ah": 6.0, "runtime": 55, "drive": "Push", "price": null, "note": "Best push mower in several guides. 82 lb; not good for hills."},
 {"brand": "EGO", "name": "Power+ 1000 LM2236SP", "deck": 22, "volt": 56, "ah": null, "runtime": null, "drive": "Self-propelled", "price": 999, "note": "Top-rated mower of 2026 in one lab test (90/100)."},
 {"brand": "EGO", "name": "Power+ LM2134SP-2", "deck": 21, "volt": 56, "ah": 6.0, "runtime": 100, "drive": "Self-propelled", "price": null, "note": "Dual 6 Ah batteries; up to 100 minutes."},
 {"brand": "Ryobi", "name": "RY40HPLM07K", "deck": 20, "volt": 40, "ah": 6.0, "runtime": null, "drive": "Self-propelled", "price": 449, "note": "From $449 at Home Depot; runtime depends on load."},
 {"brand": "Greenworks", "name": "Pro 60V 21 in", "deck": 21, "volt": 60, "ah": 5.0, "runtime": 60, "drive": "Self-propelled", "price": null, "note": "Lightest of the group at 59.5 lb."},
 {"brand": "Greenworks", "name": "80V 21 in push", "deck": 21, "volt": 80, "ah": null, "runtime": 60, "drive": "Push", "price": null, "note": "Brushless; LED light."},
 {"brand": "Greenworks", "name": "MO40B411", "deck": 17, "volt": 40, "ah": null, "runtime": null, "drive": "Push", "price": 300, "note": "Best battery mower under $300 for small, flat yards under a quarter acre. Price is a ceiling."},
 {"brand": "Ryobi", "name": "RYRM8070 46 in tractor", "deck": 46, "volt": 80, "ah": null, "runtime": null, "drive": "Riding", "price": null, "note": "Best battery lawn tractor in one guide."},
 {"brand": "WORX", "name": "Nitro WG752", "deck": 20, "volt": 40, "ah": null, "runtime": 50, "drive": "Push", "price": null, "note": "Entry brushless push mower."}
]

};
