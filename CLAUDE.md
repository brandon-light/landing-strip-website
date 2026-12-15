# The Landing Strip Bar & Grill website

Website for The Landing Strip Bar & Grill, 3030 Eastern Blvd, Middle River, MD 21220.
Built by Brandon (GitHub `brandon-light`) for his cousin's bar. It replaces an old Wix site.

Read `docs/HANDOFF.md` before starting work. It has the current state and the next jobs.

## Layout

- `site/` is the public website and the source of truth. Plain HTML, CSS and JS, no build step. Edit these files directly.
- `site/js/site.js` holds all behavior, including the opening sequence (`intro()`).
- `site/css/site.css` holds all styles. Pages also carry inline styles from the design export.
- `site/data/*.json` holds the content most likely to change. `site/js/site.js` reads it, with a copy embedded in each page; run `python3 tools/sync-site-data.py` after editing a data file.
- `site/img/` holds WebP files only. The original JPG and PNG files are in `assets-src/img/` and are not published.
- `docs/` is working material and is not published: the full brief, brand guide text, handoff notes, video plan.
- `tools/legacy-generator/` is reference only. Do not run it. See its README.
- `netlify.toml` publishes `site/` with no build command.

## Preview

    python3 -m http.server 8000 --directory site

Then open http://localhost:8000. To replay the opening sequence, use "Replay the flight in" on the home page or add `#replay` to the address.

## Brand rules that always apply

- Family-friendly, always. The name has an adult double meaning, so nothing suggestive, ever.
- Menu item names are printed exactly as on the bar's latest posted menu, for example "The Kick Ass Quesadilla" (Brandon, 14 December 2026). The family-friendly rule covers our own copy and imagery, not the bar's dish names.
- Voice: a local Maryland pub with bar food and a middle-income crowd. Plain and friendly, never upscale.
- The bar does not take regular table reservations. Guests call. Private parties and special events are booked directly with the bar (Brandon, 14 December 2026).
- Always pair "The Landing Strip" with "Bar & Grill" and the plane.
- Never invent prices, hours or facts. Use "Price TBD" where a price is unknown.
- "Wheels down, glasses up" appears only next to bar or nightlife content.
- The eagle is the host. He never covers the food.
- Guest photos from Yelp are reference only and never go on the site.
- The home page lands on the eagle at the bar with a beer, never the building exterior.
- The shop is "The Landing Strip Supply Co." (renamed from Eagle Squadron Supply Co. by Brandon, 15 December 2026; the live pages still say the old name until the redesign is built) and stays in preview mode: no cart, no payments.
- Brunch is every Sunday from 10 AM (Brandon, 13 December 2026). It replaces the earlier rule that brunch was only an occasional event.

## Design system

- Logos: 02 Modern Mascot is primary. 01 Squadron Patch for badges and merch. 05 Aviator Wings for the Officers' Club and special awards.
- Type (changed 14 December 2026): Anton for headlines (`.h`), Barlow Condensed for subheads (`.d`), Barlow for body, and Stardos Stencil for markings (`.st`): room names, day labels, the Supply Co. name. Brandon removed the cursive lead-ins as machine-made, then asked for the stencil back. Yellowtail is not loaded. B612 Mono is used only inside the opening sequence.
- Color: Flight Navy `#13294B`, Tiger Desert Tan `#C9A66B`, Shark Red `#C8202F`, Wing Gold `#E8B43A`, Runway Cream `#F5EEDC`. Page base is warm white `#FBF8F1`, dark is `#0B1728`. Black-and-white set (added 14 December 2026): Charcoal `#17191C`, Asphalt `#2A2C2F`, Hangar Grey `#D6D5D0`, Paint White `#F4F2EC`.
- The owner asked for more white and lightness and less saturation. Tan and cream are the secondary colors. The header is one slim row on cream.
- No small label above a heading, no numbered waypoint plates between sections, and no cursive lead-in with a two-tone headline. One headline, one colour, two lines at most (Brandon, 14 December 2026).
- No drawn textures: no CSS steel, leather, graph paper, grain, rivets or rows of dots. Rivets and metal are welcome only as real photographs (the silver aircraft-skin photo), shown as a picture. Brandon, 14 December 2026: details must look like top agency work, "not dots on a screen".
- Keep the aviation character. After the clean-up Brandon said the site felt sanitized (14 December 2026). It comes from a few large, real things, not small decorations: photographs of real aircraft, stencil markings, the split-flap board, aviation wording in headlines ("refueling station", "fuel prices"), and runway 15/33, which is Martin State Airport's real runway.
- Vintage landmark feel (Brandon, 14 December 2026): the bar should look like it has been around. Part of each page goes black and white: real aircraft photographs in greyscale, grey fields, the runway in asphalt. Colour stays for food, the eagle and the apparel.
- Supply Co. shows the real apparel (tees on hangers, people wearing them), never just the logo art.
- Archive photographs come from the Library of Congress (public domain, 1942 Office of War Information photos of the Glenn L. Martin plant). Cropped masters and their catalogue records are in `assets-src/archive/loc/SOURCES.md`. A caption says what the picture shows and credits the Library of Congress; an archive or stock photo is never presented as the bar's own plane, room or people.
- Corners are 4px or less. Nothing at rest has a shadow.
- Quality bar: it should look like a top agency built it, and stay easy to use on a phone.

## Working rules

- Check every change at 1440px and 390px wide. No horizontal scrolling, no console errors.
- Respect `prefers-reduced-motion`: the opening sequence must not auto-play under it.
- Commit small and describe what changed. Pushing to `main` publishes the site once Netlify is linked.
- Spending money (video or image generation) needs Brandon's approval of the quoted cost first.
