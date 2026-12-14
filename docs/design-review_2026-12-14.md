# Design review: The Landing Strip Bar & Grill site

14 December 2026. Nine separate reviews of the local site (`site/`, all six pages, at 1440px and 390px), merged into one report. No files were changed during the reviews, and nothing was spent.

## The nine reviews

| # | Review | Skills used |
|---|---|---|
| 1 | Brand and copy | brand-review, copy-diagnose |
| 2 | Design Council | design-council (Ive, Rams, Hadid, Ingels, Norman), apple-design, emil-design-eng, review-animations |
| 3 | UX critique | design-critique, ux-writing |
| 4 | Web review | website-design:web-review |
| 5 | Impeccable assessment A | impeccable critique (Nielsen heuristics, personas) |
| 6 | Impeccable assessment B | impeccable detector, browser overlay, impeccable audit |
| 7 | Taste and anti-slop | taste-skill (lint and inspector), ui-ux-pro-max, vectorlab ux-audit |
| 8 | Accessibility | accessibility-audit, a11y-check (WCAG 2.2 AA) |
| 9 | Benchmark | Awwwards scoring against reference sites, plus a claude-site-audit check |

## Score

Awwwards weights the four scores as follows: Design 40%, Usability 30%, Creativity 20%, Content 10%.

| Review | Design | Usability | Creativity | Content |
|---|---|---|---|---|
| Brand and copy | 7 | – | – | 6 |
| Design Council | 6 | 6 | 7.5 | 6 |
| UX critique | 7.5 | 4.5 | 8.5 | 6 |
| Web review | 7 | 4 | 8 | 6 |
| Impeccable A | 7 | 5.5 | 7.5 | 6 |
| Impeccable B | – | 7 | – | – |
| Taste and anti-slop | 6 | 6.5 | 7.5 | 5 |
| Accessibility | – | 7 | – | – |
| Benchmark | 6.5 | 7 | 6.5 | 6.5 |
| **Combined average** | **6.7** | **5.9** | **7.6** | **5.9** |

**Weighted total: 6.6 out of 10.**

Other numbers from the reviews:
- Accessibility: 6/10.
- Technical audit: 12/20 (Acceptable).
- Nielsen heuristics: 20/32 (63%).
- The taste inspector caps the site at 6.0 while its checks still fail.

### Against the reference sites

| Site | Weighted score |
|---|---|
| Dialed Coffee (Honorable Mention, Nov 2026) | about 9.1 |
| The Rechabite (Honorable Mention, Nov 2026) | about 7.6 |
| Delta Cafés (Site of the Day, 13 Nov 2026, official jury) | 7.33 |
| **The Landing Strip today** | **6.6** |
| Bandit | 6.4 |
| The Brakeman (BentoBox template) | 5.2 |

**Verdict.** The idea is award-level and the finish isn't yet:
- **The idea is the strength.** Every reviewer said no other bar could reuse this site. The flight schedule board, the fuel-price deals, the eagle as host and the flyer wall all belong to this bar, and Creativity (7.6) is our highest score.
- **Usability and Content pull it down.** The causes are fixable faults, not the concept: booking buttons that go nowhere, placeholder text on the page, and a repeated layout formula that reads as machine-made.
- **We already beat both local references.** We are about 0.7 short of a Site of the Day.

## Where the reviewers agree

These came up in five or more of the nine reviews:
1. **Booking, directions and texting don't work.** Every "Book a Table" button, and the Directions and Text buttons, link back to `#visit`.
2. **Placeholders are visible on the page:**
   - "Styled live map goes here"
   - `[PRICE]` 9 times (shop and happenings)
   - `[CAPACITY]`, `[ROOM FEE]` and `[MINIMUM]` on private parties
3. **Mono labels sit over every heading.** These are the "WPT 01–07" plates, the 01–07 side rail and the card eyebrows. CLAUDE.md already bans this.
4. **Every section repeats one formula:** a script line, a giant Anton headline and a plaque. By the fourth section it reads as a template.
5. **Too many surfaces and too much dark navy.** Graph paper, brushed aluminium, leather, tape, grain and rivets compete with each other. About half the home page is dark navy, which goes against the owner's request for more white.
6. **The page is heavy.** The home page is 5.3 MB. No image is lazy-loaded, none has a size set, and there is no WebP.
7. **"Bar & Grill" disappears on phones.** That breaks the brand rule.

## Fix list, ranked

The "flagged by" column gives the review numbers from the table above.

### P0: broken, or breaks a brand rule (do first)

