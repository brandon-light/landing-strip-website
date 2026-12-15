# Design review: where the site stands

15 December 2026. This review looks at all six pages at 1440px and 390px, after the vintage aviation pass. It used the taste-skill lint, its page inspector and its juror scoring. Restaurant and bar sites from the Inspo archive of real websites served as references. UXKIN could not be used because it needs signing in again (`/mcp`). No files on the site were changed and nothing was spent.

## Score

| | Design (40%) | Usability (30%) | Creativity (20%) | Content (10%) | Weighted |
|---|---|---|---|---|---|
| 14 December review | 6.7 | 5.9 | 7.6 | 5.9 | 6.6 |
| **Today, judged by eye** | **6.5** | **7.0** | **8.0** | **7.0** | **7.0** |

By the inspector's rules the site is capped at 6.0 while it still reports failures. Some of those failures are false alarms. Two are real faults on the phone; see "Real faults" below.

The site has improved since the 14 December review:
- the buttons work;
- the placeholders are gone;
- the menu is complete with prices;
- the history, the runway and Supply Co. give it character.

It is now about half a point short of a Site of the Day (7.5).

## Why it may not feel right yet

It's not a single fault. The site is three different looks stacked on top of each other, and each one is good on its own.

1. **A glossy cartoon world.** The eagle is a 3D-style render with warm, saturated lighting. He appears in the hero, the fuel prices, the crab dip, the rooms, Supply Co. and the kids menu. The food photographs are renders with the same golden grade.
2. **A vintage landmark world.** This is the newest layer: 1942 black-and-white photographs, silver aircraft skin, grey fields, the asphalt runway and stencil type.
3. **A menu-board world.** Navy, cream, tan and red panels with condensed caps, price tags and two split-flap boards.

On the home page this gives 13 sections on about seven different backgrounds: warm white, tan, navy, red, charcoal, hangar grey and asphalt. Some sections are boxed panels inside the margin (the specials, fuel prices, the flight schedule), and others run edge to edge. Each section is a new idea, so the page reads as a collection of good parts rather than one place.

The strongest reference sites each hold one world from top to bottom: one surface, one photographic grade and one type voice.

## What the reference sites do that we don't

![Our phone hero next to Death & Co, Graza and Chipotle](screens/review-references.jpg)

