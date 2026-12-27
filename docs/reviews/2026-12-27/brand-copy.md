# Brand and copy review: The Landing Strip Bar & Grill

Reviewer 1 of 7 (brand and copy). 27 December 2026. Read-only: no repository file was changed.

## What was checked

- Source at `/Users/igx/Documents/landing-strip-1acaaa2/site`: all nine pages, `js/site.js` (every string it renders, plus the opening sequence captions in `intro()`), and all seven data files.
- Every menu name and price in `data/menu.json` against the bar's printed menu (`docs/reference/menu-2026-fall-winter-1.png` and `-2.png`).
- The project rules (`CLAUDE.md`), the punch list, the brief, the brand guide text and the 14 and 16 December notes, to tell decided items from open ones.
- Screenshots at 1440, 768 and 390 for index, menu, happenings, shop, private-parties and history.
- Skills loaded and followed: `brand-studio:brand-review`, `copywriting-kit:copy-diagnose`, `design-skills:ux-writing`. All three loaded.

**The source moved during the review.** Three commits landed on 27 December while I was reading (12:17, 12:23, 12:29). The 12:29 commit (`be7feeb`) changed the menu page banners. Every finding below was re-checked against `be7feeb`. Anything committed after that is not covered.

Not checked: the live preview over the network, the rendered opening sequence (captions read from code only), and whether the bar's photos of rooms and people are real (see finding 8).

## Verdict

**Not ready to publish as it stands** (brand review: fail against the stated rules, on the items below). The voice and the menu are in good shape. The problems are facts: the site states several things as true that the project's own records mark as unconfirmed or as brand-guide ideas. Final acceptance is Brandon's.

## Scores (against top agency work)

| | Score | Reason |
| --- | --- | --- |
| Design, brand consistency only | 7 / 10 | The name, plane, headline pattern, footer and room names hold on all nine pages; it loses points for "Hangar" meaning four different things, brand-guide jargon showing in public copy, and room pictures shown as the real rooms. |
| Content | 6 / 10 | The voice is plain and the menu matches the printed menu item for item, but the shop, happy hour, the history years, the kids' sticker wings and New Year's Eve are stated as fact without confirmation, and one home page line is assembled by code and reads like data. |

## Findings, ranked

### 1. P0. Shop: the site says the merchandise is on sale at the bar now. The records say these are brand-guide concepts.

Evidence, site:
- `shop.html:42` "Look here, buy at the bar. The gear is on the merch wall by the host stand. Online ordering is coming soon."
- `shop.html:54` "Tees, hats and bar gear, the same as on the merch wall by the host stand."
- `shop.html:62-63` "On the merch wall" / "For sale at the bar only, for now"
- `index.html:199` "Our merch shop. Tees and hats from the merch wall by the host stand. Look here, then buy at the bar."

Evidence, records:
- `docs/website-brief.md:236` lists the same items as "First gear, from the brand guide".
- `docs/website-brief.md:238` puts "the yearly numbered etched stein" under "Later", yet `shop.html:131-136` lists "Numbered etched stein" under "On the merch wall".
- `docs/brand/brand-guide-text.txt:1232` labels the merch pictures "CAMPAIGN CONCEPT"; the "host stand" wall is the guide's proposal (line 1258 onward).
- Nothing in `docs/instagram-notes_2026-12-13.md` shows merchandise at the bar.

The page also contradicts itself: all eight items say "Price TBD" and carry a "Coming soon" button under a line that says they are for sale now. The eight "Coming soon" controls are real `<button>` elements with a pointer cursor and no action.

This breaks the rule "Never invent prices, hours or facts". A guest who asks the host for a "Will Fly for Crab Dip" tee finds out the website made it up.

Fix, unless the bar confirms the wall and each item exists:
- `shop.html:42` → "A first look at The Landing Strip Supply Co. Nothing is for sale yet."
- `shop.html:54` → "The merch shop of The Landing Strip Bar & Grill. Tees, hats and bar gear, coming to the bar."
- `shop.html:62-63` → "First gear" / "Preview. Not for sale yet."
- `index.html:199` → "Our merch shop is on its way. Here is a first look at the tees and hats."
- Change the eight buttons to plain text labels ("Coming soon").
- If the bar does sell some of these, list only those, with their real prices.

### 2. P1. New Year's Eve on the events board contradicts itself, and it is four days away.

31 December 2026 is a Thursday, so the board (home and events page) shows the regular Thursday rows and the one-off together. Seen in the screenshots and in `data/events.json`:

