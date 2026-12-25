"""Original marimba groove and paper sound effects, all synthesised. usage: sound.py out.wav"""
import numpy as np, sys, soundfile as sf
SR=44100; D=14.0; N=int(SR*D); L=np.zeros(N+SR*2); R=L.copy(); g=np.random.default_rng(5)
def put(x,t,v=1,pan=0):
    i=int(t*SR); 
    if i<0 or i>=N: return
    L[i:i+len(x)]+=x[:len(L)-i]*v*(1-max(pan,0)); R[i:i+len(x)]+=x[:len(R)-i]*v*(1+min(pan,0))
T=lambda d:np.arange(int(SR*d))/SR
def band(x,lo,hi): F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F*np.exp(-(np.maximum(lo-f,0)/lo*3)**2-(np.maximum(f-hi,0)/hi*3)**2),len(x))
def mar(m,d=.5): t=T(d); f=440*2**((m-69)/12); return np.minimum(t*900,1)*(np.sin(2*np.pi*f*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*45))
def bass(m,d=.4): t=T(d); f=440*2**((m-69)/12); return np.minimum(t*200,1)*np.exp(-t*5.5)*np.tanh(1.6*np.sin(2*np.pi*f*t))
def kick(): t=T(.3); return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13)
noise=lambda d:g.normal(size=int(SR*d))
def shaker(): x=band(noise(.08),5000,11000); return x*np.exp(-T(.08)*55)
def clap(): x=band(noise(.18),900,4200); t=T(.18); return x*(np.exp(-t*30)+.6*np.exp(-((t-.012)/.004)**2))
def paper(): x=band(noise(.035),1800,8000); return x*np.exp(-T(.035)*130)
def whoosh(d,lo,hi): t=T(d); return band(noise(d),lo,hi)*np.sin(np.pi*t/d)**2
b=60/112; chords=[(57,60,64),(53,57,60),(48,55,64),(55,59,62)]; st=1.5     # Am F C G
pat=[0,2,1,2,0,1,2,1]
for k in range(-1,int((D-st)/(b/2))+1):
    t=st+k*b/2
    if k<0: continue
    c=chords[(k//8)%4]; quiet=5.3<t<5.62
    if quiet: continue
    put(mar(c[pat[k%8]]+12),t,.20,-.25)
    if k%8 in(0,3,6): put(mar(c[2]+24,.7),t+.01,.11,.35)
    if k%4==0 or k%8==3: put(bass(c[0]-24),t,.30)
    if k%4==0: put(kick(),t,.55)
    if k%4==2: put(clap(),t,.16)
    put(shaker(),t,.05 if k%2 else .09,.2)
for i,m in enumerate((57,60,64,67,69,72,76)): put(mar(m+12),.25+i*.105,.2)                 # slide up as Lalao appears
t=1.5
while t<4.7: put(paper(),t,g.uniform(.05,.13),g.uniform(-.4,.4)); t+=.012+.03*abs(np.cos((t-1.5)*3.927))   # notes riffling
put(kick(),5.33,.5); put(clap(),5.33,.25); put(whoosh(.7,500,3500),5.4,.20)
for k in range(5): put(whoosh(.75,400,2600),6.0+k*.6,.11,.6*(-1)**k)
for q in range(170): put(paper(),g.uniform(5.6,9.3),g.uniform(.03,.08),g.uniform(-.8,.8))
put(whoosh(.6,700,5000),9.0,.17)
for i in range(46): put(paper(),9.76+i*.0115,.05+.004*i)                                      # fan snaps open
for i,m in enumerate((81,84,88,93)): put(mar(m,.9),10.35+i*.06,.16)
for k in range(5): put(whoosh(.45,300,1500),10.7+k*.507,.13)
put(mar(100,.9),11.78,.2); put(mar(105,.9),11.86,.16)                                         # wink sparkle
x=np.stack([L,R],1)[:N]; e=np.zeros_like(x)
for d,v in ((.031,.16),(.047,.13),(.083,.09),(.127,.06)): k=int(d*SR); e[k:]+=x[:-k,::-1]*v
x+=e; x=np.tanh(x/np.abs(x).max()*1.5)*.88; f=int(SR*.5); x[-f:]*=np.linspace(1,0,f)[:,None]**1.5; sf.write(sys.argv[1],x,SR)
