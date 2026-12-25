# Original synthesized music (a different mood per story) + sound effects -> build/mix.wav, subtitles.srt
import json,numpy as np,soundfile as sf
from numpy import pi
SR=48000;D=json.load(open('cues.json'));N=int(D['total']*SR);R=np.random.default_rng(5);T=np.arange(N)/SR
v,sr=sf.read('build/voice.wav');v=np.interp(T,np.arange(len(v))/sr,v);v/=abs(v).max()
S={s['id']:s for s in D['scenes']};L=lambda s,i:S[s]['lines'][i][0]
hz=lambda n:440*2**((n-69)/12);sec=lambda d:np.arange(int(d*SR))/SR
def add(B,at,x,g):
    i=max(0,int(at*SR));x=x[:max(0,len(B)-i)];B[i:i+len(x)]+=g*x
nz=lambda d,w:np.convolve(R.standard_normal(int(d*SR)),np.ones(w)/w,'same')*np.sqrt(w)/3
memo={}
def note(kind,n):
    if (kind,n) not in memo:
        f=hz(n)
        if kind=='pluck':x=sec(.7);y=sum(np.sin(2*pi*f*h*x)*np.exp(-x*(5+3*h))/h for h in(1,2,3,4))
        elif kind=='bell':x=sec(1.3);y=(np.sin(2*pi*f*x)+.35*np.sin(2*pi*f*2.76*x)*np.exp(-x*5))*np.exp(-x*3)
        elif kind=='bass':x=sec(.5);y=(np.sin(2*pi*f*x)+.4*np.sin(4*pi*f*x))*np.exp(-x*5)
        else:x=sec(4.4);y=sum(np.sin(2*pi*f*d*x) for d in(.997,1.003))/2*np.minimum(1,x/.9)*np.minimum(1,(x[-1]-x)/1.2)
        memo[kind,n]=y*np.minimum(1,x/.004)
    return memo[kind,n]
x=sec(.35);KICK=np.sin(2*pi*(46*x+3.4*(1-np.exp(-x*30))))*np.exp(-x*12);HAT=nz(.05,2)*np.exp(-sec(.05)*80);DRUM=np.sin(2*pi*(170*x+3*(1-np.exp(-x*25))))*np.exp(-x*18)
# bpm, lead, chords, eighth-note pattern, drums
M=dict(hook=(116,'pluck',[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]],[1,2,3,2,1,3,2,3],'full'),
 musa=(100,'pluck',[[50,62,66,69],[50,63,67,70],[50,62,66,69],[48,60,63,67]],[1,3,2,1,2,3,2,1],'hand'),
 rock=(104,'pluck',[[45,57,60,64],[43,55,59,62],[41,53,57,60],[40,56,59,64]],[1,0,2,3,1,0,3,2],'full'),
 carn=(96,'bell',[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,55,59,62]],[1,2,3,2,3,2,1,2],'full'),
 walk=(100,'bell',[[41,60,65,69],[48,60,64,67],[46,58,62,65],[48,60,64,67]],[1,3,2,3,1,2,3,2],'hand'),
 vand=(92,'pluck',[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]],[1,2,3,3,2,1,2,3],'full'),
 today=(116,'pluck',[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]],[1,2,3,2,1,3,2,3],'full'),
 end=(100,'bell',[[41,57,60,65],[43,59,62,67],[45,60,64,69],[48,60,64,67]],[1,2,3,2,1,3,2,3],'full'))
