import cv2, numpy as np
from grade import silver
a=cv2.imread('rear_rect.png'); m=(cv2.imread('rear_mask.png',0)>128).astype(np.uint8)
H,W=m.shape
# fill holes (lenses) for comparison
cnts,_=cv2.findContours(m*255,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
f=np.zeros_like(m); cv2.drawContours(f,[max(cnts,key=cv2.contourArea)],-1,1,-1)
def rr(r,ins,ss=4):
    big=np.zeros((H*ss,W*ss),np.uint8); R=int(r*ss); i=int(ins*ss)
    x0,y0,x1,y1=i,i,W*ss-1-i,H*ss-1-i
    cv2.rectangle(big,(x0+R,y0),(x1-R,y1),255,-1); cv2.rectangle(big,(x0,y0+R),(x1,y1-R),255,-1)
    for cx,cy in [(x0+R,y0+R),(x1-R,y0+R),(x0+R,y1-R),(x1-R,y1-R)]: cv2.circle(big,(cx,cy),R,255,-1,lineType=cv2.LINE_AA)
    return cv2.resize(big,(W,H),interpolation=cv2.INTER_AREA)
best=None
for r in range(60,200,6):
  for ins in (0,2,4,6,8):
    mm=rr(r,ins,1)>127; iou=(mm&(f>0)).sum()/(mm|(f>0)).sum()
    if best is None or iou>best[0]: best=(iou,r,ins)
print('best',best)
mask=rr(best[1],best[2]+2)
cv2.imwrite('rear.png',np.dstack([silver(a,sat=0.10,gamma=1.05),mask]))
d=a.copy(); d[mask<128]=(0,0,255); cv2.imwrite('dbg5.jpg',cv2.resize(d[:400,:],(857,400)))
