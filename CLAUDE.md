# The Landing Strip Bar & Grill website

Website for The Landing Strip Bar & Grill, 3030 Eastern Blvd, Middle River, MD 21220.
Built by Brandon (GitHub `brandon-light`) for his cousin's bar. It replaces an old Wix site.

Read `docs/HANDOFF.md` before starting work. It has the current state and the next jobs. `docs/go-live-punch-list.md` lists what must be done before the site goes live; keep it current.

## Layout

- `site/` is the public website and the source of truth. Plain HTML, CSS and JS, no build step. Edit these files directly.
- `site/js/site.js` holds all behavior, including the opening sequence (`intro()`).
- `site/css/site.css` holds all styles. Pages also carry inline styles from the design export.
- `site/data/*.json` holds the content most likely to change. `site/js/site.js` reads it, with a copy embedded in each page; run `python3 tools/sync-site-data.py` after editing a data file.
- `site/img/` holds WebP files only. The original JPG and PNG files are in `assets-src/img/` and are not published.
- `docs/` is working material and is not published: the full brief, brand guide text, handoff notes, video plan.
- `tools/legacy-generator/` is reference only. Do not run it. See its README.
- `site/js/vendor/` holds Motion 15.0.3 (motion.dev, MIT licence, added 20 December 2026 at Brandon's request). `site.js` loads it only on the home page, only when the fly-by strip above "Look for the plane" is near, and never under reduced motion.
- The footer sits outside `<main>` on every page, cream with no rule above it: the logo (the largest thing, sign-off small and centred under it), Visit, Hours, Explore; then a Flight Navy band that ends the page, holding the legal row (Privacy Policy, Terms of Use) and the page's photo credits in the smallest text, last. The home page footer has no Hours column because the hours plate sits directly above it; the name, address and phone stay in every footer, written the same way. The footer hours are typed by hand, so change them there when `site/data/settings.json` changes.
- The runway centre line shows only between sections, never through a section's content. A block that straddles the page centre gets a solid background (`.rm`, `.vh-hd` on phones). The one exception is the heading of "Look for the plane" on wide screens, where the line runs between the heading and the address line (Brandon, 20 December 2026).
- The "About" tab in the header is `site/history.html`.
- `netlify.toml` publishes `site/` with no build command.
- Preview site (created 20 December 2026): Netlify project `landing-strip-bar-grill`, https://landing-strip-bar-grill.netlify.app, site id `c70c8061-badd-4810-9139-8bd1280bd53a`. It is not linked to GitHub. To publish, export a clean copy (`git archive HEAD site netlify.toml | tar -x -C <empty folder>`) and upload that folder with the Netlify deploy tool, so the git-ignored `site/_mock-*` files never go up. It sends a noindex header and asks visitors for a Netlify team login until Brandon decides otherwise.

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
- The shop is "The Landing Strip Supply Co." (renamed from Eagle Squadron Supply Co. by Brandon, 15 December 2026) and stays in preview mode: no cart, no payments.
- Brunch is every Sunday from 10 AM (Brandon, 13 December 2026). It replaces the earlier rule that brunch was only an occasional event.

## Design system

The classic look is the one we take forward (Brandon, 17 December 2026). It is the 13 December design, which he found more cohesive than the 14 and 15 December restyles, carrying the current content. It lives on branch `classic-content-refresh`. The earlier restyle rules (no cursive lead-ins, no waypoint plates, no drawn textures, no shadows at rest) are retired for this look.

- Logos: 02 Modern Mascot is primary and sits in the header with "The Landing Strip" and "Bar & Grill" under it. 01 Squadron Patch for badges and merch. 05 Aviator Wings for the Officers' Club and special awards.
- Type: Anton for headlines (`.h`), Stardos Stencil in capitals for the lead-in over a headline (`.s`; it replaced the Yellowtail script on 18 December 2026, Brandon, about 0.64 of the old script size, no tilt), Stardos Stencil for signs and markings (`.st`), Barlow for small data lines (`.m`; B612 Mono stays only on the flight schedule and in the opening sequence, Brandon, 27 December 2026). Type sizes follow one scale (same date): 14, 16, 20, 26, 36, 48, 68, 96, 150px, with fluid headlines running between two steps; the split-flap tiles, the hangar sign and the giant "Crabdip." are sized to their pictures and sit outside it (`tools/type-scale.py` applies the scale), Barlow Condensed for subheads and buttons (`.d`, `.b`), Barlow for body.
- One headline pattern on every section: a stencil lead-in in red or gold over an Anton line, for example "Great prices, / all week" or "Three rooms, / one roof".
- Color: Flight Navy `#13294B`, Tiger Desert Tan `#C9A66B`, Shark Red `#C8202F`, Wing Gold `#E8B43A`, Runway Cream `#F5EEDC`. Page base is warm white `#FBF8F1`, dark is `#0B1728`. Hangar grey `#D6D5D0` and asphalt `#2A2C2F` for the board frame and the hangar.
- The materials, used again and again rather than adding new ones: blueprint paper (`.bp`), brushed aluminium plates with rivet strips (`.al`, `.rv`), leather for the Officers' Club (`.lt`), white-bordered photo prints, split-flap tiles (`.fl`), navy caption bars on photos.
- The home page runs as a flight: a WPT plate before each section, numbered in page order. Keep the plate numbers in step when a section is added. The altitude rail on the left was removed (Brandon, 20 December 2026); do not bring it back without a mock-up he has approved.
- Archive and aircraft photographs are shown in black and white. Colour stays for food, drinks, the eagle and the apparel.
- Keep the aviation character: real aircraft photographs, stencil markings, the split-flap board, aviation wording in headlines ("refueling station"; the deals heading was "Fuel prices" until Brandon changed it to "Great prices, all week" on 20 December 2026), and runway 15/33, which is Martin State Airport's real runway.
- Archive photographs come from the Library of Congress (public domain, 1942 Office of War Information photos of the Glenn L. Martin plant). Cropped masters and their catalogue records are in `assets-src/archive/loc/SOURCES.md`. A caption says what the picture shows and credits the source; an archive or stock photo is never presented as the bar's own plane, room or people. Photo credits sit in the footer.
- Standing instruction (Brandon, 23 December 2026): "everything that I see on this computer [is] to always be published and pushed to the live Netlify." After every change that he can see on localhost, commit, push and republish the preview without asking. The one thing held back is other people's photos (Google and Yelp guest photos in `site/_mock-ph/`): tell him when one is in view on localhost and not on the preview.
- The preview is public but closed to crawlers: `site/robots.txt` disallows everything except link-preview fetchers, and `netlify.toml` sends a noindex header. Both come off at launch. Link preview tags (`og:*`) on every page point at the preview address and `img/og-home.jpg`; change the address at launch.
- Preview pictures (Brandon, 23 December 2026): generated pictures he wants on the Netlify preview live in `site/img/preview/` and show on localhost and on `landing-strip-bar-grill.netlify.app` only, never on the real address (`PREVIEW` in `site/js/site.js`). Online photos (Google, Yelp, stock comps) never go in that folder.
- Placeholder photos live in `site/_mock-ph/` (not published) and show only on localhost, tagged "Placeholder photo". Real photos go in the data files' `photo` fields. Exception: the four holiday drink pictures (`site/img/h-*.webp`) are generated from the bar's own Christmas Cocktails flyer and Brandon approved them for the site on 20 December 2026.
- Two button styles only (Brandon, 20 December 2026). On light surfaces `.b.n` (and a link with `.b.r`): navy, turns red. On dark surfaces `.b.g` or `.b.cr`: gold outline, turns cream. Both lift 2px. Never a navy button on a dark panel or a gold-outline button on a light one. A `span.b.r` is a red deal badge, not a button.
- The fuel prices panel is cream with a dark red stencil lead-in, navy headline and navy price tiles, so the home page alternates dark and light sections.
- The header stays on screen while scrolling at 721px and wider (Brandon, 20 December 2026). Phones keep the bottom bar instead.
- Thursday's deal is two drinks for $1 (Brandon, 20 December 2026; `241` in `deals.json` shows as 2 FOR $1). The bar's Instagram says "2-for-1", so the bar should confirm before launch.
- The flight schedule board stays as it is (Brandon, 20 December 2026, after two remodels). The fuel sign puts the deal name beside the price ("$1 WINGS").
- Corners are 4px or less. Shadows only on the floating cards and plates. The waypoint (WPT) tags carry a soft drop shadow, not a hard line, and a photographed rivet in each corner (`site/img/rivet.webp`, cut from the same skin photo; Brandon, 20 December 2026).
- Quality bar: it should look like a top agency built it, and stay easy to use on a phone.

## Working rules

- Check every change at 1440px and 390px wide. No horizontal scrolling, no console errors.
- Respect `prefers-reduced-motion`: the opening sequence must not auto-play under it.
- Commit small and describe what changed. Pushing to `main` publishes the site once Netlify is linked.
- Spending money (video or image generation) needs Brandon's approval of the quoted cost first.
