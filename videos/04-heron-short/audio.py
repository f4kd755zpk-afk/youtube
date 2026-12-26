import sys,numpy as np
sys.path.insert(0,'../../lib/neo');from synth import *;from mix import Mix
M=Mix(root=64,bpm=144);C,cut,end,A=M.C,M.cut,M.end,M.fxat
M.music(dict(hook=2,name=2,alex=2,ball=2,birds=0,vend=1,vend2=3,doors=1,secret=2,dragon=3,jug=1,cart=2,code=1,show=2,taxi=3,pump=3,organ=2,credit=1,why=1,wait=2,who=0,clue=0,lost=1,end=2),
 stops=[(C('hook',2),C('hook',2)+.75),(C('alex',3),C('alex',3)+.9),(C('birds',2)-.1,C('birds',3)),(C('credit',1)-.1,C('credit',2)),(C('code',1),C('code',1)+.7),(C('jug',4)-.1,C('jug',4)+.4),(C('why',0)+1.4,C('why',1)+.7),(C('organ',1)-.1,C('organ',1)+.15),(C('clue',2),C('clue',2)+.5),(C('end',2),C('end',3)+.4)],
 bump=dict(ball=(C('ball',2),3),doors=(C('doors',2)+.75,3),organ=(C('organ',1)+.15,3),credit=(C('credit',5),3),end=(C('end',3)+.4,3)))
steam=lambda d:(noise(d,2)-noise(d,8)*.4)*np.minimum(1,X(d)/.1)*np.minimum(1,(d-X(d))/.2)*.35
def chirp(f=2400,d=.13): x=X(d);return np.sin(2*pi*(f*x+f*3*x*x))*np.sin(pi*x/d)*.35
def slide(a,b,d): x=X(d);return np.sin(2*pi*(a*x+(b-a)*x*x/2/d))*np.sin(pi*x/d)*.4
for k in M.ids[1:]: A(cut(k)-.2,whoosh(),.4)
for s in M.D['scenes']:
    for c in s['ch']: A(c[0]-.02,scratch(),.12)
A(0,steam(C('hook',2)),.35);A(C('hook',1),boom(),.7);A(C('hook',2)+.75,pop(),.4);A(C('hook',2)+.78,slide(500,900,.3),.4)
A(C('name',1)+.92,boom(1.2),.9);A(C('name',0)+1.1,pop(480),.3)
A(cut('alex'),sea(C('alex',2)-cut('alex')),.45);A(C('alex',0)+.5,pop(),.3);A(C('alex',1)+.35,ding(84),.18);A(C('alex',2)-.4,pop(300),.3);A(C('alex',3)+.15,rip(),.5)
A(cut('ball'),fire(C('ball',1)-cut('ball')),.45);A(C('ball',1),steam(end('ball')-C('ball',1)),.6);A(C('ball',2)+.4,boom(),.8)
t=C('ball',1);g=.35
while t<end('ball')-.1: A(t,whoosh(.14),.4);t+=g;g=max(.09,g*.88)
t=cut('birds')+.1;i=0
while t<C('birds',2)-.15: A(t,chirp([2400,3100,2700,3600][i%4]),.45);t+=[.17,.11,.24,.13][i%4];i+=1
A(C('birds',1)+.25,creak(.6),.5);A(C('birds',3)-.02,boom(1.4),.8);A(C('birds',3)+.6,pop(300),.3)
A(C('vend',1)+.58,ding(91,.8),.4);A(C('vend',2)+.35,creak(.45),.5);A(C('vend',3),splash(1.),.45)
A(C('vend2',0)-.05,boom(1.2),.8);A(C('vend2',1)+.2,whoosh(.3),.4)
for i in range(9): A(C('vend2',1)+i*.14,ding(88+i%3*3,.4),.13)
A(C('doors',0)+.5,ding(76,1.6),.3);A(C('doors',0)+.55,ding(83,1.6),.25);A(C('doors',1)+.45,fire(end('doors')-C('doors',1)-.45),.5);A(C('doors',2)+.7,creak(1.2),.7);A(C('doors',2)+1.35,boom(),.8);A(C('doors',2)+1.4,crowd(1.),.6)
A(C('secret',1)+.2,sea(1.8),.6);A(C('secret',2)+.15,creak(1.),.6);A(C('secret',2)+1.05,boom(.9),.6);A(C('secret',3)+.35,ding(86),.25)
A(C('dragon',0)+.3,boom(1.4),.9);A(C('dragon',1)+.5,tick(1500,.08),.6);A(C('dragon',2)+.5,slide(1400,300,.25),.7);A(C('dragon',2)+.72,boom(.7),.8);A(C('dragon',3),steam(1.6),1.)
A(C('jug',0)+.8,pop(260),.35);A(C('jug',1),pop(420),.35);A(C('jug',2)+.3,tick(900,.08),.5);A(C('jug',3)+.1,sea(1.5),.8);A(C('jug',4),boom(2.),1.)
A(C('cart',0)+.8,boom(1.),.7)
for i in range(12): A(C('cart',1)+i*.14,tick(700+(i%2)*200),.25)
for i in range(9): A(C('cart',2)+i*.17,scratch(.12),.25)
for i in range(4): A(C('cart',3)+.35+i*.42,pop(400+i*60),.3)
for i in range(16): A(cut('code')+.1+i*.075,tick(3000-i%3*500,.02),.35)
A(C('code',1),slide(200,500,.4),.35)
A(C('show',0)+.45,whoosh(.7),.5);A(C('show',0)+1.2,crowd(1.),.5);A(C('show',1)+1.,boom(2.2),1.2);A(C('show',1)+1.05,noise(1.,60)*np.exp(-X(1.)*3),.6);A(C('show',2)+.1,pop(300),.3)
t=cut('taxi')
while t<end('taxi')-.15:
    if not C('taxi',1)<t<C('taxi',2): A(t,tick(520,.05),.5);A(t+.1,tick(430,.05),.4)
    t+=.26
