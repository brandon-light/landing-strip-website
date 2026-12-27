# Design Council review, second run: The Landing Strip Bar & Grill

Reviewed 27 December 2026 against commit `f7f0ed6`. Read-only: no repository file changed, nothing spent, nothing sent, no browser opened, no network request.

- Source read: `/Users/igx/Documents/landing-strip-1acaaa2/site` (`css/site.css`, `js/site.js`, the nine page files; `_mock-*` ignored) and the owner's decisions in `/Users/igx/Documents/landing-strip-1acaaa2/CLAUDE.md`.
- Screenshots read: every file for index, menu, happenings, kids, private-parties and history at 1440, 768 and 390; every shop file except `tablet-fold.jpg` and `tablet-page-02.jpg`; for privacy and terms the desktop fold and one phone sheet each. Folder: `/private/tmp/claude-501/s/174919039710/scratchpad/review2/shots/<page>/`.
- Inspector measurements read: all nine `<page>.txt` files and `lint.txt`.
- Skills: `design-council:design-council`, `apple-design` and `emil-design-eng` all loaded. None failed.
- Scale: top agency work. 7 is good professional work, 8 is award shortlist. Same structure as the first report (`docs/reviews/2026-12-27/design-council.md`), scored on what is there now.
- Each finding is marked **craft fault** or **owner's choice**. Stencil markings, the split-flap board, WPT plates with rivets on the steel photo, the opening sequence, four typefaces, the classic materials and the board staying as it is are recorded owner decisions and are not counted as faults.

## Limits of this review

- The opening sequence, hover, press and scroll motion were judged from code only. Nothing was played.
- The page sheets are samples, not every screen. On the home page at 390 the sheets stop at "What the guests say"; the flight board, rooms, Supply Co., Built and flown, hours and footer on a phone were judged from the 768 sheets and the source.
- The inspector reports one broken picture on the home page (`_mock-ph/g01.webp`). That folder is a localhost-only placeholder which the review copy did not contain, so I could not tell what a visitor to the preview sees in the Pilots' Bar frame.
- I did not confirm which food photographs are the bar's own and which are generated. `assets-src/generated/` holds food and drink folders, and the punch list (line 19) still says the room and crowd pictures have no recorded source.
- Contrast was judged by eye from screenshots, not measured, apart from the inspector's own flags.
- The private party form was not submitted; the source shows `<form novalidate>` with no action (`private-parties.html` line 75).

## Scores

| Area | Now | Earlier | Reason |
| --- | --- | --- | --- |
| Design | 6.6 | 6.0 | The three broken phone layouts are fixed and the type scale is under control. Still held back by lead-ins that vanish over light food on desktop, phone flyers, a kids page outside the system and a gilt room picture. |
| Usability | 7.0 | 6.0 | Press states, a category row that stays with you on the phone menu, open-or-closed on the first phone screen, the opening once a month, no dead buttons. Hover still fires on touch, the first visit is still about 22 seconds, and the party form sends nothing. |
| Creativity | 7.5 | 7.5 | The concept is unchanged and still the site's best asset. The split-flap "Open now" on the phone home page is a good addition in the same language. |
| Content | 6.8 | 6.5 | The shop now says plainly that it is a preview and that the people are mock-ups. The room and crowd pictures are still uncaptioned and nine prices are still "Price TBD". |

Mean of the four: 7.0 (earlier 6.5).

### Panel scores (1 to 5)

| Lens | Now | Earlier | Verdict |
| --- | --- | --- | --- |
| Ive, material truth | 2.5 | 2.5 | Nothing changed here. The real things (Library of Congress prints, the aircraft skin) are still superb and the gilt lounge render and the uncaptioned crowd still undo them. |
| Rams, economy | 2.5 | 2.0 | The type scale fell from 41 sizes to 13 on the home page (nine in the scale plus sign-sized exceptions), eight dead buttons and the fake size boxes are gone. 21 resting shadows and about ten surfaces remain on the home page. |
| Hadid, flow | 4.0 | 3.5 | The phone menu now has a way through, the phone hero ends above the bar, and Private parties reshapes properly at 390 and 768. Inner pages still drop the route. |
| Ingels, delight | 4.5 | 4.5 | Unchanged and strong. |
| Norman, clarity | 3.5 | 3.0 | Buttons answer a press and nothing looks pressable that is not. Sticky hover on touch, an outlined Skip and a form that does not send still teach the wrong thing. |

