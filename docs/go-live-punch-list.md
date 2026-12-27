# Go-live punch list

The Landing Strip Bar & Grill website. Started 20 December 2026. Branch: `classic-content-refresh`.

Tick an item when it is done and add the date. New items go at the end of their group.

## 1. Must be done before the site goes live

- [ ] **Food and drink photos.** The Hot Popper, desserts, wings, drinks and the Pilots' Bar close-up are placeholders that show only on localhost. Each needs a real photo from the bar, or Brandon's approval to publish a generated one.
- [ ] **Private party form.** It checks the fields but sends nothing. It needs an email address at the bar to send to, then a test.
- [ ] **Privacy Policy and Terms of Use.** Both are drafts. The owner or a lawyer reads them. Lines that are the owner's call: "we do not sell or rent your information", the under-13 line, the Maryland governing-law line, the private party wording.
- [ ] **Stock photo licence.** Confirm the licence for the propeller photo and the aircraft-skin photos covers a business website.
- [ ] **Web address.** Decide the live address. Then add `sitemap.xml`, `robots.txt`, canonical links, and the business details for search engines (name, address, phone, hours) on every page; today they are on the home page only.
- [ ] **Hosting.** Link the repository to Netlify.
- [ ] **Which version goes live.** `classic-content-refresh` replaces `main` only on Brandon's yes.
- [ ] **Holiday content.** Christmas closures and the holiday cocktails run through 31 December 2026. Replace or remove them before or at launch, whichever comes first.

- [ ] **Thursday drinks price.** The site says "2 for $1"; the bar's own flyers (20 and 24 December) say "2 for 1 drinks all day". The bar confirms which, before launch. (Raised to launch-blocking by the 27 Dec copy review.)
- [ ] **Room and crowd pictures.** The Officers' Club picture (`z-club.jpg`) and the event pictures (`p-band`, `p-dance`, `p-family`, `p-gameday`) have no recorded source and no caption. Replace with the bar's own photographs, or caption them plainly; a picture is never presented as the bar's own room or people unless it is.
- [ ] **Shop claims.** "The gear is on the merch wall by the host stand" and "For sale at the bar only, for now" (shop page and home) are unconfirmed. The bar confirms, or the lines become "A first look. Nothing is for sale yet."
- [ ] **404 page.** There is none. Add `site/404.html`, plus redirects from the old Wix addresses.
- [ ] **Search basics.** Menu text written into the page's HTML (only 1 of 81 dish names is there today), full business details on every page, canonical links and redirects for the doubled addresses, security headers. Detail in `docs/design-review_2026-12-27.md` section 3.
- [ ] **New Year's Eve and New Year's Day.** The 31 December board mixes regular Thursday rows with New Year's Eve; New Year's Day hours are not stated. Fix before 31 December.

- [ ] **Remove the noindex header.** `netlify.toml` sends `X-Robots-Tag: noindex, nofollow` on every page while the site is a preview at landing-strip-bar-grill.netlify.app. Delete that block the day the real web address goes live, or Google will never list the site.

## 2. Facts for the bar to confirm

- [ ] Monday closing time.
- [ ] The Maryland Air National Guard still flies A-10s from Martin State Airport.
- [ ] The B-26 sentence on the About page.
- [ ] "Middle River's #1 refueling station": keep the "#1" or reword.
- [ ] The Instagram handle `@thelandingstrip.middleriver`.
- [ ] Hours in the footer match `site/data/settings.json` (the footer hours are typed by hand).
- [ ] Happy hour: "Mon to Fri, 11 AM to 6 PM" appears in 11 places and states no offer. Confirm the hours and what the offer is.
- [ ] History page dates: "1981" and "~2002".
- [ ] Kids page: "Every pilot earns sticker wings". Does the bar hand out sticker wings?
- [ ] The Squadron rewards club, "Flight Miles" and "Online ordering is coming soon": real plans, or remove.
- [ ] Map position 39.3367263, -76.4088765 (from the Maps link) for the search-engine business details.
- [ ] Bing Places and Apple Business Connect listings, alongside the Google Business Profile.

## 3. Design items to settle

- [ ] **Altimeter.** The side strip was removed on 20 December 2026. Mock up a round vintage dial (black face, white numerals, needles, square bezel with screws) with a needle that moves on scroll, then decide whether it goes on the site. A photographed or generated dial face costs money and needs a quote first.
- [ ] **Steel background.** Used too often and mostly in the lower half of the home page. Mock-up `site/_mock-cohesion.html` keeps it on the waypoint tags, fuel sign, Built and flown and hours plate, takes the texture off reviews, Supply Co. (rivet rows stay) and the room highlight, remodels the flight board on a flat light panel so it reads better, and gives the waypoint tags a soft drop shadow instead of the hard line. Needs Brandon's OK, then build.
- [ ] **Holiday drink photos.** The four pictures are too small and look soft. Reshoot quoted at $0.14 a picture; needs a yes. The section layout stays as it is.
- [ ] **Waypoint plates** ("WPT 01" to "WPT 09" between sections). They numbered the stops on the removed strip. Keep, rename or drop.
- [ ] **Fly-by loop.** Brandon has not yet said whether the loop stays or the plane should just glide across.
- [ ] **About page order.** Brandon plans to reorder the sections.
- [ ] **Hangar picture.** Slightly soft on sharp screens. A paid upscale (about $0.01 to $0.09) needs a yes.
- [ ] **Funnel fries image.** Needs a yes before generating.
- [ ] **Opening video.** Production quote still open.
- [ ] **Favicon.** Optional eagle-head version.
- [ ] **Logo art.** Optional paid clean-up of the master files.

