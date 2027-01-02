# Sound effects (run inside audio.py)
exec(open('../ep02/sfx.py').read().split('# cold open')[0])
_x=open('../ep03/sfx.py').read();exec(_x[_x.index('def chime'):_x.index('\n# cold open')])
def honk():t=T(.32);return np.tanh(3*sin(2*pi*(330-90*t)*t)+1.5*sin(2*pi*660*t))*sin(pi*t/.32)**.5*.6
def crick(a,b):
    while a<b:f(a,(lambda t:sin(2*pi*4200*t)*(sin(2*pi*30*t)>0)*sin(pi*t/.2))(T(.2)),.02);a+=.45
def murmur(a,d,g):t=T(d);x=lp(R.standard_normal(len(t)),26)*(1+.5*sin(2*pi*3.1*t)*sin(2*pi*.7*t));f(a,x*3*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.5),g)
# little wheels on a road: low rumble, rattle and wind
def roll(a,b,g=.2):
    d=b-a
    if d<.3:return
    t=T(d);e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.15);x=lp(R.standard_normal(len(t)),60)*4*(.7+.3*sin(2*pi*17*t));y=noise(d);y=(y-lp(y,5))*(sin(2*pi*23*t)>.75)*.35;f(a,(x+y)*e,g)
    w=lp(R.standard_normal(len(t)),9);f(a,w*(.6+.4*sin(2*pi*.5*t))*e,g*.9)
def snow_(a,d,g=.1):
    for i in range(int(d*9)):f(a+i/9+R.random()*.08,lp(noise(.06),4)*sin(pi*T(.06)/.06),g)
def crash():
    o=np.zeros(int(2.6*SR));add(o,0,boom(),1.5);add(o,0,smash(),1.2);add(o,.02,clang(2.4,130),.8);add(o,.05,clang(1.2,420),.3)
    for i in range(14):add(o,.12+R.random()*1.1,clang(.3,1500+R.random()*1600),.07)
    return o
gavel=lambda a:(f(a,thud(),1.2),f(a,popx(180),.5),f(a,clang(.12,500),.2))
def static(d):t=T(d);x=noise(d);return (x-lp(x,3))*.4*np.minimum(1,(d-t)/.1)
def buzz(a):
    for i in range(2):f(a+i*.42,sin(2*pi*150*T(.3))*np.sign(sin(2*pi*31*T(.3)))*.8,.11)
for k in('a1','b1','c1','d1','e1','f1','g1','k1','m1'):day(k)
# cold open
f(.05,thud(),.6);f(.1,popx(250),.35);roll(B('o1')+.05,A('o4')-.1,.2);f(frq('o3',.9),boom(),.4);f(A('o4')+.5,ding(1568),.18);f(A('o4')+.7,ding(2093),.16)
f(A('o5')+.3,clang(.3,900),.1);f(A('o5')+.9,popx(300),.4);roll(A('o6')-.15,B('o7')+.15,.2);f(A('o6')-.1,horn(.6),.05);tick(A('o8'),B('o8'),.5,.12);f(frq('o8',.8),thud(),.6)
snow_(A('o9')+.8,1.6);f(frq('o9',.3),ding(2093),.16);f(frq('o9',.66),whoosh(.4),.3);f(B('o9')-1.1,thud(),.8);f(A('o10')+2,thud(),.4);f(B('o10')-.7,boom(),.6);roll(A('o11')-.1,TI-.05,.2)
f(TI-.12,whoosh(.4),.35);f(TI,boom(),.9);f(TI,clang(1.4,300),.2);f(TI+.6,thud(),.7)
# the truck at 4:57
tick(A('a1'),B('a2'),1,.1);f(frq('a1',.72),popx(),.25);truck(A('a3')+.9,A('a4')-.1,.14);truck(A('a4')-.05,B('a5')+.3,.05,5);engine(A('a6'),B('a6')-A('a6')+.3,.18);truck(A('a6'),B('a6')+.2,.07,3);f(frq('a6',.5),horn(.5),.04)
tick(A('a7')-.1,B('a7')+.1,.5,.14);f(A('a8')-.15,smash()[:int(.5*SR)],.3);f(A('a8')-.15,thud(),.9);f(frq('a10',.1),whoosh(.3),.2);f(frq('a12',.3),rope(.6),.22);f(frq('a13',.1),slide(.25),.3);f(frq('a13',.3),thud(),.5);f(B('a13')-.3,ding(1568),.16)
f(A('a14')-.1,lp1(creak(.5)),.1);f(B('a17')+.1,boom(),.5)
# work
f(A('b1')+.9,popx(),.3)
for i in range(4):f(A('b3')+i*.62,popx(380+i*70),.38);f(A('b3')+i*.62,thud(),.35)
f(frq('b3',.45),whoosh(.4),.25);f(frq('b3',.45)+1.4,ding(1568),.18)
for q in(.12,.24,.36):f(frq('b4',q),thud(),.5)
f(frq('b4',.5),clang(1.4,620),.16);f(frq('b4',.58),clang(1.4,620),.14);f(frq('b4',.82),clang(.8,520),.07);f(A('b5')-.05,ding(1319),.14);f(frq('b6',.55),bell(.8),.14);f(A('b8')+.1,ding(1047),.12)
f(frq('b10',.3),thud(),.5);f(frq('b10',.9),thud(),.9);f(frq('b10',.9),clang(.3,300),.12)
for i in range(4):f(frq('b11',.05)+i*.32,clang(.15,1100),.1);f(frq('b11',.05)+i*.32,popx(300),.3)
f(B('b11')-1,ding(2093),.2);f(A('b12')+.1,boom(),.5);f(A('b13')+.9,ding(1568),.2);f(A('b13')+1.1,ding(2093),.2);snow_(A('b13')+1,1)
for i in range(7):f(frq('b15',.12)+i*.95,thud(),.4);f(frq('b15',.12)+i*.95,slide(.35),.2)
f(A('b16')+1.2,popx(900),.2);f(frq('b16',.3),clang(.2,1900),.1);f(frq('b16',.85),slide(.3),.25);f(frq('b17',.1),ding(1568),.16);f(A('b18')+.2,ding(2093),.24);f(A('b18')+.4,ding(2637),.16);f(B('b18')-.2,cheer(2),.12)
steps(A('b19')+1.2,B('b19')-.6,.32,.3)
# the bank
steps(A('c1')+1.2,B('c1'),.5,.18)
for a in(frq('c2',.15),frq('c2',.72)):
    for i in range(7):f(a+i*.12,popx(1000+R.random()*400),.12)
