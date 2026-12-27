# Site review, 27 December 2026

The Landing Strip Bar & Grill, branch `classic-content-refresh`, reviewed at commit a37bc93 to be7feeb (before the private parties fix, 1e91543). Eight reviews ran; the full reports are in `docs/reviews/2026-12-27/`. Brandon's order for working through them: design first, SEO second, copy third.

The reviews looked at the Netlify preview state (generated pictures showing, opening sequence switched off for the screenshots). Screenshots at 1440, 768 and 390 wide.

## 1. Design scores

Four reviewers scored the same four things. Weights are the Awwwards ones: design 40, usability 30, creativity 20, content 10.

| Reviewer | Design | Usability | Creativity | Content |
|---|---|---|---|---|
| Impeccable (critique and audit) | 6.5 | 6.5 | 8.0 | 6.5 |
| Design Council (Ive, Rams, Hadid, Ingels, Norman) | 6.0 | 6.0 | 7.5 | 6.5 |
| Taste skill (inspector and critique) | 6.5 | 6.0 | 7.5 | 7.0 |
| UX and web review | 7.0 | 6.0 | 8.0 | 7.0 |
| **Average** | **6.5** | **6.1** | **7.8** | **6.8** |

**Weighted total: 6.7 out of 10.** On 14 December it was 6.6 (design 6.7, usability 5.9, creativity 7.6, content 5.9).

Other scores:

| Check | Score | 14 December |
|---|---|---|
| Accessibility (WCAG 2.2 AA) | 6 / 10 | 6 / 10 |
| Impeccable technical audit | 12 / 20 | 12 / 20 |
| Impeccable heuristics | 21 / 32 | |
| Search readiness | 5 / 10 | not reviewed |
| Speed | 4 / 10 (phone Lighthouse: home 62, menu 78) | not reviewed |
| Hygiene | 6 / 10 | not reviewed |
| Brand consistency | 7 / 10 | |
| Content and copy | 6 / 10 | |

### What the number means

All four reviewers agree on the shape:

- **The idea is the strongest part.** Creativity scored 7.5 to 8 from everyone. The eagle at the bar, the split-flap schedule, the fuel-price sign, runway 15/33 and the credited 1942 photographs are named as things to protect.
- **Craft and consistency hold the score down.** Cropped headlines, text over busy photographs, 41 type sizes on the home page, 21 resting shadows, five typefaces.
- **The phone has real obstacles.** A 24-screen menu with no way to jump, no open-or-closed on the first screen, a 22-second opening sequence in front of the Call button.

The taste reviewer's estimate: about 7.3 once the craft faults are fixed, with the owner's chosen devices kept. The total has barely moved since 14 December because the work since then went into content and character (pictures, video, sections), not the craft faults.

### UXKIN comparison

UXKIN's library has six usable food sites (TOMO, Limón, sweetgreen, Pa'lais, Impossible Foods, Eat Real Food) and no bar and grill. Against them: 1 to 3 typefaces (here 5), 4 to 8 type sizes (here 41 on home), one accent colour (here four act as accents), no resting shadows (here 21 on home), menu categories that stay with the visitor (here chips at the top only). Same conclusion as the others: the gap is discipline, not concept.

## 2. Design fix list, ranked

"Found by" counts the four design reviewers plus accessibility.

### Craft faults (fix)

| # | Fault | Where | Found by | Status |
|---|---|---|---|---|
| 1 | Menu banner headlines are cropped by the photo edge; on phones the second line is half cut | `menu.html` five banners (`bottom: -22px`, 88px minimum) | 4 of 4 | **Fixed 27 Dec** (all six) |
| 2 | Private parties headline sits on the lettering in the photo | `private-parties.html` hero, under 1021px | 4 of 4 | **Fixed 27 Dec (1e91543)** |
| 3 | Phone menu is 24 screens with category chips only at the top | `menu.html:46` | 4 of 4 | **Done 27 Dec** |
| 4 | No open-or-closed on the phone's first screen; the bottom bar slices the hero headline and hides the hero button | home hero, phones | 2 | **Done 27 Dec** |
| 5 | "Hours" link from other pages lands about 620px past the hours | `site.js:348` | 1 (headless only) | **Steadied 27 Dec** (it was 39px past in a real browser); confirm on an iPhone |
| 6 | Rooms block rotates every 4.5 s with no pause | `site.js:230` | 3 | Pause on hover, focus and tap |
| 7 | No pressed state on any button; hover effects fire on touch | `site.css` | 1 | `:active` press; hover behind `(hover: hover)` |
| 8 | Shop page: title 92px over 3 to 4 lines on printed tees; eight "Coming soon" buttons and size chips that do nothing | `shop.html` | 3 | Smaller title, plain "At the bar" line, no dead controls |
| 9 | Kids page: 16px corners (the rule is 4px), "tap the three eaglets" with none shown, tablet hero 45% empty | `kids.html` | 3 | Fix corners, fix the line, tighten the hero |
| 10 | Three-line headlines and small text: history 8-word line at 100px, history body 13px, credits 11.5px | `history.html`, events rows | 2 | Two lines at most; body 16px |
| 11 | Hero copy runs over the eagle at 768; "Upcoming events" link sits on the beer foam | home hero, tablet | 2 | Tablet layout |
| 12 | 41 type sizes on home, 25 on menu, 21 on events; 21 resting shadows; about ten surface colours | site-wide | 4 of 4 | One type scale, shadows off at rest |
| 13 | Phone menu prices wrap ("CUP $7 / BOWL $9"); a 138-character line | menu rows | 1 | No-wrap prices |
| 14 | Directions button is below the map and not in the phone menu | `index.html:238` | 1 | Button above the map; add to the hamburger |
| 15 | Events flyers on phones; gold stencil and outline chips over light food | events, menu | 1 | Check contrast, add a scrim or move |
| 16 | The eagle is drawn in four or five styles across the site | all pages | 1 | Longer job; note for later |

