# SEO, local search, speed and launch readiness: The Landing Strip Bar & Grill
Reviewer: search / speed / technical. Date: 27 Dec 2026. Source: /Users/igx/Documents/landing-strip-1acaaa2/site. Live: https://landing-strip-bar-grill.netlify.app (CSS and JS byte-identical to source; HTML differs only in the ?v= string, live says b, source says d).
Skills loaded: claude-seo:seo-technical, seo-local, seo-schema, claude-site-audit:site-audit (all four loaded). The plugin helper scripts were not run (preview is noindexed/blocked); I used curl, source reads and Lighthouse 13 (npx, no global install, headless, mobile, simulated slow 4G).

## Scores (if the crawler block came off today)
- Search readiness 5/10. Titles, descriptions, one h1 per page, alt text and NAP are clean, but the menu exists only as JS-rendered text, JSON-LD is a 6-field stub with no hours/geo/menu, there is no canonical although every page answers on two URLs, and no sitemap.
- Speed 4/10. Home first visit is 8.8 MB over 53 requests with a measured mobile LCP of 17.5 s (the opening-sequence video); the menu page is light (1.17 MB, perf 78) but LCP is 5.4 s.
- Technical hygiene 6/10. HSTS and Brotli are on, no mixed content, no duplicate ids; but no X-Content-Type-Options, Referrer-Policy, frame or CSP headers, the 404 is Netlify's stock page, no manifest or theme-color, non-square icons, and HTML/CSS/JS are never cached.

## Lighthouse (mobile, headless, simulated throttling, live URL)
| Page | Perf | LCP | FCP | TBT | CLS | Weight | Reqs | SEO | Best practice |
|---|---|---|---|---|---|---|---|---|---|
| / | 62 | 17.5 s | 2.2 s | 140 ms | 0.005 | 8,805 KiB | 53 | 66* | 100 |
| /menu.html | 78 | 5.4 s | 2.0 s | 0 ms | 0.006 | 1,172 KiB | 32 | 66* | 100 |
*SEO 66 is only "is-crawlable" failing: the deliberate noindex. Nothing else failed in the SEO category.
Home LCP element: `div.intro video.c` (video/landing-1080.mp4). Breakdown: TTFB 697 ms, load delay 2.4 s, element render delay 14.4 s (waiting on the video bytes). Menu LCP element: `img/f-crabcakes-n.webp` (60 KB): 4.7 s load duration is bandwidth contention, not size (see finding 3).

