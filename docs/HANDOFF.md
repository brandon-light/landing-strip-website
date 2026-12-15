# Handoff notes

Written 13 December 2026, when the project moved from the Claude app to Claude Code.

## Start here

1. Read `CLAUDE.md` (rules), then this file.
2. Preview the site: `python3 -m http.server 8000 --directory site`.
3. The next job is the opening-sequence video. The full plan is in `docs/video/README.md` and the prompts are in `docs/video/prompts.md`.

## Restyle of 14 December 2026

Brandon asked for the design review's fixes and a cleaner look. What changed on all six pages:

- The waypoint plates, the 01 to 07 rail, the small labels above headings, the stamps, the cursive lead-ins and the steel, leather and grain textures are gone. Each heading is one line of Anton in one colour.
- Three typefaces load now: Anton, Barlow Condensed and Barlow.
- The header button calls the bar. Nothing on the site offers table booking.
- The home page has a Google reviews section fed by `site/data/reviews.json` (4.4 from 300 reviews, read 14 December 2026). The quotes are word for word from the listing.
- The shop teaser and the shop hero sit on a flat tan field. Brandon wants a real photograph behind Eagle Squadron Supply Co.; that is still to choose and needs his approval of the cost.
- Images are WebP (9.7 MB down to 4.5 MB), sized, and lazy-loaded below the first screen. Originals are in `assets-src/img/`.
- The opening sequence traps focus, remembers a skip for 30 days, does not play on a link to a section, and waits two seconds at most on black.
- The copy deck in `docs/copy-deck_2026-12-14.json` is applied, apart from the items listed as skipped in the commit.

