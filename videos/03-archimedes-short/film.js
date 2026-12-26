// Archimedes Short. node film.js sheet | still T out.png | A B out.mp4
const fs=require('fs'),A=require('../../lib/neo/paint.js');
const {W,H,BW,BH,TAU,K,WH,Y,P,B,R,PU,G,O,N,rng,nr,cl,lerp,eo,io,back,st,L,poly,box,circ,ring,disc,scr,drip,tx,at,gear,star,amph,robot,rays,resample}=A;
const J=JSON.parse(fs.readFileSync(__dirname+'/build/cues.json')),S=J.scenes;S.forEach((s,i)=>s.end=S[i+1]?.cut??J.total);const by=n=>S.find(s=>s.id==n);
let c,T,t,sc;const C=i=>T-sc.ch[i][0],SK='#E3A55C';
const sea={base:'#2C7FB0',cols:['#1F5E90',B,'#2C7FB0',WH],mid:'#3C93C2'};
const PAL={hook:{cols:[Y,O,P,WH],mid:P},name:{},bath:{cols:[B,WH,P,Y],mid:WH},street:{cols:[Y,Y,O,P,WH],mid:Y},ship:{cols:[P,Y,WH,B],mid:P},rome:{base:R,cols:[R,'#A81912',O,R,P],mid:'#E5483B'},claw:{cols:[WH,Y,P,B],mid:P},how:{base:N,cols:['#0c1a2b','#17324e',N,'#123A5E'],mid:'#10264a',ink:'#9cc6e0'},rope:{base:Y,cols:[Y,O,Y,P],mid:Y},fall:{base:K,cols:[K,'#3a120d','#7a1a12','#1d1a18',O],mid:'#2a0f0c',ink:'#d98b4a'},death:{base:'#E9D3A6',cols:['#E9D3A6','#DDBB7E',WH,'#E8C48E'],mid:'#EBD9B0',dood:26},grave:{cols:[B,WH,P,G],mid:WH},end:{}};
const bgs={},bg=(px=0,py=0,id=sc.id)=>{bgs[id]??=A.painting(Object.keys(PAL).indexOf(id)+31,PAL[id]);c.drawImage(bgs[id][Math.floor(T*4)%2],-(BW-W)/2+cl(px,-78,78),-(BH-H)/2+cl(py,-128,128))};
const pop=(k,x,y,f,rot=0)=>{if(k>0)at(x,y,back(k/.3),rot*(1+(1-cl(k/.3))*3),f)};
const ol=(p,w,a,b)=>{st(p,w+16,K,{dry:0});st(p,w-2,a,{dry:b||WH})};
const hnd=(x,y,a,col)=>at(x,y,1,a,()=>{for(const q of[-.8,-.27,.27,.8])L(0,0,Math.cos(q)*62,Math.sin(q)*62,24,K,{dry:0});for(const q of[-.8,-.27,.27,.8])L(0,0,Math.cos(q)*58,Math.sin(q)*58,11,col,{dry:0});disc(0,0,24,col)});
// Archimedes; origin = neck
function archi(x,y,s,o={}){at(x,y,s,o.tilt||0,()=>{const hc=o.young?'#5B3A1E':WH,[lx,ly]=o.look||[0,0],wk=o.walk;
 if(!o.noLegs)[-1,1].forEach((d,i)=>{const f=wk==null?0:Math.sin(wk+i*Math.PI)*110,u=wk==null?0:Math.max(0,Math.cos(wk+i*Math.PI))*70,X=d*70+f,Yy=850-u;ol([[d*60,430],[d*72+f*.55+(wk==null?0:30),640],[X,Yy]],30,SK);st([[X-34,Yy+8],[X+66,Yy+8]],26,'#7A421A');for(let q=0;q<3;q++)L(X-22,Yy-30-q*30,X+22,Yy-44-q*30,7,'#7A421A',{dry:0})});
 const arm=(d,h)=>{const sx=d*130,sy=100,ex=(sx+h[0])/2+d*(o.bend??40),ey=(sy+h[1])/2+(o.elb??30);ol([[sx,sy],[ex,ey],h],28,SK);hnd(h[0],h[1],Math.atan2(h[1]-ey,h[0]-ex),SK)};
 if(o.behind)[-1,1].forEach(d=>arm(d,d<0?o.L:o.R));
 ol([[0,-30],[0,70]],52,SK);
 if(o.nude){const b=[[-140,60],[140,60],[112,440],[-112,440]];poly(b,SK,8);st([...b,b[0]],15,K);L(-60,150,-20,156,8,K);L(20,156,60,150,8,K);for(let i=0;i<3;i++)L(-40+i*4,240+i*36,44-i*4,240+i*36,6,'#9c6428');scr(-150,340,300,150,K,22,13,1);scr(-130,350,260,130,WH,6,9,1)}
 else{const b=[[-158,58],[158,58],[176,560],[-180,560]];poly(b,WH,10);for(let i=0;i<5;i++)st([[-110+i*50,190],[-120+i*56,380],[-136+i*66,545]],7,i%2?B:'#9a938a');poly([[70,58],[158,58],[-60,560],[-178,560]],o.sash||R,8);scr(-90,150,150,330,'#7d120c',5,12,.7);st([...b,b[0]],16,K);st([[-150,540],[-90,522],[-30,544],[30,522],[100,544],[168,526]],8,Y)}
 if(!o.behind)[[-1,o.L||[-230,410]],[1,o.R||[230,410]]].forEach(([d,h])=>arm(d,h));
 // head
 const r=nr();disc(-165,-170,34,SK);ring(-165,-170,34,11,K);disc(165,-170,34,SK);ring(165,-170,34,11,K);
 const hd=[[-152,-270],[-90,-335],[90,-338],[154,-268],[150,-60],[80,-5],[-80,-5],[-152,-62]];poly(hd,SK,8);st([...hd,hd[0]],16,K);scr(-120,-318,240,44,'#C07A32',5,8,.7);
 const curl=(X,Yy,q)=>{disc(X,Yy,q,hc,3);ring(X,Yy,q*.92,8,K);ring(X+2,Yy+1,q*.42,5,o.young?Y:'#9a938a')};
 for(let i=0;i<9;i++){const a=Math.PI*(1.0+i/8);curl(Math.cos(a)*158,-262+Math.sin(a)*82,31)}
 if(!o.young){const w=Math.sin(T*3)*6;for(let q=0;q<4;q++)for(let i=0;i<7-q*2+(q?1:0);i++){const n=7-q*2+(q?1:0),X=(i-(n-1)/2)*48+w*q*.5,Yy=-32+q*44+(q?0:-Math.abs(i-3)*20);curl(X,Yy,31)}}else for(let i=0;i<7;i++)curl((i-3)*40,-8-Math.abs(i-3)*15,20);
 for(const[d,a]of[[-1,B],[1,o.young?Y:'#EE8DB5']]){const X=d*68,Yy=-196,e=o.eye||1;if(o.blink){L(X-46,Yy,X+46,Yy+4,13,K);continue}disc(X,Yy,56*e,a);ring(X,Yy,54*e,9,K);disc(X,Yy,37*e,WH);disc(X+lx*17,Yy+ly*17,18,K);disc(X+lx*17-5,Yy+ly*17-6,5,WH,1)}
 const an=o.angry?16:-6;st([[-122,-266],[-24,-266+an]],24,hc,{dry:K});st([[24,-266+an],[122,-266]],24,hc,{dry:K});L(-122,-280,-24,-280+an,6,K);L(24,-280+an,122,-280,6,K);
 st([[4,-180],[-20,-116],[14,-112]],11,K);
 if(o.oh){disc(0,-58,34,K);disc(0,-50,18,R)}else if(o.grin){poly([[-62,-84],[62,-86],[40,-40],[-40,-40]],WH);st([[-62,-84],[62,-86],[40,-40],[-40,-40],[-62,-84]],9,K);for(let i=-1;i<2;i++)L(i*26,-84,i*22,-42,5,K)}else st([[-44,-64],[0,-58],[44,-68]],11,K);
 })}
