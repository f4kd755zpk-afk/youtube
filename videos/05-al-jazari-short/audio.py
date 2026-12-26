import sys,numpy as np
sys.path.insert(0,'../../lib/neo');from synth import *;from mix import Mix
M=Mix(root=62,bpm=138);C,cut,end,A=M.C,M.cut,M.end,M.fxat
M.music(dict(hook=2,name=2,palace=1,how=0,chain=3,world=2,band=1,pegs=2,peacock=1,castle=2,season=1,lock=1,blood=1,pump=3,book=1,death=0,dubai=2,end=1),
 stops=[(C('hook',2)-.05,C('hook',2)+.3),(C('palace',3)-.05,C('palace',4)),(C('band',0),C('band',1)),(C('season',2)-.1,C('season',2)+.5),(C('blood',2)-.1,C('blood',2)+.4),(C('chain',1)-.1,C('chain',2)),(C('end',0),C('end',1))],
 bump=dict(hook=(C('hook',2)+.3,3),band=(C('band',1)+.6,3),pegs=(C('pegs',3),3),end=(C('end',2),3)))
def bird(f=2600,d=.13): x=X(d);return np.sin(2*pi*(f*x+f*3*x*x))*np.sin(pi*x/d)*.35
def gong(d=2.4): x=X(d);return sum(np.sin(2*pi*f*x)*np.exp(-x*q) for f,q in((196,1.4),(293,1.9),(411,2.4),(557,3),(803,4)))*.3*np.minimum(1,x/.004)
def trump(d=.9): x=X(d);f=330+220*np.minimum(1,x/.25)+18*np.sin(2*pi*27*x);p=2*pi*np.cumsum(f)/SR;return np.tanh(2.5*sum(np.sin(p*k)/k for k in range(1,7)))*np.sin(pi*np.minimum(1,x/d))**.6*.3
def chime(t,g=1.):
    A(t,gong(),.9*g);A(t+.02,ding(86,1.6),.25*g)
    for i in range(4): A(t+.35+i*.15,bird(2400+i%2*600),.4*g)
for k in M.ids[1:]: A(cut(k)-.2,whoosh(),.4)
for s in M.D['scenes']:
    for c in s['ch']: A(c[0]-.02,scratch(),.12)
def ticks(a,b,st=.5,g=.35):
    t=a;i=0
    while t<b-.05: A(t,tick(1500 if i%2 else 1100),g);t+=st;i+=1
