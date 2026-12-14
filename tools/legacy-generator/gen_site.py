import re, os, json, subprocess, shutil, html
P = '/home/claude/ls/project'; OUT = '/home/claude/site'; A = '/home/claude/ls/assets'
IDS = {v: k for k, v in json.load(open('/home/claude/ls/assets.json')).items()}
PAGES = {'Main': ('index.html', 'home', 'The Landing Strip Bar & Grill | Middle River, MD', 'The bar and grill with the airplane on the roof, across from Martin State Airport in Middle River, Maryland. Crab dip, crab cakes, cold drinks, live music and every game on every TV.'),
         'Menu': ('menu.html', 'menu', 'Menu | The Landing Strip Bar & Grill', 'The full menu at The Landing Strip Bar & Grill in Middle River, MD: weekly chef specials, crab dip, crab cakes, burgers, entrées, sides and happy hour.'),
         'Events': ('happenings.html', 'happenings', 'Happenings | The Landing Strip Bar & Grill', 'Live music, DJs, trivia, karaoke and game days at The Landing Strip Bar & Grill in Middle River, MD.'),
         'Shop': ('shop.html', 'shop', 'Eagle Squadron Supply Co. | The Landing Strip Bar & Grill', 'Tees, hats and bar gear from The Landing Strip Bar & Grill in Middle River, MD.'),
         'OfficersClub': ('private-parties.html', 'private', 'Private Parties | The Landing Strip Bar & Grill', 'Book the Officers’ Club, the private room upstairs at The Landing Strip Bar & Grill in Middle River, MD, for birthdays, showers and retirements.'),
         'JuniorPilots': ('kids.html', 'kids', 'Junior Pilots Kids Menu | The Landing Strip Bar & Grill', 'The Junior Pilots kids menu at The Landing Strip Bar & Grill in Middle River, MD.')}
LINKS = {k + '.dc.html': v[0] for k, v in PAGES.items()}
LINKS.update({'FinalApproach.dc.html': 'index.html#replay', 'HomeMobile.dc.html': 'index.html'})
EVENTS = [
 dict(day='TUE', flight='TRIVIA NIGHT', time='8:00P', gate='HANGAR', type='games', home=True, say='Tuesday, trivia night at 8'),
 dict(day='WED', flight='SMITTYAOKE $1 WINGS', time='8:00P', gate='PILOTS', type='games', home=True, say='Wednesday, Smittyaoke and one dollar wings at 8'),
 dict(day='THU', flight='LIVE MUSIC + DJ RON', time='7:00P', gate='HANGAR 1', type='music', home=True, say='Thursday, live music and DJ Ron at 7'),
 dict(day='FRI', flight='LIVE MUSIC', time='7:00P', gate='HANGAR 1', type='music', home=False, say='Friday, live music at 7'),
 dict(day='SAT', flight='DJ RON', time='TBD', gate='HANGAR 1', type='music', home=False, say='Saturday, DJ Ron, time to be confirmed'),
 dict(day='SUN', flight='RAVENS GAME DAY', time='1:00P', gate='EVERY TV', type='game', family=True, home=False, say='Sunday, Ravens game day at 1'),
 dict(day='SUN', flight='COUNTRY JAM SESSION', time='6:00P', gate='HANGAR 1', type='music', home=True, say='Sunday, country jam session at 6')]
SETTINGS = dict(barOpens=11, barCloses=2, kitchenCloses=22, shopMode='preview', phone='(443) 596-8942', address='3030 Eastern Blvd, Middle River, MD 21220', note='Hours are unconfirmed. Bar 11 AM to 2 AM daily is from Yelp; kitchen closes 10 PM is from the current menu.')
SPECIALS = [dict(name='Bella Parmesan', price=17, featured=True, photo='img/f-parm.jpg'), dict(name='Crabby Mac', price=25), dict(name='Crabby Pizza', price=24), dict(name='Loaded Cowboy Tots', price=12)]
DEALS = [dict(day='Tue', deal='$3 Coronas, $5 house margaritas and sangria, all day'), dict(day='Wed', deal='$1 wings at 5 PM, $12 domestic buckets, $10 Natty Light and Busch Light buckets, Western Sons all day'), dict(day='Thu', deal='2-4-1 drinks all day'), dict(day='Sun', deal='$5 sangria and Orange Crushes all day'), dict(day='Mon-Fri', deal='Happy hour 11 AM to 6 PM')]
used = set()
def img(m):
    n = IDS[m.group(1)]
    for d in (A, A + '2'):
        for e in ('.jpg', '.png'):
            if os.path.exists(f'{d}/{n}{e}'):
                used.add((f'{d}/{n}{e}', n + e)); return 'img/' + n + e
    raise KeyError(n)