m=np.zeros(N)
for i,s in enumerate(D['scenes']):
    a=s['start']-.2;z=D['scenes'][i+1]['start']-1.3 if i+1<len(D['scenes']) else D['total'];bpm,ld,ch,pat,dr=M[s['id']];b=60/bpm;B=np.zeros(int((z-a+4)*SR));q=0
    while q*b/2<z-a:
        t=q*b/2;c=ch[(q//8)%4]
        if q%8==0:
            for n in c[1:]:add(B,t,note('pad',n),.16)
        if q%4==0:add(B,t,note('bass',c[0]-12),.6)
        if q>=8 and ((q//32)%2==0 or q%2==0):add(B,t,note(ld,c[pat[q%8]]+12),.2)
        if q>=8:
            if dr=='full':
                if q%4==0:add(B,t,KICK,.7)
                if q%2:add(B,t,HAT,.22)
            elif q%8 in(0,3,6):add(B,t,DRUM,.4)
        q+=1
    n=int((z-a+1)*SR);e=np.minimum(1,(z-a+1-np.arange(len(B))/SR)/1.2).clip(0);add(m,a,B*e,1)
g=np.ones(N)
def dip(a,z,k):g[(T>a)&(T<z)]=k
dip(L('carn',7),S['carn']['lines'][7][1]+.2,.25);dip(L('vand',10),S['vand']['lines'][10][1]+.4,.15);dip(L('carn',3)-.2,S['carn']['lines'][3][1]+.2,.2)
w=int(.2*SR);g=np.convolve(g,np.ones(w)/w,'same')
sp=np.interp(T,*zip(*sum([[(a-.15,0),(a,1),(b,1),(b+.3,0)] for s in D['scenes'] for a,b,_ in s['lines']],[])))
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-15/20)/rms(m);m*=g*(1-.42*sp)*np.minimum(1,(D['total']-T)/2)
def boom(d=1.5):x=sec(d);return np.sin(2*pi*(38*x+7*(1-np.exp(-x*9))))*np.exp(-x*2.8)
def whoosh(d=.5):x=sec(d);return nz(d,14)[:len(x)]*np.sin(pi*x/d)**2
def zap(d=.4):x=sec(d);return np.sign(np.sin(2*pi*(90+40*np.sin(x*170))*x))*.3*np.exp(-x*9)*(R.random(len(x))>.35)+.5*nz(d,3)[:len(x)]*np.exp(-x*16)
def pop():x=sec(.13);return np.sin(2*pi*(420*x+630*x*x))*np.exp(-x*32)
def ding():x=sec(.8);return sum(np.sin(2*pi*f*x) for f in(1318,1976))*np.exp(-x*7)/2*np.minimum(1,x/.003)
def coins():
    y=np.zeros(int(.9*SR));[add(y,i*.07+R.random()*.03,ding()*1,.4) for i in range(6)];return y
def riser(d):x=sec(d);p=x/d;ph=2*pi*np.cumsum(90*2**(p*3))/SR;return(np.sin(ph)*.35+.5*nz(d,10)[:len(x)]*p)*p**1.6*np.minimum(1,(d-x)/.03)
fx=np.zeros(N)
for i,s in enumerate(D['scenes']):
    if i:p=s['start'];add(fx,p-1.6,riser(1.45),.5);add(fx,p-1.5,zap(),.4);add(fx,p-.15,boom(1.2),.6);add(fx,p-.15,zap(),.45)
    for a,_,l in s['lines'][1:]:
        if l.startswith('Lesson'):add(fx,a-.1,boom(),.7);add(fx,a-.05,ding(),.16)
        else:add(fx,a-.12,whoosh(.35),.22);add(fx,a+.05,pop(),.12)
for s,i,d in[('hook',0,.5),('musa',5,.8),('musa',7,.6),('rock',3,.8),('rock',12,2),('rock',13,.6),('carn',9,1.5),('walk',3,3),('vand',3,3),('vand',4,1.2),('today',1,2.2)]:add(fx,L(s,i)+d,coins(),.22)
for s,i,d in[('hook',2,3.6),('rock',11,3.2),('carn',3,1.6),('carn',7,3.2),('vand',8,1.6),('vand',10,1.6),('end',2,2.2)]:add(fx,L(s,i)+d,boom(),.75)
for s,i in[('hook',3),('end',7)]:add(fx,L(s,i),zap(),.5)
sf.write('build/mix.wav',np.clip((v+m+fx*.5)*.62,-1,1),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b+.2)}\n{l}\n" for i,(a,b,l) in enumerate([x for s in D['scenes'] for x in s['lines']])))
