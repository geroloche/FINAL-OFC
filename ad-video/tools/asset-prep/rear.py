import cv2, numpy as np
im=cv2.imread('/tmp/claude-0/dl/desert.png')
b,g,r=[im[...,i].astype(float) for i in range(3)]
m=(((r-b)>14)&(im.mean(2)>80)).astype(np.uint8)*255
n,lab,st,_=cv2.connectedComponentsWithStats(m)
k=1+np.argmax(st[1:,cv2.CC_STAT_AREA]); m=(lab==k).astype(np.uint8)*255
cnts,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
c=max(cnts,key=cv2.contourArea)[:,0,:].astype(float)
hull=cv2.convexHull(c.astype(np.float32))[:,0,:]
# corner seeds via diagonals
s=c.sum(1); d=c[:,0]-c[:,1]
TL=c[s.argmin()];BR=c[s.argmax()];TR=c[d.argmax()];BL=c[d.argmin()]
print('seeds',TL,TR,BR,BL)
def side(p0,p1):
    # contour points near segment p0-p1, excluding 22% near each end (rounded corners)
    v=p1-p0; L=np.linalg.norm(v); u=v/L; nrm=np.array([-u[1],u[0]])
    t=(c-p0)@u; dist=np.abs((c-p0)@nrm)
    sel=(t>0.2*L)&(t<0.8*L)&(dist<25)
    P=c[sel]; vx,vy,x0,y0=cv2.fitLine(P.astype(np.float32),cv2.DIST_HUBER,0,0.01,0.01).ravel()
    return np.array([x0,y0]),np.array([vx,vy])
def inter(a,b):
    (p,u),(q,v)=a,b; A=np.array([u,-v]).T; t=np.linalg.solve(A,q-p); return p+t[0]*u
top=side(TL,TR); right=side(TR,BR); bot=side(BR,BL); left=side(BL,TL)
Q=np.array([inter(left,top),inter(top,right),inter(right,bot),inter(bot,left)],np.float32)
print('quad',Q)
H=1800; W=int(round(H*77.6/163.0))
dst=np.array([[0,0],[W,0],[W,H],[0,H]],np.float32)
M=cv2.getPerspectiveTransform(Q,dst)
out=cv2.warpPerspective(im,M,(W,H),flags=cv2.INTER_LANCZOS4)
mm=cv2.warpPerspective(m,M,(W,H),flags=cv2.INTER_LINEAR)
cv2.imwrite('rear_rect.png',out); cv2.imwrite('rear_mask.png',mm)
print(W,H)
