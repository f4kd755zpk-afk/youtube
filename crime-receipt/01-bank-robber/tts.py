import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
R="../../models/";k=Kokoro(R+"kokoro-v1.0.onnx",R+"voices-v1.0.bin");SR=24000
V=sys.argv[1] if len(sys.argv)>1 else "am_michael";o=[np.zeros(int(.5*SR))];t=.5;C=[]
for l in json.load(open("hook.json")):
    a,_=k.create(l,voice=V,speed=1.0,lang="en-us");z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-500):z[-1]+1500];a[:300]*=np.linspace(0,1,300);a[-1200:]*=np.linspace(1,0,1200)
    C.append([t,t+len(a)/SR,l]);g=.75 if l=="He feels like a millionaire." else .8 if l=="He is not." or "cents" in l else .35
    o+=[a,np.zeros(int(g*SR))];t+=len(a)/SR+int(g*SR)/SR
o.append(np.zeros(int(1.8*SR)));t+=1.8;v=np.concatenate(o);sf.write("build/voice.wav",v/abs(v).max()*.9,SR);json.dump(dict(total=t,lines=C),open("cues.json","w"));print(round(t,1),[round(c[0],1) for c in C])
