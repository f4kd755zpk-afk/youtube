# Sound effects (run inside audio.py)
exec(open('../ep02/sfx.py').read().split('# cold open')[0])
_x=open('../ep03/sfx.py').read();exec(_x[_x.index('def chime'):_x.index('\n# cold open')])
_x=open('../ep04/sfx.py').read();exec(_x[_x.index('def honk'):_x.index("for k in('a1'")])
def water(a,d,g=.1):
    t=T(d);x=lp(R.standard_normal(len(t)),14)*(1+.8*sin(2*pi*.8*t));f(a,x*2.5*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3),g)
    for i in range(int(d*3)):f(a+R.random()*d,sweep(300+R.random()*300,700,.08,.5),g*.5)
def coo(a,g=.12):
    for i in range(3):t=T(.22);f(a+i*.26,sin(2*pi*(420+40*sin(2*pi*9*t))*t)*(1+.5*sin(2*pi*30*t))*sin(pi*t/.22),g)
def knock(a,n=3):
    for i in range(n):f(a+i*.2,thud(),.8);f(a+i*.2,popx(240),.3)
def clap(a,d,g=.05):
    for i in range(int(d*40)):f(a+R.random()*d,popx(900+R.random()*900),g)
def krk(a,n=6):
    for i in range(n):f(a+i*.05+R.random()*.02,popx(1200+R.random()*900),.22)
ring=lambda a:(f(a,bell(.6),.12),f(a+.7,bell(.6),.12))
def pull(a,b,s=1.5):
    while a<b-.5:f(a,rope(.7),.2);f(a+.5,thud(),.35);f(a+.5,clang(.15,300),.06);a+=s
