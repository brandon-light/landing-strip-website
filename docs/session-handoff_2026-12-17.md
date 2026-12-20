# Session handoff, 17 December 2026

## Decision

Brandon chose the classic look (the 13 December design) as the one we take forward. All work continues on branch `classic-content-refresh` (worktree `../landing-strip-1acaaa2`, preview on port 8002). The 15 December redesign stays on `redesign-landmark` for reference; `main` is untouched. `CLAUDE.md` on this branch now describes the classic design system.

## Done today

Everything new from the 15 December redesign was rebuilt in the classic look:

- **Header** on every page: the mascot logo with "The Landing Strip" and "Bar & Grill" under it.
- **Chef specials**: the blueprint card now floats over a black-and-white 1942 photo of a Martin B-26, with photo prints for the featured dish, the dessert specials and tonight's deal.
- **Fuel prices**: each day is a button. The picture beside the list follows the day (Corona cut-out, wings, drinks, crab cake, wings) with the price on an aluminium pump plate. Today's deal is chosen when the page opens.
- **Flight schedule**: white split-flap tiles, navy day tiles, red for today and for the Christmas closures, in the same aluminium frame. The events page keeps the black board.
- **Three rooms, one roof**: one photo frame that turns to the next room every 4.5 seconds (paused under reduced motion), with the rooms as plates beside it. The Officers' Club plate is leather.
- **Built and flown in Middle River**: an aluminium card with the A-10 photo and a "Learn the history" link, after the logbook section.
- **Hours and directions**: set into a hangar face ("Hangar 3030") with the hours on an aluminium plate (today's row in red, holiday closures listed), the map in the doorway, and call, directions and party buttons.
- **history.html**: new page in the classic look: the B-26 hero, the three 1942 plant photos as prints, the plane on the roof, the field next door.
- Open sign line under the hero follows the holiday closures.
- Photo credits in the footer.
- The rail and WPT plates now run 01 to 09 in page order.

Checked: all 7 pages at 1440 and 390 wide, no sideways scroll, no console errors.

## Kept as the classic had it, on purpose

- Buttons stay uppercase Barlow Condensed (the 15 Dec sentence-case buttons are not used).
- The Supply Co. keeps the original logo-art layout, as Brandon asked.
- Page width stays 1240px; the wider landmark margins would crowd the rail.

## Still open

- Real photos: Hot Popper, desserts, wings, drinks and the Pilots' Bar close-up (placeholders show only on localhost).
- Confirm the Maryland Air National Guard still flies A-10s from Martin State before launch.
- "#1 refueling station" is Brandon's call to keep.
- Party form email, Monday closing time, video production quote, Netlify linking.
- Decide when this branch replaces `main`.

## 18 December 2026

- Lead-ins: Brandon looked at ten options (mock-up `site/_mock-leadins.html`, local only) and chose to try Stardos Stencil. Every `.s` lead-in is now the stencil in capitals, at about 0.64 of the old script size, with no tilt. Grand Hotel was the runner-up script; switching back is the `.s` rule in `site/css/site.css` plus the inline sizes.
- Home hero is now version C of three (mock-up `site/_mock-hero.html`): the headline, paragraph and buttons at the top left, and a navy arrivals strip along the foot of the photo with the Open now tiles, tonight's hours and the Google rating. Styles are the `.hx` block at the end of `site/css/site.css`.

### Later on 18 December 2026
- Replay button on the home hero is a small plain icon with small text, top right.
- Supply Co. on the home page is version A, "floating rack" (Brandon picked it): the five tees and the trucker hat as cut-outs floating on the aluminium panel, 3 × 2 on desktop and 2 across on a phone. They drift slowly (off under reduced motion) and lift on hover; no shadows. The line above the title is now "Stationed in Middle River, Maryland" (it replaced "Property of the Landing Strip Bar & Grill"). The cut-outs are `site/img/sc-*.webp`, made from AI product shots of the existing tee and hat photos (Nano Banana Pro Edit, $0.14 each) and cut out on this Mac.
- Food placeholders: the Hot Popper and the chocolate lava cake now use generated photos on the bar's real table style (white marble-look tops, grey walls, black stools with red seats). Brandon picked 4 and 7. They show only on localhost, like every placeholder. The yellow "Placeholder photo" tag is hidden (`.mk{display:none}` in site.css) at Brandon's request.
- Image spend on 18 December: about $1.89 on Atlas Cloud (balance about $28.40). Masters and costs are in `assets-src/generated/SOURCES.md`.
- Mock-ups on this computer only (git-ignored): `_mock-food.html`, `_mock-supply.html`.

### 19 December 2026
- Specials updated from the 17 December Chef Specials post. Coconut Shrimp is featured (Brandon), with a generated placeholder (`_mock-ph/shrimp-marble.webp`, $0.28 for two versions). The 10 December set is filed in `docs/specials-archive/`.
- New Year's Eve from the 18 December post: DJ Ron, 8 PM to close. Events and the holiday panel updated.
- Brandon may want a funnel fries photo for the desserts later; the lava cake stays for now.

## 20 December 2026

- **Logo files made** (`assets-src/logo/`, README there): stacked, horizontal, eagle-and-plane alone and wordmark alone, each in colour, greyscale, black, navy and white, as SVG and as 2400 px transparent PNG, plus favicon sizes. Traced from `site/img/logo-mascot.png` with free tools; build scripts are in `assets-src/logo/build/`. Not yet used on the site.
- **Mock-ups waiting for Brandon's pick** (local only, git-ignored):
  - `site/_mock-header.html`: three header options. All use the real wordmark instead of typed text, add rollovers to the nav and replace the red phone button (navy button, outlined button, or plain type).
  - `site/_mock-look.html`: the home page with (a) the greyscale propeller photo behind Chef Specials instead of the 1942 B-26, (b) real riveted aircraft skin instead of the drawn metal (`tex-alu.jpg`) and the drawn rivet dots (`.rv`), (c) the Google map in grey with a navy cast (CSS filter on the iframe).
  - `site/_mock-logo/sheet.html`: all 20 logo files on one sheet.
- The real photos come from the stock originals already in the main checkout, `assets-src/stock/` (ignored by git): `props/two-propellers.jpg` and `skin/door-military-plane.jpg`, used on the 14 December pass. Brandon's own reference pictures (watermarked stock, a photographer's print) were used only to understand the look and are not in the project.
- **Asked for, not started:** rework the "Hangar 3030" hours-and-directions section to look like a real hangar front, with the logo on the gable and the full address. Needs a mock-up first; a painted or generated hangar needs a cost approval.
- If the propeller photo replaces the B-26, the footer credit line and `assets-src/img/CREDITS.md` need updating.
- **Header rebuilt on all seven pages (Brandon's picks, 20 Dec):** the eagle-and-plane picture with the logo's own wordmark beside it (`site/img/logo/icon-color.webp`, `wordmark-color.svg`) instead of typed text; a red bar slides in under the nav word you point at and the current page keeps a navy bar (`aria-current="page"`; Kids counts as Menu); the phone number is plain type with "Call the bar" above it, no button (`.ph`). In the phone menu the number is a navy bar. Header is 86px tall. The footer uses the clean stacked logo (`site/img/logo/stacked-color.webp`). `site/img/logo-mascot.png` is no longer used by any page but is still the source for the logo build script, so it stays.
- **Home hero actions changed (Brandon, 20 Dec):** the red "Call" button and the phone number are gone from the hero. It now has a see-through "View the menu" button (`.b.cr`) with a gold outline that fills white with navy type on rollover, and a thin "Upcoming events" text link (`.tl`, cross-fades to semi-bold on rollover, gold arrow, no underline; both lift 2px on rollover) to `happenings.html`. The phone number is still in the header, the hours section, the footer and the phone quick-action bar.
- **Nav and buttons one weight lighter (Brandon, 20 Dec):** `.nv` and `.b` use Barlow Condensed 700 instead of 800; weight 700 added to the Google Fonts link on every page (400 too on the home page, for the thin hero link). Subheads (`.d`) stay at 800. If it still feels heavy, 600 is already loaded.
- **Real metal, propellers and grey map built in (Brandon said "Build them in", 20 Dec):**
  - `.al` panels now show a plain stretch of a real riveted aircraft-skin photo (`site/img/metal-plain.webp`); the `.rv` rows at the top and bottom of each panel show a real row of its rivets (`metal-rivets.webp`, repeats sideways, 26px tall). The drawn tile `tex-alu.jpg` and the drawn rivet dots are gone. A first try that showed the whole plate behind each panel put rivets behind headings on tall panels, so it was dropped.
  - Chef Specials backdrop is the greyscale propeller photo (`props-bw.webp`) instead of the 1942 B-26. The B-26 stays on the history page. Home footer credit updated.
  - The Google map has a CSS filter (grey with a navy cast).
  - **Open:** both photos come from the stock originals in the main checkout (`assets-src/stock/`, not in git). No licence record is in the repo; Brandon needs to confirm the stock licence covers the website before this goes live. `docs/website-brief.md` has the same open checkbox.
- The caption on the propeller photo ("Propellers of a vintage aircraft. Stock photograph.") was removed at Brandon's request (20 Dec). The photo is still credited as a stock photograph in the home footer, and nothing presents it as the bar's own plane.
- **Hangar section (hours and directions), mock-ups in progress (20 Dec):** Brandon asked to see two options before deciding.
  - Option A is mocked at `site/_mock-hangar-a.html` (local only): a Paint White sign band with the logo and the full address, a real 1941 hangar photograph under it, then the hours plate, the grey map and the actions (Get directions button, Call and Plan a party as thin links). The photo is Library of Congress LC-USF34-045041-D, "A plane in front of the huge hangar. Municipal airport, Washington, D.C.", July 1941, https://www.loc.gov/item/2017795429/ (FSA/OWI, no known restrictions). The mock uses the 1024px preview; a larger master is on the record page. It is captioned as Washington, never as the bar's building.
  - Option B was generated after Brandon's yes (Atlas Cloud, `google/nano-banana-pro/edit`, two images at $0.14, $0.28 in all; the style reference was `site/img/s-nose.jpg`). Originals: `assets-src/generated/hangar/hangar-painted-colour.png` and `hangar-painted-bw.png` (1584 x 672, each with an empty sign board over the doors). Mocked at `site/_mock-hangar-b.html` (colour) and `site/_mock-hangar-b2.html` (black and white).
  - Brandon on the first mock (20 Dec): the full logo on a band "looks like a header"; use the round patch instead, call it Hangar 3030 over the top, add The Landing Strip, "make it look real and cool". So in every option the lettering is now HTML text and the patch image (`img/logo-patch.png`) laid over the picture: on the painted hangars "Hangar 3030" sits on the sign board, the patch on the left door and "The Landing Strip Bar & Grill" on the right door, blended as paint (`mix-blend-mode: multiply`, sized in container units). On the archive photo the name and patch sit in the sky, never on the building.
  - `site/_mock-hangar.html` shows all three one under another. The address moved into the third column above Get directions. Waiting for Brandon's pick; nothing is built into the real pages.
- **Hangar section built in (Brandon chose "option B, painted hangar, colour edition", 20 Dec):** the home page hours and directions section now opens with the painted hangar (`site/img/hangar-painted.webp`). "Hangar 3030" on the sign board, the round patch on the left door and "The Landing Strip Bar & Grill" on the right door are HTML over the picture (`.hgr-name`, `.hgr-patch`, `.hgr-door`, blended with `mix-blend-mode: multiply` and sized in container units, so they are easy to reword). Below it: the hours plate, the grey map, and the full address with Get directions (button), Call and Plan a party (thin links). The row and the apron strip are navy (`#141B2C`, `#1C2740`) to match the picture. On phones the picture is shown at 132% width, cropped at the sides. The old CSS arch (`.hgr-sign`, `.hgr-tr`) is gone; `git revert` of this commit brings it back.
  - The picture is 1584px wide, a little soft on high-density desktop screens. A larger version needs a paid upscale (about $0.01 to $0.09 on Atlas Cloud); not asked for yet.
  - The other mock-ups (`site/_mock-hangar*.html`, local only) and the unused black-and-white original stay for reference.
- **Home page trimmed, About tab (Brandon, 20 Dec: "It's too much"):** the "Everybody knows the bar with the airplane on the roof" section is off the home page. The same section was already on `history.html`, which is now the "About" tab in the header on every page. The home page keeps the short "Rooted in Middle River" panel with its link. Brandon said he will change the order of the About page next, so expect that.
- **Fly-by above "Look for the plane" (20 Dec):** the eagle's plane (`img/logo/icon-color.webp`) crosses a full-width strip on a gentle climb with a thin pale vapour trail, then comes round again after a 4 second pause while the strip is on screen. Brandon asked for three.js or Motion; it uses Motion (`animate`, `inView`), vendored at `site/js/vendor/motion-15.0.3.min.js` (210 KB, about 72 KB gzipped) and loaded only when the strip is within 900px of the screen. He also asked that the trail not look like the plane was shot down, so it is thin, pale and level, never dark smoke. Reduced motion or no script: the plane sits parked on the right and Motion is not loaded. Code: `setupFlyby()` in `site.js`, `.fly` in `site.css`.
- **Footer rebuilt on every page (20 Dec):** four columns (logo and sign-off, Visit, Hours, Explore), a legal row (copyright, Privacy Policy, Terms of Use, Replay the flight in) and the page's photo credits in 12px text at the very bottom. It moved outside `<main>`, the graph-paper background is gone, and the Instagram handle is now a link.
- **New pages `privacy.html` and `terms.html` (20 Dec): drafts.** Written from what the site actually does (no accounts, no orders, no analytics; Google Fonts and Google Maps; one session note for the opening sequence). **The owner or a lawyer needs to read both before the site goes live.** Points that are the owner's call: "we do not sell or rent your information", the under-13 line, the Maryland governing-law line, and the private party form wording (the form is still not connected to anything).
- **Still open for search engines:** no `sitemap.xml`, `robots.txt` or canonical links yet, because the live web address is not decided. Add them when it is.
- **Fly-by, second pass (Brandon, 20 Dec):** he found the first pass too straight and quick, then found a wavy path "looks like the plane is struggling". Now: slower (about 170px a second), almost level in from the right, **one loop** in the empty band right of centre on screens 1000px and wider, then a single smooth climb that levels off and leaves. Phones get one slow shallow rise, no loop. The loop is sized from the page (waypoint row above, address line below) in `build()`; if there is no room it is skipped. He has not yet said whether he likes the loop itself, so it is easy to drop: set `R = 0`.
- **Propeller (20 Dec):** the logo art has no propeller, so a three-blade one is drawn as an SVG over the nose (`.fly-pr`), masked so it passes behind the red spinner. It spins only while the strip is on screen (`.fly.on`) and stands still for reduced motion.
- **Runway line clean-up (20 Dec):** the stray sliver above the hangar is gone; on wide screens the line now runs between the "Look for the plane" heading and the address line, which moved right of centre. The line no longer runs through the rooms section (it sat beside the grey rule of the room list). On phones it is hidden behind the fly-by strip and the heading.
- **Hangar base (20 Dec):** the dashed yellow line under the map is removed, and the hours plate, map and address now sit inside one navy panel with even space around each (the map used to touch the hangar picture).
- **Footer, second pass (20 Dec):** logo larger (240px) with the sign-off small and centred under it, centred on phones; phone, Google Maps and Instagram icons in the Visit list (Simple Icons, CC0; phone glyph from Material Icons, Apache 2.0); no dark rule on top; the legal row and credits sit on a Flight Navy band so the page ends on dark (he disliked both the tan-on-darker-tan band and one flat colour). Home page footer drops the Hours column (the hours plate is right above it).
- **Altimeter rail removed (Brandon, 20 Dec).** The fixed "ALT" strip on the left of the home page is gone: he was not sure it added anything, and a real old altimeter is a round black dial with white numerals and needles in a square bezel with screws. A round-dial mock-up is on the punch list, not built.
- **Go-live punch list:** `docs/go-live-punch-list.md` (started 20 Dec) is now the one list of what must happen before launch. Add to it rather than to "Still open" above. Brandon plans a few more changes, then a scored design review; the review steps are section 4 of that list.
- **Steel and holiday review (Brandon, 20 Dec, later):** he feels the riveted-steel background repeats too much and sits almost all in the lower half of the home page (reviews, flight board, room highlight, Supply Co., Built and flown, hours plate, plus nine waypoint plates). Mock-up `site/_mock-cohesion.html` (local only, switch at the bottom left) keeps steel on the waypoint tags (he likes those), the fuel sign, Built and flown and the hours plate. Reviews go open on the page, Supply Co. sits on flat Hangar Grey and the selected room is flat cream. The flight board goes dark: he found the steel board hard to read and suggested "the rivet style, but on a darker color", so the mock uses the same riveted-skin photograph darkened to navy, with the black split-flap tiles and gold day tiles the board code already supports (no `data-theme="white"`). **Not built into the site yet; waiting on his OK.**
- **Decisions from that review:** the steel panel on "Built and flown in Middle River" is his favourite use of it and stays. The holiday section keeps its original design (navy panel, four drinks in a row); he rejected a new layout and rejected a red field outright ("did not like the red background at all"). Only its photos change.
- **Holiday photos:** the four drink pictures are 200 to 246 pixels wide, cropped from the bar's Christmas Cocktails flyer, which is why they look soft. Reshoot quoted: Nano Banana Pro Edit on Atlas Cloud, $0.14 a picture, using each crop as the base plus the drink's description. Waiting on his yes.