def get(v, path):
    for k in path.split('.'):
        v = v.get(k, '') if isinstance(v, dict) else ''
    return v
esc = lambda x: html.escape(str(x), quote=False)
shutil.rmtree(OUT, ignore_errors=True)
for d in ('css', 'js', 'img', 'data'): os.makedirs(f'{OUT}/{d}')
css = None
for key, (fname, page, title, desc) in PAGES.items():
    t = open(f'{P}/{key}.dc.html').read()
    js = re.search(r'data-dc-script[^>]*>(.*?)</script>', t, re.S).group(1)
    open('/tmp/work/g.js', 'w').write('class DCLogic{constructor(){this.props={};this.state={}}setState(){}}\n' + js + '\nconsole.log(JSON.stringify(new Component().renderVals()))')
    vals = json.loads(subprocess.run(['node', '/tmp/work/g.js'], capture_output=True, text=True).stdout)
    body = re.search(r'<x-dc>(.*)</x-dc>', t, re.S).group(1)
    helmet = re.search(r'<helmet>(.*?)</helmet>', body, re.S).group(1)
    body = body.replace('<helmet>' + helmet + '</helmet>', '')
    if css is None: css = re.search(r'<style>(.*?)</style>', helmet, re.S).group(1)
    # hooks for the script, set before the templates are expanded
    body = body.replace('<span style="display: flex; gap: 3px"><sc-for list="{{ open }}"', '<span data-open style="display: flex; gap: 3px"><sc-for list="{{ open }}"')
    body = re.sub(r'(<div role="img" aria-label="[^"]*")( style="display: grid; grid-template-columns: repeat\(38, 27px\)[^>]*>)\s*<sc-for list="\{\{ board \}\}".*?</sc-for>', lambda m: m.group(1) + (' data-board="home"' if page == 'home' else ' data-board="all"') + m.group(2), body, flags=re.S)
    body = body.replace('aria-label="{{ spoken }}"', 'aria-label="This week"')
    body = body.replace('<span class="d" style="font-size: 40px; color: #E8B43A">{{ count }} of 3 saluted</span>', '<span data-count class="d" style="font-size: 40px; color: #E8B43A">0 of 3 saluted</span>')
    body = body.replace('<button type="button" onClick="{{ c.tap }}"', '<button type="button" data-cadet')
    body = body.replace('<span>{{ banner }}</span>', '<span data-shop-banner></span>').replace('padding: 12px 14px">Cargo hold: {{ cart }}</span>', 'padding: 12px 14px" data-cart>Cargo hold: 0</span>')
    body = body.replace('<span style="background: #13294B; color: #F5EEDC; padding: 12px 14px" data-cart>', '<span data-cart style="background: #13294B; color: #F5EEDC; padding: 12px 14px">')
    body = body.replace('onClick="{{ setPreview }}"', 'data-mode="preview"').replace('onClick="{{ setLive }}"', 'data-mode="live"').replace('onClick="{{ add }}"', 'data-cta')
    body = body.replace('<div style="background: #C9A66B">', '<div data-shop style="background: #C9A66B">', 1)
    body = body.replace('onClick="{{ send }}"', 'data-send')
    body = body.replace('Your name<input type="text"', 'Your name<input type="text" data-required="your name"').replace('Phone<input type="tel"', 'Phone<input type="tel" data-required="a phone number"').replace('Date<input type="date"', 'Date<input type="date" data-required="a date"')
    body = body.replace('Request received. We’ll get back to you to confirm the date.', 'Preview only: this form isn’t connected yet, so nothing was sent.')
    body = re.sub(r'<span class="m" style="grid-column: span 2">Try it:.*?</span>', '', body, flags=re.S)
    body = re.sub(r'<p class="m" style="color: #C9A66B">Each cadet gets his own drawing.*?</p>', '', body, flags=re.S)
    # expand the templates
    def sfor(m):
        out = ''
        for it in vals.get(m.group(1), []):
            out += re.sub(r'\{\{\s*%s\.([\w.]+)\s*\}\}' % m.group(2), lambda x: esc(get(it, x.group(1))), m.group(3))
        return out
    body = re.sub(r'<sc-for list="\{\{\s*(\w+)\s*\}\}" as="(\w+)"[^>]*>(.*?)</sc-for>', sfor, body, flags=re.S)
    body = re.sub(r'<sc-if value="\{\{\s*(\w+)\s*\}\}"[^>]*>(.*?)</sc-if>', lambda m: f'<div data-if="{m.group(1)}" hidden style="grid-column: 1 / -1">{m.group(2)}</div>', body, flags=re.S)
    body = re.sub(r'\{\{\s*(\w+)\s*\}\}', lambda m: esc(vals.get(m.group(1), '')), body)
    body = re.sub(r'\s(onClick|onChange)="[^"]*"', '', body)
    for lab, f in (('All', 'all'), ('Live music &amp; DJ', 'music'), ('Game day', 'game'), ('Trivia &amp; karaoke', 'games'), ('Family', 'family')):
        body = re.sub(r'(<button type="button" class="d")([^>]*>)(%s)</button>' % re.escape(lab), r'\1 data-filter="%s"\2\3</button>' % f, body)
    # header: phone menu button, and let the stylesheet lay the nav out
    body = body.replace('<nav class="d nv" style="display: flex; align-items: center;', '<button type="button" class="hb" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><nav class="d nv" style="align-items: center;')
    body = body.replace('<div style="background: #FBF8F1; color: #13294B; border-bottom: 3px solid #13294B">\n<header', '<div class="hd" style="background: #FBF8F1; color: #13294B; border-bottom: 3px solid #13294B">\n<header')
    body = body.replace('<a href="Main.dc.html#visit">Join the crew</a>', '<a href="Main.dc.html#visit">Join the crew</a><a href="index.html#replay" data-replay>Replay the flight in</a>')
    if page == 'home':
        for x, y in (('<section style="position: relative; min-height: 900px;', '<section class="hero" style="position: relative; min-height: 900px;'),
                     ('<div style="position: relative; min-height: 820px; overflow: hidden">', '<div class="mw" style="position: relative; min-height: 820px; overflow: hidden">'),
                     ('style="position: absolute; right: 0; top: 0; width: 56%; height: 100%; object-position: 50% 30%">', 'class="mi" style="position: absolute; right: 0; top: 0; width: 56%; height: 100%; object-position: 50% 30%">'),
                     ('<div style="position: absolute; inset: 0; background: linear-gradient(90deg, #0B1728 0%, #0B1728 42%, rgba(11,23,40,0) 66%)"></div>', '<div class="mg" style="position: absolute; inset: 0; background: linear-gradient(90deg, #0B1728 0%, #0B1728 42%, rgba(11,23,40,0) 66%)"></div>'),
                     ('<div style="flex: 1 1 420px; min-width: 0; position: relative; height: 380px">', '<div class="sk" style="flex: 1 1 420px; min-width: 0; position: relative; height: 380px">')):
            assert x in body, x[:50]; body = body.replace(x, y)
    if page == 'home':
        x = '<img src="/_blob/' + {v: k for k, v in IDS.items()}['logo-patch'] + '" alt="The Landing Strip Bar &amp; Grill squadron patch"'
        assert x in body
        body = body.replace(x, '<button type="button" data-replay class="d" style="position: absolute; right: 24px; top: 20px; z-index: 2; min-height: 48px; padding: 0 18px; font-size: 18px; cursor: pointer; background: rgba(11,23,40,.8); color: #F5EEDC; border: 2px solid #F5EEDC; border-radius: 3px">Replay the flight in</button>' + x)
    body = body.replace('<div class="st" style="display: grid; grid-template-columns: repeat(38, 27px);', '<div class="st bh" style="display: grid; grid-template-columns: repeat(38, 27px);')
    body = body.replace('<span class="d" style="font-size: 15px; color: #8A1C28; align-self: flex-end; padding-bottom: 7px">Bar &amp; Grill</span>', '<span class="d bg" style="font-size: 15px; color: #8A1C28; align-self: flex-end; padding-bottom: 7px">Bar &amp; Grill</span>')
    for a, b in LINKS.items(): body = body.replace('href="' + a, 'href="' + b)
    body = re.sub(r'/_blob/([0-9a-f]{32})', img, body)
    assert '{{' not in body and '.dc.html' not in body and 'sc-for' not in body, key
    data = dict(settings=SETTINGS, events=EVENTS)
    if page == 'home': data['intro'] = dict(cockpit='img/cockpit.jpg', flight='img/flight.jpg', runway='img/runway.jpg', food1='img/f-crabdip.jpg', food2='img/f-burger.jpg', food3='img/f-ribs.jpg', bar='img/s-bar.jpg')
    ld = ''
    if page == 'home':
        ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "BarOrPub", "name": "The Landing Strip Bar & Grill", "address": {"@type": "PostalAddress", "streetAddress": "3030 Eastern Blvd", "addressLocality": "Middle River", "addressRegion": "MD", "postalCode": "21220", "addressCountry": "US"}, "telephone": "+1-443-596-8942", "servesCuisine": ["American", "Seafood"], "sameAs": ["https://www.instagram.com/thelandingstrip.middleriver/"]}) + '</script>'
    doc = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{html.escape(title)}</title>
