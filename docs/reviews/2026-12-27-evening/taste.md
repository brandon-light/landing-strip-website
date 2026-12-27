# Taste-skill critique and Awwwards benchmark, second run: The Landing Strip Bar & Grill

Reviewer: taste-skill v2 (`references/critique.md`, `tells.md`, `research.md`) plus `vectorlab-ux-skills:anti-slop`.
Date: 27 December 2026. Read-only review of `/Users/igx/Documents/landing-strip-1acaaa2/site` at commit `f7f0ed6` (branch `classic-content-refresh`).
Evidence: `/private/tmp/claude-501/s/174919039710/scratchpad/review2/shots/` (written `shots/` below). All 68 screenshots of the nine pages were opened. The inspector and linter were not re-run; nothing in the repository was changed.
Earlier report for comparison: `/Users/igx/Documents/landing-strip-1acaaa2/docs/reviews/2026-12-27/taste.md`, with its inspector output in `/private/tmp/claude-501/s/174919039710/scratchpad/review/shots/`.

How to read this: the skill's meter is strict and bans several devices the owner chose on purpose. Scores are given as the meter computes them (with caps) and before caps. Each finding is marked **craft fault** or **owner's choice** (recorded in the project's CLAUDE.md: stencil lead-in over every headline, four typefaces, WPT plates with rivets and a soft shadow, blueprint paper, aluminium, leather, photo prints, split-flap board, cream and tan, the typewriter face on the flight schedule, the opening sequence).

---

## 1. The critique (critique.md section 4 format)

```
ROUND 2
Seen in one second: the eagle at the bar holding a beer and "REFUELING STATION." in cream Anton at
  149.8px (10.4vw), two lines at 1440, 768 and 390. One clear answer.
Idea (one sentence): On this site, the bar's place beside Martin State Airport and the plane on its
  roof becomes a flight: a flight menu, a flight schedule on a split-flap board, waypoints between
  sections, and a history built on the real 1942 Martin plant.
Live thing: the split-flap flight schedule with today marked. Also the "Open now" line on the first
  screen (phone and tablet), the rooms switcher and the kids' tap-to-salute.
Layout words by section (home): hero=full-bleed media with type over / specials=card overlapping a
  photo / holiday drinks=dark card grid / deals=split / crab dip=full-bleed split and photo strip /
  reviews=steel card / schedule=board / rooms=split / supply=steel card grid / history=steel split /
  visit=full-bleed photo and plates.
  Six of eleven are still a boxed card on cream.
Scores: design 6.5 (7.0 before its cap) · usability 7.5 · creativity 7.5 · content 7.0 → overall 6.0
  Arithmetic before any cap: 0.4x7.0 + 0.3x7.5 + 0.2x7.5 + 0.1x7.0 = 7.25
  With the part cap on design:  0.4x6.5 + 0.3x7.5 + 0.2x7.5 + 0.1x7.0 = 7.05
  With the overall caps: 6.0
Caps applied:
  - Any inspector FAIL -> overall <= 6.0. Applied (54 FAILs across nine pages; 53 if the one
    review-copy artefact on the home page is left out).
  - Three-line headline, eyebrow, monospace labels, numbering, shadow at rest, hairline visible ->
    overall <= 6.5. Applied; the 6.0 cap is the binding one.
  - Section huddled on one side with the other half empty -> design <= 6.5. Applied: the kids hero
    at 768 still has its text and the eagle both on the left with about 45% of the width empty
    (shots/kids/tablet-fold.jpg). It now costs half a point, because design is 7.0 without it.
  - Still page -> design <= 7. Applies to six pages; no change to a 7.0.
  - Anything covering a headline -> usability <= 6. NOT applied this time. The real case in the
    first run (the menu card cutting through five category headlines) is fixed: every banner
    headline is whole at 768 and 390 (shots/menu/tablet-page-01.jpg, mobile-page-01.jpg). The
    inspector still reports covered-text on six pages, but nothing covers a headline in any of
    the 68 screenshots; the hits are headings passing under the sticky header, the sticky menu
    row and the phone bar. Read strictly from the inspector flag, usability would stay at 6.0;
    the overall is 6.0 either way.
  Not applied: competitor test (passes), no live thing, fewer than four pictures (home has 31
  images; kids, privacy and terms fail it page by page), placeholder (none seen; "Price TBD" is
  honest labelling), no primary button (home has "VIEW THE MENU"), five-second pass (passes).
Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. Six of nine pages do not move at all, and the events page does not move on a tablet or phone.
   Inspector: 0 moving elements on kids, shop, private parties, history, privacy and terms at all
   three widths; 13 on the menu; events 440 at 1440 and 0 at 768 and 390; home 475 at 1440 and
   34 at 768. Unchanged from the first run. Any desktop-page-01.jpg of those pages.
   Fix: one shared entrance (heading, text, picture, 60 to 90ms apart, once) and a slow drift on
   each hero photo, with a reduced-motion fallback.
2. Headlines still run past two lines, and on phones the stencil lead-in makes it worse.
   History: "THE BAR WITH THE AIRPLANE ON THE ROOF." is 3 lines at 96px on desktop and, with its
   lead-in, 5 lines at 390; "MIDDLE RIVER / BUILT BOMBERS" is 4 lines at 390 because the lead-in
   wraps too (shots/history/desktop-page-01.jpg, mobile-page-01.jpg). "SHRIMP & CRAB ALFREDO" is
   3 lines at 48px on desktop, home and menu. Home has 9 at 390 (was 6), events 8 schedule rows,
   shop "COMING LATER: JACKETS AND HOODIES" 3 lines at 390.
   Fix: shorten ("THE BAR WITH THE PLANE ON TOP."), drop these to the next step of the scale on
   phones, keep every lead-in on one line, and take date, time and room out of the schedule
   row's heading element.
3. Page text still crosses busy parts of photographs. Menu hero: the gold "CLEARED FOR SECONDS"
   lead-in leaves the navy panel and runs across the fries at all three widths, and two chips
   ("ENTRÉES", "HAPPY HOUR") sit on the photo at 390 (shots/menu/desktop-fold.jpg,
   tablet-fold.jpg, mobile-fold.jpg). Menu banners at 1440: the gold "STARTERS", "SOUPS & SALADS"
   and "SIDES" lead-ins sit on pale marble and nearly vanish (shots/menu/desktop-page-01.jpg,
   desktop-page-02.jpg). Shop hero: title and paragraph over printed tee slogans
   (shots/shop/desktop-fold.jpg). History hero at 390: paragraph ends on the pale wing; at 768
   the headline's last letter meets the plane's star (shots/history/mobile-fold.jpg,
   tablet-fold.jpg).
   Fix: widen the navy panel to the lead-in's width, deepen the scrim under each banner's
   lead-in, give the shop text a solid field, extend the history scrim.
```

Reading the score. 7 is good professional work; 8 is award-shortlist. By the skill's arithmetic the site is now 7.25 (shown as 7.3), up from 6.9, and the meter still holds it at 6.0. That cap cannot lift while the owner's devices remain, because the stencil lead-in, the shadows on cards and plates, the blueprint grid, the menu's row rules and four typefaces are each an inspector FAIL. The skill has a clause for this (an existing brand that requires a banned device keeps it and that rule is allowed). With that clause applied to the owner's recorded choices, the FAILs that remain are craft faults: still pages, headline line counts, the kids page's two pictures, the menu row at the phone edge, a handful of small tags.

---

## 2. Inspector totals per page, now against the first run

Counts are of rules per page, from `shots/<page>.txt`.

| Page | FAIL now | FAIL before | WARN now | WARN before | Rules that FAIL now | Key measurements now (before) |
|---|---|---|---|---|---|---|
| index | 11 (10 real) | 10 | 6 | 7 | headline-lines at 1440 (1) and 390 (9), eyebrow x4, micro-label x5, gradient x6, shadow x21, hairline x12, font-count 4, covered-text, mono at 768 and 390, broken-image (artefact, see below) | 13 sizes (41); 4 faces (5); body 20px (18); hero 149.8px, 2 lines at every width; 13 screens; 1170 words; 475 moving at 1440, 34 at 768, 33 at 390 |
| menu | 8 | 10 | 8 | 8 | headline-lines at 1440 and 390 (alfredo), gradient x13, shadow x7, hairline x92, font-count 4, covered-text, edge-text at 390 (new) | 12 sizes (25); body 16px; hero media 52% (49%); 13.3 screens; 1874 words; 13 moving |
| happenings | 9 | 9 | 4 | 5 | eyebrow x1, micro-label x4, gradient x4, shadow x6, font-count 4, covered-text, mono and hairline at 768 and 390, headline-lines x8 at 390 | 11 sizes (21); body 16px (17); 440 moving at 1440, 0 at 768 and 390 |
| kids | 5 | 7 | 3 | 5 | eyebrow x2, font-count 4, few-pictures (2), still-page (0), covered-text at 390 | 7 sizes (16); hero 150px, 2 lines at every width (3 lines at 390 before); hero media 10% |
| shop | 5 | 7 | 4 | 5 | eyebrow x1, font-count 4, still-page (0), headline-lines at 390 (1), covered-text at 390 | 7 sizes (16); body 16px (17); no headline over two lines at 1440 (2 before) |
| private-parties | 4 | 7 | 4 | 6 | eyebrow x5, gradient x2, font-count 4, still-page (0) | 6 sizes (13); h1 2 lines at 768 and 390 (3 and 4 before) |
| history | 8 | 10 | 4 | 4 | headline-lines at 1440 (1) and 390 (2), gradient x3, shadow x9, font-count 4, still-page (0), eyebrow and covered-text at 390 | 8 sizes (17); body 20px (13px); hero 150px (129.6); longest paragraph 159 characters |
| privacy | 2 | 3 | 3 | 4 | few-pictures (1), still-page (0) | 4 sizes (9); body 20px (18) |
| terms | 2 | 3 | 3 | 4 | few-pictures (1), still-page (0) | 4 sizes (9); body 20px (18) |
| **Total** | **54** | **66** | **39** | **48** | | No horizontal overflow and no console errors on any page at any width, both runs |

Linter on the source: **163 FAIL, 1 WARN** now against 78 FAIL, 6 WARN before. This is not a regression in what a visitor sees. The menu is now written into `menu.html` (81 inline 1px row rules where there were none in the source before, checked against commit `4e25ece`), so the linter now counts the rules the inspector always counted in the browser: 92 on the menu in both runs. Shadows 33 to 34, gradients 32 to 33, outlined boxes 6 to 1.

### What to discount

- **broken-image on the home page.** An artefact of the review copy. `index.html` line 181 carries `data-ph="_mock-ph/g01.webp"`, and `site.js` line 13 swaps it in only when the host is localhost or 127.0.0.1. The review copy left the `_mock-*` folders out, so the swap pointed at a missing file. On the published site the swap does not run and `img/s-regular.webp` shows. Read from the code, not run.
- **covered-text.** See the cap note above: sticky header, sticky menu row and phone bar; no headline is covered in any screenshot.
- **few-pictures and still-page on privacy and terms.** Legal pages; a plain readable column is the right answer there.
- **no-footage on the home page.** The opening sequence carries two clips; it was switched off for the screenshots.
- **off-centre on the menu (WARN).** The frame is equal; the inspector is measuring text inside the card's padding.
- **gradients.** Most are navy scrims under type on photographs, the skill's one exception. The blueprint grid is the owner's material.

---

## 3. What measurably changed since the first run

Only what the inspector output or the screenshots show.

| Change | Before | Now |
|---|---|---|
| Inspector FAILs, nine pages | 66 | 54 |
| Inspector WARNs | 48 | 39 |
| Font sizes in use: home / menu / events / history / kids / shop / parties / legal | 41 / 25 / 21 / 17 / 16 / 16 / 13 / 9 | 13 / 12 / 11 / 8 / 7 / 7 / 6 / 4 |
| Smallest text | 12px (11.5px credits) | 14px; small-text WARN gone on eight pages, one block left on the phone home page |
| Typefaces | 5 on seven pages | 4 (3 on the legal pages) |
| Monospace | FAIL on all nine pages; up to 26% of the text on the shop | No FAIL at 1440 on any page; left only on the flight schedule rows at 768 and 390 (home and events) |
| History body size | 13px (FAIL) | 20px |
| Menu category headlines on tablet and phone | cut by the menu card by a third to a half | whole, one line, at 768 and 390 |
| Menu prices on a phone | wrapped into two long red lines | two short stacked lines ("CUP $7 / BOWL $9"), none wrap |
| Menu off-centre at 390 | FAIL (24 / 43) | gone |
| Menu at 390, new | none | sticky section row; it brings an edge-text FAIL ("Starters" and "Kids" touch the screen edge) and a side-scroll WARN |
| Private parties hero at 768 and 390 | text over the lettering in the photo; h1 3 and 4 lines | photo above, text on a solid dark field; h1 2 lines |
| Shop title | 3 lines at 1440, 4 at 390 | 2 lines at 1440, 1 at 768, 2 at 390 |
| Shop eyebrows | 9 (17 at 768 and 390) | 1 |
| Kids eyebrows; corners; h1 at 390 | 6; 16px; 3 lines | 2; 4px; 2 lines |
| Home at 768 | "UPCOMING EVENTS" on the beer foam | sits beside the button on the dark field |
| Home first screen at 768 and 390 | no hours | "Open now · Kitchen until 10 PM · Bar until 2 AM" under the headline |
| Home headlines over two lines at 390 | 6 | 9 (worse) |
| History headlines over two lines at 390 | 1 (3 lines) | 2 (4 and 5 lines; worse) |
| Moving elements | 0 on six pages; menu 13; events 484 / 0 / 0; home 519 / 34 / 34 | 0 on six pages; menu 13; events 440 / 0 / 0; home 475 / 34 / 33 (no real change) |
| Longest line | home 104, menu 138 | home 104, menu 138, history 159, shop and parties 90 at 768 (no better) |

---

## 4. Findings, ranked by how much fixing each would raise the score

Severity: P0 blocks launch, P1 fix before launch, P2 can wait. There is no P0 left.

| # | Sev | Page and screenshot | What is wrong, measured | Fix | Kind |
|---|---|---|---|---|---|
| 1 | P1 | Kids, shop, parties, history, legal; events on tablet and phone. Any `desktop-page-01.jpg` of those pages | 0 moving elements on six pages, 13 on the menu, 0 on events at 768 and 390, against 475 on the home page. Six still-page FAILs and the design ceiling of 7. | One shared entrance and a slow drift on each hero photo, reduced-motion fallback. | Craft fault |
| 2 | P1 | History, home, menu, events, shop. `shots/history/desktop-page-01.jpg`, `shots/history/mobile-page-01.jpg`, `shots/index/desktop-page-01.jpg`, `shots/index/mobile-page-01.jpg`, `shots/happenings/mobile-page-01.jpg` | History 8-word headline: 3 lines at 96px, 5 with its lead-in at 390. "MIDDLE RIVER / BUILT BOMBERS" 4 lines at 390. "SHRIMP & CRAB ALFREDO" 3 lines at 48px on desktop. Home 9 at 390 ("HOLIDAYS AT / THE STRIP" 3 lines at 48px, drink names, deal rows). Events 8 rows of 3 lines. Shop "COMING LATER" 3 lines at 390. | Shorten, step down one size on phones, lead-ins on one line, schedule details out of the heading. | Craft fault (the lead-in pattern itself is the owner's choice) |
| 3 | P1 | Menu, shop, history, events. `shots/menu/desktop-fold.jpg`, `shots/menu/mobile-fold.jpg`, `shots/menu/desktop-page-01.jpg`, `shots/shop/desktop-fold.jpg`, `shots/history/mobile-fold.jpg`, `shots/history/tablet-fold.jpg` | Text on busy or pale parts of photos: menu hero lead-in across the fries at every width; chips on the photo at 390; gold banner lead-ins on pale marble at 1440; shop title and paragraph over tee slogans; history paragraph on the pale wing at 390 and headline meeting the star at 768. | Wider solid panel, deeper scrims, solid field on the shop. | Craft fault |
| 4 | P1 | Kids. `shots/kids/tablet-fold.jpg`, `shots/kids/desktop-page-01.jpg`, `shots/kids/mobile-page-01.jpg` | 2 pictures (FAIL), 0 motion, 2 rows of identical outlined boxes. The copy says "salute the three cadets below" and the cadets are three text boxes with no eaglet. Hero at 768: text and eagle both left, about 45% of the width empty; this is the half point design loses to its cap. | An eaglet picture on each cadet card, the eagle moved to the right at 768, one food picture with the four meals. | Craft fault |
| 5 | P1 | Home on a phone. `shots/index/mobile-page-01.jpg` | Deal rows are cramped at 390: "DRINKS ALL DAY" wraps to 3 lines beside the "2 FOR $1" tiles, "CRAB CAKE + 2 SIDES · all day" to 4. The "WPT 01" plate breaks into "WPT / 01" beside a two-line label. | Put the small note under the name, shrink the tiles one step at 390, keep the plate number on one line. | Craft fault |
| 6 | P2 | History, menu, home. `shots/history/desktop-page-01.jpg`, `shots/menu/desktop-page-02.jpg` | Lines too long: history photo caption 159 characters at 1440, the menu's dressings note 138, home 104; shop and parties 90 at 768. Range is 45 to 75. | `max-width: 70ch` on notes and captions. | Craft fault |
| 7 | P2 | Menu on a phone. `shots/menu/mobile-page-01.jpg`, `shots/menu/mobile-page-02.jpg` | The new sticky section row runs to both screen edges and is cut mid-word as it scrolls ("ECIALS", "ENTRÉE"). It works; it reads as clipped in a still. | 16px of inner padding and a faded right edge, or two short rows. | Craft fault |
| 8 | P2 | Events. `shots/happenings/desktop-page-01.jpg`, `shots/happenings/mobile-page-01.jpg` | Two of the four flyers are about half empty (Wing Wednesday's navy lower half, Crab Cake Friday's cream lower half). The hero headline sits across two faces at 1440. | Fill each flyer with its own picture or enlarge its type; shift the hero crop. | Craft fault |
| 9 | P2 | Home, parties, shop. `shots/index/desktop-page-01.jpg`, `shots/private-parties/desktop-fold.jpg` | Small tags that are not the stencil lead-in: "Today · Sunday 12/27", "Today · Game day", "Level 2 · Private events", "The room / The occasions / The table / The price", "Next drops", and five tiny tracked labels in the hours plate. Research ties three or more tiny tracked labels to weak sites (6% of top sites, 43% of weak). | Fold each into its heading or first sentence; sentence case in the hours plate. | Craft fault |
| 10 | P2 | Home. `shots/index/desktop-page-01.jpg` to `desktop-page-03.jpg` | Six of eleven sections are a boxed card on cream with a shadow (21 resting shadows), with nine WPT plates between them; 13 screens on desktop and about 21 on a phone. Research: five or more shadows on 10% of top sites against 30% of weak ones. | See Path to 8, part (b). | Owner's choice |
| 11 | P2 | Site-wide | Four typefaces, stencil lead-in read as an eyebrow and a mixed-font headline, blueprint grid, menu row rules, cream ground, typewriter face on the schedule. | Keep; they are the character. | Owner's choice |

Smaller items seen, not ranked: on a tablet the footer's "Explore" column sits alone with the right half empty (every `tablet-page` sheet); the third cadet card sits alone on a tablet row (`shots/kids/tablet-page-01.jpg`); the private parties hero on desktop has a cream logo card laid over the photo's lower right (`shots/private-parties/desktop-fold.jpg`).

### Anti-slop result (vectorlab)

Pass on every hard rule, as before. No `backdrop-filter`, no `conic-gradient`, no pill radius (largest radius in the source is 6px, twice, in `index.html`; the rest are 2 to 4px); no rainbow buttons; no cartoon empty states; no decorative icons in form fields. No `.ux-profile.md` in the project. The shop's mono tags above each tile, the nearest thing to "decorative chrome around metadata" last time, are now plain small text.

---

## 5. Benchmark

| Criterion | Weight | Now, capped | Now, before caps | First run, capped | First run, before caps | One sentence |
|---|---|---|---|---|---|---|
| Design | 40% | 6.5 | 7.0 | 6.5 | 6.5 | The type now has a scale and the broken heroes are fixed, but six pages are still, headlines still run long, and text still crosses busy photos. |
| Usability | 30% | 7.5 | 7.5 | 6.0 | 7.0 | The phone menu is whole and stays navigable, hours are on the first screen, nothing is under 14px; long lines and cramped deal rows remain. |
| Creativity | 20% | 7.5 | 7.5 | 7.5 | 7.5 | Unchanged: an idea only this bar can own, with a real live thing, carried partly by costume materials. |
| Content | 10% | 7.0 | 7.0 | 7.0 | 7.0 | Full menu with prices and a dated schedule; held back by a shop in preview ("Price TBD" on eight items and on the party room) and by a thin kids page. |
| **Overall** | | **6.0** | **7.3** (7.25) | **6.0** | **6.9** | Studied gallery median is 7.2; Sites of the Day sit at 7.5 to 8.0. |

As a plain jury estimate outside the skill's caps: about 7.2 to 7.3 today (6.6 to 6.9 in the first run).

Against the research, the traits that moved: type sizes 41 to 13 on the home page (median of studied sites is 8; the skill's ceiling is 5); typefaces 5 to 4 (three faces: 22% of top sites; four is still outside what the study saw as normal); smallest text 12 to 14px ("too small or faint" was the commonest fault in the study). Traits that did not move: motion on six of nine pages, 21 resting shadows on home, navigation of six links plus the phone (median 3), page length 13 screens (median 8.7), headlines over two lines.

---

## 6. Path to 8

### (a) Craft fixes that keep every owner's choice

1. Motion on every page (finding 1): shared entrance per section, slow drift on hero photos, the split-flap board moving on tablet and phone too. Lifts the design ceiling and removes six FAILs.
2. Every headline in two lines at every width, lead-ins on one line (finding 2).
3. No text on a busy or pale part of a photo (finding 3).
4. Kids page: eaglet on each cadet card, a food picture, the tablet hero filled (finding 4). This alone removes the cap that holds design at 6.5.
5. Phone deal rows and the WPT 01 plate (finding 5); line length (finding 6); the menu row's edges (finding 7); the two half-empty flyers (finding 8); the small tags (finding 9).
6. Tablet footer: three columns in one row at 768 so "Explore" does not sit alone.

Estimate after (a) alone: design 7.5, usability 8.0, creativity 7.5, content 7.0 to 7.5, overall about **7.6** before caps (range 7.5 to 7.7). The skill's meter would still read 6.0 to 6.5, because the owner's devices are inspector FAILs.

### Needs something from the bar, no design given up

- One real photograph of the plane on the roof. The site's own line is "the bar with the airplane on the roof", and no page shows it; the history page and "Look for the plane" would carry it. Worth about half a point on content and something on creativity.
- The bar's own photographs of the food and the three rooms, to replace generated pictures where they stand in. Shop prices and the party-room price when the bar sets them.

### (b) Changes that would require the owner to give something up

To pass from about 7.6 to about 8, design has to reach 8 ("confident and coherent, one or two soft spots"), and that needs fewer things, not better versions of the same things:

1. **Fewer materials.** Five are in use (blueprint paper, aluminium with rivets, leather, taped photo prints, split-flap tiles). Keep the board and one more; let photographs carry the rest.
2. **No shadows on resting cards.** 21 on the home page. Separate cards from the ground by a tone step.
3. **Fewer WPT plates.** Nine numbered plates sit between the home sections; keep three or four, or keep them only where the flight really turns.
4. **Three typefaces.** Fold Barlow Condensed into Barlow or Anton.
5. **Lead-ins on some sections, not all.** The lead-in over every headline is what turns two-line headlines into four and five lines on phones.
6. **A shorter home page.** 13 screens on desktop, about 21 on a phone, against a study median of 8.7: merge the holiday drinks into the specials and move the reviews or the supply panel to their own pages.

With (a), the bar's photographs and most of (b): about 8.0.

---

## 7. What could not be checked

- The opening sequence. It was switched off for the screenshots; its length, its Skip control and its clips were not seen in this run.
- Motion itself. The screenshots are stills; the inspector's counts of moving elements are the only evidence. Hover, press and focus states, the rooms switcher, the tap-to-salute and the party request form were not operated.
- Every screen of the long pages on tablet and phone. The sheets hold up to 12 frames per width; the home page is about 21 screens on a phone and the menu about 24, so the lower parts of both (home: rooms, history and visit on a phone; menu: sides, kids, bar and happy hour on a phone) were not pictured.
- Which photographs are the bar's own, which are generated and which are licensed. The shop says its "how it wears" pictures are mock-ups; nothing else could be verified from the screenshots.
- The published site. Only the local copy was measured; the broken-image discount rests on reading `site.js`, not on a run.
- Real devices, load speed and screen readers.

---

## 8. Three things to protect

1. **The home first screen.** Eagle, beer, "REFUELING STATION." on two lines at every width, one sentence, one button, and now the open-or-closed line on phones. `shots/index/desktop-fold.jpg`, `shots/index/mobile-fold.jpg`.
2. **The flight idea made from real local things.** The schedule board with today marked, the 1942 Library of Congress photographs with honest captions, the menu sections named Pre-flight to Co-pilots. `shots/happenings/desktop-page-01.jpg`, `shots/history/desktop-page-01.jpg`.
3. **The menu as it now is on a phone.** Every item and price, whole banner headlines, a section row that stays with the reader and the Menu / Specials / Events / Hours / Call bar. `shots/menu/mobile-page-01.jpg`.
