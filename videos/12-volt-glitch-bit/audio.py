# Music and effects for VOLT season 2, episode 5 (season finale).
import os,sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../volt'))
from synth import *
CH=[(41,[72,77,80,84,80,77,87,84]),(49,[72,77,80,85,80,77,84,80]),(44,[75,80,84,87,84,80,92,87]),(39,[70,75,79,82,79,75,87,82])]
def drive(t0,t1,q=.18,g=1,shift=0,up=0,lead=True):
    n=0;t=t0
    while t<t1-.02:
        r,mel=CH[(n//8+shift)%4]; r+=up
        bass(r,t,q*.9,.25*g); bass(r+12,t+q/2,q*.45,.15*g)
        if n%2==0: put(mus,kick(),t,.5*g)
        if n%4==2: put(mus,snare(),t,.3*g)
        put(mus,hat(),t+q/2,.12*g,.3)
        if lead:
            put(mus,pluck(mel[n%8]+up,.28,8),t,.13*g,.25*(-1)**n)
            if n%4==3: put(mus,chip(mel[(n+2)%8]+12+up,.08,14),t+q/2,.045*g,-.4)
        if n%8==0: pad([r+12,r+19,r+24],t,q*8,.03*g)
        n+=1;t+=q
def tip(t0,ns,g=.15,st=.28):
    for i,m in enumerate(ns): put(mus,pluck(m,.22,15),t0+i*st,g)
def tune(t0,ns,st=.3,g=.13):
    for i,m in enumerate(ns): put(mus,pluck(m,.9,4),t0+i*st,g,.25*(-1)**i)
def party(t0,t1,q=.19,g=1): # bright home theme
    n=0;t=t0
    while t<t1-.02:
        r,mel=[(41,[77,81,84,89,84,81,84,86]),(48,[79,84,88,84,79,84,86,88]),(50,[81,86,89,93,89,86,84,81]),(46,[82,86,89,94,89,86,82,84])][(n//8)%4]
        bass(r,t,q*.9,.2*g); put(mus,pluck(mel[n%8],.35,7),t,.12*g,.25*(-1)**n)
        if n%2==0: put(mus,kick(),t,.36*g)
        if n%4==2: put(mus,snare(),t,.2*g)
        put(mus,hat(),t+q/2,.09*g,.3)
        if n%8==0: pad([r+12,r+19,r+24],t,q*8,.035*g)
        n+=1;t+=q
def copy2(t0,t1,q=.2,g=1): # the same phrase answered by its darker copy
    ph=[72,75,79,77,75,72,70,72]
    for n,t in enumerate(np.arange(t0,t1-.02,q)):
        dark=(n//4)%2; put(mus,chip(ph[n%4]-(12 if dark else 0),.16,8),t,.1*g,.45 if dark else -.45)
        if n%4==0: bass(36 if dark else 41,t,.35,.2*g)
        put(mus,hat(),t+q/2,.06*g)
put(mus,sweep(200,1500,.5),0,.08); party(.35,3.75)
pad([41,48,53,56],3.7,1.7,.05); tip(4.5,[84,91],.08,.25); tune(5.9,[77,81,84,88],.2,.11); pad([35,41,47,50],6.85,1.4,.1)
copy2(8.0,8.9,.15); copy2(9.05,13.2,.2)
for i in range(6): put(mus,kick(),13.25+i*.13,.25+.03*i)
drive(14.0,16.35,.15,1.2)
for n,t in enumerate(np.arange(16.6,18.6,.2)): put(mus,pluck([72,71][n//2%2]-(12 if n//2%2 else 0),.16,18),t,.13); put(mus,hat(),t+.1,.07)
tune(18.85,[77,84,89],.1,.15); drive(19.2,22.4,.145,1.2,1,2); tune(22.45,[77,81,84,89,93],.1,.15); party(23.0,24.0,.17,.8)
pad([35,41,47,50],24.05,1.0,.1); drive(24.6,26.4,.12,1.1,2,-3)
put(mus,boom(2.),26.5,.8); pad([29,35,41,42],26.5,2.0,.12)
for i in range(7): put(mus,kick(),26.7+i*.2,.35)
pad([41,48,53,56],28.0,2.2,.06)
for i,m in enumerate([72,75,77,80,79,77]): put(mus,pluck(m,.6,5),28.15+i*.27,.1)
# left behind
tune(30.2,[89,84,81,77],.24,.1); pad([49,53,56,60],31.2,2.3,.06); tune(31.7,[80,79,75,72],.42,.13)
pad([53,56,60,63],33.3,1.6,.055); tune(33.7,[72,75,79,80],.3,.11); pad([53,57,60,65,69],34.9,2.0,.065); tune(35.0,[77,81,84,88,89],.24,.13)
tune(36.3,[89,93,96,101],.09,.15); party(36.6,37.65)
pad([36,42,48,51],37.7,2.4,.08)
for i in range(9): put(mus,hat(),38.0+i*.22,.12); put(mus,kick(),38.0+i*.22,.16)
tune(40.2,[77,81,84,89,93,96],.07,.17); party(40.55,44.55,.17,1.05)
pad([53,57,60,65,69],44.7,3.5,.075); tune(44.9,[77,81,84,89,88,84,81,84,89,93],.32,.14); pad([41,48,57,60],48.1,1.4,.05)
tip(49.8,[72,77,72,79],.09,.3)
for i in range(13): put(mus,chip(60+i,.1,10),51.6+i*.2,.09); bass(29,51.6+i*.2,.15,.2)
put(mus,sweep(90,900,2.7)*np.linspace(0,1,int(2.7*SR))**2,51.7,.12)
put(mus,boom(2.2),54.45,.8); pad([36,43,48,55,60],54.5,2.6,.09)
for i in range(4): put(mus,kick(),55.45+i*.26,.4)
pad([29,35,41,42],56.7,2.4,.12)
for i in range(8): put(mus,kick(),57.5+i*.2,.25+.03*i)
put(mus,boom(2.5),59.7,.55); pad([41,53,60,65],59.7,3.8,.09); tune(59.7,[65,72,77,84],.125,.13); tip(61.6,[84,83,84,83],.05,.3)
# ---- effects ----
def jump(t,p=1): put(fx,sweep(320*p,900*p,.16),t,.12)
def land(t): put(fx,step(),t,.8)
def hit(t,g=1.): put(fx,punch(),t,g); put(fx,hp(noise(.12),2000)*dec(.12,30),t,.2*g)
def click(t,g=.6): put(fx,hp(noise(.02),2500)*dec(.02,160),t,g); put(fx,beep(1700,.02),t,.15); put(fx,hp(noise(.02),1800)*dec(.02,160),t+.06,g*.6)
def ping(ms,t,g=.15,st=.09):
    for i,m in enumerate(ms): put(fx,beep(hz(m),.22)*dec(.22,8),t+i*st,g)
def siren(t0,t1,g=.05):
    d=t1-t0; tt=T(d); f=700+260*np.sign(np.sin(2*np.pi*1.7*tt)); put(fx,np.sin(2*np.pi*np.cumsum(f)/SR)*env(int(d*SR),.1,.2),t0,g)
def twang(t,f=130,g=.25): put(fx,np.sin(2*np.pi*f*T(1.4)+3*np.sin(2*np.pi*7*T(1.4))*dec(1.4,3))*dec(1.4,3),t,g)
def glitch(t,d=.18,g=.3): put(fx,crush(noise(d),14)*dec(d,10),t,g); put(fx,crush(sweep(1800,200,d,'sq'),8),t,.1)
def skitter(t0,t1,g=.35):
    for i,t in enumerate(np.arange(t0,t1,.055)): put(fx,hp(noise(.03),900)*dec(.03,90),t,g,(-1)**i*.5)
def type2(t):
    for k in range(3): put(fx,hp(noise(.02),1800)*dec(.02,150),t+k*.06,.6)
def poof(t): hit(t,1.4); put(fx,boom(.8),t,.6); glitch(t,.3,.35); put(fx,sweep(1200,150,.35),t,.13)
put(fx,boom(1.),.05,.6)
for t in(.3,.78,1.2,1.12,1.6): put(fx,sweep(500,1500,.2),t,.09)
for t in(1.0,1.4,1.8,2.1): land(t)
put(fx,sweep(300,1200,.18),1.95,.14); ping([84,88,91,96],2.05,.13)
for t in(2.0,2.5): put(fx,hp(noise(.25),2500)*dec(.25,14),t,.5)
jump(2.45); land(3.0); jump(2.6); land(3.1)
put(fx,sweep(1100,300,.35),3.55,.12); put(fx,beep(660,.06),3.55,.16); put(fx,beep(440,.06),3.9,.18); glitch(4.55,.12,.18); ping([72],4.8,.1); put(fx,sweep(300,900,.35),4.6,.08)
for i in range(3): jump(6.0+i*.18,1.3)
put(fx,sweep(600,900,.15),6.55,.1); glitch(6.85,.15,.3); put(fx,growl(.4,85),6.9,.5); glitch(7.38,.22,.4); hit(7.4,.6); run(7.6,8.0,.2)
type2(8.0); put(fx,sweep(600,1200,.4),8.08,.08); click(8.6,.8); type2(9.0); put(fx,whoosh(.3),8.9,.4)
for i,t in enumerate((9.3,9.65,10.0,10.35)): hit(t,.8); glitch(t,.16,.3); ping([72+i*3],t+.02,.14)
for t in(11.2,12.2): put(fx,sweep(500,800,.12),t,.09,-.4); put(fx,sweep(250,400,.12),t+.02,.09,.4)
put(fx,whoosh(.25),11.95,.4); land(12.62); put(fx,growl(.5,70),13.25,.6); run(14.0,14.4,.4,.1)
for t in(14.5,15.0,15.5,16.0): put(fx,whoosh(.22),t-.17,.6); hit(t,1.4)
for t in(14.7,15.3,15.9):
    for m in(81,88): put(fx,beep(hz(m)*1.01,.5)*dec(.5,9),t,.1)
    hit(t,.6)
put(fx,boom(.8),16.0,.6); put(fx,whoosh(.4),16.05,.8); run(16.25,16.8,.2)
for i in range(4): put(fx,sweep(520 if i%2==0 else 260,340 if i%2==0 else 170,.2,'sq'),16.92+i*.4,.12,-.4 if i%2==0 else .4)
ping([93],18.9,.14); run(19.7,19.9,.4,.1); jump(19.86,1.4); click(20.18,1.); poof(20.2); land(20.45)
click(20.45,.8); put(fx,sweep(500,1000,.17),20.45,.08); put(fx,sweep(300,1100,.42),20.62,.12); put(fx,whoosh(.25),21.15,.9); poof(21.42); put(fx,boom(1.),21.4,.8)
put(fx,sweep(300,1200,.18),21.65,.16); put(fx,whoosh(.3),21.75,1.); put(fx,sweep(180,520,.35)*(1+.4*np.sin(2*np.pi*22*T(.35))),22.0,.22); hit(22.0,1.); poof(22.34)
ping([84,88,91,96],22.5,.14); jump(22.4); land(22.9); jump(22.6); land(23.05); put(fx,growl(.6,65),24.05,.8)
for i,t in enumerate(np.arange(24.6,26.2,.085)): put(fx,hp(noise(.02),1800)*dec(.02,150),t,.7); put(fx,beep(500+i*45,.05),t,.09,(-1)**i*.5)
glitch(24.9,.3,.35); put(fx,sweep(70,260,.7,'sq'),25.95,.12); hit(26.5,1.7); put(fx,boom(1.6),26.5,1.1); put(fx,growl(1.1,44),26.5,1.)
run(26.9,28.0,.4,.2)
for i in range(6): put(fx,sweep(600,1000,.1),28.0+i*.215,.09)
run(28.0,28.8,.25,.09); put(fx,growl(.7,58),28.9,.5); ping([84,91],29.75,.14)
for i in range(4): put(fx,sweep(500,900,.08),30.45+i*.17,.05)
put(fx,sweep(1000,250,.45),31.4,.1); put(fx,sweep(500,330,.35),32.0,.09); put(fx,sweep(430,280,.4),32.55,.08)
put(fx,sweep(260,170,.6),33.4,.14); put(fx,sweep(230,150,.6),34.3,.1)
for t in(34.1,34.7,35.3,35.8): put(fx,punch(),t,.24); put(fx,punch(),t+.16,.15)
run(34.4,35.5,.22); put(fx,sweep(300,1500,.6),35.75,.12); put(fx,boom(.7),36.3,.45)
for i in range(16): ping([84+(i*5)%17],36.2+i*.06,.06)
jump(36.8); jump(37.2); put(fx,beep(330,.12),37.7,.18); put(fx,beep(247,.2),37.85,.18)
for i in range(4): put(fx,punch(),38.75+i*.25,.35)
put(fx,whoosh(.35),39.6,.6); click(40.2,1.); ping([84,88,91,96],40.22,.17); jump(40.3); land(40.8); jump(40.45); land(40.95)
for t in(40.3,40.8): put(fx,hp(noise(.25),2500)*dec(.25,14),t,.5)
run(42.0,42.9,.22)
for t in(43.15,43.63,44.11): put(fx,beep(880,.09),t,.2)
put(fx,beep(1320,.12),44.58,.16); click(44.6,1.3); put(fx,hp(noise(.35),3000)*dec(.35,9),44.6,.6); put(fx,whoosh(.4),44.7,.6); put(fx,whoosh(.4),47.8,.6)
ping([88,93],49.25,.17); click(51.2,.9); put(fx,beep(300,.09),51.36,.16); put(fx,beep(300,.09),51.5,.16)
for i in range(12): put(fx,beep(700+i*55,.04),51.7+i*.2,.07)
ping([96],54.15,.16); glitch(54.4,.25,.35); put(fx,whoosh(.6),54.4,1.)
d=4.4; put(fx,(np.sin(2*np.pi*110*T(d))+.6*np.sin(2*np.pi*165.5*T(d)))*env(int(d*SR),.2,.2),54.6,.06)
put(fx,sweep(300,1400,.2),55.0,.12)
for t in(55.5,55.78,56.06,56.34): hit(t,.45); put(fx,beep(180,.05),t,.12)
for t in(56.75,57.05): put(fx,sweep(900,1700,.18),t,.1); ping([91],t+.15,.1)
put(fx,beep(250,.12),57.45,.2); put(fx,beep(250,.12),57.62,.2); put(fx,growl(.8,50),58.2,.7); hit(58.36,1.3); hit(59.1,1.2)
for i in range(6): put(fx,zap(.06),59.7+i*.05,.16)
finish(sys.argv[1],(9.3,14.5,20.2,21.42,22.34,26.5,44.6,58.36))
