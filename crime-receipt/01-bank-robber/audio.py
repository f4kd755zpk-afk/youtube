# Original synthesized music (walking bass, brushes, vibes) and sound effects; ducks under the voice.
import json,numpy as np,soundfile as sf
from numpy import pi
SR=48000;D=json.load(open('cues.json'));n=int(D['total']*SR);R=np.random.default_rng(7);C=D['lines']
v,sr=sf.read('build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v)
hz=lambda k:440*2**((k-69)/12);tt=lambda d:np.arange(int(d*SR))/SR
def add(b,t,x,g):
    i=int(t*SR)
    if 0<=i<len(b): x=x[:len(b)-i];b[i:i+len(x)]+=g*x
def bass(k,d=.5):x=tt(d);return (np.sin(2*pi*hz(k)*x)+.5*np.sin(4*pi*hz(k)*x)*np.exp(-x*7)+.2*np.sin(6*pi*hz(k)*x)*np.exp(-x*12))*np.exp(-x*3.2)*np.minimum(1,x/.006)*np.minimum(1,(d-x)/.04)
def vib(k):x=tt(1.3);return np.sin(2*pi*hz(k)*x)*np.exp(-x*3.4)*(1+.25*np.sin(2*pi*5.5*x))*np.minimum(1,x/.003)
def brush(d=.09):x=tt(d);w=R.standard_normal(len(x));return np.diff(w,prepend=0)*np.exp(-x*42)
m=np.zeros(n);q=60/116;walk=[[45,48,52,51],[50,53,57,55],[45,52,48,47],[52,56,59,46]];ch=[[69,72,76],[69,74,77],[67,72,76],[68,71,76]];t=0;b=0
while t<D['total']:
    k=b%4;bar=b//4;add(m,t,bass(walk[bar%4][k]),.5);add(m,t,brush(),.05)
    if k%2: add(m,t,brush(.16),.13);add(m,t+q*.66,brush(),.05)
    if k==0 or(k==2 and bar%2): [add(m,t+(q*.66 if k else 0),vib(z),.07) for z in ch[bar%4]]
    t+=q;b+=1
T=np.arange(n)/SR;g=np.ones(n);sil=(T>C[2][0]-.15)&(T<C[2][1]+.75);g[sil]=0;g=np.convolve(g,np.ones(3000)/3000,'same');sp=np.interp(T,*zip(*sum([[(a-.2,0),(a,1),(e,1),(e+.3,0)] for a,e,_ in C],[])));m*=g*(1-.45*sp)*np.minimum(1,(D['total']-T)/1.2)
fx=np.zeros(n)
def whoosh():x=tt(.35);return np.convolve(R.standard_normal(len(x)),np.ones(20)/20,'same')*np.sin(pi*x/.35)**2
def popx():x=tt(.13);return np.sin(2*pi*(420*x+630*x*x))*np.exp(-x*32)
def ding():x=tt(1);return sum(np.sin(2*pi*f*x) for f in(1568,2093,3136))/3*np.exp(-x*5)*np.minimum(1,x/.002)
def slam():x=tt(.9);return np.sin(2*pi*(50*x+4*(1-np.exp(-x*20))))*np.exp(-x*7)+.35*sum(np.sin(2*pi*f*x) for f in(311,467,823,1210))/4*np.exp(-x*9)+.3*R.standard_normal(len(x))*np.exp(-x*50)
def scratch():x=tt(.32);return np.sin(2*pi*(900*x-1300*x*x))*np.exp(-x*7)*.6+np.convolve(R.standard_normal(len(x)),np.ones(6)/6,'same')*np.sin(pi*x/.32)
def alarm():x=tt(2.3);return np.sign(np.sin(2*pi*np.where((x*4)%1<.5,740,587)*x))*.2*np.exp(-x*.6)
def printer():x=tt(2.3);return R.standard_normal(len(x))*(np.sin(2*pi*13*x)>.2)*.25*np.minimum(1,(2.3-x)/.1)
add(fx,.05,alarm(),.22);add(fx,C[1][0]+.95,popx(),.35);add(fx,C[2][0]-.2,scratch(),.4)
for i in(1,3,4,5,6,9,10):add(fx,C[i][0]-.25,whoosh(),.55)
for i in range(8):add(fx,C[3][0]+3.6+i*.22,popx(),.22)
add(fx,C[3][0]+5.8,ding(),.22);add(fx,C[4][0]+.95,slam(),.75);add(fx,C[4][0]+3.7,slam(),.3)
add(fx,C[6][0]-.1,printer(),.18);add(fx,C[7][0]+1.1,ding(),.35);add(fx,C[7][0]+1.1,slam(),.3)
add(fx,C[8][0]+.15,popx(),.35);add(fx,C[9][0]-.05,slam(),.2);add(fx,C[10][0]+.3,slam(),.35);add(fx,C[10][0]+1.7,ding(),.2)
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02]);m*=vr*10**(-14/20)/rms(m)
sf.write('build/mix.wav',np.clip((v+m+fx*.5)*.65,-1,1),SR)
