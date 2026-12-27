# Site review, 27 December 2026, evening re-run

The Landing Strip Bar & Grill, branch `classic-content-refresh`, commit f7f0ed6. The same four design reviewers as the morning round, plus accessibility, on fresh screenshots at 1440, 768 and 390 (opening sequence off). Full reports: `docs/reviews/2026-12-27-evening/`. The brand and copy review was not re-run (copy is with Brandon). Speed was re-measured separately the same day (`docs/reviews/2026-12-27/seo-speed.md`).

## Scores

Weights as before: design 40, usability 30, creativity 20, content 10.

| Reviewer | Design | Usability | Creativity | Content |
|---|---|---|---|---|
| Impeccable | 6.8 (6.5) | 7.3 (6.5) | 8.0 (8.0) | 6.7 (6.5) |
| Design Council | 6.6 (6.0) | 7.0 (6.0) | 7.5 (7.5) | 6.8 (6.5) |
| Taste skill | 6.5 (6.5) | 7.5 (6.0) | 7.5 (7.5) | 7.0 (7.0) |
| UX and web review | 7.4 (7.0) | 7.3 (6.0) | 8.0 (8.0) | 7.1 (7.0) |
| **Average** | **6.8 (6.5)** | **7.3 (6.1)** | **7.8 (7.8)** | **6.9 (6.8)** |

**Weighted total: 7.15 out of 10** (morning: 6.7; 14 December: 6.6). Morning numbers in brackets.

| Check | Now | Morning |
|---|---|---|
| Accessibility (WCAG 2.2 AA) | 7.5 / 10 | 6 / 10 |
| Impeccable technical audit | 14 / 20 | 12 / 20 |
| Impeccable heuristics | 22 / 32 | 21 / 32 |
| Taste inspector, nine pages | 54 FAIL, 39 WARN | 66 FAIL, 48 WARN |
| Speed (phone Lighthouse) | home 98, menu 100 | home 62, menu 78 |

The taste skill's own capped meter still reads 6.0: it counts the owner's chosen devices (stencil lead-ins, card shadows, four typefaces) as failures. Its uncapped figure went from 6.9 to 7.3.

## Where the reviewers agree

Usability carried the gain (6.1 to 7.3). Creativity did not move and is still the strongest part. Design and content are held down by the same things in all four reports.

Reviewers' own estimates after craft fixes only, with every owner's choice kept: 7.4, 7.6, 7.6, 7.75. None reaches 8 on craft alone.

## Craft faults still open (found by)

1. Gold stencil lead-ins fade or cross onto bright food on the desktop menu; "Cleared for seconds" runs onto the fries (4 of 4, plus accessibility: contrast 1.3 to 2.5:1).
2. Room and crowd pictures shown with no caption (3). Brandon, 27 Dec: keep as they are for now; more pictures are coming from the owners.
3. Phone home deal rows wrap to three and four lines; the WPT 01 plate breaks in two (3).
4. Hover effects fire on touch; no `(hover:hover)` gate anywhere (2).
5. "Price TBD" in red at 26px, nine times (3).
6. Kids page: tablet hero half empty, cadet cards are text only, the Cheese Pizza card shows the beverage line as its description (3).
7. Opening sequence: the page behind is not inert, focus is dropped when it ends (3).
8. Private party form: no check on blur, past dates accepted, required fields not marked; sends nothing (known) (3).
9. Desktop menu has no section row; tablet shows two (2).
10. Closure days: "Closed" beside "Today's deal" on Christmas Day; the status is painted once and goes stale (1).
11. Tablets have no phone number on the first screen (1).
12. Six of nine pages have no motion at all (1).
13. Headlines over two lines on phones: history, home, shop (1).
14. Events flyers on phones: a screen each, half empty (2).
15. Small: smooth scroll under reduced motion, merch tiles float forever, rooms buttons keep the gold focus ring, carry-out number not a link, "Replay the flight in" faint over the eagle.

## What reaching 8 needs beyond craft

- The bar's own photographs: food, the rooms, a crowd, the plane on the roof (all four reviewers; the largest single gain).
- Facts from the bar: merch and party prices, the happy hour offer, a drinks list.
- One eagle drawing style across the site (paid generation).
- Owner's choices the reviewers would trade: fewer materials per page, three or four WPT plates not nine, a short automatic opening with the full flight on Replay, a shorter phone home page.

## Fixed after this review (27 Dec, late)

Brandon asked for craft faults 1 and 3 only (his items 1 and 2).

- Desktop menu: the hero lead-in is sized to the navy half (48px at 1440, was 68px) and the navy fade runs a little further; each of the five banners has a navy fade from the left behind the section name and headline. Checked by eye at 1440 on all five banners; contrast not re-measured.
- Phone home deals: the day sits above the deal, the small print has its own line, the tiles are 26px wide. No deal name runs past two lines at 390 (was three and four). "WPT 01" no longer breaks.

Not re-scored by the reviewers. Estimate from their own figures: about 7.2 to 7.3 (design and usability each up about a tenth), accessibility about 8 once the banner contrast is re-measured.

