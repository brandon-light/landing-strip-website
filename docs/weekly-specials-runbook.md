# Weekly specials update (every Thursday)

Brandon, 23 December 2026: the bar posts new Chef Specials every Thursday. Once the site is live he wants
this done every Thursday: check the bar's Instagram, put the new specials on the site, make new pictures,
publish. Not scheduled yet: it starts once the site is live. He decided the same day that each week's
update waits for his OK (see the end).

## Steps

1. Open the bar's Instagram and find this week's Chef Specials post. Also read the week's event posts.
   If there is no new post yet, change nothing and say so. Never guess a dish, a price or a date.
2. File the current week: copy `site/data/specials.json` to `docs/specials-archive/<week_of>.json`.
3. Edit `site/data/specials.json`: `week_of` (the Thursday), `source`, every item's name, price and
   description exactly as posted (dish names verbatim), the dessert line, and which item is `featured`.
   A price that is not in the post is "Price TBD".
4. Pictures: one for the featured item, one for the dessert if it changed. Same honest style as the
   coconut shrimp picture: round white plate on the marble-look table, natural light, the room soft behind,
   no wooden table tops, nothing over-styled. Model: Nano Banana Pro Edit on Atlas Cloud, $0.14 a picture,
   with `assets-src/generated/food-2026-12-19/shrimp-a.jpg` as the table and room reference. Save originals
   in `assets-src/generated/food-<date>/`, log them in `assets-src/generated/SOURCES.md`, and put the web
   copy in `site/img/preview/` (or in `site/img/` and the `photo` field once Brandon has approved generated
   pictures for the real address).
5. Update `site/data/events.json` if the week's event posts changed anything.
6. Run `python3 tools/sync-site-data.py`, bump the `?v=` tag on all nine pages.
7. Check the home and menu pages at 1440 and 390 wide: pictures load, no sideways scroll, no console errors.
8. Commit, push, publish (see CLAUDE.md for how the preview is published).

## Brandon's OK, every week

Brandon, 23 December 2026: "Wait for my OK." The update never publishes on its own.

- Steps 1 to 3 and 5 can be prepared without asking (reading Instagram and editing the data files on this
  computer cost nothing and publish nothing). Do not commit, push or publish them yet.
- Then stop and send him one short note: what the bar posted, what changes on the site, and how many
  pictures are needed at what cost (model and price, for example "2 pictures on Nano Banana Pro Edit,
  $0.28"). Wait for his yes.
- On his yes: make the pictures (step 4), then steps 6 to 8.
- No standing picture budget has been agreed. The weekly yes covers that week's quoted cost and nothing
  more. (Asking once for both the pictures and the publishing is how this was set up after his answer; he
  did not word it that way himself, so change it if he wants the two asked separately.)
- If he does not answer, the site keeps last week's specials. `specials.json` hides the section nine days
  after `week_of`, so a stale week does not stay up for long.
