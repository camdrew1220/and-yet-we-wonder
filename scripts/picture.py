"""Grade and conform the observational proof, then pipe RGB24 to FFmpeg.
The only sources are the photographs and moving plates in the acquisition log.
Run from the repository root. No optical-flow interpolation or generated sky.
"""
from pathlib import Path
import sys
import cv2 as cv
import numpy as np

cv.setNumThreads(2)
W,H = 2580,1080
ROOT=Path("work/src")
# In seconds, file, first source frame. Moving images advance one source frame per picture frame.
CUT = [
 (0,"apollo.jpg",0), (2,"clip-01.mp4",22), (6,"sun.mp4",291),
 (10,"clip-03.mp4",88), (12,"clip-04.mp4",27), (14,"golden-hour-surf.mp4",13),
 (16,"jelly.mp4",395), (20,"m51.jpg",0), (22,"nautilus.webp",0),
 (23.5,"crab_clean.jpg",0), (24.5,"cortex.jpg",0),
 (25.5,"golden-hour-surf.mp4",170), (26,"jelly.mp4",51),
 (26.5,"helix.jpg",0), (27.5,"iris_clean.jpg",0),
 (28.5,None,0), (29.5,"00-earthrise.jpg",0), (32.5,"apollo.jpg",0), (34,None,0)
]
def ease(t):
    t=np.clip(t,0,1)
    return t*t*(3-2*t)

def color(im, sat, gamma, ceiling, black=0, tint=(1,1,1)):
    # Display-referred contrast curve and a separate chroma control for mapped science channels.
    x=np.maximum(0,np.arange(256,dtype=float)-black)/(255-black)
    lut=np.clip(np.power(x,gamma)[:,None] * (255*ceiling) * np.array(tint[::-1]),0,255)
    im=cv.LUT(im,lut.round().astype('uint8').reshape(256,1,3))
    return cv.addWeighted(im,sat,cv.cvtColor(cv.cvtColor(im,cv.COLOR_BGR2GRAY),cv.COLOR_GRAY2BGR),1-sat,0)

def crop(im,wide,anchor,at=(.5,.5),angle=0):
    # Align one landmark in source pixels to an explicit normalized screen coordinate.
    m=cv.getRotationMatrix2D(anchor,angle,W/wide)
    m[:,2]+=[W*at[0]-anchor[0],H*at[1]-anchor[1]]
    return cv.warpAffine(im,m,(W,H),flags=cv.INTER_CUBIC)

def point(im):
    # Reduce only the photographed Earth above the lunar limb to a pinprick.
    patch=im[833:1163,922:1252]
    a=cv.resize(patch,(8,8),interpolation=cv.INTER_AREA)
    black=np.zeros((H,W,3),np.uint8)
    black[309:317,1462:1470]=a
    return black

def sun(im):
    # Keep the observed off-limb loops. Feather only the boundary of the square
    # instrument field to black, excluding the burned-in timestamp below the disk.
    y,x=np.ogrid[:1024,:1024]
    roll=ease((502-np.hypot(x-512,y-512))/64)*ease((981-y)/27)
    lum=cv.cvtColor(im,cv.COLOR_BGR2GRAY).astype(float)
    channel=np.arange(256) / 255
    lut=(np.stack([channel**1.76*.69,channel**1.15*.87,channel**.85],1)*248).astype('uint8')
    disk=lut[(lum*roll).astype('uint8')]
    return crop(disk,3010,(512,512),(.566,.50))

def frame(t,im,u):
    if t==0 or t==32.5:
        return cv.convertScaleAbs(point(im),alpha=ease((u-.15)*1.8) if t==0 else ease((.9-u)*2))
    if t==2:
        pic=crop(color(im,.84,1.17,1,5),1280,(640,333))
        return cv.convertScaleAbs(pic,alpha=.16+.84*ease(u*4))
    if t==6:
        return sun(im)
    if t==10:
        return crop(color(im,.76,1.19,.89,12,(1,.99,1.09)),1280,(640,294))
    if t==12:
        return crop(color(im,.61,1.1,.91,5,(1.09,1,.965)),1280,(640,313))
    if t in (14,25.5):
        return crop(color(im,.70,1.28,.91,38,(.99,1,1.07)),1280,(640,320 if t==14 else 400))
    if t in (16,26):
        return crop(color(im,.68,1.09,1,4),1920,(960,438 if t==16 else 410))
    if t==20:
        # The camera finishes its move in the shell on the next downbeat.
        return crop(color(im,.72,1.21,1,6,(1,.99,.97)),1910-153*u,(1096,1063),(.452,.478),180)
    if t==22:
        return crop(color(im,.64,1.36,.84,22,(1,.99,.965)),1096-42*(1-(1-u)**2),(500,245),(.452,.478))
    if t==23.5:
        return crop(color(im,.56,1.3,.9,9,(1,.99,.94)),1440,(720,768))
    if t==24.5:
        return crop(color(im,.49,1.04,.96,2,(1,.98,.90)),2670,(1350,1114))
    if t==26.5:
        return crop(color(im,.80,1.23,.96,6),1184,(637,623),(.47,.48))
    if t==27.5:
        return crop(color(im,.68,1.05,.94,2),1320,(627,428),(.47,.48))
    if t==29.5:
        # Keep the planet on the point at (.568,.290) as the Moon enters from below.
        return crop(color(im,.83,1.07,.96),1800+100*ease(u),(1088,427),(.568,.29))
    return np.zeros((H,W,3),np.uint8)

def frames(index,review=False):
    start,name,offset=CUT[index]
    n=int((CUT[index+1][0]-start)*24)
    moving=name and name.endswith('.mp4')
    if moving:
        source=cv.VideoCapture(str(ROOT/name))
        source.set(cv.CAP_PROP_POS_FRAMES,offset)
    else:
        still=cv.imread(str(ROOT/name)) if name else None
    for f in range(n):
        if moving:
            ok,image=source.read()
            if not ok: raise ValueError((name,offset+f))
        if review and f!=n//2: continue
        yield frame(start,image if moving else still,f/(n-1))
    if moving: source.release()

if __name__=='__main__':
    review='--review' in sys.argv
    for i in range(len(CUT)-1):
        for img in frames(i,review):
            if review:
                cv.imwrite(f'work/check{i:02}.jpg',cv.resize(img,(620,260),interpolation=cv.INTER_AREA))
            else:
                sys.stdout.buffer.write(img.tobytes())