| # | Fix | Where | Flagged by |
|---|---|---|---|
| 1 | Book: phone, or a booking tool (see question 1). Directions: a Google Maps route. Text: an `sms:` link. Add a Call button to the desktop header. | index.html:58, 196, every "Book a Table" | 2, 3, 4, 5, 9 |
| 2 | Replace the map placeholder with a static styled map that links to Maps. Every `[PRICE]` becomes "Price TBD". Drop capacity, room fee and minimum until the owner gives them. | index.html:212, shop.html:62–126, happenings.html:122, private-parties.html:41, 44 | 3, 4, 5, 6, 7, 9 |
| 3 | Remove the shop's "Preview / Live" switch and "Cargo hold". The shop stays in preview only. | shop.html:29–32 | 5, 7, 8 |
| 4 | Keep "Bar & Grill" next to the name on phones. | site.css:52 (`.bg`) | 1, 5, 6, 9 |
| 5 | Remove staff notes that guests can see: "The crew adds them from a phone…" and "roll forward… on their own". | menu.html:50, happenings.html:59, 78 | 1, 6 |
| 6 | Remove the shop caption "Concept images from the brand guide…". Remove generated guests presented as real ("In the wild"). | shop.html:141 | 1, 7 |
| 7 | Phones: let screen readers read the flight schedule. It is hidden from them today. | site.js:52 | 8 |
| 8 | Wire the party form to Netlify Forms, with a success message. Until then it says honestly that nothing is sent. | private-parties.html | 4, 9 |
| 9 | Footer: Terms, Privacy and "Join the crew" point nowhere. Give them real pages or remove them. | every footer | 5, 6, 9 |

### P1: the AI look and the overall design

| # | Fix | Flagged by |
|---|---|---|
| 10 | Remove the WPT plates, the 01–07 rail and the card eyebrows. Mono type stays only where it is data: the board and prices. | 2, 3, 5, 7 |
| 11 | Give each section its own layout. Two or three sections become full-colour fields (tan, red, cream) with no panel border. Use fewer navy blocks. | 2, 5, 7, 9 |
| 12 | One surface: warm white and cream paper, with the board as the one special material. Drop the text shadows, resting shadows, graph paper and stacked textures. | 2, 6, 7 |
| 13 | Cut from six typefaces to four, and use about six type sizes (see question 2). Body text at least 16px on kids and shop. | 7 |
| 14 | Sharp corners everywhere. Kids uses 12 to 40px rounding and pill-shaped clouds; the shop uses 6px. | 5, 7 |
| 15 | Opening sequence: remove the "LOW FUEL" glow. Hold keyboard focus inside it, and keep the page behind it out of reach. Remember a skip across visits. Skip it on deep links. Shorten the black wait. | 2, 5, 6, 8, 9 |
| 16 | Rewrite all copy with copy-edit, landing-page-copy and humanizer. Write "241" as "2 for 1". The Tonight panel drops events that are already over, so it no longer shows brunch at 9 PM. | 1, 3, 5 |
| 17 | Phone hero: "favorite" runs into the beer glass, and there are five buttons. Keep one main action (Call or Book) and the menu. Move "Replay the flight in" to the footer. | 5, 6, 7, 9 |

### P2: usability, speed, accessibility

| # | Fix | Flagged by |
|---|---|---|
| 18 | **Speed.** Use WebP with `srcset`, lazy-load below the fold, set image sizes, and add `fetchpriority` on the hero. The worst files: `plane.png` is 302 KB shown at 60px, `logo-patch.png` is 632 KB, and `k-crabdip.png` is 581 KB. Target: home page under 1.5 MB. | 6, 7, 9 |
| 19 | **Menu.** Sticky category chips, a Bar chip, and plain words leading each section heading. Lines no wider than 65 characters, with no single word left alone on the last line. The phone page is 19,000px long today. | 3, 5, 6 |
| 20 | **Accessibility batch:** | 6, 8 |
| | – The skip link and landmarks: `main` should not wrap the header and footer. | |
| | – A navy focus ring on light backgrounds. | |
| | – Gold labels over menu photos (contrast 2.0 to 2.8:1, needs 3:1). | |
| | – Sideways scrolling at 400% zoom. | |
| | – The "Crab Dip" label clipped at 390px. | |
| | – The 1px sideways scroll caused by `.wp`. | |
| | – Tap targets of 44px. | |
| | – h4 to h3 in the holiday section. | |
| | – `role="status"` on counters. | |
| | – Escape closes the phone menu. | |
| 21 | **Form.** Check fields when you leave them, and clear errors as the guest types. Add `autocomplete`, link errors to their fields, add visible "(required)" markers, and make a real submit button. | 7, 8 |
| 22 | **Small fixes:** | 1, 3 |
| | – Kids in the main nav. | |
| | – The Cheese Pizza wording: "Every Junior Pilot meal comes with a drink" isn't confirmed. | |
| | – The orphan Clipper note. | |
| | – The wrong "kettle chips" fallback text. | |
| 23 | **Search and local.** Full Restaurant schema with opening hours, geo and a menu URL. Event schema from the board data, an Open Graph image, a favicon, a canonical tag, a sitemap and a robots file. | 6, 9 |
| 24 | **Layout gaps:** | 5, 9 |
| | – The empty area in the chef specials panel at 1440px. | |
| | – Cramped deals rows on phones. | |
| | – The holiday photo stops 40px short of the card edge. | |
| | – The side rail sits over the food tiles between 1340 and 1440px. | |

