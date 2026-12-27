# Taste-skill critique and Awwwards benchmark: The Landing Strip Bar & Grill

Reviewer: taste-skill v2 (`references/critique.md`, `tells.md`, `research.md`) plus `vectorlab-ux-skills:anti-slop`.
Date: 27 December 2026. Read-only review of `/Users/igx/Documents/landing-strip-1acaaa2/site`.
Screenshots and inspector output: `/private/tmp/claude-501/s/174919039710/scratchpad/review/shots/` (written `shots/` below).
All 68 screenshots of the nine pages were opened. The inspector and linter were not re-run; nothing in the repository was changed.

How to read this: the skill's meter is strict and has a house style that bans several things the owner chose on purpose. Scores are reported as the skill computes them. Every finding is then marked **craft fault** (a mistake) or **owner's choice** (a decision recorded in CLAUDE.md that the meter happens to punish).

---

## 1. The critique (critique.md section 4 format)

```
ROUND 1
Seen in one second: the eagle at the bar holding a beer, and "REFUELING STATION." in cream Anton
  at 149.8px (10.4vw). One clear answer on the home page.
Idea (one sentence): On this site, the bar's place beside Martin State Airport and the plane on its
  roof becomes a flight: the menu is a flight menu, the week is a flight schedule on a split-flap
  board, the sections are waypoints, and the history is the real 1942 Martin plant.
Live thing: the split-flap flight schedule with today marked, the "OPEN NOW / Tonight" strip that
  changes with the day and hour, the three-rooms switcher, and the kids' tap-to-salute. Four, where
  the rule asks for one; the schedule board is the one a visitor will name.
Layout words by section (home): hero=full-bleed media with type over / specials=card overlapping a
  photo / holiday drinks=dark card grid / deals=split / crab dip=full-bleed split and photo strip /
  reviews=steel card / schedule=board / rooms=split / supply=steel card grid / history=steel split /
  visit=full-bleed photo and plates.
  Six of eleven are a boxed card on cream (specials, holidays, reviews, schedule, supply, history).
Scores: design 6.5 · usability 6.0 (7.0 before its cap) · creativity 7.5 · content 7.0 → overall 6.0
  Arithmetic before any cap: 0.4x6.5 + 0.3x7.0 + 0.2x7.5 + 0.1x7.0 = 6.9
  With the part cap on usability:  0.4x6.5 + 0.3x6.0 + 0.2x7.5 + 0.1x7.0 = 6.6
  With the overall caps: 6.0
Caps applied:
  - Any inspector FAIL -> overall <= 6.0. Applied (66 FAILs across nine pages).
  - Three-line headline, eyebrow, monospace labels, numbering, shadow at rest, decorative hairline
    visible -> overall <= 6.5. Applied; the 6.0 cap is the binding one.
  - Anything covering a headline -> usability <= 6. Applied: the menu card covers a third to a half
    of the five category headlines at 768 and 390.
  - Section huddled on one side with the other half empty -> design <= 6.5. Applied (kids hero at
    768, legal pages at 1440, footer at 768). Design was 6.5 before the cap, so no change.
  - Still page -> design <= 7. Applies to six sub-pages; no change to a 6.5.
  Not applied: competitor test (the idea passes it), no live thing, fewer than four pictures (home
  has 36; kids, privacy and terms fail it page by page), placeholder (there are no grey boxes or
  lorem; "Price TBD" appears 8 times in the shop preview and is honest labelling), no primary
  button (home has "VIEW THE MENU"), five-second pass (passes).
Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. On tablet and phone the menu card cuts through the big category headlines. "PRE-FLIGHT",
   "LIGHT LOAD", "THE HANGAR", "MAIN RUNWAY" and "CO-PILOTS" lose about a third of their height at
   768; at 390 each wraps to two lines and the second line ("FLIGHT", "LOAD", "HANGAR") is cut about
   in half. shots/menu/tablet-page-01.jpg, shots/menu/mobile-page-01.jpg.
   Fix: the heading is placed with bottom:-22px inside a 420px overflow-hidden banner at
   clamp(88px,13vw,190px) (menu.html lines 78, 93, 108, 123, 138). Below 900px set bottom:0, lower
   the clamp minimum to about 60px and keep the word on one line.
2. Two sub-page heroes put page text on top of lettering that is inside the photograph. Private
   parties at 768 and 390: the stencil lead-in runs across the gold "OFFICERS' CLUB" sign, the
   headline overlaps the word "OFFICERS" in the picture, and the h1 takes 3 lines at 768 and 4 at
   390 (56px). Shop at all widths: a 92.2px stencil title on 3 lines (4 at 390, 48px) over printed
   tee slogans. shots/private-parties/tablet-fold.jpg, shots/private-parties/mobile-fold.jpg,
   shots/shop/desktop-fold.jpg, shots/shop/mobile-fold.jpg.
   Fix: below 900px stack the text on a solid navy field above a cropped photo; on the shop give
   the title a solid panel and a measure wide enough for two lines.
3. The type has no scale. The home page uses 41 different font sizes (12 to 244px), the menu 25,
   events 21, history 17; the studied sites have a median of 8 and the skill's ceiling is 5. It
   shows as 13, 15, 16, 17, 18, 19, 20 and 21px all in use for supporting text, so the same kind
   of line looks slightly different from section to section. shots/index/desktop-page-01.jpg to
   desktop-page-03.jpg.
   Fix: eight steps as CSS variables (for example 14 / 16 / 18 / 24 / 36 / 60 / 100 / hero) and map
   the 25 inline font-size values in index.html onto them.
```

