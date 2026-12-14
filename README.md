# GreenerPick

Every green technology, compared. Static site: HTML, CSS and vanilla JS, no build step. Open `index.html`.

- `index.html`: calm loader, scroll-controlled video story beside short chapters, numbers, category list, record cards
- `explore.html`: nine databases with search, filters, sorting, detail drawer and compare
- `quiz.html`: electric car match (7 questions) and whole-home plan (5 questions)
- `specs.html`: redirects to `explore.html#cars`
- `css/humo.css`: base styles; `css/calm.css` overrides them with the quiet modern look (forest green `#1F4D37`, paper `#F6F5F0`; Inter Tight + Inter)
- `data/cars.js`, `data/green.js`: the databases (null means not published or not verified)
- `js/cats.js`: category configuration shared by the explorer and home page

Car rows with `upd: true` were re-checked in Dec 2026; the others come from the original EcoMatch table.
Set `CONTACT_EMAIL` in `contact.html` before launch.

## Matching engine
`js/match.js` scores cars with hard gates (seats, budget, range; loosened step by step with a notice), 0-1 utilities per criterion, weights shifted by your answers (charging habits and "most important" pick), explanations from each criterion's contribution, diverse alternatives (cheaper, more range, quicker) and a budget-stretch sensitivity check. Missing data is estimated or scored neutrally and flagged. It is plain JS, so it can be run in Node for testing.

## Motion
`js/story.js` scrubs the video from scroll and sets the stage colour from the video's edge colour so the video melts into the page. `js/nav.js` adds sharp page wipes. Reduced-motion is respected.

## v3 notes
Home page adds how-it-works, a live matcher demo, marquee, satellite orbit, records, FAQ and a closing call to action. The quiz result has live tuning sliders, a shareable link and keyboard shortcuts (1-5, Enter, arrows). The explorer has CSV export, summary stats and a `/` shortcut for search.

## v4 changes
- Home: new scenes section (stills from the story video, kinetic text, parallax, full-bleed zoom band) in js/scenes.js.
- Databases expanded again (about 40 more rows across solar, batteries, heat pumps, water heaters, chargers, home appliances, e-bikes and satellites; rows with unpublished specs show blanks and a verify note).
- Hero: lighter graded video, the vehicle drives in on load, short dwell before the story starts scrolling.
- New 10th database: Incentives (federal credits that ended in 2025 and 2026, rebates that remain), checked against IRS FS-2025-05.
- Quizzes: car quiz now 12 questions (cargo, brand, price freshness added; engine updated), home plan 8 questions, new e-bike and scooter quiz (5 questions).
- New Tools page (tools.html, js/tools.js): EV vs gas, home charging cost, solar payback, heat pump vs gas.
- v5: "What are you looking for?" first question with 14 specific products, each with its own short matcher (js/quiz.js generic engine); three new databases (portable power, electric motorcycles, lawn mowers) and more e-bikes; Try it now rebuilt with sturdier sliders and priority/performance inputs; orbit no longer spins; category rows have thumbnails.

## v6 (Dec 14, 2026)
- Homepage photos (scene cards, full-width band, category thumbnails) are hotlinked from Wikimedia Commons with local fallbacks and a credits line at the bottom of the page. Only the story video is local.
- Hybrids: 17 hybrids and 7 plug-in hybrids added to the cars database (mpg, electric-only miles, notes). Hybrid total range is left blank. The car quiz asks which powertrain you want.
- Quizzes are longer: cars 13 questions, home plan 15, e-bike/scooter 9, product matchers 8 to 9, appliances 5. Importance questions now scale each criterion's weight.

## v7
- Every category on the homepage list now has a photo (Wikimedia Commons, bundled locally, credited on the page).
- Responsive pass: tested at 320, 390, 768, 1024, 1440 and 1920 px on all pages with no sideways scroll. Explore's single-column layout and toolbar were fixed for phones and tablets, and very wide screens get a wider content column.
