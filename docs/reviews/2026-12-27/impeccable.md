DEGRADED: single-context (this reviewer is itself a sub-agent briefed to do the work directly; Assessment A was completed and scored from screenshots and source before the detector output was opened; Assessment B is the detector run supplied by the coordinator, plus one read-only `--json` re-run on index.html; no browser overlay, because the brief forbids opening a browser)

# Impeccable critique and audit: The Landing Strip Bar & Grill

Reviewed 27 December 2026. Commit copy `landing-strip-1acaaa2`, nine pages, mode Persuade.
Evaluation only. No file in the repository was changed, no PRODUCT.md / DESIGN.md / `.impeccable/critique/` snapshot was written (read-only brief), polish was not run.
`impeccable context` ran: no PRODUCT.md, no DESIGN.md, existing visual system treated as the authority, with the owner's decisions in CLAUDE.md.

Evidence paths: source lines are in `/Users/igx/Documents/landing-strip-1acaaa2/site/`; screenshots are in `/private/tmp/claude-501/s/174919039710/scratchpad/review/shots/`.

---

## 1. Scores

### Critique: Nielsen heuristics (0 to 4 each)

| # | Heuristic | Score | Key issue |
|---|-----------|-------|-----------|
| 1 | Visibility of system status | 3 | Open-now flaps, today's row in red, active nav, "0 of 3 saluted", honest "Not sent yet". Gap: nothing tells you where you are inside a 24-screen menu. |
| 2 | Match with the real world | 3 | Aviation names are nearly always paired with a plain label ("Starters / Pre-flight"). Leaks: "WPT 03", "Gate" for room, and "The Hangar" meaning both the dining room and the burger section. |
| 3 | User control and freedom | 3 | Intro has Skip, Esc and Replay. Gaps: it replays every new tab; rooms rotate with no pause; no way back up the long menu. |
| 4 | Consistency and standards | 2 | Button system is consistent. Kids page uses 16px corners and its own cards; two board themes; the mascot is drawn in four styles; 41 type sizes on the home page. |
| 5 | Error prevention | 2 | The party form lets you fill everything in before saying it cannot send (known item); date accepts the past; shop size chips look selectable and do nothing. |
| 6 | Recognition rather than recall | 3 | Text labels everywhere, phone bar labelled. Menu categories exist only at the top of the page. |
| 7 | Flexibility and efficiency | n/a | Persuade surface. (The phone bar with a red Call is a good accelerator.) |
| 8 | Aesthetic and minimalist design | 2 | Main content is clear, periphery is busy: nine WPT tags, five typefaces, mono for a fifth of the text, six materials, snow. Largely the owner's chosen look; see findings. |
| 9 | Error recovery | 3 | Form errors are plain, specific, next to the field, and focus moves to the first one. Not linked to the field for screen readers. |
| 10 | Help and documentation | n/a | Persuade surface. |
| **Total** | | **21/32 (66%)** | **Acceptable, one point under Good** |

Cognitive load checklist: 3 of 8 fail (chunking: 8 menu chips, 7 header items; minimal choices; progressive disclosure: every section of a 21-screen home page is open). Moderate.

### Audit health (0 to 4 each)

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Strong base (skip link, landmarks, focus ring, alts, labelled form, reduced motion honoured in JS and CSS, board has a spoken label). Gaps: intro dialog takes no focus, hero text over busy photos on phones, rooms auto-rotate with no pause. |
| 2 | Performance | 2 | 6.1 MB of intro video preloaded on a first home visit; most images eager (menu 12 of 13, shop 2.6 MB); no srcset; 7 no-cache JSON fetches and a second full render on every page. |
| 3 | Theming | 1 | One CSS custom property in the whole stylesheet; 682 inline style attributes; 41 font sizes on the home page; colours typed by hand (values are disciplined, the system is not). |
| 4 | Responsive design | 3 | No sideways scroll at 390 on any page, no console errors, 48px buttons, board becomes a list on phones. Gaps: private-parties phone hero, home hero at 768, deal rows and menu section titles at 390. |
| 5 | Implementation integrity | 3 | Coherent, product-specific system; detector hits are almost all false positives. Real drift: kids page, type scale, menu content that exists only after JavaScript runs. |
| **Total** | | **12/20** | **Acceptable** |