// Roman soldier; origin = neck
function roman(x,y,s,o={}){at(x,y,s,o.tilt||0,()=>{const wk=o.walk||0,f=o.flip||1;c.scale(f,1);
 [0,1].forEach(i=>{const d=i?1:-1,q=Math.sin(wk+i*Math.PI)*90,u=Math.max(0,Math.cos(wk+i*Math.PI))*60;ol([[d*50,380],[d*60+q*.5+20,560],[d*55+q,740-u]],28,SK);st([[d*55+q-24,746-u],[d*55+q+58,746-u]],24,K)});
 poly([[-120,50],[120,50],[130,400],[-130,400]],'#9AA5AE',8);for(let i=0;i<4;i++)L(-118,110+i*62,120,108+i*62,10,K);st([...box(-122,50,246,350),[-122,50]],15,K);for(let i=0;i<6;i++)L(-105+i*42,395,-110+i*44,480,24,i%2?'#A81912':R);
 ol(o.arm?[[110,100],[190,60],[210,-90]]:[[110,100],[200,190],[250,70]],26,SK);if(o.panic)ol([[-110,100],[-200,40],[-190,-110]],26,SK);
 if(o.sword){L(o.arm?210:250,o.arm?-60:90,o.arm?260:330,o.arm?-330:-160,30,K);L(o.arm?210:250,o.arm?-70:80,o.arm?258:327,o.arm?-315:-145,15,'#DDE5EA')}
 ol([[0,-20],[0,56]],54,SK); poly([[-105,-220],[105,-220],[96,-10],[-96,-10]],SK,8);st([...[[-105,-220],[105,-220],[96,-10],[-96,-10]],[-105,-220]],13,K);
 for(const d of[-1,1]){disc(d*42,-130,o.panic?42:32,WH);ring(d*42,-130,o.panic?42:32,8,K);disc(d*42+(o.lx??10),-130+(o.ly||0),12,K)}
 if(o.panic){disc(0,-46,32,K);disc(0,-38,16,R)}else{L(-78,-172,-12,-152,13,K);L(12,-152,78,-172,13,K);L(-40,-50,44,-54,11,K)}
 poly([[-122,-190],[-112,-300],[0,-345],[112,-300],[122,-190]],'#C98A2B',6);st([[-122,-190],[-112,-300],[0,-345],[112,-300],[122,-190],[-122,-190]],14,K);L(-112,-190,-112,-60,30,'#C98A2B',{dry:K});L(112,-190,112,-60,30,'#C98A2B',{dry:K});for(let i=0;i<11;i++)L(-100+i*20,-318-Math.sin(i/10*3.14)*28,-112+i*22,-390-Math.sin(i/10*3.14)*50,18,i%3?R:'#A81912',{dry:0});
 if(o.shield){const q=box(-215,60,190,370);poly(q,R,8);st([...q,q[0]],17,K);L(-120,90,-120,400,9,Y);L(-195,245,-45,245,9,Y);disc(-120,245,34,Y);ring(-120,245,34,9,K)}
 })}
