# Sound effects (run inside audio.py)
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
def horn(d=1.2):t=T(d);return (np.tanh(2*sin(2*pi*98*t))+.6*sin(2*pi*147*t))*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.2)*.5
def rip(d=.7):t=T(d);x=noise(d);return (x-lp(x,4))*(.4+.6*(np.sin(2*pi*38*t+6*t*t)>0))*np.minimum(1,(d-t)/.1)
def squeak(f0=1500,d=.18):return sweep(f0,f0*1.35,d,.6)
def rope(d=1.2):return lp1(creak(d))
def twang():t=T(1.6);return sin(2*pi*(92*t+3*sin(2*pi*9*t)*exp(-t*3)))*exp(-t*2.6)+.5*sin(2*pi*184*t)*exp(-t*4)
def cheer(d=2.6):
    x=noise(d);t=T(d);o=(lp(x,6)-lp(x,40))*2*np.minimum(1,t/.25)*np.minimum(1,(d-t)/1)
    for i in range(26):add(o,R.random()*(d-.5),sweep(480+R.random()*500,700+R.random()*600,.35,.3),.09)
    return o
def beat(a,b,e,g=.35):
    k=0
    while a+k*e<b:f(a+k*e,boom()[:int(.5*SR)],g);f(a+k*e+.16,thud(),g*.5);k+=1
