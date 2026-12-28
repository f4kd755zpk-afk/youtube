# Music and effects for VOLT episode 4.
import os,sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../volt'))
from synth import *
# Volt 1.0's tune, a slow music box; returns fast in the chase and bright at home
TUNE=[76,74,72,67,69,72,74,71,72,69,67,64,65,67,69,67]
def box(t0,n=16,st=.32,g=.13,up=0):
    for i in range(n): put(mus,pluck(TUNE[i%16]+up,1.1,4),t0+i*st,g,.3*(-1)**i); put(mus,np.sin(2*np.pi*hz(TUNE[i%16]+up+12)*T(.8))*dec(.8,6),t0+i*st,g*.4)
# falling, landing
put(fx,sweep(1500,90,2.7),.2,.12); put(fx,lp(noise(2.8),900)*np.linspace(.3,1,int(2.8*SR))*env(int(2.8*SR),.2,.05),.05,.5)
for i,m in enumerate([76,72,69,64,60,57,52,45]): put(mus,pluck(m,.5,5),.3+i*.3,.12)
put(mus,boom(1.3),.25,.4)
pad([33,45,48,52],2.95,6.2,.06); pad([31,43,50,53],8.7,2.2,.05)
for i in range(14): put(fx,np.sin(2*np.pi*rng.uniform(900,1500)*T(.3))*dec(.3,12),3.6+i*1.03,.045,rng.uniform(-.6,.6)) # drips
for i,m in enumerate([64,60,59,57]): put(mus,pluck(m,1.1,3),7.2+i*.4,.1)
# meeting himself, and the memory
pad([48,55,60,64],11.2,2.9,.045); box(11.5,8,.29)
pad([45,52,57,60],14.4,1.7,.05); pad([41,53,57,60],15.9,1.8,.05); box(14.5,9,.34,.1,-12 if False else 0)
for i in range(3):
    for m in(76,83): put(mus,chip(m,.08,12),14.8+i*.24,.05)
