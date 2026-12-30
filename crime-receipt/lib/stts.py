# shorts.json -> build/shortN.wav and build/shortN.json (line and caption times)
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import json,re,numpy as np,soundfile as sf,tts
SR=24000;tts.init()
for n,L in json.load(open('shorts.json')).items():
    o=[np.zeros(int(.1*SR))];t=.1;C=[]
    for i,l in enumerate(L):
        a=tts.say(l[2] if len(l)>2 else l[0]);d=len(a)/SR;g=l[1] if len(l)>1 else .22;ch=[]
        for s in re.findall(r'[^.?!,]+[.?!,]*',l[0]): # captions: at most 4 words, broken at punctuation
            w=s.split();k=max(1,-(-len(w)//4));z=-(-len(w)//k) if w else 1;ch+=[' '.join(w[j:j+z]) for j in range(0,len(w),z)]
        q=np.cumsum([0]+[len(x)+2 for x in ch]);q=q/q[-1]
        C.append(dict(id=f's{i}',s=t,e=t+d,ch=[[t+d*q[j],x] for j,x in enumerate(ch)]));o+=[a,np.zeros(int(g*SR))];t+=d+int(g*SR)/SR
    if n!='short1': o.append(np.zeros(int(.4*SR)));t+=.4
    v=np.concatenate(o);sf.write(f'build/{n}.wav',v/abs(v).max()*.9,SR)
    FX=json.load(open('sfx.json'))['shorts'].get(n,{})
    for c in C: c['fx']=FX.get(c['id'],'')
    json.dump(dict(total=t,lines=C),open(f'build/{n}.json','w'));print(n,round(t,1))
