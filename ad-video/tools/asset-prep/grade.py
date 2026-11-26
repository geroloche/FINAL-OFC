import cv2, numpy as np
def silver(bgr, sat=0.10, tint=(1.0,1.0,1.03), gamma=1.0, gain=1.0):
    f=bgr.astype(np.float32)/255
    L=(0.114*f[...,0]+0.587*f[...,1]+0.299*f[...,2])[...,None]
    g=L+(f-L)*sat
    g=g*np.array(tint[::-1] if False else [tint[2],tint[1],tint[0]],np.float32)
    g=np.clip(g*gain,0,1)**gamma
    return (np.clip(g,0,1)*255).astype(np.uint8)
def solid(mask):
    cnts,_=cv2.findContours(mask,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    c=max(cnts,key=cv2.contourArea); out=np.zeros_like(mask); cv2.drawContours(out,[c],-1,255,-1); return out
def soft(mask,r=2.0):
    m=cv2.GaussianBlur(mask.astype(np.float32),(0,0),r); return np.clip(m,0,255).astype(np.uint8)

if __name__=="__main__":
    # ---------- rear ----------
    a=cv2.imread('rear_rect.png'); m=cv2.imread('rear_mask.png',0)
    m=(m>128).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    m=solid(m); m=cv2.erode(m,np.ones((3,3),np.uint8)); m=soft(m,1.6)
    g=silver(a,sat=0.10,gamma=1.05)
    rgba=np.dstack([g,m]); cv2.imwrite('rear.png',rgba)
    
    # ---------- camera macro ----------
    c=cv2.imread('/tmp/claude-0/dl/cam.jpg')  # 1920x2560
    x0,y0,x1,y1=300,150,1920,2300
    c=c[y0:y1,x0:x1]
    f=c.astype(np.float32); B,G,R=f[...,0],f[...,1],f[...,2]
    Lm=f.mean(2)
    neutral=(np.abs(R-B)<16)&(np.abs(G-(R+B)/2)<12)
    mk=((neutral&(Lm>70))|(Lm<70)).astype(np.uint8)*255
    mk=cv2.morphologyEx(mk,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(mk)
    k=1+np.argmax(st[1:,cv2.CC_STAT_AREA]); mk=(lab==k).astype(np.uint8)*255
    mk=cv2.morphologyEx(mk,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
    mk=solid(mk); mk=soft(mk,2.5)
    cg=silver(c,sat=0.08,gamma=1.08)
    cv2.imwrite('camera.png',np.dstack([cg,mk]))
    dbg=c.copy(); dbg[mk<128]=(0,0,255); cv2.imwrite('dbg3.jpg',cv2.resize(np.hstack([dbg,cg]),(1100,750)))
    print(c.shape)
