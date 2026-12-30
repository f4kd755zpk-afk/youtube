# Original synthesized music (walking bass, brushes, vibes) and sound effects; ducks under the voice.
import json,sys,numpy as np,soundfile as sf
from numpy import pi
# usage: audio.py            full video (also writes subtitles.srt)
#        audio.py short1     one Short, from build/short1.json and build/short1.wav
K=sys.argv[1] if len(sys.argv)>1 else '';SR=48000;D=json.load(open(f'build/{K}.json' if K else 'cues.json'));n=int(D['total']*SR);R=np.random.default_rng(7);C=D['lines'];ID={c['id']:c for c in C}
v,sr=sf.read(f'build/{K}.wav' if K else 'build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v)
hz=lambda k:440*2**((k-69)/12);tt=lambda d:np.arange(int(d*SR))/SR
def add(b,t,x,g):
    i=int(t*SR)
    if 0<=i<len(b): x=x[:len(b)-i];b[i:i+len(x)]+=g*x
def bass(k,d=.5):x=tt(d);return (np.sin(2*pi*hz(k)*x)+.5*np.sin(4*pi*hz(k)*x)*np.exp(-x*7)+.2*np.sin(6*pi*hz(k)*x)*np.exp(-x*12))*np.exp(-x*3.2)*np.minimum(1,x/.006)*np.minimum(1,(d-x)/.04)
def vib(k):x=tt(1.3);return np.sin(2*pi*hz(k)*x)*np.exp(-x*3.4)*(1+.25*np.sin(2*pi*5.5*x))*np.minimum(1,x/.003)
def brush(d=.09):x=tt(d);w=R.standard_normal(len(x));return np.diff(w,prepend=0)*np.exp(-x*42)
m=np.zeros(n);q=60/116;ch=[[69,72,76],[69,74,77],[67,72,76],[68,71,76]];t=0;b=0
WALK=[[[45,48,52,51],[50,53,57,55],[45,52,48,47],[52,56,59,46]],[[45,52,57,55],[50,57,53,51],[45,48,51,52],[52,50,47,44]]]
SEC=[] if K else [(ID[i]['s'],*x) for i,x in dict(a0=(0,1,1),b0=(-2,0,1),c0=(3,1,1),d0=(-4,0,0),d6=(3,1,1),d9=(-4,0,0),e0=(0,1,0),f0=(2,0,1),g1=(-2,1,0),z1=(0,0,1)).items()]
while t<D['total']:
    k=b%4;bar=b//4;tr,wk,busy=([(0,0,1)]+[x[1:] for x in SEC if x[0]<=t+.3])[-1]
    add(m,t,bass(WALK[wk][bar%4][k]+tr),.5);add(m,t,brush(),.05)
    if k%2: add(m,t,brush(.16),.13);busy and add(m,t+q*.66,brush(),.05)
    if k==0 or(k==2 and bar%2 and busy): [add(m,t+(q*.66 if k else 0),vib(z+tr),.07) for z in ch[bar%4]]
    t+=q;b+=1
T=np.arange(n)/SR;g=np.ones(n) # the music stops for the punchlines
for i in ('h3','c14','d15'):
    if i in ID: g[(T>ID[i]['s']-.15)&(T<ID[i]['e']+.6)]=0
g=np.convolve(g,np.ones(3000)/3000,'same');sp=np.interp(T,*zip(*sum([[(c['s']-.15,0),(c['s'],1),(c['e'],1),(c['e']+.15,0)] for c in C],[])));m*=g*(1-.45*sp)*np.minimum(1,(D['total']-T)/1.2)
fx=np.zeros(n)
def whoosh():x=tt(.35);return np.convolve(R.standard_normal(len(x)),np.ones(20)/20,'same')*np.sin(pi*x/.35)**2
def popx():x=tt(.13);return np.sin(2*pi*(420*x+630*x*x))*np.exp(-x*32)
def ding():x=tt(1);return sum(np.sin(2*pi*f*x) for f in(1568,2093,3136))/3*np.exp(-x*5)*np.minimum(1,x/.002)
def slam():x=tt(.9);return np.sin(2*pi*(50*x+4*(1-np.exp(-x*20))))*np.exp(-x*7)+.35*sum(np.sin(2*pi*f*x) for f in(311,467,823,1210))/4*np.exp(-x*9)+.3*R.standard_normal(len(x))*np.exp(-x*50)
def scratch():x=tt(.32);return np.sin(2*pi*(900*x-1300*x*x))*np.exp(-x*7)*.6+np.convolve(R.standard_normal(len(x)),np.ones(6)/6,'same')*np.sin(pi*x/.32)
def alarm():x=tt(2.3);return np.sign(np.sin(2*pi*np.where((x*4)%1<.5,740,587)*x))*.2*np.exp(-x*.6)
def printer():x=tt(2.3);return R.standard_normal(len(x))*(np.sin(2*pi*13*x)>.2)*.25*np.minimum(1,(2.3-x)/.1)
def boom():x=tt(1.1);w=np.convolve(R.standard_normal(len(x)),np.ones(9)/9,'same');return w*np.exp(-x*5)*1.6+np.sin(2*pi*(60*x+3*(1-np.exp(-x*15))))*np.exp(-x*5)
def tick():x=tt(.03);return np.sin(2*pi*1900*x)*np.exp(-x*160)
def beep():x=tt(.12);return np.sin(2*pi*1250*x)*np.minimum(1,(.12-x)/.02)*np.minimum(1,x/.005)
F=dict(alarm=alarm,pop=popx,scratch=scratch,ding=ding,slam=slam,printer=printer,whoosh=whoosh,boom=boom,tick=tick,beep=beep)
# line id: "sound offset gain", offset in seconds, or a share of the line when it ends in %
EV=dict(h1='alarm 0 .22',h2='pop .95 .35',h3='scratch -.2 .4',h4='ding 5.8 .22',h5='slam .95 .75,slam 3.7 .3',h7='printer -.1 .18',h8='ding 1.1 .35,slam 1.1 .3',h9='pop .15 .35',h10='slam 0 .2',h11='slam .3 .35,ding 1.7 .2',
a0='slam .2 .4',a2='pop 2.4 .3',a3='slam 2% .25,slam 22% .25,pop 45% .3',a4='pop .9 .3',a5='pop 1.3 .2,pop 1.7 .2,pop 2.1 .2',a7='ding 45% .3',a9='ding 45% .25',a10='printer 1 .1',a11='slam 1.4 .3',m1='pop 1.2 .2,pop 2.3 .2,pop 3.4 .2,pop 62% .3,pop 74% .3,pop 86% .3',s1='pop .3 .2,pop .6 .2,pop .9 .2',s2='pop 42% .3,pop 48% .3',s3='ding 60% .2',a12='pop 1.2 .4',
b0='slam .2 .4',b1='pop .8 .3',b2='pop 32% .3',b3='whoosh 60% .4,pop 62% .3',b4='beep 1.4 .12,beep 2 .12,beep 2.6 .12,beep 3.2 .14,beep 3.6 .14,beep 4 .16,beep 4.3 .16',b5='pop 18% .3,pop 42% .3,pop 66% .3',b6='ding 32% .2',b7='beep 40% .15',b8='beep 32% .2,beep 45% .2,beep 58% .2',b9='tick .5 .3,tick 1 .3,tick 1.5 .3,tick 2 .3,slam 4 .3',b10='pop 3.2 .3',
c0='slam .2 .4',c1='pop 45% .25,pop 57% .25,pop 69% .25,pop 81% .25',c4='pop .8 .3',c5='slam 1.4 .5',c6='slam 2.4 .3',c7='pop .5 .3',c8='pop .5 .35',c9='pop .5 .4',c10='slam .5 .4',c11='slam 1 .5',c12='slam 50% .2',c14='slam 0 .8',t1='pop .8 .3',t2='pop 5% .3,pop 30% .3,pop 62% .3',t3='ding 35% .3',t4='ding 3.2 .25',t7='pop .8 .2,pop 1 .2,pop 1.2 .2,pop 1.4 .2,pop 1.6 .2,pop 1.8 .2',t6='slam 3 .3',
d0='slam .2 .4',d2='pop .7 .3',d5='ding 65% .3',d6='ding 0 .3,pop .3 .3',d7='tick .1 .5,tick .35 .5,tick .6 .5,tick .85 .5',d8='printer 0 .12,ding 60% .25',d9='pop 35% .3',d10='slam .6 .5',d11='slam 1.4 .3',d12='printer 0 .12,slam 55% .4',d13='pop .5 .3',d14='tick 60% .5,tick 68% .5,tick 76% .5,tick 84% .5,tick 92% .5',
e0='slam .2 .4',e2='ding .6 .2',e3='tick .2 .5,tick .7 .5,tick 1.2 .5,tick 1.7 .5,tick 2.2 .5',e4='pop 3% .25,pop 12% .25,pop 24% .25,ding 45% .2',e5='pop .5 .25,pop 1.05 .25,pop 1.6 .25,ding 2.15 .25',f0='tick .1 .5,tick .35 .5,ding .8 .3',f1='printer 0 .16',f2='printer 0 .16',f3='slam 30% .7',f5='pop 0 .3',f6='printer 1 .16',g2='pop 0 .3',g3='scratch 45% .3,slam 55% .3',g4='slam 0 .3',g5='slam 50% .5',z1='pop 34% .3,pop 46% .3,pop 58% .3',z2='ding .3 .25')
for c in C:
    if c['id'] not in('h1','h3','h10','c8','c9','c10','c14','d7','f2','f3'): add(fx,c['s']-.25,whoosh(),.5)
    for e in filter(None,(c.get('fx') or EV.get(c['id'],'')).split(',')):
        w,o,g_=e.split();add(fx,c['s']+((c['e']-c['s'])*float(o[:-1])/100 if o[-1]=='%' else float(o)),F[w](),float(g_))
if not K: add(fx,ID['b4']['e']+.75,boom(),.6)
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14/20)/rms(m)
sf.write(f'build/{K}-mix.wav' if K else 'build/mix.wav',np.clip((v+m+fx*.5)*.65,-1,1),SR)
if not K:
    import re
    ts=lambda t:f"{int(t//3600):02}:{int(t//60%60):02}:{int(t%60):02},{int(t%1*1000):03}";o=[]
    for c in C:
        parts=[''] # split long lines into subtitles of at most about 80 characters
        for w in c['text'].split():
            if len(parts[-1])+len(w)>80 or (len(parts[-1])>35 and re.search(r'[.?!]$',parts[-1])): parts.append('')
            parts[-1]=(parts[-1]+' '+w).strip()
        L=sum(map(len,parts));p=c['s']
        for x in parts: d=(c['e']-c['s'])*len(x)/L;o.append((p,p+d,x));p+=d
    open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b+.1)}\n{x}\n" for i,(a,b,x) in enumerate(o)))
