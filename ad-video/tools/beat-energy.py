import numpy as np, librosa, sys
from scipy.signal import butter, sosfilt
f,lo,hi,t0,T=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5])
y,sr=librosa.load(f,sr=22050,mono=True)
sos=butter(4,[40,160],btype='band',fs=sr,output='sos'); yk=sosfilt(sos,y)
hop=256
rms=librosa.feature.rms(y=y,hop_length=hop)[0]; rk=librosa.feature.rms(y=yk,hop_length=hop)[0]
tt=librosa.frames_to_time(np.arange(len(rms)),sr=sr,hop_length=hop)
# per beat stats
n0=int(np.ceil((lo-t0)/T)); n1=int((hi-t0)/T)
for n in range(n0,n1):
    a=t0+n*T; b=a+T; s=(tt>=a)&(tt<b)
    print(f"beat {n:3d} t={a:7.3f}s  rms={rms[s].mean():.3f} kick={rk[s].max():.3f}")
