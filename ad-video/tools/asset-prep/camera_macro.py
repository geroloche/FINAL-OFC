import cv2, numpy as np
from grade import silver
c=cv2.imread('/tmp/claude-0/dl/cam.jpg')[150:2300,300:1920]
f=c.astype(np.float32); B,G,R=f[...,0],f[...,1],f[...,2]
phone=(np.abs(R-B)<18)&(f.mean(2)>150)
H,W=phone.shape
xs=[];ys=[]
for x in range(0,W,8):
    col=phone[:,x]
    # first y with 12 consecutive phone pixels
    run=np.convolve(col.astype(int),np.ones(12,int),'valid')
    idx=np.nonzero(run>=12)[0]
    if len(idx): xs.append(x); ys.append(idx[0])
xs=np.array(xs);ys=np.array(ys)
print(list(zip(xs[::10],ys[::10])))
np.save('edge.npy',np.stack([xs,ys]))
import cv2, numpy as np
from grade import silver
c=cv2.imread('/tmp/claude-0/dl/cam.jpg')[150:2300,300:1920]
H,W=c.shape[:2]
xs,ys=np.load('edge.npy'); sel=xs>=450
k,b=np.polyfit(xs[sel],ys[sel],1)
R=300; xc=R+8
X=np.arange(W)
top=k*X+b+4
cor=(k*xc+b+4)+R-np.sqrt(np.clip(R**2-(xc-X)**2,0,None))
top=np.where(X<xc,cor,top)
yy=np.arange(H)[:,None]
m=(yy>=top[None,:]).astype(np.float32)*255
m=cv2.GaussianBlur(m,(0,0),2.2).astype(np.uint8)
cv2.imwrite('camera.png',np.dstack([silver(c,sat=0.08,gamma=1.08),m]))
d=c.copy().astype(float); d[m<128]=d[m<128]*0.2+np.array([0,0,200])*0.8
cv2.imwrite('dbg4.jpg',cv2.resize(d.astype(np.uint8)[:700,:900],(900,700)))
print(k,b)
