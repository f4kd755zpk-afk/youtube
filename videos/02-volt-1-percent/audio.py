# Music and sound effects, synthesized from scratch (no samples, so nothing to license).
import numpy as np, wave, sys
SR=48000; DUR=57; N=SR*DUR; rng=np.random.default_rng(7)
mus=np.zeros((N,2)); fx=np.zeros((N,2))
def put(bus,x,t,g=1,pan=0):
    i=int(t*SR); x=x[:max(0,N-i)]
    if len(x): bus[i:i+len(x),0]+=x*g*min(1,1-pan); bus[i:i+len(x),1]+=x*g*min(1,1+pan)
T=lambda d:np.arange(int(d*SR))/SR
def env(n,a=.005,r=.05):
    e=np.ones(n); A=min(int(a*SR),n); R=min(int(r*SR),n); e[:A]*=np.linspace(0,1,A); e[n-R:]*=np.linspace(1,0,R); return e
def lp(x,fc):  # FFT low-pass
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/fc)**4)**.5,len(x))
def hp(x,fc): return x-lp(x,fc)
hz=lambda m:440*2**((m-69)/12)
def saw(f,d):
    t=T(d); return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,min(18,int(12000/f))))*.55
def sq(f,d):
    t=T(d); return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,min(22,int(12000/f)),2))*.8
def sweep(f0,f1,d,kind='sin',c=1.):
    k=np.linspace(0,1,int(d*SR))**c; ph=2*np.pi*np.cumsum(f0*(f1/f0)**k)/SR; s=np.sin(ph); return np.tanh(s*4) if kind=='sq' else s
def noise(d): return rng.uniform(-1,1,int(d*SR))
dec=lambda d,k:np.exp(-T(d)*k)
def pluck(m,d=.4,k=7): x=(sq(hz(m),d)*.5+np.sin(2*np.pi*hz(m)*T(d)))*dec(d,k); return x*env(len(x),.003,.03)
def kick(): return sweep(170,42,.3,c=.35)*dec(.3,11)
def snare(): return (hp(noise(.2),1400)*.7+np.sin(2*np.pi*190*T(.2))*.5)*dec(.2,20)
def hat(): return hp(noise(.05),7000)*dec(.05,70)
def boom(d=1.2): return (sweep(110,28,d,c=.4)*1.1+lp(noise(d),300)*1.6)*dec(d,3.6)
def punch(): return np.tanh((sweep(260,50,.22,c=.4)*1.4+lp(noise(.22),2600)*.9)*2)*dec(.22,14)
def whoosh(d=.35): x=noise(d); return (lp(x,2600)-lp(x,500))*np.sin(np.pi*np.linspace(0,1,len(x)))**2
def crush(x,h=24): return np.repeat(x[::h],h)[:len(x)]
def growl(d,f=62):
    t=T(d); x=np.tanh((saw(f,d)*(1+.7*np.sin(2*np.pi*27*t))+lp(noise(d),900)*1.2)*2.2); return crush(x,14)*np.sin(np.pi*np.linspace(0,1,len(x))**.6)
def zap(d=.12): return crush(sweep(rng.uniform(1500,4200),rng.uniform(80,400),d,'sq'),rng.integers(4,20))*dec(d,16)
def beep(f,d=.12): x=np.sin(2*np.pi*f*T(d))+.3*np.sin(4*np.pi*f*T(d)); return x*env(len(x),.004,.05)
def step(): return (lp(noise(.05),1400)*1.4+np.sin(2*np.pi*130*T(.05))*.5)*dec(.05,60)
# ---- music: 120 bpm, one beat = 0.5 s ----
def pad(ms,t,d,g=.05):
    for m in ms:
        for det in(-.06,.06): put(mus,lp(saw(hz(m+det),d),1100)*env(int(d*SR),.5,min(1,d/2)),t,g,det*6)
def bass(m,t,d=.23,g=.2): x=lp(saw(hz(m),d),520)*dec(d,3); put(mus,x*env(len(x),.004,.03),t,g)
# sleepy intro
for t,ch in[(0,[57,60,64,67]),(2,[53,57,60,64]),(4,[55,59,62,64]),(6,[57,60,64,67])]: pad(ch,t,2.6,.045)
for i,m in enumerate([76,72,69,72,76,79,76,72,74,71,67,71]): put(mus,pluck(m,.7,5),1.5+i*.5,.075,(i%3-1)*.3)
pad([45,46,57],8.4,2.4,.06)                                     # something is in the battery
for i in range(4): put(mus,kick(),10.9+i*.35,.25)
# fight loop, Am F Dm E
R=[45,41,38,40]; LEAD=[69,72,76,72,81,79,76,72, 69,72,77,72,81,77,76,72, 74,77,81,77,86,84,81,77, 76,80,83,80,88,86,83,80]
def fight(t0,t1,g=1,lead=True):
    n=0;t=t0
    while t<t1-.01:
        b=n//2; bar=(b//4)%4; r=R[bar]
        if n%2==0: put(mus,kick(),t,.5*g)
        if b%2==1 and n%2==0: put(mus,snare(),t,.3*g)
        put(mus,hat(),t+.125,.12*g,.3); put(mus,hat(),t,.08*g,-.3)
        bass(r+(12 if n%4==3 else 0),t,.23,.23*g); bass(r,t+.125,.11,.15*g)
        if lead: put(mus,pluck(LEAD[(n%8)+bar*8],.26,10),t,.12*g,.25*(-1)**n)
        if lead and n%4==2: put(mus,pluck(LEAD[(n%8)+bar*8]+12,.2,14),t+.125,.06*g,-.3)
        if n%8==0: pad([r+12,r+19,r+24+(3 if bar!=3 else 4)],t,2.1,.026*g)
        n+=1;t+=.25
