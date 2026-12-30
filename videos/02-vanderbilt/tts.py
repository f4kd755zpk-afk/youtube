import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin")
S=json.load(open("script.json"));SR=24000
# longer pauses after punchlines and questions
PAUSE={"So who spent it?":.9,"The joke didn't last. The name did.":.8,"The palaces came later. Remember that.":.9,"But look at what the Commodore did. He kept the pile in one piece.":.7,"From here on, everybody spends.":.9,"Unless somebody bakes another pizza. And the Vanderbilts had stopped baking.":.8,"Volt would like to know if she's single.":.7,"That's the palace from the beginning of this story.":.7,"Volt opens doors for an hour. He's still looking for the kitchen. There are three.":.8,"A palace sends you a bill every day.":.9,"One of them was a baby named Gloria.":.8,"Harold died two weeks after that.":.9,"So was there nothing left?":.6,"And one palace is still in the family.":.7}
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
        pad(PAUSE.get(l,.3 if len(l)<22 else .42))
    pad(.7);cues.append(dict(id=sid,start=s0-.35,lines=L))
pad(12)
for i,c in enumerate(cues): c["end"]=cues[i+1]["start"] if i+1<len(cues) else t
cues[0]["start"]=0
json.dump(dict(total=t,scenes=cues),open("cues.json","w"))
a=np.concatenate(out);sf.write("build/voice.wav",a/abs(a).max()*.9,SR)
for c in cues: print(c["id"],round(c["start"],1),round(c["end"],1))
