# python tts.py (run in the video folder; optional gaps.json = pause after a scene). Narration -> build/voice.wav + build/cues.json (scene, line and caption-chunk times)
import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin");SR=24000
GAP=json.load(open("gaps.json"))
t=.25;o=[np.zeros(int(t*SR))];S=[]
for sid,ch in json.load(open("script.json")):
    a,_=k.create(" ".join(c[0] for c in ch),voice="am_michael",speed=1.02,lang="en-us")
    z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-400):z[-1]+1500].copy();a[:300]*=np.linspace(0,1,300);a[-1200:]*=np.linspace(1,0,1200)
    d=len(a)/SR;w=np.cumsum([0]+[len(c[0])+2 for c in ch])/sum(len(c[0])+2 for c in ch)
    # snap chunk borders to the quietest point nearby (pauses)
    e=np.convolve(abs(a),np.ones(1200)/1200,"same");b=[0.]
    for x in w[1:-1]:
        i,j=int(max(b[-1]+.35,x*d-.3)*SR),int(min(d-.3,x*d+.3)*SR);b.append((i+int(np.argmin(e[i:j])))/SR)
    b.append(d);g=round(GAP.get(sid,.3)*SR)
    S.append(dict(id=sid,s=t,e=t+d,ch=[[t+b[i],t+b[i+1],c[1]] for i,c in enumerate(ch)]))
    o+=[a,np.zeros(g)];t+=d+g/SR
for i,s in enumerate(S): s["cut"]=0 if i==0 else s["s"]-.12
json.dump(dict(total=t,scenes=S),open("build/cues.json","w"))
v=np.concatenate(o);sf.write("build/voice.wav",v/abs(v).max()*.9,SR)
for s in S: print(s["id"],round(s["s"],2),round(s["e"],2),[round(c[0]-s["s"],2) for c in s["ch"]])
print("total",round(t,2))
