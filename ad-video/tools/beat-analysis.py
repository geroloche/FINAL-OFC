import numpy as np, librosa, sys
for f in sys.argv[1:]:
    y,sr=librosa.load(f,sr=22050,mono=True)
    tempo,beats=librosa.beat.beat_track(y=y,sr=sr,tightness=400,units='time')
    i=np.arange(len(beats));A=np.vstack([i,np.ones_like(i)]).T
    (T,t0),*_=np.linalg.lstsq(A,beats,rcond=None)
    res=beats-(t0+i*T)
    rms=librosa.feature.rms(y=y,hop_length=11025)[0]  # 0.5s
    print(f"{f}: dur={len(y)/sr:.1f}s BPM={60/T:.2f} t0={t0:.3f} res={np.abs(res).max()*1000:.0f}ms(p90 {np.percentile(np.abs(res),90)*1000:.0f})")
    print('  rms/2s:',' '.join(f"{v:.2f}" for v in rms[::4][:60]))