### Ten-point scale (scored against top agency work; 7 is good professional work, 8 is award shortlist)

- **Design 6.5.** The art direction is specific and confident, but it is assembled by hand rather than systemised: four mascot styles, 41 type sizes, a kids page from a different kit, and several generated pictures with a visible machine sheen keep it below agency finish.
- **Usability 6.5.** The phone essentials are right (Call, open now, hours, a real text menu with prices), then a 22-second film on every new tab, a 24-screen menu with no jump row and two broken hero layouts take points back.
- **Creativity 8.** The flight idea is carried through real local facts (runway 15/33, the Martin plant, the A-10s) and working devices (a split-flap board fed by live data, deals as a fuel-price sign) rather than decoration.
- **Content 6.5.** Real prices, real hours logic and honest notes are well above the category norm; eight "Price TBD" cards, a "Price TBD" headline, rendered rooms and crowds shown as the real place, and a few naming clashes hold it back.

---

## 2. Design specificity verdict

**Authored, not interchangeable.** No other bar could take this site and change the logo. The eagle host, the flight board, the fuel sign, runway 15/33, the Library of Congress plant photographs and the "airplane on the roof" line all come from this place. That judgement was made before the detector output was read, and the detector agrees: its two "slop" families that fired (radial halo, glow) are both the sun and warning lamp inside the opening sequence, not page decoration.

What stops it reading as a $70-100K build is finish, not idea:

1. **The system lives in people's heads, not in the code.** One CSS variable, 682 inline styles, 41 sizes. Each section was tuned on its own, and it shows in small disagreements between pages.
2. **The host changes face.** Cel-shaded cartoon in the hero, plush 3D with fur in the crab dip section, painterly in the history page, flat sticker on the kids page, a fifth look in the shop. A top studio would lock one rendering.
3. **Phone layouts were checked at the home page level and missed elsewhere.** Private parties and the 768 home hero put live text on top of picture content.
4. **The opening sequence is treated as a one-time treat but fires every session.**

---

## 3. Detector results (Assessment B)

Run: `impeccable detect` over the review copy, 9 HTML pages plus CSS/JS by regex. 62 hits. No browser overlay was attempted (brief).