<meta name="claude:search" content="Preview build of the website for The Landing Strip Bar &amp; Grill, a neighborhood bar and grill with an airplane on the roof. Visitors read the menu and weekly specials, check the split-flap events board, browse the merch shop and request the private room. Aviation-themed restaurant site in navy, cream and red with a cartoon eagle pilot mascot.">
<meta name="description" content="{html.escape(desc)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=B612+Mono&family=Barlow+Condensed:wght@600;800&family=Barlow:wght@400;500;600&family=Stardos+Stencil:wght@700&family=Yellowtail&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css">
{ld}
</head>
<body data-page="{page}">
<a class="skipl" href="#main">Skip to content</a>
<main id="main">{body}</main>
<nav class="mb m" aria-label="Quick actions"><a href="menu.html">Menu</a><a href="menu.html#specials">Specials</a><a href="happenings.html">Events</a><a href="index.html#visit">Hours</a><a class="call" href="tel:+14435968942">Call</a></nav>
<script id="site-data" type="application/json">{json.dumps(data)}</script>
<script src="js/site.js"></script>
</body>
</html>
'''
    doc = re.sub(r'img/', 'img/', doc)
    open(f'{OUT}/{fname}', 'w').write(doc)
    if page == 'menu':
        json.dump({k: [dict(name=i['n'], price=i['p'], description=i['d']) for i in vals[k]] for k in ('pf', 'll', 'hg', 'mr', 'cp')}, open(f'{OUT}/data/menu.json', 'w'), indent=1, ensure_ascii=False)
for n in ('cockpit.jpg', 'flight.jpg', 'runway.jpg', 'plane.png'): used.add((f'{A}/{n}', n))
css = re.sub(r'/_blob/([0-9a-f]{32})', lambda m: '../' + img(m), css)
css += '''
/* ---- site additions ---- */
[hidden]{display:none!important}
html{scroll-behavior:smooth;scroll-padding-top:16px}
:focus-visible{outline:3px solid #E8B43A;outline-offset:2px}
.skipl{position:absolute;left:-999px;top:0;background:#13294B;color:#F5EEDC;padding:12px 16px;z-index:200}.skipl:focus{left:0}
.hd{position:relative;z-index:20}
.nv{display:flex}
.hb{display:none;width:48px;height:48px;border:2px solid #13294B;border-radius:3px;background:none;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.hb span{display:block;width:22px;height:2px;background:#13294B}
@media(max-width:1020px){.hb{display:flex}.nv{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch!important;gap:0!important;background:#FBF8F1;padding:8px 24px 18px;border-bottom:3px solid #13294B}.nv.open{display:flex}.nv.open a:not(.b){display:block;padding:12px 0;font-size:24px;border-bottom:1px solid rgba(19,41,75,.2)}.nv .b{margin-top:14px;justify-content:center}}
.mb{display:none}
@media(max-width:720px){.mb{display:grid;position:fixed;left:0;right:0;bottom:0;z-index:30;grid-template-columns:repeat(5,minmax(0,1fr));background:#0B1728;border-top:2px solid #E8B43A}.mb a{min-height:56px;display:flex;align-items:center;justify-content:center;color:#F5EEDC;text-decoration:none}.mb .call{background:#C8202F;color:#fff}body{padding-bottom:58px}}
.err{color:#C8202F;font-weight:600;font-size:15px}
.blist{display:none;color:#F5EEDC}
.blist div{display:flex;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid #333}
.blist b{flex:none;width:58px;text-align:center;padding:8px 0;background:#E8B43A;color:#13294B;font:800 22px/1 "Barlow Condensed",sans-serif;border-radius:3px}
.blist b.td{background:#C8202F;color:#fff}
.blist span{font:800 24px/1.05 "Barlow Condensed",sans-serif;text-transform:uppercase}
.blist small{display:block;font:400 13px/1.4 "B612 Mono",monospace;color:#E8B43A;text-transform:none}
@media(max-width:720px){[data-board],.bh{display:none!important}.blist{display:block}
.hero>img.c{right:0!important;width:100%!important;height:58%!important;bottom:auto!important;object-position:72% 30%!important}
.hero>img:not(.c){display:none!important}
.hero>div:nth-of-type(1){background:linear-gradient(180deg,rgba(11,23,40,0) 28%,#0B1728 56%)!important}
.mw{min-height:1040px!important}.mi{width:100%!important;height:44%!important;top:auto!important;bottom:0!important}
.mg{background:linear-gradient(180deg,#0B1728 54%,rgba(11,23,40,0) 72%)!important}
.sk{margin-top:70px}}
@media(max-width:520px){.bg{display:none}.hd .h{font-size:22px!important}.hd img{width:52px!important}}
.intro{position:fixed;inset:0;z-index:100;background:#000;color:#F5EEDC;overflow:hidden;transition:opacity .7s;--bh:11vh}
.intro.out{opacity:0;pointer-events:none}
.intro .stage{position:absolute;inset:-2%}
.intro .lay{position:absolute;inset:0;opacity:0;overflow:hidden}
.intro .lay>img,.intro .lay>canvas{position:absolute;inset:0;width:100%;height:100%}
.intro .glow{position:absolute;inset:0;background:radial-gradient(60% 55% at 62% 38%,rgba(255,150,50,.3),rgba(255,150,50,0) 70%);mix-blend-mode:screen}
.intro .sun{position:absolute;inset:0;background:radial-gradient(36% 46% at 12% 28%,rgba(255,226,170,.7),rgba(255,170,80,.2) 40%,rgba(255,150,60,0) 72%);mix-blend-mode:screen}
.intro .wisp{mix-blend-mode:screen}
.intro .scr{position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,7,12,.86) 0,rgba(4,7,12,.6) 34%,rgba(4,7,12,0) 64%)}
.intro .vig{position:absolute;inset:0;background:radial-gradient(120% 92% at 50% 50%,rgba(0,0,0,0) 46%,rgba(0,0,0,.66) 100%);pointer-events:none}
.intro .grain{position:absolute;inset:0;opacity:.13;mix-blend-mode:overlay;pointer-events:none}
.intro .flash{position:absolute;inset:0;background:#FFE9C2;opacity:0;pointer-events:none}
.intro .bar{position:absolute;left:0;right:0;height:var(--bh);background:#000}.intro .bar.t{top:0}.intro .bar.b{bottom:0}
.intro .cap{position:absolute;left:5%;right:5%;bottom:calc(var(--bh) + 26px);margin:0;font-size:clamp(13px,1.5vw,20px);letter-spacing:.24em;color:#F5EEDC;opacity:0;text-shadow:0 1px 14px rgba(0,0,0,.85)}
.intro .warn{position:absolute;left:5%;right:5%;top:calc(var(--bh) + 9vh);display:flex;flex-direction:column;align-items:flex-start;gap:10px;opacity:0;text-shadow:0 2px 18px rgba(0,0,0,.9)}
.intro .lamp{padding:9px 16px 7px;background:#170d04;border:2px solid #3a2a14;border-radius:4px;color:#FFB52E;font-size:clamp(16px,2vw,26px);letter-spacing:.2em;box-shadow:0 0 26px rgba(255,160,40,.55),inset 0 0 14px rgba(255,160,40,.35);margin-bottom:8px}
.intro .warn .m{font-size:clamp(13px,1.3vw,17px);color:#F5EEDC;opacity:0}
.intro .warn .l2{color:#C9A66B;margin-top:10px}
.intro .warn .l3{font-size:clamp(40px,7.6vw,120px);color:#F5EEDC;opacity:0}
.intro .warn .l4{font-size:clamp(28px,4.4vw,70px);color:#E8B43A;opacity:0;margin-top:-4px}
.intro .warn .l5{color:#C9A66B}
.intro .ttl{position:absolute;left:5%;right:5%;bottom:calc(var(--bh) + 5vh);opacity:0;text-shadow:0 2px 30px rgba(0,0,0,.75)}
.intro .ttl .s{display:block;font-size:clamp(26px,3.6vw,60px);color:#E8B43A}
.intro .ttl .h{display:block;font-size:clamp(40px,6.6vw,112px);color:#F5EEDC;margin-top:.08em}
.intro .ttl .d{display:block;font-size:clamp(15px,1.8vw,26px);color:#F5EEDC;letter-spacing:.14em;margin-top:.5em}
.intro .hud{position:absolute;right:5%;bottom:calc(var(--bh) + 26px);display:flex;gap:22px;letter-spacing:.08em;color:#C9A66B;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.intro .hud b{color:#F5EEDC;font-weight:400}
.intro .skip{position:absolute;right:4%;top:calc(var(--bh) / 2 - 22px);min-height:44px;padding:0 16px;background:transparent;color:#F5EEDC;border:1px solid rgba(245,238,220,.6);border-radius:4px;cursor:pointer}
@media(max-width:720px){.intro{--bh:9vh}.intro .hud{top:calc(var(--bh) + 14px);bottom:auto;left:5%;right:auto}.intro .hud .x{display:none}.intro .cap{letter-spacing:.14em}.intro .i-br img{object-position:66% 35%!important}.intro .scr{background:linear-gradient(0deg,rgba(4,7,12,.9) 0,rgba(4,7,12,.55) 40%,rgba(4,7,12,0) 70%)}}
'''
open(f'{OUT}/css/site.css', 'w').write(css)
shutil.copy('/home/claude/ls/site_js.js', f'{OUT}/js/site.js')
for srcp, name in used: shutil.copy(srcp, f'{OUT}/img/{name}')
json.dump(EVENTS, open(f'{OUT}/data/events.json', 'w'), indent=1); json.dump(SETTINGS, open(f'{OUT}/data/settings.json', 'w'), indent=1)
json.dump(SPECIALS, open(f'{OUT}/data/specials.json', 'w'), indent=1); json.dump(DEALS, open(f'{OUT}/data/deals.json', 'w'), indent=1)
print(sorted(os.listdir(OUT)), len(os.listdir(OUT + '/img')), sum(os.path.getsize(f'{OUT}/img/{f}') for f in os.listdir(OUT + '/img')) // 1024, 'KB')