Still open: the party form does not send (waiting for the bar's email address), no motion layer beyond the board and the opening sequence, no `srcset`, no sitemap or robots file (the domain is not set), Kids is not in the navigation, and the owner facts listed in `docs/design-review_2026-12-14.md` are unconfirmed.

## What exists

Seven pages in `site/`:

| File | Page |
| --- | --- |
| `index.html` | Home, opening sequence, this week's chef specials |
| `menu.html` | Menu |
| `happenings.html` | Events and live music, with a departures-board schedule |
| `shop.html` | The Landing Strip Supply Co. (preview mode) |
| `private-parties.html` | Private parties and the Officers' Club |
| `kids.html` | Junior Pilots kids menu |
| `history.html` | History: the Martin bomber plant, the plane on the roof, the A-10s at Martin State (15 December) |

Checked on 13 December at 1440px and 390px: no script errors, no horizontal scrolling, opening sequence plays and ends cleanly, replay works, reduced-motion does not auto-play.

Not verified: how Yellowtail, Stardos Stencil and B612 Mono render. They were not available where the site was built, so the first look at the live site should check them.

## Known small issues

- On a 390px screen, if the web fonts fail to load, a row of the departures-style tiles on the home page runs about 13px past the right edge. With Barlow Condensed loaded there is no overflow. Worth making that row shrink or wrap.
- The Yellowtail, Stardos Stencil and B612 Mono check above.

## Opening sequence today

`intro()` in `site/js/site.js` runs about 14.6 seconds, once per browser session, with a Skip button. The story:

1. In flight: the P-40 photo with a slow camera move and cloud streaks (0 to 3.4s)
2. Low fuel: cockpit gauges, blinking lamp, "Nearest refueling station: The Landing Strip Bar & Grill" (2.8 to 6.1s)
3. Final approach: a pilot's-eye dusk landing drawn on a canvas (5.5 to 8.8s)
4. Wheels down: jolt, then the plane on the wet runway (8.8 to 10.6s)
5. Refuel: quick cuts of crab dip, burger, ribs while a fuel gauge climbs to 100% (10.6 to 12.25s)
6. Glasses up: the eagle at the bar, then the home page (12.25 to 14.6s)

It is built from still photos with camera moves. The owner's verdict: the story is right, the quality is not there yet. He wants it to look like a film studio made it. That is the video job.

## What the owner asked for in the video

In his words, paraphrased closely:

- The plane must move nose-first and look lifelike, not slide across a blank screen.
- A story: the eagle is flying, gets hungry and thirsty, needs to refuel, looks for the closest place to land, comes in to The Landing Strip, lands, and goes in to refuel. Make it about the food and drink.
- One section should feel like you are in the cockpit, flying, moving through the air with the eagle.
- Include a beer pouring from a draft tap.
- He wants to use Atlas Cloud for generation, and wants Claude Code to bring the finished clips into the site so he does not have to do it by hand.

## Hosting

- GitHub: `brandon-light/landing-strip-website`, private, branch `main`.
- Netlify: team "Brandon Ernst's team" (slug `brandon-ernst`). Brandon was linking the repository by hand ("Add new project", "Import an existing project"). Whether he finished is not confirmed. Ask him for the Netlify address, or check with the Netlify connector or CLI.
- `netlify.toml` sets the publish folder to `site`. If the Netlify project was created earlier with the repository root as its publish folder, the file overrides that on the next deploy.
- He does not want password protection on the site.

## Jobs after the video

Roughly in order of value:

1. Confirm hours and missing prices with the owners (see "Open questions" at the end of `docs/website-brief.md`).
2. Content editing for staff: the pages now read `site/data/*.json` when they load (menu, weekly chef specials, deals, the board, hours, the holiday section), so staff edit those files rather than HTML. See `docs/editing-guide.md`. What is left: a friendlier editor than GitHub (Decap CMS is the simple option), and flyer uploads.
3. Connect the private party form. Today it shows "Preview only: this form isn't connected yet, so nothing was sent."
4. Replace AI or brand-guide food images with real photos where the owners can supply them.
5. Shop: stays in preview mode until Brandon says otherwise. Cart and payments are planned for later.
6. Real booking: "Book a Table" points to the visit section on the home page for now.

## Facts on file

- Carry-out phone: (443) 596-8942
- Hours, from the bar's Instagram bio (13 Dec 2026): open 7 days 11 AM to 2 AM, Sunday from 10 AM for brunch (Brandon confirmed weekly Sunday brunch). Kitchen until 10 PM, per the bar's own event posts.
- The menu, weekly specials, deals and events were refreshed from the bar's Instagram on 13 Dec 2026. Notes: `docs/instagram-notes_2026-12-13.md`.
- Old site: https://landingstrip.wixsite.com/landingstriphome
- The nearby airport is Martin State (KMTN), runway 15/33. The opening sequence lands on runway 15.

## Where the source material is

- `docs/website-brief.md`: the full brief agreed with Brandon. Site map, menu, voice, shop, CMS needs, open questions for the owners.
- `docs/brand/brand-guide-text.txt`: text extracted from the 44-page brand guide. The PDF itself is about 50 MB and is not in the repository. Ask Brandon for it if you need the images at full size.
- Images in `site/img/` were cropped from the brand guide PDF, so they are small (most are 900 to 1500 pixels wide). Ask Brandon whether the original full-size images exist.
- Brandon also has three private artifacts in his Claude account: the brief as a doc, the design drafts canvas, and the website preview. They are not needed to continue, since everything is in this repository.

## Things that were tried and dropped

- A cartoon plane flying across a flat navy screen in the opening sequence. The owner disliked it: wrong direction and nothing interesting. Do not bring it back.
- The building exterior as the landing image. He finds it uninteresting.
- A two-row header with a dark background. He wanted it slimmer and lighter.
- Heavy saturated color throughout. He asked for more white.


## Aviation and vintage pass of 14 December 2026 (after the restyle)

Brandon said the restyle had sanitized the site. What came back, home page first:

- Stencil type for sign-sized markings only (Supply Co., Flight schedule, room names).
- Aviation wording: "Middle River's refueling station", "Fuel prices, all week".
- A black-and-white layer in the last third of the home page: Supply Co. on a greyscale propeller
  photo with the real tees, "Middle River built bombers" with three 1942 Library of Congress
  photographs, "The plane on the roof" beside silver aircraft skin, and Hours & directions as
  runway 15 in asphalt grey.
- Sections rise in on scroll (off under reduced motion).

Inner pages (menu, events, kids, private parties, shop) end on a shared runway close,
"Cleared to land", with the address, Call, Get directions and Hours. Events has a
black-and-white hero and the stencilled Flight schedule; Private Parties has a grey info band. `site/_mock-supply.html` is a local comparison page for the
Supply Co. background and is git-ignored. Stock originals are in `assets-src/stock/` (ignored);
archive masters are in `assets-src/archive/loc/`.
