# Shared synth for VOLT: instruments and effects made from math (no samples, so nothing to license).
import numpy as np, wave, sys, os
SR=48000; DUR=float(os.environ['DUR']); N=int(SR*DUR); rng=np.random.default_rng(7)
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
def pad(ms,t,d,g=.05):
    for m in ms:
        for det in(-.06,.06): put(mus,lp(saw(hz(m+det),d),1100)*env(int(d*SR),min(.5,d/3),min(1,d/2)),t,g,det*6)
def bass(m,t,d=.23,g=.2): x=lp(saw(hz(m),d),520)*dec(d,3); put(mus,x*env(len(x),.004,.03),t,g)
def chip(m,d=.12,k=9): x=sq(hz(m),d)*dec(d,k); return x*env(len(x),.002,.02)
def run(t0,t1,g=.35,st=.155):
    for i,t in enumerate(np.arange(t0,t1,st)): put(fx,step(),t,g,.15*(-1)**i)
def finish(path,ducks=()):
    q=int(.33*SR); e=np.zeros_like(mus); e[q:]=mus[:-q]*.2; m=mus+e[:,::-1]; duck=np.ones(N)
    for t in ducks: i=int(t*SR); L=int(.5*SR); w=duck[i:i+L]; duck[i:i+L]=np.minimum(w,np.linspace(.35,1,L)[:len(w)])
    mix=m*duck[:,None]*1.15+fx*.75; mix[-SR//2:]*=np.linspace(1,0,SR//2)[:,None]
    mix=np.tanh(mix/np.percentile(np.abs(mix),99.7)*.85)*.92
    w=wave.open(path,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