hit=lambda t,g=.7:(f(t,thud(),g),f(t,boom(),g*.7))
day=lambda k:(f(A(k)-.05,thud(),.7),f(A(k)-.05,clang(.9,440),.05))
# cold open
f(0,rope(1.5),.2);hit(A('o2')+.5,.8);f(A('o3'),whoosh(.7),.35);f(A('o4'),whoosh(.6),.4);f(A('o5')+.4,sweep(700,260,.5,.4),.12);f(A('o6')+.5,sweep(260,900,.6,.4),.13);f(A('o7')-.1,squeak(),.1)
f(A('o8')+.8,whoosh(.9),.3);f(A('o9')+.7,sweep(400,900,.5),.05);f(A('o10')+1.1,popx(),.35);f(A('o10')+1.3,popx(500),.35);f(A('o10')+1.6,thud(),.5);f(A('o11')+.1,rip(.5),.18)
for i in range(4):f(A('o12')+.1+i*.65,popx(900),.3)
f(A('o13')+.3,rope(1.8),.18)
for i in range(5):f(A('o13')+3.5+i*.22,popx(380+i*70),.35)
f(A('o13')+5.2,sweep(500,200,.4),.12);f(A('o14')+.2,thud(),.6);f(A('o16')+.4,rope(1),.22);f(A('o16')+2.2,ding(1047),.14);f(A('o17')+1.4,clang(1.4,190),.2);hit(A('o17')+1.5,.8)
f(A('o18')+1.2,popx(300),.4);f(A('o18')+1.5,popx(360),.4);hit(A('o18')+2.9,.8);f(A('o19'),rope(.9),.2);f(TI,boom(),.9);f(TI,clang(1.4,300),.2);f(TI+.6,thud(),.7);f(TI+1,popx(),.4)
# picture
drips(A('a2'),B('a11'),.12);f(A('a2')+1.7,whoosh(.35),.35)
for i in range(20):f(A('a3')+.05+i*.07,lp(noise(.05),5)*sin(pi*T(.05)/.05),.2)
hit(A('a4')-.1,.7);f(B('a7')+.5,boom(),.5);f(A('a8')+2.6,whoosh(.3),.35);f(A('a8')+3.2,ding(2349),.12);f(A('a9')+.9,whoosh(.4),.4);f(A('a9')+1.4,thud(),.8);f(A('a10')+.5,thud(),.5);f(A('a10')+1.6,ding(1319),.14)
# hanging
for k in('b1','b11','b12','b14','c1','d1','e1','e5','f1'):day(k)
f(A('b1')+1.2,whoosh(.6),.2)
for i in range(9):f(A('b5')+i*.17,popx(700),.16)
f(A('b5')+1.75,sweep(900,200,.35),.15);hit(A('b5')+2.02,1);f(A('b6')+1.2,squeak(900),.06);f(A('b7')+1.4,popx(),.35);f(A('b8')+.3,rope(2),.22);f(A('b8')+.4,rope(.5),.25)
f(A('b9')+.2,sweep(700,300,.4,.4),.12);f(A('b9')+1.2,ding(1760),.07);f(A('b9')+1.6,rope(.4),.12)
steps(A('b12'),A('b12')+2.3,.45,.35);f(A('b12')+2.5,popx(),.4);f(A('b13')+.4,whoosh(.8),.25);f(A('b13')+1.6,popx(250),.5);f(A('b13')+1.65,ding(1568),.14);f(A('b14')+.3,squeak(2600,.09),.06);f(A('b14')+2.6,ding(1568),.14);f(A('b15')+.5,thud(),.5);f(B('b15')-1,popx(600),.3);hit(A('b16')+.4,.6)
# the job
for i in range(2):f(A('c1')+.95+i*1.0,bell(.75),.2)
f(A('c2')+.2,horn(1),.06);hit(A('c2')+2.4,.8);f(A('c3')+.1,whoosh(1.4),.3)
F=A('c4')+2.4
f(F,sweep(700,130,2.6),.13)
for fl in(300,860,1420,1980):q=F+2.9*(((fl+0)/2200+.068))**.5;f(q,smash(),.6);hit(q,.7)
f(B('c4')-.1,clang(1.2,240),.2);f(B('c6')+.35,boom(),1.2);f(B('c6')+.35,smash(),.7);f(B('c6')+.4,whoosh(.6),.5)
f(A('c7')+.5,popx(),.3);f(A('c8')+.1,sweep(420,220,.7,.6),.07);laugh(B('c9')+.1,3,170,.07);f(A('c10')+.1,thud(),.6);f(A('c10')+.8,thud(),.6);f(A('c10')+1.2,slide(1),.35);f(A('c10')+3,crack(),1);f(A('c10')+3.25,crack(),.9)
f(B('c11')+.15,crack(),.5);f(A('c12')+.5,thud(),.8);f(A('c13')+1.2,slide(.5),.4);f(A('c13')+3.4,sweep(1600,300,1),.06);f(A('c13')+4.6,thud(),.25);f(A('c13')+4.6,clang(.7,700),.06)
laugh(B('c14')+.1,5,170,.09);f(A('c15'),whoosh(.4),.2);f(A('c16'),whoosh(.3),.25);f(A('c17')+.2,whoosh(1.2),.25);f(A('c17')+1.2,ding(1568),.12)
f(A('c19')+.4,ding(2093),.16);f(A('c19')+2.05,whoosh(.3),.3);f(B('c19')-1.3,popx(300),.4)
for i in range(15):f(A('c20')+.1+i*.05,popx(420+i*30),.16)
f(A('c22')+.75,sweep(500,200,.35),.12);f(A('c22')+1.0,thud(),.7)
# kitchen
for i in range(16):f(A('d1')+.3+i*.16,lp(noise(.11),4)*sin(pi*T(.11)/.11),.2)
f(A('d4')+.7,sweep(190,120,.9,1.2),.22);f(A('d5')+.3,rope(.8),.13);f(A('d5')+1.1,thud(),.4);f(A('d11')-.15,ding(1319),.08);f(A('d12')+1.6,clang(.4,900),.05)
for t0 in(A('d13')+.1,A('d14')+.9,A('d14')+2.2,A('d15')+.05,A('d15')+1.7):f(t0,whoosh(.25),.3);f(t0+.1,popx(420),.35)
f(A('d17')+.8,thud(),.7);f(A('d17')+2.2,whoosh(.3),.35);f(A('d17')+3.6,ding(1568),.18);f(A('d18')+.5,thud(),.5);f(B('d18')+.2,sweep(500,240,.5),.09);f(A('d20')+.7,sweep(500,180,.6,.5),.12);f(A('d21')-.1,boom(),.35);f(A('d22')+2.6,boom(),.4);f(B('d23')+.3,boom(),.45)
# two dollars
for i in range(3):t=T(.4);f(A('e1')+.3+i*.55,sweep(1500,1000,.3,.5),.035)
for i in range(4):f(A('e1')+1.3+i*.18,clang(.4,600+i*50),.07)
f(A('e1')+2.9,thud(),.5);f(A('e2')+.7,whoosh(.4),.35);f(A('e2')+1,thud(),.5);f(B('e3')+.1,sweep(600,180,.6),.14);f(B('e3')+.1,thud(),.6)
for i in range(9):f(A('e4')+.1+i*.16,lp(noise(.11),4)*sin(pi*T(.11)/.11),.25)
f(A('e5')+.5,slide(2.4),.12);f(B('e5')-.9,popx(),.35)
for i in range(8):f(A('e6')+i*.27,popx(700),.13)
f(A('e6')+2.2,ding(1568),.16);f(A('e6')+2.3,ding(2093),.16);f(A('e7')+.1,rope(.9),.2);f(A('e11')+2,popx(500),.3);f(A('e12')+.7,whoosh(.8),.25);f(A('e12')+1.6,clang(1.6,300),.16)
# the lift
for i in range(6):f(A('f1')+.4+i*.33,clang(.7,420+i*25),.12);f(A('f1')+.4+i*.33,thud(),.3)
f(A('f2')+.3,thud(),.5);f(A('f2')+1.5,ding(1568),.18);hit(A('f3')+2.6,.6);f(A('f4')+1.9,whoosh(.5),.3);f(A('f5')+.1,popx(),.3);laugh(B('f5')+.1,5,170,.09)
f(A('f6')+.2,thud(),.5);f(A('f6')+1.4,ding(1760),.1);f(A('f7')+.8,popx(),.4);f(A('f7')+2,slide(.6),.25)
for i in range(3):f(A('f8')+2+i*.42,popx(400+i*80),.35)
f(A('f8')+3.6,sweep(800,250,2),.07);f(B('f8')+.1,thud(),.4)
f(A('f10')+.3,rope(.6),.2);f(B('f10')+.1,rope(1.8),.32);beat(A('f10'),A('f11'),.8,.3);f(A('f11')+.1,rope(1.2),.3);f(A('f11')+1.1,ding(1319),.14);f(A('f13')-.1,whoosh(1.6),.2);f(A('f14')+.8,slide(1.7),.45);f(A('f14')+.9,rope(1.8),.25)
beat(A('f15'),RIP-.5,.95,.32)
for k in('f16','f17','f18'):f(A(k)-.1,thud(),.7);f(A(k)+.1,rope(.7),.22);f(A(k)+.35,popx(300),.3)
f(A('f19')+1.5,rip(.45),.16);f(RIP,rip(.9),.5);f(RIP,boom(),.6)
for i in range(6):f(RIP+.5+i*.17,clang(.9,380+i*40),.18);f(RIP+.55+i*.17,thud(),.45)
f(B('f21')+.15,sweep(260,1100,.8,.5),.17);f(B('f21')+.15,whoosh(.8),.5)
# going up
f(A('g1')-.1,whoosh(.8),.2);f(A('g3')+1.9,sweep(500,250,.6),.12);f(A('g4')+.1,sweep(250,1200,.7,.4),.15);f(A('g5')-.05,ding(1047),.18);f(A('g6')-.05,ding(1319),.18);f(A('g7')-.1,squeak(),.08);J=A('g9')+1
f(A('g9')-.1,sweep(400,1300,1.05,.4),.13);f(J,clang(2.2,260),.55);f(J,boom(),1);f(J+.1,rope(.8),.3);f(A('g10')+.6,rope(2),.18)
s0=A('g11')+1.5;f(s0,sweep(900,160,2.5),.13);f(s0+2.6,boom(),1.2);f(s0+2.6,smash(),.9)
beat(A('g12'),A('g17')-.2,.8,.34);beat(A('g23'),A('g25'),.8,.3);beat(A('g25'),A('g27')-.2,.62,.38)
t0=A('g12')
while t0<PU:f(t0,popx(1100),.09);t0+=.5
f(A('g14')-.05,sweep(300,340,1,.8),.05);f(A('g15')+.3,whoosh(1.1),.3);f(A('g16'),rope(2),.25);f(A('g17')-.25,whoosh(.5),.35);f(A('g17')-.1,ding(1047),.12)
f(A('g18')+.6,popx(),.35);f(A('g19')+.5,popx(500),.35);f(A('g21')+1.1,ding(1568),.2);f(A('g21')+2,clang(1.2,200),.2)
for i in range(3):f(A('g22')+.4+i*.4,slide(.3),.35)
f(A('g22')+1.7,thud(),.7);f(A('g23')+1.2,popx(300),.35);f(B('g24'),sweep(450,220,.6),.12)
f(PU,rope(1),.34);f(PU+.9,rope(1.8),.36);f(PU,sweep(120,320,2.8,.8),.12)
for i in range(6):f(PU+i*.47,boom()[:int(.5*SR)],.35+.06*i)
f(PU+2.85,boom(),1);f(PU+2.85,ding(1568),.24);f(PU+2.95,ding(2093),.24);f(A('g30')+1.3,thud(),.8);f(A('g30')+2.2,slide(.5),.35);f(A('g31')+.6,thud(),.9)
steps(A('g31')+2.2,A('g32'),.15,.4)
for i in range(3):f(A('g31')+2.2+(A('g32')-A('g31')-2.2)*(i+.55)/3,slide(.35),.45);f(A('g31')+2.2+(A('g32')-A('g31')-2.2)*(i+.55)/3,popx(350+i*90),.4)
K=A('g32')+.8;f(K,twang(),.7);f(K,boom(),.9);f(K+.05,rope(1.6),.32)
f(A('g33')+1.4,cheer(2.6),.22);f(A('g34')-.1,squeak(),.05);f(A('g35')+.9,drip(),.35);f(A('g36')+.2,rope(1.5),.14);f(A('g36')+2,rope(1.3),.12)
f(A('g37')+1.7,thud(),.35);f(A('g37')+1.7,popx(900),.2);f(B('g37')+.35,cheer(3),.3);f(B('g37')+.4,ding(1568),.2);f(B('g37')+.5,ding(2093),.2)
# Voss
f(A('v1')+1.7,boom(),.7);steps(A('v1')+1.8,B('v1')+.2,.42,.35);f(A('v3')+1.7,ding(2093),.18);f(A('v4')+.5,thud(),.6);f(A('v7')+.1,popx(),.3);f(A('v9')+2.2,boom(),.7);f(A('v10')+.1,ding(2093),.18);f(A('v10')+.1,thud(),.8)
f(A('v11')+.5,popx(),.3)
for i in range(4):f(A('v11')+1.6+i*.09,popx(420+i*60),.28)
f(A('v12')+2.6,boom(),.6);hit(A('v13')-.1,.7);f(B('v14')+.1,boom(),.5);steps(B('v14')+.3,A('w1')-.1,.4,.3)
# the debt
f(A('w1')+1,ding(2093),.2);f(A('w1')+.5,thud(),.4)
for i in range(18):f(A('w2')+.1+i*.14,lp(noise(.05),4)*sin(pi*T(.05)/.05),.35)
steps(A('w3'),B('w3')+.5,.5,.35)
for i in range(3):f(B('w4')+.3+i*.25,thud(),1);f(B('w4')+.3+i*.25,popx(150),.45)
f(A('w5')-.25,lp1(creak(.5)),.13);f(A('w6')+.3,whoosh(.5),.25);f(A('w6')+1,ding(1568),.16);f(A('w11')-.1,whoosh(.5),.3)
for i in range(10):f(A('w12')+.9+i*.15,lp(noise(.1),4)*sin(pi*T(.1)/.1),.22)
# please
hit(A('x1')+.5,1.1);f(A('x1')+.5,clang(1.6,170),.3)
for i in range(3):f(A('x1')+2.1+i*.5,whoosh(.35),.25)
f(A('x2')+1.8,clang(.4,900),.12);f(A('x2')+1.8,thud(),.6);f(A('x2')+2,thud(),.3);f(B('x7')-.5,boom(),.4);f(B('x9')+.2,boom(),.35)
# the handle
for i in range(12):f(A('y1')+i*.42,(lambda t:sin(2*pi*4200*t)*(np.sin(2*pi*30*t)>0)*sin(pi*t/.2))(T(.2)),.018)
for i in range(6):f(A('y2')+i*.25,popx(1000),.12)
for u in(0,1.7,3.2):
    for i in range(5):f(A('y3')+u+.15+i*.1,lp(noise(.02),3),.5)
    f(A('y3')+u+.76,thud(),.4);f(A('y3')+u+.76,sweep(300,180,.25,1),.08)