CH=[(45,[69,76,81,76,72,76,84,81]),(41,[69,72,77,81,77,72,84,81]),(48,[72,76,79,84,79,76,88,84]),(43,[71,74,79,83,79,74,86,83])]
def drive(t0,t1,q=.2,g=1,shift=0,up=0,lead=True,tune=False):
    n=0;t=t0
    while t<t1-.02:
        r,mel=CH[(n//8+shift)%4]; r+=up
        bass(r,t,q*.9,.25*g); bass(r+(12 if n%2 else 0),t+q/2,q*.45,.17*g)
        if n%2==0: put(mus,kick(),t,.5*g)
        if n%4==2: put(mus,snare(),t,.3*g)
        put(mus,hat(),t+q/2,.12*g,.3)
        if lead: put(mus,pluck((TUNE[n%16] if tune else mel[n%8])+up,.3,8),t,.13*g,.25*(-1)**n)
        if n%8==0: pad([r+12,r+19,r+24],t,q*8,.03*g)
        n+=1;t+=q
drive(18.9,24.1,.19,1); drive(25.95,26.8,.19,1,2); drive(28.8,30.1,.18,1.05,1)
pad([33,39,45],24.2,1.7,.07)
for i in range(6): put(mus,kick(),24.3+i*.28,.35)
drive(26.85,28.75,.19,.6,2,0,True,True)
# the wall, the rope, "go without me"
pad([33,45,51],30.2,2.0,.07)
for i in range(16): put(mus,kick(),30.3+i*.27,.22+.012*i)
pad([53,57,60,64],34.9,1.2,.06); pad([55,59,62,67],36.0,1.2,.06); box(34.95,7,.3,.13)
for i in range(4): bass(33+i,37.2+i*.2,.2,.25); put(mus,kick(),37.2+i*.2,.45)
pad([45,57,60,64],38.0,1.2,.06); pad([41,53,60,65],39.2,1.,.06); pad([43,55,62,67],40.2,.9,.07)
for i in range(18): put(mus,snare(),39.1+i*.1,.04+.012*i); put(mus,pluck(TUNE[i%16],.35,7),39.1+i*.1,.09)
drive(41.05,42.2,.17,1.2,2,3)
# home again
pad([48,55,60,64,72],42.5,2.2,.06); drive(43.4,47.0,.2,.85,2,0,True,True)
pad([40,46,52],47.25,2.4,.06); 
for i in range(7): put(mus,kick(),47.6+i*.45,.3)
box(49.9,5,.3,.1); pad([53,57,60,64],49.8,1.6,.05)
drive(51.45,54.2,.2,.85,2,0,True,True)
box(54.7,6,.42,.11); pad([45,52,57],54.5,2.7,.035)
for i,m in enumerate([76,75,70,63]): put(mus,crush(pluck(m,.7,3),10+8*i),57.3+i*.27,.15)
pad([33,39,45,46],57.28,1.6,.1); put(mus,boom(2.5),59,.55); pad([33,45,52,57],59,3.6,.09)
for i,m in enumerate([57,64,69,76]): put(mus,pluck(m,1.2,3),59+i*.125,.13)
# ---- effects ----
def jump(t,p=1): put(fx,sweep(320*p,900*p,.16),t,.12)
def land(t): put(fx,step(),t,.8)
def thud(t,g=.8): put(fx,punch(),t,g); put(fx,lp(noise(.3),1200)*dec(.3,12),t,g*.6); put(fx,crush(noise(.2),9)*dec(.2,18),t+.05,.15)
def tick(t,g=.1): put(fx,beep(1050,.03),t,g)
put(fx,crush(lp(noise(.35),3000),6)*dec(.35,8),.02,.5); thud(2.9,1.); put(fx,boom(1.),2.9,.9)
D=[(4.4,30),(6,28),(9,24),(14,17),(18.5,9),(24,6),(30,4),(35,2.99),(38,1.99),(40.4,.99),(41.6,0)]
day=np.interp(np.arange(4.4,41.6,.01),[a for a,_ in D],[b for _,b in D])
for i in range(1,len(day)):
    t=4.4+i*.01
    if int(day[i]+1e-4)!=int(day[i-1]+1e-4) and not 26.8<=t<28.8: tick(t,.1 if t<18 else .2)
for t in(5.15,6.05): jump(t); land(t+.68)
put(fx,sweep(500,260,.5),7.2,.1); put(fx,crush(noise(.12),12)*dec(.12,20),8.7,.3); put(fx,crush(noise(.12),12)*dec(.12,20),9.1,.2); put(fx,punch(),8.9,.25)
run(9.75,10.9,.22,.25); put(fx,sweep(500,900,.12),11.05,.14); put(fx,chip(60,.12,8),11.6,.12); put(fx,chip(67,.16,8),11.75,.12)
jump(12.95); jump(12.97,.7); land(13.3); put(fx,sweep(400,1200,.18),14.4,.12); put(fx,sweep(1800,600,.3),15.5,.1); put(fx,np.tanh(chip(45,.4,2)*3),16.5,.2); put(fx,sweep(700,260,.6),16.7,.12)
# the shredder: motor and teeth, louder as it gets close
def shred(a,b,g0,g1):
    d=b-a; n=int(d*SR); t=T(d); x=np.tanh((saw(52,d)+saw(53.3,d)*.7+lp(noise(d),700))*1.6)*(.65+.35*np.sin(2*np.pi*11*t)); grit=hp(noise(d),2500)*(np.sin(2*np.pi*11*t)>.6)
    put(fx,(x*.5+grit*.3)[:n]*np.linspace(g0,g1,len(x[:n]))*env(len(x[:n]),.15,.1),a,1)
shred(17.8,26.8,.16,.3); shred(28.8,34.9,.2,.24); shred(34.8,41.2,.17,.34); put(fx,boom(1.4),17.85,1.); put(fx,growl(.8,48),18.1,.35)
put(fx,sweep(500,1000,.15),17.95,.15); run(18.95,20.0,.35); thud(19.65); jump(20.02); jump(20.6,.7); land(20.7); run(20.75,21.85,.35); thud(21.35); jump(21.9); jump(22.6,.7); land(22.6); land(23.3); run(23.3,24,.35)
put(fx,sweep(900,300,.25),24.05,.2); thud(24.25,.6); put(fx,hp(noise(.35),1500)*dec(.35,6),24.45,.25); run(24.9,25.35,.35); put(fx,whoosh(.3),25.7,.5); run(26.02,26.8,.35)
put(fx,sweep(700,1100,.08),27.05,.18); put(fx,np.sin(2*np.pi*640*T(.5))*dec(.5,8),27.2,.12); put(fx,whoosh(.25),27.15,.3); put(fx,zap(),27.85,.2); put(fx,beep(880,.1),27.85,.2); jump(28.15,1.3); put(fx,sweep(1300,300,.5),28.4,.12)
run(28.8,30,.35); put(fx,punch(),30.1,1.); put(fx,np.sin(2*np.pi*310*T(.9))*dec(.9,5),30.1,.25); put(fx,boom(.7),30.1,.6)
put(fx,sweep(1500,500,.8),31.2,.1); jump(32.45); put(fx,whoosh(.2),32.7,.35); land(33.1); put(fx,beep(1319,.1),32.95,.15); put(fx,beep(1760,.2),33.05,.15)
jump(34.28,1.2); put(fx,punch(),34.7,.6); put(fx,zap(),34.72,.2)
for t in(35.15,35.45): put(fx,sweep(600,800,.1),t,.12)
put(fx,sweep(900,300,.3),36.35,.14); put(fx,growl(.5,44),36.9,.3); jump(37.65,.8); put(fx,punch(),38,1.); put(fx,sweep(160,120,.6)*env(int(.6*SR),.05,.2),38.05,.2)
d=3.1; put(fx,(crush(hp(noise(d),1500),8)*.45+np.tanh(saw(110,d)*2)*.35)*np.linspace(.15,1,int(d*SR))*env(int(d*SR),.1,.02),39.1,.15)
put(fx,sweep(90,1600,1.9)*np.linspace(.1,1,int(1.9*SR)),39.2,.13); put(fx,boom(.8),41,.8)
d=1.1; put(fx,np.tanh(saw(98,d)*3+hp(noise(d),1000)*.8)*env(int(d*SR),.01,.03),41.1,.26); put(fx,sweep(400,50,1.)*np.linspace(.4,1,SR),41.25,.25)
for i in range(9): put(fx,np.sin(2*np.pi*rng.uniform(700,2400)*T(.3))*dec(.3,12),41.35+i*.09,.14)
put(fx,boom(2.2),42.2,1.3); put(fx,hp(noise(.9),2500)*dec(.9,5),42.2,.45); put(fx,whoosh(.5),42.5,.7); put(fx,sweep(400,1500,.4),42.5,.15)
for i in range(12): put(fx,hp(noise(.06),2500)*dec(.06,50),43+i*.13,.1,rng.uniform(-.6,.6))
land(43.3); land(43.42); land(43.52)
for i,m in enumerate([79,84,88,91,96]): put(fx,beep(hz(m),.3)*dec(.3,7),43.5+i*.07,.13)
put(fx,punch(),44.55,.35); put(fx,np.sin(2*np.pi*640*T(.4))*dec(.4,9),44.55,.14)
for t in(44,44.5,52,52.5): jump(t); land(t+.5)
put(fx,hp(noise(.04),1500)*dec(.04,70),45.25,.7)
put(fx,lp(noise(1.2),300)*env(int(1.2*SR),.5,.3),47.2,.9); put(fx,sweep(75,48,2.4)*env(int(2.4*SR),.5,.4),47.3,.35); put(fx,sweep(600,500,.3),47.5,.14)
for t in(49.6,49.95): put(fx,sweep(600,950,.1),t,.12)
put(fx,punch(),51.4,.5)
for i,m in enumerate([72,79,84,88,91]): put(fx,beep(hz(m),.5)*dec(.5,5),51.42+i*.06,.14)
put(fx,beep(1568,.1),51.75,.14); put(fx,whoosh(.4),53,.3)
for t in(55.0,56.2): put(fx,lp(noise(.7),700)*np.sin(np.pi*np.linspace(0,1,int(.7*SR))),t,.18)
put(fx,beep(1319,.04),56.0,.1)
for i in range(10): put(fx,zap(.08),57.28+i*.12,.16)
put(fx,growl(1.1,50),57.4,.35); put(fx,punch(),57.3,.7)
for i in range(6): put(fx,zap(.06),59+i*.05,.16)
finish(sys.argv[1],(2.9,17.85,30.1,38,42.2,51.4,57.3))
