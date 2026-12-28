# Space score that gets faster and hotter toward the core, plus effects -> build/mix.wav, subtitles.srt
import json,numpy as np,soundfile as sf
from numpy import pi
SR=48000;D=json.load(open('cues.json'));N=int(D['total']*SR);R=np.random.default_rng(12);T=np.arange(N)/SR
v,sr=sf.read('build/voice.wav');v=np.interp(T,np.arange(len(v))/sr,v);v/=abs(v).max()
S={s['id']:s['lines'] for s in D['scenes']};ids=list(S);A=[l for s in D['scenes'] for l in s['lines']]
def L(id,w):return next(l for l in S[id] if w in l[2]) # find a line by its words
hz=lambda n:440*2**((n-69)/12);sec=lambda d:np.arange(int(d*SR))/SR
def add(B,at,x,g):i=max(0,int(at*SR));x=x[:max(0,len(B)-i)];B[i:i+len(x)]+=g*x
nz=lambda d,w:np.convolve(R.standard_normal(int(d*SR)),np.ones(w)/w,'same')*np.sqrt(w)/3
def pad(ns,d,br):x=sec(d+1.5);return sum(np.sin(2*pi*hz(n)*k*x)+br*.45*np.sin(4*pi*hz(n)*k*x) for n in ns for k in(.996,1.004))/len(ns)/2*np.minimum(1,x/1.2)*np.minimum(1,(x[-1]-x)/1.2)
def org(n,d=.5):x=sec(d);return sum(np.sin(2*pi*hz(n)*h*x)/h for h in(1,2,4))*np.exp(-x*5)*np.minimum(1,x/.008)
x=sec(.35);KICK=np.sin(2*pi*(44*x+3.2*(1-np.exp(-x*28))))*np.exp(-x*11);TICK=nz(.03,2)*np.exp(-sec(.03)*160)
C1=[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]];C2=[[38,53,57,62],[34,53,58,62],[41,53,57,60],[36,52,55,60]];C3=[[33,52,57,60],[29,53,57,60],[31,50,55,59],[28,52,56,59]]
C4=[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69]]
MOOD=dict(hook=(C1,.8,.6,1),why=(C4,.9,.7,0),trip=(C4,.9,.9,1),near=(C1,.7,.7,1),corona=(C2,.7,.7,1),surface=(C2,.8,.9,1),inside=(C3,.5,.5,2),core=(C3,.9,.9,1),end=(C1,.4,.4,0),out=(C4,1,.9,1))
m=np.zeros(N);b=60/96
for i,id in enumerate(ids):
    a=0 if i==0 else S[id][0][0]-.4;z=S[ids[i+1]][0][0]-.4 if i+1<len(ids) else D['total'];ch,br,ac,bt=MOOD[id];t=a;q=0
    while t<z-.3:
        c=ch[(q//8)%4]
        if q%8==0:d=min(b*4,z-t);add(m,t,pad(c[1:],d,br),.5);add(m,t,pad([c[0]],d,.4),.55)
        if ac>.55 or q%2==0:add(m,t,org(c[1+[0,1,2,1,0,2,1,2][q%8]]+12),.05+.12*ac)
        if bt==1 and q%4==0:add(m,t,KICK,.6)
        if bt==2:add(m,t,TICK,.8 if q%2==0 else .4) # clock
        t+=b/2;q+=1
g=np.ones(N)
def dip(a,z,k):g[(T>a)&(T<z)]=k
ex=L('corona','the Sun explodes');hit=L('corona','just got hit');fa=L('surface','falls right through');co=L('core','The core.');ov=L('core','Ten thousand percent');st=L('end','just a story');go=L('end','grabs one');hm=L('end',"he's home")
B1=ex[1]-.3;B2=ov[1]+.35
dip(ex[0]-.2,B1-.05,.1);dip(B2,st[1]+.2,.0);dip(go[1],go[1]+.15,.1);dip(fa[1]+.1,fa[1]+.7,.1)
w=int(.25*SR);g=np.convolve(g,np.ones(w)/w,'same')
sp=np.interp(T,*zip(*sum([[(l[0]-.15,0),(l[0],1),(l[1],1),(l[1]+.3,0)] for l in A],[])))
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14.5/20)/rms(m);m*=g*(1-.4*sp)*np.minimum(1,(D['total']-T)/2)
def boom(d=2.):x=sec(d);return np.sin(2*pi*(35*x+8*(1-np.exp(-x*8))))*np.exp(-x*2.1)
def whoosh(d=.6):x=sec(d);return nz(d,20)[:len(x)]*np.sin(pi*x/d)**2
def zap(d=.4):x=sec(d);return np.sign(np.sin(2*pi*(90+40*np.sin(x*170))*x))*.3*np.exp(-x*9)*(R.random(len(x))>.35)+.5*nz(d,3)[:len(x)]*np.exp(-x*16)
def riser(d):x=sec(d);p=x/d;ph=2*pi*np.cumsum(70*2**(p*3.4))/SR;return(np.sin(ph)*.35+.5*nz(d,10)[:len(x)]*p)*p**1.6*np.minimum(1,(d-x)/.03)
def fall(d):x=sec(d);p=x/d;ph=2*pi*np.cumsum(700*2**(-p*4))/SR;return np.sin(ph)*.4*np.minimum(1,x/.05)*np.minimum(1,(d-x)/.05)
def ding():x=sec(1.2);return sum(np.sin(2*pi*f*x) for f in(1046,1568))*np.exp(-x*5)/2*np.minimum(1,x/.004)
def brass(d=2.6):x=sec(d);return sum(np.sin(2*pi*hz(n)*h*x+.3*np.sin(2*pi*5*x))/h for n in(33,40,45,52) for h in(1,2,3,4))/4*np.minimum(1,x/.12)*np.exp(-x*1.1)
fx=np.zeros(N)
for id in ids:
    for l in S[id]:add(fx,l[0]-.2,whoosh(),.25)
for a,gn in[(A[0][0]-.2,.8),(B1,1.),(hit[0]-.15,.9),(co[0]-.15,.9),(B2,1.),(B2+.12,1.),(hm[0]-.15,.6),(L('surface','And this is the surface')[0]-.15,.7),(L('why','Because Volt')[0]+2.6,.5),(L('out','landed on you')[0],.5)]:add(fx,a,boom(),gn)
add(fx,A[0][0]-.2,brass(),.35);add(fx,co[0]-.15,brass(3.4),.5);add(fx,B1,nz(1.6,5)*np.exp(-sec(1.6)*2.6),.6);add(fx,B2,nz(2.6,6)*np.exp(-sec(2.6)*1.6),.8)
j=S['hook'][5][1]-.15;add(fx,j-1.7,riser(1.7),.4);add(fx,j,fall(1.1),.35)
add(fx,B1-1.5,riser(1.5),.4);add(fx,fa[1]-1.,fall(1.1),.35)
[add(fx,hit[0]+d,zap(),.5) for d in(0,.3,.6,1.1)];sto=L('why','next storm');[add(fx,sto[0]-.15+d,zap(),.35) for d in(0,1.5,3.)];[add(fx,L('corona','fifty-nine')[0]+d,zap(.3),.25) for d in(3.6,4.4,5.2)]
add(fx,ov[0]-.2,riser(B2-ov[0]+.2),.6);[add(fx,ov[0]+d,zap(),.4) for d in(0,.5,1.,1.4,1.8)]
add(fx,go[1]+.1,whoosh(1.4),1.);add(fx,go[1]+.1,fall(1.2)[::-1],.25)
hy=L('core','smash together');[add(fx,hy[0]+k*2.4+.93,ding(),.25) for k in range(int((hy[1]-hy[0])/2.4)+1)]
for w_ in('Five hundred percent','a hundred and nine','you, on the') : 
    for l in A:
        if w_ in l[2]:add(fx,l[0]-.1,ding(),.25)
sf.write('build/mix.wav',np.clip((v+m+fx*.5)*.62,-1,1),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(l[0])} --> {ts(l[1]+.2)}\n{l[2]}\n" for i,l in enumerate(A)));print('audio ok')