f(A('c3')-.05,np.tanh(4*sin(2*pi*78*T(.35))*(sin(2*pi*26*T(.35))>0))*sin(pi*T(.35)/.35),.14);hit(A('c4')-.05,.8);f(frq('c4',.5),thud(),.8)
for i in range(3):f(frq('c5',.08)+i*.35,beep(),.06)
steps(frq('c5',.5),B('c5')-.8,.2,.3);f(B('c5')-.9,whoosh(.6),.25);f(frq('c7',.1),whoosh(.7),.2);hit(frq('c7',.72),1);f(A('c8')+1.2,boom(),.4);f(frq('c9',.1),slide(.3),.25);f(frq('c9',.6),ding(1047),.14);f(frq('c9',.86),clang(1.2,500),.1);tick(A('c10'),B('c10')+.4,.5,.13);steps(A('c11'),B('c11'),.3,.35);hit(A('c12')-.08,.9)
# selling
f(frq('d2',.1),popx(),.35);f(frq('d2',.35),popx(480),.35);f(frq('d2',.6),popx(560),.35);truck(A('d3')+1,B('d6')+.2,.035,2);f(A('d7')+.1,ding(2093),.2);truck(frq('d7',.45),B('d7')+.4,.055,6);engine(frq('d7',.4),3.4,.06)
for i in range(7):f(frq('d8',.25)+i*.6,thud(),.45);f(frq('d8',.25)+i*.6,popx(300+i*40),.25)
f(frq('d10',.25),slide(.4),.25);f(B('d10')-.3,thud(),.4);f(A('d11')+.2,clang(1,440),.06);f(frq('d11',.8),ding(1047),.12);f(A('d12')+.2,lp1(creak(.5)),.12);f(A('d14')-.05,clang(1.8,330),.14);f(A('d15')+.2,ding(1319),.14);f(A('d16')+.4,boom(),.6)
# the empty house
crick(A('e1'),A('e2')-.1);f(frq('e1',.9),whoosh(.5),.07);f(A('e2')-.05,popx(700),.25);f(A('e2')+.3,slide(.25),.25);f(B('e4')+.05,slide(.25),.2);f(A('e5')-.03,thud(),.5);f(B('e9')+.05,boom(),.6);crick(A('e10')+.5,A('f1')-.3);f(frq('e10',.3),slide(.4),.2);f(frq('e10',.72),lp1(creak(.6)),.06);f(frq('e10',.95),clang(.15,2100),.05)
# five in the morning
f(A('f1')+.3,clang(1.6,440),.08);f(A('f2')-.1,lp1(creak(.5)),.1);f(frq('f4',.5),clang(.5,420),.16);f(frq('f4',.8),clang(.5,460),.16);f(frq('f5',.2),rope(1.2),.16);f(frq('f5',.34),clang(.6,300),.2);f(frq('f5',.34),thud(),.9)
for i in range(7):f(A('f8')+i*.42,slide(.28),.16)
f(B('f10')+.15,boom(),.6)
# the line
murmur(A('g1')+1.5,A('g3')-A('g1')-1.6,.06);f(frq('g1',.45),ding(1047),.12);f(frq('g2',.55),whoosh(1),.14);f(A('g3')-.05,thud(),.4);f(A('g4')+1,slide(.3),.2);f(B('g6')+.1,pno(60,2.4),.08);f(B('g6')+.25,pno(67,2.4),.07);f(frq('g8',.8),ding(1568),.2);f(A('g10')-.05,popx(),.3);f(frq('g11',.7),ding(2093),.18);f(frq('g11',.75),ding(2637),.12);f(A('g12')-.1,horn(.5),.05)
for i,q in enumerate((.02,.13,.22)):f(frq('g13',q),ding([1319,1568,1760][i]),.16)
for i in range(7):f(frq('g13',.25)+i*.09,clang(.15,1700+R.random()*900),.06)
f(frq('g13',.62),ding(2093),.2);f(frq('g14',.95),clang(.3,700),.1);f(frq('g14',.95),thud(),.5)
# eleven fifteen
f(A('h1')-.08,clang(1.6,330),.14);f(A('h2')+.3,ding(1319),.14);f(frq('h2',.5),thud(),.7);f(A('h3')+.6,boom(),.5);f(B('h6')+.1,whoosh(.9),.1);f(A('h8')-.1,thud(),.8);f(A('h11')+.2,ding(1568),.2);f(A('h11')+.45,ding(2093),.24);f(B('h11')-.1,cheer(1.8),.16)
f(frq('h12',.4),lp1(creak(.4)),.14);f(frq('h12',.65),thud(),.5);tick(A('h13'),frq('h13',.4),.5,.12);f(frq('h13',.55),rope(.6),.25);f(frq('h13',.82),smash()[:int(.4*SR)],.4);f(frq('h13',.82),clang(.8,900),.25);f(frq('h13',.82),twang(),.18)
for q in(.12,.24):f(frq('h16',q),clang(.2,1300),.1)
f(frq('h16',.56),thud(),.9);f(frq('h16',.56),clang(.4,300),.12);tick(A('h19'),frq('h19',.4),.5,.13);f(B('h19')-.6,thud(),.6);f(frq('h20',.65),whoosh(.5),.25);f(frq('h20',.92),ding(2093),.2);f(frq('h20',.92),ding(1568),.16);f(B('h21')-.5,slide(.5),.3)
# the hill
roll(A('i1')-.3,frq('i11',.33),.17);f(A('i2')-.15,horn(.6),.05);f(A('i5')-.05,ding(1568),.18);f(A('i6')+.6,rip(.8),.16);f(frq('i6',.7),slide(1),.4);f(frq('i6',.75),squeak(900,.5),.06)
f(frq('i7',.12),horn(.9),.08);f(frq('i7',.15),whoosh(.5),.35);f(frq('i7',.45),whoosh(.5),.35);laugh(frq('i7',.5),4,400,.08);f(B('i7')+.02,smash(),.8);hit(B('i7')+.02,1)
for i in range(3):f(A('i8')+.1+i*.22,thud(),.5)
f(A('i9')-.1,whoosh(.5),.25);steps(A('i9'),B('i10'),.16,.08);f(frq('i11',.33),thud(),1.3);f(frq('i11',.33),clang(1.2,180),.3);f(frq('i11',.33),boom(),.9);f(frq('i11',.7),ding(2093),.14)
# twenty-two steps
f(A('j1')-.08,clang(1.6,330),.14);f(frq('j1',.25),whoosh(1.2),.16);murmur(A('j2')-.3,3,.05);f(A('j4')+1.5,rope(1.2),.22);f(frq('j4',.6),rope(1.4),.25);f(B('j4')+.05,popx(200),.25);f(A('j6')+1.1,thud(),.8)
for i in range(7):f(frq('j9',.02)+i*(B('j9')-A('j9'))/7.4,thud(),.65);f(frq('j9',.02)+i*(B('j9')-A('j9'))/7.4,popx(320+i*45),.3)
f(A('j10')+.3,ding(2093),.2);f(frq('j11',.65),ding(1568),.18)
for a in(frq('j14',.02),frq('j14',.1),frq('j14',.3),frq('j14',.55),frq('j14',.7),B('j14')+.1):f(a,thud(),.9);f(a,clang(.4,170),.1)
f(A('j15')-.1,clang(.8,330),.08);f(A('j15')+1.8,thud(),1.2);f(A('j15')+1.8,boom(),.6);f(A('j17')+.4,ding(1568),.14);f(frq('j19',.3),clang(.3,500),.16);f(frq('j19',.3),rope(.6),.2);tick(A('j20')-.1,A('j22')+.2,.5,.15);beat(A('j21'),A('j23')-.2,1,.35);hit(A('j23')-.06,.8);f(A('j24')+.1,whoosh(1.2),.1);f(B('j24')-.3,whoosh(.5),.25)
f(A('j25')+.6,rope(1.2),.3);f(frq('j25',.75),slide(.6),.25)
q=A('j26')-.35;e=.36
while q<A('j28')-1.55:f(q,thud(),.75);f(q,clang(.25,210+R.random()*80),.12);q+=e;e=max(.17,e*.975)
roll(A('j27'),A('j28')-1.5,.16);f(A('j28')-1.3,ding(2637),.12);f(A('j28')-1.15,sweep(900,260,1,.6),.1);f(HM,crash(),.85);f(HM+.9,sweep(420,300,.8,.8),.06);f(HM+2,clang(1,1000),.06)
f(B('j29')+.05,lp1(creak(.5)),.14);f(A('j30')-.05,popx(200),.5);f(A('j30')-.05,whoosh(.8),.3);snow_(A('j30'),3.5,.14)
# eleven fifty-nine
gavel(A('k1')-.35);f(A('k2')+.2,clang(1,1200),.05);snow_(A('k3'),5.5,.1);murmur(A('k3'),6,.05)
for i in range(12):f(A('k4')-.1+i*.3,popx(500+i*40),.14)
f(B('k4')+.05,ding(1568),.15);hit(A('k5')+1,.8);f(A('k6')+.1,ding(784),.18);f(frq('k9',.35),whoosh(.4),.15);f(frq('k9',.62),whoosh(.4),.15);f(frq('k9',.95),ding(1319),.2);f(A('k10')+.1,whoosh(.9),.2);f(frq('k11',.9),thud(),.5);f(A('k12')+1,rope(.9),.3);f(frq('k13',.1),rope(1.1),.3);f(frq('k13',.3),clang(.8,160),.14);f(frq('k13',.65),slide(.5),.35);f(frq('k13',.85),slide(.4),.3)
for i,q in enumerate((.1,.62,.85)):f(frq('k14',q),ding([1568,1976,2093][i]),.2)
gavel(A('k15')+2.35);f(A('k15')+2.45,cheer(2.4),.3);f(A('k15')+2.5,ding(2093),.18);f(frq('k16',.66),thud(),.3);f(frq('k16',.72),thud(),.3);f(frq('k17',.75),ding(2637),.16);f(B('k18')-.3,ding(2093),.12)
# next item
gavel(A('l2')-.25);f(A('l3')-.05,whoosh(.3),.2);f(A('l4')+.5,clang(1.2,200),.08);f(A('l5')+.1,boom(),.5);hit(A('l8')-.05,.6);gavel(A('l9')+.28);f(A('l9')+.3,boom(),1);tick(A('l10')-.1,B('l10')+.8,.5,.13);f(frq('l12',.5),clang(1,900),.05);tick(frq('l12',.5),B('l12'),1,.13);f(frq('l13',.78),clang(.4,240),.28);f(frq('l13',.78),thud(),.9);f(frq('l16',.55),ding(784),.18);steps(A('l17')+.1,B('l17')-.3,.5,.25);f(B('l17')+.1,sweep(420,240,.6,.8),.1);f(B('l17')+.15,clang(.9,900),.08)
# one house
f(A('m1')+.5,clang(.3,1600),.06);f(A('m1')+2.2,thud(),.2);f(A('m2')+.9,thud(),.6);f(A('m3')-.05,ding(1568),.2);f(A('m3')+.1,ding(2093),.16);f(A('m4')+2.25,popx(250),.35);whistled(A('m5')+1.3,B('m5')+.3,.07);whistled(frq('m5',.7),B('m5')+.9,.025);crick(A('m6'),A('m7')-.2);f(frq('m7',.62),slide(.5),.25);hit(A('m9')+.5,.8);f(frq('m9',.6),boom(),.6);f(B('m10')+.1,thud(),.5)
f(frq('m12',.25),lp1(creak(1.1)),.08);f(frq('m12',.4),boom(),.5);f(frq('m12',.82),whoosh(.6),.25);f(B('m13')-.1,lp1(creak(.5)),.12);f(B('m13')+.35,thud(),1.1);f(B('m13')+.4,boom(),.9);steps(B('m13')+.8,A('n1')-.1,.45,.35)
f(A('n1')-.3,whoosh(.4),.4);f(A('n1')+1.3,popx(),.35);hit(frq('n1',.8),1.1);f(frq('n1',.8),smash(),.4);f(A('n2')+.2,sweep(420,220,.6,.5),.09);f(B('n2')+.5,boom(),.7);f(B('n2')+.5,ding(1568),.12)