## What changed since the first report (verified)

Each item was checked in a screenshot or in the source.

1. **Private parties hero on phone and tablet.** The picture now sits above the words; nothing crosses the lettering in the picture (`private-parties/mobile-fold.jpg`, `tablet-fold.jpg`).
2. **Menu banners.** All five section names sit on one line, fully on their photographs, at 390, 768 and 1440 (`menu/mobile-page-01.jpg`, `mobile-page-02.jpg`).
3. **Phone menu navigation.** A dark category row stays at the top of the screen while you scroll and marks the current section in gold (`menu/mobile-page-01.jpg`, `tablet-page-01.jpg`).
4. **Phone home hero.** "View the menu" is above the bottom bar, and a line reads "Open now · Kitchen until 10 PM · Bar until 2 AM" (`index/mobile-fold.jpg`). `.hx` on phones is now sized from the screen height (`site.css`, `--hxh`).
5. **Press states.** `a.b:active, button.b:active, .mb a:active` scale to 0.98 (`site.css` line 480), off under reduced motion.
6. **Opening sequence.** Plays once per device and again after 30 days (`site.js` lines 17 to 25), never on a link to a section, `aria-modal="true"` and focus moved to Skip (lines 518 and 610), clips skipped on data saver or slow connections.
7. **Shop.** The eight "Coming soon" buttons and the bordered size boxes are gone (no `data-cta` left in `shop.html`); sizes are plain text; one tan notice under the header; "These are design mock-ups, not photos of real guests" under the two people pictures (`shop/desktop-page-01.jpg`).
8. **Kids.** Corners are 4px or less everywhere on the site (no radius above 4px in `site.css` or the pages); the hero copy says "three cadets", matching the cards.
9. **Type scale.** Home page: 13 sizes in use (14, 16, 20, 23, 26, 29, 36, 44, 48, 68, 96, 150, 244) against 41 before. Small data lines are in Barlow; the typewriter face is left only on the flight schedule and the opening.
10. **Home tablet hero.** The picture is above the words, so the "Upcoming events" link no longer crosses the beer glass (`index/tablet-fold.jpg`).
11. **Footer.** Photo credits are in the navy band on Home and History (`history/desktop-page-02.jpg`).

Not changed, checked: hover rules are still ungated; `html{scroll-behavior:smooth}` has no reduced-motion override; the Supply Co. tees still bob forever; the opening is still 18.65 seconds plus a 3.6 second clip after up to 5 seconds of black; the room and crowd pictures are still uncaptioned.

## One idea, first screen to footer

"You are flying in to refuel" still holds on the home page and in the menu's section names, and History still carries it best because everything on it is real. Three pages still leave it:

- **Kids** is a flat sky-blue page with outlined white cards. It is tidier than before and still reads as a different site.
- **Private parties** is a gilt five-star lounge, against "plain and friendly, never upscale".
- **Shop** is clearer than before and still a preview with eight prices missing.

## Tensions named

