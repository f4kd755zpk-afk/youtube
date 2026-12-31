# Sound effects (run inside audio.py)
exec(open('../ep02/sfx.py').read().split('# cold open')[0])
# the ice cream truck: an original music-box tune, slightly out of tune
def chime(k,d=.5):t=T(1.0);fq=hz(k)*1.004;return (sin(2*pi*fq*t)+.45*sin(2*pi*fq*3.01*t)*exp(-t*9)+.25*sin(2*pi*fq*5.4*t)*exp(-t*16))*exp(-t*4.2)*np.minimum(1,t/.003)
TUNE=[(76,1),(79,1),(84,1),(79,1),(81,1),(84,1),(79,2),(77,1),(81,1),(76,1),(79,1),(74,1),(71,1),(72,2)]
def truck(a,b,g=.13,start=0):
    q=a;i=start
    while q<b:
        k,u=TUNE[i%len(TUNE)];f(q,chime(k),g*min(1,(b-q)/.5+.25));f(q,chime(k-24),g*.35);q+=.21*u;i+=1
def cheerlet(a):f(a,cheer(1.8),.14)
def engine(a,d,g=.12):
    t=T(d);x=lp(R.standard_normal(len(t)),40)*3+np.tanh(2*sin(2*pi*46*t+.6*sin(2*pi*11*t)))*.5;f(a,x*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.4),g)
def hydr(a,d,g=.12):f(a,sweep(140,330,d,1),g*.6);engine(a,d,g)
def whistled(a,b,g=.08):
    p=0
    for k,d in[(84,.28),(86,.14),(88,.42),(84,.28),(91,.5),(89,.14),(88,.28),(86,.28),(84,.4),(81,.28),(84,.28),(86,.42),(88,.28),(84,.7)]:
        if a+p<b:f(a+p,wh(k,d),g)
        p+=d*1.05
def tick(a,b,e=.5,g=.09):
    while a<b:f(a,popx(1100),g);a+=e