### Accessibility (fix)

| # | Fault | Where |
|---|---|---|
| A1 | `<header>` is inside `<main>`: the skip link lands on the header and there is no banner landmark | all pages |
| A2 | Gold focus ring is 1.1 to 1.8:1 on light surfaces; use navy by default | `site.css:35` |
| A3 | Opening sequence dialog takes no focus and has no `aria-modal`; Skip is about the 60th tab stop | `site.js:470` |
| A4 | Private party form: no `autocomplete`, `required` or linked errors; Send is `type=button`; accepts -5 guests | `private-parties.html:70`, `site.js:449` |
| A5 | Red "open now" text on steel is 3.4:1; `#8A1C28` gives 5.5:1 | `site.css:291` |
| A6 | Bottom bar can cover focused footer links; main nav unnamed; hamburger lacks `aria-controls` and Escape | all pages |
| A7 | Menu page is 324px wide at 320 (`.hdrinks` grid) | `site.css:109` |
| A8 | Footer links 32px tall; alt text "crew tee tee", "hat hat"; phone number on private parties is not a tel link | various |

### Owner's choice (reviewers flag, Brandon decides)

- **Opening sequence.** About 22 seconds, replays in every new tab, covers Call while it runs, and fires on links to a section. Every reviewer suggests once per device, never when the link names a section, and a Skip button that takes focus. The film itself is Brandon's.
- **Generated room and crowd pictures** on private parties, events and home have no caption and no recorded source. The site rule says a picture is never presented as the bar's own room or people unless it is. Either the bar's own photographs, or a plain caption.
- **Five typefaces, the mono labels, WPT plates, stencil lead-ins and steel.** Brandon chose these. Reviewers ask only for fewer sizes and fewer resting shadows.
- **"Price TBD" on eight shop items** and the Supply Co. preview state.

### Protect

Home hero with the eagle at the bar. The history page with credited archive photographs. The split-flap board, fuel sign and runway. The phone bottom bar with the red Call button. Honest copy and the full priced menu. No sideways scroll, no console errors.

## 3. SEO, speed and hygiene (second round)

Scores: search readiness 5, speed 4, hygiene 6. Full detail and an 11-step launch-day order are in `docs/reviews/2026-12-27/seo-speed.md`.

1. Opening sequence preloads two videos (3.6 MB and 2.5 MB); the video is the largest paint. Home on a phone: 8.8 MB, 53 requests, largest paint 17.5 s.
2. Only 1 of 81 dish names is in the page's HTML; the rest arrive by script. Have `tools/sync-site-data.py` write the menu into the page.
3. 13 of 24 home images are not lazy; no width and height; no priority on the hero picture.
4. Business details for search engines are a stub and on the home page only. Add hours, geo, menu, "no reservations", Instagram; menu markup on the menu page. No rating markup.
5. `/` and `/index.html`, `/menu` and `/menu.html` both answer. Add canonical links, redirects and a sitemap.
6. No security headers (content type, referrer, content security policy).
7. Google Fonts load blocks the first paint (5 families, 11 weights). Self-host.
8. 29 unused image files (4.6 MB) and PNG or JPG files in `site/img` against the WebP-only rule.
9. Smaller: no 404 page; descriptions over 180 characters; home section headings carry no search words; favicon not square, no manifest; Bing Places and Apple Business Connect not listed; `holiday.json` names a missing picture.

## 4. Brand and copy (third round)

Scores: brand consistency 7, content 6. Full detail in `docs/reviews/2026-12-27/brand-copy.md`.

1. **Unconfirmed facts stated as fact.** "The gear is on the merch wall by the host stand", "For sale at the bar only, for now" (shop, home). Happy hour "Mon to Fri, 11 AM to 6 PM" in 11 places. History dates "1981" and "~2002". "Every pilot earns sticker wings". The Squadron rewards club and "Flight Miles". "Online ordering is coming soon".
2. **New Year's Eve.** Thursday 31 December shows the regular Thursday rows plus New Year's Eve, with "DJ Ron" where the room should be. Nothing on New Year's Day hours.
3. **"Tonight"** sits over a 10 AM brunch on Sundays; closed days still show "Today's deal".
4. **"The Hangar"** means four things, including the headline over burgers and the dining room.
5. **Thursday price.** The site says 2 for $1; the bar's flyers say "2 for 1". Raised to launch-blocking.
6. "By reservation" twice on private parties; meta says "across from Martin State Airport", body says "just north of"; "Landing Strip Steak" against the menu's "Landing Strip"; alt-text typos.
7. Clean: no "Eagle Squadron" or "Mess Hall" leftovers; hours, phone and address agree everywhere.

## 5. Fixed on 27 December

Craft: 1 (menu banners), 2 (private parties hero), 3 (menu section row), 4 (open or closed on the phone's first screen; the stacked hero also covers tablets, fault 11), 5 (Hours landing, steadied), 6 (rooms pause), 7 (pressed state on buttons; hover is not yet gated to hover devices), 8 (shop), 9 (kids). Accessibility: A1 to A8.

Not done: 10 (history headline and small text), 12 (type scale and shadows, held for a before and after), 13 (menu price wrap), 14 (directions button), 15, 16, and the owner's-choice items.