ticks(.1,C('hook',2));A(C('hook',2)+.05,trump(),.7);chime(C('hook',2)+.75,.8)
A(C('name',1)+.55,boom(1.2),.8);A(C('name',0)+.25,ding(74,1.),.2)
A(C('palace',0)+.9,pop(),.3);A(C('palace',1)+.4,pop(300),.4);A(C('palace',3)+.2,pop(260),.35);A(C('palace',4)+.1,boom(1.),.8);A(C('palace',4)+.35,whoosh(.25),.4)
ticks(cut('how'),end('how'),.5,.3);A(C('how',1),sea(end('how')-C('how',1)),.45)
for i in range(6): A(C('how',2)+.2+i*.22,pop(180+i*18),.45)
A(C('chain',0)+.1,trump(.8),.6);A(C('chain',1)+.2,tick(900,.08),.7);A(C('chain',1)+.5,pop(300),.5);A(C('chain',2)+.35,noise(.12,4)*np.exp(-X(.12)*30),.9);A(C('chain',2)+.5,tick(700,.08),.6);A(C('chain',3)+.25,gong(),1.2);A(C('chain',4)+.1,creak(.7),.5);A(C('chain',4)+.6,ding(86),.25)
for i,n in enumerate((62,66,69)): A(C('world',i)-.02,ding(n+12,1.2),.25)
A(C('world',3)+.25,boom(1.8),1.)
A(C('band',0)+.4,creak(.9),.3);A(C('band',1)+.6,boom(1.),.7);A(C('band',2)-.1,sea(end('band')-C('band',2)),.3)
for i in range(4): A(C('band',1)+.12+i*.18,pop(350+i*60),.35)
o=lambda n,d:(np.sin(2*pi*hz(n)*X(d))+.25*np.sin(4*pi*hz(n)*X(d)))*np.minimum(1,X(d)/.03)*np.minimum(1,(d-X(d))/.05)*.3
for i,n in enumerate((74,78,81,79,78,74,75,74)): A(C('band',3)+i*.21,o(n+12,.2),.35)
for i in range(12): A(cut('pegs')+.1+i*.24,drum() if i%4==0 else tick(800,.06),.4)
A(C('pegs',1)+.3,scratch(.3),.4);A(C('pegs',3)+.05,scratch(.25),.7);A(C('pegs',3)+.3,scratch(.2),.7)
A(C('peacock',0)+.45,pop(200),.4);A(C('peacock',1),sea(end('peacock')-C('peacock',1)),.5);A(C('peacock',1)+.05,bird(1500,.35),.4)
for k in(2,3): A(C('peacock',k)-.05,creak(.45),.5);A(C('peacock',k)+.4,ding(84+k,.7),.25)
A(C('peacock',4)+.12,ding(91,1.2),.3)
A(cut('castle')+.45,boom(1.2),.7)
for i in range(6): A(C('castle',1)+.1+i*.25,tick(600+i*60,.06),.6)
A(C('castle',2)+.1,whoosh(.4),.6);A(C('castle',2)+.9,ding(79,1.5),.35);A(C('castle',3)+.5,creak(.5),.4)
A(C('season',1),creak(1.),.4);A(C('season',2),boom(1.),.8);ticks(cut('season'),C('season',1),.25,.2)
for i in range(4): A(C('lock',1)+.2+i*.22,tick(1900-i*150,.05),.8)
A(C('lock',1)+1.1,boom(.6),.5);A(C('lock',1)+1.12,ding(86),.35)
for i in range(4): A(C('blood',0)+.3+i*.5,pop(500),.35)
A(C('blood',0)+.9,pop(200),.4);A(C('blood',1)+.45,ding(80,.6),.2);ticks(C('blood',1),C('blood',2)-.1,.2,.2);A(C('blood',2)+.1,rip(),.6)
A(C('pump',0)+1.1,boom(1.4),.9);A(C('pump',1),creak(.9),.4);t=C('pump',2);i=0
while t<C('pump',3)-.15: A(t,noise(.22,16)*np.exp(-X(.22)*14),.7);A(t+.1,splash(.4),.25);t+=.63
A(C('pump',3)+.02,horn(.25),.2);t=C('pump',3)+.3
while t<end('pump')-.1: A(t,pop(75),.8);t+=.11
for i in range(12): A(C('book',0)-.05+i*.1,tick(2000+i*60,.03),.25)
A(C('book',1)+.28,boom(1.),.6)
for i in range(9): A(C('book',2)+i*.2,scratch(.12),.25)
A(C('book',3)+.4,tick(2600,.05),.7);A(C('book',3)+.55,tick(2100,.05),.5);A(C('book',3)+.68,tick(1700,.05),.4)
A(cut('death'),fire(max(.5,C('death',1)-cut('death'))),.35);A(C('death',1)+.1,noise(.5,3)*np.exp(-X(.5)*7),.4);A(C('death',1)+.5,ding(62,2.6),.35)
A(C('dubai',0)+.4,trump(.9),.55);A(C('dubai',1)+.2,crowd(1.4),.35);A(C('dubai',2)+.3,boom(1.),.7)
t=C('end',0)+.8
while t<C('end',1)-.15: A(t,ding(98,.12),.3);A(t+.12,ding(98,.12),.3);t+=.42
A(C('end',1)+.02,trump(1.1),.8);A(C('end',1)+.3,gong(),.8);A(C('end',2),boom(1.2),.7);A(C('end',3)+.05,boom(1.8),1.1);A(C('end',3)+1.3,pop(500),.4)
M.save()
