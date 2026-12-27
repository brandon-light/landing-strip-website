"""Copy site/data/*.json into each page's <script id="site-data"> block.

The pages read site/data/*.json when they load. The copy inside each page is
only a fallback (for opening a file straight from disk, or if a file fails to
load), so run this after editing the data files:

    python3 tools/sync-site-data.py
"""
import json, re, pathlib

SITE = pathlib.Path(__file__).resolve().parent.parent / 'site'
PAGES = {
    'index.html': ['settings', 'events', 'deals', 'specials', 'menu', 'holiday', 'reviews'],
    'menu.html': ['settings', 'events', 'deals', 'specials', 'menu', 'holiday'],
    'happenings.html': ['settings', 'events', 'deals', 'holiday'],
    'kids.html': ['settings', 'events'],
    'shop.html': ['settings', 'events'],
    'private-parties.html': ['settings', 'events'],
    'history.html': ['settings', 'events'],
    'privacy.html': ['settings', 'events'],
    'terms.html': ['settings', 'events'],
}
data = {p.stem: json.loads(p.read_text()) for p in (SITE / 'data').glob('*.json')}
pat = re.compile(r'(<script id="site-data" type="application/json">)(.*?)(</script>)', re.S)
for page, keys in PAGES.items():
    path = SITE / page
    html = path.read_text()
    m = pat.search(html)
    cur = json.loads(m.group(2))
    for k in keys:
        cur[k] = {x: y for x, y in data[k].items() if not x.startswith('_')} if isinstance(data[k], dict) and k == 'reviews' else data[k]
    blob = json.dumps(cur, ensure_ascii=False).replace('</', '<\\/')
    path.write_text(html[:m.start(2)] + blob + html[m.end(2):])
    print('synced', page, ', '.join(keys))

# Search-engine parts built from the same data (menu as HTML, business details, sitemap).
import importlib.util
_spec = importlib.util.spec_from_file_location('seo', pathlib.Path(__file__).with_name('seo.py'))
_seo = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_seo); _seo.run()
