# python audio.py <id>: narration, sneaky music and effects for one Short -> build/<id>.wav, build/<id>.json
import json,sys,re,numpy as np,soundfile as sf
from numpy import pi
from kokoro_onnx import Kokoro
id=sys.argv[1];A=json.load(open("script.json"))[id];SR=48000;R=np.random.default_rng(4)
import onnxruntime as ort;so=ort.SessionOptions();so.intra_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession("../../models/kokoro-v1.0.onnx",so,providers=["CPUExecutionProvider"]),"../../models/voices-v1.0.bin")
WORDS=[("thirty-eight trillion","38 trillion"),("thirty trillion","30 trillion"),("eight legs","8 legs"),("four months","4 months"),("half a pound","1/2 pound")]
def cap(s):
    for a,b in WORDS:s=re.sub(a,b,s,flags=re.I)
    return s.upper()
PRE=dict(mites={4:.25,8:.35,9:.15},half={3:.35,6:.15},yellow={5:.15,8:.35})[id] # silence before a reveal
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
bpm,ch,beat=dict(mites=(98,[[33,52,57,60],[32,52,56,59],[29,53,57,60],[28,52,56,59]],1),half=(112,[[36,52,55,60],[31,50,55,59],[33,52,57,60],[29,53,57,60]],1),yellow=(108,[[36,52,55,60],[33,52,57,60],[29,53,57,60],[31,50,55,59]],1))[id]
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
for i,j in dict(mites=[(1,0),(4,1),(8,0),(9,1)],half=[(2,0),(3,1),(7,0)],yellow=[(2,1),(5,1),(6,1),(8,1)])[id]:add(fx,C(i,j)-.05,boom(),.85)
for i,j in dict(mites=[(5,1),(11,0)],half=[(8,0),(9,0)],yellow=[(1,0),(9,0)])[id]:add(fx,C(i,j),ping(),.12)
tick=lambda:nz(.03,2)[:1400]*np.exp(-sec(.03)[:1400]*160)
slide=lambda d:np.sin(2*pi*np.cumsum(np.linspace(520,90,len(sec(d))))/SR)*np.sin(pi*sec(d)/d)
def bub(d=.09,f=300):x=sec(d);return np.sin(2*pi*(f*x+f*9*x*x))*np.sin(pi*x/d)
def many(a,z,n,g,lo=220,hi=620):[add(fx,q,bub(R.uniform(.05,.12),R.uniform(lo,hi)),g*R.uniform(.4,1)) for q in R.uniform(a,z,n)]
if id=='mites':[add(fx,q,tick(),.45) for a,z in[(0,L[1]['e']),(C(4,1),L[6]['e'])] for q in np.arange(a,z,.13)]
if id=='half':many(C(2,0),L[2]['e'],40,.25);many(C(5,0),L[5]['e'],24,.25)
if id=='yellow':many(C(4,0),L[5]['e'],50,.25);add(fx,C(3,1),nz(.5,4)*np.exp(-sec(.5)*8),.6);[add(fx,C(i,1)+.1,bub(.3,120),.8) for i in(5,6)]
sf.write(f"build/{id}.wav",np.clip((v+m+fx*.5)*.6,-1,1),SR);print(id,round(t,1),[round(l['s'],1) for l in L])
