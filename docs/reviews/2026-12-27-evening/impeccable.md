DEGRADED: single-context (this reviewer is a sub-agent briefed to do the work directly; Assessment A was scored from screenshots and source before the detector output was opened; Assessment B is the detector run supplied by the coordinator; no browser overlay, because the brief forbids opening a browser)

# Impeccable critique and audit, second run: The Landing Strip Bar & Grill

Reviewed 27 December 2026, later the same day as the first run. Review copy `/Users/igx/Documents/landing-strip-1acaaa2` at commit `f7f0ed6`, nine pages, mode Persuade.
Evaluation only. No repository file was changed, no PRODUCT.md / DESIGN.md / snapshot was written, polish was not run.
`impeccable context` ran: no PRODUCT.md, no DESIGN.md; the existing visual system and the owner's decisions in `CLAUDE.md` are the authority.
Interview steps were skipped: sub-agent with no user to ask.

Evidence: source lines are in `/Users/igx/Documents/landing-strip-1acaaa2/site/`; screenshots are in `/private/tmp/claude-501/s/174919039710/scratchpad/review2/shots/` (written below as `shots/...`).
Earlier report: `/Users/igx/Documents/landing-strip-1acaaa2/docs/reviews/2026-12-27/impeccable.md`.

Each finding is marked **craft fault** (ours to fix) or **owner's choice** (recorded in CLAUDE.md, not counted as a fault).

---

## 1. Scores

### Critique: Nielsen heuristics (0 to 4 each)

