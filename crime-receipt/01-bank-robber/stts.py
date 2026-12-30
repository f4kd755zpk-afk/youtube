# shorts.json -> build/shortN.wav and build/shortN.json (line and caption times)
import json,re,numpy as np,soundfile as sf,tts
SR=24000;tts.init()
for n,L in json.load(open('shorts.json')).items():
    o=[np.zeros(int(.1*SR))];t=.1;C=[]
    for i,l in enumerate(L):
        a=tts.say(l[0]);d=len(a)/SR;g=l[1] if len(l)>1 else .22;ch=[]
        for s in re.findall(r'[^.?!,]+[.?!,]*',l[0]): # captions: at most 4 words, broken at punctuation
            w=s.split();k=max(1,-(-len(w)//4));z=-(-len(w)//k) if w else 1;ch+=[' '.join(w[j:j+z]) for j in range(0,len(w),z)]
        q=np.cumsum([0]+[len(x)+2 for x in ch]);q=q/q[-1]
        C.append(dict(id=f's{i}',s=t,e=t+d,ch=[[t+d*q[j],x] for j,x in enumerate(ch)]));o+=[a,np.zeros(int(g*SR))];t+=d+int(g*SR)/SR
    if n!='short1': o.append(np.zeros(int(.4*SR)));t+=.4
    v=np.concatenate(o);sf.write(f'build/{n}.wav',v/abs(v).max()*.9,SR)
    FX={'short1':{'s0':'alarm 0 .16','s1':'ding 60% .3','s3':'slam 60% .6','s5':'slam 45% .4,ding 45% .3','s7':'scratch 50% .3'},'short2':{'s0':'pop 60% .3','s1':'pop 30% .3','s2':'pop 50% .3','s3':'beep 60% .2,beep 85% .2','s4':'beep 5% .3,beep 40% .3,beep 75% .35,boom 1.75 .7','s6':'beep 60% .3','s8':'pop 20% .3'},'short3':{'s0':'slam .2 .3','s1':'ding 80% .3','s3':'ding 70% .3','s4':'slam 60% .6','s5':'slam 35% .4','s6':'ding 70% .3','s7':'slam 80% .4'}}[n]
    for c in C: c['fx']=FX.get(c['id'],'')
    json.dump(dict(total=t,lines=C),open(f'build/{n}.json','w'));print(n,round(t,1))