Reading the score. 7 is good professional work; 8 is award-shortlist. By the skill's own arithmetic the site is a 6.9 held at 6.0 by its caps. Those caps cannot lift while the owner-chosen devices remain (mono, five typefaces, stencil lead-ins, plates, shadows), because each is an inspector FAIL. The skill has a clause for exactly this ("an existing brand that requires a banned device: keep it, say so, and allow that rule only"). Applying that clause to the owner's recorded choices, the remaining FAILs are all craft faults: headline line counts, covered headlines, 13px body text on the history page, six still pages, three pages with under four pictures, tiny tracked labels, and the phone menu sitting off centre. Fixing those (findings 1 to 9 below) puts the honest number at about **7.3** (design 7.0, usability 7.5, creativity 7.5, content 7.5).

---

## 2. Inspector totals per page

Counts are of rules per page, taken from `shots/<page>/report.json`. Linter (`shots/lint.txt`) on the source: 78 FAIL, 6 WARN (shadow 33, gradient 32, hairline 12, outlined box 6, mono 1).

| Page | FAIL | WARN | Rules that FAIL | Rules that WARN | Key measurements |
|---|---|---|---|---|---|
| index | 10 | 7 | headline-lines (1 at 1440, 14 at 390), eyebrow x4, mono, micro-label x5, gradient x6, shadow x21, hairline x12 (24 at 390), font-count 5, covered-text | mixed-font-headline x4, palette-cream, size-count 41, no-footage, measure 104, small-text x2, off-centre 124/103 | hero 149.8px (10.4vw), largest 244px (16.9vw); 13 screens (21.3 at 390); 1200 words; 36 real pictures; hero media 90%; 519 moving elements at 1440, 34 at 768 and 390; body 18px |
| menu | 10 | 8 | headline-lines, eyebrow x1, mono, gradient x13, shadow x7, hairline x92, font-count 5, covered-text, off-centre at 390 (24/43) | mixed-font-headline x6, palette-cream, size-count 25, no-footage, measure 138, small-text, off-centre 124/164, still-page (13 elements) | hero 201.6px (14vw); 12.3 screens (24.1 at 390); 1900 words; 15 real pictures; hero media 49%; body 16px |
| happenings | 9 | 5 | eyebrow x1, mono, micro-label x4, gradient x4, shadow x6, font-count 5, covered-text, hairline x11 at 768/390, headline-lines x8 at 390 | palette-cream, size-count 21, no-footage, small-text, mixed-font-headline x11 at 390 | hero 201.6px (14vw); 5 screens; 597 words; 10 pictures; hero media 81%; 484 moving elements at 1440, 0 at 768 and 390 |
| kids | 7 | 5 | eyebrow x6 (8 at 768/390), mono, font-count 5, few-pictures (2), still-page (0), headline-lines at 390 (3 lines, 64px), covered-text at 390 | card-rows x2, palette-cream, size-count 16, no-footage, small-text | 2.2 screens; 240 words; hero media 10%; body 20px; 8 boxes at 16px radius |
| shop | 7 | 5 | headline-lines x2 (title 3 lines at 1440, 4 at 390), eyebrow x9 (17 at 768/390), mono, font-count 5, still-page (0), covered-text at 390 | palette-cream, size-count 16, no-footage, small-text, ragged-edges (7 left edges) | title 92.2px Stardos Stencil; mono 26% of text; 4.7 screens (12.1 at 390); 386 words; 15 pictures; hero media 61% |
| private-parties | 7 | 6 | eyebrow x6, mono, gradient x2, font-count 5, still-page (0), headline-lines at 768 (3 lines) and 390 (4 lines, 56px) | hairline x1, palette-cream, size-count 13, no-footage, small-text, mixed-font-headline | hero 100px (6.9vw); 3.2 screens; 307 words; 6 pictures; hero media 100% |
| history | 10 | 4 | headline-lines (8 words, 3 lines at 100.8px and at 56px), mono, gradient x3, shadow x9, font-count 5, body-size (13px), still-page (0), eyebrow at 390, covered-text at 390 | palette-cream, size-count 17, no-footage, small-text x2 | hero 129.6px (9vw); mono 18% of text; 4.3 screens; 362 words; 10 pictures; hero media 71% |
| privacy | 3 | 4 | few-pictures (1), still-page (0), mono at 390 | palette-cream, font-count 4, no-footage, small-text | title 80px; 9 sizes; body 18px; 2.2 screens; 369 words |
| terms | 3 | 4 | few-pictures (1), still-page (0), mono at 390 | palette-cream, font-count 4, no-footage, small-text | title 80px; 9 sizes; body 18px; 2.3 screens; 355 words |
| **Total** | **66** | **48** | | | No horizontal overflow, no console errors and no low-contrast pair measured on any page at any width |

