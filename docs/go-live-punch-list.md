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

- [ ] **Remove the noindex header.** `netlify.toml` sends `X-Robots-Tag: noindex, nofollow` on every page while the site is a preview at landing-strip-bar-grill.netlify.app. Delete that block the day the real web address goes live, or Google will never list the site.

## 2. Facts for the bar to confirm

- [ ] Monday closing time.
- [ ] The Maryland Air National Guard still flies A-10s from Martin State Airport.
- [ ] The B-26 sentence on the About page.
- [ ] "Middle River's #1 refueling station": keep the "#1" or reword.
- [ ] The Instagram handle `@thelandingstrip.middleriver`.
- [ ] Hours in the footer match `site/data/settings.json` (the footer hours are typed by hand).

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

## 4. Review and scoring (planned after Brandon's next changes)

- [ ] Design review of every page, scored, with fixes ranked.
- [ ] Accessibility check: contrast, keyboard use, focus, alt text, reduced motion (including the fly-by and propeller).
- [ ] Speed check on a phone connection: image sizes, the Motion file, fonts.
- [ ] Search check: titles, descriptions, headings, link text, local business details.
- [ ] Full sweep of all nine pages at 1440 and 390 wide: no sideways scroll, no console errors.
- [ ] Read every page for the brand rules: family-friendly, dish names exactly as on the posted menu, no invented prices or facts, no table reservations.
- [ ] Test on a real iPhone and a real Android phone.
- [ ] **Preview pictures.** `site/img/preview/` (generated coconut shrimp, lava cake, wings) shows only on the Netlify preview. Before launch: replace with the bar's real photos, or get Brandon's yes to publish them, then delete the folder and the `PREVIEW` line in `site/js/site.js`.
- [ ] **Crawler block comes off at launch.** `site/robots.txt` (disallow all) and the `X-Robots-Tag` block in `netlify.toml` keep the preview out of search engines. Replace robots.txt with an allow-all file plus a sitemap, and remove the header block.
- [ ] **Link preview address.** The `og:url`, `og:image` and `twitter:image` tags on all nine pages use `https://landing-strip-bar-grill.netlify.app`. Change to the real address at launch.
- [ ] **One guest photo still on localhost only.** The Pilots' Bar room photo (`_mock-ph/g01.webp`) is a guest's photo from Google and never goes on the preview or the site. Needs the bar's own photo. (Tacos and drinks were replaced with generated pictures on 23 Dec.)
- [ ] **Thursday specials routine.** Brandon wants the specials updated every Thursday once live (`docs/weekly-specials-runbook.md`). Decided 23 Dec: every week waits for his OK, asked once with the picture cost; no standing budget. Still to do at launch: put it on a Thursday schedule.
- [ ] **Tuesday Coronas picture.** Generated; the Corona labels are machine-drawn. Check against real bottles or replace with a real photograph before launch.