| Site | What it does | What we can take |
|---|---|---|
| [Death & Co](https://deathandcompany.com) (cocktail bar) | The first screen is a real photograph of the room: the bar, the stools and the light. The name sits on top and almost nothing else. | Show the real place. We have no photograph of the actual bar, its room or the plane on the roof anywhere on the site. That plane is the most unusual thing about the bar. |
| [Graza](https://graza.co) (food brand) | One full-bleed photograph, one warm colour, one sentence and one button. Every section after it keeps the same light and grade. | Keep one look from top to bottom. |
| [Chipotle](https://chipotle.com) (casual chain) | The food is the hero, with a big condensed headline over it and "Order now" in one strong colour. The home page has few sections, and each one points somewhere. | Let the home page point, not hold everything. Our home repeats work the Menu and Events pages already do. |
| Dialed Coffee and The Rechabite (from the 14 December review) | Award-level hospitality sites built on one strong surface and real photographs. | The same lesson: one world and real pictures. |

The restaurant and bar sites in the archive share four habits:
- the first screen is a real photograph;
- the home page has four to six sections, not thirteen;
- one or two typefaces;
- each page leads to one action (book, order, call, visit).

## Real faults (by measurement and by eye)

1. **The menu runs off the right edge on phones.** At 390px the menu items are wider than their tan cards. Prices sit 2px from the screen edge, and some are cut off: "LG $10 / SM…" on the salads, "CUP $7 / BOWL $9" breaking across lines. This is the page guests use most on a phone.
2. **Category headings are cut in half on the phone menu.** "SOUPS & SALADS" wraps to two lines and the second line is hidden under the card. On desktop the half-hidden word reads as a deliberate crop; on a phone it reads as broken.
3. **The specials list is coded as one heading.** The inspector reads the whole list ("CHEESESTEAK QUESADILLA $15 CAJUN KISSED SALMON…") as a single seven-line headline. Visitors won't see a problem, but screen readers and search engines will. The fix is markup only.
4. **There are too many type sizes and faces.** The home page uses 35 font sizes and four typefaces (Anton, Barlow Condensed, Barlow, Stardos Stencil). A calm system uses five or six sizes.
5. **There are two split-flap boards on the home page.** Fuel prices and the flight schedule use the same device, so neither feels special.
6. **The margins are uneven at 1440px.** One section's content comes to 124px from the left edge but 18px from the right; the long picture strips are the likely cause.

Not real faults: the inspector also flags the photo scrims (allowed), the B612 Mono type and the "covered text" inside the opening sequence (that is the intro animation), and the cream background (it is the brand's warm white).

## What works and should survive any redesign

- **The idea.** Every reviewer has said no other bar could reuse it: the refuelling station, fuel prices, the flight schedule, runway 15/33, the Officers' Club, Junior Pilots, and Middle River's real history with Martin.
- **The first screen** answers the visitor's question: what it is, a Call button and a menu button.
- **The phone bar** at the bottom: Menu, Specials, Events, Hours, Call.
- **The full menu** with real prices, and the real Google rating (4.4 from 300 reviews).
- **The 1942 Library of Congress photographs.** They are real pictures of this exact street.

## Three ways to go from here

Each one keeps the content and the idea and changes the look. They are in order of how much they change.

**A. Tidy what we have (one or two sessions).**
- Fix the phone menu and the markup.
- Cut the home page from 13 sections to about eight: drop the second split-flap board, fold the holiday panel into Events, and merge history with "the plane on the roof".
- Cut the type to three faces and six sizes.
- Pick three backgrounds and stop there.

This is the safest option, but it keeps the clash between the cartoon world and the vintage world.

**B. The landmark (my recommendation).**
- Commit to the vintage world on every page: paint-white and hangar-grey surfaces, real black-and-white aviation photographs, stencil markings, the runway.
- Colour appears only where it should pull the eye: the food, the drinks, the apparel and a red Call button.
- The eagle stays as the host in two or three places (the hero, the kids page, Supply Co.) instead of in every section.
- Closest references: Graza's single surface and Death & Co's restraint.

This builds most directly on what you asked for on 14 December ("really feel like it's been around").

**C. Food first.**
- A big food photograph leads, Chipotle-style.
- The home page becomes four blocks: what's on tonight, the deals, the menu and how to find us.
- This is the most practical for a pub. It needs real food photography of the bar's own plates to be honest, so it waits on the owners or a photo shoot.

Each option gets much stronger with **one real photograph of the bar and the plane on the roof**, taken on a phone at golden hour. It costs nothing, and none of the three reaches Site of the Day level without real pictures of the place.

## Notes

- The inspector reports are in `.taste-skill/review-1215/` (one folder per page, with screenshots at 1440, 768 and 390). That folder is not published.
- To search UXKIN as well, run `/mcp`, sign in to UXKIN again, and ask for the search; Inspo was used this time.

## Type options (added the same day)

The site uses four typefaces today. These three options each use one or two, and all are free Google Fonts under the Open Font License, so they can be self-hosted. The specimen is `site/_mock-type.html` (local only, not published). Each option sets the same hero, menu card, buttons and markings on the vintage palette.

![The four type systems side by side](screens/type-options.jpg)

| Option | Faces | Where the look comes from | Strength | Watch out for |
|---|---|---|---|---|
| Today | Anton, Barlow Condensed, Barlow, Stardos Stencil | Poster and menu-board condensed type | Loud and readable | Four faces and 35 sizes; it reads as a menu board rather than a landmark |
| **A. Fuselage** | Archivo only (wide for headlines, normal width for text) | The wide block capitals painted on American military aircraft and airfield signs | The most refined and the calmest. One family does everything, and the menu reads cleanly | The wide capitals take a lot of room, so on phones the headlines switch to normal width |
| B. Field stencil | Big Shoulders Stencil and Public Sans | Stencilled crates, hangar doors and hull numbers. Big Shoulders was drawn for the City of Chicago; Public Sans is the US government's own typeface | The most military, and the stencil carries the room names and markings well | Heavy in long headlines; best kept to headlines and signs |
| C. Home front | Alfa Slab One and Libre Franklin | Slab-serif wartime posters and old crab-house signs; Libre Franklin is based on Franklin Gothic (1902) | The warmest and most family-friendly. It suits seafood and home-style food | The least aviation of the three; it needs the photographs to carry the theme |

**Recommendation: A, with Big Shoulders Stencil kept for markings only** (room names, day labels, "Runway 15/33"). That is two typefaces instead of four. It keeps the stencil you asked to bring back, and it fits the landmark direction (B) in the review above.

## UXKIN restaurant references (added the same day)

UXKIN's website library has only a few restaurants. Searches for "restaurant", "burger", "seafood" and "hospitality" return nothing. These three were the useful finds, each with a design system on uxkin.com:

| Site | What UXKIN records | What we can take |
|---|---|---|
| Roberta's Pizza (Brooklyn) | A full-bleed video hero; a near-monochrome system (white and charcoal) with one loud red for actions; condensed display type; three plain actions on the first screen (Order frozen, Book a table, Order catering); diner-signage details | One moving picture of the real bar on the first screen, one red for every action, and the first screen's buttons named for what people come to do (Call, Menu, Events) |
| sweetgreen | A cream canvas with deep green and one lime action colour; saturated overhead food photographs treated as the heroes; oversized type; spare components | Food photographs shot from above on real surfaces, large, with nothing laid over them |
| Amrit Palace | A real photograph of the dining room as the hero; one warm accent; sharp corners; **the Google rating shown on the first screen** | Put our real 4.4 rating from 300 Google reviews on the first screen, not halfway down the page |

All three point the same way as the Inspo references: a real photograph or film of the place leads, one action colour, and few sections.

## What the bar's own printed menu uses

The Fall & Winter menu posted on Instagram on 17 November (`docs/reference/menu-2026-fall-winter-*.png`) uses, as far as a photo of the menu allows me to tell:
- **Section headings** ("APPETIZERS", "SOUPS & SALADS", "ENTRÉES"): a heavy, rounded geometric sans in yellow and white, close to Museo Sans 900.
- **Dish names**: heavy slab-serif capitals, very likely **Museo Slab** (900). The prices and portions ("CUP $7 | BOWL $9") are in a lighter weight of the same slab.
- **Descriptions**: a condensed sans, close to Myriad Pro Condensed.
- **The logo**: hand-drawn cartoon lettering, part of the logo artwork rather than a font.

Museo Slab is a commercial family (by exljbris, also on Adobe Fonts). The bar's own menu is slab serif, which makes option C (Home front) the closest match to what guests already see on the table. The menu designer or printer can confirm the exact fonts.
