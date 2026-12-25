# Narration: script.json -> build/voice.wav + cues.json. Scenes are voiced in parallel processes.
import json,hashlib,os,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
A=json.load(open("script.json"));k=None
def init():
    global k
    import onnxruntime as o;so=o.SessionOptions();so.intra_op_num_threads=1
    from kokoro_onnx import Kokoro
    k=Kokoro.from_session(o.InferenceSession("../../models/kokoro-v1.0.onnx",so,providers=["CPUExecutionProvider"]),"../../models/voices-v1.0.bin")
def say(t):
    f='build/line-'+hashlib.md5(t.encode()).hexdigest()[:12]+'.npy'  # unchanged lines are reused
    if os.path.exists(f):return np.load(f)
    a,_=k.create(t,voice="af_heart",speed=1.04,lang="en-us");z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-400):z[-1]+1300].copy()
    a[:240]*=np.linspace(0,1,240);a[-1000:]*=np.linspace(1,0,1000);np.save(f,a);return a
if __name__=="__main__":
    with ProcessPoolExecutor(4,initializer=init) as p:R=iter(list(p.map(say,[l for _,s in A for l in s])))
    o=[np.zeros(7200)];t=.3;S=[]
    def pad(d):
        global t;o.append(np.zeros(int(d*24000)));t+=int(d*24000)/24000
    for n,(id,ls) in enumerate(A):
        s=t;L=[]
        for i,l in enumerate(ls):
            a=next(R)
            if l.startswith("Lesson"):pad(.5)
            L.append([t,t+len(a)/24000,l]);o.append(a);t+=len(a)/24000;pad(.36)
        pad(1.7 if n<len(A)-1 else 2.2);S.append(dict(id=id,start=s,lines=L))
    sf.write("build/voice.wav",np.concatenate(o),24000);json.dump(dict(total=t,scenes=S),open("cues.json","w"))
    print("total %d:%04.1f"%(t//60,t%60));[print(s["id"],"%d:%02d"%(s["start"]//60,s["start"]%60),len(s["lines"])) for s in S]