// warship, bow to the right; origin = deck centre
function ship(x,y,s,rot=0,o={}){at(x,y,s,rot,()=>{const f=o.flip?-1:1;c.scale(f,1);
 if(!o.noSail){L(0,0,0,-330,20,K);poly([[-150,-310],[150,-310],[172,-90],[-165,-90]],o.sail||R,14);scr(-130,-290,260,170,'#A81912',7,8,.8);st([[-150,-310],[150,-310],[172,-90],[-165,-90],[-150,-310]],14,K);c.save();c.scale(f,1);if(o.mark!=='')tx('SPQR',4,-198,92,Y,{ol:K,olw:12});c.restore()}
 const h=[[-300,-60],[-265,0],[250,0],[300,-70],[285,40],[370,78],[210,118],[-215,118],[-285,40]];poly(h,'#7A421A',8);for(let i=0;i<3;i++)L(-262+i*16,28+i*32,250-i*10,26+i*32,14,i%2?'#A8652E':O);st([...h,h[0]],16,K);disc(226,34,25,WH);ring(226,34,25,8,K);disc(232,36,9,K);
 if(!o.noOars)for(let i=0;i<7;i++){const a=Math.sin(T*4+i*.3)*26;L(-200+i*56,70,-235+i*56+a,190,10,K)}
 if(o.crew)for(let i=0;i<4;i++){const X=-200+i*62+(i>1?110:0);L(X,0,X,-48,16,K);disc(X,-64,17,SK);ring(X,-64,17,6,K);L(X,-34,X-30,-70-Math.abs(Math.sin(T*9+i))*18,8,K);L(X,-34,X+30,-70-Math.abs(Math.cos(T*9+i))*18,8,K)}
 })}
const waves=(y,n=4,dy=46,x0=-20,x1=1110)=>{const m=Math.ceil((x1-x0)/62)+1;for(let i=0;i<n;i++)st(Array.from({length:m},(_,j)=>[Math.min(x1,x0+j*62),y+i*dy+Math.sin(j*1.15+T*3+i*1.4)*15]),i%2?14:18,i%3==0?WH:i%3==1?B:'#1F5E90')};
const water=y=>{poly([[-30,y],[1110,y],[1110,1960],[-30,1960]],'#2C7FB0',12);for(let i=0;i<9;i++)st([[-30,y+50+i*95],[540,y+36+i*95],[1110,y+54+i*95]],60,['#1F5E90','#3C93C2','#2C7FB0'][i%3])};
function wall(x,y,w,h,o={}){poly(box(x,y,w,h),o.col||'#D9C39A',6);const n=Math.ceil(w/90);for(let i=0;i<n;i+=2)poly(box(x+i*w/n,y-60,w/n,64),o.col||'#D9C39A',5);const q=rng(4);for(let j=0;j<h/85;j++){L(x,y+j*85,x+w,y+j*85+3,7,K);for(let i=0;i<w/130;i++)L(x+i*130+(j%2)*60+20,y+j*85,x+i*130+(j%2)*60+18,y+j*85+80,6,q()<.8?K:R)}L(x,y,x,y+h,18,K);L(x+w,y,x+w,y+h,18,K);const e=[];for(let i=0;i<n;i++){const X=x+i*w/n,u=i%2?0:-60;e.push([X,y+u],[X+w/n,y+u])}st(e,15,K)}
const pulley=(x,y,r,a)=>{disc(x,y,r,O);ring(x,y,r,14,K);for(let i=0;i<3;i++)L(x-Math.cos(a+i*1.05)*r*.8,y-Math.sin(a+i*1.05)*r*.8,x+Math.cos(a+i*1.05)*r*.8,y+Math.sin(a+i*1.05)*r*.8,8,K);disc(x,y,r*.22,K)};
const flame=(x,y,s,i)=>{const q=Math.sin(T*9+i*2)*18;poly([[x-50*s,y],[x-62*s,y-70*s],[x-20*s+q,y-120*s],[x+q,y-210*s],[x+34*s+q*.5,y-110*s],[x+60*s,y-70*s],[x+46*s,y]],R,8);poly([[x-26*s,y],[x-30*s,y-50*s],[x+q*.6,y-130*s],[x+30*s,y-50*s],[x+24*s,y]],Y,6)};
function tomb(x,y,s,o={}){at(x,y,s,0,()=>{poly(box(-190,260,380,90),'#B9B2A6',6);poly(box(-140,-20,280,290),'#D5CEC2',6);scr(-120,20,240,220,'#9a938a',6,9,.6);st([...box(-140,-20,280,290),[-140,-20]],16,K);st([...box(-190,260,380,90),[-190,260]],16,K);
 const q=o.q??1;if(q>0){c.save();c.globalAlpha*=.95;poly([[-150,-390],[150,-390],[150,-70],[-150,-70]],'#CFE8F2',4);c.restore();disc(0,-230,150*q,R);scr(-95*q,-330*q-20,190*q,200*q,'#A81912',8,10,.7);ring(0,-230,150*q,13,K);st(circ(0,-230,150*q,42*q),7,K);
 st(circ(0,-390,150,40),13,K);st(circ(0,-70,150,40),13,K);L(-150,-390,-150,-70,14,K);L(150,-390,150,-70,14,K)}
 c.save();c.font='700 56px "DejaVu Sans"';c.fillStyle=K;c.textAlign='center';c.fillText('ΑΡΧΙ',0,100);c.fillText('ΜΗΔΗΣ',0,170);c.restore()})}
