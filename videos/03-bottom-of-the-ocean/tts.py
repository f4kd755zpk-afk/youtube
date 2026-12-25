# Narration: script.json ([pause before, depth in feet, text]) -> build/voice.wav + cues.json. Unchanged lines are reused.
import json,hashlib,os,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
A=json.load(open("script.json"));k=None
def init():
    global k
    import onnxruntime as o;so=o.SessionOptions();so.intra_op_num_threads=1
    from kokoro_onnx import Kokoro
    k=Kokoro.from_session(o.InferenceSession("../../models/kokoro-v1.0.onnx",so,providers=["CPUExecutionProvider"]),"../../models/voices-v1.0.bin")
def say(t):
    f='build/line-'+hashlib.md5(t.encode()).hexdigest()[:12]+'.npy'
    if os.path.exists(f):return np.load(f)
    # short dramatic sentences are voiced one by one so the pauses are real
    P=[p.strip()+'.' for p in t.rstrip('.').split('.')] if t.startswith(("Three. Two","Volt's light starts")) else [t];o=[]
    for p in P:
        a,_=k.create(p,voice="af_heart",speed=1.0,lang="en-us");z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-400):z[-1]+1300].copy()
        a[:240]*=np.linspace(0,1,240);a[-1000:]*=np.linspace(1,0,1000);o+=[a,np.zeros(7200)]
    a=np.concatenate(o[:-1]);np.save(f,a);return a
if __name__=="__main__":
    with ProcessPoolExecutor(4,initializer=init) as p:R=iter(list(p.map(say,[l[2] for _,s in A for l in s])))
    o=[];t=0.;S=[]
    def pad(d):
        global t;n=int(d*24000);o.append(np.zeros(n));t+=n/24000
    pad(.3)
    for id,ls in A:
        L=[]
        for g,ft,x in ls:pad(g);a=next(R);L.append([t,t+len(a)/24000,x,ft]);o.append(a);t+=len(a)/24000;pad(.55)
        S.append(dict(id=id,lines=L));pad(.3)
    pad(2);sf.write("build/voice.wav",np.concatenate(o),24000);json.dump(dict(total=t,scenes=S),open("cues.json","w"))
    print("total %d:%04.1f"%(t//60,t%60));[print(s["id"],round(s["lines"][0][0],1),len(s["lines"])) for s in S]
