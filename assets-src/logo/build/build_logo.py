"""Builds The Landing Strip Bar & Grill logo files from the 640px mascot artwork.
Free tools only: OpenCV, potrace (potracer), vtracer. Run: venv/bin/python build_logo.py <outdir>"""
from lib import *
import vtracer, re, os, sys, json
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
NAVY='#13294B'; RED='#C8202F'; BLACK='#111111'; WHITE='#FFFFFF'
S=8
a=load(); al=a[...,3]/255; rgb=a[...,:3]
lum=0.299*rgb[...,0]+0.587*rgb[...,1]+0.114*rgb[...,2]
n,lab,stats,cent=cv2.connectedComponentsWithStats((al>0.15).astype(np.uint8),8)

# ---------- wordmark ----------
groups={'the':[], 'name':[], 'sub':[], 'dash':[]}
for i in range(1,n):
    x,y,w,h,ar=stats[i]
    if y<355 or ar<=3: continue
    if y<400: groups['the'].append(i)
    elif y<420: groups['name'].append(i)
    elif h>12: groups['sub'].append(i)
    else: groups['dash'].append(i)
dark=np.clip((200-lum)/(200-70),0,1)
WX0,WY0,WX1,WY1=0,362,640,531            # wordmark box in artwork pixels
wm={}
for k,(sig,med,am) in {'the':(0.5,1.0,1.1),'name':(0.5,1.0,1.1),'sub':(0.42,0.45,1.05)}.items():
    m=cv2.dilate(np.isin(lab,groups[k]).astype(np.uint8),np.ones((5,5),np.uint8))>0
    cov=np.where(m,al*dark,0).astype(np.float32)
    wm[k]=paths_from_mask(smooth_mask(cov,S,sig,med),S,am,0.5,dx=-WX0,dy=-WY0)
# the six dashes, redrawn as clean bars from their measured positions
ds=sorted([stats[i] for i in groups['dash']],key=lambda s:s[0])
dy=np.mean([s[1]+s[3]/2 for s in ds]); dh=7.6
dashes=''.join('<rect x="%.2f" y="%.2f" width="%.2f" height="%.2f" rx="2.4"/>'%(s[0]+0.4-WX0,dy-dh/2-WY0,s[2]-0.8,dh) for s in ds)
WW,WH=WX1-WX0,WY1-WY0
def wordmark(v):
    ink={'color':NAVY,'navy':NAVY,'black':BLACK,'white':WHITE,'gray':'#2B2B2B'}[v]
    dash={'color':RED,'navy':NAVY,'black':BLACK,'white':WHITE,'gray':'#6E6E6E'}[v]
    return '<g id="wordmark"><g fill="%s" fill-rule="evenodd"><path id="the" d="%s"/><path id="landing-strip" d="%s"/><path id="bar-and-grill" d="%s"/></g><g id="dashes" fill="%s">%s</g></g>'%(ink,wm['the'],wm['name'],wm['sub'],dash,dashes)

# ---------- eagle and plane ----------
ids=[i for i in range(1,n) if stats[i][1]<355 and stats[i][4]>3]
m=cv2.dilate(np.isin(lab,ids).astype(np.uint8),np.ones((5,5),np.uint8))>0
ial=np.where(m,al,0).astype(np.float32)
ys,xs=np.where(ial>0.15); x0,x1,y0,y1=max(xs.min()-3,0),xs.max()+4,max(ys.min()-1,0),ys.max()+4
ial=ial[y0:y1,x0:x1]; irgb=rgb[y0:y1,x0:x1].copy(); IH,IW=ial.shape
solid=(ial>0.9).astype(np.uint8)
ext=cv2.inpaint(irgb.astype(np.uint8),(1-solid).astype(np.uint8),6,cv2.INPAINT_TELEA)
VS=4
big=cv2.resize(ext,None,fx=VS,fy=VS,interpolation=cv2.INTER_LANCZOS4)
big=cv2.pyrMeanShiftFiltering(cv2.bilateralFilter(big,9,28,7),6,14)
Image.fromarray(big).save('icon-big.png')
vtracer.convert_file('icon-big.png','icon-vt.svg',vtracer.Config(clustering='color-cluster',hierarchical='stacked',mode='spline',filter_speckle=10,color_precision=7,layer_difference=10,corner_threshold=70,length_threshold=5.0,max_iterations=10,splice_threshold=45,path_precision=1))
body=re.search(r'<svg[^>]*>(.*)</svg>',open('icon-vt.svg').read(),re.S).group(1)
def hexlum(h): r,g,b=int(h[1:3],16),int(h[3:5],16),int(h[5:7],16); return r,g,b,0.299*r+0.587*g+0.114*b
def navy_fix(mo):
    r,g,b,l=hexlum(mo.group(0))
    return NAVY if (l<52 and b>=r) else mo.group(0)        # outline navy -> brand Flight Navy
