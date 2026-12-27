# Music and effects for VOLT season 2, episode 4.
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
def dread(t0,t1,q=.3,g=1): # slow crawling pulse
    n=0;t=t0
    while t<t1-.02:
        bass([29,29,30,29,28,29,32,30][n%8],t,q*.8,.26*g); put(mus,kick(),t,.3*g)
        if n%2: put(mus,hat(),t+q/2,.08*g,.3)
        if n%4==0: pad([41,44,48,50],t,q*4,.035*g)
        if n%4==2: put(mus,pluck([77,76,80,73][(n//4)%4],.5,6),t,.08*g,.3*(-1)**n)
        n+=1;t+=q
pad([29,35,41,42],0,1.5,.11); drive(1.55,2.6,.16,.85,0,-3); dread(2.65,7.4,.29)
for n,t in enumerate(np.arange(7.5,8.85,.17)): put(mus,chip([77,81,84,81,89,84,81,77][n%8],.13,9),t,.09); bass([41,48][n%2],t,.15,.18); put(mus,hat(),t+.085,.09)
pad([35,41,47,50],8.95,1.5,.09)
# the memory: an old chip tune
for i,m in enumerate([72,76,79,84,79,76,81,84,88]): put(mus,chip(m,.24,6),10.6+i*.23,.1)
pad([48,55,60,64],10.5,2.2,.04); pad([41,44,48,53],12.75,1.6,.07)
put(mus,sweep(120,900,1.1),13.2,.12); put(mus,boom(1.6),14.3,.7)
drive(14.35,19.45,.15,1.2,0,0); 
for i in range(15): put(mus,kick(),19.5+i*.1,.2+.02*i)
pad([35,41,47,50,53],19.5,1.5,.09); put(mus,sweep(150,1700,1.4),19.6,.12)
put(mus,boom(2.2),21.0,.8); pad([41,53,60,65,69],21.9,2.1,.07); tune(22.3,[77,81,84,89,93],.14,.13)
pad([35,41,42,47],24.1,3.6,.11); dread(25.1,27.6,.24,.9)
pad([49,53,56,60],27.85,2.2,.055); tune(28.3,[84,80,77,80,84,87],.36,.12); pad([53,57,60,65,69],30.0,2.4,.06); tune(30.3,[89,93,96,101],.12,.12)
drive(31.4,34.9,.19,.75,2); pad([36,42,47,51],35.0,2.2,.1)
for i in range(8): put(mus,kick(),35.4+i*.2,.35)
drive(37.35,39.55,.15,1.05,3); put(mus,sweep(200,1200,1.3),38.2,.08)
drive(39.95,42.5,.145,1.25,0,2); 
for n,t in enumerate(np.arange(42.6,44.5,.2)): put(mus,pluck([72,75,79,77][n%4],.16,18),t,.12); bass([41,41,44,39][(n//4)%4],t,.16,.16)
tune(45.5,[77,81,84,89],.09,.15); drive(45.9,49.6,.19,.95,0,0); pad([53,57,60,65],49.6,1.0,.05)
pad([36,42,48,51],50.55,1.1,.08); pad([53,57,60,65],51.6,1.1,.05); tune(51.7,[84,89,93],.12,.1)
pad([29,35,41,42],52.9,2.1,.12); put(mus,sweep(70,260,2.)*np.linspace(0,1,int(2.*SR))**2,52.95,.16)
put(mus,boom(2.5),55.75,.55); pad([41,53,60,65],55.75,3.6,.09); tune(55.75,[65,72,77,84],.125,.13); tip(57.6,[84,83,84,83],.05,.3)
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
put(fx,growl(1.3,42),.05,1.)
for t in(.48,.93): put(fx,hp(noise(.08),1200)*dec(.08,45),t,1.); put(fx,punch(),t,.5)
put(fx,whoosh(.3),.95,.6); hit(1.2,1.3); put(fx,growl(.5,70),1.25,.7); skitter(1.3,1.6); put(fx,whoosh(.35),1.35,.8)
for i in range(4): twang(1.9+i*.15,170+i*20,.1)
put(fx,sweep(1600,500,.27),2.35,.12); hit(2.62,.6)
for i in range(9): put(fx,whoosh(.14),2.66+i*.115,.3)
put(fx,sweep(200,500,.6),3.2,.09); twang(3.9,110,.18)
def drain(a,b,g=.06):
    d=b-a; tt=T(d); put(fx,np.sin(2*np.pi*(620*tt+90*np.sin(2*np.pi*3*tt)/(2*np.pi*3)-60*tt*tt/d))*env(int(d*SR),.1,.1),a,g)
ping([60],4.7,.2); drain(4.8,5.65); put(fx,whoosh(.45),5.45,.9); hit(5.88,1.); put(fx,whoosh(.25),6.12,.6); hit(6.3,1.); put(fx,growl(.4,75),6.3,.5)
put(fx,sweep(1600,500,.2),6.55,.12); hit(6.75,.6)
for i in range(4): put(fx,whoosh(.12),6.78+i*.09,.35)
jump(7.02); put(fx,sweep(300,1200,.18),7.5,.18); ping([84,88,91,96],7.6,.13)
b=lp(noise(1.3),900)*(.5+.5*np.sin(2*np.pi*165*T(1.3))); put(fx,b*env(int(1.3*SR),.1,.1),7.6,.35)
for i in range(4): put(fx,sweep(700,1300,.12),7.8+i*.13,.08)
skitter(7.8,8.6,.3); put(fx,hp(noise(.1),900)*dec(.1,40),8.92,1.1); hit(8.93,1.3); put(fx,sweep(900,200,.35),8.97,.14); skitter(9.05,9.8,.3); land(9.4)
drain(9.8,10.5,.045); ping([72,79],10.5,.1); put(fx,beep(523,.1),11.25,.12); put(fx,beep(784,.12),11.35,.12); ping([84,88],11.95,.13)
drain(12.8,14.2,.05)
for t in(13.0,13.35,13.7,13.95,14.1): glitch(t,.12,.25)
hit(14.3,1.4); put(fx,boom(1.4),14.3,1.); glitch(14.32,.4,.45); put(fx,growl(.7,52),14.45,1.)
put(fx,whoosh(.4),15.0,1.)
for t in(15.38,16.8,17.38,18.08): hit(t,1.4); put(fx,boom(.6),t,.5); glitch(t,.2,.3)
for t in(16.55,17.1,17.8): glitch(t,.16,.35); put(fx,sweep(300,1800,.12),t,.12)
put(fx,growl(.5,72),15.5,.6); put(fx,growl(.5,66),18.2,.8)
for t in(18.75,19.05): put(fx,sweep(1500,500,.22),t,.12); glitch(t+.23,.15,.25)
for i in range(4): put(fx,whoosh(.15),19.5+i*.1,.4)
twang(20.0,90,.3); d=1.2; put(fx,sweep(90,60,d,'sq')*np.linspace(.2,1,int(d*SR)),19.8,.1); drain(19.5,20.95,.05)
hit(21.0,1.7); put(fx,boom(1.6),21.0,1.1); glitch(21.02,.5,.4); put(fx,sweep(1500,120,1.0),21.1,.16); ping([72,76,79,84,88,91],21.15,.13,.06)
for i in range(5): twang(21.15+i*.1,240-i*30,.12)
for t in(21.85,21.92,22.02): land(t)
jump(22.6); land(22.95); glitch(24.2,.2,.3); put(fx,growl(.9,48),24.4,1.)
put(fx,whoosh(.5),25.0,1.); jump(25.4,1.5); land(25.97)
for i in range(7): put(fx,punch(),25.05+i*.14,.45)
for i in range(6): put(fx,punch(),26.95+i*.14,.5)
put(fx,whoosh(.6),26.95,.8); land(27.75); put(fx,sweep(500,300,.3),27.9,.1); ping([60],28.0,.1)
for t in(28.4,28.8,29.3,30.0,30.4): put(fx,punch(),t,.22); put(fx,punch(),t+.16,.14)
put(fx,sweep(400,1500,.5),30.35,.12); put(fx,boom(.6),30.75,.4); ping([84,88,91,96,100],30.76,.17,.07)
jump(32.9); land(33.4); jump(33.1); land(33.6); jump(33.0,1.6)
put(fx,boom(.9),35.15,.6); skitter(35.3,36.5,.45); put(fx,growl(.9,44),36.45,1.); put(fx,boom(.7),36.5,.5)
put(fx,sweep(1600,500,.22),37.1,.13); twang(37.32,200,.25); ping([93],37.25,.13); run(37.5,38.05,.3)
d=1.4; put(fx,(np.sin(2*np.pi*np.cumsum(70+90*T(d))/SR)*(.5+.5*np.sign(np.sin(2*np.pi*(9*T(d)+4*T(d)**2)))))*env(int(d*SR),.05,.02),38.15,.16)
twang(39.61,160,.45); put(fx,whoosh(.35),39.6,1.2); hit(39.95,1.6); put(fx,boom(1.1),39.95,.8); put(fx,growl(.5,80),40.0,.7)
for i in range(7): put(fx,whoosh(.2),40.05+i*.2,.6,(-1)**i*.5); put(fx,sweep(500+i*90,800+i*90,.12),40.1+i*.2,.06)
twang(41.45,260,.25); jump(41.65); hit(41.75,1.2); put(fx,boom(.9),41.75,.8); land(42.1)
siren(42.5,43.5,.06); put(fx,whoosh(.6),42.7,.6); ping([76],43.45,.12); skitter(43.8,44.1,.25); click(44.15,.8); ping([84],44.17,.12)
for t in(44.4,44.5): put(fx,beep(300,.07),t,.08)
put(fx,sweep(180,150,.6,'sq')*env(int(.6*SR),.01,.1),44.56,.16); hit(44.57,.8)
hit(45.45,1.2); 
for m in(74,81,86,93): put(fx,beep(hz(m)*1.01,1.)*dec(1.,5),45.45,.08)
ping([84,88,91],45.55,.14); d=1.6; put(fx,sweep(200,900,d)*env(int(d*SR),.2,.3),45.8,.07); siren(45.8,46.8,.03); run(45.7,46.55,.22)
hit(47.12,.7); ping([88,93],47.13,.15); put(fx,sweep(300,1200,.4),47.7,.13); ping([84,88,91],47.8,.12); run(48.5,48.9,.28); jump(48.9); jump(49.15)
for i,t in enumerate((49.1,49.45,49.6,49.75)): put(fx,sweep(500,1700+i*150,.25),t,.12)
ping([72],50.15,.12)
for t in(50.6,50.75,50.95,51.1,51.3): glitch(t,.13,.35)
ping([84,88],51.55,.13); jump(52.05,1.3); put(fx,sweep(500,1900,.25),52.35,.12); put(fx,sweep(1200,200,.35),52.6,.12)
for i,t in enumerate((52.9,53.35,53.7,54.0,54.25)): put(fx,beep(330*1.19**i,.07),t,.2); glitch(t,.07,.18)
put(fx,beep(1300,.06),54.46,.16); put(fx,growl(.5,95),54.5,.6); hit(54.97,1.3)
for i in range(6): put(fx,zap(.06),55.75+i*.05,.16)
finish(sys.argv[1],(1.2,8.92,14.3,21.0,36.5,39.95,45.45))
