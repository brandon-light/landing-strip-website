# Accessibility re-review (WCAG 2.2 AA), Landing Strip site, 27 Dec 2026 (second pass)

Scores: **Accessibility 7.5/10** (was 6/10). **Usability 8.5/10** (was 8/10).

Skills loaded: design-skills:accessibility-audit, a11y-enforcer:a11y-check, a11y-enforcer:contrast. Audit only, nothing in the repository was changed.

## Method

- Source read of the ten pages (index, menu, happenings, kids, shop, private-parties, history, privacy, terms, 404), `css/site.css`, `js/site.js` in `/Users/igx/Documents/landing-strip-1acaaa2/site`.
- Headless Chrome with a throwaway profile against the local review copy, at 1440, 390 and 320 wide:
  - computed text contrast on solid backgrounds, every text node;
  - text over photographs: the text was hidden, the pixels behind it captured and compared with the text colour (share of pixels under 3:1 and 4.5:1);
  - target sizes at 390, reflow at 320;
  - real Tab-key walks on index, menu, private-parties, happenings and kids at 1440, 900 and 390, checking whether each focused item is covered by the sticky header, the menu section row or the bottom bar;
  - the opening sequence through `index.html#replay` at 1440 and 390: where focus starts, where Tab goes, what Escape does, how long it runs, how the flash layer behaves;
  - phone menu, menu section row, kids' menu expander, private-party form (empty submit, then filled).
- Scripts, raw results and screenshots: `/private/tmp/claude-501/s/174919039710/scratchpad/review2/a11y/`.

## Not checked

- No screen reader was used (no VoiceOver, NVDA or TalkBack). Everything about announcements is read from the markup.
- No real phone or tablet; 390 and 320 were emulated in desktop Chrome. No Safari or Firefox.
- No 200% text zoom test and no text-spacing override test (1.4.4, 1.4.12). Reflow at 320 was measured.
- No voice control, switch or high-contrast/forced-colours test.
- Photo contrast is a pixel measurement of one render per width; a different crop at another width can move the result.
- The review copy has no `_mock-ph` folder, so one rooms photo shows as broken there. That is the copy, not the site.

## Earlier findings, status

| # | Earlier finding | Status | Evidence |
|---|---|---|---|
| 1 | Skip link a no-op, header inside `main` | **Fixed** | Header is outside `main` on all ten pages (`index.html:41-45`, `<main id="main" tabindex="-1">`). Tested: Tab, Enter moves focus to `main`, next Tab lands on the first link in the content. |
| 2 | Gold focus ring on light surfaces | **Fixed, one leftover** | `css/site.css:46` is now navy 3px with a cream halo. Leftover: `css/site.css:246` `.rm-l button:focus-visible` is still gold on warm white, 1.80:1 (see new finding N4). |
| 3 | Opening sequence does not manage focus | **Partly fixed** | `js/site.js:518` adds `aria-modal="true"`; `js/site.js:610` focuses "Skip to landing"; Escape closes (`js:625`). Still open: nothing behind is `inert`, Tab leaves the overlay straight away, focus is not returned on close (see N3). |
| 4 | Private-party form | **Mostly fixed** | `private-parties.html:74-84`: `autocomplete` name/tel/email, `aria-required`, `type="submit"`. `js/site.js:500-506`: error text gets an id, `aria-describedby`, `aria-invalid`, first bad field focused. Error colour now `#8A1C28` on cream, 7.97:1. Still open: required fields are not marked in the visible label (see N6). |
| 5 | Today's hours row red on steel, 3.37:1 | **Fixed** | `css/site.css:302` `#8A1C28`, weight 600, 5.48:1. No solid-background contrast failure found on any page. |
| 6 | Rooms block rotates with no pause | **Partly fixed** | `js/site.js:246-249`: stops on hover and on keyboard focus, stops for good after a click, off under reduced motion. There is still no visible pause control, and it restarts when the pointer or focus leaves. |
| 7 | Bottom bar can cover focused items | **Fixed** | `css/site.css:479` `scroll-padding-bottom:72px`. Tab walk on five pages at 390: no focused item covered by the bar, the header or the section row. |
| 8 | Main nav unnamed, menu button | **Mostly fixed** | `aria-label="Main"`, `aria-controls="site-nav"` (`index.html:43`), Escape closes and returns focus to the button (`js/site.js:31`). Still open: button name is "Site navigation", and on the home page tapping "Hours" leaves the menu open (tested). |
| 9 | Menu page 324px wide at 320 | **Fixed** | All ten pages measure 320/320 at 320 wide. |
| 10 | Small targets | **Mostly fixed** | Footer links are 44px tall, section row links 51px, phone menu links 50px. Left under 44 (all pass the 24px AA minimum): Privacy Policy, Terms of Use, "Replay the flight in" at 32px (`css/site.css:379`), rating link 24px tall, menu hero buttons 41px. |
| 11 | Merch tiles float forever | **Still open** | `css/site.css:346`, off only under reduced motion. Low impact (6px). |
| 12 | Doubled alt words, phone number not a link | **Partly fixed** | Alt text corrected. `private-parties.html:71` number is now a `tel:` link. Still plain text: `private-parties.html:85` and `:98`, `index.html:267` (Carry-out), `menu.html:52`. |

