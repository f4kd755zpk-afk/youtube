import sys,numpy as np
sys.path.insert(0,'../../lib/neo');from synth import *;from mix import Mix
M=Mix(root=60,bpm=140);C,cut,end,A=M.C,M.cut,M.end,M.fxat
M.music(dict(hook=2,name=2,life=2,shake=1,build=2,how=1,dir=2,drop=0,doubt=2,horse=3,won=3,inside=0,space=2,moon=1,pi=2,drama=1,death=0,sky=1,end=1),
 stops=[(C('hook',1)-.05,C('hook',1)+.6),(C('life',3)-.05,C('life',3)+.7),(C('shake',1)-.1,C('shake',2)),(C('how',4)-.1,end('how')),(C('drop',1)-.1,end('drop')),(C('won',1)-.05,end('won')),(C('pi',2)-.1,C('pi',2)+.5),(C('end',0),C('end',1))],
 bump=dict(name=(C('name',1)+.35,3),dir=(C('dir',2),3),drama=(C('drama',3),3),sky=(C('sky',1),2),end=(C('end',2),3)))
def rumble(d): x=X(d);return (noise(d,90)*1.4+np.sin(2*pi*38*x)*.5)*(.7+.3*np.sin(2*pi*9*x))*np.minimum(1,x/.12)*np.minimum(1,(d-x)/.3)
def clang(d=2.2): x=X(d);return sum(np.sin(2*pi*f*x)*np.exp(-x*q) for f,q in((520,2.2),(811,2.8),(1290,3.6),(1873,5),(2610,7)))*.28*np.minimum(1,x/.002)
def croak(d=.32): x=X(d);return np.tanh(3*np.sin(2*pi*(95+30*x)*x))*(.5+.5*np.sign(np.sin(2*pi*34*x)))*np.sin(pi*x/d)*.35
def buzz(d=.35): x=X(d);return np.tanh(3*np.sin(2*pi*165*x))*np.sin(pi*x/d)**.3*.25
def fall(d=.4): x=X(d);return np.sin(2*pi*(1100*x-900*x*x))*np.sin(pi*x/d)*.25
def hoofs(a,b,g=.6):
    t=a;i=0
    while t<b-.05: A(t,pop(150+40*(i%3)),g);t+=(.11,.11,.2)[i%3];i+=1
for k in M.ids[1:]: A(cut(k)-.2,whoosh(),.4)
for s in M.D['scenes']:
    for c in s['ch']: A(c[0]-.02,scratch(),.12)
A(.05,rumble(1.6),.8);A(C('hook',1)+.25,fall(),.8);A(C('hook',1)+.65,clang(),.8);A(C('hook',1)+.8,croak(),.7);A(C('hook',2)+.1,boom(1.2),.6)
A(C('name',0)+.3,ding(72,1.2),.25);A(C('name',1)+.35,boom(1.6),1.)
for i in range(4): A(C('life',0)+.1+i*.42,pop(280+i*60),.45)
A(C('life',1)+.3,boom(1.),.7)
for i in range(3): A(C('life',2)+.2+i*.45,ding(88,.3),.25)
for i in range(4): A(C('life',3)+.1+i*.2,pop(600),.35)
A(C('shake',1),rumble(max(.8,C('shake',2)-C('shake',1))),1.3);A(C('shake',1)+.05,boom(1.4),.9);hoofs(C('shake',2),C('shake',3));hoofs(C('shake',3)+.3,end('shake')-.2,.3)
A(C('build',0)+.9,boom(1.),.8);A(C('build',0)+1.05,clang(1.2),.2)
for i in range(8): A(C('build',1)+i*.16,pop(330+i*35),.4);A(C('build',2)+i*.16,croak(.14),.5)
for i in range(4): A(C('build',3)+.2+i*.14,ding(80+i*3,.5),.25)
A(C('how',0),rumble(max(1.,C('how',1)-C('how',0)+.4)),1.4);A(C('how',1)+.1,creak(.9),.6);A(C('how',2)+.25,pop(420),.5);A(C('how',3)-.1,fall(.42),.9);A(C('how',3)+.33,croak(.2),.7);A(C('how',4)+.02,clang(2.),1.1);A(C('how',4)+.03,boom(.8),.6)
for i in range(8): A(C('dir',0)+.1+i*.14,tick(800+i*110,.05),.5)
A(C('dir',1)+.2,horn(.25),.2);A(C('dir',2)+.15,ding(91,.8),.4);A(C('dir',2)+.3,ding(96,1.),.4);A(C('dir',2)+.7,croak(),.7)
A(C('drop',0)+.7,fall(.45),.8);A(C('drop',0)+1.2,clang(1.8),1.);A(C('drop',0)+1.35,croak(.25),.6)
for i in range(6): A(C('drop',1)+.5+i*.2,noise(.05,5)*np.exp(-X(.05)*60)*np.sin(2*pi*3900*X(.05)),.3)
A(C('doubt',0)+.1,crowd(1.2),.5);A(C('doubt',1)+.25,rip(),.6)
hoofs(cut('horse')+.05,C('horse',1)-.1,.7);A(C('horse',1)+.08,boom(1.4),1.)
for i in range(12): A(C('horse',2)+.2+i*.1,tick(900+i*50,.04),.4)
A(C('won',0)+.45,ding(84,1.4),.4);A(C('won',0)+.6,clang(1.4),.4);A(C('won',1)+.3,rip(),.4)
A(C('inside',0)+.3,creak(.9),.5);A(C('inside',1)+.2,boom(1.8),.7);A(C('inside',2)+.3,noise(.6,3)*np.exp(-X(.6)*6),.4);A(C('inside',3)+.1,crowd(1.4),.45)
for i in range(16): A(C('space',1)+i*.1,ding(84+(i*5)%17,.4),.14)
A(C('space',2)+.3,whoosh(1.2),.4);A(C('space',3)-.05,sea(max(.9,end('space')-C('space',3)+.1)),.7)
A(C('moon',0)+.3,ding(79,1.),.3);A(C('moon',1)+.05,ding(86,1.),.3);A(C('moon',2)+.2,pop(300),.4)
for i in range(6): A(C('pi',0)+.1+i*.2,scratch(.12),.35)
A(C('pi',1)+.4,boom(1.),.6);A(C('pi',2)+.2,ding(84,.8),.35)
A(C('drama',0)+.4,horn(.5),.4);A(C('drama',0)+.5,fire(1.3),.4);A(C('drama',1)+.2,noise(.4,2)*np.sin(pi*X(.4)/.4)*.3,.5)
for i in range(8): A(C('drama',2)+.1+i*.19,scratch(.13),.35)
A(C('drama',3)+.05,scratch(.25),.7);A(C('drama',3)+.2,boom(1.2),.9);A(C('drama',3)+.3,crowd(1.2),.5)
A(C('death',0)+.2,ding(60,2.8),.4);A(C('death',1)+.4,noise(1.,8)*np.exp(-X(1.)*3),.5)
A(C('sky',1)+.5,boom(1.2),.8);A(C('sky',2)+.05,whoosh(.7),.7)
for k in(.7,1.2): A(C('end',0)+k,buzz(),1.)
A(C('end',1)+.15,fall(.4),.7);A(C('end',1)+.5,clang(1.6),.8);A(C('end',2),boom(1.2),.7);A(C('end',3)+.05,boom(1.8),1.1);A(C('end',3)+1.3,pop(500),.4)
M.save()
