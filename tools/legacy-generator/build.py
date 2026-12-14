import re,sys,json
M=json.load(open('/home/claude/ls/assets.json'))
HEAD='''<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=B612+Mono&family=Barlow+Condensed:wght@600;800&family=Barlow:wght@400;500;600&family=Stardos+Stencil:wght@700&family=Yellowtail&display=swap" rel="stylesheet">
<style>
body{margin:0;font-family:Barlow,system-ui,sans-serif;font-size:17px;line-height:1.5;color:#13294B;background:#0B1728}
a{color:inherit}a:hover{opacity:.85}
img{display:block;max-width:100%}
h1,h2,h3,p{margin:0}
.h{font-family:Anton,"Barlow Condensed",Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.92;letter-spacing:.005em}
.d{font-family:"Barlow Condensed",Impact,sans-serif;font-weight:800;text-transform:uppercase;line-height:.95;letter-spacing:.01em}
.s{font-family:Yellowtail,"Brush Script MT",cursive;font-weight:400;line-height:1}
.st{font-family:"Stardos Stencil",Barlow,serif;font-weight:700;text-transform:uppercase;letter-spacing:.08em;line-height:1.15}
.m{font-family:"B612 Mono",ui-monospace,monospace;font-size:13px;letter-spacing:.01em}
.b{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:20px;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;border-radius:3px;box-sizing:border-box}
.r{background:#C8202F;color:#fff}.o{border:2px solid #F5EEDC;color:#F5EEDC}.n{background:#13294B;color:#F5EEDC}.g{background:#E8B43A;color:#13294B}
.w{max-width:1240px;margin:0 auto;padding:0 24px;box-sizing:border-box}
.c{object-fit:cover;width:100%;height:100%}
.al{background:#B4BAC0 url(@@tex-alu@@) 0 0/600px;color:#13294B}
.rv{height:16px;background:radial-gradient(circle,#6f777f 0 3px,#eef1f3 3.4px 4.4px,rgba(0,0,0,0) 5px) 0 50%/56px 16px repeat-x}
.bp{background-color:#F1E8D2;background-image:linear-gradient(rgba(19,41,75,.08) 1px,rgba(0,0,0,0) 1px),linear-gradient(90deg,rgba(19,41,75,.08) 1px,rgba(0,0,0,0) 1px);background-size:28px 28px;color:#13294B}
.lt{background:linear-gradient(rgba(38,20,11,.74),rgba(38,20,11,.74)),#3F2617 url(@@tex-leather@@) 0 0/500px;color:#F5EEDC}
.gn{position:absolute;inset:0;background:url(@@tex-grain@@);opacity:.2;mix-blend-mode:overlay;pointer-events:none}
.fl{display:inline-flex;align-items:center;justify-content:center;width:27px;height:42px;background:linear-gradient(#303030 0 48%,#000 48% 52%,#1f1f1f 52%);box-shadow:inset 0 0 0 1px #000,inset 0 1px 0 1px rgba(255,255,255,.08);color:#F5EEDC;font:800 30px/1 "Barlow Condensed",sans-serif;border-radius:3px;text-transform:uppercase;animation:fp .6s both}
@keyframes fp{from{transform:rotateX(-88deg);opacity:.2}to{transform:none;opacity:1}}
.sp{display:inline-block;border:4px double currentColor;padding:8px 14px 5px;transform:rotate(-6deg)}
.wp{width:max-content;max-width:90%;margin:0 auto;padding:10px 20px;display:flex;gap:14px;align-items:center;border-radius:3px;box-shadow:0 3px 0 rgba(0,0,0,.45)}
@media(max-width:1340px){.rail{display:none}}
@media(max-width:1020px){.nv a:not(.b){display:none}}
@media(prefers-reduced-motion:reduce){.fl{animation:none}}
</style>'''
NAV='''<div style="background: #FBF8F1; color: #13294B; border-bottom: 3px solid #13294B">
<header class="w" style="display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 24px; min-height: 68px">
<a href="Main.dc.html" style="display: flex; align-items: center; gap: 12px; text-decoration: none; white-space: nowrap"><img src="@@plane@@" alt="" style="width: 68px"><span class="h" style="font-size: 27px">The Landing Strip</span><span class="d" style="font-size: 15px; color: #8A1C28; align-self: flex-end; padding-bottom: 7px">Bar &amp; Grill</span></a>
<nav class="d nv" style="display: flex; align-items: center; gap: 24px; font-size: 18px; white-space: nowrap"><a href="Menu.dc.html" style="text-decoration: none">Eat + Drink</a><a href="Events.dc.html" style="text-decoration: none">Happenings</a><a href="Shop.dc.html" style="text-decoration: none">Supply Co.</a><a href="OfficersClub.dc.html" style="text-decoration: none">Private Parties</a><a href="Main.dc.html#visit" style="text-decoration: none">Hours</a><a class="b r" href="Main.dc.html#visit" style="min-height: 44px; font-size: 18px; padding: 0 18px">Book a Table</a></nav>
</header></div>'''
FOOT='''<footer class="bp" style="padding: 56px 0 40px; border-top: 3px solid #13294B"><div class="w" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px 48px"><img src="@@logo-mascot@@" alt="The Landing Strip Bar &amp; Grill" style="width: 210px"><div style="flex: 1 1 320px; min-width: 0"><p class="s" style="font-size: 52px; color: #8A1C28">Thank you for flying with us.</p><p class="m" style="margin-top: 10px">3030 Eastern Blvd, Middle River, MD 21220 · (443) 596-8942<br>Kitchen closes 10 PM · Carry-out available · @thelandingstrip.middleriver</p></div><div class="m" style="display: flex; flex-direction: column; gap: 6px"><a href="Main.dc.html#visit">Terms of use</a><a href="Main.dc.html#visit">Privacy policy</a><a href="Main.dc.html#visit">Join the crew</a></div></div></footer>'''
src='/home/claude/ls/src'; out='/home/claude/ls/project'
for f in sys.argv[1:]:
    t=open(f'{src}/{f}').read().replace('@@HEAD@@',HEAD).replace('@@NAV@@',NAV).replace('@@FOOT@@',FOOT)
    t=re.sub(r'@@([a-z0-9-]+)@@',lambda m:'/_blob/'+M[m.group(1)],t)
    assert '@@' not in t, f
    open(f'{out}/{f}','w').write(t); print(f,len(t))