Nine of twelve are closed or nearly closed. 3 and 6 are half done, 11 is untouched.

## New findings

### P1

**N1. Menu banner labels fail contrast on desktop.** 1.4.3 Contrast (Minimum). `css/site.css:444` `.mlab` is Wing Gold `#E8B43A`, placed on the pale top of the food photographs (`menu.html:88, 126, 153, 189, 220`). Measured at 1440: Starters 1.42:1 (96% of the pixels behind it under 3:1), Soups & salads 1.32:1, Entrées 1.26:1, Sides 1.43:1, Burgers & sandwiches 2.52:1. Only "The bar" passes (9.3:1). The label was added on 27 Dec. At 390 the same labels pass (3.8 to 7.0:1, large text).
Fix: put the label inside the dark part of the scrim (raise the scrim's top edge, or move the label down next to the headline), or give the label a solid `#0B1728` plate as the "Kitchen closes" line has.

**N2. Menu page top on phones: gold lead-in and two section buttons sit on the bright photo.** 1.4.3. `menu.html:48-50` (photo is 58% wide, navy scrim ends at 68%), `menu.html:53-60`. At 390: "Happy hour" button, cream on the pale plate, 2.44:1 median with 61% of pixels under 3:1; "Entrées" touches the same area (12% under 4.5:1); "Cleared for seconds" in gold runs onto the lemon and fries, 29% of pixels under 3:1. At 1440 "Cleared for seconds" still has 21% under 3:1.
Fix: under 720px make the scrim cover the full width behind the text (`linear-gradient(90deg,#0B1728 0%,rgba(11,23,40,.86) 100%)`) or give the buttons a `#0B1728` fill.

**N3. Opening sequence: keyboard focus walks out behind the overlay and is dropped at the end.** 2.4.3 Focus Order, 4.1.2. `js/site.js:518-540` builds a `role="dialog" aria-modal="true"` overlay, appended last in `body`. "Skip to landing" is the last control, so the first Tab leaves the dialog and then goes through the skip link, logo and every link of the page hidden underneath (tested at 1440: Body, "Skip to content", logo, Menu, Events, Shop). `aria-modal` hides the page from most screen readers but does not stop Tab. On close (`js/site.js:608`) the overlay is removed and focus falls to `body` (tested after Escape and after the natural end). It runs about 19 seconds at 1440 and 22 at 390 with both clips.
Fix: in `intro()` set `inert` on `.hd`, `main`, `footer.ft` and `.mb` after `appendChild`, remove it in `end()`, and in `end()` call `document.getElementById('main').focus({preventScroll:true})`.

### P2

**N4. Rooms buttons keep the old gold focus ring.** 2.4.7 Focus Visible, 1.4.11. `css/site.css:246`: 3px `#E8B43A` on `#FBF8F1`, 1.80:1 (screenshot `rooms-focus.jpg`).
Fix: delete the rule so the global navy ring applies.

**N5. Focus ring on dark surfaces is only a 2px cream line, and is clipped in the menu section row.** 2.4.7. `css/site.css:46`: the navy outline sits on top of the cream halo from 2px to 5px, so on navy and dark backgrounds only the inner 2px of cream shows. In `.mchips` (`css/site.css:468`, `overflow-x:auto`) the top and bottom are cut off, leaving two thin vertical lines (screenshot `chips-focus.jpg`).
Fix: on dark surfaces use `outline:3px solid #F5EEDC` with no halo; in `.mchips a:focus-visible` use `outline-offset:-3px`.

**N6. Form does not show which fields are required.** 3.3.2 Labels or Instructions. `private-parties.html:74-80`: name, phone and party date are required but the labels say nothing; email and notes say "(optional)"; Occasion and Number of guests say neither.
Fix: add "(required)" to the three labels and "(optional)" to Number of guests.

**N7. Form result message may not be announced.** 4.1.3 Status Messages. `private-parties.html:84-85`: the `role="status"` box is inside a `hidden` wrapper and already holds its text, so un-hiding it is not a change many screen readers announce; focus stays on the Send button.
Fix: keep an empty `role="status"` element always in the page and write the text into it on submit, or move focus to the message.

**N8. Banner headlines cross from scrim to bright photo on desktop.** 1.4.3 (large text). `menu.html:88-90` and the other four `.mban` banners, `css/site.css:451-452`. At 1440 the top of "Pre-flight", "Light load" and "Main runway" has 26 to 31% of the pixels behind the letters under 3:1. Still readable at 187px, but a miss on the numbers; fine at 390.
Fix: start the scrim higher (for example from 30% rather than about 50%).

**N9. Rooms rotation and merch float have no pause control.** 2.2.2 Pause, Stop, Hide. `js/site.js:246`, `css/site.css:346`. Carried over from earlier 6 and 11.
Fix: drop the room timer (the three buttons already do the job) and remove `sc-float`, or add one Pause button.

### P3

**N10. Phone menu stays open after "Hours" on the home page; button is named "Site navigation".** 4.1.2, usability. `js/site.js:30`, `index.html:43`.
Fix: close the menu on any click inside `.nv`; rename to `aria-label="Menu"`.

**N11. Opening sequence text.** `css/site.css:86, 89, 97`: caption and warning lines drop to 13px on phones and the tan HUD line ("FUEL 3%") sits on bright sky at times. The caption is not a live region, so a screen reader user hears only "Opening sequence" and the two buttons. Acceptable because it is skippable, short and shown once.
Fix: `aria-live="polite"` on `.cap`, minimum 14px.

**N12. "Skip to landing" has no visible ring when the sequence opens.** 2.4.7. `js/site.js:610` focuses it from script on load, which does not trigger `:focus-visible`; the ring appears only after a key press.
Fix: `.intro .skip:focus{outline:2px solid #F5EEDC;outline-offset:2px}`.

**N13. "Replay the flight in" on the hero photo.** 1.4.3. `css/site.css:337`: 14px cream at 72% opacity; at 1440, 29% of the pixels behind it are under 4.5:1.
Fix: full-opacity cream and a `rgba(11,23,40,.6)` backing.

**N14. Two navigation blocks on the menu page with the same links, one unnamed.** 1.3.1, 2.4.1. `menu.html:53` (`<nav class="d">`, no label) and `menu.html:66` ("Menu sections"). Under 1021px a keyboard user tabs through 8 then 9 near-identical links.
Fix: make the hero block a plain `div`, or hide it under 1021px where the sticky row shows.

**N15. Kids' menu summary has a long name.** `menu.html:246-253`: the `summary` holds the lead-in, the `h2`, a sentence, the image alt and the cue, so the button is read as one long string and the "Junior Pilots" heading may not appear in a screen reader's heading list.
Fix: move the heading and sentence above the `details` and keep only "See the kids menu" in the `summary`.

**N16. Open status can be read twice on phones.** `index.html:53` (text line) and `index.html:58` (`role="img"` sign with the same words) are both shown at 390.
Fix: `aria-hidden="true"` on the text line, or hide the sign under 1021px.

**N17. Plain-text phone numbers.** `index.html:267`, `menu.html:52`, `private-parties.html:85, 98`. Carried over from earlier 12.
Fix: wrap in `<a href="tel:+14435968942">`.

**N18. Links that open a new tab do not say so.** `index.html:157, 277, 298-299` (`target="_blank"`). Advisory.
Fix: add "(opens in a new tab)" in visually hidden text, or drop `target`.

## Checked and fine

- Reflow: every page is 320px wide at 320. No horizontal scrolling at 390 or 1440.
- Console: no script errors on any page (the only entry is the missing `_mock-ph` picture in the review copy).
- Solid-background contrast: no failure on any page at 1440 or 390, including menu prices (`#C8202F` on cream/warm white, 4.65 to 5.35:1 at 20px and up), form errors, the hours panel, footer, bottom bar, section row (cream and gold on `#0B1728`).
- Home hero on phones: headline, the open-or-closed line (15.3:1), the paragraph and both links sit on solid navy.
- Target size: nothing under 24px except one inline phone link in a sentence (exempt). Header button 48, bottom bar 56, section row 51, phone menu rows 50, form fields 48, intro buttons 44.
- Focus not obscured: nothing hidden under the sticky header (1440, 900), the section row or the bottom bar (390).
- Structure: one `h1` per page, no skipped levels, `lang="en"`, unique titles, header/nav/main/footer landmarks, three named navs, `aria-current="page"` on the main nav, no duplicate ids, every image has alt, every field has a label, map iframe has a title.
- Phone menu: `aria-expanded` toggles, links follow the button in tab order, Escape closes and returns focus.
- Menu section row: real links in a named nav, `aria-current` follows the scroll, the active link is scrolled into view, row is keyboard reachable.
- Kids' menu: native `details`, opens with Enter and from the "Kids" link, navy focus ring, animation off under reduced motion.
- Form: empty submit gives three errors tied to their fields with `aria-describedby` and `aria-invalid`, focus on the first; the result message is honest that the form is not switched on and gives the phone number.
- Opening sequence: does not run under reduced motion or on a link to a section; sound off by default with `aria-pressed`; Escape and Skip both work; two soft flashes about six seconds apart (peak opacity 0.5 and 0.25), far under three per second (2.3.1).
- Self-hosted fonts: `font-display:swap`, no external request, no layout or reflow problem found.

## To reach 8/10 or better

1. N1 and N2: fix the menu page contrast (banner labels on desktop, hero lead-in and buttons on phones). This is the main thing holding the score down, and the menu is the page people use most.
2. N3: `inert` on the page while the opening sequence is up, and return focus when it ends.
3. N4 and N5: one focus ring that works on light and dark, with the rooms leftover removed.
4. N6 and N7: mark required fields and make the form result announce.

Those four take it to about 8.5. Adding N9 (drop the room timer and the float), N10 and N17 gets to about 9. A pass with VoiceOver on an iPhone is still needed before calling it AA.

## Outside this review, noticed in passing

`index.html:64-243` still carries numbered "WPT 01" to "WPT 09" plates between sections; the project rules say no numbered waypoint plates.