- "THIRSTY THURSDAY 11AM BAR" (`events.json:30-37`, "2 for $1 drinks all day" on New Year's Eve)
- "LIVE MUSIC 6:00P HANGAR 1"
- "DJ RON 9:00P UPSTAIRS" (`events.json:48-55`)
- "NEW YEAR'S EVE 8:00P DJ RON" (`events.json:104-113`): DJ Ron starts at 8 and at 9, and the Gate column holds a person's name, not a room.

The next rows are Friday 1/1, "CRAB CAKE FRIDAY 11AM" and "LIVE MUSIC 7:00P", with no word on whether the bar is open on New Year's Day. `data/settings.json` lists closures for 24 and 25 December only.

Fix: ask the bar for the New Year's Eve plan and New Year's Day hours. Set the New Year's Eve gate to the room. Give dated events a way to replace that day's recurring rows (the code already drops rows on a closure, `site.js` `upcoming()`), then remove whichever Thursday rows do not run that night.

### 3. P1. Happy hour is stated in 11 places, was never confirmed, fell off the punch list, and the site never says what it is.

- "Happy hour · Mon – Fri, 11 AM – 6 PM" in the footer of eight pages (for example `menu.html:209`) and on the hours plate (`index.html:259`).
- "Happy hour Monday to Friday, 11 AM to 6 PM · 21+ · Drink responsibly" (`index.html:115`).
- "Happy hour, 11 to 6 / Monday to Friday" (`menu.html:180`).
- `docs/design-review_2026-12-14.md:170` lists "happy hour Mon–Fri 11–6" under facts "still to confirm with the owner". `docs/go-live-punch-list.md` does not mention it.

No page says what a guest gets at happy hour. On the menu page the headline "Happy hour, 11 to 6 · Monday to Friday" sits directly beside the daily deals (`menu.html:181`, `data-deals="menu"`), which are "all day" and include Sunday. It reads as if $1 wings stop at 6 PM and as if the Sunday deal is part of a Monday to Friday offer.

Fix: add happy hour to section 2 of the punch list. On the menu page, title the panel "Daily deals" and move happy hour to one line under it, with the prices once the bar gives them: "Happy hour, Monday to Friday, 11 AM to 6 PM: [what the bar confirms]". If the bar cannot confirm it, take all 11 mentions out.

### 4. P1. The About page prints "1981" and "~2002" as history. The brand guide says they were worked out, not confirmed.

- `history.html:80` "1981 / Opens on Eastern Blvd, just north of Martin State Airport." (no "about", 46px numerals)
- `history.html:81` "~2002 / A P-40 parade float from Dundalk is anchored to the roof."
- `history.html:70` waypoint plate: "1981 / The plane on the roof". The plane arrived about 2002, so the plate pairs the wrong year with the plane.
- `docs/brand/brand-guide-text.txt:153`: "1981 and ~2002 are worked out from '31 years' (2012) and 'about 20 years ago' (2022). Please confirm." Also `docs/website-brief.md:365`.
- The punch list asks the bar about the B-26 sentence and the A-10s but not about these years.

Fix: add both years to section 2 of the punch list. Until confirmed: "Around 1981" and "Early 2000s". Plate → "The plane on the roof" (drop the year).

### 5. P1. Kids page promises sticker wings. The 16 December notes say that claim was removed.

- `kids.html:46` "Kids menu · Every pilot earns sticker wings"
- `docs/classic-refresh_2026-12-16.md:7`: "unsourced claims removed (three generations of regulars, sticker wings, ...)".

A child will ask for them. Fix → "Kids menu · Junior Pilots", unless the bar says it hands out sticker wings.

### 6. P1. Rewards club and online ordering are announced as coming. They are brand-guide plans.

- `shop.html:161` "The Squadron rewards club is coming. When it starts, purchases will earn Flight Miles."
- `shop.html:160` "Ace members of The Squadron rewards club will earn it once the club starts."
- `private-parties.html:94` "The Squadron rewards club · Coming soon"
- `shop.html:42` "Online ordering is coming soon."
- `shop.html:133` "Bar gear · New edition every January"

Sources are the brand guide and brief only (`docs/website-brief.md:256`, `brand-guide-text.txt:1295`). "The Squadron" is also what is left of the retired "Eagle Squadron" name. No other leftover old names were found: "Eagle Squadron" and "Mess Hall" appear nowhere on the nine pages.

Fix: delete the three rewards lines and "New edition every January". End `shop.html:160` at "No dates yet." Drop "Online ordering is coming soon." until the owner commits to it.

### 7. P1. Home page "tonight" panel: the label and the deal line are built by code and read wrong.

Rendered on Sunday 27 December at 12:25 PM (screenshot `index/desktop-page-01.jpg`):

- "Tonight · Sunday 12/27" over "Brunch / 10 AM · Hangar". Brunch is not tonight. `site.js:253` uses "Tonight" for every event dated today, and nothing drops an event once its time has passed, so at 9 PM it still says tonight's brunch is at 10 AM.
- "Today's deal / Game day: Wings $1". `site.js:258` joins name, item and price. Other days give "Wing Wednesday: Wings, all day $1" and "Thirsty Thursday: Drinks, all day 2 for $1".
- "Hangar" here, "The Hangar" everywhere else in prose.

Fix: label → "Today · Sunday 12/27". Add a short hand-written `line` to each entry in `deals.json` and print that: "$1 wings and $12 domestic buckets", "$1 wings, all day", "$3 Coronas and $5 margaritas", "One crab cake and two sides, $20".

### 8. P1. Room and crowd pictures are shown as the bar's own, with no note. The shop page has a note; these pages do not.

- `private-parties.html:41` alt "The Officers' Club: leather chairs, low light and a private bar" (`img/z-club.jpg`), on the page where a guest decides whether to book the room.
- `index.html:175-176` "The game-day crowd on its feet in The Hangar", "The Officers' Club upstairs: leather chairs and a private bar".
- `happenings.html:41, 95, 120, 132` "A crowd dancing in front of the band", "A band on the Hangar 1 stage", "Fans on their feet at their tables on game day", "A family at a table in the dining room".
- `shop.html:150` does it properly: "These are design mock-ups, not photos of real guests."

I could not confirm where these files came from. The brand guide describes its people pictures as AI concepts (`brand-guide-text.txt:1243`), and the punch list covers food and the Pilots' Bar photo only. If they are generated, a private party guest is being shown a room that does not look like that.

Fix: replace with the bar's own photos before launch. Until then add one line under the Officers' Club picture: "Illustration. Ask the bar for photos of the room."

### 9. P2. "Hangar" means four things, and the largest one is on the menu.

- The dining room: "The Hangar" (`index.html:183`, `happenings.html:125`).
- The stage: "Hangar 1" (`index.html:183`), which the board sets beside the plain "HANGAR" gate.
- The sign: "Hangar 3030" (`index.html:246`).
- A menu section: `menu.html:111`, the 190px headline over "Burgers & sandwiches" is "The Hangar".
- And the bar's own "Hanger Nachos", which is in Starters. That spelling is the bar's, printed verbatim, and is correct to keep.

Related: "DJ Ron upstairs, Thursdays at 9 PM" (`happenings.html:99`) is the same upstairs the Private Parties page calls "our private room".

Fix: menu headline → "Carry-ons". Board gate "HANGAR 1" → "STAGE". Ask the bar whether Thursday's DJ is in the Officers' Club and name it the same way in both places.

### 10. P2. The location is described four ways, and the odd one out is the line Google will show.

- "across from Martin State Airport" (`index.html:7`, the meta description, repeated in the `og:` and `twitter:` descriptions)
- "just north of Martin State Airport" (`index.html:242`, `:269`, `history.html:80`)
- "Next door" / "right next door to us" (`index.html:227`, `history.html:59`)
- "between the old Glenn L. Martin bomber plant and Martin State Airport" (`history.html:49`)

Fix: meta descriptions → "just north of Martin State Airport". Ask the bar to check "between the old Glenn L. Martin bomber plant and Martin State Airport" along with the B-26 sentence.

### 11. P2. Private Parties page: a repeated phrase, brand-guide jargon and an unexplained term.

- `private-parties.html:45-46` "Level 2 · Private events · By reservation" directly above "Upstairs, by reservation". On a site that tells guests "No reservation needed" (`index.html:242`), saying "by reservation" twice in three lines is heavy. Fix: line 45 → "Level 2 · Private parties"; line 46 → "Upstairs, booked with the bar".
- `private-parties.html:91` "Special awards · The wings mark" over "Gift cards & rewards". "The wings mark" is the designers' name for logo 05. Fix → "At the bar". Heading → "Gift cards" once the rewards line goes (finding 6).
- "crew night" appears four times (`index.html:184`, `private-parties.html:47`, `:57`, and the Occasion list) and is never explained. Fix → "team night" or "work party".
- The intro says "Tell us the date and how many people are coming", but "Number of guests" is not a required field (`private-parties.html:75`).

### 12. P2. Small errors and loose wording, one pass.

- Typos in alt text: `index.html:203` "Round-badge trucker hat hat"; `index.html:208` "Squadron patch crew tee tee".
- `index.html:139` "Landing Strip Steak". The dish is "Landing Strip" on the printed menu. Fix → "Landing Strip" with the photo doing the explaining, or ask Brandon whether the added word is allowed.
- `index.html:147` "What the regulars say" over Google reviews. One quote is "Fantastic live music the night we went!", not a regular. Fix → "What guests say".
- `data/reviews.json:11` "Heath" has no last initial; the file's own rule asks for first name and last initial. "300 Google reviews" is a round number shown as a count, with no date (`as_of` is 14 December). Fix → "300+" only if true, else the exact count.
- `happenings.html:124` "Every game. Every TV." "Every game" is a promise the bar cannot keep for all three teams. Fix → "Game on. Every TV."
- `happenings.html:136` "Stay for the game at 1 PM", the board's weekly "GAME DAY 1:00P" and the meta "NFL Sundays" will be wrong when the season ends and whenever kickoff is not at 1.
- `happenings.html:98, 105` flyer tags "Thu 6 · Fri 7" and "Sun · 1:00" drop the PM that every other time carries.
- `kids.html:49` "tap the three eaglets" then `kids.html:67` "tap each cadet". One name. Fix line 67 → "Try it: tap each eaglet".
- `kids.html:57-60` prices and wording are typed by hand, not read from `menu.json`, and already differ slightly from the menu page ("Every kids' meal comes with a drink." against "Kids' meals come with a beverage."). A price change in the data file will not reach this page or its meta description ("$6 to $8").
- `history.html:5` page title "Our History"; the navigation calls the page "About".
- `index.html:131` "Maryland favorites made from scratch: crab dip, cream of crab and crab cakes." The printed menu says "house-made" and "homemade" about other items, not these. Ask the bar or cut "made from scratch".
- "the Strip" (`index.html:87`, "Holidays at the Strip", 100px) and "The Strip" (`happenings.html:106`, "Touchdown at The Strip") differ in capitals. The bar uses the short form itself ("The Strip Burger"), so this is Brandon's call; on a family site whose name has a second meaning, "THE STRIP" alone in the largest type on the page is the closest the site comes to it.
- No `404.html`. A mistyped or old Wix address gets Netlify's own "Page not found" page, off-brand, with no way back. Suggested copy: "Off course. That page isn't on our chart." with "Back to the home page" and "View the menu".
- Every page carries `<meta name="claude:search" content="Preview build of the website for ...">` (line 6). Remove at launch with the other preview-only items.

## Known items I would re-rank (not new)

- **Thursday "2 for $1".** Treat as a launch blocker. It sits inside a ticked box on the punch list ("[x] Thursday deal tiles"), so it is easy to miss; it is the largest price on the home page; the bar's own post says "2-for-1"; and the next Thursday is New Year's Eve.
- **Private party form.** Correctly listed as must-do. Note that "Request a date" is the page's only button above the fold and ends at "Not sent yet." The message itself is honest and well written.
- **Privacy Policy and Terms of Use.** They read as finished, not as drafts, and the Privacy Policy is accurate to the code today (session storage for the opening sequence, Google Fonts, Google Maps, no analytics: all checked). When the form is switched on, the policy must name the service that carries the request and say how long requests are kept, and it should mention the web host's logs.
- **"Middle River's #1".** Brandon's call, as recorded. No other superlative or award claim was found on any page.
- **Holiday content.** Less urgent than listed: `renderHoliday()` hides the panel by itself after 31 December, and past dates and closures are already filtered out. Nothing stale is showing today.

## Checked and found sound

- **Menu.** All items and prices in `data/menu.json` match the printed Fall & Winter menu, including "The Kick Ass Quesadilla", "Hanger Nachos", "Baja Tacos (3)" and every market-price item. No invented prices. Unknown prices say "Price TBD".
- **Hours.** Footer, hours plate and `settings.json` agree: Monday to Saturday 11 AM to 2 AM, Sunday 10 AM to 2 AM, kitchen closes 10 PM.
- **Name.** "The Landing Strip Bar & Grill" is written the same way in every footer, title and the business details. "The Landing Strip Supply Co." is consistent.
- **Phone and address.** Identical everywhere: (443) 596-8942; 3030 Eastern Blvd, Middle River, MD 21220.
- **Reservations rule.** Kept. "Walk in whenever we're open. No reservation needed." "Walk-ins are always welcome." "Big group? Call ahead."
- **"Wheels down, glasses up".** Appears only on the bar banner of the menu page and at the landing in the opening sequence, both bar content.
- **Family-friendly.** Nothing suggestive in our own copy. "21+ · Drink responsibly" sits with the drink deals. The kids page carries no alcohol.
- **Archive captions.** Say what the picture shows and credit the source.

## Three things the copy does well

1. **Plain label, then the aviation line.** On the menu, "Starters" sits over "Pre-flight", "Sides" over "Co-pilots", "Soups & salads" over "Light load". The theme never costs the reader the information.
2. **It admits what it does not know.** "Price TBD", "Market price. Ask your server for today's.", "No dates yet.", and the form's "Not sent yet. This form isn't switched on yet, so your request didn't reach us. Please call (443) 596-8942 to book the room."
3. **It sounds like the neighbourhood.** "The one with the airplane on the roof." "People around here give directions by it." "Something for the table while the crew decides." Short, local, never upscale, and the phone number is always one tap away.
