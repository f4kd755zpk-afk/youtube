# Voices every line, writes build/voice.wav and cues.json (timing + mouth movement per frame)
import json,os,hashlib,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
M="../../models/";k=Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin");SR=24000
V=dict(eli=("am_puck",.93,1.0),cust=("af_sarah",1.05,1.0),junie=("af_bella",.86,1.2),mom=("af_kore",.97,1.0),dad=("am_fenrir",.98,.92),voss=("am_michael",.9,.93),walt=("am_onyx",.88,1.0),neigh=("am_echo",.9,.95),mov1=("am_eric",1.0,.88),fore=("am_adam",.95,.97),mov2=("am_liam",.92,.86),oka=("af_heart",.9,.94),drv=("am_adam",.98,.9),pem=("bf_emma",.98,1.0),clk=("bm_george",.95,1.0),gus=("bm_lewis",.92,1.0),doc=("bf_isabella",.95,1.0),sta=("am_michael",.84,.93),nico=("am_echo",1.0,1.05),ruth=("af_nova",.9,.9),bo=("am_onyx",.95,.84),bell=("bf_alice",.9,.97))
def say(r):
    v,sp,p=V[r[1]];f="build/tts/"+hashlib.md5(f"{r[2]}{V[r[1]]}".encode()).hexdigest()+".npy"
    if os.path.exists(f):return np.load(f)
    a,_=k.create(r[2],voice=v,speed=sp,lang="en-us")
    if p!=1:a=np.interp(np.arange(0,len(a)-1,p),np.arange(len(a)),a)
    nz=np.where(abs(a)>.01)[0];a=a[max(0,nz[0]-500):nz[-1]+1800].copy()
    a[:400]*=np.linspace(0,1,400);a[-1500:]*=np.linspace(1,0,1500)
    a=a*(.13/np.sqrt(np.mean(a[abs(a)>.02]**2)));np.save(f,a);return a
os.makedirs("build/tts",exist_ok=True)
L=json.load(open("lines.json"))
A=list(ThreadPoolExecutor(4).map(say,L))
t=.35;out=[np.zeros(int(t*SR))];cues=[]
for (i,w,x,p),a in zip(L,A):
    n=len(a)//800;m=[round(float(min(1,np.sqrt(np.mean(a[j*800:(j+1)*800]**2))/.17)),2) for j in range(n)]
    cues.append(dict(id=i,who=w,text=x,a=round(t,3),b=round(t+len(a)/SR,3),m=m));out+=[a,np.zeros(int(p*1.15*SR))];t+=(len(a)+int(p*1.15*SR))/SR
json.dump(dict(total=t,lines=cues),open("cues.json","w"));a=np.concatenate(out);sf.write("build/voice.wav",np.clip(a,-1,1),SR)
for c in cues:print(c["id"],c["a"],c["b"])
print(t)