- [x] **WPT tags.** Brandon chose B on 20 Dec: the current steel with a rivet in each corner and a soft drop shadow. Built on the home and history pages.
- [x] **Fuel section colours and the button system.** Built 20 Dec ("Build both"). Still open: the bottom half of the page has no navy-and-gold section; decide whether one should return there.
- [x] **Thursday deal tiles.** Brandon confirmed "Two for $1" on 20 Dec; the site says 2 for $1 everywhere. The bar's own Instagram post says "2-for-1 drinks all day", so have the bar confirm the price before launch.
- [x] **Junior Pilots eaglet picture.** Redrawn as a whole figure on 20 Dec ($0.28); take A is in use, take B is the alternative.
- [ ] **Food photos to reshoot.** Brandon, 20 Dec: cream of crab, crab cakes, smash burger and Landing Strip steak "look too AI". Reshoot in the plain marble-table style of the shrimp and wings pictures. Needs his yes on the cost first.
- [ ] **Netlify visitor access.** The preview asks for a Netlify team login. Decide whether to open the link to anyone who has it (so the bar can see it) or keep it team-only.
- [ ] **Generated wings picture.** On localhost only. Approve publishing it, or replace with the bar's own photo. (The four holiday drink pictures were approved and published on 20 Dec; the bar should still see them, since they are generated from its flyer, not photographed.)

- [x] **Private parties headline on phones.** Fixed 27 Dec: the picture sits above the words under 1021px.
- [x] **Menu bar banner.** 27 Dec: larger section names on all six banners; the bar banner's headline is "Wheels down, glasses up", seated fully on the photo.
- [x] **Menu banner headlines.** Fixed 27 Dec: all six sit fully on their photos, on one line, at every width down to 320.
- [x] **Phone menu navigation.** Done 27 Dec: a section row stays at the top on phones and tablets and marks where you are.
- [x] **Open or closed on the phone's first screen.** Done 27 Dec: headline, open-or-closed line and both links sit above the bottom bar.
- [x] **Opening sequence.** Brandon, 27 Dec: once per device, again after 30 days. Built: the date is kept in the browser (`ls-intro-at`), a link to a section never plays it, Skip takes keyboard focus. The privacy page wording was updated to match.
- [x] **Type sizes.** Done 27 Dec on all nine pages: scale C (14, 16, 20, 26, 36, 48, 68, 96, 150), small labels in Barlow, typewriter face only on the flight schedule and the opening sequence. Giant banner headlines, split-flap tiles and the hangar sign sit outside the scale. Shadows stay under the photo prints, the specials card and the WPT tags.
- [x] **Shop page.** Done 27 Dec: smaller title and patch on phones, the eight "Coming soon" buttons removed, sizes as a plain line, corners 4px. The unconfirmed "merch wall" wording stays for the copy round.
- [x] **Kids page.** Done 27 Dec: corners 4px, headline on two lines, the line now says "salute the three cadets below".
- [x] **Accessibility list** (A1 to A8). Done 27 Dec: header outside `main`, navy focus ring with a cream halo, opening sequence takes focus on Skip, private party form (autocomplete, linked errors, no negative guests, Enter submits), darker red on steel, rooms pause while pointed at or focused, 320px menu overflow, 44px footer links, Escape closes the phone menu.
- [x] **Speed (re-tested 27 Dec: home 98, LCP 2.3 s, 4.9 MB; menu 100, LCP 1.5 s).** Was: home on a phone is 8.8 MB with a 17.5 s largest paint: the opening sequence preloads two videos, 13 images are not lazy, Google Fonts block the first paint, 29 unused image files (4.6 MB).

## 4. Review and scoring (first full round done 27 December 2026)

