# Speech from the source clip plus quiet effects (no music). Args: speech.wav out.wav ; env DUR, CUTS
import sys,os,json; sys.path.insert(0,'../volt')
from synth import *
import soundfile as sf
v,sr=sf.read(sys.argv[1],always_2d=True); assert sr==SR; v=np.repeat(v[:,:1],2,1) if v.shape[1]==1 else v
F=np.zeros((N,2)); P=lambda x,t,g=1,p=0:put(F,x,t,g,p)
for t in json.loads(os.environ['CUTS'])[1:]: P(whoosh(.35),t-.17,.5)
popS=lambda f=500:sweep(f,f*2,.09)*dec(.09,22); ding=lambda f=1100:(np.sin(2*np.pi*f*T(.6))+.4*np.sin(2*np.pi*f*1.5*T(.6)))*dec(.6,8)
boing=lambda:sweep(500,180,.25,c=.5)*dec(.25,9)
creak=lambda d=.3:lp(saw(75,d)*(1+.6*np.sin(2*np.pi*19*T(d))),900)*env(int(d*SR),.03,.1)
for t in[.1,.75,1.35]: P(creak(),t,.16)                                              # stuck cart
for i in range(4): P(ding(700+i*130),2.1+i*.22,.09)                                  # steps of light
for i in range(8): P(step(),4.55+i*.088,.6); 
P(punch(),5.22,.35); P(popS(300),5.3,.3)                                              # wall
P(popS(420),6.1,.25); P(popS(700),7.12,.35); P(ding(),7.12,.09)                      # worry pops
for i in range(10): P(popS(420+i*45),7.72+i*.085,.24); P(ding(900+i*70),7.74+i*.085,.05)
P(punch(),9.44,.4); P(punch(),9.62,.4); P(creak(.2),9.9,.14)                         # boards on the door
for i in range(9): P(step(),10.55+i*.155,.35,.15*(-1)**i)
for i in range(8): P(popS(520+i*40),10.55+i*.12,.14)
P(boom(1.0),11.95,.22); P(popS(520),12.35,.25)
P(whoosh(.35),14.4,.5); P(ding(),14.75,.14); P(punch(),15.5,.25); P(hp(noise(.12),1500)*dec(.12,30),15.5,.3)
P(sweep(300,900,.75)*np.linspace(0,1,int(.75*SR)),17.45,.05); P(ding(),18.18,.18); P(ding(1650),18.26,.12)
P(popS(420),20.55,.3); P(popS(340),20.98,.3)
for i in range(3): P(whoosh(.3),21.1+i*.28,.6)
P(lp(noise(1.0),1500)*.3*env(int(1.0*SR),.1,.3),21.98,.35); P(ding(),22.98,.16); P(ding(1650),23.06,.1)
for i in range(9): P(popS(300+i*30),24.1+i*.09,.16)
for t in[25.25,25.47,25.35,25.67]: P(punch(),t+.25,.28); P(boom(.7),t+.2,.12)
for i in range(4): P(popS(500+i*60),26.4+i*.04,.12)
P(whoosh(.45),26.85,.6); P(ding(),27.26,.17); P(ding(1650),27.34,.11)
for i in range(5): P(step(),27.7+i*.14,.35,.15*(-1)**i)
P(lp(noise(2.4),320)*env(int(2.4*SR),.2,.6),27.7,.5); P(sweep(260,620,.28),28.36,.1); P(step(),28.74,.7)
n=min(N,len(v)); out=F*.55; out[:n]+=v[:n]; out=np.clip(out,-1.4,1.4)
out/=max(1,np.abs(out).max()/.97); sf.write(sys.argv[2],out,SR)
