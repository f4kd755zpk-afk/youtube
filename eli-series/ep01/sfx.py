# Sound effects from the title card to the end (run inside audio.py)
def f(t,x,g):add(fx,t,x,g)
def bell(d=.9):t=T(d);return (sin(2*pi*1180*t)+sin(2*pi*1480*t)+.4*sin(2*pi*2960*t))*(.55+.45*np.sign(sin(2*pi*22*t)))*np.minimum(1,(d-t)/.05)*.5
def clang(d=2.2,b=310):
    t=T(d);return sum(sin(2*pi*b*q*t)*exp(-t*k)*w for q,k,w in((1,2.2,1),(2.76,3,.8),(5.4,5,.6),(8.93,8,.4),(1.51,2.6,.5)))*.5+lp(R.standard_normal(len(t)),4)*exp(-t*40)*1.5
def pno(k,d=3.2):
    t=T(d);return sum(sin(2*pi*hz(k)*h*(1+.0004*h*h)*t)*exp(-t*(1.1+.55*h))*w for h,w in((1,1),(2,.5),(3,.28),(4,.14),(5,.08),(6,.05)))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.1)
def rainx(d):t=T(d);x=noise(d);return (x-lp(x,6))*.5*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)
def wh(k,d):t=T(d);return sin(2*pi*hz(k)*t+.25*sin(2*pi*6*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)
def bark(p=1):t=T(.2);ph=2*pi*np.cumsum((420+260*sin(pi*t/.2))*p)/SR;return (np.tanh(3*sin(ph))+.5*lp(noise(.2),3))*sin(pi*t/.2)
def beep():t=T(.1);return np.sign(sin(2*pi*1900*t))*.4*np.minimum(1,(.1-t)/.01)
def slide(d):t=T(d);x=lp(R.standard_normal(len(t)),14);return x*3*(.6+.4*sin(2*pi*9*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
def smash():t=T(1.2);x=R.standard_normal(len(t));return lp(x,5)*exp(-t*7)*2+sin(2*pi*60*t)*exp(-t*9)*1.4+x*exp(-np.abs(t-.18)*30)*.35*(t>.15)
drip=lambda:popx(900);step=lambda:lp(noise(.07),10)*exp(-T(.07)*45)*2.5
def steps(a,b,e,g=.3):
    k=0
    while a+k*e<b:f(a+k*e,step(),g);k+=1
def drips(a,b,g=.10):
    t=a
    while t<b:f(t,drip(),g);t+=1.7+R.random()*.9
def laugh(t0,n=5,fr=300,g=.10):
    for i in range(n):
        t=T(.13);f(t0+i*.17,np.tanh(2*sin(2*pi*np.cumsum(fr*(1.15-t))/SR))*sin(pi*t/.13),g)
f(TI,boom(),.9);f(TI,clang(1.2,520),.10);f(A('k1')-1.75,thud(),.8);f(A('k1')-1.35,popx(),.4)
# kitchen
for i in range(7):f(A('k5')+1.3+i*.07,whoosh(.1),.35)
f(B('k6')-.1,sweep(700,300,.35,.4),.12)
for a,o in(('k9',-.35),('k10',-.3),('k12',.05)):f(B(a)+o,thud(),.95)
f(A('k13')-.1,ding(1047),.08);f(A('k19')+.1,popx(),.2)
for i in range(26):f(A('k19')+1.05+i*.085,lp(noise(.03),4),.18)
f(B('k19')+.1,ding(1568),.16);f(B('k20')+.25,bell(1.1),.16)
# fridge
f(B('f2')-.1,sweep(900,160,.6),.25);f(B('f2')-.1,lp1(creak(.5)),.3);f(B('f3')-1,slide(1.4),.5)
b0=A('f4')-.14
for i in range(1,30):
    if b0+i*.42<A('f5')-.3:
        f(b0+i*.42,thud(),.75 if b0+i*.42<B('f4') else 1.1)
        if b0+i*.42>B('f4')-.1:f(b0+i*.42,clang(.7,190+R.random()*60),.16);f(b0+i*.42,boom(),.35)
for k in('f5','f6'):f(A(k)+.75,smash(),.8);f(A(k)+.75,boom(),.45)
f(A('f7')+.35-.3,whoosh(.4),.4);f(A('f7')+.35,boom(),.9);f(A('f7')+.35,thud(),1.1);f(B('f7')+.5,ding(1318),.10)
f(B('f8')+.35,popx(180),.35);t=T(1.6);f(B('f8')+.4,sin(2*pi*118*t)*np.minimum(1,t/.2)*np.minimum(1,(1.6-t)/.3),.05);f(B('f8')+1.2,popx(600),.3)
f(A('f9')+.9,whoosh(.3),.35);f(A('f9')+1.05,thud(),.5);laugh(A('f11')+.15,8,520,.09)
for i in range(8):f(A('f16')+.5+i*.2,lp(noise(.12),5)*sin(pi*T(.12)/.12),.3)
f(A('f19')+.3,popx(200),.3)
f(A('f20')-.3,rainx(B('g5')-A('f20')+.3),.10);f(A('g5'),rainx(B('g28')-A('g5')),.032)
steps(A('r1'),B('r3')+.9,.63,.4);steps(A('g1'),A('g1')+2,.5,.4);f(A('r3')+.7,thud(),.7)
# gym
drips(A('g2'),B('g8'),.2);drips(A('g20'),B('g28')+1);f(A('g4')+.5,drip(),.4)
for i in range(6):f(A('g5')-.4+i*1.05,whoosh(.7),.18)
f(B('g8')+.2,lp1(creak(.4)),.2);f(B('g8')+.6,boom(),.9);f(B('g8')+.6,thud(),1)
f(B('g13')+.1,lp1(creak(1.8)),.22);f(DR,whoosh(.18),.3);f(DR+.18,clang(2.4),.55);f(DR+.18,boom(),.7);f(DR+.42,clang(1.2,340),.2);f(DR+.6,clang(.8,360),.1)
for i in range(3):f(A('g15')+1.4+i*.35,whoosh(.25),.3)
for i in range(4):f(B('g19')-.55+i*.1,popx(380+i*70),.3)
f(B('g21')-.15,thud(),.9);f(B('g21')-.1,sweep(300,120,.5,.2),.1)
# the deal
f(A('h1')+.4,ding(2349),.12);f(A('h1')+.5,ding(2794),.10);f(A('h2')+1.2,popx(),.3)
for i in range(3):f(A('h3')+1+i*.55,popx(300+i*80),.35)
for t0 in(A('h6'),A('h6')+1.15,A('h7')+.1,A('h7')+1.6):f(t0,whoosh(.25),.35);f(t0+.55,thud(),.5)
for i in range(20):f(A('h8')+i*.08,popx(500+i*25),.09)
f(A('h8')+1.6,boom(),.7);f(A('h12'),ding(2349),.10);f(A('h12')+.9,lp1(creak(.5)),.12)
for i in range(11):f(B('h14')+.4+i*.09,popx(300),.28)
f(B('h14')+1.7,boom(),1);f(A('h15')+.1,ding(1568),.18);f(A('h15')+.2,ding(2093),.18);f(B('h15')+.2,thud(),.8)
# training days
for k in('a1','a4','a5b','a6','b1','c1','e1','p1','z4'):f(A(k)-.05,thud(),.7);f(A(k)-.05,clang(.9,440),.05)
for i in range(4):f(A('a1')+1.3+i*.9,clang(.4,500),.05)
x=T(.7);f(A('a2')+.75,lp(R.standard_normal(len(x)),40)*(.5+.5*np.sign(sin(2*pi*13*x)))*4*sin(pi*x/.7),.45);f(B('a2')+.05,popx(200),.4);f(A('a3')+.8,popx(),.35)
for i in range(8):f(A('a5')+i*.45,lp(noise(.25),4)*sin(pi*T(.25)/.25),.25)
steps(A('a5b'),B('a5b')+.8,.3,.35);f(A('a6')+1.6,ding(1568),.10);f(A('a7')+1.4,popx(),.35);f(B('a7')-.6,thud(),.8)
for i in range(8):f(A('a8')+.4+i*.62,sweep(1200,2200,.08),.05)
f(A('a9')+1.3,popx(180),.2);f(A('a10')+.75,ding(1319),.12);f(B('a10')-.45,ding(1568),.12)
for i in range(3):
    for j in range(5):f([A('a11')+.1,A('a11')+1.25,A('a11')+2.3][i]+j*.09,lp(noise(.06),3),.18)
f(A('a12')+1.6,slide(1),.35);f(A('a12')+2.4,boom(),.4)
# Voss
steps(A('b1'),A('b1')+3.3,.45,.3);f(A('b2')+.1,popx(),.3);f(A('b2')+1,ding(1568),.12);x=T(2.4);f(A('b3')+.4,(sin(2*pi*52*x)+.6*sin(2*pi*78*x)+.5*lp(R.standard_normal(len(x)),50)*3)*(.7+.3*sin(2*pi*13*x))*np.minimum(1,x/.3)*np.minimum(1,(2.4-x)/.6),.22)
for i in range(3):f(A('b4')+3+i*.2,ding(2349+i*300),.07)
laugh(B('b5')+.1,4,170,.10);steps(A('b7'),B('b7')+.5,.24,.3)
f(A('b8')+.3,thud(),.6)
for q in(150,180,210,165):laugh(B('b10')+.15+R.random()*.25,7,q,.10)
f(A('b13')+.4,lp(noise(.5),4)*sin(pi*T(.5)/.5),.3);f(A('b14')+1.15,popx(),.2);f(A('b14')+2.5,popx(),.2);f(A('b15')+.4,whoosh(.35),.35)
steps(A('b17'),B('b18')+.2,.39,.38);f(B('b18')+.3,popx(150),.5)
# the run
for i in range(2):f(A('c1')+.6+i*1.5,lp(noise(1),40)*sin(pi*T(1)/1)*(.6+.4*sin(2*pi*24*T(1))),.5)
f(A('c2')+1.15,boom(),.7)
for i in range(3):f(A('c2')+1.2+i*.2,beep(),.14)
steps(A('c4')-.1,B('c5')+.1,.24,.4);steps(B('c5')+.1,A('c6')+2.6,.24,.4)
for q in(.38,.62,2.75,2.98):f(B('c5')+q,bark(1+R.random()*.1),.22)
f(B('c5')+1.6,sweep(300,900,.35),.14);f(B('c5')+2.05,thud(),.6)
for i in range(16):f(A('c2')+2.4+i*.75,thud(),.28)
f(A('c7')+.2,ding(1568),.08);f(A('c7')+.4,ding(2093),.08)
f(A('c8')+1,smash(),1);f(A('c8')+1,boom(),1);f(A('c8')+1.35,slide(.5),.4)
f(A('c10')-.1,popx(200),.25)
for i in range(9):f(A('c11')+i*.5,lp(noise(.02),3),.45)
drips(B('c11')+.9,A('c12'),.4);f(A('c13')+.3,whoosh(.35),.3);f(B('c13')-1.1,ding(2093),.08)
# dad
f(A('e1')-.1,lp1(creak(.9)),.08);f(A('e4')-.2,thud(),.25);f(B('e5')+.2,boom(),.3);f(A('e10')+.4,lp1(creak(1.6)),.07)
f(A('e11')+1.1,lp(noise(.4),6)*sin(pi*T(.4)/.4),.3)
for i in range(6):f(A('e11')+2.1+i*.42,(lambda x:(x-lp(x,3)))(noise(.22))*sin(pi*T(.22)/.22),.22)
# the call
for i in range(2):f(A('p1')+1+i*1.0,bell(.75),.16)
f(A('p2')+.7,popx(),.25);f(A('p2')+2.5,thud(),.5)
for i in range(3):f(A('p3')+.3+i*.25,popx(300),.3)
f(B('p3')-1,thud(),.5);f(A('p4')+.7,boom(),.5)
for i in range(3):f(B('p6')+.2+i*.3,[drip(),thud(),lp1(creak(.25))][i],[.5,.9,.3][i])
f(A('p7')-.1,ding(1568),.10)
# the piano
for i in range(8):f(A('q2')+i*.5,lp(noise(.02),3),.4)
for i in range(10):f(A('q3')+1.1+i*.11,thud(),.35)
f(A('q3')+2.8,slide(.7),.35);f(A('q4')+.9,lp1(creak(.4)),.2);f(A('q5')+1.2,popx(),.3)
f(B('q8')+.0,slide(.45),.4);f(A('q8')+.35,lp1(creak(.5)),.2);f(A('q9')+.3,slide(.55),.4);f(A('q9')+.3,lp1(creak(.6)),.2)
f(A('q10')+1.3,lp1(creak(1.4)),.16)
for i in range(10):f(A('q8')+i*.8,thud(),.25)
f(JP,crack(),1.3);f(JP,boom(),.9);f(JP+.05,slide(1.5),.6);f(JP+.55,smash(),.35)
for k in(36,37,42,43,49):f(JP+.02,pno(k,2.5),.08)
f(A('q13')+.05,boom(),.4);f(A('q13')+.75,boom(),.4);f(A('q14')+.7,thud(),1.0)
f(B('q15')+.05,slide(1.2),.35);f(B('q15')+.05,lp1(creak(1.3)),.24);f(B('q15')+1.4,thud(),.4)
for i in range(6):f(A('q16')+.2+i*.55,slide(.25),.2)
f(TC-.02,thud(),.4);f(TC,pno(60,3.2),.34)                                                     # one small sound
ph=A('q18')+1.3;bt=.62
for b1,k,g in[(0,48,.12),(0,64,.22),(1,55,.10),(1.5,67,.2),(2,60,.10),(3,65,.2),(3.5,64,.18),(4,45,.12),(4,60,.22),(5,52,.10),(6,57,.10),(6,62,.2),(7,64,.2),(8,41,.12),(8,69,.24),(9,53,.10),(9.5,67,.2),(10,57,.10),(11,65,.18),(12,43,.12),(12,64,.2),(13,50,.10),(13,62,.2),(14,48,.13),(14,55,.11),(14,60,.24)]:
    if ph+b1*bt<A('q19')-.1:f(ph+b1*bt,pno(k,min(3.2,A('q19')+.6-ph-b1*bt)),g*1.35)
f(A('q19')+.4,ding(2093),.13);f(A('q19')+.5,ding(2637),.13);f(A('q19')+2.7,popx(),.3)
for i in range(5):f(A('q21')+.3+i*.4,lp(noise(.12),7)*exp(-T(.12)*25),.35)
# the picture
f(A('z1b')+.3,sweep(500,250,.4,.3),.08)
for i in range(22):f(B('z1c')+i*.06,lp(noise(.05),5)*sin(pi*T(.05)/.05),.22)
f(A('z2')+1.6,sweep(600,250,.4,.4),.12);laugh(A('z3')+1.9,6,420,.05);laugh(A('z3')+2.1,7,560,.05);laugh(B('z3')+.2,6,320,.05)
f(A('z3b')+.75,wh(84,.4),.12);f(A('z3b')+1.2,wh(88,.6),.12);f(A('z3b')+2.7,clang(.5,900),.05)
f(A('z4')+1.4,ding(2349),.08);f(A('z4')+1.9,lp1(creak(.6)),.1)
for i in range(5):f(A('z5')+i*.85,whoosh(.6),.22)
f(B('z6')-1.35,thud(),1.1);f(B('z6')-1.33,clang(.5,700),.10);f(A('z7')+.9,lp(noise(1.2),6)*sin(3*pi*T(1.2)/1.2)**2,.16)
f(A('z9')-.1,ding(1047),.06);f(A('z11')-.7,boom(),.5);f(B('z11')+.15,boom(),.9);f(A('z12')-.1,whoosh(.5),.35)
f(A('z13')-.3,sweep(70,55,2.6,.3),.25);f(B('z13')+.6,boom(),.7);f(A('z14')-.15,thud(),.8);f(B('z14')+1.15,boom(),1.1)
f(A('z15')-.1,whoosh(.4),.4);f(A('z15')+.6,lp1(creak(1.2)),.12);f(A('z16')+1.4,thud(),.9);f(B('z16')+1,boom(),.7);f(B('z16')+1,ding(1568),.12)
# the gym mouse
for t0 in(A('g14')+.3,A('a1')+1.6,A('c12')+.2,B('p5')+.1):f(t0,sweep(2600,3400,.09),.05);f(t0+.13,sweep(2900,2300,.08),.05)
