# Lyre over a trap beat + effects + narration -> build/mix.wav
import sys,json,numpy as np,soundfile as sf
sys.path.insert(0,'../../lib/neo');from synth import *
D=json.load(open('build/cues.json'));S={s['id']:s for s in D['scenes']};n=int(D['total']*SR);ids=list(S)
cut=lambda k:S[k]['cut'];C=lambda k,i:S[k]['ch'][i][0];end=lambda k:cut(ids[ids.index(k)+1]) if k!=ids[-1] else D['total']
v,sr=sf.read('build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v,right=0)
m=np.zeros(n+SR*4);st=60/140/2;hit=C('death',4)-.1  # step = eighth at 140 bpm
# energy: 0 lyre only, 1 + 808, 2 + hats and clap, 3 full; stops leave the punchline alone
en=dict(hook=2,name=2,crown=1,bath=1,street=3,lever=1,ship=2,rome=0,old=0,stones=3,claw=3,how=1,ray=2,rope=2,party=2,fall=3,death=0,fumble=0,grave=1,forgot=0,cicero=2,book=1,end=2)
stops=[(C('hook',2),C('hook',2)+.8),(C('bath',2)+.5,C('bath',2)+1.2),(C('lever',3)+.3,end('lever')),(C('ship',3)-.1,C('ship',3)+.25),(C('ray',1)-.1,C('ray',1)+.8),(C('rope',1),C('rope',2)),(hit,cut('fumble')+.3),(C('cicero',0),C('cicero',1)),(C('end',2)-.15,C('end',2)+.1)]
sc=[62,63,66,67,69,70,72,74];pat=[[0,4,3,2,4,2,1,0],[0,4,5,4,3,2,1,2],[7,5,4,2,4,3,2,1],[0,2,4,7,5,4,2,1]]
P={k:pluck(k) for k in sc+[k+12 for k in sc]};bass=[38,38,39,36];B8={k:b808(k) for k in set(bass)};cp,ht=clap(),hat()
for k in ids:
    a,b=cut(k),min(end(k),hit) if k=='death' else end(k);d=b-a+.25;x=X(d);add(m,a,drone(38,d)*np.minimum(1,x/.12)*np.minimum(1,(d-x)/.2),.1)
q=0
while q*st<D['total']-.7:
    t=q*st;k=[i for i in ids if cut(i)<=t+1e-3][-1];e=en[k];q8=q%8;br=(q//8)%4
    if k=='old' and t>C('old',2)+.25: e=3
    if k=='end' and t>C('end',2): e=3
    if not any(a<=t<b for a,b in stops):
        if q%2==0 or e>=2: add(m,t,P[sc[pat[(q//16)%4][(q//(1 if e>=2 else 2))%8]]+(12 if e>=3 and q%4==3 else 0)],.3)
        if e>=1 and q%16 in(0,6,11 if e>=3 else 6): add(m,t,B8[bass[br]],.42)
        if e>=2 and q8==4: add(m,t,cp,.5)
        if e>=2:
            for z in range(3 if (q%16==15) else 2 if e>=3 else 1): add(m,t+z*st/(3 if q%16==15 else 2),ht,.3)
    q+=1
m=m[:n];env=np.interp(np.arange(n)/SR,*zip(*sum([[(c[0]-.1,0),(c[0],1),(c[1],1),(c[1]+.12,0)] for s in D['scenes'] for c in [[a[0],a[1]] for a in s['ch']]],[]))) if 0 else np.interp(np.arange(n)/SR,*zip(*sum([[(s['s']-.12,0),(s['s'],1),(s['e'],1),(s['e']+.2,0)] for s in D['scenes']],[])))
fx=np.zeros(n+SR*3);A=lambda t,x,g=1.: add(fx,t,x,g)
for k in ids[1:]:
    if k not in('grave','fumble'): A(cut(k)-.2,whoosh(),.4)
for s in D['scenes']:
    for c in s['ch']: A(c[0]-.02,scratch(),.13)
A(0,sea(end('hook')),.4);A(C('hook',2)+.32,boom(),.9);A(C('hook',2)+.32,creak(),.3);A(C('hook',2)+.6,pop(),.35)
A(C('name',1)-.1,pop(480),.3);A(C('name',2)+.45,whoosh(.3),.5);A(C('name',2)+.78,boom(1.),.7);A(C('name',2)+.8,ding(86),.18)
A(C('crown',0)+1.55,boom(),.7);A(C('crown',2),pop(300),.35);A(C('crown',2)+.2,scratch(.3),.4)
A(C('bath',0)+.2,splash(.8),.25);A(C('bath',1),splash(1.1),.3);A(C('bath',2)+.75,ding(86),.25);A(C('bath',2)+.93,pop(420),.4)
t=C('street',0)
while t<end('street')-.1: A(t,march(),.6);t+=.285
A(C('street',2)+.55,ding(81),.25);A(C('street',2)+.55,crowd(),.5);A(C('street',3),boom(1.),.6)
A(C('lever',1),pop(300),.3);A(C('lever',2)+.05,creak(1.2),.5);A(C('lever',3),whoosh(.3),.4);A(C('lever',3)+.6,rip(),.45)
for i in range(5): A(cut('ship')+.2+i*.85,creak(),.28)
A(C('ship',1),pop(),.3);A(C('ship',2),ding(79),.2);A(C('ship',3),boom(1.2),.8)
for i in range(6): A(cut('rome')+i*.29,march(.16),1.4)
A(cut('rome')+.15,boom(),.7);A(C('old',0)+.7,pop(300),.4);A(C('old',2)+.28,boom(1.8),1.);A(C('old',2)+.05,whoosh(.3),.6)
s0=cut('stones')
for i in range(3):
    a=s0+(i+.1)/.95
    if a<end('stones')-.2: A(a,whoosh(.45),.8)
    if s0+(i-1+.78)/.95>s0: A(s0+(i-1+.78)/.95,boom(1.),1.);A(s0+(i-1+.78)/.95,splash(.8),.5)
A(cut('claw'),sea(end('claw')-cut('claw')),.4);A(C('claw',1)+.35,ding(60,.6),.35);A(C('claw',2),creak(1.2),.5);A(C('claw',3)+.45,whoosh(.45),.7);A(C('claw',3)+.88,splash(1.5),1.);A(C('claw',3)+.88,boom(),.9)
for i in range(4): A(C('how',1)+i*.16,pop(330+i*50),.28)
A(C('how',3)-.1,ding(88,.5),.2);A(C('how',3)+.02,ding(93,.8),.2)
A(cut('ray')+.25,np.sin(2*pi*(300*X(1.6)+260*X(1.6)**2))*.3*np.minimum(1,(1.6-X(1.6))/.2),.35);A(cut('ray')+.7,fire(1.2),.6);A(C('ray',1)+.02,rip(),.7);A(C('ray',1)+.15,boom(1.),.8)
A(cut('rope'),noise(C('rope',1)-cut('rope'),3)*.3,.28);A(C('rope',0)+.5,boom(1.),.7);A(C('rope',1)+.15,whoosh(.3),.5);A(C('rope',1)+.5,pop(700),.4)
for i in range(12): A(C('rope',2)+.1+i*.1,march(.1),.9)
t=cut('party')
while t<C('party',1)-.2: A(t,tick(1600 if int(t*4)%2 else 2100),.4);t+=.25
A(C('party',1),crowd(2.),.8);A(C('party',1)+.75,horn(.35),.16)
for i in range(3): A(C('party',2)+i*.65,noise(.5,30)*np.sin(pi*X(.5)/.5)*(np.sin(2*pi*28*X(.5))>0)*.5,.35)
A(cut('fall'),fire(end('fall')-cut('fall')),.5);A(cut('fall')+.2,boom(2.),1.);A(cut('fall')+.4,crowd(1.6),.6)
for i in range(3): A(C('death',2)-.1+i*.3,march(.16),1.4)
A(hit-.05,whoosh(.35),1.);A(hit+.12,boom(2.2),1.1)
A(cut('fumble')+.72,boom(1.6),1.1)
A(C('grave',0)+.95,ding(74,2),.3);A(C('grave',1),pop(260),.35);A(C('grave',1)+.65,boom(1.),.6)
for i,w in enumerate((.05,.45,.85,1.)): A(C('forgot',0)+w,pop(620),.35)
A(C('forgot',0)+1.2,boom(1.),.5)
for i in range(5): A(C('forgot',1)+i*.26,scratch(.3),.28)
A(C('cicero',0)-.05,boom(1.),.8);A(C('cicero',0)+.3,boom(1.),.8);A(C('cicero',1)+.05,scratch(.6),.5);A(C('cicero',1)+.75,ding(86),.2)
for i in range(6): A(C('book',1)+i*.2,scratch(.18),.4)
for i in range(8): A(C('book',2)+i*.11,scratch(.09),.25)
A(C('book',3)+.05,ding(79,1.6),.25)
A(C('end',0)+.5,creak(.6),.4);A(C('end',1)-.1,ding(86,2.),.25);A(C('end',2)+.1,boom(1.6),1.)
for w in(.45,.62,.79): A(C('end',2)+w,horn(.15 if w<.7 else .7),.2)
fx=fx[:n];vr=rms(v[abs(v)>.02]);m*=vr*10**(-15/20)/rms(m);m*=1-.55*env;fx*=1-.76*env
fade=np.minimum(1,(D['total']-np.arange(n)/SR)/.5)
y=(v+(m+fx*.5)*fade)*.62;k=.6;y=np.where(abs(y)>k,np.sign(y)*(k+(.96-k)*np.tanh((abs(y)-k)/(.96-k))),y)  # soft limiter
sf.write('build/mix.wav',y,SR);print('limited share',float(np.mean(abs(y)>k)))
