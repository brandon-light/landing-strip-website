# Legacy generator (reference only)

These are the scripts that produced the first version of `site/` from design drafts. They are kept so you can see how the pages were assembled. **Do not run them.** They use absolute paths from the workspace they were written in, they expect image files that are not in this repository, and running them would overwrite hand edits in `site/`.

`site/` is the source of truth now. Edit it directly.

- `src/*.dc.html`: the design drafts for each page, with `@@name@@` placeholders for images.
- `build.py`: filled in the shared head, header and footer and the image references.
- `gen_site.py`: turned the drafts into the static pages, wrote `site.css`, and added the hooks that `site.js` uses.
- `assets.json`: image names mapped to upload ids in the design tool. Not useful outside it.

The useful parts for future work: the shared header and footer markup in `build.py`, and the CSS block near the end of `gen_site.py`, which is the readable original of `site/css/site.css`.