frq=lambda i,q:A(i)+(B(i)-A(i))*q
# cold open
f(.1,thud(),.5);f(A('o2')-.05,sweep(300,800,.3,.4),.14);f(A('o2')+.1,clang(.6,220),.08);tick(A('o3'),frq('o3',.4));engine(frq('o3',.42),1.9,.2);f(frq('o3',.43)+.9,horn(.6),.05);f(frq('o3',.78)+.05,smash(),.6);hit(frq('o3',.78)+.35,1)
f(A('o5')+.8,sweep(260,420,.5,.6),.1);f(A('o6')+.05,popx(),.4);f(A('o6')+.9,popx(500),.4);f(A('o6')+1.9,popx(600),.45);f(B('o8')+.02,thud(),.45);f(A('o9')-.1,whoosh(.5),.2);f(frq('o10',.5),whoosh(.5),.35)
for i in range(14):f(frq('o10',.5)+i*.1,lp(noise(.05),4)*sin(pi*T(.05)/.05),.3)
f(frq('o10',.55),ding(1568),.22);f(A('o11')+.1,boom(),.6);tick(A('o12'),A('o12')+1.5,.5,.13);f(A('o12')+1.7,ding(1047),.12);engine(A('o13'),2.2,.2);hit(A('o14')-.1,.8)
f(TI,boom(),.9);f(TI,clang(1.4,300),.2);f(TI+.6,thud(),.7);f(TI+1,popx(),.4)
# the rope
for k in('a1','b1','c1','d1','e1','j1','k1','q1'):day(k)
drips(A('a2'),A('a6')+.3,.12);f(A('a3')+4.0,rope(.5),.25);f(B('a3')+.1,thud(),.8);f(A('a4')+.5,whoosh(.4),.25);f(B('a7')+.2,boom(),.5);f(frq('a9',.42),whoosh(1),.3);f(frq('a9',.42)+1.2,ding(1568),.16);f(A('a12')+.1,rope(1.2),.25);f(A('a13')+.2,rope(1.5),.25)
f(A('a15')+.35,sweep(700,260,.4,.5),.14);f(A('a15')+.8,rope(1),.4);f(A('a15')+.8,thud(),.8);f(frq('a15',.6),rope(1.6),.22)
# the truck that sings
f(A('b1')+1,popx(),.35);f(A('b1')+2.4,popx(300),.35);f(frq('b1',.62),whoosh(.4),.3);f(B('b2')-1,popx(),.35);f(A('b4')+.2,whoosh(1.2),.25);f(A('b4')+1.5,ding(1568),.16);engine(B('b4')+.1,2.4,.08)
truck(A('b6')+2.6,A('b7')-.1,.12);truck(A('b7')-.05,B('b7')+.6,.17,6)
for i in range(4):f(A('b7')+.9+i*.17,clang(.15,1200),.1)
truck(B('b7')+.65,frq('b8',.5),.15,2);truck(frq('b8',.5),B('b8')+.3,.17);engine(A('b8'),5.8,.07);cheerlet(frq('b8',.5)+.2);f(frq('b8',.5)+1.4,cheer(1.6),.1)
truck(B('b8')+.35,B('b12')+.5,.07,4);f(A('b12')+1.2,sweep(500,240,.4),.1)
f(A('c1')+2.2,ding(1568),.18);truck(frq('c1',.62),A('c2')-.1,.09,3);f(A('c2')+1,sweep(600,200,.6,.5),.13);f(A('c3')+.4,thud(),.4);f(frq('c4',.62)+1.3,thud(),.5);f(frq('c4',.62)+1.35,clang(.3,900),.05)
f(A('c7')+.1,whoosh(.4),.3);f(A('c7')+.6,thud(),.3)
for i in range(4):f(frq('c7',.36)+1.7+i*.48,slide(.3),.5)
f(A('c8')+.5,ding(1319),.18)
for i in range(6):f(frq('c11',.42)+.3+i*.52,slide(.42),.3)
for i in range(6):f(A('c12')+i*.5,slide(.35),.16)
whistled(A('c12')+1.2,A('c13')-.2,.1);f(A('c13')-.05,ding(2093),.18);f(A('c13')+.3,ding(2637),.1)
# nine minutes
f(A('d2')+.3,whoosh(1),.12);f(A('d3')+.1,bark(),.13);f(A('d3')+.45,bark(1.15),.13);f(A('d3')+1.95,popx(),.35);steps(A('d5'),frq('d5',.32),.2,.3);f(frq('d5',.4),thud(),.4);f(frq('d5',.62),popx(900),.3);f(frq('d5',.62),ding(1568),.14)
for i in range(9):f(frq('d5',.76)+.1+i*.13,lp(noise(.1),4)*sin(pi*T(.1)/.1),.25)
f(frq('d6',.68),ding(2093),.2)
for i,k in enumerate((72,76,79,84,79,76,72)):f(A('d7')+.1+i*.22,pno(k,1.4),.09)
f(A('d8')+.9,ding(2093),.22);f(A('d8')+1.0,clang(.5,1100),.08);f(frq('d10',.3)+.3,popx(),.35);f(frq('d10',.3)+.5,ding(1568),.16);f(frq('d10',.3)+1.9,popx(),.35);f(frq('d10',.3)+2.1,ding(2093),.18);f(A('d11')+.4,ding(1568),.2);f(A('d11')+.8,ding(2093),.2)
# the family business
f(A('e1')+1.6,popx(),.25);f(A('e1')+2.8,popx(600),.25);f(A('e2'),thud(),.4);f(frq('e2',.33),slide(.4),.3);f(frq('e2',.66),popx(),.35);f(A('e3')+1.3,popx(300),.35);f(frq('e3',.62),ding(1568),.2)
def static(d):t=T(d);x=noise(d);return (x-lp(x,3))*.4*np.minimum(1,(d-t)/.1)
f(A('e4')+.1,static(.7),.1);f(A('e4')+.8,sweep(300,420,.3,1.2),.14)
for i,k in enumerate((76,79,81,84,81,79)):f(A('e4')+.95+i*.2,pno(k,.8),.07)
f(frq('e4',.72),ding(1568),.2)
def honk():t=T(.32);return np.tanh(3*sin(2*pi*(330-90*t)*t)+1.5*sin(2*pi*660*t))*sin(pi*t/.32)**.5*.6
f(A('e5')+1.5,honk(),.16);f(A('e6')+.1,honk(),.2);f(A('e6')+.6,honk(),.2);f(A('e6')+1.1,ding(2093),.2)
for i in range(4):f(A('e7')-.14+i*.72,thud(),.5+.12*i);f(A('e7')-.14+i*.72,popx(300),.25)
hit(B('e7')-1.35,.8)
for i in range(5):f(A('e8')-.14+i*(frq('e8',.52)-A('e8')+.14)/5.7,popx(420+i*70),.4)
f(frq('e8',.55),rope(1.4),.25);f(A('e9')+.5,ding(1319),.15)
for i,q in enumerate((.34,.54,.74)):f(frq('e10',q),ding([1319,1568,2093][i]),.2);f(frq('e10',q),thud(),.4)
f(frq('e11',.4),ding(2093),.18);f(frq('e12',.5),popx(),.35);hit(frq('e12',.65),.8);f(frq('e13',.45),thud(),.9)
# two in the morning
def buzz(a):
    for i in range(2):f(a+i*.42,sin(2*pi*150*T(.3))*np.sign(sin(2*pi*31*T(.3)))*.8,.11)
