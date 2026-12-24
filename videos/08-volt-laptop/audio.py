# Music and effects for VOLT season 2, episode 1.
import os,sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../volt'))
from synth import *
# season 2 theme: brighter, D minor, bouncing between octaves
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
def tip(t0,ns,g=.15,st=.28):
    for i,m in enumerate(ns): put(mus,pluck(m,.22,15),t0+i*st,g)
def tune(t0,ns,st=.3,g=.13):
    for i,m in enumerate(ns): put(mus,pluck(m,.9,4),t0+i*st,g,.25*(-1)**i)
pad([48,55,60,64],.1,1.2,.05); tune(.2,[76,79,84],.22,.1); pad([45,51,57],1.3,1.9,.05); tip(1.5,[69,68,69,68,69],.12)
pad([33,40,45,48],3.2,2.2,.08); put(mus,sweep(120,1500,1.7)*np.linspace(0,1,int(1.7*SR))**2,3.6,.1)
for i in range(18): put(mus,chip(62+[0,3,7,12][i%4]+i//2,.07,10),5.3+i*.09,.09,(-1)**i*.4)
drive(5.3,6.95,.18,.7,0,0,False)
pad([50,57,62,65,69],7.6,3.,.055); pad([46,53,58,62,65],10.2,2.,.05); tune(8.9,[74,77,81,86,84,81],.34,.13)
tip(11.1,[62,65,69,74,69,74]); pad([50,57,62],13,1.6,.045); put(mus,pluck(86,.6,5),14.0,.08); pad([38,44,50],14.65,1.0,.08)
drive(15.6,18.4,.185,1); drive(19.45,21.4,.185,1,2)
# menu: a heartbeat that climbs with the pointer
pad([38,45,50,53],22.2,3.2,.07)
for i in range(12): put(mus,kick(),22.4+i*.25,.25+.02*i)
for i,t in enumerate([23.2,23.6,24,24.4,24.7]): put(mus,pluck(74-i*2,.4,7),t,.13)
tune(25.6,[74,78,81],.1,.13); 
for i in range(6): put(mus,chip(74+i*2,.2,7),[27.0,27.25,27.45,27.6,27.75,27.9][i],.11)
drive(28.85,31.55,.18,1.1,0); put(mus,sweep(200,1600,.6)*np.linspace(0,1,int(.6*SR)),32.2,.08)
drive(32.85,37.2,.17,1.15,2,3); drive(37.8,39.5,.175,1,0)
# slow motion, literally
for i,m in enumerate([62,58,53,50]): put(mus,pluck(m,1.4,2.5),39.65+i*.7,.15); 
pad([38,45,50],39.6,2.9,.07)
drive(42.65,43.85,.11,1.1,0,5); drive(44.1,46.6,.19,.85,2)
pad([46,53,58,62],46.9,1.6,.05); tune(47.0,[77,74,70],.35,.1)
pad([33,45,48,52],48.3,4.4,.065); tune(51.7,[69,68,64,57],.33,.12)
pad([33,39,45,46],52.8,4.6,.09)
for i in range(10): put(mus,kick(),53+i*.42-(max(0,i-5)**2)*.02,.25+.035*i)
put(mus,boom(2.5),57.8,.55); pad([38,50,57,62],57.8,3.4,.09); tune(57.8,[62,69,74,81],.125,.13)
# ---- effects ----
def jump(t,p=1): put(fx,sweep(320*p,900*p,.16),t,.12)
def land(t): put(fx,step(),t,.8)
def hit(t,g=1.): put(fx,punch(),t,g); put(fx,hp(noise(.12),2000)*dec(.12,30),t,.2*g)
def click(t,g=.6): put(fx,hp(noise(.02),2500)*dec(.02,160),t,g); put(fx,beep(1700,.02),t,.15); put(fx,hp(noise(.02),1800)*dec(.02,160),t+.06,g*.6)
def ping(ms,t,g=.15,st=.09):
    for i,m in enumerate(ms): put(fx,beep(hz(m),.22)*dec(.22,8),t+i*st,g)
ping([72,65],.95,.2,.17); put(fx,beep(330,.2),2.0,.16); jump(2.65,1.4); click(3.08,.8); ping([79,84],3.12,.16); land(3.45)
put(fx,whoosh(.5),3.3,.8); hit(3.68,.5); d=1.6; put(fx,(lp(noise(d),2400)-lp(noise(d),500))*np.linspace(.1,1,int(d*SR))*env(int(d*SR),.1,.05),3.7,.7); put(fx,sweep(700,1500,.5),4.0,.1)
d=1.7; put(fx,sweep(300,1200,d)*(1+.5*np.sin(2*np.pi*13*T(d)))*env(int(d*SR),.05,.1),5.3,.09); put(fx,lp(noise(d),1400)*env(int(d*SR),.05,.1),5.3,.35)
put(fx,boom(.9),7,.6); put(fx,whoosh(.4),7.05,.5); hit(7.6,.8); land(7.8); put(fx,beep(880,.08),8.2,.1)
ping([81],8.65,.12); ping([86],8.95,.12); jump(11.75); land(12.3); jump(12.05,1.4); land(12.6)
put(fx,whoosh(.9),13.05,.4); put(fx,sweep(600,900,.1),14.15,.12); put(fx,crush(noise(.12),12)*dec(.12,20),14.6,.35); put(fx,sweep(900,250,.35),14.65,.13)
def zip_(a,b,g=.4): put(fx,whoosh(b-a),a,g); put(fx,sweep(500,1100,b-a)*env(int((b-a)*SR),.03,.05),a,.04)
click(15.45); put(fx,sweep(700,1200,.15),15.5,.18); zip_(15.5,16.0); jump(15.95,1.1); land(16.7); run(16.75,18.35,.38)
click(18.3); put(fx,sweep(1200,200,.25),18.35,.15); put(fx,sweep(700,200,.45),18.5,.12); hit(18.95,1.); put(fx,boom(.6),18.95,.6)
zip_(19.0,19.8); click(20.05); put(fx,punch(),20.3,.6); 
for t in(20.4,20.95,21.75,23.65,28.45,32.05): 
    for j in range(3): put(fx,lp(noise(.06),900)*dec(.06,40),t+j*.12,.5)
run(19.5,21.35,.35); click(21.4); d=.8; put(fx,sweep(300,900,d)*(1+.6*np.sin(2*np.pi*22*T(d)))*env(int(d*SR),.03,.05),21.4,.08); put(fx,beep(1319,.12),22.25,.15)
click(22.95); put(fx,beep(1047,.05),23,.12)
for t in(23.2,23.6,24.0,24.35,24.65): put(fx,beep(1300 if t<24.6 else 500,.035),t,.16)
for i in range(4): put(fx,beep(440,.06),24.75+i*.17,.12)
hit(25.42,1.3); click(25.52,.8); ping([84,91],25.56,.16); put(fx,sweep(600,800,.12),25.95,.12); jump(26.4); hit(26.9,1.); put(fx,boom(.9),26.9,.8); click(26.92,.9)
for i,t in enumerate([27.0,27.25,27.45,27.6,27.75,27.9]): put(fx,sweep(400+80*i,1300+120*i,.12),t,.16)
run(28.9,31.3,.3,.1); run(28.95,30.4,.22,.13)
for t in(29.95,30.3,30.65,31,31.35): click(t,.6); hit(t,.6); put(fx,crush(noise(.18),9)*dec(.18,16),t+.02,.3); put(fx,sweep(1500,500,.14),t+.02,.12)
run(31.7,32.05,.35); jump(32.15,1.5); put(fx,whoosh(.5),32.2,.5); hit(32.8,.7); put(fx,sweep(1100,500,.25),32.85,.15)
for a,b in((32.9,34.0),(34.5,35.6),(35.6,36.7)): put(fx,whoosh(b-a),a,.7); put(fx,sweep(180,420,b-a)*env(int((b-a)*SR),.1,.2),a,.12)
hit(34.12,1.3); put(fx,hp(noise(.6),1800)*dec(.6,7),34.12,.5)
for i in range(8): put(fx,np.sin(2*np.pi*rng.uniform(2200,5000)*T(.3))*dec(.3,13),34.15+rng.random()*.35,.07,rng.uniform(-.7,.7))
click(37,.9); click(37.22,.9); put(fx,sweep(300,900,.25),37.25,.15); jump(37.32,1.4); jump(37.4); land(37.75); land(37.8); jump(38.0,1.4); ping([79],38.45,.14)
put(fx,growl(.4,80),38.7,.3); put(fx,whoosh(.45),39.1,.8); put(fx,sweep(900,120,.6),39.42,.16); click(39.5,.5)
d=2.9; put(fx,lp(saw(46,d),260)*(1+.4*np.sin(2*np.pi*3*T(d)))*env(int(d*SR),.15,.05),39.65,.22)
for t in(41.35,41.5,41.65): put(fx,sweep(300,240,.08),t,.12)
click(42.58,.6); put(fx,sweep(200,3200,.28),42.6,.2)
for t,g in((42.85,1.1),(43.1,1.1),(43.35,.9),(43.6,.9)): hit(t,g); put(fx,whoosh(.2),t,.8); put(fx,sweep(1800,500,.2),t,.1); put(fx,np.sin(2*np.pi*410*T(.3))*dec(.3,10),t,.16)
hit(43.9,1.5); put(fx,boom(1.6),43.9,1.2); put(fx,crush(noise(.5),9)*dec(.5,8),43.92,.3)
for i in range(12): put(fx,beep(1400+300*(i%3),.05),44.3+i*.22,.05)
for t in(44.2,44.7): jump(t); land(t+.5)
click(45.85,.6); put(fx,sweep(1400,300,.3),46.1,.14); put(fx,crush(noise(.18),9)*dec(.18,16),46.12,.25); run(46.7,47.4,.25,.24); put(fx,sweep(700,500,.4),47.3,.08)
ping([72,65,60],48.2,.2,.15); put(fx,sweep(400,60,.8),48.25,.14); run(49.6,50.6,.38)
for t in(50.65,51.05,51.4): hit(t,.7); put(fx,np.sin(2*np.pi*190*T(.25))*dec(.25,14),t,.2)
put(fx,lp(noise(4.4),160)*env(int(4.4*SR),1.,.1),52.7,1.4); put(fx,sweep(60,38,4.2)*env(int(4.2*SR),.8,.1),52.8,.3)
for i in range(17): put(fx,lp(noise(.06),700)*dec(.06,40),53.4+i*.2,.35+.02*i)
put(fx,sweep(150,260,.5,'sq')*env(int(.5*SR),.1,.1),54.3,.07); put(fx,beep(1319,.1),54.25,.14); put(fx,whoosh(.4),54.85,.5)
for i in range(5): put(fx,chip(80-i*3,.06,16),54.62+i*.3,.12)
put(fx,boom(1.4),56.95,1.2); put(fx,growl(.6,44),56.9,.7)
for i in range(6): put(fx,zap(.06),57.8+i*.05,.16)
finish(sys.argv[1],(3.08,7,18.95,25.42,26.9,34.12,43.9,56.95))
