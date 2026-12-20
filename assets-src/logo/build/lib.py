from PIL import Image
import numpy as np, cv2, potrace
import os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','site','img','logo-mascot.png')
def load(src=SRC):
    a=np.array(Image.open(src).convert('RGBA')).astype(np.float32)
    return a
def paths_from_mask(mask, S, alphamax=1.0, opt=0.4, turd=30, dx=0, dy=0):
    bm=potrace.Bitmap(~mask)
    pl=bm.trace(turdsize=turd,alphamax=alphamax,opticurve=True,opttolerance=opt)
    d=[]
    f=lambda p:'%.2f %.2f'%(p.x/S+dx,p.y/S+dy)
    for c in pl:
        d.append('M'+f(c.start_point))
        for s in c.segments:
            if s.is_corner: d.append('L'+f(s.c)+'L'+f(s.end_point))
            else: d.append('C'+f(s.c1)+' '+f(s.c2)+' '+f(s.end_point))
        d.append('Z')
    return ''.join(d)
def smooth_mask(cov, S, sigma, med=0):
    big=cv2.resize(cov,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC)
    big=cv2.GaussianBlur(big,(0,0),sigma*S)
    m=(big>0.5).astype(np.uint8)
    if med:
        k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*med*S)+1,)*2)
        m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_OPEN,k),cv2.MORPH_CLOSE,k)
        m=(cv2.GaussianBlur(m.astype(np.float32),(0,0),0.35*S)>0.5).astype(np.uint8)
    return m>0
