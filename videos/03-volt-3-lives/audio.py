# Music and effects for VOLT episode 2. Bolt pick-up times come from draw.js (GOT).
import os,sys,json; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../volt'))
from synth import *
GOT=json.loads(os.environ['GOT'])
# sneaking in on tiptoe, then the chase
for i,m in enumerate([45,48,51,48,45,48,52,51]): put(mus,pluck(m+12,.22,14),.1+i*.25,.2); put(mus,hat(),.225+i*.25,.05)
for i in range(18): put(mus,chip([69,72,76,72,81,76][i%6],.12),3.05+i*.15,.1,(-1)**i*.3); bass([45,45,41,43][i//5],3.05+i*.15,.13,.16)
for i in range(9): put(mus,kick(),3.05+i*.3,.35)
put(mus,sweep(80,1400,1.8)*np.linspace(.2,1,int(1.8*SR)),5.8,.09); put(mus,sweep(83,1450,1.8,'sq')*np.linspace(.1,.6,int(1.8*SR)),5.8,.05)
for i in range(24): put(mus,chip(57+[0,3,7,12][i%4]+i//4*2,.09),5.85+i*.073,.08,(-1)**i*.6)
for t,m in[(8.15,72),(8.45,72),(8.75,72),(9.2,84)]: put(mus,chip(m,.3 if m>80 else .16,4),t,.2)
# game loop: 8th notes at 150 bpm
Q=.2; CH=[(48,[72,76,79,84,79,76,81,79]),(45,[69,72,76,81,76,72,79,76]),(41,[69,72,77,81,84,81,77,72]),(43,[71,74,79,83,86,83,79,74])]
def level(t0,t1,g=1,shift=0):
    n=0;t=t0
    while t<t1-.02:
        r,mel=CH[(n//8+shift)%4]; m=mel[n%8]
        put(mus,chip(m,.17,8),t,.13*g,.2*(-1)**n)
        if n%2: put(mus,chip(m+12,.08,16),t+Q/2,.05*g,-.4)
        put(mus,chip(r+(12 if n%2 else 0)-12+12,.18,5)*.8,t,.12*g); bass(r-12+12,t,.17,.13*g)
        if n%4==0: put(mus,kick(),t,.42*g)
        if n%4==2: put(mus,snare(),t,.24*g)
        put(mus,hat(),t+Q/2,.08*g,.3); n+=1;t+=Q
def die(t):
    for i,m in enumerate([76,75,74,73,72,67,60]): put(mus,chip(m,.13,5),t+i*.09,.17)
level(9.5,13.45); die(14.25); level(15.9,18.2,.9,1); die(18.5); level(19.6,21.1,.9,2); level(21.7,27.1,1.05,0)
# boss
for i in range(4): put(mus,sweep(520,880,.36,'sq'),27.7+i*.4,.07)
pad([33,39,45],27.5,3.2,.09)
for i in range(8): put(mus,boom(.5),27.7+i*.375,.18)
BR=[40,40,43,38]; BL=[76,75,76,79,76,75,71,70, 76,75,76,82,81,79,76,75, 79,78,79,83,82,79,78,74, 74,73,74,81,79,78,74,71]
def boss(t0,t1,q,g=1):
    n=0;t=t0
    while t<t1-.02:
        b=(n//8)%4; r=BR[b]; bass(r,t,q*.9,.24*g); 
        if n%2: bass(r+12,t+q/2,q*.4,.14*g)
        put(mus,chip(BL[n%8+b*8],.16,8),t,.12*g,.25*(-1)**n)
        if n%2==0: put(mus,kick(),t,.5*g)
        if n%4==2: put(mus,snare(),t,.3*g)
        put(mus,hat(),t+q/2,.11*g,.3)
        if n%8==0: pad([r+12,r+19,r+24],t,q*8,.028*g)
        n+=1;t+=q
boss(30.7,33.3,.19); boss(34.4,37.1,.18,1.02); boss(37.1,39.4,.15,1.1)   # speeds up with the snake
for i,m in enumerate([72,76,79,84,79,84,88]): put(mus,chip(m,.3 if i==6 else .13,4),41.75+i*.13,.18); 
pad([48,55,60,64],41.8,1.9,.06)
for i,m in enumerate([84,88,91]): put(mus,chip(m,.14,7),43.4+i*.1,.12)
# pity, then friendship
for t,ch in[(44.6,[57,60,64]),(46.1,[53,57,60])]: pad(ch,t,1.9,.05)
for i,m in enumerate([72,71,69,64,65,64]): put(mus,pluck(m,.9,4),44.8+i*.5,.11)
for t,ch in[(47.8,[48,55,60,64,67]),(49.3,[53,57,60,65,69]),(50.8,[55,59,62,67,71])]: pad(ch,t,1.8,.05)
for i,m in enumerate([76,79,84,88,86,84,79,81,84,89,88,84,83,86,91]): put(mus,pluck(m,.5,6),48.2+i*.25,.13,(i%3-1)*.3)
for i in range(6): put(mus,kick(),49.3+i*.5,.35); put(mus,snare(),49.55+i*.5,.14)
for t,ch in[(52.6,[53,57,60,64]),(54,[48,55,60,64])]: pad(ch,t,1.7,.05)
for i,m in enumerate([76,72,69,72,67]): put(mus,pluck(m,.9,4),52.9+i*.5,.09)
pad([45,46,52],55.9,2.6,.07)
put(mus,boom(2.5),59.65,.55); pad([33,45,52,57],59.65,3.4,.09)
for i,m in enumerate([57,64,69,76]): put(mus,pluck(m,1.2,3),59.65+i*.125,.13)
# ---- effects ----
for i in range(5): put(fx,sweep(700+i*30,1000,.05),.1+i*.25,.12)
put(fx,sweep(250,900,.4)*.6,1.72,.12); put(fx,punch(),2.12,.5); put(fx,sweep(1300,500,.12),2.14,.2)
def giggle(t,g=.13,k=1):
    for i,f in enumerate([620,540,700,600,760]): put(fx,crush(sweep(f*1.5*k,f*k,.08,'sq'),16),t+i*.1,g)
giggle(2.35); giggle(8.4); giggle(13.55); giggle(18.75,.1)
run(3.1,4.65); put(fx,whoosh(.4),4.75,.6)
for t in(4.36,5.2): put(fx,sweep(300,1600,.25),t,.2); put(fx,beep(1568,.2),t+.1,.1)
def shut(t): put(fx,whoosh(.35),t-.35,.8)
put(fx,whoosh(1.7),5.85,.5); put(fx,punch(),8,.6)
def jump(t): put(fx,sweep(320,900,.16,'sq'),t,.1)
def land(t): put(fx,step(),t,.8)
run(9.5,11.2,.3); jump(11.2); land(11.8); run(11.9,13.3,.3)
for i in range(6): put(fx,crush(lp(noise(.06),3000),10)*dec(.06,35),11.75+i*.09,.6)
put(fx,sweep(1400,120,.7),14.15,.22); put(fx,boom(.5),14.8,.4)
for t in(15.35,19.35): put(fx,sweep(300,1200,.3,'sq'),t-.35,.07); land(t)
jump(16.8); land(17.6); put(fx,beep(1047,.1),17.85,.14); put(fx,beep(1319,.15),17.95,.14)
for t in(18.3,21.4): put(fx,boom(1.),t,1.); put(fx,punch(),t,.8); put(fx,crush(noise(.2),8)*dec(.2,18),t,.3)
put(fx,sweep(500,180,.35),18.55,.16); run(19.7,20,.3); jump(20); land(20.8); put(fx,sweep(700,1000,.1),21.45,.12)
jump(21.75); land(22.1); put(fx,beep(1319,.12),22.25,.13); jump(22.65); land(23); run(23.05,23.7,.3)
for t in(23.3,24.25): put(fx,whoosh(.3),t,.5); put(fx,zap(),t,.14)
jump(23.75); land(24.25); put(fx,whoosh(.2),24.85,.6); put(fx,punch(),25,1.); put(fx,punch(),25.35,.8)
for i in range(4): put(fx,zap(),25.35+i*.06,.17)
run(25.8,27.1,.3); put(fx,hp(noise(.35),1500)*dec(.35,6),27.15,.25); put(fx,boom(.8),27.55,.8)
for i in range(16): put(fx,zap(.08),27.7+i*.075,.11+.004*i,rng.uniform(-.6,.6))
put(fx,boom(1.4),28.4,.7); put(fx,growl(1.3,52),29.35,.5)
def crawl(t0,t1,q=.075,g=.16):
    for i,t in enumerate(np.arange(t0,t1,q)): put(fx,crush(sweep(150 if i%2 else 190,90,.05,'sq'),12)*dec(.05,30),t,g)
crawl(30.6,33.3); put(fx,whoosh(.3),30.8,.7); put(fx,boom(.7),31.1,.8); jump(31.65); land(32.45); put(fx,growl(.4,70),32.7,.25)
put(fx,punch(),33.35,1.1); put(fx,boom(.9),33.35,.8); put(fx,crush(growl(.7,90),20),33.4,.35); jump(33.2); land(33.6)
put(fx,beep(1319,.1),34,.2); put(fx,beep(1976,.3),34.1,.2); crawl(34.45,37.1); jump(34.55); land(35.05); jump(36.35); put(fx,beep(880,.08),36.75,.12)
crawl(37.1,39.4,.05,.18); put(fx,growl(.5,60),37.4,.22); put(fx,growl(.5,72),38.4,.25); jump(39.35)
put(fx,punch(),39.45,1.2); put(fx,boom(1.2),39.45,1.); put(fx,crush(sweep(900,90,.9,'sq'),20),39.5,.12); land(40.6)
for i in range(34):
    t=41.6-i*.045; put(fx,punch(),t,.3+.012*(34-i)); put(fx,chip(60+(33-i),.08),t,.08,(-1)**i*.4)
put(fx,boom(2.2),41.6,1.2); put(fx,beep(1568,.12),42.4,.08); run(42.1,43.05,.25,.25); put(fx,whoosh(.25),43.2,.4)
for t in(44.1,44.5): jump(t-.25); land(t)
for i in range(5): put(fx,sweep(760-i*20,480,.22)*env(int(.22*SR),.03,.1),43+i*.9,.07)   # Bit sniffles
run(44.85,45.5,.22,.25); put(fx,sweep(200,320,.4),45.7,.08); put(fx,beep(1047,.12),47.5,.12); put(fx,beep(1319,.2),47.62,.12)
for i,m in enumerate([79,84,88,91,96]): put(fx,beep(hz(m),.3)*dec(.3,7),48.2+i*.07,.13)
giggle(48.45,.11,1.35)
for i,m in enumerate([76,83,88]): put(fx,chip(m,.2,5),49.3+i*.1,.15)
put(fx,sweep(200,900,.6)*env(int(.6*SR),.1,.2),49.6,.1); run(51,51.8,.3); jump(51.8); put(fx,sweep(400,2400,.45),52.15,.13)
put(fx,whoosh(.4),55.42,.6); put(fx,punch(),55.8,.8); put(fx,boom(.6),55.8,.4); put(fx,sweep(400,1100,.14),56,.2)
for t in(55.85,56.6,57.5): put(fx,beep(880,.14),t,.3)
put(fx,beep(440,.3),58.4,.3); put(fx,sweep(1200,40,.7)*dec(.7,3),58.5,.35); put(fx,hp(noise(.1),4000)*dec(.1,40),58.85,.3)
for i in range(6): put(fx,zap(.06),59.6+i*.05,.16)
for i,t in enumerate(sorted(q for q in GOT if q<60)): put(fx,chip(83,.05,4),t,.12); put(fx,chip(88,.16,9),t+.05,.12)
finish(sys.argv[1],(8,18.3,21.4,25,28.4,31.1,33.35,39.45,41.6,55.8))
