import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin")
S=json.load(open("script.json"));SR=24000
# longer pauses after punchlines and questions
PAUSE={'And on his way home, the king with all that gold had to borrow money.': 0.7, 'Volt is joining the caravan.': 0.7, 'Most people would stop there.': 0.6, "Nobody ever saw him again. And that's how the assistant became the king.": 0.9, "Volt has planted a coin. We'll check on it later.": 0.8, "So that's twelve years of gold, on eighty camels.": 0.8, 'One part is hard to forget, though. Many of the people in that golden parade had no choice about being there.': 1.1, 'He says, how can I do that?': 0.8, 'Nobody lost. Whoever whispered that deserves a raise.': 0.8, "The gold is exactly the same. There's just too much of it.": 0.7, "You'd be angry. But your city is still there.": 0.7, "So something did break on that trip. It just wasn't Egypt.": 0.9, 'Online, you may hear that he borrowed all that gold to fix the price. The old writers give a simpler reason. He ran out.': 0.8, 'That still happens today. You can be rich, and have no cash.': 0.8, "How that website got the number is a mystery, because the method couldn't be found.": 0.7, 'Volt would like to put a price on it. Volt has been told no.': 0.9, "And Volt's coin? It didn't grow.": 0.9}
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