### The rule failures that recur on most pages

| Rule | Pages | Measured | Kind |
|---|---|---|---|
| mono | 9 of 9 | B612 Mono carries 26% of the text on shop, 18% on history, 14 to 19% on home, 10 to 24% on events, 6% on menu; on the legal pages only the phone bottom bar | Owner's choice (the face); the 13px size is craft |
| font-count | 7 of 9 FAIL, 2 WARN | 5 typefaces (Anton, Barlow, Barlow Condensed, Stardos Stencil, B612 Mono); 4 on legal pages | Owner's choice |
| headline-lines | 7 of 9 | shop title 3 lines at 1440 and 4 at 390; history 8-word headline 3 lines at 100.8px; home 14 headings over two lines at 390; events 8; parties h1 4 lines at 390 | Craft fault |
| eyebrow | 7 of 9 | 27 at 1440 (shop 9, kids 6, parties 6, home 4, menu 1, events 1); shop 17 at 768 and 390 | Mostly owner's choice (stencil lead-in); the "Tee · Everyday" and "Flight 01" tags are craft |
| still-page | 7 of 9 (6 FAIL) | 0 moving elements on kids, shop, parties, history, privacy, terms; 13 on menu; events 0 at 768 and 390 | Craft fault |
| size-count (WARN) | 7 of 9 | 41 / 25 / 21 / 17 / 16 / 16 / 13 sizes | Craft fault |
| covered-text | 6 of 9 | home "THIS WEEK'S" 25% hidden; menu, shop, kids headings 100% hidden at one scroll position | Mostly the sticky header and phone bar passing over headings; the real case is the menu banners (finding 1) |

