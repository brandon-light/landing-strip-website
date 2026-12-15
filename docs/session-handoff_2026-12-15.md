# Session handoff, 15 December 2026

Branch: `redesign-landmark` (pushed). `main` and the live site are unchanged.

## What happened

1. Design review (`docs/design-review_2026-12-15.md`), restaurant references, type options and a full "landmark" home mock-up (`site/_mock-landmark.html`, git-ignored).
2. Brandon preferred the current site. He asked for mock-up v2: the current home with the landmark header, fuel sign, rooms frame and wider panels, plus his own list of changes. Built as `site/_mock-home-v2.html` (git-ignored); side by side at `site/_mock-compare-v2.html`.
3. The eagle at the bar was regenerated with the logo's face and the round patch on his chest. Atlas Cloud, Nano Banana Pro Edit, 4 × $0.14 = $0.56, approved. Brandon picked version 2 (`assets-src/gen/eagle-2026-12-15/`, now `site/img/s-bar-patch.webp`).
4. Brandon said "Yes, build it": mock-up v2 is now the real home page on the branch.

## What the home page is now

Header with the full logo (on every page) · eagle hero, "Middle River's #1 refueling station", Google rating and open-now dot · chef specials card floating over the 1942 B-26 photo, with desserts and a Tonight panel · holiday drinks with photos and snow (no dates) · fuel prices sign with a picture per day · Will fly for crab dip (unchanged) · reviews (unchanged) · white split-flap flight schedule with every event and the holiday closures · three rooms, one roof · The Landing Strip Supply Co. · history teaser (A-10s) linking to the new `history.html` · hours and directions set into a hangar front. The runway graphics are gone.

Buttons across the site now use the body face in sentence case. The shop is renamed The Landing Strip Supply Co. everywhere (CLAUDE.md updated).

## Placeholders: must be replaced before this branch goes to main

Placeholder photos live in `site/_mock-ph/` (git-ignored) and show only on localhost; on the live site those slots show words only.

- The Hot Popper (featured special): `specials.json` → `photo`.
- Desserts: `specials.json` → `dessert_photo`.
- Wednesday wings, Thursday drinks, Sunday wings on the fuel sign; tacos, wings and drinks in the Tonight panel: `deals.json` → `photo`, `tonight_photo`.
- Pilots' Bar close-up in the rooms frame: the live site shows `img/s-regular.webp` until a real bar photo is added (`data-ph` on that image).

Brandon said he will get photos.

## Still open

- Brandon will send ideas for the specials underlay and the white flipboard.
- Holiday drink photos are crops from the bar's own flyer and are small (about 250px wide); sharper copies or an upscale would help.
- Confirm the Maryland Air National Guard still flies A-10s from Martin State before launch (history teaser and history page).
- "#1" in the headline is Brandon's call.
- Inspector at the end: 4 FAIL, 5 WARN, all defended: the two photo scrims, the four brand typefaces set in CLAUDE.md, a false "eyebrow" (the rooms button above the next section's heading), the fixed phone tab bar over text, the brand's Paint White, 30 font sizes (inherited; tidy later), no footage yet.
- Earlier list: party form email, Monday closing time, B-26 history sentence, video production (needs a quote), Netlify linking.
