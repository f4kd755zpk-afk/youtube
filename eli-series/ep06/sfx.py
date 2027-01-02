# Sound effects (run inside audio.py)
exec(open('../ep02/sfx.py').read().split('# cold open')[0])
_x=open('../ep03/sfx.py').read();exec(_x[_x.index('def chime'):_x.index('\n# cold open')])
_x=open('../ep04/sfx.py').read();exec(_x[_x.index('def honk'):_x.index("for k in('a1'")])
_x=open('../ep05/sfx.py').read();exec(_x[_x.index('def water'):_x.rindex("for k in('a1'")])
def bus(a,g=.1):f(a,np.tanh(3*honk()),g)
def strain(a,b,s=.9):
    while a<b-.3:f(a,rope(.6),.16);f(a+.3,lp1(creak(.5)),.06);a+=s
for k in('a1','b6','d7','e3','f1','g1'):day(k)
# six people and a rope
strain(.1,B('o1'));f(.05,lp1(creak(1.2)),.2)
for q in(0,.2,.315,.48,.62,.755):f(frq('o2',q)-.05,whoosh(.25),.2);f(frq('o2',q)+.15,popx(300),.2)
f(A('o5')+.2,whoosh(1.6),.18);f(frq('o5',.36)+.3,thud(),.8);f(frq('o5',.55)+.3,thud(),.7);strain(frq('o5',.75),B('o5')+.3);f(frq('o6',.34)+.9,popx(),.3);tick(A('o8'),frq('o8',.44),.5,.14);f(frq('o8',.46)+.25,ding(1568),.25);f(frq('o8',.46)+.3,ding(2093),.18);f(A('o9')+1.3,boom(),.7);f(A('o10')-.05,ding(784),.12)
for i in range(8):f(A('o11')+i*.42,popx(360+i*40),.22)
f(TI-.12,whoosh(.4),.35);f(TI,boom(),.9);f(TI+.5,thud(),.6);f(TI+.85,popx(),.3)
# day 121
for i in range(8):f(A('a1')+i*.11,slide(.1),.15)
knock(frq('a1',.34));f(frq('a1',.66)+.2,thud(),.7);f(frq('a5',.36),rope(.9),.3);f(frq('a5',.76),boom(),.6);steps(A('a6'),B('a6'),.45,.2);f(frq('a8',.5)+1,thud(),.6)
for q in(0,1.5,3):f(A('a10')+.3+q,clang(.4,400),.1)
f(A('a11')-.1,lp1(creak(1.2)),.16);f(frq('a13',.5)+.9,clang(.6,500),.16);f(frq('a13',.5)+1,ding(1568),.16);f(frq('a14',.5)+.2,thud(),.5);f(A('a15')+.4,ding(2093),.25);f(A('a15')+.5,ding(2637),.18)
# the bus
f(A('b1')+.4,ding(1568),.18);truck(frq('b1',.52),frq('b1',.8),.13,3);bus(frq('b1',.52)+.7);f(A('b3')+.5,popx(220),.35);engine(A('b4'),frq('b4',.56),.05);f(frq('b4',.56)+1.1,popx(),.3);f(A('b5')+.3,popx(),.3);f(A('b5')+.9,popx(480),.3);f(frq('b5',.5)+.6,popx(200),.35);truck(A('b6'),A('b6')+1.3,.1,3);f(frq('b6',.84),squeak(700,.4),.06)
for i in range(5):f(A('b7')+i*.5,popx(300+i*70),.25)
steps(A('b8'),frq('b8',.5),.3,.2);f(frq('b8',.55)+.42,crash(),.8);f(frq('b8',.55)+.42,smash(),.35)
for i in range(3):f(A('b9')+1.1+i*.75,smash()[:int(.4*SR)],.16);f(A('b9')+1.1+i*.75,thud(),.4)
f(frq('b9',.72)+.1,sweep(500,180,.6,.7),.1);f(frq('b11',.5)+.3,slide(.6),.2);hit(A('b12')+.1,.7);f(A('b12')+.45,thud(),.7);f(A('b16')+.1,popx(),.2);f(A('b16')+1,popx(480),.2)
for i in range(3):f(frq('b17',.36)+.4+i*.35,thud(),.45)
# the team
for k in('c2','c3','c4'):f(A(k)+.2,popx(),.3)
for i in range(10):f(frq('c2',.24)+.5+i*.28,thud(),.4);f(frq('c2',.24)+.5+i*.28,popx(240+i*30),.2)
f(frq('c2',.66)+.1,ding(1568),.2);f(frq('c2',.83)+.2,thud(),.4)
for i in range(4):f(frq('c3',.3)+.1+i*.7,noise(.5)*sin(pi*T(.5)/.5),.03)
f(frq('c4',.78),creak(.3),.06);f(A('c7')+.9,ding(1568),.12)
for i in range(4):f(frq('c8',.47)+i*.55,popx(400-i*40),.3)
f(A('c8')+1.3,boom(),.5);steps(A('c8'),A('c8')+.8,.35,.5);f(frq('c8',.72)+.15,thud(),.7);crick(frq('c8',.86),B('c8')+.4)
f(frq('c9',.6)+.2,lp1(creak(1.3)),.3);f(frq('c9',.6)+.3,rope(1.2),.2);f(B('c9')-.1,ding(1319),.18);f(A('c12')+.4,popx(),.3);f(frq('c12',.6)+.1,clang(1.2,260),.2)
for i in range(3):f(A('c15')+.5+i*.4,sweep(600,900,.2,.6),.07);f(A('c15')+.7+i*.4,sweep(900,600,.2,.6),.07)
f(A('c16')+.4,lp1(creak(.5)),.15);f(A('c16')+1.5,clang(.3,1500),.16);laugh(frq('c16',.4),5,300,.1);laugh(frq('c16',.4)+.3,4,360,.08)
for i in range(12):f(frq('c16',.62)+.2+i*.16,thud(),.3)
tick(frq('c16a',.56),frq('c16a',.56)+2.3,.6,.15);f(frq('c16a',.56)+2.3,clang(.3,1500),.2);f(frq('c16a',.56)+2.4,lp1(creak(.5)),.15)
f(frq('c19',.66),slide(.9),.3);f(A('c20')+.95,ding(1568),.25);f(A('c20')+1,ding(2093),.2)
for i,q in enumerate((0,.32,.75)):f(frq('c21',q)-.05,whoosh(.25),.22);f(frq('c21',q)+[.95,1.9,.8][i],thud(),.7);f(frq('c21',q)+[.95,1.9,.8][i],popx(320),.3)
# good days
f(A('d1')+2.3,ding(2093),.2);ring(A('d2'));ring(A('d2')+1.3);f(A('d2')+1.5,ding(1568),.15);f(A('d2')+2.7,ding(1760),.15);f(frq('d2',.52)+1.8,popx(),.35)
for k in('d2b','d2c','d2d','d2e','d2f'):f(A(k)-.05,popx(520),.28)
f(A('d2c')+.1,ding(2093),.12);water(A('d2d'),2.8,.06);f(frq('d2g',.5),boom(),.35);tick(A('d3'),B('d3'),1,.12);f(A('d5')+.1,rope(.6),.25);strain(A('d7'),frq('d7',.2));f(A('d7')+1.3,sweep(400,200,.5,.7),.1);f(frq('d7',.24),slide(.3),.15);f(frq('d7',.46)+.2,lp1(creak(1)),.25);f(frq('d7',.46)+1.3,ding(1568),.22);steps(frq('d7',.7),B('d8')+.1,.28,.3);engine(frq('d7',.7),B('d8'),.03);f(A('d9')+1,popx(),.3);f(A('d9')+1.5,popx(480),.3);crick(A('d10'),B('d15')+.4);f(A('d12')+.8,clang(.4,2200),.16);f(A('d15')+.5,clang(.3,1900),.08)
# something is wrong
truck(frq('e1',.3),frq('e1',.66),.08,4);f(frq('e1',.68),boom(),.5)
for i in range(4):f(A('e3')+1.2+i*.12,noise(.9)*np.exp(-3*T(.9)),.05)
f(frq('e3',.38),boom(),.4);f(frq('e3',.68)+.2,slide(.4),.25);steps(A('e3a'),A('e3a')+1.8,.45,.25);f(frq('e3b',.58)+.3,ding(1568),.18);laugh(A('e3f'),6,300,.1);laugh(A('e3f')+.4,5,350,.08);f(frq('e3f',.42),boom(),.6);f(frq('e4',.42)+.2,thud(),.5);f(B('e6')+.05,boom(),.5);steps(frq('e7',.46),B('e7'),.57,.25);f(A('e8')+.9,ding(2093),.16);f(frq('e8',.43)+2,clang(.15,900),.12);f(frq('e8',.43)+2,popx(200),.25);f(A('e9')-.05,whoosh(.3),.2);f(frq('e9',.3)-.05,whoosh(.3),.2);f(frq('e9',.54),boom(),.5);f(A('e11')+.5,rope(1),.2)
# the theater
f(frq('f1',.68),lp1(creak(1.2)),.2);f(frq('f1',.68)+.5,clang(1.5,160),.14);f(frq('f2',.36)+.1,thud(),.5);f(frq('f2',.72)+.4,ding(1568),.22);f(A('f3')+2,thud(),.4);f(A('f5')+1.5,popx(),.25);f(A('f9')-.1,pno(69,2.5),.1);f(A('f10')+3,sweep(500,180,.5,.7),.1);f(B('f11')+.02,boom(),.6)
# the big night
f(frq('g1',.62),lp1(creak(.6)),.14)
for i in range(20):f(frq('g2',.13)+i*.11,thud(),.22)
engine(frq('g2',.32),frq('g2',.57),.05);f(frq('g2',.32)+1.4,squeak(600,.4),.07)
for i in range(11):f(frq('g2',.58)+i/6,clang(.15,1600),.1)
steps(frq('g2',.77),B('g2'),.45,.5);f(frq('g3',.47),boom(),.4);f(frq('g3',.74)+.1,thud(),.5);f(frq('g5',.28)+.6,rope(.8),.35)
for i in range(6):f(frq('g5',.48)+i*.26,popx(380+i*50),.22)
strain(A('g7'),B('g8'),1.0);f(A('g7'),squeak(300,1.5),.03);tick(A('g8'),A('g9')-.1,1,.12)
f(frq('g9',.72)+.3,twang(),.4);f(frq('g9',.72)+.3,boom(),.8);f(A('g10')-.1,boom(),.5);f(B('g10')+.05,clang(1.5,160),.15);f(A('g12')+.9,whoosh(.5),.4);f(A('g12')+1.7,thud(),.8);f(A('g13')+.1,rope(.9),.5)
q=A('g13')+1
while q<A('g14')-.35:f(q,slide(.5),.2);f(q,rope(.5),.2);q+=.35
beat(A('g12'),A('g14')-.2,.5,.3);f(A('g14')-.08,rope(.4),.6);f(A('g14')-.05,thud(),1.2);f(A('g14')-.05,clang(1.6,200),.16);strain(A('g15'),B('g18'),.8);f(frq('g16',.6),slide(1),.25);f(frq('g17',.5)+.45,hit and thud(),1);f(frq('g17',.5)+.45,rope(.4),.4);strain(A('g20'),B('g20'),1);f(B('g20')+.1,ding(784),.1);strain(A('g21'),frq('g21',.8),1.1);f(B('g21')-.3,thud(),.35);f(B('g21')-.25,pno(48,3),.1)
tick(B('g22'),B('g24'),.5,.15);steps(frq('g23',.57),frq('g23',.76),.17,.3);f(frq('g23',.77)+.5,clang(.3,1700),.2);f(frq('g23',.77)+1.0,clang(.25,900),.3);f(B('g23')+.1,lp1(creak(.5)),.2);f(B('g25')+.05,cheer(1.4),.14)
# morning
coo(A('h1')+.4,.05);f(frq('h1',.45),lp1(creak(1)),.14);steps(A('h3')+1,A('h3')+2.5,.5,.3);f(frq('h4',.62)+.9,thud(),.5);f(A('h5'),popx(300),.25);f(frq('h6',.42),thud(),.5);f(A('h8')+.2,ding(1568),.22);f(A('h8')+1.9,ding(2093),.22);f(frq('h8',.8)+.3,thud(),.6);laugh(A('h9'),8,300,.08);laugh(A('h9')+.5,7,350,.07);laugh(A('h9')+2.4,6,280,.06);f(frq('h10',.7),rope(.6),.2);f(A('h11')+.6,popx(),.25);f(A('h13')-.05,boom(),.5);f(A('h14')+1.2,thud(),.6);laugh(A('h15'),7,300,.06);laugh(A('h15')+1.6,6,340,.05);f(frq('h15',.82),boom(),.5);f(frq('h16',.55)+.7,rope(.5),.35);f(frq('h16',.55)+.75,boom(),.7);f(A('h17')+.4,slide(.5),.25);f(B('h18')+.05,boom(),.9)
f(A('n1')-.3,whoosh(.4),.4);f(A('n1')+.2,clang(.9,300),.14);f(frq('n1',.42),whoosh(.4),.25);f(frq('n1',.7)+.2,boom(),.6);f(B('n2')+.7,boom(),.7);f(B('n2')+.7,ding(1568),.12)
for i in range(6):f(B('n2')+1+i*.25,popx(360+i*40),.2)
