# Synthesized instruments and effects (numpy only, no samples, no copyright).
import numpy as np
from numpy import pi
SR=48000;R=np.random.default_rng(5);X=lambda d:np.arange(int(d*SR))/SR
hz=lambda n:440*2**((n-69)/12)
def add(b,t,x,g=1.):
    i=int(t*SR)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=g*x
def smooth(x,n): return np.convolve(x,np.ones(n)/n,'same')
def noise(d,n=1): return smooth(R.standard_normal(int(d*SR)),n)*np.sqrt(n)
def pluck(n,d=1.3,b=.5):  # Karplus-Strong lyre
    p=int(SR/hz(n));buf=smooth(R.uniform(-1,1,p),3);o=[];
    for _ in range(int(d*SR/p)+1): o.append(buf);buf=(b*buf+(1-b)*np.roll(buf,1))*.994
    o=np.concatenate(o)[:int(d*SR)];return o*np.minimum(1,(d-X(d))/.2)
def drum(f=62,d=.55): x=X(d);return np.sin(2*pi*(f*x+f*.6*(1-np.exp(-x*30))/30*6))*np.exp(-x*9)+.25*noise(d,6)*np.exp(-x*45)
def tick(f=2400,d=.05): x=X(d);return np.sin(2*pi*f*x)*np.exp(-x*110)
def drone(n,d): x=X(d);return sum(np.sin(2*pi*hz(n)*k*q*x+k)/k for k in(1,2,3,4) for q in(.997,1.003))/5*(1+.15*np.sin(x*1.7))
def whoosh(d=.4): x=X(d);return noise(d,14)*np.sin(pi*x/d)**2*.6
def boom(d=1.6): x=X(d);return np.sin(2*pi*(40*x+7*(1-np.exp(-x*8))))*np.exp(-x*2.8)+.3*noise(d,60)*np.exp(-x*6)
def splash(d=1.2): x=X(d);return (noise(d,5)*np.exp(-x*5)+noise(d,40)*np.exp(-x*3))*np.minimum(1,x/.01)*.5
def creak(d=.9): x=X(d);f=90+50*np.sin(x*5);p=np.cumsum(f)/SR;return (np.mod(p,1)**8-.1)*np.sin(pi*x/d)*np.sin(2*pi*520*x)*.8
def scratch(d=.16): x=X(d);return (noise(d,2)-noise(d,10)*.5)*np.sin(pi*x/d)*(.6+.4*np.sin(2*pi*38*x))*.35
def pop(f=380): x=X(.14);return np.sin(2*pi*(f*x+f*1.6*x*x))*np.exp(-x*28)*np.minimum(1,x/.002)
def ding(n=84,d=1.4): x=X(d);return sum(np.sin(2*pi*hz(n)*k*x)/k for k in(1,2.01,3.02))*np.exp(-x*4)*np.minimum(1,x/.002)/2
def march(d=.12): x=X(d);return noise(d,18)*np.exp(-x*35)
def fire(d): x=X(d);n=noise(d,30)*.25;q=np.zeros(len(x));[add(q,R.uniform(0,d-.02),noise(.012,2)*np.exp(-X(.012)*300),R.uniform(.2,1)) for _ in range(int(d*16))];return (n+q*.6)*np.minimum(1,x/.3)*np.minimum(1,(d-x)/.4)
def sea(d): x=X(d);return noise(d,24)*(.5+.4*np.sin(x*2.1))*np.minimum(1,x/.2)*np.minimum(1,(d-x)/.4)*.4
rms=lambda x:np.sqrt(np.mean(x**2)+1e-12)
def b808(n,d=.8): x=X(d);f=hz(n);y=np.sin(2*pi*(f*x+f*1.5*(1-np.exp(-x*40))/40));return np.tanh(y*2.2)*np.exp(-x*2.6)*np.minimum(1,(d-x)/.05)
def clap(): x=X(.22);n=noise(.22,2)-noise(.22,12)*.4;return n*(np.exp(-x*22)+.7*np.exp(-abs(x-.012)*300)+.6*np.exp(-abs(x-.024)*300))*.5
def hat(d=.045): x=X(d);n=R.standard_normal(len(x));return np.diff(n,prepend=0)*np.exp(-x*85)*.35
def rip(): # record scratch
    x=X(.42);f=700*np.abs(np.sin(x*17))+120;p=np.cumsum(f)/SR;return (np.sin(2*pi*p)*.6+noise(.42,4)*.5)*np.sin(pi*x/.42)**.5*.6
def horn(d=.5): x=X(d);v=sum((np.mod(f*x*(1+.01*np.sin(x*40)),1)*2-1) for f in(466,587,698));return smooth(v,5)/3*np.minimum(1,x/.01)*np.minimum(1,(d-x)/.08)
def crowd(d=1.6): x=X(d);return sum(noise(d,k)*np.sin(x*q+k)**2 for k,q in((9,7),(14,5),(22,9)))*np.sin(pi*x/d)*.35
