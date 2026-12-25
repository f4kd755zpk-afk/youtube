# python audio.py <id>: narration, music and effects for one Short -> build/<id>.wav, build/<id>.json
import json,sys,re,numpy as np,soundfile as sf
from numpy import pi
from kokoro_onnx import Kokoro
id=sys.argv[1];A=json.load(open("script.json"))[id];SR=48000;R=np.random.default_rng(4)
import onnxruntime as ort;so=ort.SessionOptions();so.intra_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession("../../models/kokoro-v1.0.onnx",so,providers=["CPUExecutionProvider"]),"../../models/voices-v1.0.bin")
WORDS=[("thirteen twenty-four","1324"),("nineteen seventy-three","1973"),("one hundred million dollars","$100 million"),("one hundred and twenty","120"),("one hundred dollars","$100"),("two hundred and fifty","250"),("seven hundred","700"),("one dollar","$1"),("twelve years","12 years"),("at seven","at 7"),("at twenty","at 20")]
def cap(s):
    for a,b in WORDS:s=re.sub(a,b,s,flags=re.I)
    return s.upper()
o=[np.zeros(2400)];t=.1;L=[]
for ln in A:
    C=[]
    for j,s in enumerate(ln):
        a,_=k.create(s,voice="af_heart",speed=1.09,lang="en-us");z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-300):z[-1]+900].copy();a[:200]*=np.linspace(0,1,200);a[-800:]*=np.linspace(1,0,800)
        g=.24 if j==len(ln)-1 else .08;C.append([t,t+len(a)/24000,cap(s)]);o+=[a,np.zeros(int(g*24000))];t+=len(a)/24000+int(g*24000)/24000
    L.append(dict(s=C[0][0],e=C[-1][1],ch=C))
o.append(np.zeros(24000));t+=1.0;v=np.concatenate(o);N=int(t*SR);T=np.arange(N)/SR;v=np.interp(T,np.arange(len(v))/24000,v);v/=abs(v).max();json.dump(dict(total=t,lines=L),open(f"build/{id}.json","w"))
hz=lambda n:440*2**((n-69)/12);sec=lambda d:np.arange(int(d*SR))/SR
def add(B,at,x,g):i=max(0,int(at*SR));x=x[:max(0,len(B)-i)];B[i:i+len(x)]+=g*x
nz=lambda d,w:np.convolve(R.standard_normal(int(d*SR)),np.ones(w)/w,'same')*np.sqrt(w)/3
bpm,ch,pat,hand=dict(musa=(108,[[50,62,66,69],[50,63,67,70],[50,62,66,69],[48,60,63,67]],[1,3,2,1,2,3,2,1],1),walker=(108,[[41,60,65,69],[48,60,64,67],[46,58,62,65],[48,60,64,67]],[1,3,2,3,1,2,3,2],0),vand=(104,[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]],[1,2,3,3,2,1,2,3],0))[id]
m=np.zeros(N);b=60/bpm;x=sec(.35);KICK=np.sin(2*pi*(46*x+3.4*(1-np.exp(-x*30))))*np.exp(-x*12);DRUM=np.sin(2*pi*(170*x+3*(1-np.exp(-x*25))))*np.exp(-x*18);HAT=nz(.05,2)*np.exp(-sec(.05)*80);y=sec(.7);q=0
pl=lambda f:sum(np.sin(2*pi*f*h*y)*np.exp(-y*(5+3*h))/h for h in(1,2,3,4))*np.minimum(1,y/.004)
while q*b/2<t:
    at=q*b/2;c=ch[(q//8)%4]
    if q%4==0:add(m,at,pl(hz(c[0]-12)),.7)
    add(m,at,pl(hz(c[pat[q%8]]+12)),.2)
    if hand and q%8 in(0,3,6):add(m,at,DRUM,.45)
    if not hand:
        if q%4==0:add(m,at,KICK,.7)
        if q%2:add(m,at,HAT,.25)
    q+=1
sp=np.interp(T,*zip(*sum([[(l['s']-.12,0),(l['s'],1),(l['e'],1),(l['e']+.2,0)] for l in L],[])));rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14.5/20)/rms(m)*(1-.4*sp)*np.minimum(1,(t-T)/.4)
def boom(d=1.4):x=sec(d);return np.sin(2*pi*(38*x+7*(1-np.exp(-x*9))))*np.exp(-x*2.8)
def whoosh(d=.35):x=sec(d);return nz(d,14)[:len(x)]*np.sin(pi*x/d)**2
def ding():x=sec(.8);return sum(np.sin(2*pi*f*x) for f in(1318,1976))*np.exp(-x*7)/2*np.minimum(1,x/.003)
fx=np.zeros(N);C=lambda i,j:L[i]['ch'][j][0]
add(fx,0,boom(),.6)
for l in L[1:]:add(fx,l['s']-.1,whoosh(),.4)
for i,j in dict(musa=[(0,1),(6,1),(8,1)],walker=[(0,1),(8,1)],vand=[(0,1),(8,1),(9,1)])[id]:add(fx,C(i,j),boom(),.75)
for i,j in dict(musa=[(2,0),(4,0),(4,1),(6,0)],walker=[(4,0),(6,1),(8,0)],vand=[(1,0),(3,1),(4,0)])[id]:
    for n in range(5):add(fx,C(i,j)+.15+n*.08,ding(),.08)
sf.write(f"build/{id}.wav",np.clip((v+m+fx*.5)*.6,-1,1),SR);print(id,round(t,1),[round(l['s'],1) for l in L])
