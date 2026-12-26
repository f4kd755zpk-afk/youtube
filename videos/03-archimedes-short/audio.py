# Music + effects + narration -> build/mix.wav
import sys,json,numpy as np,soundfile as sf
sys.path.insert(0,'../../lib/neo');from synth import *
D=json.load(open('build/cues.json'));S={s['id']:s for s in D['scenes']};n=int(D['total']*SR);ids=list(S)
cut=lambda k:S[k]['cut'];C=lambda k,i:S[k]['ch'][i][0];end=lambda k:cut(ids[ids.index(k)+1]) if k!=ids[-1] else D['total']
v,sr=sf.read('build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v,right=0)
m=np.zeros(n+SR*4);bt=60/104;hit=C('death',1)+1.15
# Phrygian-dominant lyre over a D drone, frame drum; energy per scene (0 = silence)
en=dict(hook=2,name=1,bath=2,ship=2,rome=3,claw=3,how=1,rope=3,fall=2,death=.5,grave=.6,forgot=.6,end=2)
sc=[62,63,66,67,69,70,72,74];pat=[[0,4,3,2,4,2,1,0],[0,4,5,4,3,2,1,2],[7,5,4,2,4,3,2,1],[0,2,4,7,5,4,2,1]]
P={k:pluck(k) for k in sc+[k+12 for k in sc]};dr,dl=drum(),drum(110,.25)
for k in ids:
    a,b=cut(k),end(k);
    if k=='death': b=hit
    d=b-a+.25;x=X(d);add(m,a,drone(38,d)*np.minimum(1,x/.12)*np.minimum(1,(d-x)/.2),.16)
q=0
while q*bt/2<D['total']-1.2:
    t=q*bt/2;k=[i for i in ids if cut(i)<=t+1e-3][-1];e=en[k]
    if not(k=='death' and t>hit):
        nt=sc[pat[(q//8)%4][q%8]]
        if e>=1 or q%4==0: add(m,t,P[nt+(12 if e>=3 and q%2 else 0)],.34 if e>=1 else .4)
        if e>=2 and q%8 in(0,3,6): add(m,t,dr,.55)
        if e>=2 and q%8 in(2,5,7): add(m,t,dl,.2)
        if e>=3 and q%2==0: add(m,t,dl,.22)
    q+=1
m=m[:n];env=np.interp(np.arange(n)/SR,*zip(*sum([[(s['s']-.12,0),(s['s'],1),(s['e'],1),(s['e']+.2,0)] for s in D['scenes']],[])))
fx=np.zeros(n+SR)
for i,k in enumerate(ids[1:]):
    if k!='grave': add(fx,cut(k)-.2,whoosh(),.45)
for s in D['scenes']:
    for c in s['ch']: add(fx,c[0]-.02,scratch(),.16)
A=lambda t,x,g: add(fx,t,x,g)
A(0,sea(end('hook')),.5);A(C('hook',1)+.5,boom(),.8);A(C('hook',1)+.5,creak(),.3);A(C('name',0)-.4,pop(),.3);A(C('name',1)+1.1,pop(480),.3)
A(C('bath',0)+.2,splash(.8),.25);A(cut('bath')+1.45,ding(86),.22);A(C('bath',3)+.42,ding(81),.25);A(C('bath',3)+.42,boom(.8),.4)
for i in range(9): A(C('bath',2)+i*.285,march(),.7)
for i in range(4): A(cut('ship')+.2+i*.85,creak(),.32)
A(C('ship',1),pop(),.3)
for i in range(5): A(cut('rome')+i*.29,march(.16),1.5)
A(cut('rome')+.15,boom(),.7);A(C('rome',1)+.45,pop(300),.4)
A(cut('claw'),sea(end('claw')-cut('claw')),.5);A(C('claw',0)+.65,ding(60,.6),.3);A(C('claw',0)+.75,creak(1.2),.5);A(C('claw',1)+.95,splash(1.5),1.0);A(C('claw',1)+.95,boom(),.7)
for i in range(4): A(C('how',0)+.55+i*.22,pop(330+i*50),.28)
A(C('rope',1)-.25,whoosh(.3),.5);A(C('rope',1)+.1,pop(700),.35)
for i in range(12): A(C('rope',1)+.4+i*.11,march(.1),.9)
A(cut('fall'),fire(end('fall')-cut('fall')),.55);A(C('fall',0)+1.5,boom(2.),1.0);A(C('fall',0)+1.7,noise(1.,50)*np.exp(-X(1.)*3),.5)
for i in range(3): A(C('death',1)-.15+i*.3,march(.16),1.4)
A(hit-.05,whoosh(.35),1.);A(hit+.12,boom(2.2),1.1)
A(C('grave',0)+.85,ding(74,2),.3);A(C('grave',1)+.1,ding(81),.2)
for i in range(6): A(cut('forgot')+.2+i*.26,scratch(.3),.3)
A(C('forgot',0)+1.15,pop(260),.35);A(C('end',0)+.5,creak(.6),.45)
for i in range(int((D['total']-C('end',0)-1)/.17)): A(C('end',0)+.7+i*.17,tick(1700+500*(i%2)),.12)
A(C('end',1)-.1,ding(86,2.2),.3);A(C('end',1),boom(1.2),.5)
fx=fx[:n];vr=rms(v[abs(v)>.02]);m*=vr*10**(-14/20)/rms(m);m*=1-.55*env;fx*=1-.62*env
fade=np.minimum(1,(D['total']-np.arange(n)/SR)/.6)
y=(v+(m+fx*.5)*fade)*.62;k=.6;y=np.where(abs(y)>k,np.sign(y)*(k+(.96-k)*np.tanh((abs(y)-k)/(.96-k))),y)  # soft limiter
sf.write('build/mix.wav',y,SR);print('limited share',float(np.mean(abs(y)>k)))
