# UX critique and web review: The Landing Strip Bar & Grill

Reviewed 27 December 2026 (a Sunday). Read-only: no file in the repository was changed, nothing was sent or published, nothing was spent.

## How this was done

- Skills followed: `website-design:web-review`, `design-skills:design-critique`, `vectorlab-ux-skills:ux-audit`.
- Skipped parts, as instructed:
  - web-review's optional comparison with real sites through UXKIN was not run (the connector needs the owner's sign-in; another reviewer has a UXKIN report).
  - ux-audit: there is no `.ux-profile.md` in the project, so "profile missing, catalog defaults" applies. The catalog default (a Stripe-like look) does not fit a bar; the project's own `CLAUDE.md` was used as the governing profile. Its "fix in the same turn" step was not done because this is a review only.
- Read first: `/Users/igx/Documents/landing-strip-1acaaa2/CLAUDE.md` (owner's decisions) and `/Users/igx/Documents/landing-strip-1acaaa2/docs/go-live-punch-list.md` (known open items, not repeated here as discoveries).
- Seen for real: the inspector's screenshots in `/private/tmp/claude-501/s/174919039710/scratchpad/review/shots/` (all nine page folders opened; every phone, desktop and tablet page strip for index, menu, events, kids, shop, private parties and history; the legal pages on phone and desktop. A few `*-fold.jpg` files that only repeat the first tile of the page strip were not opened separately).
- My own headless checks against the review copy (throwaway Chrome profile, never the shared browser), saved under `/private/tmp/claude-501/s/174919039710/scratchpad/review/uxweb/`:
  - `measure.json`: page lengths, anchor positions, tap-target sizes at 390x844 and 1440x900.
  - `mont/`: full-page strips per page, phone and desktop.
  - `states/`: hamburger open, form errors, form "sent" state, cross-page anchor landings, date simulations (Christmas Eve, Christmas Day, 26 Dec 1 AM, New Year's Eve, a Monday morning in January, a Saturday), first screen at 390x664 and 360x640. Results in `states/log.json`.
- Not seen running: the opening sequence. It is switched off in the review copy, so its cost is judged from `site/js/site.js` only.
- Passed outright: no horizontal scrolling on any of the nine pages at 320, 375, 390, 768, 1280 and 1440 px; no console errors on any page; logical tab order with a skip link and a visible focus ring.

Paths below: `SRC` = `/Users/igx/Documents/landing-strip-1acaaa2/site`, `SHOTS` = `/private/tmp/claude-501/s/174919039710/scratchpad/review/shots`, `MINE` = `/private/tmp/claude-501/s/174919039710/scratchpad/review/uxweb`.

## Scores (against top agency work; 7 = good professional, 8 = award shortlist)

| Area | Score | Why |
|---|---|---|
| Design | 7 | A distinct, consistent art direction (eagle, stencil, Anton, real archive photos) carried across nine pages, pulled down by visible finish faults: menu banner headlines cropped through the letters, text running over lettering inside the private-parties picture, and a phone first screen cut by the bottom bar. |
| Usability | 6 | The five core jobs are one tap from the phone bottom bar and the live status works, but the first screen hides open/closed, the opening sequence taxes every new session, the Hours link overshoots from every page but home, the menu is 24 phone screens with no in-page navigation, and there are dead buttons and no 404 page. |
| Creativity | 8 | The split-flap flight schedule, the fuel-price deals sign, the eagle as host and the 1942 Glenn L. Martin photographs make a local bar site nobody would mistake for a template. |
| Content | 7 | The full real menu with prices, weekly specials, live "tonight" and honest notices are strong; eight "Price TBD", several "coming soon" promises, a happy hour with no offer stated and a muddled New Year's Eve listing hold it back. |

## Task table (phone, 390x844, starting on the home page with the opening sequence already seen)

"Screens" means screens of scrolling. Positions are from `MINE/measure.json`.

| Job | Taps | Screens | Obstacle |
|---|---|---|---|
| 1. Open now, and until when | 0 | 0.3 (0.6 in a real iPhone Safari viewport of 664 px) | The "OPEN NOW / Kitchen until 10 PM · Bar until 2 AM" strip starts at y = 928 to 950, below the first screen and under the fixed bar. The other route, the "Hours" tab (1 tap), shows the weekly table with today marked but no open/closed state. |
| 2. Call the bar | 1 | 0 | Red "Call" in the bottom bar, always on screen. Covered for about 22 s by the opening sequence on a first visit. Between 721 and 1020 px wide (tablets) there is no bar and Call sits inside the hamburger (2 taps). |
| 3. Get directions | 2 | about 1 | "Hours" tab, then scroll past the hours plate and the map to "Get directions" (button at 20.1 screens, hours at 19.2). No directions entry in the bottom bar or the hamburger; the footer link is 32 px tall. |
| 4a. See the menu | 1 | 0 | None. Bottom bar "Menu". |
| 4b. This week's specials | 1, or 0 | 0, or 1.5 | Bottom bar "Specials" lands correctly on `menu.html#specials`; also the first section on home. |
| 4c. Today's deal | 0 | 3.8 (6.2 to the deals board) | No tap route names deals. Menu then the "Happy hour" chip (2 taps) lands on a list with no "today" marker, under a heading that says when happy hour is but not what it is. |
| 5. Tonight and this week | 1 | 0.75 | "Events" opens a page headed "Flight plan"; the schedule starts three quarters of a screen down, today's rows in red. On home, "tonight" is 3.8 screens down and the schedule 12.2. |

Other jobs:

| Job | Taps | Screens | Obstacle |
|---|---|---|---|
| Plan a private party | 2 (hamburger, Private Parties) | 2.8 to the form, or 1 more tap on "Request a date" | Hero text collides with lettering in the picture on phone and tablet. The form sends nothing (known). |
| Find the kids menu | 2 (Menu, "Kids" chip) | 0 | Works and opens the folded kids list. Not in the header, hamburger or bottom bar; the separate kids page is only linked from the footer and the events page. Prices match between the two (checked). |
| Shop, and that it is not selling yet | 2 (hamburger, Shop) | 0 | The tan notice at the top ("Look here, buy at the bar...") makes it clear. Below it, eight live "Coming soon" buttons and size chips still look tappable. |

Desktop (1440): the same routes through the header, which stays on screen. The phone number is always visible. The open-now strip starts at 0.97 of a screen, so it only peeks at the fold. Home is 13 screens, the menu 12.3.

## Findings, ranked by how much fixing each would raise the score

Severity: P0 blocks launch, P1 fix before launch, P2 can wait. No P0 was found beyond the punch list's own items.

### 1. P1 · Home, phone · The first screen does not answer "are they open?" and the bar cuts the headline
- Evidence: `MINE/states/m-fold-390x664.jpg` (real Safari viewport: header, eagle, and "STATION." sliced by the bottom bar; no status, no paragraph, no button). `SHOTS/index/mobile-fold.jpg` (844 px tall: "View the menu" half under the bar, status not visible). Measured: headline 450 to 617, bar top at 606, open-now strip 950 to 1015.
- Why it matters: this is job 1 for a local and the site already knows the answer (visibility of system status).
- Fix: at 720 px and under, shorten the hero (`.hx{min-height:980px}` with the picture at 56% of it and the text pushed to the bottom, `SRC/css/site.css` line 324) and move the `.hx-strip` open-now row directly under the headline, ahead of the paragraph, so status and one button clear the bar at 664 px.

### 2. P1 · Home · The opening sequence costs every new session about 22 seconds (owner's choice that it exists; the costs below are not recorded decisions)
- From code only (`SRC/js/site.js` lines 468 to 640; not seen running):
  - Length: 14.6 s + 4.05 s = 18.65 s, plus 3.6 s when the city clip is ready, so about 22 s; before that, up to 5 s on black while pictures and two videos load (line 619 to 621).
  - It returns in every new tab or session: the "seen" flag is in session storage (lines 15 and 558). A regular who opens the site each Friday watches it, or has to find Skip, every time.
  - It covers the Call bar: overlay `z-index:100` (`css/site.css` line 61) over the bar's `z-index:30` (line 45), and scrolling is locked.
  - It also fires when the visitor tapped "Hours" on another page: line 638 has no check for a `#section` in the address.
  - It preloads `video/baltimore-1080.mp4` (3.6 MB) and `video/landing-1080.mp4` (2.5 MB) on a phone connection.
  - Good: "Skip to landing" and Escape exist, reduced motion is honoured, data-saver skips the videos.
- Fix: remember it per device (local storage, for example 30 days); never play when the address carries a section other than `#replay` or the visitor came from another page of the site; print the phone number and the open-now line on the overlay; keep "Replay the flight in".

### 3. P1 · Every page except home · "Hours" lands past the hours
- Evidence: `MINE/states/m-hours-from-events.jpg` and `MINE/states/m-hours-landing.jpg`: after tapping "Hours" on another page the phone shows the address block and the footer; the hours plate is 620 px above the screen. On desktop it lands at the very bottom of the page. Reproduced 6 times out of 6 in headless Chromium at 390 and 1440. Same-page "Hours" on home lands correctly, and so does `menu.html#specials`.
- Cause: `html{scroll-behavior:smooth}` (`SRC/css/site.css` line 34) is still animating when `settleHash()` (`SRC/js/site.js` lines 348 to 354) issues an instant jump; with either one switched off the landing is exact (tested both ways).
- Scope: the Hours link is in the header and the phone bottom bar of all eight other pages.
- Fix: in `settleHash()` set the document's scroll behaviour to `auto` before the jump (or drop smooth scrolling for load-time anchors) and re-check after one frame. Confirm on a real iPhone, since Safari may differ.

### 4. P1 · Menu · Section banners crop their own headline
- Evidence: `SHOTS/menu/mobile-page-02.jpg` ("LIGHT LOAD" and "THE HANGAR" with the second line cut in half), `SHOTS/menu/tablet-page-01.jpg` and `SHOTS/menu/tablet-page-02.jpg` ("PRE-FLIGHT", "THE HANGAR", "MAIN RUNWAY", "CO-PILOTS" sliced through the letters), `SHOTS/menu/mobile-page-01.jpg`.
- Cause: `SRC/menu.html` line 81, headline wrapper at `bottom:-22px` inside a 420 px banner with `overflow:hidden`.
- Note: the working source has a CSS block dated 27 December (`.mban-bar`, `.mlab`) that seems aimed at this; it is not in the review copy. Re-check at 390 and 768 once it lands.
- Fix: seat the headline fully inside the banner (the 27 Dec rule), and check two-line names at 390.

### 5. P1 · Menu · 24 phone screens and the section chips exist only at the top
- Evidence: `MINE/measure.json` (20,329 px at 390 wide; Starters at 4.1 screens, Entrées 14.3, Kids 19.3, Happy hour 20.7); chips are plain inline links in the hero, `SRC/menu.html` lines 46 to 53; `MINE/mont/menu-m-1.jpg` to `menu-m-3.jpg`.
- Why it matters: someone looking for the price of a crab cake sandwich scrolls about 12 screens, and from mid-page there is no way to jump or go back up.
- Fix: make the chip row one horizontally scrolling line that sticks to the top of the menu page on phones (the header is not sticky there) and under the header on desktop, with the current section marked. Chips are 40 px tall today; make them 44.

### 6. P1 · Private parties, phone and tablet · Headline runs over lettering inside the picture
- Evidence: `SHOTS/private-parties/mobile-fold.jpg` and `SHOTS/private-parties/tablet-page-01.jpg`: "UPSTAIRS, BY RESERVATION" and the paragraph sit on top of the picture's own "OFFICERS' CLUB / PRIVATE EVENTS" sign and star plaque. Desktop is clean.
- Fix: under 1020 px, shift the picture's focal point so its sign sits clear of the text column, or stack the text on the solid field under the picture.

### 7. P1 · Events and home · New Year's Eve and New Year's Day are muddled
- Evidence: `SHOTS/happenings/tablet-page-01.jpg` and `MINE/states/log.json` ("nye"): Thursday 12/31 lists Thirsty Thursday 11 AM, Live Music 6 PM, DJ Ron 9 PM Upstairs and then "New Year's Eve 8:00 PM" with "DJ Ron" printed in the room column. Friday 1/1 lists Crab Cake Friday and Live Music as an ordinary Friday; nothing says whether New Year's Day hours are normal.
- Cause: `upcoming()` (`SRC/js/site.js` lines 82 to 92) adds dated events on top of the weekly ones and only removes events on closure days.
- Fix: let a dated event replace that day's regular rows (one flag in `data/events.json`), put the room in the room column and the act in the title line, and confirm the 31 December and 1 January hours with the bar (do not invent them).
- Related, P2: closure days are only half handled. Simulated Christmas Day: status "CLOSED, closed all day" but the same card says "Today's deal: Crab Cake Friday, crab cake + 2 sides $20" and the fuel sign says "TODAY · CRAB CAKE FRIDAY". Christmas Eve at 7 PM: "Opens tomorrow" (it did not). 26 December 1 AM: "OPEN NOW, Bar until 2 AM" after a day closed. Those dates have passed, but the same logic runs at the next closure. `paintHours()`, `renderTonight()` and `setupFuel()` should check closures for today and tomorrow.

### 8. P1 · Shop · Dead buttons, and eight "Price TBD" on goods sold at the bar today
- Evidence: `SRC/shop.html` lines 71 to 72 (repeated for all eight products): five bordered size chips, then `<button type="button" data-cta ... cursor: pointer>Coming soon</button>`; no script handles `data-cta`. `SHOTS/shop/mobile-page-01.jpg`.
- Why it matters: a full-width button that does nothing is a false affordance, eight times; the top notice already explains the situation well.
- Fix: replace each button with a plain line ("At the bar, by the host stand"), print sizes as text ("S to 2XL"). "Price TBD" follows the owner's rule (owner's choice), but these are in-store prices the bar already charges: ask for the eight numbers before launch.

### 9. P1 · Whole site · No 404 page
- Evidence: no `404.html` in `SRC/`; `netlify.toml` has headers only, no redirects. A mistyped or old Wix address gets Netlify's stock "Page not found" with no way back. Not on the punch list.
- Fix: add `404.html` with the header, bottom bar and three links (Menu, Hours, Call), and redirect the old Wix paths that people have bookmarked.

### 10. P2 · Home, phone · Directions are the hardest core job
- Evidence: `MINE/measure.json` ("Get directions" at 20.1 screens); `SRC/index.html` lines 238 to 276 (button placed after the map); `MINE/states/m-nav-open.jpg` (hamburger has Menu, Events, Shop, Private Parties, About, Hours, Call and no directions); footer link 32 px tall. The carry-out number in the hours plate is plain text, not a call link (`SRC/index.html` line 260).
- Fix: put the address with "Get directions" above the map, add "Directions" to the hamburger panel, make the carry-out number a `tel:` link, and raise footer links to 44 px.

### 11. P2 · Labels · A few names fight each other (the aviation wording itself is the owner's choice)
- "The Hangar" is the burger section on the menu (`SRC/menu.html`) and also the dining room named on the events board and the rooms section. Rename the burger banner.
- Card says "Tonight · Sunday 12/27" over "Brunch, 10 AM" (`SRC/js/site.js` line 245 to 266; `SHOTS/index/tablet-page-01.jpg`). Say "Today" before 5 PM.
- Menu page: "Happy hour, 11 to 6, Monday to Friday" never says what the happy hour is, and the daily deals (including Sunday's) hang under it with no "today" marker (`SRC/menu.html` lines 178 to 184).
- Nav "Events" opens "Flight plan"; nav "About" opens the history page. The plain section names added on 27 December already solve this on the menu; the same small plain line would help on the events page.

### 12. P2 · Private parties · Form details to fix while it is being wired up (the form sending nothing is known)
- Evidence: `SRC/private-parties.html` lines 70 to 83, `SRC/js/site.js` lines 449 to 463, `MINE/states/m-form-errors.jpg`, `MINE/states/m-form-sent.jpg`, `MINE/states/log.json` ("formErrors", "formSent").
- What is good: clear labels above fields, three specific error lines in red text under the field, focus moves to the first problem, and the result block honestly says "Not sent yet... Please call".
- What to fix: errors appear only on "Send request" and stay until the next press (they should clear as the person types); no `aria-invalid` or link from field to message; no `name` or `autocomplete` on any field (no autofill for name, phone, email); it accepted -5 guests and a party date of 1 January 2020; "Number of guests" is neither required nor marked optional although the copy asks for the head count; "Occasion" is pre-set to "Birthday"; the button is `type="button"`, so Enter does nothing. When it is switched on it needs a real success state and a failure state with the phone number.

### Smaller notes (P2)
- Kids page: eight cards with 16 px corners against the 4 px rule (`SRC/kids.html` lines 57 to 60, 72, 78, 84, 92; `SHOTS/kids/mobile-page-01.jpg`).
- Home is 21.3 phone screens. The order starts well (specials, tonight, holiday, deals). The six-product shop grid and the full two-week schedule repeat what their own pages show; on phones, three products and the next five events would cut about three screens. (The waypoint plates are a known open item.)
- Tap targets under 44 px on phones: hero rating link 28 px, footer links 32 px, menu chips 40 px, inline links on the legal pages 22 px.
- Menu prices wrap badly at 390 ("CUP $7 / BOWL" then "$9" on a new line): `SHOTS/menu/mobile-page-02.jpg`.
- The hamburger does not close on Escape (`MINE/states/log.json`, "navAfterEsc").
- If the script fails to load, the page still says "OPEN NOW" (static default in `SRC/index.html`) and "Read them on Google" goes nowhere (`href="#"`, line 150). Default the status to the plain hours line instead.
- Open/closed is painted once on load; a tab left open past 2 AM still says open.
- `scroll-behavior:smooth` is not switched off under reduced motion (`SRC/css/site.css` line 34).
- Stale specials are handled well ("New specials land every Thursday... Call (443) 596-8942 to hear them"), but on desktop the card keeps its full height with a large blank area (`MINE/states/d-jan4-specials.jpg`), and on a Monday the same card says "Today's deal: Happy hour, 11 to 6" under "Next up · Tuesday".

## What works (verified)

- Bottom bar on phones: five items, 56 px tall, red Call, same on every page (`SHOTS/*/mobile-*.jpg`).
- Same header, footer and button styles on all nine pages; current page marked in the nav.
- Live content with handled empty states, checked by simulating dates: specials hide after 9 days with a call prompt; the holiday block disappears after 31 December; the closures line and the closed status appear on closure days; the events filters never return an empty list today (11, 4, 1, 1, 2 rows).
- Honest notices: shop ("Look here, buy at the bar"), "These are design mock-ups, not photos of real guests", form ("Not sent yet").
- History page: real 1942 Library of Congress photographs with captions that say what they are.

## Three things to protect

1. The phone bottom bar with the red Call, together with the live layer behind it (open-now flaps, tonight, today's deal, weekly specials) and its handled stale states.
2. The aviation character built from a few large real things: the eagle at the bar, the split-flap flight schedule, the fuel-price deals sign, the 1942 Martin plant photographs with honest captions.
3. The plain, honest copy and the complete real menu with prices, and the clean technical base under them (no sideways scrolling from 320 to 1440 px, no console errors).

## ux-audit report

Scope: the nine public pages of the review copy. Profile: missing, catalog defaults; project `CLAUDE.md` used instead. Install root: none in the project (skills read from the plugin). Fixes applied: none (review only).

Hard gate:

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Banned look | Pass against the project's own rules, one exception | Materials (blueprint grid, rivets, leather) are recorded owner decisions. Kids cards at 16 px corners break the 4 px rule. |
| 2 | Blocking overlay where none is needed | Fail | 22 s opening overlay per session (finding 2). Owner's choice that it exists. |
| 3 | Single-field rename | n/a | No editing UI. |
| 4 | Destructive actions confirmed | n/a | None exist. |
| 5 | Verb-first copy, no blame | Pass, one exception | "View the menu", "Get directions", "Send request"; error lines are polite. "Coming soon" on eight buttons is not an action. |
| 6 | Validation on blur, clears on edit | Fail | Click-only, errors persist (finding 12). |
| 7 | Motion and reduced motion | Partly proven | Opening sequence is skipped under reduced motion (code, line 638); smooth scrolling is not. |
| 8 | Page patterns | Pass | Marketing pages; one clear type per page. |
| 9 | No overflow at 375, chrome collapsed, hit targets | Overflow pass; hit targets fail in places | 0 px overflow at 320 to 1440; targets of 22 to 40 px listed above. |
| 10 | Visual finish | Fail on two screens | Menu banners (finding 4), private-parties hero (finding 6). |

Domain skills: forms fail (finding 12); errors pass; labels partial (finding 11); empty-states pass; viewports pass except hit targets; keyboard pass with one note (Escape); reduced-motion partial; loaders, surfaces, icon-buttons, defaults, transitions n/a.

Unproven: the opening sequence in a browser (off in the review copy); behaviour in real iPhone Safari, including finding 3; screen readers; hover states; what the page does after the opening sequence ends when it was opened at `#hours`.
