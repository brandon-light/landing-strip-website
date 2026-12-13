# The Landing Strip Bar & Grill website

Static website for The Landing Strip Bar & Grill, 3030 Eastern Blvd, Middle River, MD 21220.
It replaces the old Wix site. There is no build step: the files in this folder are the site.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home, with the opening flight sequence and this week's chef specials |
| `menu.html` | Menu |
| `happenings.html` | Events and live music |
| `shop.html` | Eagle Squadron Supply Co. (merch, in preview mode) |
| `private-parties.html` | Private parties and the Officers' Club |
| `kids.html` | Junior Pilots kids menu |

## Where things live

- `css/site.css`: all styles
- `js/site.js`: opening sequence, departures board, open/closed status, shop preview, form checks
- `data/`: the content most likely to change
  - `menu.json`: menu sections and items
  - `specials.json`: this week's chef specials
  - `events.json`: upcoming events
  - `deals.json`: daily deals
  - `settings.json`: hours, phone, address, shop mode
- `img/`: images

The pages currently have this content written into the HTML as well. The JSON files are the
starting point for connecting a content editor later.

## Hosting

Hosted on Netlify from this repository. `netlify.toml` sets the publish folder to the
repository root with no build command. Every push to `main` publishes a new version.

## Not done yet

- Hours are unconfirmed (bar hours are from Yelp, kitchen close is from the current menu).
- Some prices are shown as "Price TBD" until the owners confirm them.
- The private party request form is not connected, so nothing is sent. "Book a Table" points to the visit section on the home page; there is no online booking yet.
- The shop is in preview mode: no cart, no payments.
- No content editor yet for specials, events and flyers.
- The opening sequence uses placeholder frames; final footage is still to come.
