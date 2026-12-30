# Speech from the source clip plus quiet effects (no music). Args: speech.wav out.wav ; env DUR, CUTS
import sys,os,json; sys.path.insert(0,'../volt')
from synth import *
import soundfile as sf
v,sr=sf.read(sys.argv[1],always_2d=True); assert sr==SR; v=np.repeat(v[:,:1],2,1) if v.shape[1]==1 else v
F=np.zeros((N,2)); P=lambda x,t,g=1,p=0:put(F,x,t,g,p)
for t in json.loads(os.environ['CUTS'])[1:]: P(whoosh(.35),t-.17,.5)
popS=lambda f=500:sweep(f,f*2,.09)*dec(.09,22); ding=lambda f=1100:(np.sin(2*np.pi*f*T(.6))+.4*np.sin(2*np.pi*f*1.5*T(.6)))*dec(.6,8)
beat=lambda:sweep(95,48,.16,c=.5)*dec(.16,16)
def heartb(t0,t1,g=.5,st=.9):
    for t in np.arange(t0,t1,st): P(beat(),t,g); P(beat(),t+.17,g*.7)
heartb(.15,3.2); heartb(5.8,6.8); heartb(12.9,13.3); heartb(32.9,34,.7)
for t in[1.3,12.88,22.48,32.27]: P(ding(),t,.15);P(ding(1650),t+.08,.09)                      # lift, gift, word joins, balance
for t,f in[(3.55,380),(6.38,520),(7.4,460),(18.1,420),(20.92,480),(21.33,300),(28.65,300),(30.7,460),(31.35,520)]: P(popS(f),t,.3)
for i in range(3): P(ding(2100+i*300),8.45+i*.06,.1)                                          # coin
for i,t in enumerate(np.arange(9.1,12.2,.2)): P(hp(noise(.02),2500)*dec(.02,160),t,.35,.3*(-1)**i)  # clock
P(sweep(700,180,.9)*dec(.9,2),13.5,.07); P(step(),13.9,.6)                                    # life slips away
P(punch(),15.63,.4); P(boom(1.0),15.63,.25)                                                   # scenery falls
for i in range(6): P(step(),16.4+i*.17,.3,.15*(-1)**i)
P(boom(1.4),17.6,.5); P(whoosh(.5),21.2,.4)
for i in range(6): P(step(),23.2+i*.3,.2)
P(lp(noise(1.3),700)*np.sin(np.pi*np.linspace(0,1,int(1.3*SR))),24.95,.5)
for t in[25.02,25.37,25.79]: P(step(),t+.05,.5)
P(lp(noise(1.5),500)*np.sin(np.pi*np.linspace(0,1,int(1.5*SR))),26.2,.25)
n=min(N,len(v)); out=F*.55; out[:n]+=v[:n]; out=np.clip(out,-1.4,1.4)
out/=max(1,np.abs(out).max()/.97); sf.write(sys.argv[2],out,SR)