| Rule | Hits | Verdict |
|------|------|---------|
| cramped-padding | 14 | False positive. 10 are the header wrapper `.hd` (86px row, content centred, rule under it); 4 are full-bleed photo holders (`.fu-ph`, `.hgr`, `.doors`, a section). |
| gray-on-color (#d6d5d0 on #13294b) | 11 | False positive for accessibility (about 9:1). It is the legal and credits text in the navy footer band. |
| tight-leading (1.21x, 1.27x) | 10 | Partly real. No selector is reported; the matching things on screen are small mono and stencil lines that wrap to two lines on phones (hero eyebrow lines, WPT tag text). Cosmetic. |
| radial-halo | 9 | False positive in context. `.intro .sun` (css/site.css:68): the sun in the opening film, flagged on all 9 pages because the stylesheet is shared. |
| dark-glow | 9 | False positive. Navy drop shadows on cream sections; the detector reads `body{background:#0B1728}` as a dark page. (The warning lamp in the intro, css/site.css:77, is a real glow, inside the film only.) |
| low-contrast | 4 | False positive. Index: `.hgr-mk` / `.hgr-door` (css/site.css:279, 283), the sign lettering multiplied onto the hangar picture, measured against the wrong background. Menu and happenings: cream headings on photo banners with a scrim, measured against the page colour. All legible in the screenshots. |
| flat-type-hierarchy | 2 | False positive visually, real as a markup smell: `h1`/`h2` carry no size, the spans inside them do. |
| buried-raster | 2 | False positive. Room pictures stacked at opacity 0 for the crossfade (index.html:175-176). They do load eagerly. |
| repeating-stripes-gradient | 1 | Owner's choice. The dashed runway centre line. |

**Count of hits that are real defects: 0 hard, 1 soft family (tight leading).** The detector could not see the things that matter here: collisions between live text and picture content, the intro, and content that only exists after JavaScript.

(`shots/lint.txt` and the per-page `.txt` files are from a different tool with a different rule book: no mono, no shadows, no gradients, no hairlines, two fonts. Most of those argue against recorded decisions and are not counted here.)

---

## 4. Findings, ranked by how much each fix raises the score

### 1. [P1] Home: the opening sequence costs every new visit 22 seconds
- **Evidence:** `js/site.js:15` stores the "seen" flag in `sessionStorage`, so it is forgotten when the tab closes; `js/site.js:638` plays it whenever the flag is missing. Length is 18.65 s plus a 3.6 s fly-over when the clip is ready (`js/site.js:557`), after a hold on black of up to 5 s (`js/site.js:621`). Two videos are requested with `preload="auto"` (`js/site.js:476, 480`): `video/baltimore-1080.mp4` 3.6 MB and `video/landing-1080.mp4` 2.5 MB. The overlay is `role="dialog"` (`js/site.js:470`) but nothing moves focus into it and the page behind is not inert, so a keyboard or screen-reader user is tabbing through a page they cannot see.
- **Why it matters:** the audience is locals on phones who come back for specials and hours. They see the film again each time and pay 6 MB for it.
- **Fix:** keep the film (owner's choice), remember it in `localStorage` for about 30 days, play a short cut (landing clip and title, about 8 s) on phones, focus "Skip to landing" on open and set the page `inert`; update the "erased when you close the tab" sentence in `privacy.html`.
- Owner's choice: the sequence itself. Its behaviour is in scope.

### 2. [P1] Private parties, phone: the headline sits on top of the sign painted into the photo
- **Evidence:** `shots/private-parties/mobile-fold.jpg` ("THE OFFICERS'" runs into "…CER", "PRIVATE" shows through the paragraph). `private-parties.html:40-48`: the hero is inline-styled (picture 64% wide from the right, horizontal scrim) and has no phone rule; the home hero has one (`css/site.css:54-56, 324`).
- **Fix:** under 720px stack the picture above the text with the vertical scrim the home hero uses, or crop to a part of the room without lettering.

### 3. [P1] Menu, phone: 24 screens with the only category links at the very top
- **Evidence:** `shots/menu/report.json` (390px: page height 20,329px, 24.1 screens). The eight chips are in the hero only (`menu.html:46-55`); nothing is sticky on phones (`css/site.css:39` makes the header sticky from 721px up only).
- **Fix:** on phones pin the chip row under the header as one line that scrolls sideways, with the current section marked.

### 4. [P1] The menu, specials, deals, board, reviews and hours exist only after JavaScript runs
- **Evidence:** `menu.html:86, 101, 116, 131, 146, 165` are empty `data-menu` containers; "Rockfish Bites" appears once in the file, inside the embedded JSON (`menu.html:238`); `js/site.js:124-134` builds the items. No `<noscript>` on any page.
- **Why it matters:** one script error, a blocked file or a non-rendering reader (link previews, some crawlers, AI assistants) leaves the menu page with headings and no food.
- **Fix:** have `tools/sync-site-data.py`, which already embeds the data, also write the menu and specials HTML into the page; JavaScript then only refreshes it.

### 5. [P1] Rendered rooms and crowds are presented as the real place
- **Evidence:** `private-parties.html:41` (`img/z-club.jpg`, alt "The Officers' Club: leather chairs, low light and a private bar", with a framed cartoon eagle on the wall); `index.html:175-176` ("The game-day crowd on its feet in The Hangar"); `happenings.html:41, 95, 120, 132` (`p-dance`, `p-band`, `p-gameday`, `p-family`). Only the shop says so: `shop.html:150` "These are design mock-ups, not photos of real guests." These look generated; I could not confirm their origin from the repository, so treat this as "confirm, then fix".
- **Why it matters:** someone books a private room from that picture. CLAUDE.md already says a picture is never presented as the bar's own room or people when it is not.
- **Fix:** replace with the bar's own photographs, or caption each as an illustration the way the shop does and change the alts to match.

### 6. [P2] No type scale or tokens: 41 font sizes, one CSS variable, 682 inline styles
- **Evidence:** `shots/index/report.json` (1440px: 41 sizes from 12 to 244px; 390px: 35 sizes from 9px); `css/site.css` has one custom property (`--bh`, line 61); inline `style=` counts: index 132, menu 106, happenings 95, kids 58, shop 151, private-parties 67, history 51.
- **Fix:** add colour, space and a seven-step type scale as custom properties at the top of `site.css`, then map the inline sizes onto them page by page. Lifts Theming from 1 to 3 and makes every later change cheaper.

### 7. [P2] The eagle is drawn in four or five styles
- **Evidence:** `shots/index/desktop-fold.jpg` (cel-shaded), `shots/index/desktop-page-02.jpg` top right (plush 3D with fur), `shots/history/desktop-page-01.jpg` bottom left (painterly), `shots/kids/desktop-page-01.jpg` (flat sticker), `shots/shop/desktop-page-01.jpg` bottom left.
- **Fix:** choose the hero rendering as canon and redo the others to match. This means paid generation, so it needs a quoted cost and a yes first.

### 8. [P2] Kids page comes from a different kit
- **Evidence:** `kids.html:57-60, 72, 78, 84, 91` use `border-radius: 16px` (rule: 4px or less); `kids.html:47-48` puts the Anton line first and the stencil line under it, the reverse of every other page; `kids.html:49` says "tap the three eaglets below" but the targets (`kids.html:72-88`) are three text boxes with no eaglet in them; `kids.html:60` gives Cheese Pizza the description "Every kids' meal comes with a drink."
- **Fix:** 4px corners, the standard lead-in order, a small eaglet picture in each tap card (or say "cards"), and move the drink line out of the pizza card to a note above the four meals.

### 9. [P2] Shop reads as unfinished: eight "Price TBD" and controls that do nothing
- **Evidence:** `shop.html:71, 80, 89, 98, 107` and the three one-size cards: "Price TBD" in 26px red on every card, S to 2XL chips that are plain `<span>`s styled like selectors, and a "Coming soon" bar styled like a disabled button (`shots/shop/mobile-page-01.jpg`). `private-parties.html:59` sets "Price TBD" as a 34px headline.
- **Fix:** keep preview mode; remove the size chips and per-card price line, put one line near the top ("Prices are on the merch wall at the bar"), and let the cards be a lookbook. On private parties change the block to what happens next ("We'll quote it when you call").
- Owner's choice: preview mode and the "Price TBD" wording. How loudly it is said is in scope.

### 10. [P2] Image loading
- **Evidence:** not lazy: menu 12 of 13 images, shop 16 of 17 (2.6 MB, including `img/logo-patch.png` at 617 KB for a badge about 150px wide), private parties loads `img/badge-ace.png` (300 KB) for a message that is hidden until the form is sent (`private-parties.html:80`); no `srcset` on any page; `width`/`height` on 14 of 24 home images; `js/site.js:364-366` fetches seven JSON files with `cache: 'no-cache'` on every page and then renders everything a second time (the board flaps twice).
- **Fix:** `loading="lazy"` and dimensions on everything below the first screen, convert the PNG and JPG leftovers to WebP at display size (CLAUDE.md already says WebP only), fetch only the files a page uses and re-render only when the data differs.

### 11. [P2] Phone and tablet polish
- **Evidence and fix, one line each:**
  - Home at 768 to 1020px: hero copy and "Upcoming events" run over the eagle and the beer (`shots/index/tablet-fold.jpg`); the stacked hero starts at 720px (`css/site.css:324`). Raise that breakpoint to 1020px.
  - Home at 390: deal rows wrap to three lines with stray "·" ("DRINKS, / ALL / DAY", "WINGS, ALL DAY · $3 / seltzers & teas") (`shots/index/mobile-page-01.jpg`, fourth panel; built at `js/site.js:189`). Put the note on its own line under the item.
  - Menu at 390: section titles wrap and the second line is half hidden under the card ("PRE- / FLIGHT", `shots/menu/mobile-page-01.jpg`, bottom left; `bottom: -22px` at `menu.html:111` and its siblings). Drop the size so each title holds one line, or remove the tuck on phones.
  - History at 390: the intro paragraph crosses the bright wing and cloud (`shots/history/mobile-fold.jpg`). Deepen the scrim behind the text block.

### 12. [P2] Accessibility gaps left after a good base
- **Evidence and fix:**
  - Rooms rotate every 4.5 s with no pause; only a click stops them (`js/site.js:230`). Pause on hover and focus, and stop for good after the first interaction (WCAG 2.2.2).
  - Form errors are inserted as plain spans (`js/site.js:457`) with no `aria-describedby` or `aria-invalid`; inputs have no `name` or `autocomplete`. Add them when the form is connected.
  - The phone menu does not close on Esc (`js/site.js:19`).

Severity count: P0 0, P1 5, P2 7. Nothing found blocks launch beyond what the punch list already holds (the party form, holiday content, placeholders, noindex).

---

## 5. Persona red flags

**Casey, distracted phone user.** Opens the home page from a text: black for up to 5 s, then a 22 s film, again tomorrow. On the menu, wants the kids' section: 20 screens of scrolling, no jump row. On the home hero the "View the menu" button sits under the bottom bar at 390 (`shots/index/mobile-fold.jpg`); the bar's own Menu link saves it.

**Jordan, first-timer.** "WPT 03 The dining hall" and "Gate" need translating. "The Hangar" is the dining room on the home page and the events board, and the burger section on the menu. "Look for the plane" shows a painted hangar, not the building he is meant to spot from Eastern Boulevard (owner's choice: no exterior on the home page).

**Riley, stress tester.** Fills in name, phone, date, guests, then learns "This form isn't switched on yet" (known item, and the message is honest). Picks a date in the past: accepted. Taps a size on a tee: nothing. Turns JavaScript off: the menu page has titles and no dishes.

**Sam, keyboard and screen reader.** First home visit: focus stays on the page under the film; Esc does work. Rooms keep changing under the cursor. Everything else (skip link, focus ring, labels, board read as one sentence) is better than most sites in this category.

---

## 6. What is working (protect these)

1. **The flight board and the open-now strip run on real data.** Eastern time, holiday closures, today's row in red, a spoken label for screen readers and a plain list on phones (`js/site.js:23-108`). This is the site's best idea and its best engineering.
2. **The phone essentials.** A fixed bar with a red Call, the phone number in the header, hours and open/closed in the first screen, and a real text menu with prices rather than a PDF.
3. **The local truth and the honesty.** Runway 15/33, the Martin plant, Library of Congress photographs with captions and credits; "Not sent yet", "design mock-ups, not photos of real guests", reviews held to word-for-word quotes (`data/reviews.json`). Most restaurant sites would have faked all three.

Also worth keeping: the hero (eagle, beer, "Refueling station.", two calm buttons), the button system, and the red used on light surfaces (#8A1C28 for small text, 7.5:1; #C8202F for large prices, 4.65:1).

---

## 7. Minor observations

- Nine WPT tags on a 12-screen home page are on the punch list as an open design item; as built they are small (13px mono) next to 150px headlines and read as a repeated interruption on phones, where each takes about a third of a screen with its runway stub.
- "Hanger Nachos" (`data/menu.json:60`) matches the bar's own Instagram spelling; confirm against the posted menu, since the room is "The Hangar".
- Private parties says "by reservation" three times in the first screen (mono line, lead-in, paragraph).
- The home board is light and the events board is black by design (`js/site.js:50`); it reads as two components rather than one. Recorded decision, so owner's choice.
- Google Fonts loads five families through a render-blocking stylesheet with no preconnect to `fonts.gstatic.com`; the 150px Anton headline will shift when it swaps in.
- `body` is dark navy while the page is cream, so iOS overscroll shows a navy band above the cream header.

## 8. Questions to consider

- What does a regular gain from seeing the film a second time, and what does it cost the bar when they close the tab instead?
- If the shop cannot sell yet, is it a shop page or a "look what's on the merch wall" page? The second needs no prices at all.
- Which eagle is the eagle?

## 9. Recommended order (impeccable commands)

1. [P1] `/impeccable harden`: intro memory, focus and length; menu written into the HTML.
2. [P1] `/impeccable adapt`: private-parties phone hero, sticky menu chips, home hero at 768, deal rows, menu titles.
3. [P1] `/impeccable clarify`: captions and alts on rendered pictures; shop and private-party "Price TBD"; kids copy.
4. [P2] `/impeccable extract` then `/impeccable typeset`: tokens and a type scale.
5. [P2] `/impeccable optimize`: lazy loading, dimensions, WebP, JSON fetches.
6. [P2] `/impeccable polish` last.

Questions skipped: this run is a sub-agent report with no user to ask; the coordinator holds the priorities.
Persistence skipped: read-only brief, no `.impeccable/critique/` snapshot written, so no trend line.
