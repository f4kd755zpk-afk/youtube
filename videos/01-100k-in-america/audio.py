import json,numpy as np,soundfile as sf
from numpy import pi
SR=48000;D=json.load(open('cues.json'));n=int(D['total']*SR);R=np.random.default_rng(3)
v,sr=sf.read('build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v)
# original synthesized music: soft pads + plucks, 84 bpm
m=np.zeros(n+SR*8);beat=60/84;bar=beat*4
ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]];hz=lambda k:440*2**((k-69)/12)
def pad(c):
    L=int((bar+1.2)*SR);t=np.arange(L)/SR;e=np.minimum(1,t/1.0)*np.minimum(1,(L/SR-t)/1.2)
    return e*sum(np.sin(2*pi*hz(k)*d*t)+.25*np.sin(4*pi*hz(k)*d*t) for k in c for d in(.998,1.002))/len(c)/2
def pluck(k):
    t=np.arange(int(1.1*SR))/SR;return (np.sin(2*pi*hz(k)*t)+.4*np.sin(4*pi*hz(k)*t)*np.exp(-t*6))*np.exp(-t*4.5)*np.minimum(1,t/.004)
def kick():
    t=np.arange(int(.3*SR))/SR;return np.sin(2*pi*(48*t+28*(1-np.exp(-t*28))/28))*np.exp(-t*14)
P=[pad(c) for c in ch];K=kick();pat=[0,2,1,3,2,1,3,2]
def add(b,t,x,g):
    i=int(t*SR)
    if 0<=i<len(b): x=x[:len(b)-i];b[i:i+len(x)]+=g*x
b=0
while b*bar<D['total']:
    c=ch[b%4];add(m,b*bar,P[b%4],.55)
    for i,q in enumerate(pat): add(m,b*bar+i*beat/2,pluck(c[q]+12),.16 if (b//8)%2 else .10)
    if b>=2:
        for q in(0,2): add(m,(b*bar)+q*beat,K,.35)
    b+=1
m=m[:n];t=np.arange(n)/SR
S={s['id']:s for s in D['scenes']}
g=np.ones(n);cs=S['catch']['lines'][1][0]-.3;ce=S['catch']['lines'][2][0];g[(t>cs)&(t<ce)]=0
k=int(.15*SR);g=np.convolve(g,np.ones(k)/k,'same');g*=np.minimum(1,t/1.5)*np.minimum(1,(D['total']-t)/3)
# duck under speech
env=np.convolve(abs(v)>.02,np.ones(int(.35*SR))/int(.35*SR),'same') if 0 else np.interp(t,*zip(*sum([[(a-.25,0),(a,1),(b_,1),(b_+.35,0)] for s in D['scenes'] for a,b_,_ in s['lines']],[])))
fx=np.zeros(n)
def whoosh():
    L=int(.55*SR);x=np.arange(L)/SR;w=np.convolve(R.standard_normal(L),np.ones(24)/24,'same');return w*np.sin(pi*x/.55)**2
def popx(f): x=np.arange(int(.13*SR))/SR;return np.sin(2*pi*(f*x+f*1.5*x*x))*np.exp(-x*32)*np.minimum(1,x/.002)
def ding():x=np.arange(int(.7*SR))/SR;return sum(np.sin(2*pi*f*x) for f in(1318,1976))*np.exp(-x*8)/2*np.minimum(1,x/.003)
def boom():x=np.arange(int(1.3*SR))/SR;return np.sin(2*pi*(42*x+5*(1-np.exp(-x*8))))*np.exp(-x*3)
for s in D['scenes'][1:]: add(fx,s['start']-.25,whoosh(),.55)
A=lambda s,i:S[s]['lines'][i][0]
for s,i in [('hook',0),('hook',2),('hook',3),('hook',4),('hook',5),('hook',7),('tax',1),('tax',8),('scale',3),('scale',4),('scale',5),('gap',1),('gap',2),('house',1),('house',2),('house',3),('house',5),('pay',2),('pay',4),('even',2),('even',3),('end',4)]: add(fx,A(s,i),popx(420),.28)
for s,i in [('hook',6),('tax',3),('tax',4),('exp',2),('exp',5),('exp',9),('cheap',2),('cheap',4),('cheap',6),('gap',3),('house',6),('even',1),('win',3)]: add(fx,A(s,i)+1.0,ding(),.13)
for s in('exp','cheap'):
    for i in((4,8) if s=='exp' else(1,3,5)): add(fx,A(s,i),whoosh(),.4)
add(fx,A('catch',1)+.3,boom(),.8);add(fx,S['catch']['lines'][5][1]-.9,boom(),.6)
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02])
m*=vr*10**(-15/20)/rms(m[SR*20:]);m*=g*(1-.5*env)
sf.write('build/mix.wav',np.clip((v+m+fx*.45)*.7,-1,1),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
subs=[(a,b_,l) for s in D['scenes'] for a,b_,l in s['lines']]
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b_+.2)}\n{l}\n" for i,(a,b_,l) in enumerate(subs)))