for k in('a1','b1','c1','d1','e1','f1','g1','k1','m1'):day(k)
# under the statue
f(.05,boom(),.6);f(.1,clang(1.6,220),.16);f(A('o2')+.5,thud(),.9);f(frq('o2',.6),ding(1568),.12);f(A('o3')-.05,clang(1.4,180),.25);f(A('o3')-.05,thud(),.9);steps(A('o4'),B('o4'),.18,.3);f(frq('o6',.35),whoosh(.4),.25);f(frq('o6',.5),thud(),.5);f(frq('o6',.72),slide(.3),.25);f(A('o8')-.1,lp1(creak(.5)),.12);f(A('o9')-.05,ding(784),.12);f(frq('o10',.66),boom(),.5)
f(frq('o11',.5),whoosh(.4),.2);f(frq('o11',.5)+1.2,clang(.5,1900),.18);f(frq('o11',.5)+1.4,clang(.4,2300),.1);f(TI-.12,whoosh(.4),.35);f(TI,boom(),.9);f(TI,clang(1.4,300),.2);f(TI+.5,thud(),.6)
# the question
tick(A('a1'),frq('a1',.5),1,.1);steps(frq('a1',.5),frq('a1',.76),.5,.18);f(frq('a1',.8),lp1(creak(1)),.14);f(B('a1')+.05,thud(),.3);f(B('a4')+.02,boom(),.5);f(frq('a4',.5),rope(.9),.25);f(frq('a6',.45),thud(),.4);crick(A('a7'),A('a8')-.2)
steps(A('a9'),A('a9')+2,.45,.2);f(A('a10')+.3,thud(),.7);f(frq('a10',.56),clang(.3,1500),.12);f(frq('a10',.8),hit and clang(.4,700),.16);f(A('a11')-.1,lp1(creak(.5)),.1);f(frq('a13',.42),rope(1),.28);f(frq('a13',.72),rope(.5),.3);f(frq('a13',.78),thud(),.5)
# the deal
f(A('b1')+1.4,ding(1568),.15);f(frq('b1',.4),popx(200),.3);truck(frq('b1',.66),B('b2')-2,.08,3);f(frq('b2',.76),popx(700),.2);f(A('b5')+.5,ding(784),.16);f(A('b7')-.05,boom(),.4);f(A('b8')+.05,slide(.7),.3);f(frq('b8',.17),whoosh(.3),.2)
for i in range(4):f(frq('b8',.17)+i*.75,popx(380+i*60),.3)
f(frq('b8',.44),ding(1319),.16);f(frq('b8',.64)+1.4,smash()[:int(.3*SR)],.3);f(frq('b8',.64)+1.4,thud(),.6);f(frq('b8',.87),boom(),.5);f(frq('b12',.42),whoosh(.5),.18);crick(A('b15'),A('b16'));f(frq('b15',.42),ding(784),.12)
for i in range(4):f(A('b18')+.3+i*1.0,noise(.5)*sin(pi*T(.5)/.5),.03)
f(frq('b18',.52),ding(2093),.18);f(frq('b18',.56),ding(2637),.12)
# the wall of jackets
steps(A('c1')+.2,A('c1')+2.4,.4,.2);f(frq('c1',.34),whoosh(1.2),.12)
for q in(.22,.44,.64):f(frq('c3',q)+.42,thud(),.55);krk(frq('c3',q)+.42,3)
f(A('c4')+.4,popx(),.3);f(frq('c4',.85),ding(2093),.16);f(frq('c4',.9),ding(2637),.14);f(frq('c5',.62),boom(),.5);laugh(B('c8')-.05,4,300,.09);f(A('c9')+.3,popx(),.3);f(A('c9')+1.1,popx(480),.3);truck(frq('c9',.5),B('c9')+.3,.08,3);laugh(frq('c9',.55),5,330,.07)
# the jobs
water(A('d1')+1.5,B('d2')-A('d1')-1.3,.09);f(A('d2')+.3,thud(),.8);water(frq('d4',.3),B('d5')-frq('d4',.3),.09)
for i in range(5):f(frq('d4',.58)+i*.7,thud(),.25)
f(frq('d5',.75),sweep(300,160,.5,.8),.1)
for i in range(14):f(A('d6')+.6+i*.14,thud(),.25);f(A('d6')+.6+i*.14,popx(250+i*12),.14)
f(frq('d6',.42),whoosh(.4),.2);f(B('d6')+.02,ding(784),.1);f(A('d7')+.2,ding(1568),.14);f(A('d8')+.1,np.tanh(3*honk()),.1);f(frq('d9',.35),thud(),.4);clap(frq('d9',.42),4.6,.045);f(frq('d9',.42),cheer(2.4),.16);crick(A('d10'),frq('d10',.36))
for i,q in enumerate((0,1.25,2.5)):f(frq('d10',.34)+q,popx(400+i*80),.35);f(frq('d10',.34)+q,ding([1319,1568,2093][i]),.16)
f(A('d11')+2.3,ding(2093),.2)
# the screw
f(A('e1')+1.8,boom(),.4);f(frq('e1',.58),slide(.9),.12);tick(A('e3'),frq('e3',.55),.25,.1);ring(frq('e3',.72));ring(frq('e3',.72)+1.6);f(A('e6')+.1,slide(1.1),.3);f(A('e6')+1.3,thud(),.5);steps(A('e7'),frq('e7',.26),.2,.22)
for q in(.34,.44,.56,.67,.8):f(frq('e7',q),clang(.5,300),.12);f(frq('e7',q),thud(),.5)
tick(A('e9')-.1,B('e10')+.4,1,.1);f(frq('e11',.62),clang(.6,300),.16);f(frq('e11',.85),pno(60,2),.08);krk(A('e13')+.5);krk(A('e13')+.95);krk(A('e13')+1.4);krk(A('e15')+.95,9);f(A('e15')+.9,popx(),.2)
for i in range(3):f(A('e16')+.6+i*.5,slide(.2),.2)
ring(A('e18')+1);engine(frq('e18',.28),B('e18')-frq('e18',.52)+1,.05);truck(frq('e18',.28),frq('e18',.74),.1,4);tick(frq('e18',.74),B('e18'),.5,.15);f(frq('e18',.88),thud(),.8)
truck(A('e19')-.1,frq('e19',.24),.13,3)
for i in range(4):f(frq('e19',.26)+i*.25,thud(),.4-.07*i)
f(frq('e19',.34),sweep(300,120,.7,.6),.1);steps(frq('e19',.56),B('e19')+.2,.17,.3);f(A('e20')-.15,smash()[:int(.3*SR)],.15);f(A('e22')+.4,thud(),.9);f(A('e22')+.4,clang(.6,700),.12);f(frq('e22',.62),boom(),.6)
# the crew
for i in range(3):f(A('f1')+.3+i*.8,thud(),.5)
krk(frq('f1',.62)+.35,10);f(frq('f1',.62)+.35,thud(),1);f(frq('f2',.54),clang(.4,1200),.1);f(A('f4')+.2,thud(),.6);f(frq('f4',.35),slide(.4),.25);f(frq('f7',.1),popx(),.3);whistled(frq('f7',.42),frq('f7',.7),.04);f(frq('f8',.34),whoosh(.9),.18);f(frq('f8',.5),rope(.7),.18);hit(A('f10')-.08,.9)
# day 120
tick(A('g1')+1.2,A('g1')+2.6,.08,.06);f(frq('g1',.45),clang(.6,1500),.05);f(A('g2')+.1,np.tanh(3*sin(2*pi*(500+200*T(.5))*T(.5)))*sin(pi*T(.5)/.5),.07);f(A('g3')+.2,whoosh(.9),.2);f(A('g3')+1.3,clang(1.8,220),.22);f(frq('g5',.5),whoosh(.9),.2);f(B('g9')+.3,clang(.9,150),.35);f(B('g9')+.3,thud(),1.2);steps(frq('g11',.56),B('g11')+.2,.33,.3);f(A('g12'),clang(1.2,220),.1);f(frq('g12',.6),boom(),.7)
# up
f(A('h1')+1.5,thud(),.5);pull(frq('h1',.34),frq('h1',.62),1.2);f(frq('h1',.66),rope(1),.25);f(frq('h1',.64)+.5,popx(),.25);f(frq('h1',.64)+1.3,popx(480),.25);pull(A('h2')+.1,frq('h2',.56),1.1);f(frq('h2',.47),whoosh(.5),.2);pull(frq('h2',.78),B('h2'),1.1);f(A('h3')-.25,clang(1.3,260),.12);f(A('h5')-.15,clang(1.3,240),.1);f(A('h6')-.05,clang(1.8,330),.1);pull(A('h6'),frq('h6',.44),1.2);f(frq('h7',.5),slide(.4),.25);f(B('h7')+.02,rope(.5),.35);f(B('h7')+.05,twang(),.2)
q=A('h8')-.05;e=.42
while q<A('h9')-.15:f(q,thud(),.7);f(q,clang(.3,180+R.random()*60),.18);q+=e;e=max(.15,e*.88)
beat(A('h9'),B('h10')+.1,.8,.35);f(frq('h9',.36)+1.4,crash()[:int(.9*SR)],.3);f(HT-.03,crash(),.9);krk(HT+.05,12);f(HT+1,clang(1.5,200),.1);f(frq('h11',.1),boom(),.7)
# nobody lifts alone
f(A('i1')-.1,lp1(creak(.5)),.12);f(frq('i2',.62),ding(1319),.3);f(frq('i2',.66),slide(.7),.2);f(A('i5')+3.7,slide(.3),.2);krk(A('i6')+.3,4);tick(A('i6'),B('i7'),1,.12);f(A('i7')-.05,boom(),.5)
for i in range(18):f(A('i8')+.5+i*.17,thud(),.14+.03*i)
f(A('i12')-.08,hit and thud(),.7);f(frq('i14',.03),thud(),.6);f(frq('i14',.22),thud(),.6);f(frq('i14',.38),thud(),.7);f(frq('i14',.4),clang(.8,220),.14);f(frq('i14',.9),ding(2093),.14);f(frq('i14',.95),ding(2637),.12)
for i,k in enumerate(('i15','i16','i17')):f(A(k)-.05,whoosh(.25),.2);f(A(k)+.05,popx(300+i*90),.25)
for i in range(6):f(A('i18')+.1+i*.95,thud(),.55);f(A('i18')+.1+i*.95,popx(320+i*40),.25)
f(frq('i19a',.06),slide(.7),.3);f(frq('i19a',.3),squeak(700,.5),.06);f(frq('i19a',.3),slide(1),.3);beat(frq('i19a',.44),frq('i19a',.66),.6,.4);f(frq('i19a',.66)+.25,rope(.6),.45);f(frq('i19a',.66)+.25,hit and boom(),.7);f(frq('i19a',.85),ding(1568),.14)
f(A('i19')+1.2,thud(),1.1);f(A('i19')+1.2,clang(1.6,220),.2);f(frq('i19',.5)+.9,ding(2093),.2);f(frq('i19',.5)+.9,cheer(1.8),.14);f(A('i20')+.1,whoosh(1),.12);coo(A('i20')+1.25);f(A('i20')+2.3,popx(220),.5);f(A('i20')+2.35,sweep(500,200,.3,.7),.12)
# the signature
coo(A('j1')+1.5,.07);f(frq('j1',.45),slide(.35),.16);f(frq('j1',.53),slide(.5),.16);f(frq('j1',.7),thud(),.6);f(frq('j1',.72),ding(1568),.2);f(frq('j1',.74),ding(2093),.18);krk(frq('j2',.6),5);f(A('j3')-.05,boom(),.6)
# the doctor
for i in range(int((A('k5')-A('k1'))/1.1)):f(A('k1')+.3+i*1.1,sin(2*pi*880*T(.09)),.018)
f(B('k4')+.02,boom(),.6);f(A('k5')+.5,popx(),.25);f(A('k5')+.9,popx(480),.25);f(frq('k5',.27)+.5,ding(784),.14);f(A('k7')-.05,popx(700),.3);tick(A('k8')-.1,B('k8')+.3,.5,.15);steps(A('k9')-.1,A('l1')-.2,.17,.3);f(frq('k9',.5),sweep(300,800,.4,.6),.07);f(frq('k9',.72)+.5,thud(),.4);f(A('l1')-.25,smash()[:int(.3*SR)],.2);tick(A('l1'),B('l1')+.2,.5,.16)
f(frq('l3',.1),slide(.3),.2);f(frq('l3',.68),thud(),.4)
for i in range(6):f(frq('l6',.58)+i*.5,slide(.3),.13)
f(A('l7')+.35,lp1(creak(1)),.25);f(frq('l7',.3),boom(),.5);f(frq('l9',.2),whoosh(.6),.2);f(frq('l9',.53),ding(1319),.12)
# three people on the porch
f(frq('m1',.55)+.1,popx(),.25);f(frq('m1',.55)+.5,ding(1568),.18);f(frq('m1',.55)+2,ding(784),.14);knock(B('m2')-1.05);f(A('m3')-.15,lp1(creak(.5)),.14);f(frq('m7',.42),whoosh(1.4),.13);coo(B('m7')-1,.06);f(frq('m8',.3),slide(.3),.2);f(frq('m8',.62),rope(.8),.25);f(frq('m8',.85),boom(),.5);hit(A('m10')+1,.7);f(B('m10')+.03,boom(),.9)
f(A('n1')-.3,whoosh(.4),.4);f(frq('n1',.42)+.5,thud(),.6);f(frq('n1',.42)+.6,ding(1568),.16);f(B('n2')+.7,boom(),.7);f(B('n2')+.7,ding(1568),.12)
