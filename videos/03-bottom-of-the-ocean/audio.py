# Underwater score that gets darker with depth, plus effects -> build/mix.wav, subtitles.srt
import json,numpy as np,soundfile as sf
from numpy import pi
SR=48000;D=json.load(open('cues.json'));N=int(D['total']*SR);R=np.random.default_rng(8);T=np.arange(N)/SR
v,sr=sf.read('build/voice.wav');v=np.interp(T,np.arange(len(v))/sr,v);v/=abs(v).max()
S={s['id']:s['lines'] for s in D['scenes']};L=lambda s,i:S[s][i][0];E=lambda s,i:S[s][i][1]
hz=lambda n:440*2**((n-69)/12);sec=lambda d:np.arange(int(d*SR))/SR
def add(B,at,x,g):
    i=max(0,int(at*SR));x=x[:max(0,len(B)-i)];B[i:i+len(x)]+=g*x
nz=lambda d,w:np.convolve(R.standard_normal(int(d*SR)),np.ones(w)/w,'same')*np.sqrt(w)/3
m=np.zeros(N)
def pad(ns,d,br):
    x=sec(d+1.5);return sum(np.sin(2*pi*hz(n)*k*x)+br*.4*np.sin(4*pi*hz(n)*k*x) for n in ns for k in(.997,1.003))/len(ns)/2*np.minimum(1,x/1.4)*np.minimum(1,(x[-1]-x)/1.4)
