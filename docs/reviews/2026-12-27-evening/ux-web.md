# UX critique and web review, second round: The Landing Strip Bar & Grill

Reviewed 27 December 2026 (a Sunday), after the day's round of fixes. Read-only: no file in the repository was changed, nothing was sent or published, nothing was spent, no request left this machine.

## How this was done

- Skills followed as a review only: `website-design:web-review` (UXKIN comparison skipped as instructed), `design-skills:design-critique`, `vectorlab-ux-skills:ux-audit` (no `.ux-profile.md`; the project `CLAUDE.md` in `/Users/igx/Documents/landing-strip-1acaaa2/` was the governing profile; no fixes applied).
- Same scoring structure as the first report (`/Users/igx/Documents/landing-strip-1acaaa2/docs/reviews/2026-12-27/ux-web.md`): four ten-point scores against top agency work, 7 = good professional, 8 = award shortlist.
- Seen for real:
  - The fresh inspector screenshots in `SHOTS` (every phone, tablet and desktop page strip for index, menu, happenings, shop phone and desktop, kids, private parties, history; privacy on phone, terms on desktop). Not opened: the separate `*-fold.jpg` files other than the home and menu phone folds, `shop/mobile-page-02`, `shop/desktop-page-02`, the shop, kids and history tablet strips, privacy desktop, terms phone.
  - My own headless Chrome runs against the review copy (throwaway profile, local files only), saved under `MINE`:
    - `measure.json`: page length, overflow, console errors, tap targets and anchor positions for ten pages (the nine plus `404.html`) at 390x844, 768x1024 and 1440x900; overflow only at 320 and 360.
    - `full/`: full-page captures at 390 and 1440.
    - `states/` and `states/log.json`: first screen at 390x664, 360x640, 390x844 and 820x1180; hamburger open and Escape; the Hours link tapped from the events page at 390, 768 and 1440 (twice each); menu anchor landings; the sticky section row; the private party form (blur, submit empty, type, bad values, good values); nine simulated dates; events filters; desktop menu banners.
- Paths: `SRC` = `/Users/igx/Documents/landing-strip-1acaaa2/site`, `SHOTS` = `/private/tmp/claude-501/s/174919039710/scratchpad/review2/shots`, `MINE` = `/private/tmp/claude-501/s/174919039710/scratchpad/review2/uxweb`.

## Scores

