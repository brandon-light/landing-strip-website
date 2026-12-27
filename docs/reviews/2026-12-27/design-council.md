# Design Council review: The Landing Strip Bar & Grill

Reviewed 27 December 2026. Read-only: no repository files changed, nothing spent, nothing sent, no browser opened.

- Source read: `/Users/igx/Documents/landing-strip-1acaaa2/site` (`css/site.css`, `js/site.js`, the seven page files; `_mock-*` ignored).
- Screenshots read: every file in `/private/tmp/claude-501/s/174919039710/scratchpad/review/shots/<page>/` for index, menu, happenings, kids, shop, private-parties, history, privacy and terms, at 1440, 768 and 390.
- Skills: `design-council:design-council`, `apple-design` and `emil-design-eng` all loaded. None failed.
- Scale used: top agency work (Awwwards level). 7 is good professional work, 8 is award shortlist.

## Limits of this review

- The screenshots were taken from a copy made one commit before the current source (`be7feeb`, which enlarged the menu banner labels). Every finding below was re-checked against the current source.
- Contact sheets are half scale or smaller, and long pages are only partly covered: the lower half of the home page on a phone (flight board, rooms, Supply Co., Built and flown, hours, footer) and the last desktop screen of the home page were judged from source, not pictures.
- The opening sequence, hover, press and scroll motion were judged from code only. Nothing was played.
- I did not confirm where `p-dance.jpg`, `p-band.jpg`, `p-gameday.jpg` and `p-family.jpg` came from. They look generated, and no source record exists in `assets-src/` or `docs/`.

## Scores

| Area | Score | Reason |
| --- | --- | --- |
| Design | 6.0 | A strong idea and two or three excellent screens, held back by too many materials and type sizes per page and by phone layouts that break on three inner pages. |
| Usability | 6.0 | Call, menu and hours are always within reach, but there is no press feedback, the phone menu is 24 screens with no category jump, and a 22-second opening plays in every new session. |
| Creativity | 7.5 | The flight-in, fuel prices, the split-flap board and runway 15/33 make a concept no other bar site has, and it is rooted in a real place. |
| Content | 6.5 | Real menu, real prices and a properly credited 1942 archive, weakened by generated rooms and people shown as the bar's own and by nine "Price TBD" labels. |

### Panel scores (1 to 5)