- **Rams against Ingels.** Unchanged: the plates, tape and tilted prints are the character (owner's choice). The count per screen is what is left to tune.
- **Ive against the brief.** "Been around" is honest on History and dishonest on Private parties. The shop now shows the honest way to handle a generated picture: a caption that says so.
- **Hadid against Norman.** Resolved on repeat visits by the 30-day rule. Open on the first visit: a new guest on a phone still waits about 22 seconds, or finds a small outlined Skip.

## Page notes

### Home
- `index/desktop-fold.jpg`: still the best screen on the site. "Replay the flight in" is 14px at 72% cream over the picture and is still hard to find. Craft fault, small.
- `index/desktop-page-01.jpg` to `-03.jpg`: about ten surfaces in 13 screens (dark hero, steel plates, greyscale propeller, blueprint card, tilted prints, snow panel, cream price panel, riveted plate, leather, hangar painting). Owner's choice. 21 shadows at rest, where the recorded rule is "shadows only on the floating cards and plates": the blueprint cards and plates qualify, the photo and panel shadows are worth a pass. Craft fault, small.
- `index/mobile-page-01.jpg`: the price rows wrap badly at 390. "DRINKS, ALL DAY" breaks into three lines beside "2 FOR $1" and "CRAB CAKE + 2 SIDES · all day" into four. Craft fault. The WPT 01 plate wraps to two lines on each side; the other plates fit. Craft fault, small.
- `index/mobile-fold.jpg`: the paragraph under the links is cut by the bottom bar. Acceptable; the buttons are clear.
- The phone bar is Menu, Specials, Events, Hours, Call. No Directions, though "Hours" lands on the hours and map with Get directions above the map. Owner's choice.

### Menu
- `menu/desktop-fold.jpg`: "Cleared for seconds" in gold runs off the navy field onto the fries; "SECONDS" loses contrast. Same at 768 and 390, where "FOR" sits on the fries. Craft fault.
- `menu/desktop-page-01.jpg`, `desktop-page-02.jpg`: on desktop the gold stencil lead-in of each banner sits on the light part of the photograph. "STARTERS" over the cheese dip and "SOUPS & SALADS" over the cream soup are close to unreadable. At 390 the scrim reaches them and they read well. Craft fault.
- `menu/mobile-fold.jpg`: the "Entrées" and "Happy hour" chips are cream outlines over the white plate. Craft fault, small; the sticky row now does the same job.
- `menu/desktop-page-02.jpg`, `tablet-page-02.jpg`: the menu cards remain the strongest working screens. Two-part prices sit on two short lines and never wrap.
- Inspector: 124px left margin against 164px right at 1440 on this page. Craft fault, small.

### Events
- `happenings/desktop-fold.jpg`: guests dancing to a band, uncaptioned, no credit in the footer. Same for the band, game-day and family pictures further down. Craft fault against the owner's own rule (punch list line 19 already records it).
- `happenings/desktop-page-01.jpg`: the black board is still a convincing object. Black here and grey on Home is the owner's choice.
- `happenings/mobile-page-01.jpg`: unchanged. Each flyer fills a phone screen; Wing Wednesday is mostly empty navy, Crab Cake Friday mostly empty cream, and the tilted corners and red date tags touch the right edge. Craft fault.

### Kids
- `kids/desktop-fold.jpg`: a small red line above the headline ("Kids menu · Every pilot earns sticker wings") and the stencil line below it. Every other page puts the stencil lead-in above the headline. Craft fault.
- `kids/desktop-page-01.jpg`: "Earn your junior wings" is three text boxes on a navy field with a small "Try it: tap each cadet" label butted against the headline. The game is the page's only action and it still looks unfinished. Craft fault; drawings of three eaglets would need paid generation.
- `kids/mobile-fold.jpg`: the eaglet is cut at the chest by the bottom bar. Craft fault, small.

### Shop
- `shop/desktop-fold.jpg`: the stencil name still sits on printed tees whose own lettering shows through the navy wash. Craft fault, small.
- `shop/desktop-page-01.jpg`: cards are clean. "Price TBD" in red at 26px is still the loudest thing on each of eight cards. The wording is the owner's choice; making an absence the loudest item is a craft fault.

### Private parties
- `private-parties/desktop-fold.jpg`: the render of a gilt lounge with "OFFICERS' CLUB · PRIVATE EVENTS" on the wall and a "General Eagle" portrait is still presented as the room, uncaptioned, with a cream logo card pasted over the sofa. Owner's choice for the leather look; presenting a render as the room is a craft fault against the owner's own rule.
- `private-parties/desktop-page-01.jpg`: four columns each carry a small label above a heading ("The room", "The occasions", "The table", "The price") and one heading is "PRICE TBD". The form is clear and well labelled.

### History
- `history/desktop-fold.jpg`, `desktop-page-01.jpg`: unchanged and still the model for the rest of the site.
- `history/mobile-page-01.jpg`: the sentence "People around here give directions by it." and the timeline text run over the eagle's jacket and fur on a phone. Craft fault, small.

### Privacy and Terms
Clean single column at a readable 20px, consistent header and footer. Nothing to fix.

## Next action per page

| Page | Clear next action? |
| --- | --- |
| Home | Yes at every width. |
| Menu | Yes. Call for carry-out in the hero; category jump always in reach on a phone. |
| Events | Yes. Board, flyers, call for game day. |
| Kids | Still only the salute game, which under-delivers. |
| Shop | None, on purpose, and now stated honestly. |
| Private parties | "Request a date" is clear. The form still sends nothing. |
| History | Two buttons at the end. Clear. |

## Motion and interaction, from code

Passes: opening never auto-plays under reduced motion and plays once in 30 days; never on a section link; focus moves to Skip and the overlay is modal; Escape ends it; press states on buttons and the phone bar; fly-by, snow, split-flap and tee float all stop under reduced motion; section links settle instantly (`site.js` line 376).

| Before | After | Why |
| --- | --- | --- |
| `a:hover{opacity:.85}` (line 14), `.b` lift and colour swap (155 to 161), `.tl:hover` (168 to 171), `.sc-i:hover` tee lift (348), all outside any media query | Wrap the hover half of each rule in `@media (hover:hover) and (pointer:fine)`; leave `:focus-visible` outside | Touch screens fire hover on tap and the lifted, red state stays after the finger leaves. |
| `.intro .skip{background:transparent;border:1px solid rgba(245,238,220,.6)}` (line 100) | Solid cream button with navy text, 48px tall, lower right on phones | The most used control in the sequence should be the easiest to see and hit. |
| `Promise.race([ready, wait(5000)])` on a black stage (`site.js` lines 673, 682) | Show the first still at once and start the clock when it has loaded | Up to five seconds of black reads as a broken page. |
| `end()` removes the overlay and does not move focus (`site.js` line 608) | Send focus to the skip link or the page heading on end | The focused Skip button is deleted, so keyboard focus is lost. |
| `.sc-ph{animation:sc-float 6s ease-in-out infinite}` (line 346) | Remove the idle float; keep the hover lift | A slow endless bob adds nothing and reads as uneasy. |
| `html{scroll-behavior:smooth}` (line 45), no override | `@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}` | Plain anchor jumps on the long menu are large movements. |
| `:active` covers `.b` and the phone bar only | Add the menu chips, `[data-cadet]`, `.kids-cue`, `.fu-days button`, `.rm-l button` | Every pressable thing should answer the same way. |
| Opening auto-plays 18.65s plus a 3.6s clip (`site.js` line 607) | Owner's choice. If he agrees: auto-play a cut of about 8 seconds and keep the full flight for Replay | A first-time guest on a phone wants the menu or the number. |

## Weakest three screens

1. `happenings/mobile-page-01.jpg`: screen-high, half-empty flyers touching the edge.
2. `private-parties/desktop-fold.jpg`: a rendered five-star room shown as the bar's own, with a logo card pasted on it.
3. `kids/desktop-page-01.jpg`: the salute panel.

Close behind: `menu/desktop-page-01.jpg` (the "STARTERS" lead-in lost in the cheese dip) and the price rows in `index/mobile-page-01.jpg`.

## Strongest three screens

1. `index/desktop-fold.jpg`: the eagle at the bar.
2. `history/desktop-fold.jpg`: the 1942 archive hero.
3. `menu/mobile-page-01.jpg`: the phone menu with its category row, a weakest screen last time.

## Findings, ranked by how much each fix would raise the score

1. **Room and crowd pictures shown as the bar's own.** `private-parties/desktop-fold.jpg`, `happenings/desktop-fold.jpg`, `happenings.html` lines 46, 100, 125, 137, `index.html` lines 182 and 183. No caption, no credit, no source record. Craft fault against the owner's rule; the gilt look itself is the owner's choice. Fix without new pictures: a plain caption as on the shop page. Full fix: the bar's own photographs.
2. **Hover fires on touch.** `site.css` lines 14, 155 to 171, 348. Craft fault.
3. **Gold stencil lead-ins lose contrast over light food on desktop.** `menu/desktop-fold.jpg`, `desktop-page-01.jpg`, `desktop-page-02.jpg`; `menu.html` lines 51, 88, 126. Craft fault. Fix: carry the navy scrim under the lead-in, or set the lead-in cream on the photo.
4. **Phone flyers.** `happenings/mobile-page-01.jpg`. Craft fault. Fix: two-up grid or a snap row at about 60% width, tilt of 1 degree or less, 16px inset.
5. **First visit to the opening.** Up to 5s of black, an outlined Skip, focus lost on end (`site.js` lines 608, 673; `site.css` line 100). Craft fault. The 22-second length is the owner's choice.
6. **Kids page outside the headline pattern and an unfinished salute game.** `kids/desktop-fold.jpg`, `desktop-page-01.jpg`; `kids.html` line 53. Craft fault; eaglet drawings cost money.
7. **Price rows and WPT 01 wrap at 390.** `index/mobile-page-01.jpg`. Craft fault.
8. **"Price TBD" as the loudest item, nine times.** `shop.html` (8), `private-parties.html` (1). Wording is the owner's choice; the red 26px weight is a craft fault. Real prices from the bar would do more than any styling.
9. **Private party form sends nothing.** `private-parties.html` line 75. Craft fault, already on the punch list.
10. **Home page: 21 resting shadows, about ten surfaces.** `index.txt`. Surfaces are the owner's choice; shadows beyond "floating cards and plates" are a craft fault.
11. **Small items.** Idle tee float; smooth scroll under reduced motion; timeline text over the eagle on a phone (`history/mobile-page-01.jpg`); faint "Replay the flight in"; menu margins 124px against 164px; shop headline over printed tees. All craft faults.

## Path to 8

### (a) Craft fixes that keep every owner's choice

1. Caption the room and crowd pictures plainly (one line each, shop-page style) and add them to the footer credits.
2. Gate every hover rule behind `(hover:hover) and (pointer:fine)`; extend `:active` to chips, cadet cards and day buttons.
3. Put a scrim or cream type under the menu's gold lead-ins on desktop, and keep "Cleared for seconds" on the navy field.
4. Rebuild the phone flyer wall as a two-up grid or snap row.
5. Opening: first still at once, a solid Skip in thumb reach, focus returned on end. Length untouched.
6. Kids: stencil lead-in above the headline, drop the small red line, give the salute cards a picture or at least a wings badge that fills in when tapped.
7. Phone price rows: name on one line, note below it, tiles to the right; shorten the WPT 01 line.
8. "Price TBD" in grey at body size; wire the party form to Netlify Forms.
9. Trim shadows to plates and floating cards; remove the tee float; reduced-motion scroll; phone scrim on the History timeline.

Estimate after (a) alone: Design 7.2, Usability 7.7, Creativity 7.5, Content 7.0, mean about **7.4**. That is solid professional work, not a shortlist.

### (b) Changes that need the owner to give something up

1. **The generated rooms and crowd.** Replace the gilt Officers' Club render and the four people pictures with photographs taken in the bar. He gives up the glamorous room picture. This is the largest single step, worth about 0.3 on Design and 0.5 on Content, and moves Ive from 2.5 to about 4.
2. **Fewer materials per page.** Keep steel for the WPT plates, the board and one feature panel; move the reviews, Supply Co. and Built and flown panels to cream or navy. He gives up steel as the default panel. Worth about 0.3 on Design.
3. **A shorter automatic opening.** About 8 seconds on first visit, full flight on Replay. He gives up the full film as the first impression. Worth about 0.2 on Usability.
4. **Kids and Private parties brought into the home page's language** (navy, cream, blueprint, one real photograph each) in place of sky blue and gilt leather. He gives up two themed pages.
5. **Real prices or no price line.** Nine "Price TBD" labels come off when the bar supplies prices, or the price line is hidden until it does. He gives up the visible placeholder.

With (a) and items 1 to 3 of (b), my estimate is Design 7.8, Usability 8.0, Creativity 7.8, Content 7.8: about 7.9, which is the "around 8" target. Items 4 and 5 are what would make it safe.

## Three things to protect

1. The home hero: eagle at the bar, one stencil lead-in, one Anton headline, one button.
2. The History page and its credited Library of Congress photographs.
3. The working aviation devices: the flight schedule, the price tiles, runway 15/33, the menu's section names, and now the phone menu's category row.

## Follow-ups outside this review

- Record the source of `z-club` and the four `p-*` pictures in `assets-src/generated/SOURCES.md` (punch list line 19).
- Eaglet drawings for the salute cards and any new room photographs made by generation need Brandon's approval of the cost first.