def bell(n):x=sec(1.8);return(np.sin(2*pi*hz(n)*x)+.3*np.sin(2*pi*hz(n)*2.76*x)*np.exp(-x*5))*np.exp(-x*2.6)*np.minimum(1,x/.004)
x=sec(.35);KICK=np.sin(2*pi*(44*x+3.2*(1-np.exp(-x*28))))*np.exp(-x*11)
MOOD=dict(hook=([[45,57,60,64],[41,57,60,65]],1,.5),sun=([[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69]],1,1),twi=([[45,57,60,64],[41,57,60,65],[43,55,59,62]],.6,.7),mid=([[38,53,57,62],[34,53,58,62],[36,51,55,60]],.35,.5),aby=([[33,52,57,60],[29,53,57,60]],.2,.35),had=([[31,50,55,58],[27,51,55,58],[29,48,53,56]],.1,.25),bot=([[33,52,57,60],[36,52,55,60]],.2,.3),up=([[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69]],1,1))
ids=[s['id'] for s in D['scenes']];b=60/92
for i,id in enumerate(ids):
    a=0 if i==0 else L(id,0)-.4;z=L(ids[i+1],0)-.4 if i+1<len(ids) else D['total'];ch,br,ac=MOOD[id]
    if id=='up':
        add(m,a,pad([33,52,57],L('up',1)-a,.1),.5);a=L('up',1)
    t=a;q=0
    while t<z-.3:
        c=ch[(q//8)%len(ch)]
        if q%8==0:d=min(b*4,z-t);add(m,t,pad(c[1:],d,br),.5);add(m,t,pad([c[0]-(0 if c[0]<40 else 12)],d,.3),.5)
        if ac>=.7 or(ac>=.5 and q%2==0)or(ac>=.35 and q%8 in(0,3))or q%16==0:add(m,t,bell(c[1+[0,2,1,2,0,1,2,1][q%8]]+12),.16)
        if id in('sun','up') and q%4==0:add(m,t,KICK,.6)
        if id in('mid','had') and q%4 in(0,1):add(m,t,KICK,.5 if q%4==0 else .3) # heartbeat
        t+=b/2;q+=1
g=np.ones(N)
def dip(a,z,k):g[(T>a)&(T<z)]=k
dip(L('had',len(S['had'])-1)-.7,L('bot',1)-.2,.05);dip(L('aby',1)-.5,E('aby',1)+.3,.4);dip(L('bot',5)-.6,E('bot',6)+.2,.3);dip(L('mid',6)-.7,L('mid',6)-.05,.05)
w=int(.3*SR);g=np.convolve(g,np.ones(w)/w,'same');A=[l for s in D['scenes'] for l in s['lines']]
sp=np.interp(T,*zip(*sum([[(l[0]-.15,0),(l[0],1),(l[1],1),(l[1]+.3,0)] for l in A],[])))
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14.5/20)/rms(m);m*=g*(1-.4*sp)*np.minimum(1,(D['total']-T)/2)
# underwater rumble, stronger with depth
ft=np.interp(T,[l[0] for l in A],[l[3] for l in A]);k=400;rum=np.convolve(R.standard_normal(N),np.ones(k)/k,'same');rum/=rms(rum);m+=rum*vr*.09*np.clip(ft/20000,.0,1)**.5*g
def boom(d=1.8):x=sec(d);return np.sin(2*pi*(36*x+7*(1-np.exp(-x*8))))*np.exp(-x*2.3)
def whoosh(d=.7):x=sec(d);return nz(d,22)[:len(x)]*np.sin(pi*x/d)**2
def zap(d=.4):x=sec(d);return np.sign(np.sin(2*pi*(90+40*np.sin(x*170))*x))*.3*np.exp(-x*9)*(R.random(len(x))>.35)+.5*nz(d,3)[:len(x)]*np.exp(-x*16)
def ping():x=sec(2.4);return np.sin(2*pi*1080*x)*np.exp(-x*2.4)*np.minimum(1,x/.005)+.35*np.roll(np.sin(2*pi*1080*x)*np.exp(-x*3),int(.35*SR))*(x>.35)
def riser(d):x=sec(d);p=x/d;ph=2*pi*np.cumsum(80*2**(p*3.4))/SR;return(np.sin(ph)*.35+.5*nz(d,10)[:len(x)]*p)*p**1.6*np.minimum(1,(d-x)/.03)
def splash():x=sec(1.4);return nz(1.4,4)[:len(x)]*np.exp(-x*3.4)
def bub(n=9):
    y=np.zeros(int(1.4*SR))
    for i in range(n):
        x=sec(.09);f=350+R.random()*500;add(y,R.random()*1.1,np.sin(2*pi*(f*x+f*3*x*x))*np.exp(-x*30),.6)
    return y
fx=np.zeros(N)
for id in ids[1:-1]:
    add(fx,L(id,0)-.35,ping(),.13)
    for l in S[id]:add(fx,l[0]-.2,whoosh(),.3);add(fx,l[0]-.1,bub(),.1)
for s,i,d,gn in[('hook',0,-.2,.7),('hook',2,3.2,.7),('mid',6,-.1,1),('aby',1,-.1,.8),('had',0,0,.7),('had',4,2,.6),('bot',1,0,.7),('bot',5,-.1,.7),('twi',6,0,.7)]:add(fx,L(s,i)+d,boom(),gn)
j=E('hook',5)-.15;add(fx,j-1.6,riser(1.6),.4);add(fx,j+.25,splash(),.8);add(fx,j+.4,bub(30),.25)
add(fx,L('mid',6)-1.9,riser(1.8),.45)
f=S['had'][-2]
for d in(.2,1.5,2.2,2.9,3.4):add(fx,f[0]+d,zap(.25),.3)
u=L('up',1);add(fx,L('up',0),riser(u-L('up',0)),.55);[add(fx,u+d,zap(),.6) for d in(0,.12,.3)];add(fx,u,boom(2.2),1);[add(fx,u+d,whoosh(.6),.6) for d in(.4,1.6,2.9,4.2)];add(fx,E('up',1)+.1,splash(),.9);add(fx,E('up',1)+.1,bub(20),.2)
for i in range(3,8):add(fx,L('up',i)-.1,whoosh(.4),.25)
sf.write('build/mix.wav',np.clip((v+m+fx*.5)*.62,-1,1),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(l[0])} --> {ts(l[1]+.2)}\n{l[2]}\n" for i,l in enumerate(A)))
