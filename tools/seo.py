"""Search-engine parts that are generated from site/data, so they cannot drift.

Run by tools/sync-site-data.py. It writes, from the data files:
  - the menu as plain HTML inside menu.html (so it is there before any script runs)
  - the business details (JSON-LD) on the home page and the menu on menu.html
  - a canonical link on every page and site/sitemap.xml

SITE_URL is the one place the web address lives for these. Change it on launch day,
run `python3 tools/sync-site-data.py`, then follow docs/go-live-punch-list.md.
"""
import json, re, html, pathlib, datetime

SITE_URL = 'https://landing-strip-bar-grill.netlify.app'
SITE = pathlib.Path(__file__).resolve().parent.parent / 'site'
PAGES = ['index.html', 'menu.html', 'happenings.html', 'kids.html', 'shop.html', 'private-parties.html', 'history.html', 'privacy.html', 'terms.html']
LINE = 'border-bottom: 1px solid rgba(19,41,75,.4)'
SECTIONS = [('pf', 'Starters'), ('ll', 'Soups & salads'), ('hg', 'Burgers & sandwiches'), ('mr', 'Entrées'), ('cp', 'Sides'), ('kids', 'Kids')]
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
esc = lambda t: html.escape(str(t or ''), quote=True)
load = lambda n: json.loads((SITE / 'data' / (n + '.json')).read_text())
url = lambda page: SITE_URL + '/' + ('' if page == 'index.html' else page)

def price_html(p):
    s = str(p)
    if ' / ' not in s: return esc(s)
    return '<span style="display: inline-block; font-size: 20px; line-height: 1.15; text-align: right">' + '<br>'.join(esc(x) for x in s.split(' / ')) + '</span>'

def menu_rows(rows):
    out = []
    for r in rows:
        if r.get('heading'):
            out.append('<div style="grid-column: 1 / -1; padding: 30px 0 6px"><h3 class="st" style="font-size: 20px; color: #8A1C28">' + esc(r['heading']) + '</h3>' + ('<p style="font-size: 16px; margin-top: 6px">' + esc(r['note']) + '</p>' if r.get('note') else '') + '</div>')
        else:
            out.append('<div style="padding: 14px 0; ' + LINE + '"><div class="mrow" style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px"><h3 class="d" style="font-size: 26px">' + esc(r['name']) + '</h3><span class="h" style="font-size: 26px; color: #C8202F; text-align: right; white-space: nowrap; flex: none">' + price_html(r['price']) + '</span></div>' + ('<p style="font-size: 16px">' + esc(r['description']) + '</p>' if r.get('description') else '') + '</div>')
    return '\n'.join(out)

def clock(t):
    m = re.match(r'(\d+)(?::(\d+))?\s*(AM|PM)', t.strip(), re.I)
    h = int(m.group(1)) % 12 + (12 if m.group(3).upper() == 'PM' else 0)
    return '%02d:%s' % (h, m.group(2) or '00')

def day_list(s):
    m = re.match(r'(\w+) to (\w+)$', s.strip())
    if m: return DAYS[DAYS.index(m.group(1)):DAYS.index(m.group(2)) + 1]
    return [d for d in DAYS if d in s]

def set_block(text, name, body, before='</head>'):
    """Replace (or add) one generated line, marked so it can be found again."""
    line = '<!--gen:%s-->%s<!--/gen:%s-->' % (name, body, name)
    pat = re.compile(r'<!--gen:%s-->.*?<!--/gen:%s-->' % (name, name), re.S)
    if pat.search(text): return pat.sub(lambda _: line, text)
    return text.replace(before, line + '\n' + before, 1)

