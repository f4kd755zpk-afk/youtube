# Music and effects for VOLT season 2, episode 2.
import os,sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../volt'))
from synth import *
CH=[(38,[74,77,81,86,81,77,84,81]),(46,[74,77,82,86,82,77,84,82]),(41,[72,77,81,84,81,77,89,84]),(48,[72,76,79,84,79,76,86,84])]
def drive(t0,t1,q=.19,g=1,shift=0,up=0,lead=True):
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
# the ad jingle: cheerful, a little out of its mind
JG=[79,79,81,79,84,83,79,76,77,77,79,77,83,81,77,74]
def jingle(t0,t1,q=.15,g=1,up=0):
    n=0;t=t0
    while t<t1-.02:
        put(mus,chip(JG[n%16]+up,q*.8,7),t,.09*g,.3*(-1)**n)
        if n%2==0: bass([48,43,53,43][(n//2)%4]+up,t,q*.8,.2*g); put(mus,kick(),t,.35*g)
        else: put(mus,hat(),t,.12*g); put(mus,chip([64,67][(n//2)%2]+up,.05,16),t,.05*g)
        n+=1;t+=q
def tip(t0,ns,g=.15,st=.28):
    for i,m in enumerate(ns): put(mus,pluck(m,.22,15),t0+i*st,g)
def tune(t0,ns,st=.3,g=.13):
    for i,m in enumerate(ns): put(mus,pluck(m,.9,4),t0+i*st,g,.25*(-1)**i)
pad([33,39,45,46],0,1.5,.09); tip(1.95,[67,71,74,79,74],.13,.29); pad([48,55,60,64],1.6,2.6,.045); tune(3.4,[79,84,88],.14,.1)
pad([33,45,51],4.3,.7,.07); drive(5.45,8.1,.17,1.05)
jingle(8.35,10.85,.155,.95); drive(11.4,15.0,.18,1,0); pad([38,45,50,51],15,1.1,.08)
drive(16.05,19.25,.138,1.1,2,3); tune(19.5,[74,78,81,86],.11,.15)
pad([33,39,45,46],20.55,2.3,.1); jingle(21.3,22.8,.17,.5,-12)
pad([33,45,51,57],22.85,.9,.1); jingle(23.95,28.45,.16,1.0,-5); drive(24.0,28.3,.16,.55,0,1,False)
pad([45,52,57,60],28.95,2.2,.07); tune(29.5,[69,68,64,60],.35,.12); tune(31.0,[69,74,78,81],.12,.13)
put(mus,sweep(120,1400,.9)*np.linspace(0,1,int(.9*SR)),32.1,.1); drive(33.05,35.7,.17,1,2); drive(35.7,39.25,.118*1.25,1.2,0,3)
pad([38,45,50,56],39.3,1.8,.08)
for i in range(10): put(mus,kick(),39.4+i*.16,.3+.03*i)
pad([50,57,62,66,69],41.1,2.2,.06); tune(41.75,[74,78,81,86,90],.13,.13)
pad([45,52,57,60],43.3,2.2,.05); tune(43.4,[76,72,69],.4,.1)
pad([53,60,65,69,72],45.8,2.1,.065); tune(45.9,[77,81,84,89,84],.27,.13)
pad([48,55,60,64],48.3,2.2,.055); tune(48.5,[72,76,79,84,79,76],.32,.12)
pad([32,38,44,45],50.45,2.4,.11); pad([45,52,57,60],52.6,1.3,.06); tune(52.9,[69,64,60],.3,.11)
drive(53.9,57.2,.175,1.05,2)
put(mus,boom(2.5),57.8,.55); pad([38,50,57,62],57.8,3.4,.09); tune(57.8,[62,69,74,81],.125,.13)
# ---- effects ----
def jump(t,p=1): put(fx,sweep(320*p,900*p,.16),t,.12)
def land(t): put(fx,step(),t,.8)
def hit(t,g=1.): put(fx,punch(),t,g); put(fx,hp(noise(.12),2000)*dec(.12,30),t,.2*g)
def click(t,g=.6): put(fx,hp(noise(.02),2500)*dec(.02,160),t,g); put(fx,beep(1700,.02),t,.15); put(fx,hp(noise(.02),1800)*dec(.02,160),t+.06,g*.6)
def ping(ms,t,g=.15,st=.09):
    for i,m in enumerate(ms): put(fx,beep(hz(m),.22)*dec(.22,8),t+i*st,g)
def popin(t,g=.14,p=1.): put(fx,sweep(420*p,980*p,.07),t,g)
def popout(t,g=.14,p=1.): put(fx,sweep(1300*p,500*p,.08),t,g); put(fx,hp(noise(.05),1500)*dec(.05,60),t,g*1.4)
for i in range(7): put(fx,lp(noise(.06),700)*dec(.06,40),.1+i*.18,.4)
popin(1.45,.18); jump(1.5,1.5); 
for i in range(5): put(fx,sweep(500,900,.09),1.95+i*.374,.1)
put(fx,sweep(700,600,.12),3.2,.1); click(4.2,.9); popin(4.25); popin(4.55,.14,1.2); popin(4.6,.14,1.35)
put(fx,boom(1.),4.95,.9); put(fx,whoosh(.6),4.95,.8)
for i in range(26): popin(4.95+i*.055,.11,.8+.05*(i%9))
run(5.8,8.1,.38); 
for i in range(26): put(fx,step(),6.1+i*.075,.25,(-1)**i*.4)
hit(8.08,.7); ping([84,88],8.1,.14); put(fx,hp(noise(.2),2500)*dec(.2,14),8.1,.25)
for i in range(5): put(fx,beep(880,.05),8.4+i*.4,.16)
ping([88,93],10.4,.15); click(10.9,.9)
for i in range(3): popout(11.2+i*.1,.16,1-.1*i)
for i in range(12): put(fx,whoosh(.2),11.4+i*.06,.2)
for t in(12.6,13.2,13.85,14.45): hit(t,1.); popout(t+.02,.18)
jump(13.6); land(14.1); put(fx,growl(.3,90),15.2,.2); put(fx,sweep(500,1300,.3),15.65,.1)
SC=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95,98,100,102,105,107,110,112]
for i in range(22):
    t=16.1+i*.138; click(t,.45); popout(t+.01,.1,.8+i*.03); put(fx,beep(hz(SC[i]),.08)*dec(.08,20),t,.08)
put(fx,whoosh(.3),19.25,.4); hit(19.6,.7); ping([86,93],19.62,.16); jump(19.75); land(20.2)
d=2.2; put(fx,lp(noise(d),150)*env(int(d*SR),.5,.2),20.6,1.4); put(fx,sweep(45,110,d)*env(int(d*SR),.4,.1),20.6,.25)
for i in range(26): put(fx,step(),21.0+i*.066,.55,(-1)**i*.4); popin(21.0+i*.066,.06,.6)
put(fx,growl(.9,46),22.85,.9); put(fx,boom(1.2),22.85,.8); put(fx,crush(noise(.7),10)*dec(.7,5),22.87,.25)
put(fx,whoosh(.4),23.6,.9); jump(23.65); hit(23.95,1.4); put(fx,boom(1.),23.95,1.); put(fx,whoosh(.6),24.75,1.); jump(24.9,1.2); land(25.45); popin(25.0,.2)
for t in(26.38,27.02,27.62): put(fx,whoosh(.25),t-.3,.5); click(t,.8); put(fx,sweep(600,1700,.16),t+.06,.14); [put(fx,beep(1200,.03),t+.1+i*.05,.08) for i in range(5)]
put(fx,sweep(500,800,.14),27.85,.12); put(fx,whoosh(.35),28.2,1.); hit(28.5,1.5); put(fx,boom(.8),28.5,.8); put(fx,sweep(1500,200,.42),28.53,.16); hit(28.95,1.)
run(29.2,29.7,.35); d=2.; put(fx,sweep(60,120,d)*env(int(d*SR),.3,.1),30.4,.18)
ping([88],31.3,.15); click(31.15,.7); click(31.25,.7); jump(31.0,1.4); jump(32.1,1.4); click(32.25,.8); click(32.3,.8)
for i in range(28): popin(32.3+i*.034,.09,1+.04*i)
put(fx,whoosh(.35),32.65,1.); hit(33.02,1.5); put(fx,boom(1.2),33.02,1.); put(fx,np.sin(2*np.pi*523*T(.8))*dec(.8,5),33.02,.18)
jump(33.95); land(34.3); put(fx,whoosh(.8),34.4,.5); put(fx,sweep(400,900,.2),35.3,.16)
for i in range(28):
    t=35.75+i*.118; put(fx,whoosh(.2),t-.2,.3,(-1)**i*.4); click(t,.5); popout(t,.13,.7+.03*(i%12)); hit(t,.35)
put(fx,whoosh(.4),39.3,.8); hit(39.72,.6); d=1.2; put(fx,sweep(700,1500,d)*(1+.7*np.sin(2*np.pi*17*T(d)))*env(int(d*SR),.05,.05),39.8,.07); put(fx,whoosh(.4),40.65,1.)
click(41.04,1.); hit(41.04,1.6); put(fx,boom(2.),41.05,1.3); put(fx,crush(noise(.9),9)*dec(.9,5),41.06,.35)
for i in range(16): put(fx,beep(rng.uniform(900,2400),.05),41.3+rng.random()*1.0,.05,rng.uniform(-.7,.7))
land(41.7); put(fx,sweep(1200,300,.6),41.65,.09); land(42.3); jump(42.1); land(42.6); click(42.5,.7)
for i in range(28): popout(42.55+i*.006*3,.05,1.3)
put(fx,sweep(700,430,.4),43.2,.09); put(fx,whoosh(.4),44.0,.4); run(44.25,44.55,.35); put(fx,sweep(500,900,.12),44.65,.14)
ping([77,84,89],45.95,.14); 
for i in range(4): put(fx,sweep(600,1000,.09),46.05+i*.35,.08)
for r_ in range(2):
    for i in range(6): put(fx,beep(1046 if i%2 else 1318,.035),47.58+r_*.25+i*.035,.13)
ping([79,84],48.05,.15); put(fx,whoosh(.4),48.0,.35)
d=1.5; put(fx,sweep(48,90,d)*env(int(d*SR),.3,.1),50.45,.35); put(fx,growl(.7,42),50.7,.5); put(fx,sweep(700,1100,.2),51.0,.12); put(fx,whoosh(.35),51.2,.9); hit(51.6,.9); put(fx,crush(noise(.42),14),51.95,.28); ping([64,58],52.35,.16,.2)
put(fx,whoosh(.35),52.9,.3); ping([81,88],53.95,.14); click(54.4,.9); put(fx,sweep(200,1500,.5),54.42,.14); d=2.6; put(fx,(np.sin(2*np.pi*220*T(d))+np.sin(2*np.pi*331*T(d)))*env(int(d*SR),.3,.1),54.5,.05)
jump(54.98,1.2); land(55.4); put(fx,whoosh(1.1),55.85,1.); put(fx,sweep(300,2200,1.1)*np.linspace(.1,1,int(1.1*SR)),55.9,.12); put(fx,boom(1.),56.9,.7)
for i in range(6): put(fx,zap(.06),57.8+i*.05,.16)
finish(sys.argv[1],(4.95,23.95,28.5,33.02,41.04))