| # | Heuristic | Earlier | Now | Why |
|---|-----------|---------|-----|-----|
| 1 | Visibility of system status | 3 | 3 | Open-now strip, today's row in red, active nav. New: the phone and tablet menu marks the section you are in. Nothing marks it on desktop. |
| 2 | Match with the real world | 3 | 3 | Unchanged. "WPT 03", "Gate", and "The Hangar" meaning both the dining room and the burger section. |
| 3 | User control and freedom | 3 | 3 | Film now plays once per 30 days and focuses Skip; rooms pause on hover and focus. Still about 22 s when it does play, and the desktop menu has no jump row once the hero is gone. |
| 4 | Consistency and standards | 2 | 3 | One type scale (13 sizes measured on home, was 41), kids page on 4px corners. Left: the eagle in several renderings, two board themes (owner's choice). |
| 5 | Error prevention | 2 | 2 | Shop size chips are gone. The party form still lets you fill everything in before saying it cannot send, and the date still accepts the past. |
| 6 | Recognition rather than recall | 3 | 3 | Menu sections are pinned on phone and tablet. Not on desktop. |
| 7 | Flexibility and efficiency | n/a | n/a | Persuade surface. |
| 8 | Aesthetic and minimalist design | 2 | 2 | Tidier type, mono cut back to the schedule. The periphery is still busy (nine WPT plates, four materials, snow, heavy card shadows), mostly owner's choice; new legibility clashes where gold stencil lead-ins cross bright photos. |
| 9 | Error recovery | 3 | 3 | Errors are plain, beside the field, focused, and now tied to the field for screen readers. |
| 10 | Help and documentation | n/a | n/a | Persuade surface. |
| **Total** | | **21/32** | **22/32 (69%)** | Good band starts here; one point up. |

### Audit health (0 to 4 each)

| # | Dimension | Earlier | Now | Why |
|---|-----------|---------|-----|-----|
| 1 | Accessibility | 3 | 3 | Fixed: Skip takes focus, rooms pause, errors linked, Esc closes the phone nav. Left: page behind the film is not inert; gold text over bright photo fails contrast in places. |
| 2 | Performance | 2 | 3 | Fonts self-hosted with two preloaded; clips 3.0 MB together (was 6.1), loaded one at a time, skipped on data saver; most images lazy and WebP. Left: no `srcset`, dimensions on about half the images, seven no-cache JSON fetches and a second render per page. |
| 3 | Theming | 1 | 2 | The type scale is real and applied by a script. Still two CSS custom properties, colours typed by hand, and 1,039 inline style attributes (was 682; the menu written into the HTML carries 506). |
| 4 | Responsive design | 3 | 3 | Three of the four earlier breakages are fixed. Home deal rows at 390 still break, and one WPT plate wraps. |
| 5 | Implementation integrity | 3 | 3 | Menu page now has its dishes in the HTML. Home specials and reviews still exist only after JavaScript. Seven JPGs remain in `img/` against the WebP-only rule. |
| **Total** | | **12/20** | **14/20** | Good band. |

### Ten-point scale (7 is good professional work, 8 is award shortlist)

| | Earlier | Now |
|---|---|---|
| Design | 6.5 | **6.8** |
| Usability | 6.5 | **7.3** |
| Creativity | 8.0 | **8.0** |
| Content | 6.5 | **6.7** |
| Mean | 6.9 | **7.2** |

- **Design 6.8.** The type now reads as one system and the phone heroes hold. What keeps it under 7: the host is still drawn in several styles, a lot of the photography has a generated sheen, the stencil lead-ins collide with bright food photos, and the private-parties hero has a logo card parked on the sofa.
- **Usability 7.3.** The largest gain. A returning local no longer sits through the film, the phone menu has a pinned section row, and the menu survives without JavaScript. Held back by a form that cannot send, a 22 s first visit, and deal rows that break on a phone.
- **Creativity 8.0.** Unchanged, and still the strongest thing here: a flight idea carried by real local facts and working devices.
- **Content 6.7.** Copy is a little cleaner. The same four problems remain: eight "Price TBD" cards, "Price TBD" as a headline, rendered rooms and crowds captioned as the real place, and a kids' card whose description is about drinks.

---

## 2. What changed since the earlier report (verified only)

Verified in source and in today's screenshots:

1. **Film plays once per 30 days, not every tab.** `js/site.js:15-24` (`INTRO_DAYS = 30`, `localStorage`); `privacy.html` now says once a month (`shots/privacy/desktop-fold.jpg`). Skip takes focus on open (`js/site.js`, `q('.skip').focus`). Data saver and 2G/3G get stills only (`js/site.js:516`).
2. **Clips halved.** `video/baltimore-1080-c.mp4` 1.70 MB and `landing-1080-c.mp4` 1.30 MB (was 3.6 and 2.5).
3. **Private parties phone hero fixed.** Picture stacked above text (`css/site.css:448`; `shots/private-parties/mobile-fold.jpg`).
4. **Menu has a pinned section row on phone and tablet with the current section marked.** `menu.html:66`, `css/site.css:467-476`; `shots/menu/mobile-page-01.jpg`.
5. **Menu dishes are in the HTML.** "Rockfish Bites" at `menu.html:95`, plus Menu structured data at line 34.
6. **Type scale.** Home measures 13 sizes at 1440 (`shots/index.txt`), was 41. Mono now only on the schedule list.
7. **Home hero at 768 no longer overlaps the eagle** (`css/site.css:465`; `shots/index/tablet-fold.jpg`). Phone hero shows "View the menu" above the bottom bar.
8. **Menu section titles hold one line on phones** (`shots/menu/mobile-page-01.jpg`, "PRE-FLIGHT").
9. **Kids page corners are 4px** (`kids.html:62-65`); copy now says "cadets", matching the cards.
10. **Shop size chips and the "Coming soon" bar are gone**; sizes are a plain text line (`shots/shop/mobile-page-01.jpg`).
11. **Rooms pause on hover and focus** (`js/site.js:246-249`). **Form errors carry `aria-invalid` and `aria-describedby`**, inputs have `name` and `autocomplete` (`js/site.js:500`, `private-parties.html` form). **Esc closes the phone nav** (`js/site.js:31`).
12. **Fonts are self-hosted**, ten woff2 files, Anton and Barlow preloaded (`css/site.css:2-11`, `index.html:30-31`). Images are WebP except seven JPGs.

Claimed in commit messages, not verified by me: Lighthouse mobile 98 (home) and 100 (menu).

Not changed: the eagle's several renderings; rendered rooms and crowds with no caption; shop "Price TBD" on all eight cards; "Price TBD" headline on private parties; the party form does not send; home deal rows at 390; CSS tokens.

---

## 3. Design specificity verdict

**Still authored, not interchangeable.** Nothing in this round diluted the idea. The gap to a top studio is the same gap as before, narrower on engineering and unchanged on art: one mascot rendering, real photographs, and a handful of collisions between type and pictures.

---

## 4. Detector results (Assessment B)

Supplied run, 10 HTML pages plus CSS/JS by regex: 78 hits (62 last time; 404.html is new and one file is listed twice).

| Rule | Hits | Verdict |
|------|------|---------|
| cramped-padding | 22 | False positive. Header wrapper `.hd` and full-bleed photo holders. |
| tight-leading (1.20x) | 15 | Soft. Two-line stencil and label text; cosmetic. |
| gray-on-color | 12 | False positive. Footer legal text on navy, about 9:1. |
| radial-halo | 10 | False positive in context. The sun inside the film (`css/site.css`, `.intro .sun`). |
| dark-glow | 10 | False positive. Navy drop shadows on cream; `body` is dark so the detector assumes a dark page. |
| low-contrast | 4 | False positive as measured (wrong background). The real contrast problems are text over photos, which it cannot see. |
| flat-type-hierarchy | 2 | Markup smell: `h1`/`h2` carry no size, the spans inside do. |
| buried-raster | 2 | False positive. Room pictures at opacity 0 for the crossfade. |
| repeating-stripes-gradient | 1 | Owner's choice. Runway centre line. |

Real defects found by the detector: 0 hard, 1 soft. As before, it cannot see what matters here. The `shots/*.txt` inspector files use a different rule book (two fonts, no shadows, no gradients, no hairlines, no mono) that argues against recorded decisions; I used them for measurements only.

---

## 5. Remaining faults, ranked by how much fixing each would raise the score

### 1. [P1] Rendered rooms and crowds are still presented as the real place. Craft fault (and against CLAUDE.md).
- **Evidence:** `private-parties.html:47` (`img/z-club.webp`, alt "The Officers' Club: leather chairs, low light and a private bar", no caption; `shots/private-parties/desktop-fold.jpg` shows a framed cartoon eagle on the wall). `happenings.html` `p-dance`, `p-band`, `p-gameday`, `p-family` with alts describing the bar's own band, crowd and family (`shots/happenings/desktop-fold.jpg`). `index.html` rooms frame: "The game-day crowd on its feet in The Hangar". Only the shop says "design mock-ups, not photos of real guests" (`shop.html:147`).
- I could not confirm from the repository how each picture was made; they look generated. Confirm, then fix.
- **Fix without giving anything up:** one small caption per picture in the shop's wording, alts to match. **Full fix:** the bar's own photographs (see Path to 8, b).

### 2. [P1] The eagle is drawn in four or five styles. Craft fault; the fix costs money.
- **Evidence:** cel-shaded in the hero (`shots/index/desktop-fold.jpg`), plush 3D with fur in "Will fly for crab dip" (`shots/index/desktop-page-02.jpg`, top right), painterly on history (`shots/history/desktop-page-01.jpg`, bottom left), flat sticker on kids (`shots/kids/desktop-fold.jpg`), a fifth beside real-looking people in "How it wears" (`shots/shop/desktop-page-01.jpg`).
- **Fix:** pick the hero rendering as canon and redo the others. Paid generation: needs a quoted cost and a yes.

### 3. [P1] Stencil lead-ins and chips collide with bright photographs. Craft fault.
- **Evidence:** `shots/menu/desktop-fold.jpg`: gold "CLEARED FOR SECONDS" runs off the navy panel onto the fries ("SECONDS" is nearly lost). `shots/menu/desktop-page-01.jpg` and `-02.jpg`: gold "STARTERS" and "SOUPS & SALADS" over pale cheese and soup. `shots/menu/mobile-fold.jpg`: "ENTRÉES" and "HAPPY HOUR" chips over the white plate. Source: `menu.html:51` (lead-in `clamp(36px,4.73vw,68px)`, wider than the 40% navy panel), `menu.html:87` (scrim starts at 30%, lead-in sits above where it gets dark).
- **Fix:** cap the hero lead-in to the navy panel's width (or widen the panel to 50%), start the banner scrim higher, give phone chips a solid navy fill.

### 4. [P1] The party form cannot send, and says so only after you fill it in. Craft fault (known punch-list item).
- **Evidence:** `private-parties.html:84-85` ("Not sent yet. This form isn't switched on yet"); `js/site.js:493-507`. The date field has no minimum, so a past date passes.
- **Fix:** connect it (Netlify Forms needs no backend), or until then replace the form with the phone number and one line. Set the date minimum to today.

### 5. [P1] Home deal rows break on a phone. Craft fault.
- **Evidence:** `shots/index/mobile-page-01.jpg`, last panel: "DRINKS, / ALL / DAY" in three lines touching the "2" tile; "CRAB / CAKE + 2 / SIDES · all / day" in four; a stray "·" after "WINGS". Built at `js/site.js:205` (item and note in one flex cell at 26px beside fixed-width tiles).
- **Fix:** under 520px drop the item to 20px and put the note on its own line under it without the dot.

### 6. [P2] Shop: "Price TBD" eight times in red; private parties: "Price TBD" as a headline. Owner's choice of wording, craft fault in how loudly it is said.
- **Evidence:** `shop.html:76-133`, `shots/shop/mobile-page-01.jpg`; `private-parties.html:64`, `shots/private-parties/mobile-page-01.jpg`.
- **Fix keeping the rule:** one line under "On the merch wall" ("Prices are on the wall at the bar"), no per-card price line; on private parties headline "We'll quote it" with "Price TBD" in the sentence.

### 7. [P2] Private-parties hero: a cream logo card sits on top of the photograph. Craft fault.
- **Evidence:** `shots/private-parties/desktop-fold.jpg` (wings card over the sofa and table, beside the sign already in the picture); `private-parties.html:54`. At 768 the headline breaks "THE OFFICERS' / CLUB" with half the row empty (`shots/private-parties/tablet-fold.jpg`), from the hard `<br>` at line 50. Three stacked labels sit above the headline (small label, stencil lead-in, headline); "by reservation" is said twice in one screen.
- **Fix:** remove the card from the hero (the wings are on the menu cover two screens down), drop the `<br>`, drop the "Level 2 · Private events" line.

### 8. [P2] Kids page is thin and has one wrong description. Craft fault.
- **Evidence:** `kids.html:65`: Cheese Pizza's description is "Every kids' meal comes with a beverage." Four white cards on cream then three text boxes; two pictures on the whole page (`shots/kids/desktop-page-01.jpg`). The "cadets" are still text boxes with no cadet in them.
- **Fix:** move the drink line above the four meals; put the existing eaglet art (`img/eaglet.webp`, `img/eaglet-arm.webp`) in the three tap cards.

### 9. [P2] First visit still costs about 22 seconds. Owner's choice (the film); its length on phones is in scope.
- **Evidence:** `js/site.js`: `DUR = 14.6 + S` = 18.65 s plus `B = 3.6` s fly-over, after a hold on black of up to 5 s. The page behind is not `inert`; only `overflow` is locked.
- **Fix:** set `inert` on the header, main and footer while it runs. A shorter phone cut is the owner's call (Path to 8, b).

### 10. [P2] No tokens. Craft fault, invisible to visitors.
- **Evidence:** two custom properties in `css/site.css` (`--bh`, `--hxh`); inline `style=` counts: index 132, menu 506, happenings 95, kids 54, shop 113, private-parties 66, history 51, privacy 11, terms 11. `menu.html` is 102 KB because each of 84 dishes repeats the same inline styles (`menu.html:95`).
- **Fix:** colour, space and the nine type steps as custom properties; classes for the menu row. Lifts Theming to 3 and makes every other fix cheaper.

### 11. [P2] Image and data loading leftovers. Craft fault.
- **Evidence:** no `srcset` on any page; `width`/`height` on 14 of 24 home images, 5 of 13 on menu, 3 of 17 on shop; seven JPGs in `img/` (`m-jackets.jpg`, `m-steins.jpg`, `m-pint.jpg`, `m-hat.jpg`, `m-pin.jpg`, `m-pins.jpg`, `m-goldmenu.jpg`) against the WebP-only rule; `js/site.js:409` fetches seven JSON files with `no-cache` on every page and re-renders everything when any arrives. Home specials and reviews exist only in the embedded JSON (`index.html:329`).
- **Fix:** dimensions everywhere, two widths for the hero and food pictures, convert the JPGs, fetch only what a page uses and re-render only on a difference, write home specials into the HTML the way the menu is.

### 12. [P3] Small things. Craft faults unless noted.
- WPT 01 wraps to "WPT / 01" at 390 (`shots/index/mobile-page-01.jpg`, second panel).
- Desktop menu has no jump row after the hero (13 screens; `css/site.css:467` hides `.mchips` above 1020px).
- History phone hero: the paragraph still crosses the pale wing (`shots/history/mobile-fold.jpg`); legible, not clean.
- Heavy shadows (`0 24px 50px`) under every blueprint card. Shadows on floating cards are owner's choice; the depth is ours.
- Nine WPT plates, two board themes, four typefaces, stencil, snow: owner's choice.
- "Hanger Nachos" spelling: confirm against the posted menu.

Severity count: P0 0, P1 5, P2 6, P3 1 group. Earlier: P0 0, P1 5, P2 7. Three of the earlier five P1s are closed (film memory, parties phone hero, menu jump row and menu in HTML count as two); two carried over (rendered pictures) or were promoted (mascot), and three are newly ranked P1 because the larger ones above them are gone.

---

## 6. Path to 8

### (a) Craft fixes that keep every owner's choice

1. Caption the rendered rooms and crowds, fix alts (fault 1, caption route).
2. Stop lead-ins and chips crossing bright photo areas (fault 3).
3. Connect the party form or replace it with the phone number; date minimum (fault 4).
4. Deal rows on phones (fault 5).
5. Say "Price TBD" once per page, quietly (fault 6).
6. Private-parties hero clean-up (fault 7).
7. Kids page: fix the pizza line, use the eaglet art already in `img/` (fault 8).
8. `inert` behind the film (fault 9).
9. Tokens and menu-row classes (fault 10).
10. Image dimensions, `srcset`, JPG conversion, JSON fetches, home specials in HTML (fault 11).
11. Desktop menu jump row, WPT 01 wrap, lighter card shadows (fault 12).

**Honest estimate after (a) alone: about 7.6 overall** (design 7.3, usability 7.9, creativity 8.0, content 7.1; heuristics about 25/32, audit about 17/20). It will not reach 8 on craft alone, because the two things holding design and content down are pictures and facts, not code.

### (b) Changes that need the owner to give something up or supply something

1. **One eagle.** Redo four pictures in the hero's rendering. Costs generation money. Worth about +0.3 on design.
2. **Real photographs of the rooms, the band, a game day and the food.** Gives up the generated set. Worth about +0.4 on content and +0.3 on design; this is the largest single lever.
3. **Real merch prices and a party price range from the bar.** Removes every "Price TBD". About +0.3 on content.
4. **Fewer WPT plates** (three or four at the real turns of the page, not nine). Gives up the numbered flight on every section. About +0.2 on design.
5. **A short phone cut of the film** (landing and title, about 8 s). Gives up the full sequence on phones. About +0.2 on usability.
6. **One board theme** on home and events. Small.

With (a) plus items 1 to 3 of (b): about 8.0 to 8.2.

---

## 7. What is working (protect these)

1. The flight board and open-now strip on real data.
2. The phone essentials: red Call, hours in the first screen, a text menu with prices, and now a pinned section row.
3. The local truth and the honesty: runway 15/33, the Martin plant, credited Library of Congress photographs, "Not sent yet", word-for-word reviews.
4. The hero: eagle, beer, "Refueling station.", two calm buttons.

---

## 8. What I could not check

- The opening sequence, hover states, the board flip, snow and the fly-by: judged from code only. Screenshots were taken with the film off.
- Lighthouse 98 / 100: from a commit message, not measured here.
- Keyboard order, screen-reader output and real contrast ratios over photographs: no browser. Contrast findings are from looking at the screenshots.
- Whether the room, crowd and food pictures are generated, and whether "Hanger Nachos" matches the posted menu.
- Console errors and sideways scroll: I saw none in the screenshots; I did not run the pages.
- The contact sheets sample each page (for example 12 of 13 home screens at 1440); a fault between samples could be missed. The 404 page was not reviewed.
- This is one reviewer in one context, the same model that helped build the fixes. Treat the ten-point scores as within about 0.3.
