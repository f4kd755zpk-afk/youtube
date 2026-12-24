"""Draws the invented '100 BAOBAB' play note used as the prop texture."""
import sys, math
from PIL import Image, ImageDraw, ImageFont
W,H=1000,460
def font(s):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try: return ImageFont.truetype(p,s)
        except OSError: pass
    return ImageFont.load_default(s)
im=Image.new("RGB",(W,H),(236,226,190)); d=ImageDraw.Draw(im)
teal=(16,98,92); mid=(86,150,132); gold=(206,138,44)
d.rectangle((22,22,W-23,H-23),fill=(176,208,178),outline=teal,width=9)
for k in range(46):                       # wavy guilloche
    d.line([(x,H/2+math.sin(x/70+k*.27)*(20+k*3.6)) for x in range(34,W-34,6)],fill=(150,190,164),width=2)
d.rectangle((40,40,W-41,H-41),outline=mid,width=3)
d.ellipse((335,55,665,405),fill=(244,214,150),outline=teal,width=8)
d.ellipse((440,110,560,230),fill=(238,150,70))
d.polygon([(462,380),(474,220),(468,180),(532,180),(526,220),(538,380)],fill=teal)
for a in range(-80,81,20):
    x=500+math.sin(math.radians(a))*105; y=190-math.cos(math.radians(a))*72
    d.line((500,195,x,y),fill=teal,width=9); d.ellipse((x-24,y-13,x+24,y+13),fill=teal)
for x,y in ((62,52),(W-212,52),(62,H-132),(W-212,H-132)): d.text((x,y),"100",font=font(72),fill=teal)
d.text((190,H/2),"BAOBAB",font=font(50),fill=gold,anchor="mm",stroke_width=2,stroke_fill=teal)
d.text((W-190,H/2),"LALAO",font=font(50),fill=gold,anchor="mm",stroke_width=2,stroke_fill=teal)
im.save(sys.argv[1])