WARNs present on all nine pages: palette-cream (owner's choice), no-footage (see below), small-text under 13px (craft).

### What to discount

- **no-footage on the home page.** Checked in `site/js/site.js`, `intro()` from line 468: on the first visit of a session it plays two muted clips (`site/video/baltimore-1080.mp4`, 3.6 MB, and `landing-1080.mp4`, 2.5 MB), a drawn night approach, three food pictures and the bar, with "Skip to landing" and an optional sound button. It is off under reduced motion and drops the clips under Save-Data. So the home page does have footage, and the WARN is discounted there. It stands on the other eight pages, where nothing moves as a picture.
- **still-page.** Not discounted. The code moves things only on home and events (split-flap board, snow behind the holiday drinks, the paper plane, the fly-by plane loop via Motion, room switcher, button and nav hover transitions). There is no shared reveal or entrance system: `site/css/site.css` has four keyframes (`flyprop`, `fp`, `kidsin`, `sc-float`). On a phone the home page has 34 moving elements and the events page has 0.
- **off-centre on the menu.** Not a frame fault. The header, banners and cards run 124px to 124px at 1440; the inspector is measuring text inside the card's 40 to 44px padding. Same cause at 390 (24 / 43). The home page's 124 / 103 is one overhanging element; the frame looks equal in the screenshots.
- **gradients.** Most of the 32 are navy scrims under type on photographs, which is the skill's one stated exception. They are not decorative colour fades.

---

## 3. Findings, ranked by how much fixing each would raise the score

Severity: P0 blocks launch, P1 fix before launch, P2 can wait. Each was checked in the screenshot named.

| # | Sev | Page and screenshot | What is wrong, measured | Fix | Kind |
|---|---|---|---|---|---|
| 1 | P0 | Menu. `shots/menu/tablet-page-01.jpg`, `tablet-page-02.jpg`, `mobile-page-01.jpg`, `mobile-page-02.jpg` | The cream menu card covers the five category headlines on tablet and phone: about a third of the letter height at 768; at 390 the word wraps to two lines and the second is cut about in half. Fine at 1440. Cause: `bottom:-22px` in a 420px `overflow:hidden` banner with `clamp(88px,13vw,190px)`. This is the page a guest opens on a phone, and it looks broken. | Below 900px: `bottom:0`, clamp minimum about 60px, `white-space:nowrap`. | Craft fault |
| 2 | P1 | Private parties. `shots/private-parties/tablet-fold.jpg`, `mobile-fold.jpg` | Page text collides with lettering inside the hero photo: lead-in across the gold sign, headline over the in-photo "OFFICERS", paragraph over "PRIVATE EVENTS". h1 is 3 lines at 768 and 4 at 390 (56px). | Below 900px put the text on solid navy above a cropped photo; one-line lead-in. | Craft fault |
| 3 | P1 | Shop. `shots/shop/desktop-fold.jpg`, `tablet-fold.jpg`, `mobile-fold.jpg` | 92.2px stencil title on 3 lines at 1440 and 4 at 390 (48px), set over printed tee slogans with a weak scrim; gold mono line over shirt art. "COMING LATER: JACKETS AND HOODIES" is also 3 lines (76px / 44px). | Solid navy text panel; title on two lines at most. | Craft fault (the stencil face itself is the owner's choice) |
| 4 | P1 | History, home, events, kids. `shots/history/desktop-page-01.jpg`, `shots/index/mobile-page-01.jpg`, `shots/happenings/mobile-page-01.jpg`, `shots/kids/mobile-fold.jpg` | Headlines over two lines: "THE BAR WITH THE AIRPLANE ON THE ROOF." 8 words, 3 lines at 100.8px; home has 14 at 390 (deal tiles at 23 to 24px, "SHRIMP & CRAB ALFREDO" 3 lines at 40px and at 60px on desktop); events has 8 schedule rows of 3 lines at 24px; kids h1 3 lines at 64px. | Shorten or step the size down; in schedule rows take the date, time and room out of the heading element and set them as a line below. | Craft fault |
| 5 | P1 | History and menu. `shots/history/desktop-page-01.jpg`, `shots/menu/desktop-page-01.jpg` | Text too small or too wide: history's body size measures 13px (B612 Mono captions carry 18% of the page); `.m` is 13px site-wide (`site.css` line 10); photo credits 11.5px (`.ft-cr`); the menu's dressings line runs 138 characters and the home page's longest 104 (45 to 75 is the range). | `.m` to 15 or 16px; long captions in Barlow 16px; `max-width:70ch` on notes. | Craft fault |
| 6 | P1 | Every page. `shots/index/desktop-page-01.jpg` to `desktop-page-03.jpg` | 41 font sizes on home, 25 menu, 21 events, 13 to 17 elsewhere; 25 distinct inline `font-size` values in `index.html`. Research median is 8. | Eight named steps as CSS variables; replace inline sizes. | Craft fault |
| 7 | P1 | Menu on a phone. `shots/menu/mobile-page-02.jpg` | The price column wraps: "CUP $7 / BOWL $9", "LG $10 / SM $7" and "MARKET PRICE" break into two red 27px lines and crowd the dish names. | Under 560px set prices at 20px with `white-space:nowrap`, or drop long prices under the name. | Craft fault |
| 8 | P1 | Kids. `shots/kids/desktop-page-01.jpg`, `tablet-fold.jpg`, `mobile-page-01.jpg` | Off the site's own system: 8 boxes with 16px rounded corners (the rule is 4px or less), "Flight 01 to 04" tags, 2 pictures, 0 motion, 2.2 screens. The copy says "tap the three eaglets below" and the three cadets are text boxes with no eaglet. At 768 the hero text and eagle both sit left and about 45% of the width is empty. | 4px corners; an eaglet picture on each cadet card; fill the tablet hero's right side. | Craft fault |
| 9 | P2 | Kids, shop, parties, history, legal, and events on phones. Any `desktop-page-01.jpg` of those pages | 0 moving elements on six pages, 13 on the menu, 0 on events at 768 and 390, against 519 on the home page at 1440. The site feels alive on the home page and printed everywhere else. | One shared entrance (heading, text, picture, 60 to 90ms apart, once) and a slow drift on each hero photo, with a reduced-motion fallback. | Craft fault |
| 10 | P2 | Home on a tablet. `shots/index/tablet-fold.jpg` | The "UPCOMING EVENTS" link sits on the foam of the beer glass. | Move it under the button, onto the dark side of the photo. | Craft fault |
| 11 | P2 | History on a phone; menu hero. `shots/history/mobile-fold.jpg`, `shots/menu/desktop-fold.jpg`, `shots/menu/mobile-fold.jpg` | White paragraph ends run onto the light wing and cloud; on the menu the gold "CLEARED FOR SECONDS" lead-in leaves the scrim and crosses the fries. | Extend the scrim under the full text block. | Craft fault |
| 12 | P2 | Site-wide. `shots/index/desktop-page-01.jpg`, `shots/menu/desktop-page-01.jpg` | The devices that hold the meter at 6.5 or below: 5 typefaces, B612 Mono, 27 stencil lead-ins read as eyebrows, WPT 01 to 09 plates with a shadow, 21 resting shadows on home, 92 hairlines on the menu, cream ground. | Keep them; they are the character. Two worth trimming because the research ties them to weak sites: resting shadows on home (21; five or more appear on 10% of top sites against 30% of weak ones) and the 9 tiny tracked labels on home and events (three or more: 6% against 43%). | Owner's choice |

Smaller items seen, not ranked: tablet footer leaves "Explore" alone with the right half empty (every `tablet-page` sheet); the legal pages' text column runs from x=313 to about 985 at 1440 and leaves the right third empty (`shots/terms/desktop-fold.jpg`); the Crab Cake Friday flyer is half empty on phones (`shots/happenings/mobile-page-01.jpg`); the shop's 7 left edges (124, 144, 448, 460, 720, 752, 1056) and its 5 outlined boxes; six boxed "card on cream" sections in a row on the home page.

From the code only, not from a screenshot (the screenshots were taken with the opening switched off): the opening sequence runs about 22 seconds before the home page appears on a first visit, and its "Skip to landing" control is set in 13px mono. A hungry guest on a phone wants the menu. Worth a look at how prominent Skip is.

### Anti-slop result (vectorlab)

Pass on every hard rule. No `backdrop-filter`, no `conic-gradient`, no pill radius anywhere in the site's CSS or pages; no rainbow buttons; no cartoon empty states; no decorative icons in form fields. No `.ux-profile.md` exists in the project. The nearest thing to its "decorative chrome around metadata" rule is the mono tag above each shop tile ("Tee · Everyday"), 9 at 1440 and 17 at 768 and 390.

---

## 4. Benchmark

### Against the Awwwards criteria

| Criterion | Weight | Score | One sentence |
|---|---|---|---|
| Design | 40% | 6.5 | A strong, large first screen and real pictures, pulled down by a type system with no scale (41 sizes, 5 faces), text set over busy photos on two heroes and a row of boxed sections. |
| Usability | 30% | 6.0 (7.0 before cap) | The home page says what it is in five seconds, the phone is in the header, phones get a Menu / Specials / Events / Hours / Call bar and nothing overflows or errors, but the menu headlines are cut on tablet and phone and several texts are 13px. |
| Creativity | 20% | 7.5 | The idea comes from the place itself and reaches every page, with a real live thing; it is carried partly by costume materials (plates, blueprint paper) where the best sites would let the photographs and the board do it alone. |
| Content | 10% | 7.0 | A full menu with prices (1900 words), hours, a dated schedule and a history built on real Library of Congress photographs; held back by a shop in preview with "Price TBD" eight times and the known placeholder food pictures. |
| **Overall** | | **6.0** (6.9 before caps) | Studied gallery median is 7.2; Sites of the Day sit at 7.5 to 8.0; the study calls anything under 6.5 weak. |

As a plain jury estimate, outside the skill's caps: about 6.6 to 6.9 today, about 7.2 to 7.4 with findings 1 to 9 fixed. That is good professional work for a local bar and above most restaurant sites; it is not a Site of the Day, and the gap is in design craft, not in the idea.

### Against what the research measured

Traits of the best-scored sites that this site **has**:

| Trait | Top sites | This site |
|---|---|---|
| Very large type | hero median 6.0vw, largest 8.4vw (weak: 4.7 and 5.0) | hero 10.4 to 14vw on five pages; largest 16.9vw ("Crabdip." at 244px) |
| Hero media at least half the first screen | 68% (weak 48%) | 90% home, 100% parties, 81% events, 71% history, 61% shop; menu 49%, kids 10% |
| Many real pictures | median 37 images (weak 5) | 36 real pictures on home, 10 to 15 on menu, events, shop and history |
| Footage | about half of top sites | two clips in the opening sequence, home only |
| Square buttons and square media | 52% and 73% | 3px buttons, 4px or less on media (kids page excepted) |
| Sticky navigation | 66% | yes from 721px; bottom bar on phones |
| More than one section ground | median 2 (weak 1) | six or more |
| No icon feature cards, pill badges or glass | 1%, 14% (weak 28%, 34%) | none |
| An idea taken from the subject, plus one live thing | every winner in the blind tests | yes: the airfield, and the flight board |
| The idea lasts the whole page | the common fault of good sites is that it runs out | it does not run out; every page is named and built from it |

Traits it **lacks**, or weak-site traits it shows:

| Trait | Top sites | This site |
|---|---|---|
| Few typefaces | one 31%, two 45%, three 22% | five |
| Few type sizes | median 8 | 41 / 25 / 21 on the three main pages |
| Readable text size | "too small or faint" is the commonest fault in both groups | 13px mono captions, 11.5px credits, 13px body on history |
| Few resting shadows | five or more: 10% (weak 30%) | 21 on home, 9 on history, 7 on menu |
| No tiny tracked caps | three or more: 6% (weak 43%) | 5 on home, 4 on events |
| Short navigation | median 3 links | 6 links plus the phone number |
| Headlines of two lines | median 5 words, 32 characters | 8-word history headline; 14 headings over two lines on the phone home page |
| Motion on every page | still pages are capped | 6 of 9 pages do not move |
| Headline to body ratio | 4.7 (weak 4.0) | 8.3 on home (149.8 / 18): above the top sites, a strength; the middle sizes are the problem |
| Page length | 8.7 screens, 575 words | 13 screens and 1200 words on home (21.3 screens on a phone): long, though the content earns most of it |

Worth saying plainly about the owner's choices: the research does not support treating all of them as faults. Monospace labels appear on 45% of top sites against 26% of weak ones, and index numbering on 38% against 21%; thin rules show no difference (61% against 52%). The skill bans them as house style because generators copy them. So the WPT plates, B612 Mono and the menu's hairlines cost points on this meter without being marks of a weak site. Five typefaces, 21 shadows and tiny tracked labels are different: the research does tie those to lower scores.

---

## 5. Three things to protect

1. **The home first screen.** The eagle with a beer, "REFUELING STATION." at 10.4vw on two lines at every width, one plain sentence, one real button and the phone number in the header. It passes the one-second and five-second tests and is larger and bolder than the median top site. `shots/index/desktop-fold.jpg`, `shots/index/mobile-fold.jpg`.
2. **The flight idea made from real local things.** The split-flap schedule with today marked, the 1942 Library of Congress photographs of the Martin plant with honest captions, runway 15/33, the menu sections named Pre-flight to Refuel, the Officers' Club and the Supply Co. It passes the competitor test: no other bar can use it. `shots/index/desktop-page-02.jpg`, `shots/history/desktop-page-01.jpg`.
3. **The full menu with prices and the phone bottom bar.** 1900 words of real menu, every price, and Menu / Specials / Events / Hours / Call always under the thumb. This is what the site is for; do not thin it to make the page look calmer. `shots/menu/desktop-page-01.jpg`, `shots/menu/mobile-fold.jpg`.
