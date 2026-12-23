# Weekly specials update (every Thursday)

Brandon, 23 December 2026: the bar posts new Chef Specials every Thursday. Once the site is live he wants
this done every Thursday: check the bar's Instagram, put the new specials on the site, make new pictures,
publish. Not scheduled yet. Two things need his answer before it runs on its own (see the end).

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

## To settle with Brandon before this runs unattended

- Publish on its own, or wait for his OK each week?
- A standing picture budget (for example up to $0.56 a week), since paid generation needs his yes.