const V={
hook(){bg(T*8,0);const k=C(1),stop=k>.55?eo((k-.55)/.4):0,ap=eo((T+.5)/2)*(1-stop*.12);waves(690,2);
 for(const[x,y,s,i]of[[235,650,.6,0],[850,640,.6,1],[540,745,.86,2]])ship(x+Math.sin(T+i)*10,y+ap*70-stop*50+Math.sin(T*2+i)*8,s*(.8+ap*.25),(i==0?-.25:i==1?.22:.16)*stop+Math.sin(T*1.7+i)*.03,{flip:i==1,crew:stop>.2});
 water(905);waves(880,3);
 if(stop)rays(540,1120,330,430+stop*130,18,20,Y,T*.2);
 archi(540,1255,.86,{noLegs:1,look:[0,k>0?0:-.9],angry:1,L:stop?[-300,-150-stop*90]:[-230,380],R:stop?[300,-150-stop*90]:[230,380],bend:60,elb:40,behind:0});
 pop(T+.3,540,215,()=>tx('ROME',0,0,230,R,{ol:K}),-.04);
 pop(k-.1,540,365,()=>tx('VS 1 OLD MAN',0,0,112,Y,{ol:K,max:880}),.02)},
name(){bg(-20,10);
 const q=eo((C(1)+.1)/.4);
 pop(C(0)-.45,540,250,()=>tx('ARCHIMEDES',0,0,160,R,{ol:WH,max:900}),-.03);
 at(lerp(540,330,q),900,lerp(1,.8,q),0,()=>{for(let i=0;i<3;i++){const p=circ(0,-170,290+i*62,290+i*62,-1.5+i,TAU-1.5+i,50),n=Math.max(2,p.length*eo((t-i*.18)/.7)|0);st(p.slice(0,n),11,[B,PU,Y][i])}archi(0,0,1,{young:1,noLegs:1,look:[q?.8:0,q?-.3:0],grin:1,R:[lerp(230,320,q),lerp(400,60,q)]})});
 if(q>0)at(800,690,q,0,()=>{const s=[[-190,-90],[-60,-60],[190,-110],[130,40],[150,140],[60,110],[-150,20]];poly(s,Y,10);scr(-120,-60,240,130,O,7,9,.8);st([...s,s[0]],17,K);disc(146,100,24,R);ring(146,100,24,9,K);if(C(1)>.3)rays(146,100,38,66+Math.sin(T*9)*8,9,8,R);tx('SICILY',0,-160,84,K,{ol:WH});tx('SYRACUSE',60,200,62,R,{ol:WH})});
 pop(C(1)-1.1,790,1050,()=>tx('287 BC',0,0,118,K,{ol:WH}),.05)},
bath(){const run=C(2)>-.1;if(!run){bg(0,0);const w=cl(t/2.4),i=t>1.5;
  if(i)rays(560,560,230,330+Math.sin(T*10)*14,16,16,Y,T*.4);
  archi(540,820,.86,{nude:1,noLegs:1,look:i?[0,-.8]:[.5,.9],oh:i,eye:i?1.2:1,L:i?[-260,-190]:[-250,170],R:i?[260,-190]:[250,170],bend:50});
  poly([[130,960],[950,960],[880,1330],[210,1330]],WH,8);poly([[150,900-w*10],[930,900-w*10],[930,985],[150,985]],B,14);st(Array.from({length:14},(_,j)=>[150+j*60,900-w*10+Math.sin(j*1.3+T*5)*12]),14,WH);st([[110,955],[540,962],[970,955]],42,O);st([[130,960],[210,1330],[880,1330],[950,960]],22,K);scr(300,1040,480,210,'#D8CFC2',9,8,.8);st([[250,1335],[235,1385]],40,O);st([[840,1335],[855,1385]],40,O);
  for(let j=0;j<9;j++){const X=130+j*102,k=(T*1.4+j*.37)%1;if(w>.25)drip(X,975,60+k*240*w,11,B)}
  pop(t-1.45,540,250,()=>tx('!',0,0,300,R,{ol:WH}),.08)}
 else{const u=C(2);bg(60-u*45,0,'street');for(let i=0;i<6;i++){const X=((i*300-u*430)%1800+1800)%1800-280;at(X,1240,1,0,()=>{poly(box(0,-520-(i%3)*90,220,520+(i%3)*90),[WH,P,B][i%3],7);st([[0,0],[0,-520-(i%3)*90],[220,-520-(i%3)*90],[220,0]],15,K);poly([[-24,-516-(i%3)*90],[110,-600-(i%3)*90],[244,-516-(i%3)*90]],R);st([[-24,-516-(i%3)*90],[110,-600-(i%3)*90],[244,-516-(i%3)*90],[-24,-516-(i%3)*90]],13,K);poly(box(70,-380,76,110),K);poly(box(60,-170,96,170),'#7A421A')})}
  L(-30,1262,1110,1262,20,K);
  archi(500+Math.sin(u*2)*30,700+Math.abs(Math.sin(T*11))*-34,.68,{nude:1,walk:T*11,look:[.7,-.2],oh:1,eye:1.15,tilt:.08,L:[-250,-150+Math.sin(T*11)*60],R:[270,-190-Math.sin(T*11)*60],bend:70});
  for(let i=0;i<5;i++){const k=(T*2+i*.2)%1;disc(380-k*240,900-Math.sin(k*3)*140+i*50,10*(1-k)+3,B)}
  pop(C(3)-.45,540,260,()=>tx('EUREKA!',0,0,215,R,{ol:K,olw:36,max:900}),-.06)}},
ship(){bg(-20,10);const k=io(t/(sc.end-sc.cut-.3)),X=lerp(230,400,k),a=t*4;
 poly([[-30,1240],[1110,1215],[1110,1960],[-30,1960]],'#DDBB7E',10);for(let i=0;i<5;i++)L(-20,1290+i*110,1100,1280+i*110,30,i%2?'#E9D3A6':'#C99A55');for(let i=0;i<7;i++){disc(60+i*105,1212,30,'#A8652E');ring(60+i*105,1212,30,10,K);L(60+i*105,1212,60+i*105+Math.cos(a)*24,1212+Math.sin(a)*24,6,K)}
 at(X,1060,1,-.03+Math.sin(T*14)*.006,()=>{ship(0,0,1.02,0,{noOars:1,crew:1,sail:Y,mark:''})});
 L(620,350,1040,350,30,'#7A421A');L(1020,350,1020,480,22,K);L(690,350,690,440,18,K);
 const hx=830+Math.sin(T*6)*24,hy=905;st([[X+300,1030],[620,480]],11,K,{dry:0});st([[750,450],[960,590]],11,K,{dry:0});st([[900,500],[752,470]],11,K,{dry:0});st([[965,480],[hx,hy]],11,K,{dry:0});pulley(690,470,70,a);pulley(1000,540,62,-a);pulley(870,440,46,a*1.4);
 archi(850,910,.52,{L:[(hx-850)/.52-60,(hy+30-910)/.52],R:[(hx-850)/.52+30,(hy-910)/.52],look:[-.9,.1],grin:1,tilt:.1+Math.sin(T*6)*.05,young:1,bend:70});
 for(let i=0;i<4;i++){const q=(T*1.5+i*.25)%1;L(X-330-q*70,1150-i*26,X-370-q*110,1146-i*26,9,K)}
 pop(C(1)-.05,345,270,()=>{tx('1 MAN',0,0,150,R,{ol:WH})},-.06)},
rome(){const o=C(1)>-.12;if(!o){bg(0,30);const z=eo(t/1.1);
  for(let r=0;r<2;r++)for(let i=0;i<4;i++)roman(130+i*280+(r?0:-120),lerp(760,640,z)+r*300+Math.abs(Math.sin(T*7+i+r))*-16,.5+r*.2,{walk:T*7+i,shield:1,sword:1,lx:0});
  pop(t-.15,540,260,()=>tx('ROME',0,0,250,Y,{ol:K,olw:40}),-.03)}
 else{const u=C(1);bg(-60,-30,'name');archi(540,830,.95,{noLegs:0,look:[Math.sin(T*2)*.6,0],angry:1,blink:u>1.05&&u<1.2,L:[-240,400],R:[270,300]});L(810,1080,825,1720,30,'#7A421A',{dry:K});pop(u-.45,540,240,()=>tx('70+',0,0,290,R,{ol:WH}),.05)}},
claw(){const u=C(0),v=C(1);bg(-20,-20);
 const lift=eo((u-.75)/.95),dropT=v-.55,dr=dropT>0?cl(dropT/.45):0;
 const cx=440,clY=dr?380:lerp(lerp(120,860,eo((u+.1)/.7)),480,lift);
 const wy=1120;
 wall(830,560,290,800);archi(985,445,.32,{noLegs:1,look:[-.9,.3],grin:1,L:[-280,-60],R:[230,200],angry:1});
 const tipY=lerp(370,320,lift);st([[1000,520],[840,430],[cx,tipY]],38,K);st([[1000,520],[840,430],[cx,tipY]],20,'#A8652E');L(840,560,840,420,30,K);pulley(cx,tipY,40,u*5);
 L(cx,tipY,cx,clY,12,K,{dry:0});
 const cp=dr||u<.7?.5:.18;at(cx,clY,1.15,0,()=>{for(const d of[-1,1])st([[0,0],[d*(70+cp*60),44],[d*(70+cp*70),110],[d*(12+cp*90),170]],26,K);for(const d of[-1,1])st([[0,0],[d*(70+cp*60),44],[d*(70+cp*70),110],[d*(12+cp*90),170]],11,'#9AA5AE');disc(0,0,24,R)});
 const g=Math.max(0,lift);let sx=lerp(250,cx-70,g),sy=lerp(1090,960,g),rt=-1.25*g+Math.sin(T*8)*.05*g;
 // hang from the bow: bow sits in the claw
 if(g>0){const bx=290*.88,by=-10*.88;const hx=cx,hy=clY+150;const X=hx-(Math.cos(rt)*bx-Math.sin(rt)*by),Yy=hy-(Math.sin(rt)*bx+Math.cos(rt)*by);sx=lerp(250,X,eo(g*2));sy=lerp(1090,Yy,eo(g*2))}
 if(dr){const e=dr*dr;sy=lerp(sy,1180,e);rt=lerp(-1.25,-3.0,e);sx=lerp(sx,400,e)}
 if(!dr||dr<1)ship(sx,sy,.88,rt,{crew:u>.6,noOars:g>.1});
 water(wy);if(dr>=1){ship(400,1185+Math.sin(T*3)*8+(dropT-.45)*24,.88,-3.05,{noOars:1,noSail:1});const q=dropT-.45;for(let i=0;i<16;i++){const a=-Math.PI*(.08+.84*i/15),d=eo(q/.5)*(260+(i*53)%170),X=400+Math.cos(a)*d,Yy=1130+Math.sin(a)*d+q*q*420;if(Yy<1200)disc(X,Yy,12+(i*7)%20,i%2?WH:B)}for(let i=0;i<3;i++){const X=170+i*250;disc(X,1235+Math.sin(T*5+i)*10,24,SK);ring(X,1235+Math.sin(T*5+i)*10,24,8,K);L(X-20,1255,X-46,1200+Math.sin(T*12+i)*14,10,K);L(X+20,1255,X+46,1200-Math.sin(T*12+i)*14,10,K)}pop(q,390,820,()=>tx('SPLASH!',0,0,150,B,{ol:K,olw:28}),-.1)}
 waves(wy,3,48,-20,1110);
 pop(u-.2,470,170,()=>tx('THE CLAW',0,0,140,R,{ol:WH}),-.02)},
how(){bg(0,20);const D=(p,i,w=10,k=WH)=>{const q=resample(p,14),n=Math.max(2,q.length*eo((t-i*.12)/.5)|0);if(t>i*.12)st(q.slice(0,n),w,k)};
 D([[300,1230],[300,560]],0,14);D([[180,1230],[300,900],[420,1230]],1,12);D([[120,700],[300,560],[860,330]],2,16);D(circ(300,560,56),3,10,Y);D(circ(860,330,44),3,10,Y);D([[860,370],[860,720]],4,8);D([[860,720],[770,770],[760,850],[830,910]],5,14,Y);D([[860,720],[950,770],[960,850],[890,910]],5,14,Y);D(box(60,700,130,140).concat([[60,700]]),4,12);D([[620,1230],[980,1230],[1010,1130],[590,1130],[620,1230]],6,10,B);
 if(t>.5)gear(560,900,110,16,T,WH,8);if(t>.6)gear(700,985,58,9,-T*1.78,B,7);
 [[470,640,230],[690,620,170],[210,1020,170],[880,1060,190]].forEach(([x,y,z],i)=>pop(C(0)-.55-i*.22,x,y,()=>tx('?',0,0,z,i%2?Y:R,{ol:K}),(i%2?.2:-.2)));
 pop(t-.05,540,215,()=>tx('HOW?',0,0,220,Y,{ol:K}),-.04)},
rope(){const u=C(1);bg(40-t*20,0);wall(-40,420,1160,470);archi(790,330,.33,{noLegs:1,grin:1,look:[-.6,.9],L:[-260,120],R:[230,260]});wall(-40,420,1160,470,{});
 const sw=Math.sin(T*2.4)*28,ln=lerp(0,330,eo((u+.25)/.35));if(ln>5){st([[700,360],[690,470],[690+sw*.4,430+ln*.6],[690+sw,430+ln]],22,K,{dry:0});st([[700,360],[690,470],[690+sw*.4,430+ln*.6],[690+sw,430+ln]],10,Y,{dry:K});disc(690+sw,440+ln,22,Y);ring(690+sw,440+ln,22,8,K)}
 L(-30,1290,1110,1290,20,K);
 const go=u>.35?u-.35:0;[[210,0],[530,1],[850,2]].forEach(([x,i])=>{const f=go>i*.08,q=f?(go-i*.08):0;roman(x-q*q*300-q*170,860+(f?-Math.abs(Math.sin(T*15+i))*26:0),.56,{walk:f?T*15+i:0,panic:u>.05,flip:f?-1:1,lx:u>.05?8:14,ly:u>-.25?-14:0,tilt:f?-.14:0,shield:!f&&u<0,arm:u>.05})});
 if(u>.15)[[230,560],[540,530],[840,900]].slice(0,2).forEach(([x,y],i)=>pop(u-.15-i*.1,x,y,()=>tx('!!',0,0,170,R,{ol:WH}),i?.1:-.1));
 pop(u-.45,540,215,()=>tx('JUST A ROPE',0,0,150,K,{ol:WH,max:880}),-.02)},
fall(){const f=C(0),k=eo((f-1.45)/.9);bg(0,20-t*16);disc(850,470,110,O);ring(850,470,110,12,R);
 for(let i=0;i<5;i++)flame(130+i*205,820+k*330,1.25+((i*37)%5)*.12,i);
 const q=rng(8);for(let j=0;j<5;j++)for(let i=0;i<7;i++){const X=60+i*160+(j%2)*-60,Y0=760+j*108,d=q(),e=q(),cr=(4-j)*.06+Math.abs(i-3)*-.02;const kk=cl(k*1.3-cr*.6-d*.2),ang=(d-.5)*2.4*kk;at(X+(e-.5)*260*kk,Math.min(1290,Y0+kk*kk*(620-j*70)),1,ang,()=>{poly(box(-78,-52,156,104),j%2?'#D9C39A':'#C9AE7E',6);st([...box(-78,-52,156,104),[-78,-52]],14,K)})}
 for(let i=0;i<4;i++)flame(230+i*220,1330,.8+k*.7,i+7);for(let i=0;i<16;i++){const y=1300-((T*230+i*97)%1150);disc(70+(i*211)%950+Math.sin(T*3+i)*20,y,5+i%5*2,i%2?Y:O)}
 at(300,430,1,lerp(0,1.5,k),()=>{L(0,330,0,-150,20,'#7A421A');poly([[0,-150],[200,-110],[0,-40]],B);st([[0,-150],[200,-110],[0,-40],[0,-150]],12,WH)});
 pop(f-1.35,560,230,()=>tx('212 BC',0,0,200,Y,{ol:K}),.03)},
death(){const u=C(1),end=u-1.15;bg(0,0);
 for(let i=0;i<4;i++)ring(430,1080,90+i*70,9,i%2?'#8b5a2b':K,{ry:(90+i*70)*.42});L(150,1080,710,1080,7,K);L(430,960,430,1200,7,K);st([[430,960],[250,1110],[640,1130],[430,960]],8,R);
 const sh=eo((u+.2)/.8);if(sh>0){c.save();c.globalAlpha=.42*sh;c.fillStyle=K;const X=lerp(1500,900,sh);poly([[X-90,1330],[X-330,760],[X-480,700],[X-500,520],[X-350,430],[X-250,560],[X-230,690],[X+60,760],[X+260,1330]],K,8);c.restore()}
 archi(430,690,.66,{look:sh>.6?[.9,-.6]:[-.1,1],eye:sh>.6?1.12:1,L:[-210,400],R:[60+Math.sin(T*5)*50*(sh<.5),520],noLegs:1});L(430+40+Math.sin(T*5)*33*(sh<.5),690+345,440,1130,12,'#7A421A',{dry:0});
 if(sh<=0)pop(C(0)-.5,790,330,()=>{poly([[-190,-110],[190,-120],[200,90],[20,96],[-60,180],[-60,96],[-196,90]],WH,6);st([[-190,-110],[190,-120],[200,90],[20,96],[-60,180],[-60,96],[-196,90],[-190,-110]],14,K);tx('ALIVE!',0,-14,110,R)},.04);
 if(sh>0)roman(lerp(1320,880,sh),640,.85,{arm:1,sword:1,lx:-16,flip:-1,walk:sh<1?T*8:0});
 if(end>0){const k=[eo(end/.16),eo((end-.12)/.16),eo((end-.3)/.5)];st([[-80,1500],[lerp(-80,540,k[0]),lerp(1500,900,k[0])],[lerp(-80,1180,k[0]),lerp(1500,240,k[0])]],210,R,{dry:'#7d120c',cap:'butt'});if(k[1]>0)st([[1180,1350],[lerp(1180,540,k[1]),lerp(1350,860,k[1])],[lerp(1180,-80,k[1]),lerp(1350,420,k[1])]],170,'#A81912',{dry:K,cap:'butt'});if(k[2]>0)for(let j=0;j<9;j++)st([[-80,90+j*230],[lerp(-80,540,k[2]),110+j*230],[lerp(-80,1180,k[2]),80+j*230]],270,K,{cap:'butt',dry:'#2c2622',r:rng(j+3)})}},
grave(){const u=C(1);bg(-10,10);if(u>0)rays(540,560,310,420+Math.sin(T*8)*14,20,18,Y,T*.25);
 poly([[-30,1250],[400,1215],[1110,1250],[1110,1960],[-30,1960]],G,10);for(let i=0;i<5;i++)L(-20,1300+i*110,1100,1295+i*110,34,i%2?'#3E8468':'#7DBE98');
 tomb(540,870,1.12,{q:back((C(0)-.75)/.45)});
 pop(u-.1,220,420,()=>{tx('2',0,-66,150,R,{ol:WH});L(-70,14,70,10,16,K);tx('3',0,98,150,R,{ol:WH})},-.05);pop(u-.45,885,380,()=>{tx('OF THE',0,-50,60,K,{ol:WH});tx('CYLINDER',0,30,76,R,{ol:WH,max:310})},.04)},
forgot(){const k=cl((t-.15)/1.9);bg(-10,10,'grave');poly([[-30,1250],[400,1215],[1110,1250],[1110,1960],[-30,1960]],G,10);for(let i=0;i<5;i++)L(-20,1300+i*110,1100,1295+i*110,34,i%2?'#3E8468':'#7DBE98');
 tomb(540,870,1.12,{});const q=rng(12);for(let i=0;i<34;i++){const x0=60+q()*960,h=(420+q()*620),dl=q()*.45,cu=(q()-.5)*460,kk=eo((k-dl)/.55),kc=[K,'#2F6B57','#1f4a3b','#3E8468'][i%4],w=14+q()*20;if(kk<=.02)continue;const p=[];for(let j=0;j<=10;j++){const v=j/10*kk;p.push([x0+Math.sin(v*2.6)*cu+Math.sin(v*9+i)*34,1300-v*h])}st(p,w,kc);for(let j=2;j<p.length;j+=2)L(p[j][0],p[j][1],p[j][0]+(j%4?40:-40),p[j][1]-26,9,kc)}
 pop(C(0)-1.15,540,300,()=>tx('LOST',0,0,270,R,{ol:WH}),-.05)},
end(){const u=C(1),z=1+eo((u+.25)/.8)*.5,g=T*1.4;bg(20-t*10,0);c.save();c.translate(540,820);c.scale(z,z);c.translate(-540,-lerp(820,930,(z-1)/.5));
 rays(540,860,420,560+Math.sin(T*6)*16,22,20,Y,T*.2);
 robot(540,660,.98,{look:[0,u>0?1:.4+Math.sin(T*3)*.3],mouth:u>0?.8:.2,hair:1.1,L:[-265,250],R:[265,250],bend:70,noLegs:0,g});
 // open chest
 const X=540,Y0=860,k=eo((C(0)-.5)/.5);if(k>0){const q=box(X-128*k,Y0-128,256*k,300);poly(q,'#F2D26B',4);c.save();c.beginPath();c.rect(X-128*k,Y0-128,256*k,300);c.clip();gear(X-80,Y0-70,62,14,g,K,7);gear(X+82,Y0-62,54,12,-g*14/12+.2,R,7);gear(X-88,Y0+118,58,13,-g,PU,7);gear(X+90,Y0+116,56,12,g*1.1,K,7);
  if(u>-.15)at(X,Y0+92-28*back((u+.15)/.4)+30,.36*back((u+.15)/.4),Math.sin(T*3)*.04,()=>archi(0,0,1,{noLegs:1,grin:1,look:[Math.sin(T*2)*.5,0],L:[-250,-60+Math.sin(T*9)*70],R:[230,330]}));c.restore();st([...q,q[0]],13,WH);st([...q,q[0]],6,K);poly([[X+128*k,Y0-128],[X+128*k+90*k,Y0-160],[X+128*k+90*k,Y0+200],[X+128*k,Y0+172]],'#2a2420',4);st([[X+128*k,Y0-128],[X+128*k+90*k,Y0-160],[X+128*k+90*k,Y0+200],[X+128*k,Y0+172]],8,WH)}
 c.restore()}};
require('../../lib/neo/player.js')({S,total:J.total,draw:(x,TT,tt,q)=>{c=x;T=TT;t=tt;sc=q;V[q.id]()},hits:[by('hook').ch[1][0]+.55,by('bath').ch[3][0]+.45,by('claw').ch[1][0]+1.0,by('fall').ch[0][0]+1.6,by('death').ch[1][0]+1.15,by('end').ch[1][0]]});
