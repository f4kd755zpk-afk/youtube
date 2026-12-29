# Run in the video folder. script.json -> build/voice.wav + build/cues.json (scene, line, caption-chunk times).
# Each sentence is voiced on its own, so captions start exactly with it. gaps.json: "_voice","_speed", pause after a scene.
import json,os,numpy as np,soundfile as sf
KY=os.environ.get("NEO_LANG")=="ky";D="build/ky" if KY else "build" # ky: script.ky.json, best take per sentence in seeds.ky.json
GAP=json.load(open("gaps.json"));VO=GAP.get("_voice","am_michael");SP=GAP.get("_speed",1.02)
if KY:
    from vits_ky import say as vs,SR
    SD=json.load(open("seeds.ky.json")) if os.path.exists("seeds.ky.json") else {}
    say=lambda x:vs(x,GAP.get("_pace_ky",.9),SD.get(x,3))
else:
    from kokoro_onnx import Kokoro
    k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin");SR=24000
    say=lambda x:k.create(x,voice=VO,speed=SP,lang="en-us")[0]
# "_say"/"_say_ky" in gaps.json: spelling for the voice only, e.g. foreign names
SAY=GAP.get("_say_ky" if KY else "_say",{});say0=say
def say(x):
    for a,b in SAY.items(): x=x.replace(a,b)
    return say0(x)
t=.2;o=[np.zeros(int(t*SR))];S=[]
for sid,ch in json.load(open("script.ky.json" if KY else "script.json")):
    sents=[[]]
    for c in ch:
        sents[-1].append(c)
        if c[0][-1] in ".?!:": sents.append([])
    s0=t;C=[];sents=[s for s in sents if s]
    for q,s in enumerate(sents):
        x=" ".join(c[0] for c in s)
        a=say(x)
        z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-400):z[-1]+1500].copy();a[:300]*=np.linspace(0,1,300);a[-1200:]*=np.linspace(1,0,1200)
        d=len(a)/SR;w=np.cumsum([0]+[len(c[0])+2 for c in s])/sum(len(c[0])+2 for c in s)
        e=np.convolve(abs(a),np.ones(1200)/1200,"same");b=[0.]
        for x in w[1:-1]:
            i,j=int(max(b[-1]+.35,x*d-.3)*SR),int(min(d-.3,x*d+.3)*SR);b.append((i+int(np.argmin(e[i:j])))/SR if j>i else x*d)
        b.append(d);C+=[[t+b[i],t+b[i+1],c[1]] for i,c in enumerate(s)]
        g=int((.13 if q<len(sents)-1 else 0)*SR);o+=[a,np.zeros(g)];t+=(len(a)+g)/SR
    S.append(dict(id=sid,s=s0,e=t,ch=C));g=round(GAP.get(sid,.24)*SR);o.append(np.zeros(g));t+=g/SR
for i,s in enumerate(S): s["cut"]=0 if i==0 else s["s"]-.12
json.dump(dict(total=t,scenes=S),open(D+"/cues.json","w"))
v=np.concatenate(o);sf.write(D+"/voice.wav",v/abs(v).max()*.9,SR)
for s in S: print(s["id"],round(s["s"],2),round(s["e"]-s["s"],2),[round(c[0]-s["s"],2) for c in s["ch"]])
print("total",round(t,2))