- [x] Design review of every page, scored, with fixes ranked. 27 Dec morning: 6.7 / 10 (was 6.6 on 14 Dec). `docs/design-review_2026-12-27.md`. Re-scored 27 Dec evening after the fixes: 7.15 / 10, accessibility 7.5. `docs/design-review_2026-12-27-evening.md` has the open craft faults and what 8 needs.
- [x] Accessibility check. 27 Dec: 6 / 10, no blocker, eight fixes listed.
- [x] Speed check on a phone connection. 27 Dec: 4 / 10 (Lighthouse home 62, menu 78).
- [x] Search check. 27 Dec: 5 / 10.
- [ ] Full sweep of all nine pages at 1440 and 390 wide: no sideways scroll, no console errors.
- [x] Brand and copy read of every page. 27 Dec: brand 7 / 10, content 6 / 10.
- [ ] Test on a real iPhone and a real Android phone.
- [ ] **Preview pictures.** `site/img/preview/` (generated coconut shrimp, lava cake, wings) shows only on the Netlify preview. Before launch: replace with the bar's real photos, or get Brandon's yes to publish them, then delete the folder and the `PREVIEW` line in `site/js/site.js`.
- [ ] **Crawler block comes off at launch.** `site/robots.txt` (disallow all) and the `X-Robots-Tag` block in `netlify.toml` keep the preview out of search engines. Replace robots.txt with an allow-all file plus a sitemap, and remove the header block.
- [ ] **Link preview address.** The `og:url`, `og:image` and `twitter:image` tags on all nine pages use `https://landing-strip-bar-grill.netlify.app`. Change to the real address at launch.
- [ ] **One guest photo still on localhost only.** The Pilots' Bar room photo (`_mock-ph/g01.webp`) is a guest's photo from Google and never goes on the preview or the site. Needs the bar's own photo. (Tacos and drinks were replaced with generated pictures on 23 Dec.)
- [ ] **Thursday specials routine.** Brandon wants the specials updated every Thursday once live (`docs/weekly-specials-runbook.md`). Decided 23 Dec: every week waits for his OK, asked once with the picture cost; no standing budget. Still to do at launch: put it on a Thursday schedule.
- [ ] **Tuesday Coronas picture.** Generated; the Corona labels are machine-drawn. Check against real bottles or replace with a real photograph before launch.

## SEO round, 27 December 2026

Done on the preview:
- [x] Menu dishes, descriptions and prices are written into `menu.html` as plain HTML by `tools/sync-site-data.py` (81 dishes; before, 1).
- [x] Business details for search engines on the home page (hours from `settings.json`, address, phone, menu link, no reservations) and the full menu on the menu page. No rating, no map coordinates, no price range: those need the bar.
- [x] Canonical link on every page and `site/sitemap.xml`, both built from `SITE_URL` in `tools/seo.py`.
- [x] `site/404.html`.
- [x] Safety headers (nosniff, referrer policy, permissions policy) and a one-day cache for CSS and JS in `netlify.toml`.
- [x] Pictures below the first screen load as they come into view; the first picture on each page gets priority.
- [x] Shorter search descriptions for home, menu and private parties; shop and history page titles.

Launch day, in this order:
- [ ] Set `SITE_URL` in `tools/seo.py` to the real address, run `python3 tools/sync-site-data.py`, and change the `og:` and `twitter:` addresses on the nine pages.
- [ ] Add the redirects for `/index.html` and the old Wix addresses.
- [ ] Replace `site/robots.txt` (allow all, plus the `Sitemap:` line), then remove the noindex header.

Still open from the SEO review:
- [x] Opening sequence loading (27 Dec): the fly-over clip loads first and the sequence starts when it can play; the landing clip loads behind it. Slow connections (2G, 3G, data saver) get the stills and no video. Both clips are still the 1080 files.
- [x] Opening sequence weight: version C chosen by Brandon from a side-by-side (27 Dec). 2.9 MB together, was 5.8 MB, still 1080.
- [x] Self-hosted fonts: ten files in `site/fonts/` (Brandon, 27 Dec). No request goes to Google Fonts any more; the privacy page says so.
- [x] Convert the remaining JPG and PNG pictures to WebP; move the unused files out of `site/img` (see below).
- [x] Square icons (the eagle's head from `assets-src/logo/favicon/`), `favicon.ico` and `site.webmanifest` (27 Dec). The old non-square icons are in `assets-src/logo/favicon/old-site/`.
- [x] Content-Security-Policy in report-only mode in `netlify.toml` (27 Dec): it blocks nothing yet.
- [ ] Make the Content-Security-Policy enforcing after a clean week on the real address (rename the header, drop "-Report-Only").
- [ ] Plain search words in the home page section headings (a design and copy choice).
- [x] Map coordinates in the business details, read from the bar's Google listing address in `reviews.json` (27 Dec).
- [ ] Needs the bar: its Facebook page address for `sameAs` (none in the records), and claiming Bing Places and Apple Business Connect (account sign-ups, done by the owner).

### Pictures to WebP (27 Dec)

- [x] 28 JPG and PNG pictures in use converted to WebP (5.2 MB down to 3.3 MB). Originals moved to `assets-src/img/from-site/`, not published.
- Seven merch photos stay JPG because WebP came out no smaller: m-goldmenu, m-hat, m-jackets, m-pin, m-pins, m-pint, m-steins. `og-home.jpg` stays JPG because link previews need it.
- [x] 31 picture files nothing on the site uses (4.5 MB) moved to `assets-src/img/unused-from-site/` (27 Dec). Seven old local mock-up pages (`_mock-cohesion`, `_mock-hangar-a/b/b2`, `_mock-hero`, `_mock-look`, `_mock-supply`) pointed at eight of them and now show gaps.