## 1. What actually downloads
### Home page, first visit (no `ls-intro` in localStorage, no data-saver), order of discovery
1. index.html 56.8 KB raw (16 KB br)
2. fonts.googleapis.com css2 (1.4 KB, render-blocking, est. 1,457 ms in Lighthouse) then fonts.gstatic woff2 files (chain finishes about 6.4 s in the sim). `display=swap` is set, so text shows early; there are 11 weights across 5 families and Barlow Condensed is 4 weights.
3. css/site.css?v= 38.6 KB raw (10.2 KB br), render-blocking (est. 162 ms)
4. Images with no `loading=lazy` (13 on the page): logo icon 30 KB, wordmark svg 38 KB, hero s-bar-patch.webp 207 KB, props-bw.webp 139 KB, d-corona.webp 67 KB, s-crabdip-baguette.jpg 302 KB, four food webps (about 36 to 51 KB each), s-regular.jpg 207 KB, p-gameday.jpg 110 KB, z-club.jpg 219 KB. Most are far below the fold. No `fetchpriority`, no `<link rel=preload>` for the hero.
5. css/site.css pulls tex-grain.png 113 KB, tex-leather.jpg 70 KB, metal-plain.webp 45 KB.
6. js/site.js 57 KB raw (19 KB br), classic script at end of body (non-blocking in practice). It then fetches 7 data/*.json files with `cache:'no-cache'` and re-renders everything a second time (the JSON is already embedded in the page, 22 KB in menu.html).
7. `intro()` creates the opening overlay: `<video preload="auto">` baltimore-1080.mp4 **3.58 MB** and landing-1080.mp4 **2.51 MB** (both start at once, together 6.1 MB), plus cockpit.jpg 150 KB, flight.jpg 190 KB, runway.jpg 187 KB, intro-*.webp 150 KB. Sound (257 KB mp3) loads only when the visitor turns it on. Only data-saver skips the videos (site.js line 469). A first-time visitor on a phone downloads about 7 MB before the page underneath is calm.
8. 11 preview/ webps (about 700 KB, below the fold, known preview-only).
Lazy-loaded: 11 of 24 `<img>` on home; 1 of 13 on menu.
### Menu page
menu.html 44 KB (about 9 KB br), same CSS/fonts/JS, 12 eager images (s-bar-hd.jpg 248 KB, em-chef.png 142 KB, eaglet-arm.webp 137 KB, five food webps 48 to 65 KB, crab-dip 52 KB), preview images, the 7 JSON fetches. 1.17 MB, fine on 4G. The hero image has no priority hint and competes with 11 siblings.
### Referenced vs dead weight in site/img (script-verified against all HTML, CSS and JS)
img+video+audio = 15 MB + 5.8 MB + 252 KB on disk. 29 files / 4.57 MB are referenced by nothing: k-crabdip.png 581 KB, k-touchdown.png 516 KB, k-night.png 379 KB, logo-mascot.png 373 KB, plane.png 302 KB, f-smashburger.jpg 279 KB, f-crabcakes-hd.jpg 243 KB, f-crabdip-baguette.jpg 234 KB, s-bar.jpg 221 KB, s-refuel.jpg 194 KB, f-parm.jpg, f-steak.jpg, x-holiday-drinks.jpg, f-creamcrab.jpg, and about 12 old -m/-n/-t webp variants. They cost visitors nothing (not referenced) but do ship on Netlify and break the "WebP only" rule. logo-patch.png (632 KB) is listed by the owner as large; it is referenced only by shop.html.
Non-WebP files that ARE used: s-ravens.jpg 323 KB, badge-ace.png 308 KB, logo-wings.png 305 KB, s-crabdip-baguette.jpg 301 KB, s-bar-hd.jpg 248 KB, em-wings.png 244 KB, s-seconds.jpg 232 KB, z-club.jpg 219 KB, m-wall.jpg 213 KB, s-regular.jpg 207 KB, flight/runway/cockpit.jpg, og-home.jpg (fine as JPG), em-chef.png 142 KB, tex-grain.png 113 KB. Lighthouse estimates 1,396 KiB saved by better image delivery on home.
### Caching and compression (live)
- HTML, CSS, JS: `cache-control: public,max-age=0,must-revalidate` (Netlify default). The `?v=` strings buy nothing: every repeat view revalidates all three. Brotli is on (`content-encoding: br`).
- /img, /video, /audio: `max-age=604800` (7 days) from netlify.toml. PNG/JPG are not compressed (correct). No `immutable`.
- Missing rule: nothing sets a long cache on css/js even though they are versioned.
### LCP risk in plain terms
First-time visitors on a phone see a full-screen video overlay for the whole opening. The video is the largest paint, and it cannot paint until about 6 MB has started streaming, so Google's lab number is 17.5 s and a real first visit on a weak 4G connection is likely 8 to 15 s to a settled screen. Returning visitors skip it (the menu page and any later visit are 2 to 5 s). Field LCP (CrUX) will be dominated by whichever page people land on first from Google: that is the menu or home, so most landing visits from search will hit the intro unless they came before. CLS is excellent (0.005); only the unsized hero/food images are flagged (unsized-images 0.5) and they are absolutely positioned so nothing jumps.

## 2. On-page basics per page (all verified in source)
| Page | Title (chars) | Description (chars) | h1 | Notes |
|---|---|---|---|---|
| index | The Landing Strip Bar & Grill \| Middle River, MD (49) | 181 | "Middle River's #1 Refueling station." | description is cut near 155 on desktop, about 120 on phones: "Call (443) 596-8942" and "Open 7 days" fall off |
| menu | Menu & Chef Specials \| ... (52) | 181 | "Cleared for seconds / Flight menu" | good; "Kitchen until 10 PM" truncated |
| happenings | Events & Live Music \| ... | 165 | "Wheels up at 7 / Flight plan" | h1 is wordplay, no "events" or "live music" in h1 |
| kids | Junior Pilots Kids Menu \| ... | 162 | Junior Pilots Kids Menu | good |
| shop | The Landing Strip Supply Co. \| The Landing Strip Bar & Grill | 169 | Supply Co. | brand repeated twice in title |
| private-parties | Private Parties \| ... | 197 | "Upstairs, by reservation / The Officers' Club" | h1 reads "by reservation": conflicts with the no-reservations rule for the main bar (parties are booked directly, so reword); 197 chars too long |
| history | Our History \| ... | 156 | present | nav/footer call it "About", title says history: pick one |
| privacy / terms | fine | 99 / 86 (short, fine) | present | add `noindex` only if the owner wants them out; otherwise fine |
- Exactly one h1 per page confirmed; 12 h2 on home; heading outline is logical. Most h2s are stencil flourishes ("Holidays at the Strip", "Great prices, all week", "regulars say", "Three rooms, one roof", "Look for the plane"). Only "Chef specials", "Crab dip.", "Visit" and "Explore" carry searchable words; "bar", "restaurant", "Middle River" never appear in an h2 on the home page.
- Images: 0 without alt. Alt text is descriptive and useful (food, room, eagle pilot). Empty alt on 2 to 4 per page is correct (decorative logo/plane).
- Internal links: descriptive (Menu x10, Shop x9, Events x6, Private parties x4, About x3). No "click here". Footer "About" goes to history.html, "Events" to happenings.html. The URL names are weak but acceptable for a 9-page site; do not rename (no redirects exist yet), just choose canonical URLs.
- Menu is real text only after JavaScript. In the raw HTML of menu.html only 1 of 81 dish names appears (the string "Landing Strip"); the dishes, prices and descriptions live inside `<script id="site-data">` (22 KB of JSON) and are written into `<div data-menu="pf">` by `renderMenu()` in site.js. Googlebot and Bing render JS, so it will index, but later and less reliably; any crawler that does not run JS (AI answer engines, many link-preview and review-site scrapers, some voice assistants) sees an empty menu. The embedded copy only helps the file:// and fetch-failure case; it is JSON in a script tag, not indexable text.
- 404: stock Netlify "Page not found" page (no site-404.html in site/). No branding, no links back to the menu, phone, or home. Status code is a correct 404.
- Duplicate URLs: `/`, `/index.html`; `/menu` and `/menu.html` all return 200 (Netlify pretty URLs), no redirect between them, no canonical. http to https is a 301.
- Non-standard `<meta name="claude:search" content="Preview build of the website ...">` on every page: harmless to Google, but the text says "Preview build"; delete at launch.
- Hours Mon to Fri happy-hour text, address and phone are in a static footer on every page (not JS-dependent). Good.

## 3. Local search
NAP consistency: 3030 Eastern Blvd, Middle River, MD 21220 and (443) 596-8942 (tel:+14435968942) are identical on all 9 pages (footer, tel links, directions link). No variants. Phone and directions links are in the quick-actions bar on mobile. A Google Maps iframe (lazy) is on the home page only. Directions link: `google.com/maps/dir/?api=1&destination=...` on all pages. Good Google Business Profile hand-off; the Maps place link with a place id is on the home page and in reviews.json (rating 4.4, 300 reviews, as of 14 Dec).
Hours: settings.json (Mon to Sat 11 AM to 2 AM, Sun 10 AM to 2 AM, kitchen 10 PM, happy hour Mon to Fri 11 AM to 6 PM) matches the footer on every page. The settings note says hours come from the bar's Instagram bio; the punch list still asks the bar to confirm Monday closing. Hours exist in three places (settings.json, typed footer, and soon JSON-LD): generate the JSON-LD from settings.json in tools/sync-site-data.py so they cannot drift.
### Current JSON-LD (index.html only), verified
```
BarOrPub: name, address (street, locality, region, postal, US), telephone, servesCuisine [American, Seafood], sameAs [Instagram]
```
Valid JSON, valid type, absolute values. It is missing, in order of value:
1. `@id`, `url`, `image` / `logo` (og-home.jpg 1200x630 exists; a logo PNG should be square), `description`
2. `openingHoursSpecification`: Mon to Sat 11:00 to 02:00, Sun 10:00 to 02:00 (use closes "02:00"), plus `hasMap` (the Google Maps place URL)
3. `geo`: 39.3367263, -76.4088765 (taken from the Maps URL in reviews.json; verify against the Business Profile pin)
4. `hasMenu`: URL of menu.html (and a `Menu` > `MenuSection` > `MenuItem` block on menu.html built from data/menu.json: 81 items, prices exactly as posted; omit any item with "Price TBD" rather than guessing an Offer)
5. `acceptsReservations: false` (rule: guests call; private parties booked directly)
6. `sameAs` beyond Instagram: Google Maps listing, Facebook, Yelp, whichever are real (Yelp is already referenced in project notes as photo reference only; only link to pages the bar owns/claims)
7. `areaServed` (Middle River, Essex, Baltimore County) and `priceRange` only if the owner supplies it (do not invent)
8. Do NOT add `aggregateRating`: self-serving reviews on the business's own site are ignored by Google and can trigger a manual action; the visible 4.4 stars from Google are fine as page text.
9. Event: Google's Event rich result wants dated occurrences. The nights are weekly and live in data/events.json (Taco Tuesday, Wing Wednesday, Trivia 8:00P, Thursday live music 6:00P and DJ Ron 9:00P, Crab Cake Friday). A recurring `Event` with `eventSchedule` (byDay, startTime, repeatFrequency P1W) is valid schema.org but will not earn a Google rich result; only add it for live music/trivia/DJ and generate it from events.json so it never goes stale. Low priority.
10. BreadcrumbList: the site is one level deep (no sections under pages); only history/kids/private-parties would qualify. Skip; very low value.
11. Also add `WebSite` (name, url) and, on privacy/terms nothing. On the other eight pages only a small shared block is needed (or a single `@graph` that all pages reference by `@id` of the home block).
Type choice: `BarOrPub` is right (Google Business Profile category likely "Bar & grill" or "American restaurant": make sure Profile primary category = Bar & Grill and the schema matches; add `Restaurant` as a second `@type` only if the Profile primary is Restaurant).
Bing Places and Apple Business Connect are not mentioned anywhere in docs/go-live-punch-list.md; they feed Siri, Maps, and ChatGPT local answers.
Review/GBP hand-offs on the site: "Get directions" link present on all pages; review link exists on home (data-rate). Add a "leave a review" link target once the Business Profile review URL is known.

## 4. Security and hygiene (live headers)
Present: `strict-transport-security: max-age=31536000; includeSubDomains; preload`, HTTPS 200, http to https 301, Brotli, `x-robots-tag` (deliberate).
Absent (verified with curl -I on /, /menu.html, /css/site.css, /img/*): `X-Content-Type-Options`, `Referrer-Policy`, `Content-Security-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy`. netlify.toml has headers only for caching and the noindex.
A workable CSP, checked against the code (no eval, no `new Function`, no blob:, no inline `<script>` that executes; JSON and JSON-LD blocks are data and are not blocked; 81 inline `style="..."` attributes on the home page force `'unsafe-inline'` for styles; the Motion library is self-hosted at js/vendor):
`default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self'; frame-src https://www.google.com; connect-src 'self'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'; object-src 'none'`
Re-test the contact form once it posts somewhere (form-action and connect-src must then allow that endpoint) and the Instagram link (a plain link needs nothing). Ship it as Report-Only for a week first.
Referrer-Policy: the Maps iframe uses `referrerpolicy="no-referrer-when-downgrade"` (fine); site default should be `strict-origin-when-cross-origin`.
Icons: `favicon.png` is 96x94 (not square, 22.8 KB), `apple-touch-icon.png` is 180x176 (not 180x180). `/favicon.ico` is not in site/ (origin 404, `fwd-status=404`) but returns 200 with a 15 KB generic icon from Netlify's edge (3-size .ico), so Google and old browsers may pick up Netlify's icon, not the bar's. No `site.webmanifest` (404), no `theme-color`, no 192/512 icons. Social preview: og:title/description/url/image(1200x630)/alt and twitter summary_large_image are on all nine pages with one shared image (og-home.jpg); all og:url values point at netlify.app (known). Privacy/terms reuse the home image.
HTML validity: no duplicate ids, no dangling #anchors on any page; `lang="en"` everywhere; each page has a skip link. The home page has 81 inline style attributes (hard to maintain, and the reason `unsafe-inline` is needed); not a validity error. The hero `<img class="c">` elements have no width/height (Lighthouse unsized-images 0.5).
Data-hygiene: data/holiday.json line 31 has `"photo": "img/x-holiday-drinks.webp"`; that file does not exist (live 404) but no code renders that top-level field (site.js line 277 only draws the per-cocktail photos), so nothing breaks on screen. A dangling reference, not a visible bug. Delete it with the holiday block after 31 Dec.

## Ranked findings (max 14)
1. **P1: Home first visit is 8.8 MB; LCP 17.5 s lab.** index.html via site.js `intro()` lines 468 to 480 (`preload="auto"` on baltimore-1080.mp4 3.58 MB and landing-1080.mp4 2.51 MB, both at once). Fix: start only the first clip, `preload="metadata"` for the second (load it on the previous clip's `playing`/timeupdate), add a 720p or about 1 MB mobile variant, and skip the videos on `connection.effectiveType` of 2g/3g/slow-2g and on width under 600 px; keep a poster still that can be the LCP.
2. **P1: Menu dishes are not in the HTML.** menu.html: 1 of 81 dish names in raw text; items written by `renderMenu()` from JSON. Fix: extend tools/sync-site-data.py to also write the rendered menu (names, descriptions, prices) into the `data-menu` containers, so the same markup exists before JS (JS can then just update).
3. **P1: No priority and no lazy-loading on images.** index.html: 13 eager images including 5 JPGs below the fold (about 1 MB); menu.html hero `f-crabcakes-n.webp` is LCP 5.4 s with 4.7 s load duration. Fix: `loading="lazy" decoding="async"` on everything below the first screen; `fetchpriority="high"` on the first food hero (menu) and `<link rel=preload as=image>` for the home hero `s-bar-patch.webp`; add width/height to hero images.
4. **P1: JSON-LD is a stub and only on the home page.** index.html one line: no hours, geo, url, image, hasMenu, acceptsReservations. Fix: add the fields in section 3 (generate from settings.json), `Menu` on menu.html, a small `WebSite`/`BarOrPub` `@id` reference on every page.
5. **P1: Duplicate URLs and no canonical.** `/` and `/index.html`, `/menu` and `/menu.html` all 200 (curl). Fix on launch day: self-referencing `<link rel="canonical">` on each page using the final host and the `.html` form (what the internal links use), plus netlify.toml 301 for `/index.html` to `/` and for extensionless to `.html` (or the reverse), then a sitemap listing the 9 canonical URLs.
6. **P1: Security headers.** Live responses lack X-Content-Type-Options, Referrer-Policy, CSP, frame-ancestors. Fix: add a `[[headers]] for="/*"` block in netlify.toml with `X-Content-Type-Options = "nosniff"`, `Referrer-Policy = "strict-origin-when-cross-origin"`, `Permissions-Policy = "camera=(), microphone=(), geolocation=()"` and the CSP above (Report-Only first).
7. **P1: Fonts block first paint.** Google Fonts stylesheet is render-blocking (about 1.46 s est.), and loads 5 families / 11 weights, then woff2 chains until about 6.4 s in the sim. Fix: self-host the used weights as woff2 (OFL, allowed) with `font-display:swap` and `rel=preload` for Anton and Barlow 400; drop unused weights (Barlow Condensed 400 and 800 on home; B612 Mono only inside the intro). That also removes the third-party request, a privacy-policy line, and a CSP entry.
8. **P1: Page weight in /img.** 29 unreferenced files (4.57 MB, led by k-crabdip.png 581 KB, k-touchdown.png 516 KB, k-night.png 379 KB, logo-mascot.png 373 KB, plane.png 302 KB) and referenced PNG/JPG that the rule says should be WebP (s-crabdip-baguette.jpg 301 KB, z-club.jpg 219 KB, s-regular.jpg 207 KB, flight/runway/cockpit.jpg 528 KB for the intro, em-chef.png 142 KB, tex-grain.png 113 KB). Fix: convert used files to WebP at about q78 with 800/1200 px variants and `srcset`, move the dead ones to assets-src/ (git mv), keep og-home.jpg.
9. **P2: Caching.** HTML/CSS/JS are `max-age=0,must-revalidate`, so `?v=` does nothing. Fix: netlify.toml `for="/css/*"` and `for="/js/*"` `public, max-age=31536000, immutable` only if the filenames are versioned (rename to site.<hash>.css by the sync tool) or `max-age=86400` as a safe middle; give /img `immutable` once files are renamed on change.
10. **P2: 404 page.** Stock Netlify page. Fix: add site/404.html (same header/footer, links to Menu, Events and the phone number); Netlify serves it automatically with a 404 status.
11. **P2: Titles/descriptions.** Home and menu descriptions are 181 chars (cut at about 155; phone and "7 days" lost), private-parties 197, shop title repeats the brand. Fix: put the city and hook in the first 120 characters ("Bar & grill by Martin State Airport in Middle River. Crab dip, wings, live music. Open 7 days. (443) 596-8942."); reword the private-parties h1 "by reservation" to "private parties, booked with the bar".
12. **P2: Home headings have no search words.** Eleven h2 on home are brand flourishes. Fix: keep the stencil style but put a plain phrase in each h2's real text ("Weekly specials", "Menu", "Events", "Private parties", "Visit The Landing Strip in Middle River") or add visually-styled sr-only text; the h1 can stay.
13. **P2: Icons and manifest.** favicon 96x94 and apple-touch 180x176 (not square), no /favicon.ico (returns the 404 body), no manifest, no theme-color. Fix: square 32/180/192/512 PNGs, a real favicon.ico (otherwise Netlify's generic icon is served), `site.webmanifest`, `<meta name="theme-color" content="#13294B">`.
14. **P2: Local listings off-site.** No mention of Bing Places, Apple Business Connect, or a single canonical `sameAs` set; the site's hours exist in three places. Fix: claim Bing and Apple listings with the same NAP, set the Business Profile Website field to the final canonical home URL, and generate footer hours plus JSON-LD from settings.json in the sync tool.
Also: delete the `claude:search` meta ("Preview build...") on launch; dangling `photo` in data/holiday.json line 31 (field unused).

## Launch-day checklist (in order)
1. Choose the final domain; add it in Netlify, wait for HTTPS, set it as primary, confirm www vs apex redirect (one 301 hop) and that HSTS is served.
2. Replace the netlify.app host in every `og:url`, `og:image`, `twitter:image` (all 9 pages) and in the new canonical, JSON-LD `url`/`@id`, and sitemap. Delete the `claude:search` meta.
3. Add canonical links, the extensionless/`index.html` 301s in netlify.toml, and `site/404.html`.
4. Add JSON-LD (BarOrPub full block, Menu on menu.html) and validate the rendered pages in Google's Rich Results Test and the Schema validator.
5. Add the security-header block (CSP in Report-Only first) and the long-cache rules; redeploy.
6. Replace `site/robots.txt` with `User-agent: *` / `Allow: /` plus `Sitemap: https://<domain>/sitemap.xml`; add sitemap.xml (9 URLs, lastmod). Leave privacy/terms in, they are public.
7. LAST: delete the `X-Robots-Tag` `[[headers]]` block in netlify.toml (the one marked REMOVE) and push; then `curl -I` the home page and confirm no `x-robots-tag`, and `curl` robots.txt shows Allow.
8. Search Console: add the domain property (DNS TXT), submit the sitemap, run URL Inspection on `/` and `/menu.html` (look for the rendered menu text in the "rendered HTML" tab).
9. Bing Webmaster Tools (import from Search Console) and IndexNow ping; Bing Places and Apple Business Connect claimed with the same NAP.
10. Google Business Profile: set Website to the canonical home URL, add Menu link to menu.html, confirm hours (incl. Monday close) match settings.json, add the booking-by-phone note.
11. Re-run Lighthouse mobile on `/` and `/menu.html` (targets: LCP under 4 s on first visit, perf above 85) and check CrUX after 28 days.

## Re-test after the fixes (27 December, evening)

Same method: Lighthouse 13 by npx, headless, mobile, simulated slow 4G, live preview address, one run per page.

| Page | Perf | LCP | FCP | TBT | CLS | Weight | Reqs | SEO | Best practice |
|---|---|---|---|---|---|---|---|---|---|
| / before | 62 | 17.5 s | 2.2 s | 140 ms | 0.005 | 8,805 KiB | 53 | 66* | 100 |
| / after | 98 | 2.3 s | 1.3 s | 30 ms | 0.002 | 4,887 KiB | 44 | 69* | 100 |
| /menu.html before | 78 | 5.4 s | 2.0 s | 0 ms | 0.006 | 1,172 KiB | 32 | 66* | 100 |
| /menu.html after | 100 | 1.5 s | 1.3 s | 10 ms | 0 | 448 KiB | 24 | 69* | 100 |

*Only "is-crawlable" fails, the deliberate noindex.

Both targets from step 11 are met in the lab (LCP under 4 s, performance above 85). The two opening clips are still 2.9 MB of the home page's 4.9 MB. Lab numbers from one run; real phones are checked in CrUX 28 days after launch. Still flagged by Lighthouse: site.js is not minified, CSS is render-blocking, one-day cache on CSS and JS, some pictures larger than shown (s-crabdip-baguette.webp 276 KiB).