### P3: the extra polish that wins awards

| # | Fix | Flagged by |
|---|---|---|
| 25 | One quiet entrance animation for every page; kids, parties and shop have none today. The board flips its letters when it loads. Patches tilt slightly on hover. | 2, 9 |
| 26 | One art-directed hero per page. For example, the menu as a big cream menu card, and Happenings led by the board. | 5, 9 |
| 27 | The Visit section as the finale: a real map, parking notes and the eagle waving goodbye. | 5, 9 |
| 28 | Replace the soft holiday cocktail photo. | 5 |

## Expected score after each round (estimates)

| After | Design | Usability | Creativity | Content | Weighted | Level |
|---|---|---|---|---|---|---|
| Today | 6.7 | 5.9 | 7.6 | 5.9 | **6.6** | Above Bandit |
| P0 | 6.7 | 7.0 | 7.6 | 7.0 | **7.0** | Honorable Mention range |
| P0 + P1 | 7.5 | 7.3 | 7.8 | 7.8 | **7.5** | Site of the Day range |
| + P2 | 7.7 | 8.2 | 7.8 | 8.0 | **7.9** | |
| + P3 | 8.3 | 8.3 | 8.6 | 8.2 | **8.4** | Strong Site of the Day |

## Not changing (false alarms, or already decided)

- **The detector's flags on the other pages.** The "dark glow" and "halo" flags on five pages are false: they come from intro CSS that the pages share. On the home page they are real, and they are removed in fix 15.
- **The detector's style flags.** Low contrast (the text sits over flyer photos), cramped padding, tight leading on display type and flat hierarchy are all false alarms.
- **The runway centre stripes.** They are on purpose.
- **"Brunch every Sunday".** One review flagged it against an older rule, but Brandon confirmed it on 13 December 2026.

## Decisions for Brandon

1. **Booking.** Does the bar take table bookings, and how: by phone, or through a tool such as OpenTable, Resy or Toast? Until we know, "Book a table" calls the bar.
2. **Type.** CLAUDE.md lists six typefaces, so cutting them is your call. The proposal:
   - B612 Mono only on the board and prices.
   - Drop Stardos Stencil.
   - Keep Anton, Barlow / Barlow Condensed and a little Yellowtail.
3. **Opening sequence.** Either fix the current timed sequence (fix 15, quick), or rebuild it so it plays as you scroll. The rebuild is bigger, and it could share frames with the new video.
4. **Owner facts.** These are still to confirm with the owner:
   - happy hour Mon–Fri 11–6
   - $3 seltzers and teas
   - $12 buckets on Sundays
   - "New every Thursday"
   - New Year's Eve start time
   - where Paint Night is held
   - the Hanger/Hangar spelling
   - the 1981 and ~2002 dates in the story
   - whether "The Kick Ass Quesadilla" is listed under that name, given the family-friendly rule


## Status after the restyle (14 December 2026, later the same day)

Done from the fix list: every P0 item, the P1 design items (plates, labels, cursive lead-ins, textures, shadows, heading sizes, reviews, working map), and from P2 the image weight, lazy loading, image dimensions, landmarks, focus ring, favicon, social tags, opening hours in the schema, the "2 for 1" price flaps and the phone layout of the deals.

Not done: the party form (needs the bar's email address), `srcset`, sticky menu chips, Kids in the navigation, sitemap and robots, and all of P3 (motion layer, a different hero composition per page, a stronger close on the Visit section).

Checks run: all six pages at 1440 and 390 wide with no sideways scroll and no console errors. The taste-skill inspector on the home page went from the items above to these remaining flags, each kept on purpose: scrims over photographs, thin rules inside the price lists, the fixed phone bar passing over headings, and the split-flap tiles.

Score: not re-reviewed by the nine reviewers. My own estimate is about 7.6 weighted, up from 6.6. The best reference site in this review scored about 9.1, so 9.5 is above anything measured here; the remaining distance is mostly P3 and real photography of the bar.

One more fact for the owner: a Google review says the bar had closed by 9:40 PM on a Monday. The site says the bar is open until 2 AM every day.