for i in range(9): A(C('taxi',1)+i*.2,tick(2200),.35)
A(C('taxi',2)+.4,ding(88,.6),.25);A(C('taxi',2)+.8,ding(88,.6),.25);A(C('taxi',3)+.35,horn(.22),.2);A(C('taxi',3)+.65,horn(.3),.2)
A(cut('pump'),fire(C('pump',2)+1.1-cut('pump')),.7);A(C('pump',0)+.7,boom(1.),.6)
for i in range(6): A(C('pump',1)+i*.35,noise(.16,18)*np.exp(-X(.16)*25),.8)
A(C('pump',2),splash(1.8),.7);A(C('pump',2)+.8,steam(1.),.6);A(C('pump',2)+1.2,ding(84),.25)
o=lambda n,d:sum(np.sin(2*pi*hz(n)*k*X(d))/k for k in(1,2,3,4))*np.minimum(1,X(d)/.03)*np.minimum(1,(d-X(d))/.05)*.25
for i,nn in enumerate((76,80,83,88,83,80,76,83)): A(cut('organ')+.2+i*.24,o(nn,.22),.4)
A(cut('organ'),sea(end('organ')-cut('organ')),.3);A(C('organ',1)+.12,boom(1.),.9);A(C('organ',1)+.75,whoosh(.25),.4)
for i in range(4): A(cut('credit')+.2+i*.22,pop(350+i*50),.3)
A(C('credit',1),boom(1.4),1.1);A(C('credit',2)+.5,ding(74),.2)
for i in range(9): A(C('credit',3)+i*.17,scratch(.12),.25)
A(C('credit',5)+.68,ding(88),.25)
A(cut('why')+.1,steam(.5),.5);A(cut('why')+.7,steam(.4),.5);A(C('why',0)+.35,horn(.4),.14);A(C('why',0)+1.45,rip(),.6);A(C('why',1)+.72,boom(1.2),.8);A(C('why',2),fire(end('why')-C('why',2)),.7)
for i in range(18): A(cut('wait')+.2+i*.15,tick(1300+(i%2)*400),.25)
A(cut('wait')+2.3,horn(.5),.15);A(cut('wait')+2.3,steam(.9),.5)
A(C('who',1),boom(1.4),.7);A(C('who',2)+.25,scratch(.2),.5);A(C('who',2)+.95,scratch(.2),.5)
A(cut('clue')+.2,drone(52,2.4)*np.sin(pi*X(2.4)/2.4),.5);A(C('clue',1)+.4,pop(300),.35);A(C('clue',2)+.45,rip(),.45)
A(C('lost',0)+1.1,boom(1.),.6);A(C('lost',1)-.1,ding(83,2.),.3);A(C('lost',1),ding(88,2.),.25);A(C('lost',2)-.05,boom(1.),.8)
A(C('end',0)+1.05,ding(91,.7),.35);A(C('end',0)+1.2,rip(),.4);A(C('end',1)-.1,creak(.5),.4);A(C('end',1)-.05,ding(86,2.),.25);A(C('end',3)+.45,boom(1.8),1.1);A(C('end',3)+1.7,pop(500),.4)
M.save()