| Lens | Score | Verdict |
| --- | --- | --- |
| Ive, material truth | 2.5 | The real things are superb (LoC prints, photographed aircraft skin); the faked ones (gilt Officers' Club render, leather tile, generated crowd) undo them. |
| Rams, economy | 2.0 | 41 type sizes, five typefaces, 21 resting shadows and about ten surfaces on the home page; a third could go with no loss. |
| Hadid, flow | 3.5 | The home page is a real journey from approach to hangar; the inner pages drop the route, and the phone menu has no way through. |
| Ingels, delight | 4.5 | Fuel prices, junior wings, the board, "Thank you for flying with us": dual-purpose devices that are the site's best asset. |
| Norman, clarity | 3.0 | The next action is clear on most pages, but size boxes and "Coming soon" buttons that do nothing, missing press states and sticky hover teach the wrong thing. |

## One idea, first screen to footer

The idea is "you are flying in to refuel". It is carried well on the home page: cockpit opening, "Middle River's #1 refueling station", waypoint plates 01 to 09, fuel prices, flight schedule, hangar hours, "Thank you for flying with us." in the footer. It weakens as soon as you leave home:

- Menu keeps it in names only (Pre-flight, Light load, Main runway, Co-pilots). That is enough, and the page is the best inner page.
- Events keeps the board and adds a second, unrelated device (a flyer wall with tape).
- Kids switches to a flat sky-blue world with 16px rounded cards. It reads as a different site.
- Private parties switches to a gilt, five-star lounge. It contradicts "plain and friendly, never upscale".
- Shop leads with a stencil headline over a photograph of printed tees and reads as a holding page.
- History carries the idea best of all, because everything on it is real.

## Tensions named

- **Rams against Ingels.** Rams would strip the waypoint plates, the tape, the polaroid tilt and the snow. Ingels says those are the character. Resolution: keep each device where it does a job (the plates on the home page mark the route; the year tags on History mark time) and remove it where it only decorates. Materials are a recorded owner decision; the count per screen is execution.
- **Ive against the brief.** "Looks like it has been around" is achieved honestly on History with 1942 photographs. It is achieved dishonestly on Private parties with a render of a room that does not exist. The honest route is already proven on this site and should be the only one.
- **Hadid against Norman.** A 22-second cinematic arrival is the right threshold for a first visit and the wrong one for a local who wants the phone number on the fifth visit. Resolution: play once per device, keep "Replay the flight in".

## Page notes

### Home (`index/`)
- `desktop-fold.jpg`: the best screen on the site. Eagle with a beer at the bar, gold stencil lead-in over a 150px Anton headline, one outlined button, one text link, phone number in the header. "Replay the flight in" is 13px at 72% cream over the photo: too faint to find.
- `desktop-page-01.jpg` to `-03.jpg`: thirteen screens carrying about ten surfaces (dark hero, steel plates, greyscale propeller photo, blueprint card, tilted prints, snow panel, cream fuel panel, riveted steel plate, navy band, caption bars, leather, hangar painting). Steel overuse is already on the punch list. Not on it: 41 font sizes at 1440 (35 at 390), 21 resting shadows where the recorded rule limits shadows to floating cards and plates, and left and right margins of 124px and 103px at 1440.
- `mobile-fold.jpg`: a real phone composition (eagle above, headline below), but `.hx{min-height:980px}` on phones is taller than an 844px screen, so "View the menu" sits behind the fixed bar. The bar has Menu, Specials, Events, Hours, Call and no Directions.
- `mobile-page-01.jpg`: waypoint plate text wraps to two lines; fuel-price rows wrap to three lines beside the price tiles.
- `tablet-fold.jpg`: the "Upcoming events" text link crosses the beer glass and loses contrast.

### Menu (`menu/`)
- `desktop-page-01.jpg`, `tablet-page-01.jpg`: clear, generous, readable; red prices right-aligned; the strongest working page.
- `mobile-page-01.jpg`, `mobile-page-02.jpg`: the five section banners set the title at `clamp(88px, 13vw, 190px)` with `bottom:-22px` inside `overflow:hidden`. At 390 "Pre-flight", "Light load" and "The Hangar" wrap to two lines and the second line is cut through by the card. "FLIGHT" is unreadable. Still in the current source (`menu.html` lines 81, 96 and the three after).
- `mobile-page-01.jpg`, first tile: "Cleared for seconds" in gold runs over the fries; the "Entrées" and "Happy hour" chips are cream outlines over the white plate.
- 20,329px tall at 390 (24 screens). The category chips exist only in the hero. Nothing is sticky on phones (`.hd` is sticky from 721px only).

### Events (`happenings/`)
- `desktop-fold.jpg`: hero is a photograph of guests dancing to a band (`p-dance.jpg`), uncaptioned.
- `desktop-page-01.jpg`: the black split-flap board with gold day tiles is a convincing object. The home board is grey and white by design (code comment), so the site has two skins for one device.
- `mobile-page-01.jpg`: the board becomes a plain list with day chips, which is the right call. The four flyers become nearly full-screen each; Wing Wednesday is mostly navy field and Crab Cake Friday mostly cream field, and the tilted corners touch the right edge of the screen.

### Kids (`kids/`)
- `desktop-fold.jpg`: stencil line sits below the headline here and above it everywhere else. Eight elements use `border-radius:16px`; the recorded rule is 4px or less.
- `desktop-page-01.jpg`: hero copy says "tap the three eaglets below"; the three cards are text only with a "Tap to salute" label, on a mostly empty navy panel. The promise is not kept.
- `mobile-fold.jpg`: headline wraps to three lines at 64px and the eaglet is cut by the bottom bar.

### Shop (`shop/`)
- `desktop-fold.jpg`: 92px stencil headline in three lines over printed tees whose own lettering shows through.
- `desktop-page-01.jpg`: each of eight cards has a red 26px "Price TBD", five bordered size boxes that look selectable (they are `<span>`s), and a `<button data-cta>` reading "Coming soon" with `cursor:pointer` and no handler in `site.js`. Cards use `border-radius:6px`.

### Private parties (`private-parties/`)
- `desktop-fold.jpg`: `z-club.jpg` is a rendering of a gilt lounge with "OFFICERS' CLUB / PRIVATE EVENTS" on the wall and a framed "General Eagle" portrait. The copy beside it says "The Officers' Club is our private room on the second floor" and the alt text describes it as the room. No caption. A cream card with the wings logo is pasted over the sofa.
- `mobile-fold.jpg`, `tablet-fold.jpg`: the picture's own lettering sits behind the text. "THE OFFICERS'" runs over the gold "OFFICERS' CLUB", the mono line runs into the laurel, and body copy crosses "PRIVATE EVENTS".

### History (`history/`)
- `desktop-fold.jpg`: 1942 B-26 over the clouds in greyscale, gold stencil over Anton. This is the "been around" the owner asked for, done with evidence.
- `desktop-page-01.jpg`: three tilted Library of Congress prints with credit; year tags reuse the plate device with meaning.

### Privacy and Terms
Clean single column, consistent header and footer. Footer type is very small on desktop.

## Next action per page

| Page | Clear next action? |
| --- | --- |
| Home | Yes on desktop (menu, call). On a phone the menu button is behind the bar at the fold. Directions are only at the bottom of 21 screens. |
| Menu | Call for carry-out is stated in the hero. Jumping to a category is not possible after the hero on a phone. |
| Events | Board first, then flyers; "Call" for game day. Clear. |
| Kids | No action beyond reading; the salute game is the action and it under-delivers. |
| Shop | None that works. Eight buttons that do nothing. |
| Private parties | "Request a date" is clear. The form sends nothing yet (on the punch list). |
| History | Two buttons at the end. Clear. |

## Motion and interaction, from code

Passes: opening sequence never auto-plays under reduced motion; fly-by, snow and split-flap animation are all off under reduced motion; focus outline is 3px gold with offset; skip link present; Escape and a 44px button end the opening; fly-by library loads only when its lane nears the screen; board has an accessible label and a plain-list fallback.

| Before | After | Why |
| --- | --- | --- |
| No `:active` rule anywhere in `site.css` | `.b:active,.kids-cue:active,[data-cadet]:active{transform:scale(.97);transition:transform .12s ease-out}` | A press must answer at once; on a phone this is the only feedback there is. |
| `a:hover{opacity:.85}`, `.b:hover` lift and colour swap, `.sc-i:hover` tee lift, all ungated | Wrap hover rules in `@media (hover:hover) and (pointer:fine)`; keep `:focus-visible` outside | Touch screens fire hover on tap and the state sticks after the finger lifts. |
| `store` uses `sessionStorage` for `ls-intro` (site.js line 15) | `localStorage`, with the "Replay the flight in" link unchanged | The opening now replays in every new tab or session; it should play once per device. |
| Opening runs `DUR=18.65s` plus a 3.6s clip, after `Promise.race([ready, wait(5000)])` on black | Auto-play a cut of 8s or less; keep the full flight for Replay; show the first still at once instead of black | Up to 27s before a local sees a phone number is too long for a bar site on mobile data. |
| Skip is a 1px-outlined mono button, top right | Solid 48px button, lower right on phones, labelled "Skip" | The most used control in the sequence should be the easiest to hit with a thumb. |
| Opening overlay is `role="dialog"` with no `aria-modal` and no focus moved into it | Add `aria-modal="true"`, move focus to Skip, return focus to the page on end | Keyboard and screen-reader users are otherwise behind an overlay they cannot see. |
| `.sc-ph{animation:sc-float 6s ease-in-out infinite}` on every Supply Co. tee | Remove the idle float; keep the hover lift | A slow endless bob (about one cycle per 6s) is the kind of motion that reads as uneasy and adds nothing. |
| `html{scroll-behavior:smooth}` with no reduced-motion override | `@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}` | Anchor jumps down a 24-screen menu are large movements. |
| Board filter redraws every tile and re-runs the flap on all rows | Flap only the rows that change | Motion should show what changed, not restart the whole object. |
| `<button data-cta>Coming soon</button>` with `cursor:pointer`, no handler (8 times) | Plain text line, or one notice above the grid | A control that looks pressable and does nothing breaks trust in the others. |

## Weakest three screens

1. `private-parties/mobile-fold.jpg`: headline and body copy collide with lettering inside a generated picture of a room that is far more upscale than the bar.
2. `menu/mobile-page-01.jpg` (and `mobile-page-02.jpg`): section titles cut through; hero stencil and chips lose contrast over the food.
3. `shop/desktop-page-01.jpg`: eight cards of red "Price TBD", selectable-looking size boxes and dead buttons.

Close behind: `happenings/mobile-page-01.jpg` (oversized, half-empty flyers) and `kids/desktop-page-01.jpg` (empty salute panel).

## Strongest three screens

1. `index/desktop-fold.jpg`: the eagle at the bar with one headline and one button.
2. `history/desktop-fold.jpg`: the 1942 archive hero.
3. `menu/desktop-page-01.jpg`: the menu cards, with `happenings/desktop-page-01.jpg` (the split-flap board) level with it.

## Findings, ranked by how much each fix would raise the score

1. **P1, Private parties, `private-parties/mobile-fold.jpg` and `tablet-fold.jpg`.** Hero text overlaps the gold lettering baked into `z-club.jpg` at 390 and 768. Fix: below 1021px stack the picture above the text as the home hero does, cropped to the bar side of the image.
2. **P1, Private parties and Events, `private-parties/desktop-fold.jpg`, `happenings/desktop-fold.jpg`.** A rendered five-star lounge and what appear to be generated guests are shown, uncaptioned, as the bar's own room and crowd, against the recorded rule and the "never upscale" brief; not on the punch list. Fix: use the bar's own photographs, or replace with the eagle illustration that nobody can mistake for a photo.
3. **P1, Menu, `menu/mobile-page-01.jpg`.** Banner titles wrap at 88px and the second line is sliced by the card. Fix: on phones set the title to one line (about 56px) or remove the `bottom:-22px` offset.
4. **P1, Home, source `js/site.js` `intro()`.** A 22-second opening, after up to 5 seconds of black, replays every session with a small outlined Skip. Fix: once per device, 8 seconds or less on auto-play, a solid Skip in thumb reach. Owner's choice: the sequence itself; its length and replay rule are execution.
5. **P1, all pages, source `css/site.css`.** No press state anywhere and hover effects fire on touch. Fix: add `:active` scale 0.97 and gate hover behind `(hover:hover) and (pointer:fine)`.
6. **P1, Menu, `menu/mobile-page-02.jpg`.** 24 phone screens with category chips only in the hero. Fix: a sticky, sideways-scrolling chip row under the header on phones.
7. **P2, Home, `index/desktop-page-02.jpg` and `-03.jpg`.** 41 type sizes, 21 resting shadows and about ten surfaces in 13 screens. Fix: cut the scale to eight sizes and keep shadows on plates only. Owner's choice: the classic materials and waypoint plates; the type scale and shadow count are execution.
8. **P2, Shop, `shop/desktop-page-01.jpg`.** Eight dead "Coming soon" buttons, bordered size boxes that look selectable, red "Price TBD" as the loudest item on each card. Fix: one notice above the grid, sizes as plain text, price line in grey. Owner's choice: preview mode and the "Price TBD" wording.
9. **P2, Events, `happenings/mobile-page-01.jpg`.** Flyers fill a screen each with empty fields and touch the screen edge. Fix: a two-up grid or snap row at about 60% width with tilt of 1 degree or less and 16px inset.
10. **P2, Kids, `kids/desktop-page-01.jpg`, `kids/mobile-fold.jpg`.** 16px corners, "three eaglets" promised but text-only cards, lead-in order reversed. Fix: 4px corners, stencil line above the headline, and say "three cadets" until eaglet drawings exist.
11. **P2, Menu, `menu/mobile-page-01.jpg` first tile.** Gold stencil and cream outline chips sit over light food. Fix: carry the navy scrim to about 70% width on phones or fill the chips navy.
12. **P2, Home, `index/mobile-fold.jpg`.** The only hero button is behind the bottom bar and the bar has no Directions. Fix: cap the phone hero at the visible height minus the bar, and consider Directions in place of Specials (owner's choice on the bar's contents).

## Three things to protect

1. The home hero: eagle at the bar, one stencil lead-in, one Anton headline, one button.
2. The History page and its Library of Congress photographs with honest captions. It is the proof of "been around"; extend this honesty to the rooms.
3. The working aviation devices: the split-flap flight schedule, fuel prices, runway 15/33 and the menu's section names. They are the idea; the textures are not.

## Follow-ups outside this review

- Confirm the origin of the four `p-*.jpg` people photographs and record it in `assets-src/`.
- Replacing room and people pictures or drawing eaglets for the salute cards would mean paid generation or a shoot; both need Brandon's approval of the cost first.
