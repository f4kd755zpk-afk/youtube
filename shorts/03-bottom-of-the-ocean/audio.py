# python audio.py <id>: narration, dark underwater music and effects for one Short -> build/<id>.wav, build/<id>.json
import json,sys,re,numpy as np,soundfile as sf
from numpy import pi
from kokoro_onnx import Kokoro
id=sys.argv[1];A=json.load(open("script.json"))[id];SR=48000;R=np.random.default_rng(4)
import onnxruntime as ort;so=ort.SessionOptions();so.intra_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession("../../models/kokoro-v1.0.onnx",so,providers=["CPUExecutionProvider"]),"../../models/voices-v1.0.bin")
WORDS=[("twelve thousand five hundred","12,500"),("one thousand and ninety","1,090"),("nineteen twelve","1912"),("nineteen sixty","1960"),("fifteen hundred","1,500"),("five thousand","5,000"),("two thousand","2,000"),("a thousand times","1,000 times")]
def cap(s):
    for a,b in WORDS:s=re.sub(a,b,s,flags=re.I)
    return s.upper()
PRE=dict(dragon={5:.35,8:.1},titanic={4:.25,5:.6,8:.3},bag={5:.2,7:.6})[id] # silence before a reveal
o=[np.zeros(2400)];t=.1;L=[]
for i,ln in enumerate(A):
    p=int(PRE.get(i,0)*24000);o.append(np.zeros(p));t+=p/24000;C=[]
    for j,s in enumerate(ln):
        a,_=k.create(s,voice="af_heart",speed=1.07,lang="en-us");z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-300):z[-1]+900].copy();a[:200]*=np.linspace(0,1,200);a[-800:]*=np.linspace(1,0,800)
        g=int((.26 if j==len(ln)-1 else .1)*24000);C.append([t,t+len(a)/24000,cap(s)]);o+=[a,np.zeros(g)];t+=(len(a)+g)/24000
    L.append(dict(s=C[0][0],e=C[-1][1],ch=C))
o.append(np.zeros(24000));t+=1.;v=np.concatenate(o);N=int(t*SR);T=np.arange(N)/SR;v=np.interp(T,np.arange(len(v))/24000,v);v/=abs(v).max();json.dump(dict(total=t,lines=L),open(f"build/{id}.json","w"))
hz=lambda n:440*2**((n-69)/12);sec=lambda d:np.arange(int(d*SR))/SR
def add(B,at,x,g):i=max(0,int(at*SR));x=x[:max(0,len(B)-i)];B[i:i+len(x)]+=g*x
nz=lambda d,w:np.convolve(R.standard_normal(int(d*SR)),np.ones(w)/w,'same')*np.sqrt(w)/3
def pad(ns,d):x=sec(d+1);return sum(np.sin(2*pi*hz(n)*q*x)+.25*np.sin(4*pi*hz(n)*q*x) for n in ns for q in(.997,1.003))/len(ns)/2*np.minimum(1,x/.9)*np.minimum(1,(x[-1]-x)/.9)
def bell(n):x=sec(1.6);return(np.sin(2*pi*hz(n)*x)+.3*np.sin(2*pi*hz(n)*2.76*x)*np.exp(-x*5))*np.exp(-x*2.8)*np.minimum(1,x/.004)
x=sec(.35);KICK=np.sin(2*pi*(44*x+3.2*(1-np.exp(-x*28))))*np.exp(-x*11)
bpm,ch,beat=dict(dragon=(112,[[38,53,57,62],[34,53,58,62],[36,51,55,60],[33,52,57,61]],1),titanic=(72,[[33,52,57,60],[29,53,57,60],[36,52,55,60],[31,50,55,59]],0),bag=(92,[[31,50,55,58],[27,51,55,58],[34,50,53,58],[29,48,53,56]],1))[id]
m=np.zeros(N);b=60/bpm;q=0
while q*b/2<t:
    at=q*b/2;c=ch[(q//8)%4]
    if q%8==0:add(m,at,pad(c[1:],b*4),.5);add(m,at,pad([c[0]],b*4),.6)
    if q%8 in((0,3,5) if beat else (0,4)):add(m,at,bell(c[1+q%3]+12),.16)
    if beat and q%4 in(0,1):add(m,at,KICK,.55 if q%4==0 else .33)
    q+=1
g=np.ones(N);w=int(.2*SR)
for i in PRE:
    if PRE[i]>.3:g[(T>L[i-1]['e']+.1)&(T<L[i]['s'])]=.05
if id=='titanic':g[(T>L[8]['s'])&(T<L[8]['e'])]=.35
g=np.convolve(g,np.ones(w)/w,'same')
sp=np.interp(T,*zip(*sum([[(l['s']-.12,0),(l['s'],1),(l['e'],1),(l['e']+.2,0)] for l in L],[])));rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14/20)/rms(m)*(1-.4*sp)*g*np.minimum(1,(t-T)/.4)
rum=np.convolve(R.standard_normal(N),np.ones(400)/400,'same');m+=rum/rms(rum)*vr*.06*g
def boom(d=1.5):x=sec(d);return np.sin(2*pi*(37*x+7*(1-np.exp(-x*9))))*np.exp(-x*2.6)
def whoosh(d=.4):x=sec(d);return nz(d,16)[:len(x)]*np.sin(pi*x/d)**2
def ping():x=sec(1.6);return np.sin(2*pi*1080*x)*np.exp(-x*3)*np.minimum(1,x/.005)
def snap():x=sec(.16);return nz(.16,2)[:len(x)]*np.exp(-x*45)+np.sin(2*pi*130*x)*np.exp(-x*30)
fx=np.zeros(N);C=lambda i,j:L[i]['ch'][j][0]
add(fx,0,boom(),.7)
for l in L[1:]:add(fx,l['s']-.12,whoosh(),.35)
for i,j in dict(dragon=[(0,1),(4,1),(5,0),(8,1)],titanic=[(5,0)],bag=[(0,1),(3,1),(7,0)])[id]:add(fx,C(i,j)-.05,boom(),.85)
for i in dict(dragon=[1],titanic=[0,1,4],bag=[0,5])[id]:add(fx,C(i,0),ping(),.12)
if id=='dragon':add(fx,C(3,2)-.02,snap(),1);[add(fx,C(8,1)+d,whoosh(.5),.6) for d in(0,.25)]
if id=='bag':add(fx,C(3,1)+.25,snap(),.8)
sf.write(f"build/{id}.wav",np.clip((v+m+fx*.5)*.6,-1,1),SR);print(id,round(t,1),[round(l['s'],1) for l in L])
