# Sound effects (run inside audio.py)
exec(open('../ep02/sfx.py').read().split('# cold open')[0])
_x=open('../ep03/sfx.py').read();exec(_x[_x.index('def chime'):_x.index('\n# cold open')])
_x=open('../ep04/sfx.py').read();exec(_x[_x.index('def honk'):_x.index("for k in('a1'")])
_x=open('../ep05/sfx.py').read();exec(_x[_x.index('def water'):_x.rindex("for k in('a1'")])
def bus(a,g=.1):f(a,np.tanh(3*honk()),g)
def strain(a,b,s=.9):
    while a<b-.3:f(a,rope(.6),.16);f(a+.3,lp1(creak(.5)),.06);a+=s
def van(a,b,g=.1):engine(a,b-a+.3,g);f(b-.25,squeak(600,.3),.05)
def jingle(a,b,g=.05):
    q=a;i=0
    while q<b:k,u=TUNE[i%len(TUNE)];f(q,chime(k),g*min(1,(b-q)/.5+.25));f(q,chime(k-24),g*.35);q+=.21*u;i+=1
def sea(a,b,g=.05):
    q=a
    while q<b:
        d=min(3.4,b-q+.6);t=T(d);x=lp(R.standard_normal(len(t)),10);f(q,x*3*sin(pi*t/d)**1.5,g);q+=2.3
