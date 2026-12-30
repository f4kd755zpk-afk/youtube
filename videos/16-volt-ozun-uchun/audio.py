# Speech from the source clip plus quiet effects (no music). Args: speech.wav out.wav ; env DUR, CUTS
import sys,os,json; sys.path.insert(0,'../volt')
from synth import *
import soundfile as sf
v,sr=sf.read(sys.argv[1],always_2d=True); assert sr==SR; v=np.repeat(v[:,:1],2,1) if v.shape[1]==1 else v
F=np.zeros((N,2)); P=lambda x,t,g=1,p=0:put(F,x,t,g,p)
for t in json.loads(os.environ['CUTS'])[1:]: P(whoosh(.35),t-.17,.5)
popS=lambda f=500:sweep(f,f*2,.09)*dec(.09,22); ding=lambda f=1100:(np.sin(2*np.pi*f*T(.6))+.4*np.sin(2*np.pi*f*1.5*T(.6)))*dec(.6,8)
boing=lambda:sweep(500,180,.25,c=.5)*dec(.25,9)
buzz=lambda d=.3:sq(150,d)*env(int(d*SR),.01,.05)
P(ding(),1.0,.15);P(ding(1650),1.08,.09)                                              # mirror
P(popS(700),3.82,.2);P(hp(noise(.12),1500)*dec(.12,30),4.2,.35);P(ding(500),4.2,.12)  # halo drops
P(buzz(.25),3.95,.05)
for i in range(3): P(step(),4.9+i*.14,.35)
P(popS(520),5.7,.25);P(ding(2100),6.6,.13);P(whoosh(.3),7.3,.5);P(punch(),7.68,.4)
for i in range(16): P(step(),8.95+i*.115,.28,.3*rng.uniform(-1,1))                    # crowd
P(lp(noise(1.0),220)*env(int(SR),.3,.4),10.2,.5)
for t in[12.07,12.92,13.82]: P(whoosh(.45),t,.7);P(step(),t+.42,.5)                   # rugs unroll
for i in range(14): P(popS(380+(i%3)*60),15.1+i*.11,.08)
P(punch(),16.64,.4);P(ding(420),16.64,.12)
P(lp(noise(3.0),260)*env(int(3*SR),.6,1.0),17.85,.6)                                  # sky
P(sweep(400,1000,.8)*np.linspace(0,1,int(.8*SR)),21.0,.04);P(ding(),21.82,.17);P(ding(1650),21.9,.1)
P(boom(1.5),22.2,.55)
for i in range(6): P(hp(noise(.09),3000)*np.sin(np.pi*np.linspace(0,1,int(.09*SR))),22.75+i*.13,.2)  # pen
for i in range(9): P(hp(noise(.03),2500)*dec(.03,120),25.2+i*.21,.35,.5*(-1)**i)      # cameras
for i in range(3): P(lp(saw(62,.4),300)*np.sin(np.pi*np.linspace(0,1,int(.4*SR))),27.1+i*.75,.16)   # snore
P(popS(500),27.75,.25)
for t in[29.98,30.88]: P(punch(),t,.35)
P(buzz(.18),29.6,.05);P(punch(),32.72,.6);P(boom(1.0),32.72,.35)
for i in range(11): P(step(),33.75+i*.16,.35,.15*(-1)**i)
P(ding(),35.2,.1)
P(lp(noise(1.4),2200)*.3*env(int(1.4*SR),.1,.4),35.9,.35);P(boing(),36.1,.1)
for i in range(3): P(step(),37.27+i*.1,.4)
P(punch(),37.4,.4);P(popS(330),37.4,.3)
for i in range(4): P(lp(saw(90,.12),900)*env(int(.12*SR),.02,.04),39.0+i*.22,.12)
for i in range(10): P(ding(1900+(i%2)*260)[:int(.09*SR)]*env(int(.09*SR),.002,.03),40.55+i*.1,.16)  # alarm clock
P(popS(520),40.82,.3)
n=min(N,len(v)); out=F*.55; out[:n]+=v[:n]; out=np.clip(out,-1.4,1.4)
out/=max(1,np.abs(out).max()/.97); sf.write(sys.argv[2],out,SR)
