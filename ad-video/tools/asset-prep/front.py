import re
s=open('/tmp/claude-0/dl/IPhone_16_Pro_Vector.svg').read()
warm=['#7c6655','#f8eadd','#aa998b','#817469','#bcad9a','#6a5f56','#73675d','#e3cebc','#3d332c']
def grey(h):
    r,g,b=[int(h[i:i+2],16) for i in (1,3,5)]
    L=0.299*r+0.587*g+0.114*b
    R,G,B=L*0.985,L*0.995,min(255,L*1.03)
    return '#%02x%02x%02x'%(int(R),int(G),int(B))
for w in warm: s=re.sub(w,grey(w),s,flags=re.I)
# remove metadata, keep rest
s=re.sub(r'<metadata.*?</metadata>','',s,flags=re.S)
under=s.replace('fill:#333333','fill:#000000')
open('front-under.svg','w').write(under)
# over: drop everything between <g id="g16" ...> opener end and the <g id="g2"
i=s.find('id="g16"'); gs=s.rfind('<g',0,i); ge=s.find('>',i)+1
j=s.find('id="g2"'); g2=s.rfind('<g',0,j)
over=s[:gs]+s[g2:]
open('front-over.svg','w').write(over)
print(len(under),len(over))