def run():
    S, M, R = load('settings'), load('menu'), load('reviews')
    # 1. menu as HTML
    p = SITE / 'menu.html'; t = p.read_text()
    for key, _ in SECTIONS:
        pat = re.compile(r'(<div data-menu="%s"[^>]*>)(?:\s*|\s*<!--menu:%s-->.*?<!--/menu:%s-->\s*)(</div>)' % (key, key, key), re.S)
        assert pat.search(t), 'menu container not found: ' + key
        t = pat.sub(lambda m: m.group(1) + '\n<!--menu:%s-->\n%s\n<!--/menu:%s-->\n' % (key, menu_rows(M.get(key, [])), key) + m.group(2), t, 1)
    # 2. the menu for search engines
    secs = []
    for key, name in SECTIONS:
        items = []
        for r in M.get(key, []):
            if r.get('heading'): continue
            it = {'@type': 'MenuItem', 'name': r['name']}
            if r.get('description'): it['description'] = r['description']
            m = re.fullmatch(r'\$(\d+(?:\.\d+)?)', str(r.get('price', '')).strip())
            if m: it['offers'] = {'@type': 'Offer', 'price': m.group(1), 'priceCurrency': 'USD'}
            items.append(it)
        secs.append({'@type': 'MenuSection', 'name': name, 'hasMenuItem': items})
    menu_ld = {'@context': 'https://schema.org', '@type': 'Menu', '@id': url('menu.html') + '#menu', 'name': 'The Landing Strip Bar & Grill menu', 'url': url('menu.html'), 'hasMenuSection': secs}
    t = set_block(t, 'menu-ld', '<script type="application/ld+json">' + json.dumps(menu_ld, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    p.write_text(t)
    # 3. business details on the home page
    p = SITE / 'index.html'; t = p.read_text()
    desc = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', t).group(1))
    bar = {
        '@context': 'https://schema.org', '@type': 'BarOrPub', '@id': SITE_URL + '/#bar',
        'name': 'The Landing Strip Bar & Grill', 'url': SITE_URL + '/', 'image': SITE_URL + '/img/og-home.jpg', 'description': desc,
        'address': {'@type': 'PostalAddress', 'streetAddress': '3030 Eastern Blvd', 'addressLocality': 'Middle River', 'addressRegion': 'MD', 'postalCode': '21220', 'addressCountry': 'US'},
        'telephone': '+1-443-596-8942', 'servesCuisine': ['American', 'Seafood'],
        'openingHoursSpecification': [{'@type': 'OpeningHoursSpecification', 'dayOfWeek': day_list(h['days']), 'opens': clock(h['open']), 'closes': clock(h['close'])} for h in S['hours']],
        'hasMenu': url('menu.html'), 'acceptsReservations': False,
        'sameAs': ['https://www.instagram.com/thelandingstrip.middleriver/'],
    }
    if R.get('url'): bar['hasMap'] = R['url']
    # coordinates as given in the bar's own Google listing address (reviews.json)
    g = re.search(r'!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)', R.get('url', ''))
    if g: bar['geo'] = {'@type': 'GeoCoordinates', 'latitude': float(g.group(1)), 'longitude': float(g.group(2))}
    old = re.compile(r'<script type="application/ld\+json">\{"@context": "https://schema.org", "@type": "BarOrPub".*?</script>\n?', re.S)
    if '<!--gen:bar-ld-->' not in t: t = old.sub('', t, 1)
    t = set_block(t, 'bar-ld', '<script type="application/ld+json">' + json.dumps(bar, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    p.write_text(t)
    # 4. canonical links and the sitemap
    today = datetime.date.today().isoformat()
    for page in PAGES:
        p = SITE / page; t = p.read_text()
        p.write_text(set_block(t, 'canonical', '<link rel="canonical" href="%s">' % url(page), before='<meta name="viewport"'))
    (SITE / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('<url><loc>%s</loc><lastmod>%s</lastmod></url>\n' % (url(pg), today) for pg in PAGES) + '</urlset>\n')
    print('seo: menu HTML, JSON-LD, canonicals, sitemap written for', SITE_URL)

if __name__ == '__main__':
    run()