f(B('y4')+.9,squeak(700,.3),.08);f(A('y5')+.05,thud(),.5);f(A('y5')+1.3,thud(),.5);f(A('y5')+2.2,thud(),.5);f(OPN-.35,clang(.5,500),.2);f(OPN,thud(),.9);f(OPN,rope(1.4),.32)
f(A('y7')+.1,popx(),.3);f(A('y8')+.1,popx(300),.3);f(A('y9')+.2,sweep(500,250,.5,.5),.1);f(A('y11')-.2,whoosh(.4),.3);f(A('y11'),ding(1047),.1);hit(A('y12')+1.15,.9);f(A('y13')+2.6,whoosh(.4),.3);f(A('y14')+.9,popx(),.25)
for i in range(14):f(A('y16')+.6+i*.085,lp(noise(.05),5)*sin(pi*T(.05)/.05),.25)
f(A('y17')+.1,boom(),1.2);f(A('y17')+.1,thud(),1);beat(B('y17')+.5,B('y20')+1.2,1.1,.3);f(A('y19')+.2,whoosh(1.4),.15)
# home
wq=A('z2')+1.1;pp=0
for k,d in[(84,.28),(86,.14),(88,.42),(84,.28),(91,.5),(89,.14),(88,.28),(86,.28),(84,.4),(81,.28),(84,.28),(86,.42),(88,.28),(84,.7)]:
    if wq+pp<A('z3')-.25:f(wq+pp,wh(k,d),.085 if wq+pp>B('z2') else .05)
    pp+=d*1.05