buzz(A('f1')+1);buzz(A('f1')+1.9);f(A('f2')-.1,popx(700),.25)
for i in range(4):f(frq('f4',.52)+.2+i*.7,smash()[:int(.6*SR)],.16)
hit(frq('f4',.8),.8);steps(A('f5'),frq('f5',.6),.5,.16)
def crick(a,b):
    while a<b:f(a,(lambda t:sin(2*pi*4200*t)*(sin(2*pi*30*t)>0)*sin(pi*t/.2))(T(.2)),.02);a+=.45
crick(A('f6'),A('f7')-.2);engine(A('f6'),4.8,.05);f(A('f6')+1.7,noise(.7)*.2*sin(pi*T(.7)/.7),.12);truck(A('f7')-.08,B('f7')+.5,.21);f(A('f7')+.6,bark(.8),.05)
f(A('f8')+1.8,boom(),.6);laugh(B('f13')+.05,4,180,.09)
for i in range(3):f(A('f14')+i*(B('f14')-A('f14'))*.22,thud(),.6);f(A('f14')+i*(B('f14')-A('f14'))*.22,popx(350+i*60),.3)
laugh(frq('f14',.7),6,180,.1);laugh(frq('f14',.75),6,230,.07);hit(A('f15')+.6,.7);f(A('f18')-.05,beep(),.12);f(A('f18')+.3,rope(1.4),.2);truck(B('f18')+.05,B('f20')+.4,.055,5)
f(frq('f21',.52),whoosh(.8),.2);f(frq('f21',.8),ding(1319),.18)
# turn it over
f(A('g1')+.1,smash()[:int(.4*SR)],.18);f(frq('g1',.58)+.5,popx(200),.45);f(frq('g1',.58)+1.1,np.tanh(4*sin(2*pi*78*T(.35))*(sin(2*pi*26*T(.35))>0))*sin(pi*T(.35)/.35),.16);f(frq('g2',.66)-.05,clang(.12,1900),.12);f(frq('g2',.66)-.05,popx(1200),.3);buzz(A('g3')-.1)
f(A('g5'),whoosh(.5),.3);f(B('g5')+.05,thud(),.5);f(A('g7')+.1,ding(1047),.18);f(frq('g7',.8),ding(784),.18);beat(B('g7')+.2,A('g9'),1,.3);hit(A('g9')-.05,.8);engine(A('g10'),2.2,.22);f(A('g10')+.5,horn(.7),.05)
# not a cube
f(A('h2')+.6,popx(),.35);f(frq('h2',.4),thud(),.6);f(frq('h2',.7),popx(300),.4);engine(A('h3'),5,.14);hydr(A('h5')+.5,2.2,.24);f(A('h5')+.65,clang(1.6,170),.3);f(A('h5')+.65,thud(),.9);beat(A('h6'),A('h7')-.1,.42,.35);f(A('h7')-.1,boom(),.7);f(frq('h8',.6),popx(),.35)
f(A('h8')+.5,thud(),.4);engine(A('h8'),3.6,.09);f(A('h9')+.7,smash()[:int(.5*SR)],.14)
for q in(.3,.52,.72):f(frq('h10',q),thud(),.65);f(frq('h10',q),popx(300+q*400),.3)
f(frq('h10',.75),ding(2093),.12);f(A('h11')+.3,rope(1.6),.3);f(frq('h11',.5),sweep(120,300,1.3,.8),.13);beat(A('h11'),A('h12')-.2,.6,.3);f(A('h12')-.1,whoosh(.4),.2);hit(A('h13')-.05,1);f(A('h13')+.1,rope(1),.3);f(A('h13')+.8,ding(1568),.18)
f(A('h14')+.2,whoosh(.9),.35);f(A('h14')+1.2,thud(),1);f(A('h14')+1.25,clang(.5,300),.1);hydr(A('h15')-.1,3,.24);f(A('h15')+.6,clang(2,140),.25)
def crush(a,b,e=2.42):
    while a<b:f(a,slide(.9),.3);f(a+.95,clang(.9,120),.24);f(a+.95,thud(),.7);a+=e