fight(12.5,15.5); fight(18.0,19.0,.8,False); fight(20.15,24.6,1.05)
# monster grows: heavy, slow
EAT=[25.22,25.8,26.4,27.0]
for i,t in enumerate(EAT): pad([33+i*2,45+i*2,51+i*2],t,.8,.07)
pad([33,45,46,52],27.6,4.2,.075)
for i in range(6): put(mus,boom(.6),28+i*.5,.16)
for i in range(16): bass(33 if i%4 else 34,30+i*.125,.11,.17)
for i,m in enumerate([64,69,71,76]): put(mus,pluck(m,1.2,3),31.9+i*.25,.1)  # hope: the cable
pad([57,64,69],32,2.4,.05)
for i in range(12):                                             # tug of war
    t=34.5+i*.25; put(mus,kick(),t,.2+.02*i); bass(33+i//4,t,.22,.2); put(mus,hat(),t+.125,.1)
pad([45,52,57,60],34.5,3,.05); put(mus,sweep(200,1500,1.0)*np.linspace(0,1,SR)**2,38.0,.07)
fight(39.0,41.5,.9)
# victory in C major
V=[(41.5,[48,55,60,64,67]),(43.5,[43,55,59,62,67]),(45.5,[45,57,60,64,69]),(47.5,[41,53,57,60,65]),(49.2,[48,55,60,64])]
for t,ch in V: pad(ch,t,2.3,.05); bass(ch[0],t,.9,.2)
for i,m in enumerate([72,76,79,84,83,79,74,79,81,84,88,84,81,77,76,72]): put(mus,pluck(m,.6,5),42.5+i*.25,.12,(i%3-1)*.3)
for i in range(8): put(mus,kick(),42.5+i*.5,.35); put(mus,snare() if i%2 else hat(),42.5+i*.5,.17)
for i,m in enumerate([72,76,79,76,72]): put(mus,pluck(m,1,3.5),47.0+i*.5,.08)
pad([45,46,52],50.8,2.2,.06)
put(mus,boom(2.5),53.25,.55); pad([33,45,52,57],53.25,3.3,.09)
for i,m in enumerate([57,64,69,76]): put(mus,pluck(m,1.2,3),53.25+i*.125,.13)
# ---- effects ----
for t in(1.3,1.5): put(fx,beep(880 if t<1.4 else 660,.13),t,.28)
put(fx,whoosh(.4),4.2,.6); put(fx,punch(),4.6,.6); put(fx,beep(988,.1),4.65,.2); put(fx,sweep(400,1100,.14),4.7,.2)
put(fx,sweep(500,820,.2),5.9,.14)
put(fx,whoosh(.25),6.75,.6); put(fx,punch(),6.92,.8); put(fx,sweep(900,250,.7)*dec(.7,3),6.95,.14); put(fx,beep(1047,.1),7.65,.12); put(fx,beep(1319,.16),7.75,.12)
for i in range(14): put(fx,zap(.09),8.4+i*.11,.13+.006*i,rng.uniform(-.5,.5))
put(fx,crush(boom(.9),18),9.9,.7); put(fx,hp(noise(.5),3000)*dec(.5,8),9.9,.3); put(fx,sweep(900,120,.45),10.25,.16)
put(fx,boom(),10.7,.8); put(fx,growl(1.2),11.1,.34)
def run(t0,t1,g=.35):
    for i,t in enumerate(np.arange(t0,t1,.155)): put(fx,step(),t,g,.15*(-1)**i)
run(12.75,13.9)
for t in(14.02,14.32): put(fx,whoosh(.16),t-.12,.5); put(fx,punch(),t,.85); put(fx,zap(),t,.15)
put(fx,punch(),14.64,1.); put(fx,boom(.6),14.64,.4); put(fx,growl(.5,80),15.1,.22)
put(fx,whoosh(.25),15.42,.8); put(fx,punch(),15.62,1.); put(fx,sweep(1100,300,.55)*.5,15.65,.2); put(fx,boom(.6),16.25,.6); put(fx,step(),16.62,.7)
put(fx,beep(1319,.1),17.6,.18); put(fx,beep(1760,.25),17.7,.18); run(17.85,18.2); put(fx,step(),18.5,.8)
put(fx,sweep(500,7000,.9)*np.linspace(.1,1,int(.9*SR)),18.1,.035); put(fx,growl(.9,70)*np.linspace(.3,1,int(.9*SR)),18.1,.25)
def shutter(t,g): put(fx,hp(noise(.03),2500)*dec(.03,90),t,g); put(fx,hp(noise(.04),1800)*dec(.04,80),t+.07,g); put(fx,sweep(3500,9000,.6)*dec(.6,7),t,g*.12)
shutter(19.02,.9); put(fx,boom(.8),19.02,.6)
for i in range(6): put(fx,zap(),19.05+i*.07,.16)
run(20.1,20.6); put(fx,whoosh(.6),20.65,.7); put(fx,step(),21.5,.9)
for t in(22.15,22.65,23.15,23.65):
    x=np.tanh((saw(110,.4)+saw(164.8,.4)+saw(220,.4))*2)*dec(.4,7); put(fx,lp(x,3500),t-.2,.17,.2); put(fx,punch(),t,.7); put(fx,zap(),t,.18)
put(fx,growl(.5,95),24.5,.25); put(fx,whoosh(.3),24.95,.7)
for i,t in enumerate(EAT):
    put(fx,whoosh(.2),t-.2,.4)
    for j in range(3): put(fx,crush(lp(noise(.07),3000),10)*dec(.07,35),t+j*.08,.7)
    put(fx,sweep(120+30*i,60,.35),t+.05,.35)
put(fx,sweep(700,50,1.3)*dec(1.3,1.5),27.2,.2)                  # power down
put(fx,boom(1.8),27.9,1.); put(fx,growl(1.6,44),28.5,.5)
for t in(30.2,31.1): put(fx,whoosh(.35),t-.35,.8); put(fx,boom(.9),t,.85); put(fx,punch(),t,.5)
put(fx,sweep(300,1200,.5)*.6,31.7,.1); put(fx,beep(1568,.4)*dec(.4,6),32.2,.2); run(32.75,33.35); put(fx,beep(660,.06),33.5,.25)
put(fx,whoosh(.2),34.4,.7); put(fx,punch(),34.55,.5)
x=lp(saw(70,2.4),700)*(1+.6*np.sin(2*np.pi*11*T(2.4)))*np.linspace(.4,1,int(2.4*SR)); put(fx,x*env(len(x),.05,.1),34.6,.12)
for t in np.arange(27.5,37,1.0): put(fx,beep(740,.08),t,.09)     # low-battery alarm
put(fx,beep(1319,.1),37.3,.2); put(fx,beep(1976,.3),37.4,.2); put(fx,whoosh(.9),38.05,.9); put(fx,growl(.8,50),38.1,.35)
put(fx,boom(1.),39,.9); d=2.5; el=crush(hp(noise(d),1200),6)*((rng.random(100)>.35).repeat(SR//40)[:int(d*SR)])+np.tanh(saw(100,d)*3)*.5
put(fx,el*np.linspace(.6,1,len(el))*env(len(el),.01,.02),39,.17); put(fx,sweep(90,900,2.5,'sq',2)*np.linspace(.1,1,int(2.5*SR)),39,.09)
put(fx,boom(2.6),41.5,1.3); put(fx,hp(noise(1.8),900)*dec(1.8,3),41.5,.35)
put(fx,whoosh(.5),41.9,.4); put(fx,step(),42.4,1)
for i in range(44): put(fx,beep(600*2**(i/22),.05),42.7+i*.058,.055,rng.uniform(-.6,.6))
for i in range(4): put(fx,sweep(400,900,.09),43.2+i*.28,.2)
for i,m in enumerate([84,88,91,96]): put(fx,beep(hz(m),.35)*dec(.35,6),45.3+i*.07,.13)
for t in(44.1,44.6): put(fx,step(),t,.7)
run(45.9,47.05); put(fx,step(),47.2,.5); shutter(48.4,.7)
for i in range(3): put(fx,zap(.07),50.95+i*.12,.12)
for i,f in enumerate([620,540,700,600,760]): put(fx,crush(sweep(f*1.5,f,.09,'sq'),18),52.05+i*.11,.12)
for i in range(6): put(fx,zap(.06),53.2+i*.05,.16)
# soft echo, ducking under the big hits, master
echo=np.zeros_like(mus); q=int(.375*SR); echo[q:]=mus[:-q]*.22; mus+=echo[:,::-1]
duck=np.ones(N)
for t in(4.6,9.9,10.7,14.64,15.62,19.02,27.9,30.2,31.1,39,41.5): i=int(t*SR); L=int(.5*SR); duck[i:i+L]=np.minimum(duck[i:i+L],np.linspace(.35,1,L))
mix=mus*duck[:,None]*1.15+fx*.75; mix[-SR//2:]*=np.linspace(1,0,SR//2)[:,None]
mix=np.tanh(mix/np.percentile(np.abs(mix),99.7)*.85)*.92
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
