# Builds a labelled contact sheet from out/qa/<tag>/*.png
import sys, glob, os
from PIL import Image, ImageDraw
tag=sys.argv[1]; per=int(sys.argv[2]) if len(sys.argv)>2 else 5
fs=sorted(glob.glob(f'out/qa/{tag}/f*.png'))
w=360; h=640
rows=(len(fs)+per-1)//per
sheet=Image.new('RGB',(per*w,rows*(h+28)),(40,40,40)); d=ImageDraw.Draw(sheet)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB').resize((w,h)); x=(i%per)*w; y=(i//per)*(h+28)
    sheet.paste(im,(x,y+28)); d.text((x+6,y+6),os.path.basename(f),fill=(255,255,0))
sheet.save(f'out/qa/{tag}/contact.jpg',quality=88)