crush(A('h16'),B('h16'));engine(A('h16'),B('h16')-A('h16'),.18);beat(B('h16'),A('h17')+.8,.7,.35);f(A('h16')+.2,rope(1.5),.2)
truck(A('h17')+1.2,B('h17')+.1,.09);truck(B('h17')+.15,frq('h18',.2),.22,8);f(B('h17')+.9,slide(.5),.3);f(B('h17')+.2,horn(.5),.04);truck(frq('h18',.2),B('h18')+.1,.12,3);f(frq('h18',.4)+.85,slide(.5),.35);f(frq('h18',.4)+1.2,popx(),.4)
truck(A('h19')-.2,B('h20')+.3,.07,7);f(frq('h19',.5),sweep(500,240,.4),.12);f(A('h20')-.1,ding(1568),.12)
for i in range(5):f(A('h21')+.4+i*.5,sin(2*pi*(230+20*sin(2*pi*7*T(.35)))*T(.35))*sin(pi*T(.35)/.35),.03)
# number four
f(A('i1')+.2,thud(),.7);steps(A('i1')+1,B('i1'),.7,.16);steps(frq('i2',.42),B('i2'),.6,.16)
for i in range(6):f(frq('i3',.3)+i*.12,popx(420+i*50),.32)
f(frq('i3',.62)+.36,sweep(500,240,.5),.12);hit(A('i5')-.05,.6);f(A('i6')+.7,np.tanh(4*sin(2*pi*78*T(.35))*(sin(2*pi*26*T(.35))>0))*sin(pi*T(.35)/.35),.14);f(A('i7')+.7,popx(),.35)
for i in range(4):f(A('i9')-.1+i*.55,popx(400+i*60),.3)
for i in range(5):f(frq('i9',.55)+i*.5,slide(.4),.3)
f(A('i10')+.1,slide(.6),.25);f(A('i10')+1.5,ding(1568),.2);f(A('i10')+1.7,ding(2093),.18);f(frq('i11',.36),sweep(420,180,.5,.5),.13);f(frq('i11',.72),popx(),.3)
# the bell
f(A('j1')+1.2,rope(1.6),.25)
for i in range(6):f(A('j2')+i*.42,rope(.35),.22)
f(A('j3')+.2,rope(1.8),.14);f(A('j4')+.2,rope(1),.22);f(frq('j5',.36),whoosh(.9),.2);f(frq('j5',.36)+.4,ding(1047),.12)
for q in(.72,.8,.88):f(frq('j6',q),thud(),.45)
f(frq('j7',.6),popx(),.3);f(A('j8')+1,whoosh(1.4),.2);f(A('j9')-.05,boom(),.8);hit(frq('j10',.55),.7)
def bigbell():t=T(3.2);return sum(sin(2*pi*620*q*t)*exp(-t*k)*g for q,k,g in((1,1.1,1),(2.0,1.5,.6),(2.98,2.2,.45),(4.2,3.4,.3),(5.4,5,.2)))*np.minimum(1,t/.002)
f(RB,bigbell(),.3);f(RB+.34,bigbell(),.12);beat(A('j14'),A('j16'),1,.3);f(B('j16')+.2,boom(),.8);drips(B('j17'),B('j19'),.1)
# the auction
def murmur(a,d,g):t=T(d);x=lp(R.standard_normal(len(t)),26)*(1+.5*sin(2*pi*3.1*t)*sin(2*pi*.7*t));f(a,x*3*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.5),g)
murmur(A('k1'),6.6,.06);f(A('k2')-.25,clang(.12,700),.12);f(A('k2')-.25,thud(),.7);f(A('k3')+1.2,ding(1319),.12);f(A('k4')+.1,ding(1047),.1)
for i in range(5):f(frq('k6',.3)+.3+i*.24,popx(420+i*50),.28)
for i in range(5):f(frq('k6',.3)+1.95+i*.2,popx(560+i*60),.28)
f(A('k7')+.1,ding(1319),.16)
for q in(.05,.4,.75):f(frq('k8',q),ding(1319*(1+q*.4)),.16);f(frq('k8',q),popx(),.3)
f(A('k9')+1.4,rope(.6),.12);f(A('k10')+.1,ding(1760),.17);hit(A('k11')-.05,1);f(A('k11')+.4,ding(1047),.12);murmur(B('k11'),1.8,.1);f(frq('k13',.72)+.1,popx(),.4);f(frq('k13',.72)+.2,ding(2093),.2);murmur(B('k13'),1.2,.1)
f(frq('k15',.18),popx(300),.35);f(frq('k15',.68),popx(360),.35);f(HM,thud(),1.2);f(HM,clang(.2,500),.3);f(HM,boom(),.8);f(HM+.15,cheer(1.7),.26);f(B('k19')+.6,thud(),1.2);f(B('k19')+.6,boom(),1.1);engine(A('k20'),3,.06)
# ten thousand
for i in range(20):f(A('l1')+i*.14,lp(noise(.05),4)*sin(pi*T(.05)/.05),.35)
f(A('l1')+.2,ding(1568),.14);f(frq('l1',.52),ding(1760),.14);f(A('l2')+.3,ding(2093),.25);f(A('l2')+.4,ding(2637),.15);f(A('l4')+.85,popx(700),.22);laugh(frq('l4',.55),7,150,.12);f(frq('l5',.42),whoosh(.4),.25)
for i in range(3):f(B('l6')+.05+i*.22,thud(),1.1);f(B('l6')+.05+i*.22,popx(150),.45)
f(A('l7')+.3,boom(),.5);f(A('m1')-.4,lp1(creak(.6)),.13);crick(A('m1'),A('m4'));f(A('m4')-.05,thud(),.7);f(frq('m3',.62),ding(1568),.16);hit(frq('m5',.62),1.1);f(A('m7')-.05,boom(),.7);f(frq('m9',.2),clang(1.2,1250),.05);f(frq('m9',.52),whoosh(.4),.15)
f(A('m12')+.2,slide(.8),.25);f(A('m12')+1.6,popx(250),.35);f(frq('m13',.6),boom(),.9);hit(A('m14')-.05,.7);f(B('m15')+.05,boom(),.6);steps(B('m15')+.35,A('q1')-.1,.4,.3)
# 4:51
tick(A('q1'),B('q9')+2,1,.12);f(frq('q2',.45),lp(noise(.3),5)*sin(pi*T(.3)/.3),.2);f(A('q3')+.2,clang(.7,1500),.05)
for i in range(2):t=T(1.4);f(A('q4')+.7+i*1.9,lp(R.standard_normal(len(t)),30)*sin(pi*t/1.4)**2*3,.09)
f(A('q6')-.05,thud(),.6);f(A('q8')-.05,thud(),.8);beat(A('q7'),BL,1,.32);f(BL,boom(),1.3)
f(A('n1')-.3,whoosh(.4),.4);f(A('n1')+1.4,thud(),.9);hit(frq('n1',.52),.9);f(frq('n1',.74),ding(1568),.18);f(A('n2')+.2,sweep(420,220,.6,.5),.09);f(B('n2')+.5,boom(),.7);f(B('n2')+.5,ding(1568),.12)
