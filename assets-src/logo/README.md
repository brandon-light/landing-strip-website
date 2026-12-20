# The Landing Strip Bar & Grill: logo files

Made 20 December 2026 from the 640 px mascot artwork (`site/img/logo-mascot.png`, logo 02 Modern Mascot).
Before this there was only that one small picture. These are the working logo files.

## What is here

`svg/` holds vector files that stay sharp at any size (signs, shirts, print).
`png/` holds the same files as pictures with a see-through background, 2400 px wide (3000 px for the side-by-side layout).
`favicon/` holds the eagle's head for browser tabs and phone home screens.

Each file is named `landing-strip-<layout>-<colour>`.

| Layout | What it is |
| --- | --- |
| `stacked` | Eagle and plane on top, wordmark under it. The main logo. |
| `horizontal` | Eagle and plane on the left, wordmark on the right. For wide, short spaces such as the website header. |
| `icon` | Eagle and plane alone. |
| `wordmark` | "The Landing Strip Bar & Grill" lettering alone. |

| Colour | Use it on |
| --- | --- |
| `color` | Light backgrounds. The default. |
| `gray` | Black-and-white pages and newspaper ads; keeps the shading. |
| `black` | One-ink printing on light stock: stamps, receipts, engraving. Line drawing only. |
| `navy` | The same line drawing in Flight Navy `#13294B`. |
| `white` | Dark backgrounds. The shapes are white and the lines let the background show through. |

## Rules

- Always show the wordmark with the eagle and plane somewhere on the same piece (brand rule: "The Landing Strip" goes with "Bar & Grill" and the plane).
- Do not stretch, recolour or redraw it. Pick one of the files above.
- Wordmark navy is `#13294B`, the dashes are Shark Red `#C8202F`.

## How they were made

Traced from the artwork with free tools, no paid generation: the lettering and the one-colour drawings with potrace, the colour illustration with vtracer, the pictures rendered in Chrome.
The six red dashes were redrawn as clean bars. In the one-colour versions the small tiger decal is left out and the flag's blue field is one solid block, because neither holds up in a single ink.
The letter shapes follow the original artwork closely, including its slightly hand-cut corners.

To rebuild: create a Python environment with `pillow numpy opencv-python-headless potracer vtracer`, then

    python build/build_logo.py svg
    node build/render.mjs svg png

(`build_logo.py` writes `svg/sizes.json`, which `render.mjs` reads.)