| Area | Now | Earlier | Why |
|---|---|---|---|
| Design | 7.4 | 7 | The three visible finish faults from round one are gone (menu banners, private-parties hero, phone first screen), the type scale is tidy and corners are consistent. What holds it under 8: the gold lead-in is hard to read over pale food photos on the desktop menu, several generated pictures still read as generated, the menu banner photos are soft at 1440, and the page carries a lot of materials at once (owner's choice). |
| Usability | 7.3 | 6 | Open or closed, call, menu, specials, hours and directions now all work in one tap or none on a phone, and the Hours link lands where it should. Still short: 26 phone screens of menu (now with a section row), no section row on desktop, a form that only checks on submit and accepts a past date, tablets with Call inside the hamburger, and closure days half handled. |
| Creativity | 8.0 | 8 | Unchanged and still the site's strength: the eagle host, the split-flap schedule, the price-tile deals board, the 1942 Martin plant photographs. |
| Content | 7.1 | 7 | Small gains: the eight dead "Coming soon" buttons are gone, the card says "Today" not "Tonight", there is a 404 page with useful links. The big items are unchanged and wait on the bar: eight "Price TBD", a happy hour with no offer, New Year's Eve, "2 for $1", no drinks list. |

Average 7.45 (earlier 7.0).

## Task table (phone, 390x844, opening sequence already seen)

| Job | Taps | Screens | Now | Earlier |
|---|---|---|---|---|
| Is it open, until when | 0 | 0 | "Open now · Kitchen until 10 PM · Bar until 2 AM" sits under the headline at y 582 to 603, bar top 786. At 390x664 it is at 430 to 451 with "View the menu" above the bar (606). At 360x640 the line wraps to two lines and "Upcoming events" is cut by the bar. | Status was below the first screen |
| Call | 1 | 0 | Red Call in the bottom bar on every page. On a first visit the opening sequence still covers it (overlay `z-index:100`, `SRC/css/site.css:72`); now once per 30 days. | Same bar; sequence every session |
| Directions | 1 | 0 | Hours tab lands on the hours plate with "Get directions" on the same screen (button at y 482 of 844). From home by scrolling it is 19.8 screens down. Not in the hamburger. | 2 taps and a scroll; landing overshot |
| Menu and prices | 1 | 0 | Bottom bar. A section row stays at the top (51 px tall, nine sections, marks where you are, scrolls sideways). Page is 26.2 screens. | 24 screens, chips at the top only |
| This week's specials | 1 | 0 | `menu.html#specials` lands 57 px from the top. | Worked |
| What's on today | 0 | 3.75 | "Today · Sunday 12/27" card inside the specials block on home; or Events (1 tap), schedule at 0.7 screens. | "Tonight" label |
| Book a private party | 2 | 2.7, or 1 more tap | Hamburger, Private Parties, "Request a date". Hero is clean on phone and tablet. Form still sends nothing (known). | Hero text collided with the picture |

Tablet (768 to 1020): sticky header with hamburger, no bottom bar; no phone link on the first screen (`MINE/states/log.json` "tablet820": 0 visible). Call is 2 taps.
Desktop (1440x900): phone number always in the header. The open-now strip starts at y 876, so the status text (y 904) is just under the fold; the hero's own status line is not shown at this width.

## What changed since the first report (verified)

1. Phone first screen answers "open?": measured above; `MINE/states/m-fold-390x664.jpg`, `SHOTS/index/mobile-fold.jpg`.
2. Hours link lands on the hours from another page: 6 of 6 runs, hours top at 34 px (phone) and 123 px (tablet, desktop, under the 105 px header); `MINE/states/hours-from-events-390.jpg`. `settleHash()` now jumps instantly (`SRC/js/site.js:370`).
3. Menu banners: all six headlines sit whole on their photos on phone, tablet and desktop (`SHOTS/menu/mobile-page-01.jpg`, `tablet-page-02.jpg`, `MINE/states/d-menu-banner-*.jpg`).
4. Menu section row on phones and tablets: `.mchips`, sticky, 51 px links, current section marked, tapping "Entrées" lands 64 px from the top (`MINE/states/m-menu-chips-mid.jpg`, log "chips", "chipTap").
5. Two-part prices sit on two short lines and no longer wrap ("CUP $7 / BOWL $9"), `SHOTS/menu/mobile-page-02.jpg`.
6. Private parties hero: picture above the words under 1021 px (`SHOTS/private-parties/mobile-page-01.jpg`, `tablet-page-01.jpg`).
7. Shop: the eight "Coming soon" buttons are gone; sizes are a plain line ("Sizes S to 2XL") (`SHOTS/shop/mobile-page-01.jpg`).
8. Kids page: 4 px corners (`SHOTS/kids/mobile-page-01.jpg`).
9. Opening sequence: once per device for 30 days (`ls-intro-at` in local storage, `SRC/js/site.js:17-25`) and never when the address carries a section (`:690-691`). Read in code only.
10. 404 page exists with header, bottom bar and links (`SRC/404.html`; `MINE/full/404-390.jpg`).
11. Hamburger closes on Escape (log "navOpenAfterEsc": false). Footer explore links are 44 px tall.
12. Form: `name`, `autocomplete`, linked error messages (`aria-invalid` on 3 fields, `aria-describedby` on 3), submit button is a real submit, negative guests refused ("Please enter 1 or more.").
13. "Today · Sunday 12/27" replaces "Tonight" over a 10 AM brunch. Static fallback for the status line is now "Open 7 days a week", not "Open now" (`SRC/index.html:54`).
14. Home phone: address and "Get directions" sit above the map.
15. No sideways scroll on any of ten pages at 320, 360, 390, 768, 1440; no console errors.

Not improved, measured: home is 21.5 phone screens (was 21.3); the menu is 26.2 (was 24).

## Remaining faults, ranked by how much fixing each would raise the score

Items already on the punch list are marked "known" and not counted as discoveries.

1. **Desktop menu banners: gold lead-in unreadable over pale food photos, and the photos are soft.** Craft fault.
   - `MINE/states/d-menu-banner-soups.jpg` ("SOUPS & SALADS" in gold on cream soup), `d-menu-banner-sides.jpg` ("SIDES" on marble), `d-menu-hero.jpg` ("SECONDS" runs onto the fries). Phone is fine because the scrim is darker there.
   - Cause: `.mlab{color:#E8B43A}` (`SRC/css/site.css:444`) over a scrim that starts too low at wide widths; hero lead-in crosses the 40 to 68% fade (`SRC/menu.html`, hero gradient).
   - Fix: start the banner scrim higher (or put the lead-in in cream), and keep the hero lead-in inside the navy field. Re-export the banner photos at 2x width.
2. **Menu length and desktop navigation.** Craft fault.
   - 26.2 phone screens and 13.3 desktop screens. The section row is hidden above 1020 px (`SRC/css/site.css:467`, log "chipsDesktop": "none"), so on desktop the only section links are the hero chips.
   - On tablet the first screen shows two navigations for the same thing: hero chips and the row directly under them (`SHOTS/menu/tablet-page-01.jpg`, tile 1).
   - Fix: show the row under the sticky header on desktop too; on phones and tablets drop the hero chips (the row does the job) or drop the row's first appearance; fold dish descriptions tighter on phones.
3. **Private party form validation.** Craft fault (sending nothing is known).
   - Log "formBlurErrs": none on blur. "formErrsAfterTyping": all three messages still shown after the name is typed. "formBadValues": a party date of 1 January 2020 is accepted. Occasion is pre-set to "Birthday"; "Number of guests" is neither required nor marked optional (`SRC/private-parties.html`, form block).
   - Fix: check on blur, clear on input, `min` = today on the date, a first option "Choose one", mark guests required or optional.
4. **Closure days and odd hours.** Craft fault (New Year's Eve itself is known).
   - Simulated Christmas Day: "Closed" but the same card says "Today's deal: Crab Cake Friday" and the deals sign says "Today · Crab Cake Friday". Christmas Eve 7 PM: "Opens tomorrow" (closed next day). 26 December 1 AM: "Open now · Bar until 2 AM" after a closed day. Monday 8 AM: "Next up · Tuesday" over "Today's deal: Happy hour, 11 to 6". All in `MINE/states/log.json`.
   - Status is painted once on load (no timer in `SRC/js/site.js` besides the rooms rotation), so a tab left open goes stale.
   - Fix: `renderTonight()` and `setupFuel()` check `closureOn()` for today and tomorrow; repaint every minute.
5. **Tablets: Call is inside the hamburger.** Craft fault (the sticky header at 721 px and up is the owner's choice; hiding the number is not).
   - `MINE/states/t-fold-820.jpg`. Fix: show the phone number beside the hamburger from 721 to 1020 px.
6. **Generated and placeholder pictures.** Known (punch list: food photos, room and crowd pictures, preview pictures). Still the biggest single drag on the design score: the specials pasta and wings on marble, the game-day crowd, the Officers' Club room, the shop "How it wears" pair (honestly labelled). One broken image on localhost only (`_mock-ph/g01.webp`, known).
7. **Home page length on phones: 21.5 screens.** Partly owner's choice (the flight with nine WPT plates), partly craft.
   - Six shop products and ten schedule rows repeat their own pages (`MINE/measure.json`: supply at 15.7, board at 12.4). Fix that keeps the flight: on phones show three products and the next five events.
8. **Small finish faults.** Craft faults.
   - "Replay the flight in" sits across the eagle's goggles on short phones (`MINE/states/m-fold-390x664.jpg`, `m-fold-360x640.jpg`).
   - At 360 px the status line wraps and "Upcoming events" is cut by the bar.
   - Desktop: open or closed is 4 px under the fold at 1440x900.
   - Carry-out number in the hours plate is plain text (`SRC/index.html:267`); "Read them on Google" has `href="#"` until the script runs (`:157`).
   - Legal row links 32 px tall; menu hero chips 41 px; inline phone links 19 to 24 px (`MINE/measure.json`, "small").
   - `html{scroll-behavior:smooth}` is not switched off under reduced motion (`SRC/css/site.css:45`).
   - No Directions and no Kids menu in the hamburger (`MINE/states/m-nav-open.jpg`).
9. **Labels.** Craft fault inside an owner's choice (aviation names stay).
   - "The Hangar" is still both the burger section (`SRC/menu.html:153`) and the dining room. Nav "Events" opens "Flight plan"; nav "About" opens "Built and flown".
10. **Content waiting on the bar.** Known: happy hour states no offer (11 places), eight "Price TBD" in the shop and one on private parties (owner's rule), "2 for $1" or "2 for 1", New Year's Eve row prints "DJ Ron" in the room column, rewards club "coming soon". Not on the list: the menu's "The bar" section has a headline and the deals but no drinks list.

## Path to 8

### (a) Craft fixes that keep every owner's choice

1. Desktop menu banners readable and sharp (fault 1). Design +0.15.
2. Section row on desktop, one navigation on tablet (fault 2). Usability +0.2.
3. Form validation on blur, clears on typing, no past dates (fault 3). Usability +0.15.
4. Closure logic and a one-minute repaint (fault 4). Usability +0.1, content +0.1.
5. Phone number in the tablet header; Directions in the hamburger; carry-out as a link; 44 px legal links and chips (faults 5, 8). Usability +0.15.
6. Phone home shows three products and five events (fault 7). Usability +0.1, design +0.05.
7. Replay label off the eagle's face; 360 px status on one line; desktop status above the fold (fault 8). Design +0.1.
8. Rename the burger banner; one plain line under "Flight plan" (fault 9). Content +0.05.

Honest estimate after (a) alone: design 7.7, usability 8.0, creativity 8.0, content 7.3, average about 7.75. Design and content stay under 8 because what remains is pictures and facts, not code.

### (b) Changes that need the owner to give something up, or the bar to supply something

1. Real photographs from the bar for food, the rooms and a crowd, in place of generated ones (money or a shoot). Design to about 8.0 by itself; nothing else moves design as much.
2. Fewer materials on one page: today blueprint paper, riveted aluminium, leather, taped flyers, white-bordered prints and split-flap tiles all appear, with a drop shadow under most cards. Keeping two or three (say blueprint and split-flap, with one aluminium plate) would read calmer. Gives up part of the "classic look" decision of 17 December.
3. Fewer or no WPT plates on phones, and a shorter home page (about 12 screens): move the shop grid and "Built and flown" to their own pages. Gives up the nine-stop flight.
4. A shorter opening sequence (about 8 s) or one that leaves the Call bar visible. Gives up part of the film.
5. From the bar: the happy hour offer, the Thursday price, shop prices (or reduce the shop to a short teaser until there are prices), a drinks list, New Year's hours. Content to about 8.0.

With (a) and (b) together: about 8.0 to 8.2.

## ux-audit report

Scope: nine public pages plus `404.html`. Profile: missing, catalog defaults; project `CLAUDE.md` used. Install root: none in the project. Fixes applied: none.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Banned look | Pass against the project's own rules | Materials and shadows are recorded decisions; corners 4 px. |
| 2 | Blocking overlay | Owner's choice | Opening sequence, now once per 30 days; code only. |
| 3 | Single-field rename | n/a | |
| 4 | Destructive actions | n/a | |
| 5 | Verb-first copy, no blame | Pass | "View the menu", "Get directions", "Send request"; polite errors. |
| 6 | Validation on blur, clears on edit | Fail | Log "formBlurErrs", "formErrsAfterTyping". |
| 7 | Motion and reduced motion | Partly proven | Sequence skipped under reduced motion (code); smooth scrolling is not. |
| 8 | Page patterns | Pass | |
| 9 | No overflow at 375, hit targets | Overflow pass; targets fail in places | 0 px at 320 to 1440; 32 and 41 px targets listed. |
| 10 | Visual finish | Pass on phone; fail on desktop menu banners | `MINE/states/d-menu-banner-soups.jpg`. |

Domain skills: forms fail (fault 3); errors pass; labels partial (fault 9); empty-states pass (stale specials and "Next up" states seen in `MINE/states/m-plan-mon_jan4_8am.jpg`); viewports pass except targets; keyboard pass (Escape now closes the menu); reduced-motion partial; loaders, surfaces, icon-buttons, defaults, transitions n/a.

## Could not check

- The opening sequence running (switched off in the review copy): length, loading and the Skip focus are from code.
- Real iPhone Safari and Android Chrome, including the Hours landing and the sticky row; everything here is headless Chromium.
- Screen readers, hover states, real keyboard tabbing (only Escape was sent).
- The live Netlify preview, speed, and anything needing the network (the Google map frame was not loaded on purpose).
- Whether form errors clear on real typing: tested with a scripted input event, not keystrokes.
- Contrast was judged by eye from screenshots, not measured.
- The few screenshot files listed as not opened above.
