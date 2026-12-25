# Narration (Kokoro), original synthesized music and sound effects -> build/mix.wav, build/cues.json
import json,numpy as np,soundfile as sf
from numpy import pi
from kokoro_onnx import Kokoro
SR=48000;A=json.load(open("script.json"));k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin")
GAP={0:.3,2:.3,3:.35,4:.55,6:.5,7:.6,8:.9}  # pause after a line, seconds
o=[np.zeros(2400)];t=.1;L=[]
for n,ln in enumerate(A):
    C=[];s=t
    for j,(say,cap) in enumerate(ln):  # each phrase is voiced on its own so captions and cuts land exactly
        a,_=k.create(say,voice="af_heart",speed=1.1,lang="en-us")
        z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-300):z[-1]+900];a[:200]*=np.linspace(0,1,200);a[-800:]*=np.linspace(1,0,800)
        g=GAP.get(n,.2) if j==len(ln)-1 else .06
        d=len(a)/24000;C.append([t,t+d,cap]);o+=[a,np.zeros(int(g*24000))];t+=d+int(g*24000)/24000
    L.append(dict(s=s,e=C[-1][1],ch=C))
o.append(np.zeros(16800));t+=.7
v=np.concatenate(o);N=int(t*SR);T=np.arange(N)/SR;v=np.interp(T,np.arange(len(v))/24000,v);v/=abs(v).max()
json.dump(dict(total=t,lines=L),open("build/cues.json","w"))
S=lambda i,j=0:L[i]['ch'][j][0]
R=np.random.default_rng(3);hz=lambda n:440*2**((n-69)/12)
def add(B,at,x,g):
    i=max(0,int(at*SR));x=x[:max(0,len(B)-i)];B[i:i+len(x)]+=g*x
sec=lambda d:np.arange(int(d*SR))/SR
def noise(d,w):return np.convolve(R.standard_normal(int(d*SR)),np.ones(w)/w,'same')*np.sqrt(w)/3
def boom(d=1.6):x=sec(d);return np.sin(2*pi*(38*x+7*(1-np.exp(-x*9))))*np.exp(-x*2.6)+.25*noise(d,60)[:len(x)]*np.exp(-x*9)
def whoosh(d=.6):x=sec(d);return noise(d,14)[:len(x)]*np.sin(pi*x/d)**2
def riser(d):
    x=sec(d);p=(x/d);f=90*2**(p*3);ph=2*pi*np.cumsum(f)/SR
    return (np.sin(ph)*.35+.2*np.sin(2.01*ph)+.5*noise(d,10)[:len(x)]*p)*p**1.6*np.minimum(1,(d-x)/.03)
def zap(d=.35):x=sec(d);return np.sign(np.sin(2*pi*(90+40*np.sin(x*170))*x))*.3*np.exp(-x*9)*(R.random(len(x))>.35)+.5*noise(d,3)[:len(x)]*np.exp(-x*16)
def pop():x=sec(.13);return np.sin(2*pi*(420*x+630*x*x))*np.exp(-x*32)
def ding():x=sec(.8);return sum(np.sin(2*pi*f*x) for f in(1318,1976))*np.exp(-x*7)/2*np.minimum(1,x/.003)
# music: 128 bpm, minor, driving bass; drops out before each reveal
m=np.zeros(N+SR*4);b=60/128;ch=[[45,57,60,64],[41,53,57,60],[48,55,60,64],[43,55,59,62]];q=0
x=sec(.5);kk=np.sin(2*pi*(46*x+4*(1-np.exp(-x*30))))*np.exp(-x*11);hh=noise(.06,2)*np.exp(-sec(.06)*70)
x2=sec(.26);pl=lambda f:(np.sin(2*pi*f*x2)+.4*np.sin(4*pi*f*x2)+.2*np.sin(6*pi*f*x2))*np.exp(-x2*9)*np.minimum(1,x2/.003)
while q*b/4<t:
    at=q*b/4;c=ch[(q//16)%4];hot=S(3)<at<S(7) or S(8)<at<S(9)
    if q%2==0:add(m,at,pl(hz(c[0]-12+(12 if q%8==6 else 0))),.55 if hot else .35)
    if hot or q%2==0:add(m,at,pl(hz(c[1+[0,1,2,1][q%4]]+12)),.22 if hot else .15)
    if q%4==0:add(m,at,kk,.95 if hot else .45)
    if hot and q%4==2:add(m,at,hh,.5)
    q+=1
m=m[:N];g=np.ones(N)
for a,z in((S(3,0)+.0,L[3]['e']+.1),(S(7)-.35,S(8)),(S(9)-.3,S(9)+.1)):g[(T>a)&(T<z)]=.12
w=int(.08*SR);g=np.convolve(g,np.ones(w)/w,'same')
sp=np.interp(T,*zip(*sum([[(a-.12,0),(a,1),(e,1),(e+.2,0)] for l in L for a,e,_ in [(l['s'],l['e'],0)]],[])))
m*=g*(1-.4*sp)*np.minimum(1,(t-T)/.4)
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14/20)/rms(m)
fx=np.zeros(N)
add(fx,0,boom(),.6);add(fx,0,riser(S(1)-.1),.3)
for l in(1,9):add(fx,S(l)-.25,whoosh(.5),.6);add(fx,S(l),pop(),.3)
for i in range(10):add(fx,S(1)+.1+i*.07,pop(),.16)
add(fx,S(1,1),ding(),.12);add(fx,S(2)-.1,whoosh(.4),.5);add(fx,S(2)+.35,boom(.7),.35)
add(fx,S(3),riser(S(4)-S(3)-.05),.55);[add(fx,S(3)+d,zap(),.3) for d in(.2,.6,1.0,1.3)]
add(fx,S(4)-.05,boom(),.8);[add(fx,S(4,j)+.15,whoosh(.45),.6) for j in(0,1,2)];add(fx,S(4,2)+.9,boom(1),.5)
add(fx,S(5),riser(S(6)-S(5)),.45);add(fx,S(5,1),whoosh(1),.7);add(fx,S(6)+.4,whoosh(.5),.6);add(fx,S(6,1),boom(),.6)
add(fx,S(7,1)+.1,boom(2),.95);add(fx,S(8),riser(L[8]['e']+.25-S(8)),.4);add(fx,L[8]['e']+.25,boom(),.8);add(fx,S(9,1)+.1,ding(),.14);add(fx,S(10),pop(),.3)
sf.write("build/mix.wav",np.clip((v+m+fx*.55)*.62,-1,1),SR);sf.write("build/voice.wav",v,SR)
print(round(t,2));[print(i,[round(c[0],2) for c in l['ch']],l['ch'][0][2]) for i,l in enumerate(L)]
