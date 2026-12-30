# run in a video folder: script.json -> build/voice.wav + cues.json (start and end of every line)
import json,os,hashlib,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor as X
R="../../models/";SR=24000
def init():
    global k
    import onnxruntime as o;from kokoro_onnx import Kokoro
    s=o.SessionOptions();s.intra_op_num_threads=1;k=Kokoro.from_session(o.InferenceSession(R+"kokoro-v1.0.onnx",s,providers=["CPUExecutionProvider"]),R+"voices-v1.0.bin")
def say(l):
    f='build/voice_'+hashlib.md5(l.encode()).hexdigest()[:12]+'.npy'
    if os.path.exists(f): return np.load(f)
    a,_=k.create(l,voice="am_michael",speed=1.0,lang="en-us");z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-500):z[-1]+1500].astype(float);a[:300]*=np.linspace(0,1,300);a[-1200:]*=np.linspace(1,0,1200);np.save(f,a);return a
if __name__=="__main__":
    S=json.load(open("script.json"));os.makedirs("build",exist_ok=True)
    with X(4,initializer=init) as e: A=list(e.map(say,[s[3] if len(s)>3 else s[1] for s in S]))
    o=[np.zeros(SR//2)];t=.5;C=[]
    for s,a in zip(S,A):
        g=s[2] if len(s)>2 else .35;C.append(dict(id=s[0],s=t,e=t+len(a)/SR,text=s[1]));o+=[a,np.zeros(int(g*SR))];t+=len(a)/SR+int(g*SR)/SR
    o.append(np.zeros(16*SR));t+=16 # end screen
    v=np.concatenate(o);sf.write("build/voice.wav",v/abs(v).max()*.9,SR);json.dump(dict(total=t,lines=C),open("cues.json","w"),indent=0)
    print("total",round(t,1));print({c["id"]:round(c["s"],1) for c in C})