def splash(a,g=.3):t=T(.9);x=noise(.9);f(a,(x-lp(x,5))*exp(-t*5)*np.minimum(1,t/.01),g)
for k in('a1','b2','b4','b13','b15','c1','f1','j1'):day(k)
# cold open
f(.05,boom(),.5);f(frq('o1',.28)+.1,thud(),.8);strain(frq('o1',.45),frq('o1',.67),.7);f(frq('o1',.68),lp1(creak(.8)),.25);f(frq('o1',.68)+.35,ding(1568),.25);f(frq('o1',.68)+.4,ding(2093),.18);f(A('o2')-.1,boom(),.5);f(A('o3')-.05,popx(),.25);f(A('o4')+.3,thud(),.6);bus(frq('o4',.28)+.2,.06);f(frq('o4',.5)+.2,slide(.5),.2)
for i in range(7):f(A('o5')+.1+i*.42,clang(.08,2400),.14)
f(frq('o5',.44),clang(.4,2100),.18);crick(A('o6'),B('o6')+.3);f(A('o7')-.1,boom(),.6);van(frq('o8',.4),frq('o8',.6),.07);f(frq('o8',.4)+.3,thud(),.7);steps(frq('o8',.62),frq('o8',.86),.5,.3);f(frq('o8',.86),popx(),.3)
f(TI-.12,whoosh(.4),.35);f(TI,boom(),.9);f(TI+.6,popx(),.3)
# the wall
for i in range(8):f(A('a1')+i*.11,slide(.1),.15)
f(frq('a1',.64),rope(1),.35);f(frq('a1',.64)+.5,whoosh(.7),.25)
for i in range(6):f(A('a3')+.2+i*.3,popx(300+i*50),.22)
for k in('a5','a9','a12','a14','a19'):f(A(k)-.05,whoosh(.35),.25)
for i in range(5):f(A('a6')+i*.5,clang(.08,2600),.06)
f(frq('a6',.76),popx(),.25);water(A('a7'),frq('a7',.66)-A('a7'),.09);splash(A('a7')+.2,.2);splash(frq('a7',.34)+.5,.18);f(frq('a7',.66),squeak(700,.3),.1);f(frq('a7',.66)+.5,squeak(850,.3),.1);water(A('a8'),B('a8')-A('a8'),.06);f(frq('a8',.5)+.1,popx(480),.2)
f(frq('a9',.5)+.2,ding(1568),.25);f(frq('a9',.5)+.3,ding(2093),.18)
for q in(.6,.68,.84,.92):f(frq('a11',q),thud(),.35)
for q in(.76,.99):f(frq('a11',q),lp1(creak(.2)),.3);f(frq('a11',q),thud(),.6)
ring(frq('a12',.5)+.2);f(frq('a13',.42)+1.4,slide(.7),.3);f(frq('a13',.42)+2.1,thud(),.5)
for i in range(4):f(A('a15')-.35+i*.07,slide(.06),.2)
f(A('a17')-.1,clang(.15,900),.14);f(A('a18')+.3,popx(200),.3);f(A('a20')+.1,popx(300),.15);f(frq('a20',.5),boom(),.55)
# one hundred days
f(frq('b1',.34),lp1(creak(1)),.15);f(frq('b1',.34)+1,ding(1568),.15);f(frq('b1',.58)+.3,boom(),.55);bus(A('b2')+.5,.06);f(frq('b2',.26)+.4,slide(.15),.3);f(frq('b2',.26)+1.3,slide(.15),.3)
for i in range(10):f(frq('b2',.56)+i*.15,popx(300+i*30),.12)
for i in range(4):f(A('b3')+1.5+i*.25,popx(300+i*60),.25)
f(frq('b3',.5)+1.4,thud(),.5);f(A('b4')+1.1,whoosh(.4),.25);f(frq('b4',.68)+.1,clang(1.2,400),.14);f(A('b6'),clang(.8,500),.12)
for q in(0,.12,.23,.35):f(frq('b8',q),clang(1,420),.16);f(frq('b8',q),thud(),.5)
for i in range(3):f(frq('b8',.62)+.2+i*.4,clang(.2,900),.08)
f(frq('b8',.73)+.3,lp1(creak(.9)),.3);f(frq('b8',.73)+1.2,thud(),.7);f(A('b9')+.1,whoosh(.25),.2)
for i in range(9):f(A('b10')+i*.8,noise(.5)*sin(pi*T(.5)/.5),.03)
f(A('b11')+.3,lp1(creak(.6)),.2);f(A('b11')+.9,clang(.2,700),.05);crick(A('b12a'),frq('b12e',.7));f(frq('b12e',.3)+.5,popx(),.25);f(frq('b12e',.7),boom(),.35)
f(A('b13')+1.5,popx(),.3);f(frq('b13',.55)+.2,ding(1568),.3);f(frq('b13',.55)+.3,ding(2093),.22)
for i in range(14):f(frq('b13',.55)+i*.08,popx(260+i*12),.08)
f(A('b14')+.6,popx(),.25);f(A('b14')+1.1,slide(.15),.3);f(frq('b14',.3)+1.9,clang(.8,160),.3);f(frq('b14',.3)+2.0,thud(),.7);steps(frq('b14',.56),frq('b14',.77),.45,.6);f(frq('b14',.77)+.35,thud(),.35)
for i in range(3):f(A('b15')+1.1+i*.3,popx(300+i*70),.28);bus(A('b15')+1.2+i*.3,.03)
f(frq('b15',.5)+.1,slide(.3),.2)
# the trap
engine(A('c1'),frq('c1',.55)-A('c1'),.05);f(frq('c1',.55),boom(),.6)
for i in range(5):f(frq('c3',.34)+i*.22,slide(.12),.25);f(frq('c3',.34)+i*.22,popx(280+i*40),.2);f(frq('c3',.55)+i*.18,slide(.1),.18)
f(frq('c3',.72),thud(),.5);f(frq('c3',.865),thud(),.5);f(frq('c5',.62),boom(),.35);f(A('c8'),boom(),.5)
for i in range(7):f(frq('c9',.36)+i*.22,slide(.1),.14)
f(frq('c10',.38),popx(),.3);laugh(frq('c10',.38)+.1,3,300,.04);f(frq('c10',.72),slide(.5),.15);coo(frq('c10',.72)+.8,.05)
for q in(0,.28,.54,.78):f(frq('c11',q)-.15,static(.25),.12);f(frq('c11',q)-.15,beep(),.05)
f(B('c11')+.02,wh(79,.16),.06);f(B('c11')+.14,wh(75,.24),.06)
van(A('c12'),frq('c12',.3),.1);f(frq('c12',.3)+.1,squeak(600,.4),.08);f(frq('c12',.55)+.9,thud(),.6);f(frq('c12',.76),boom(),.7)
# the wrong man
f(A('d1')-.1,popx(),.15);f(A('d6')-.05,boom(),.4);f(frq('d7',.42)+.3,slide(.6),.25);f(frq('d7',.7)+.55,thud(),.35);steps(frq('d8',.62),B('d8')+.55,.5,.45);f(B('d8')+.45,lp1(creak(.5)),.16);drips(A('d11'),B('d13'),.05);f(B('d13')+.1,boom(),.5)
# the cake
steps(A('e1'),frq('e1',.38),.5,.25);f(frq('e1',.5),popx(200),.2);f(frq('e1',.66),lp1(creak(1.1)),.25);f(A('e2')-.12,clang(.1,1500),.3);f(A('e2')-.05,cheer(2.4),.2);f(A('e2')+.02,boom(),.5);f(A('e2')+.1,bell(.3) if 0 else popx(700),.3);f(A('e2')+.3,popx(600),.3)
f(frq('e3',.5),ding(1568),.2);f(frq('e4',.45)+.1,popx(),.25);f(A('e7')-.1,boom(),.4);f(frq('e7',.7)+.9,ding(784),.2);f(frq('e8',.33)+.3,thud(),.6)
for i in range(6):f(frq('e8',.7)+.7+i*.13,slide(.09),.18)
f(A('e9')-.05,boom(),.9);f(B('e9')+.13,slide(.3),.25);f(B('e9')+.13,boom(),.5);f(A('e10')-.05,whoosh(.3),.25);steps(A('e12'),frq('e12',.2),.22,.5);f(frq('e12',.2),lp1(creak(.9)),.25);f(frq('e12',.62)+.1,popx(200),.15);f(frq('e12',.8)+.3,lp1(creak(1)),.3);f(B('e12')+.03,boom(),.7)
for i,q in enumerate((.27,.38,.47)):f(frq('e13',q),popx(360) if i==0 else thud(),.4)
f(frq('e13',.82),boom(),.7)
# the slice
crick(A('f1'),B('f1'));drips(A('f2'),B('f6'),.05);knock(A('f7')+.9);f(frq('f7',.5)-.1,lp1(creak(.8)),.28);f(frq('f7',.7)+.3,popx(),.2);f(A('f12')+.3,ding(1568),.2);f(A('f12')+.4,ding(2093),.15);buzz(A('f13')+.1);ring(A('f13')+.5)
sea(A('f14'),B('f14')+.3,.07);coo(A('f14')+1,.03);f(A('f16')+.1,thud(),.6);f(frq('f17',.38)+1.3,popx(),.3)
# two hundred miles
van(A('g1')+.6,A('g1')+1.8,.1);f(A('g1')+1.7,squeak(600,.3),.07);jingle(A('g1')+1.2,A('g2')-.05,.06);jingle(A('g2'),B('g3'),.02);jingle(A('g4'),A('g6')-.1,.05);jingle(A('g6'),A('g8')-.2,.045);engine(A('g5'),A('g6')-A('g5'),.05)
for q in(0,.3,.58,.82):f(frq('g5',q),popx(320),.3)
for q in(.45,.62,.8):f(frq('g7',q),thud(),.3)
steps(A('g7a'),B('g7a'),.42,.35);strain(A('g7a'),B('g7a'),1.3);f(A('g9')-.1,ding(1568),.14);tick(frq('g9',.45),B('g9'),.25,.14);f(frq('g11',.27),thud(),.5);f(frq('g11',.33),popx(),.3);jingle(A('g11'),frq('g11',.27),.02);engine(frq('g11',.48),frq('g11',.8)-frq('g11',.48),.05);jingle(frq('g11',.48),frq('g11',.8),.02)
jingle(A('h1'),frq('h1',.42),.03);f(frq('h1',.8),whoosh(1),.25)
# the ocean
sea(frq('h1',.8),A('m8')-.2,.075);sea(frq('m9',.5),A('i4')-.1,.07);coo(A('h3')+.6,.03);coo(A('h11')+.3,.02)
f(A('h4')+.5,thud(),.4);f(frq('h5',.3),clang(1.5,200),.25);f(frq('h5',.56),slide(.3),.25);f(A('h6')-.05,boom(),.5);f(A('h7')-.05,boom(),.7);f(frq('h9',.22)+.4,rope(.9),.4);f(frq('h9',.46),whoosh(.9),.35);f(frq('h9',.68)+.1,slide(.7),.35);f(A('h10')-.05,boom(),.4)
laugh(frq('h12',.3)+.3,5,240,.06);f(frq('h12',.56),thud(),.5);f(frq('h13',.52),clang(.5,2100),.1);f(frq('h14',.37)+.3,slide(.3),.2);f(frq('h14',.6),ding(1047),.15);f(A('h15')+.2,ding(1319),.2);f(A('h15')+.35,ding(1568),.18);f(frq('h18',.2)+.1,clang(.4,2100),.14);f(A('h20')+1.2,ding(1568),.12);f(frq('h22',.48)+.1,popx(),.25)
splash(frq('h24',.5),.3);splash(A('h25')-.1,.25);splash(B('h25')+.1,.35);splash(B('h25')+.45,.3);f(B('h25')+.05,cheer(1.1),.14)
# the bus in the ocean
water(A('m2'),B('m2')-A('m2'),.1);f(frq('m2',.45),lp1(creak(1.2)),.35);f(frq('m2',.68),horn(.9),.1)
for q in(0,.14,.29):f(frq('m4',q),thud(),.4)
for i in range(4):f(frq('m4',.66)+.7+i*.22,popx(240-i*30),.3)
f(frq('m5',.48),thud(),.4);f(frq('m5',.76),thud(),.5);f(frq('m6',.3)+.1,boom(),.35);tick(frq('m6',.52),frq('m6',.76),.12,.1);f(frq('m6',.76)+.3,thud(),.3)
strain(A('m8'),frq('m9',.5),.55);beat(A('m8'),frq('m9',.5),.5,.3);f(frq('m9',.33),lp1(creak(.6)),.35);f(frq('m9',.43),lp1(creak(.6)),.4);splash(frq('m9',.5),.5);f(frq('m9',.5),whoosh(.6),.4);f(frq('m9',.5)+.9,thud(),.9);f(frq('m9',.5)+1,cheer(1.5),.15);bus(B('m9')+.1,.05);f(A('m10')+.2,ding(1568),.16)
# driving home
f(frq('i1',.62),thud(),.6);f(frq('i2',.4)+.3,slide(.4),.3);f(A('i3')+.2,ding(1568),.2);f(A('i3')+.3,ding(2093),.15);engine(A('i4'),B('i9')-A('i4'),.035);jingle(A('i4'),B('i4'),.025);f(frq('i5',.36),lp1(creak(.8)),.2);f(frq('i5',.62),slide(.3),.2)
for k,a,b in(('i6',.2,.9),('i7',.36,.9)):
    for i in range(10):f(frq(k,a+(b-a)*i/10),slide(.06),.12)
f(frq('i7',.6),boom(),.6);f(B('i7')+.2,boom(),.7);f(A('i8'),thud(),.5);f(frq('i8',.16),thud(),.7)
# day 300
engine(A('j1'),B('j1')-A('j1'),.05);f(A('j2')-.05,boom(),.6);tick(frq('j2',.5),B('j2'),.15,.08);f(frq('j3',.3),clang(.2,1900),.14);f(frq('j3',.55),lp1(creak(1.3)),.35);tick(A('j3')+2,A('k1')-.5,1,.13);drips(B('j3'),A('k1')-.6,.16);f(frq('j5',.44),boom(),.4);f(A('j7')-.1,boom(),.6);f(B('j7')+.02,boom(),1)
f(A('k1')-.3,whoosh(.4),.4);f(A('k1')+.4,thud(),.6);knock(frq('k1',.42)+.3);f(frq('k1',.72),whoosh(.3),.2);f(B('k2')+.7,boom(),.7);f(B('k2')+.7,ding(1568),.12)
for i in range(6):f(B('k2')+1+i*.25,popx(360+i*40),.2)
