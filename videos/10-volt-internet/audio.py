# Music and effects for VOLT season 2, episode 3. Between 23.6 and 25.4 s the picture buffers, so the music gets stuck too.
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
def city(t0,t1,q=.22,g=1): # a lazy neon groove
    n=0;t=t0
    while t<t1-.02:
        r,mel=CH[(n//8)%4]
        if n%4 in(0,3): bass(r,t,q*1.4,.24*g)
        if n%4==0: put(mus,kick(),t,.42*g)
        if n%4==2: put(mus,snare(),t,.2*g)
        put(mus,hat(),t,.07*g,.3); put(mus,hat(),t+q/2,.1*g,-.3)
        if n%8 in(0,2,3,5,6): put(mus,pluck(mel[n%8],.5,5),t,.12*g,.3*(-1)**n)
        if n%8==0: pad([r+12,r+19,r+24,r+28 if r!=41 else r+27],t,q*8,.035*g)
        n+=1;t+=q
def tip(t0,ns,g=.15,st=.28):
    for i,m in enumerate(ns): put(mus,pluck(m,.22,15),t0+i*st,g)
def tune(t0,ns,st=.3,g=.13):
    for i,m in enumerate(ns): put(mus,pluck(m,.9,4),t0+i*st,g,.25*(-1)**i)
put(mus,sweep(200,1500,.5),0,.08); drive(.3,2.1,.17,.8); city(2.3,6.7)
pad([41,48,53,56],6.8,1.9,.07); tune(7.4,[80,77,75,72],.28,.12); drive(8.75,9.9,.17,1)
pad([36,42,48],9.95,1.2,.07); tip(10.7,[77,84,77,84],.12,.2)
# quiz show
def quiz(t0,t1,up=0):
    for n,t in enumerate(np.arange(t0,t1,.2)):
        put(mus,pluck([72,None,75,72,79,None,77,None][n%8]+up,.16,18) if [1,0,1,1,1,0,1,0][n%8] else hat(),t,.12 if [1,0,1,1,1,0,1,0][n%8] else .08,.2*(-1)**n); 
        if n%4==0: bass([41,41,44,39][(n//4)%4]+up,t,.3,.2)
        put(mus,hat(),t+.1,.05)
quiz(12.0,13.9); tune(13.95,[77,81,84,89],.09,.15); quiz(14.45,16.3,1)
for i in range(6): put(mus,kick(),17.1+i*.16,.4)
pad([35,41,47,50],17.1,1.4,.1)
drive(18.55,23.55,.165,1.15)
for i in range(18): put(mus,chip(80,.045,20),23.62+i*.095,.1*(1-i*.035)); 
pad([53,56,60],24.1,1.2,.03); put(mus,sweep(300,1600,.25),25.2,.12); drive(25.4,26.5,.085,1.0,1,5)
pad([36,42,47,51],26.9,1.4,.09)
for n,t in enumerate(np.arange(28.45,30.35,.19)): put(mus,chip([77,81,84,81,89,84,81,77,82,86][n%10],.15,8),t,.09); bass([41,48][n%2],t,.17,.2); put(mus,hat(),t+.095,.1)
pad([35,41,47,50],30.35,1.6,.1)
for i in range(9): put(mus,kick(),31.55+i*.115,.25+.04*i)
pad([53,56,60,63],33.2,2.3,.055); tune(33.5,[84,80,77,75,72,75],.42,.12); pad([49,53,56,60],35.5,1.8,.055); tune(36.1,[77,80,84,87],.26,.11)
pad([53,57,60,65,69],37.4,2.3,.065); tune(37.4,[77,81,84,89,93,96],.12,.14); drive(38.6,40.2,.19,.8,2)
tip(40.6,[72,77,72,79,72,80,72,84],.1,.14); pad([37,43,49,52],41.8,1.4,.09); drive(43.1,47.7,.17,1.05,0)
pad([41,48,53,56],47.8,1.6,.08); tune(48.0,[84,80,77],.25,.11); pad([36,42,48,51],49.35,2.,.08)
d=4.6; pad([29,35,41,42],50.7,4.3,.1); put(mus,sweep(70,220,d)*np.linspace(0,1,int(d*SR))**2,50.6,.14)
for i in range(16): put(mus,kick(),51.0+i*.26-(max(0,i-8)**2)*.012,.22+.03*i)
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
put(fx,boom(1.),.05,.7); put(fx,whoosh(1.2),.4,.9); jump(1.75); land(2.15)
for i in range(14): put(fx,sweep(500+90*(i%4),900+120*(i%3),.06),2.8+i*.29,.035,(-1)**i*.6)
ping([84,88],4.7,.1); put(fx,sweep(600,800,.1),6.95,.12); put(fx,whoosh(.2),7.2,.3); run(5.95,6.8,.25,.24); run(8.8,9.8,.38)
put(fx,whoosh(.4),9.6,.8); hit(9.95,1.2); put(fx,boom(.7),9.95,.6); siren(10.05,10.6,.06)
ping([76],10.5,.12); click(11.35,.9); ping([84,88],11.4,.16); put(fx,whoosh(.3),11.9,.35)
for i,t in enumerate([12.75,13.05,13.35,13.65]): click(t,.7); ping([79+i*2],t+.02,.13)
ping([84,88,91],13.98,.17); put(fx,whoosh(.25),14.3,.35); put(fx,sweep(400,500,.15),14.8,.1); ping([93],15.65,.14); click(16.4,.9); ping([72],16.42,.12)
put(fx,beep(300,.09),16.65,.1); put(fx,beep(300,.09),16.8,.1); put(fx,beep(300,.09),16.95,.1)
put(fx,sweep(180,150,.7,'sq')*env(int(.7*SR),.01,.1),17.05,.17); hit(17.08,.9); siren(17.5,23.6,.055)
for i in range(6): put(fx,whoosh(.3),17.8+i*.08,.35)
jump(18.42); land(18.65); put(fx,whoosh(.8),18.8,.8)
for a,b in((19.6,20.15),(20.4,20.95),(21.2,21.75),(22.0,22.55)):
    put(fx,sweep(1300,500,.2,'sq'),a,.09); put(fx,whoosh(.3),b-.25,.4); hit(b,1.); ping([88],b+.02,.13); hit(b+.42,.8); ping([84,91],b+.44,.13); put(fx,sweep(900,200,.4),b+.5,.09)
put(fx,crush(noise(.12),40)*dec(.12,14),23.58,.3); put(fx,sweep(700,120,.25,'sq'),23.6,.08)
for i in range(6): put(fx,beep(520+(i%3)*60,.05),24.0+i*.22,.08)
ping([84,91],25.3,.14); siren(25.4,26.4,.05); put(fx,whoosh(1.0),25.45,1.)
put(fx,sweep(1100,500,.35),26.5,.12); land(26.9); put(fx,sweep(400,300,.3),27.25,.1); jump(27.95,1.4); land(28.3); put(fx,sweep(300,1200,.18),28.35,.18); ping([84,88,91,96],28.45,.14)
for i in range(6): put(fx,sweep(700,1300,.12),28.7+i*.12,.08)
put(fx,whoosh(.4),30.1,.7); siren(30.4,31.0,.06); hit(31.05,1.4); put(fx,crush(noise(.4),10)*dec(.4,8),31.06,.35); put(fx,sweep(900,200,.35),31.1,.14); land(31.4)
d=1.05; put(fx,sweep(180,1500,d)*np.linspace(.1,1,int(d*SR)),31.55,.13); jump(32.17); put(fx,whoosh(.3),32.2,.6); land(32.5)
hit(32.62,1.6); put(fx,boom(1.4),32.62,1.); put(fx,crush(sweep(2500,150,.4,'sq'),6),32.62,.15); land(33.05); put(fx,sweep(500,40,1.1),32.95,.13)
for t in(33.9,35.0,36.2,36.6,36.9): put(fx,punch(),t,.22); put(fx,punch(),t+.16,.14); ping([89],t,.06)
d=1.8; put(fx,sweep(900,1500,d)*(1+.6*np.sin(2*np.pi*5*T(d)))*env(int(d*SR),.1,.1),35.45,.05)
ping([84,88,91,96],37.36,.2); put(fx,zap(.2),38.03,.2); put(fx,boom(.6),38.05,.5); jump(38.5); land(39.0)
for i in range(6): put(fx,sweep(700,1200,.1),38.4+i*.14,.07)
ping([79],40.25,.12)
for i in range(8): put(fx,hp(noise(.02),1800)*dec(.02,150),40.6+i*.1,.45)
ping([84,79],41.75,.16); put(fx,sweep(90,60,.9),42.1,.3); put(fx,whoosh(1.),43.6,.6); put(fx,sweep(300,1400,1.),43.6,.09); ping([84,88],44.1,.12); run(44.4,47.65,.36)
run(48.3,48.9,.36); land(49.0)
def twang(t,f=130,g=.25): put(fx,np.sin(2*np.pi*f*T(1.4)+3*np.sin(2*np.pi*7*T(1.4))*dec(1.4,3))*dec(1.4,3),t,g)
twang(49.25); twang(49.35,196,.14); 
for t in(50.05,50.5,51.0): put(fx,sweep(300,200,.2),t,.12); twang(t+.05,150,.12)
for i in range(8): put(fx,beep(1500-i*110,.09),50.9+i*.24,.12); put(fx,lp(noise(.12),500)*dec(.12,20),50.9+i*.24,.5)
put(fx,boom(1.4),53.05,1.); put(fx,growl(1.,44),53.05,.6)
for i in range(16): put(fx,hp(noise(.03),900)*dec(.03,90),53.1+i*.09,.5,(-1)**i*.5)
put(fx,growl(.7,60),54.45,1.); put(fx,whoosh(.5),54.5,1.); hit(54.97,1.3)
for i in range(6): put(fx,zap(.06),55.75+i*.05,.16)
# buffering: only the stutter survives
a,b=int(23.7*SR),int(25.2*SR); fx[a:b]*=.8
finish(sys.argv[1],(9.95,17.08,31.05,32.62,37.36,53.05))