f(B('z3')+.35,boom(),.45);f(B('z4')+.4,boom(),.35);f(A('z5')+1.5,ding(1568),.16);f(A('z6')+1.5,popx(),.35);f(A('z6')+1.6,ding(2093),.1);f(A('z7')+.6,whoosh(1),.15);f(A('z7')+1.9,slide(.7),.35);f(B('z7')+.1,thud(),.3)
# day 20
day('q1');steps(A('q1')+.3,B('q1')+.4,.55,.3);drips(A('q2'),B('q8')+2,.12);f(A('q2')+.2,rope(1.8),.13);f(B('q3')+.2,rope(1),.13);beat(A('q4'),NAME,1.0,.3);f(A('q4')+1.1,whoosh(.4),.3)
for i in range(12):f(NAME+i*.09,lp(noise(.06),5)*sin(pi*T(.06)/.06),.3)
f(NAME+1.1,boom(),1.2);f(NAME+1.1,thud(),1);f(B('q6')+.7,sweep(65,50,2,.4),.25);beat(B('q6')+1.6,BL,1.25,.34);f(B('q8')+.4,rope(1.7),.22);f(BL,boom(),1.2)
f(A('n1')-.3,whoosh(.4),.4);f(A('n1')+2.2,ding(1568),.2);f(A('n1')+2.3,ding(2093),.2);f(A('n2')+.3,popx(),.35);f(B('n2')+.9,boom(),.7);f(B('n2')+.9,ding(1568),.12)