body=re.sub(r'#[0-9A-Fa-f]{6}',navy_fix,body)
def to_gray(mo):
    r,g,b,l=hexlum(mo.group(0)); v=int(round(l)); return '#%02X%02X%02X'%(v,v,v)
body_gray=re.sub(r'#[0-9A-Fa-f]{6}',to_gray,body)
silm=smooth_mask(ial,S,0.45)
sil=paths_from_mask(silm,S,1.0,0.4)
# one-colour drawing: the navy outlines, the dark of the mouth and the roundel rings
r_,g_,b_=[ext[...,i].astype(np.float32) for i in range(3)]
il=0.299*r_+0.587*g_+0.114*b_
ramp=lambda x,lo,hi: np.clip((hi-x)/(hi-lo),0,1)
ink=np.maximum(ramp(il,48,82), np.clip((b_-r_-70)/50,0,1)*ramp(il,95,125)*np.clip((b_-110)/40,0,1))*ial
yy,xx=np.mgrid[0:IH,0:IW]
canton=((xx>345)&(xx<376)&(yy>124)&(yy<152)&(b_>r_+20)&(il<125)).astype(np.float32)   # the flag's blue field, as one solid block
ink=np.maximum(ink,canton*ial)
im=smooth_mask(ink.astype(np.float32),S,0.38).astype(np.uint8)
def drop_small(mask,area,box=None):
    k,l,st,_=cv2.connectedComponentsWithStats(mask,8)
    out=mask.copy()
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        inbox=box is not None and x>=box[0]*S and y>=box[1]*S and x+w<=box[2]*S and y+h<=box[3]*S
        if ar<area or inbox: out[l==i]=0
    return out
TIGER=(270,188,376,252)                         # the small tiger decal: too fine for one colour
im=drop_small(im,300,TIGER)
im=1-drop_small(1-im,700)                       # close pin-holes (flag stars and the like)
inkd=paths_from_mask(im>0,S,1.0,0.35,turd=40)
# reversed (for dark backgrounds): the white shapes inside the outline, plus the speed lines
k2,l2,st2,_=cv2.connectedComponentsWithStats(silm.astype(np.uint8),8)
main=1+int(np.argmax(st2[1:,4])); speed=(l2>0)&(l2!=main)
rev=(silm&(l2==main)&(cv2.dilate(im,np.ones((3,3),np.uint8))==0)).astype(np.uint8)
rev=cv2.morphologyEx(rev,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
rev=drop_small(rev,500)|speed.astype(np.uint8)
revd=paths_from_mask(rev>0,S,1.0,0.35,turd=40)
def icon(v):
    if v in('color','gray'):
        return '<g id="eagle-and-plane"><clipPath id="silhouette"><path d="%s"/></clipPath><g clip-path="url(#silhouette)"><g transform="scale(%.4f)">%s</g></g></g>'%(sil,1/VS,body if v=='color' else body_gray)
    if v=='white': return '<g id="eagle-and-plane"><path fill="%s" fill-rule="evenodd" d="%s"/></g>'%(WHITE,revd)
    return '<g id="eagle-and-plane"><path fill="%s" fill-rule="evenodd" d="%s"/></g>'%(NAVY if v=='navy' else BLACK,inkd)

# ---------- layouts ----------
def svg(w,h,inner,title): return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %.1f %.1f" role="img" aria-label="%s"><title>%s</title>%s</svg>'%(w,h,title,title,inner)
T='The Landing Strip Bar &amp; Grill'
P=10
sizes={}
for v in ['color','gray','black','white','navy']:
    files={
     'icon':(IW+2*P,IH+2*P,'<g transform="translate(%d %d)">%s</g>'%(P,P,icon(v))),
     'wordmark':(WW+2*P,WH+2*P,'<g transform="translate(%d %d)">%s</g>'%(P,P,wordmark(v))),
     'stacked':(640+2*P,WY1+2*P,'<g transform="translate(%d %d)">%s</g><g transform="translate(%d %d)">%s</g>'%(P+x0,P+y0,icon(v),P+WX0,P+WY0,wordmark(v))),
    }
    sc=1.28*WH/IH; iw=IW*sc; gap=30
    files['horizontal']=(iw+gap+WW+2*P,1.28*WH+2*P,'<g transform="translate(%d %d) scale(%.4f)">%s</g><g transform="translate(%.1f %.1f)">%s</g>'%(P,P,sc,icon(v),P+iw+gap,P+0.14*WH,wordmark(v)))
    for lay,(w,h,inner) in files.items():
        name='landing-strip-%s-%s.svg'%(lay,v)
        open(os.path.join(OUT,name),'w').write(svg(w,h,inner,T))
        sizes[name]=(round(w,1),round(h,1))
json.dump(sizes,open(os.path.join(OUT,'sizes.json'),'w'),indent=1)
print(len(sizes),'svg files; icon',IW,IH,'offset',x0,y0,'wordmark',WW,WH)
