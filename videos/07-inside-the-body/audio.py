# Playful, sneaky score, a heartbeat locked to the picture, wet effects -> build/mix.wav, subtitles.srt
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
MOOD=dict(hook=(C4,1,.9,1),mouth=(C1,.9,.9,1),stomach=(C2,.9,.8,1),gut=(C4,.8,.7,0),blood=(C4,1,1,1),heart=(C2,.6,.5,0),army=(C3,.8,1,2),brain=(C1,.9,.7,0),dna=(C4,.7,.6,0),out=(C4,1,.9,1))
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
BEAT=.86;H0=S['heart'][0][0];H1=S['heart'][4][0]-.2
bt_=S['hook'][5];at_=lambda l,k:l[0]-.15+(l[1]+.55-l[0])*k # a moment inside a line, as in draw.js
gu=L('mouth','Gulp');yt=L('out','You too');bm=L('heart','Full power');sn=L('dna','giant star');mv=L('out','something is moving');ey=L('army','noticed him')
dip(H0-1.5,S['heart'][1][0]-.2,.1);dip(ey[0]-.9,ey[1],.2);dip(at_(mv,.5)-.1,L('out','Face mites')[0]-.1,.05);dip(yt[0]-.5,yt[1]+.2,.05)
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
def bub(d=.09,f=300):x=sec(d);return np.sin(2*pi*(f*x+f*9*x*x))*np.sin(pi*x/d)
def squish(d=.35):x=sec(d);return nz(d,30)[:len(x)]*np.sin(pi*x/d)*(1+.8*np.sin(2*pi*19*x))
def many(a,z,n,g,f0=220,f1=620):
    for q in R.uniform(a,z,n):add(fx,q,bub(R.uniform(.05,.13),R.uniform(f0,f1)),g*R.uniform(.4,1))
lub=lambda f:np.sin(2*pi*(f*sec(.32)+4*(1-np.exp(-sec(.32)*30))))*np.exp(-sec(.32)*13)
q=np.ceil((H0-1.4)/BEAT)*BEAT
while q<H1+3:add(fx,q,lub(48),1.5 if q<H1 else .7);add(fx,q+.3*BEAT,lub(62),.9 if q<H1 else .4);q+=BEAT
bi=bt_[0]+(bt_[1]-bt_[0])*.72+.5
for a,gn in[(A[0][0]-.2,.7),(bi,1.1),(gu[0]-.1,.7),(at_(S['stomach'][0],.6),1.),(at_(bm,.66),1.1),(at_(ey,.4),1.),(L('brain','bouncer')[0]-.1,.7),(at_(L('brain','bouncer'),.55),.8),(at_(sn,.5),1.2),(at_(mv,.5),1.),(yt[0]-.1,.9),(at_(yt,.4),1.)]:add(fx,a,boom(),gn)
add(fx,bi-1.5,riser(1.5),.4);add(fx,bi,nz(.12,2)*np.exp(-sec(.12)*40),1.3);add(fx,gu[0],fall(1.2),.35);add(fx,gu[0]+.2,squish(.5),1.2)
for l in S['mouth'][1:]+S['stomach']+S['gut']:add(fx,l[0]-.2,squish(),.5)
many(S['stomach'][0][0],S['stomach'][-1][1],150,.22);many(L('mouth','flood')[0],L('mouth','flood')[1],50,.25);many(S['gut'][0][0],S['gut'][0][1],24,.2);many(S['blood'][0][0],S['blood'][1][1],40,.13,150,300)
add(fx,at_(S['stomach'][0],.6),nz(.8,6)*np.exp(-sec(.8)*5),.6);add(fx,at_(bm,.66)-1.4,riser(1.4),.35);add(fx,at_(bm,.66),whoosh(1.6),1.1)
add(fx,ey[0]-.3,brass(3.),.45);add(fx,L('army','a net')[0]+1.,whoosh(.5),1.2);add(fx,at_(sn,.5)-1.6,riser(1.6),.4);add(fx,at_(sn,.5),nz(1.6,5)*np.exp(-sec(1.6)*2.6),.6)
add(fx,at_(L('brain','race car'),0)+.6,whoosh(1.1),1.);[add(fx,L('brain','Volt can poke')[0]+.2+k_*.628,bub(.08,500),.6) for k_ in range(4)]
z_=L('heart','own electricity');[add(fx,(np.ceil(z_[0]/BEAT)+k_)*BEAT,zap(.25),.22) for k_ in range(6)];add(fx,L('heart','right at home')[0]+.3,zap(.7),.4)
for q in np.arange(at_(mv,.5)+.1,L('out','looking for a date')[1],.13):add(fx,q,nz(.02,2)*np.exp(-sec(.02)*200),.35)
for w_ in('ten of him','six cups','new lining','badminton','second brain','about a minute','old blood','four million new','hundred thousand','hundred billion of','Eighty-six','six feet','reach the Sun','thirteen billion','almost every adult','choose Volt'):
    for l in A:
        if w_ in l[2]:add(fx,l[0]-.1,ding(),.22)
[add(fx,L('out','on a tear')[0]+.9+q*.12,ding(),.2) for q in range(3)]
sf.write('build/mix.wav',np.clip((v+m+fx*.5)*.62,-1,1),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(l[0])} --> {ts(l[1]+.2)}\n{l[2]}\n" for i,l in enumerate(A)));print('audio ok')
