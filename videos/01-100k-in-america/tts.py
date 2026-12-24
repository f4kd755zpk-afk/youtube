import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin")
S=json.load(open("script.json"));SR=24000
out=[];t=0.6;cues=[];out.append(np.zeros(int(.6*SR)))
def pad(d):
    global t
    n=int(d*SR);out.append(np.zeros(n));t+=n/SR
for sid,lines in S:
    s0=t;L=[]
    for i,l in enumerate(lines):
        a,sr=k.create(l,voice="af_heart",speed=0.97,lang="en-us");assert sr==SR
        nz=np.where(abs(a)>.01)[0];a=a[max(0,nz[0]-600):nz[-1]+1800]
        f=np.linspace(0,1,500);a[:500]*=f;f2=np.linspace(1,0,1500);a[-1500:]*=f2
        L.append([t,t+len(a)/SR,l]);out.append(a);t+=len(a)/SR
        pad(1.1 if l=="Because there's a catch." else .28 if len(l)<22 else .42)
    pad(.7);cues.append(dict(id=sid,start=s0-.35,lines=L))
pad(12)
for i,c in enumerate(cues): c["end"]=cues[i+1]["start"] if i+1<len(cues) else t
cues[0]["start"]=0
json.dump(dict(total=t,scenes=cues),open("cues.json","w"))
a=np.concatenate(out);sf.write("build/voice.wav",a/abs(a).max()*.9,SR)
for c in cues: print(c["id"],round(c["start"],1),round(c["end"],1))
