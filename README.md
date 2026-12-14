# The Landing Strip Bar & Grill website

Static website for The Landing Strip Bar & Grill, 3030 Eastern Blvd, Middle River, MD 21220.
It replaces the old Wix site. There is no build step: the files in `site/` are the site.

## Where things are

| Path | What it is |
| --- | --- |
| `site/` | The public website: six pages, `css/`, `js/`, `data/`, `img/` |
| `CLAUDE.md` | Project rules for Claude Code: brand rules, design system, how to preview |
| `docs/HANDOFF.md` | Current state, what the owner asked for, what comes next |
| `docs/video/` | Plan and prompts for the opening-sequence video |
| `docs/website-brief.md` | The full project brief: site map, menu, voice, shop, open questions |
| `docs/brand/` | Text of the brand guide |
| `tools/legacy-generator/` | Reference copies of the scripts that built the first version. Not used |
| `netlify.toml` | Hosting settings: publish `site/`, no build command |

## Pages

| File | Page |
| --- | --- |
| `site/index.html` | Home, with the opening sequence and this week's chef specials |
| `site/menu.html` | Menu |
| `site/happenings.html` | Events and live music |
| `site/shop.html` | Eagle Squadron Supply Co. (merch, in preview mode) |
| `site/private-parties.html` | Private parties and the Officers' Club |
| `site/kids.html` | Junior Pilots kids menu |

## Preview on your computer

    python3 -m http.server 8000 --directory site

Then open http://localhost:8000.

## Hosting

Hosted on Netlify from this repository. Every push to `main` publishes a new version.

## Not done yet

- The opening sequence is built from still photos. Generated video clips are the next job (`docs/video/`).
- Hours are unconfirmed (bar hours are from Yelp, kitchen close is from the current menu).
- Some prices are shown as "Price TBD" until the owners confirm them.
- The private party request form is not connected, so nothing is sent. "Book a Table" points to the visit section on the home page; there is no online booking yet.
- The shop is in preview mode: no cart, no payments.
- No content editor yet for specials, events and flyers.
