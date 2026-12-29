# Run in the video folder with models/ky-venv/bin/python: reads each Kyrgyz sentence in several takes, transcribes them and
# keeps the take that is understood best -> seeds.ky.json. Args: seeds, e.g. "3 5 8"; sentences already near-perfect are skipped.
import json,sys,os,re,glob,torch,numpy as np,multiprocessing as mp
def init():
    global v,rec
    torch.set_num_threads(1);sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import vits_ky as v,sherpa_onnx
    d=glob.glob('../../models/sherpa-onnx-omni*')[0];rec=sherpa_onnx.OfflineRecognizer.from_omnilingual_asr_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=1)
norm=lambda s:re.sub(r'[^а-яөүңё]','',s.lower())
def cer(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a):
        q=[i+1]
        for j,y in enumerate(b): q.append(min(p[j+1]+1,q[j]+1,p[j]+(x!=y)))
        p=q
    return p[-1]/max(1,len(a))
def job(z):
    t,sd=z;a=v.say(t,PACE,sd);s=rec.create_stream();z=np.zeros(v.SR//2,'float32');s.accept_waveform(v.SR,np.concatenate([z,a,z]));rec.decode_stream(s);return t,sd,cer(norm(t),norm(s.result.text)),s.result.text
PACE=json.load(open('gaps.json')).get('_pace_ky',.9)
if __name__=='__main__':
    T=[];G=json.load(open('gaps.json')).get('_say_ky',{})
    for _,ch in json.load(open('script.ky.json')):
        c=[]
        for x,_ in ch:
            for p,q in G.items(): x=x.replace(p,q)
            c.append(x)
            if x[-1] in '.?!:': T.append(' '.join(c));c=[]
        if c: T.append(' '.join(c))
    B=json.load(open('build/ky/pick.json')) if os.path.exists('build/ky/pick.json') else {}
    J=[(t,int(s)) for t in dict.fromkeys(T) for s in sys.argv[1:] if B.get(t,[0,9])[1]>.06]
    with mp.get_context('spawn').Pool(4,init) as p:
        for t,s,e,x in p.imap_unordered(job,J):
            if e<B.get(t,[0,9])[1]: B[t]=[s,e,x]
    json.dump(B,open('build/ky/pick.json','w'),ensure_ascii=False,indent=0);json.dump({t:B[t][0] for t in dict.fromkeys(T)},open('seeds.ky.json','w'),ensure_ascii=False,indent=0)
    for t in dict.fromkeys(T): print(f'{B[t][1]:.2f}',t,'' if B[t][1]<.1 else '-> '+B[t][2])
