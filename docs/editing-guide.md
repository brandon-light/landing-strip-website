# Updating the website: a guide for the crew

The website reads a few small files when a page loads. Change a file and the site changes. Nobody needs to touch the page code.

All the files are in `site/data/` in the GitHub repository. To edit one in a browser: open the file on github.com, click the pencil, change the text between the quote marks, and press "Commit changes". Once the site is published on Netlify, it updates within a minute or two of the change reaching `main`.

Keep the punctuation exactly as it is: every quote mark, comma and bracket matters. If a page suddenly shows old content, the file probably has a typo; the page then falls back to the copy it was last published with.

## Every Thursday: chef specials (`specials.json`)

- `week_of`: the date the specials start, written `2026-12-10` (year, month, day).
- `items`: one entry per dish, each with a `name`, a `price` (written as it should appear, like `$17`) and a `description`.
- Put `"featured": true` on the dish to show large on the home page. Add `"photo": "img/your-photo.jpg"` only if there is a real photo of that dish in `site/img/`.
- `dessert`: one line. Add `"dessert_photo": "img/your-photo.jpg"` when there is a real photo of the desserts.
- `placeholder` and `dessert_placeholder` point at stand-in photos that show only on the developer's computer, never on the live site. Leave them or delete them.

If nobody updates the file, the specials hide themselves nine days after `week_of` and the site says new specials are on their way, so an old week never sits on the home page.

## When the menu changes (`menu.json`)

Sections: `pf` starters and flatbreads, `ll` soups and salads, `hg` handhelds, `mr` entrées, `cp` sides and desserts, `kids`. Each dish has a `name`, a `price` and an optional `description`. Use "Market price" where the menu says so. Never guess a price.

## Weekly deals (`deals.json`) and the board (`events.json`)

- A deal has a `day` (Tue, Wed and so on), a `name`, an `item`, an `extra` and a `price`. The price is shown on flip tiles, so keep it short (`$3`, `$20`, `241` for 2 for 1).
- On the home page each deal also has a `photo` for the Fuel prices sign (`fit`: `cut` for a cut-out on grey, `wht` for a photo on white, empty for a full photo), an `alt` describing the photo, a `tonight` sentence and a `tonight_photo` for the Tonight panel in the specials card. Without a photo the sign and the panel simply show the words.
- An event on the board has a `day` (WED, THU), a `flight` (the name, up to 19 letters), a `time` (like `7:00P`, or `10AM`), a `gate` (where, up to 8 letters), a `type` (music, games, game, food) and `home: true` to show it on the Happenings page's short board. The home page's white board now shows every event for the next seven days, plus the holiday closures from `settings.json`.

## Hours (`settings.json`)

`hours` is the text people read; `opens` is the opening hour for each day as a number (10 means 10 AM), which drives the "Open now" sign.

## Holidays (`holiday.json`)

Seasonal cocktails and holiday dates. The section shows on the home, menu and Happenings pages until the `until` date, then hides itself. Each date drops off once it has passed. On the home page each cocktail shows its `photo` beside its name, with snow falling behind; `blurb` is the line under the heading. The dates are not repeated there because the board shows them.

## For the developer

After editing data files, run `python3 tools/sync-site-data.py` to refresh the fallback copy inside each page. After changing `css/site.css` or `js/site.js`, bump the `?v=` date on their links in every page so browsers fetch the new file. When an image changes, give it a new file name rather than overwriting the old one.
