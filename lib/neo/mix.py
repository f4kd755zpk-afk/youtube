# Shared score and mixdown: lyre over trap, ducked under the voice. See videos/04-heron-short/audio.py for use.
import json,os,numpy as np,soundfile as sf
from synth import *
DIR='build/ky' if os.environ.get('NEO_LANG')=='ky' else 'build'
class Mix:
    def __init__(s,root=62,bpm=140):
        s.D=json.load(open(DIR+'/cues.json'));s.S={q['id']:q for q in s.D['scenes']};s.ids=list(s.S);s.T=s.D['total'];s.n=int(s.T*SR)
        s.fx=np.zeros(s.n+SR*4);s.root=root;s.st=60/bpm/2
    def cut(s,k): return s.S[k]['cut']
    def C(s,k,i): return s.S[k]['ch'][i][0]
    def end(s,k): i=s.ids.index(k);return s.cut(s.ids[i+1]) if i+1<len(s.ids) else s.T
    def fxat(s,t,x,g=1.): add(s.fx,t,x,g)
    def music(s,en,stops=(),bump={}):
        # en: energy per scene 0 lyre, 1 +808, 2 +hats/clap, 3 full; bump: scene -> (time, energy)
        m=np.zeros(s.n+SR*4);r=s.root;sc=[r+k for k in(0,1,4,5,7,8,10,12)];pats=[[0,4,3,2,4,2,1,0],[0,4,5,4,3,2,1,2],[7,5,4,2,4,3,2,1],[0,2,4,7,5,4,2,1],[4,4,5,4,7,5,4,3],[0,0,4,3,2,3,1,0]]
        P={k:pluck(k) for k in sc+[k+12 for k in sc]};bass=[r-24,r-24,r-23,r-26];B={k:b808(k) for k in set(bass)};cp,ht,st=clap(),hat(),s.st
        for k in s.ids: d=s.end(k)-s.cut(k)+.25;x=X(d);add(m,s.cut(k),drone(r-24,d)*np.minimum(1,x/.12)*np.minimum(1,(d-x)/.2),.1)
        q=0
        while q*st<s.T-.7:
            t=q*st;k=[i for i in s.ids if s.cut(i)<=t+1e-3][-1];e=en.get(k,1);z=bump.get(k)
            if z and t>=z[0]: e=z[1]
            if not any(a<=t<b for a,b in stops):
                bar=q//8
                if q%2==0 or e>=2: add(m,t,P[sc[pats[(bar//2)%4 if bar%32<16 else 2+(bar//2)%4][(q//(1 if e>=2 else 2))%8]]+(12 if e>=3 and q%4==3 else 0)],.3)
                if e>=1 and q%16 in(0,6,11 if e>=3 else 6): add(m,t,B[bass[bar%4]],.42)
                if e>=2 and q%8==4: add(m,t,cp,.5)
                if e>=2:
                    roll=q%16==15
                    for i in range(3 if roll else 2 if e>=3 else 1): add(m,t+i*st/(3 if roll else 2),ht,.3)
            q+=1
        s.m=m[:s.n]
    def save(s,mdb=-15,md=.55,fd=.76):
        v,sr=sf.read(DIR+'/voice.wav');n=s.n;v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v,right=0)
        env=np.interp(np.arange(n)/SR,*zip(*sum([[(q['s']-.12,0),(q['s'],1),(q['e'],1),(q['e']+.2,0)] for q in s.D['scenes']],[])))
        m=s.m*rms(v[abs(v)>.02])*10**(mdb/20)/rms(s.m)*(1-md*env);fx=s.fx[:n]*(1-fd*env);fade=np.minimum(1,(s.T-np.arange(n)/SR)/.5)
        y=(v+(m+fx*.5)*fade)*.62;k=.6;y=np.where(abs(y)>k,np.sign(y)*(k+(.96-k)*np.tanh((abs(y)-k)/(.96-k))),y)
        sf.write(DIR+'/mix.wav',y,SR);print('limited share',float(np.mean(abs(y)>k)))
