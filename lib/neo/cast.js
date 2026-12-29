// Characters and props shared by the engineer Shorts. Call set(ctx, time) before drawing.
const A=require('./paint.js');
const {W,H,BW,BH,TAU,K,WH,Y,P,B,R,PU,G,O,N,rng,nr,cl,lerp,eo,io,back,st,L,poly,box,circ,ring,disc,scr,drip,tx,at,gear,star,amph,robot,rays,resample}=A;
let c,T;const SK='#E3A55C';
const pop=(k,x,y,f,rot=0)=>{if(k>0)at(x,y,back(k/.3),rot*(1+(1-cl(k/.3))*3),f)};
const ol=(p,w,a,b)=>{st(p,w+16,K,{dry:0});st(p,w-2,a,{dry:b||WH})};
const hnd=(x,y,a,col)=>at(x,y,1,a,()=>{for(const q of[-.8,-.27,.27,.8])L(0,0,Math.cos(q)*62,Math.sin(q)*62,24,K,{dry:0});for(const q of[-.8,-.27,.27,.8])L(0,0,Math.cos(q)*58,Math.sin(q)*58,11,col,{dry:0});disc(0,0,24,col)});
// Archimedes; origin = neck
function archi(x,y,s,o={}){at(x,y,s,o.tilt||0,()=>{const hc=o.hair||(o.young?'#5B3A1E':WH),[lx,ly]=o.look||[0,0],wk=o.walk;
 if(!o.noLegs)[-1,1].forEach((d,i)=>{const f=wk==null?0:Math.sin(wk+i*Math.PI)*110,u=wk==null?0:Math.max(0,Math.cos(wk+i*Math.PI))*70,X=d*70+f,Yy=850-u;ol([[d*60,430],[d*72+f*.55+(wk==null?0:30),640],[X,Yy]],30,SK);st([[X-34,Yy+8],[X+66,Yy+8]],26,'#7A421A');for(let q=0;q<3;q++)L(X-22,Yy-30-q*30,X+22,Yy-44-q*30,7,'#7A421A',{dry:0})});
 const arm=(d,h)=>{const sx=d*130,sy=100,ex=(sx+h[0])/2+d*(o.bend??40),ey=(sy+h[1])/2+(o.elb??30);ol([[sx,sy],[ex,ey],h],28,SK);if(o.robe){const q=[[sx,sy],[ex,ey],[ex+(h[0]-ex)*.55,ey+(h[1]-ey)*.55]];ol(q,58,o.robe)}hnd(h[0],h[1],Math.atan2(h[1]-ey,h[0]-ex),SK)};
 if(o.behind)[-1,1].forEach(d=>arm(d,d<0?o.L:o.R));
 ol([[0,-30],[0,70]],52,SK);
 if(o.nude){const b=[[-140,60],[140,60],[112,440],[-112,440]];poly(b,SK,8);st([...b,b[0]],15,K);L(-60,150,-20,156,8,K);L(20,156,60,150,8,K);for(let i=0;i<3;i++)L(-40+i*4,240+i*36,44-i*4,240+i*36,6,'#9c6428');scr(-150,340,300,150,K,22,13,1);scr(-130,350,260,130,WH,6,9,1)}
 else if(o.robe){const b=[[-158,58],[158,58],[186,560],[-190,560]];poly(b,o.robe,10);scr(-140,330,290,210,K,6,12,.18);for(const l of[[[80,58],[10,190],[-150,330]],[[-80,58],[-6,176]]]){st(l,58,K,{dry:0});st(l,34,WH)}st([...b,b[0]],16,K);L(-166,350,170,350,62,K,{dry:0});L(-160,350,164,350,38,o.sash||R);L(30,370,50,500,24,o.sash||R,{dry:K});st([[-176,540],[0,534],[172,540]],12,WH)}
 else{const b=[[-158,58],[158,58],[176,560],[-180,560]];poly(b,WH,10);for(let i=0;i<5;i++)st([[-110+i*50,190],[-120+i*56,380],[-136+i*66,545]],7,i%2?B:'#9a938a');poly([[70,58],[158,58],[-60,560],[-178,560]],o.sash||R,8);scr(-90,150,150,330,'#7d120c',5,12,.7);st([...b,b[0]],16,K);st([[-150,540],[-90,522],[-30,544],[30,522],[100,544],[168,526]],8,Y)}
 if(!o.behind)[[-1,o.L||[-230,410]],[1,o.R||[230,410]]].forEach(([d,h])=>arm(d,h));
 // head
 const r=nr();disc(-165,-170,34,SK);ring(-165,-170,34,11,K);disc(165,-170,34,SK);ring(165,-170,34,11,K);
 const hd=[[-152,-270],[-90,-335],[90,-338],[154,-268],[150,-60],[80,-5],[-80,-5],[-152,-62]];poly(hd,SK,8);st([...hd,hd[0]],16,K);scr(-120,-318,240,44,'#C07A32',5,8,.7);
 const curl=(X,Yy,q)=>{disc(X,Yy,q,hc,3);ring(X,Yy,q*.92,8,K);ring(X+2,Yy+1,q*.42,5,o.young?Y:'#9a938a')};
 if(o.robe){const q=[[-160,-190],[-166,-280],[-90,-346],[90,-346],[166,-280],[160,-190],[136,-262],[-136,-262]];poly(q,hc,4);st([...q,q[0]],12,K)}else for(let i=0;i<9;i++){const a=Math.PI*(1.0+i/8);curl(Math.cos(a)*158,-262+Math.sin(a)*82,31)}
 if(!o.young){const w=Math.sin(T*3)*6;for(let q=0;q<4;q++)for(let i=0;i<7-q*2+(q?1:0);i++){const n=7-q*2+(q?1:0),X=(i-(n-1)/2)*48+w*q*.5,Yy=-32+q*44+(q?0:-Math.abs(i-3)*20);curl(X,Yy,31)}}else if(o.robe){if(!o.shaved){poly([[-34,-14],[34,-14],[14,58],[-6,78]],hc,4);for(const d of[-1,1])st([[d*14,-92],[d*62,-84],[d*84,-44]],13,hc,{dry:0})}}else for(let i=0;i<7;i++)curl((i-3)*40,-8-Math.abs(i-3)*15,20);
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
const waves=(y,n=4,dy=46,x0=A.WIDE?A.X0:-20,x1=A.X1)=>{const m=Math.ceil((x1-x0)/62)+1;for(let i=0;i<n;i++)st(Array.from({length:m},(_,j)=>[Math.min(x1,x0+j*62),y+i*dy+Math.sin(j*1.15+T*3+i*1.4)*15]),i%2?14:18,i%3==0?WH:i%3==1?B:'#1F5E90')};
const water=y=>{poly([[-30,y],[1110,y],[1110,1960],[-30,1960]],'#2C7FB0',12);for(let i=0;i<9;i++)st([[-30,y+50+i*95],[540,y+36+i*95],[1110,y+54+i*95]],60,['#1F5E90','#3C93C2','#2C7FB0'][i%3])};
function wall(x,y,w,h,o={}){poly(box(x,y,w,h),o.col||'#D9C39A',6);const n=Math.ceil(w/90);for(let i=0;i<n;i+=2)poly(box(x+i*w/n,y-60,w/n,64),o.col||'#D9C39A',5);const q=rng(4);for(let j=0;j<h/85;j++){L(x,y+j*85,x+w,y+j*85+3,7,K);for(let i=0;i<w/130;i++)if(i*130+(j%2)*60<w-30)L(x+i*130+(j%2)*60+20,y+j*85,x+i*130+(j%2)*60+18,y+j*85+80,6,q()<.8?K:R)}L(x,y,x,y+h,18,K);L(x+w,y,x+w,y+h,18,K);const e=[];for(let i=0;i<n;i++){const X=x+i*w/n,u=i%2?0:-60;e.push([X,y+u],[X+w/n,y+u])}st(e,15,K)}
const pulley=(x,y,r,a)=>{disc(x,y,r,O);ring(x,y,r,14,K);for(let i=0;i<3;i++)L(x-Math.cos(a+i*1.05)*r*.8,y-Math.sin(a+i*1.05)*r*.8,x+Math.cos(a+i*1.05)*r*.8,y+Math.sin(a+i*1.05)*r*.8,8,K);disc(x,y,r*.22,K)};
const flame=(x,y,s,i)=>{const q=Math.sin(T*9+i*2)*18;poly([[x-50*s,y],[x-62*s,y-70*s],[x-20*s+q,y-120*s],[x+q,y-210*s],[x+34*s+q*.5,y-110*s],[x+60*s,y-70*s],[x+46*s,y]],R,8);poly([[x-26*s,y],[x-30*s,y-50*s],[x+q*.6,y-130*s],[x+30*s,y-50*s],[x+24*s,y]],Y,6)};
function tomb(x,y,s,o={}){at(x,y,s,0,()=>{poly(box(-190,260,380,90),'#B9B2A6',6);poly(box(-140,-20,280,290),'#D5CEC2',6);scr(-120,20,240,220,'#9a938a',6,9,.6);st([...box(-140,-20,280,290),[-140,-20]],16,K);st([...box(-190,260,380,90),[-190,260]],16,K);
 const q=o.q??1;if(q>0){c.save();c.globalAlpha*=.95;poly([[-150,-390],[150,-390],[150,-70],[-150,-70]],'#CFE8F2',4);c.restore();disc(0,-230,150*q,R);scr(-95*q,-330*q-20,190*q,200*q,'#A81912',8,10,.7);ring(0,-230,150*q,13,K);st(circ(0,-230,150*q,42*q),7,K);
 st(circ(0,-390,150,40),13,K);st(circ(0,-70,150,40),13,K);L(-150,-390,-150,-70,14,K);L(150,-390,150,-70,14,K)}
 c.save();c.font='700 56px "DejaVu Sans"';c.fillStyle=K;c.textAlign='center';c.fillText('ΑΡΧΙ',0,100);c.fillText('ΜΗΔΗΣ',0,170);c.restore()})}
// props
const tag=(k,x,y,s,z,col,rot=0,ink=WH)=>pop(k,A.WIDE&&y>1400?1697:x,A.WIDE&&y>1400?1130:y,()=>{const w=z*.62*s.length;c.save();c.font=`${z}px ${A.F}`;const m=Math.min(c.measureText(s).width,940);c.restore();st([[-m/2-46,8],[0,-6],[m/2+46,6]],z*1.42,K,{cap:'butt',dry:0});st([[-m/2-30,6],[0,-4],[m/2+30,4]],z*1.16,col,{cap:'butt',dry:WH});tx(s,0,4,z,ink,{max:940,ol:ink==WH?K:null,olw:z*.14})},rot);
const say=(k,x,y,s,z,d=1,col=K)=>pop(k,x,y,()=>{c.font=`${z}px ${A.F}`;const w=c.measureText(s).width/2+46,h=z*.82,p=[[-w,-h],[w,-h-8],[w+8,h],[d*w*.25+34,h+4],[d*w*.55,h+78],[d*w*.25-34,h+4],[-w-6,h]];poly(p,WH,6);st([...p,p[0]],14,K);tx(s,0,2,z,col)},.05*d);
const wreath=(x,y,s,rot=0)=>at(x,y,s,rot,()=>{st(circ(0,0,120,96,-1.1,TAU-2.0,26),15,'#B97F12');for(let i=0;i<15;i++){const a=-1.05+i*.305,X=Math.cos(a)*120,Yy=Math.sin(a)*96;for(const d of[-1,1])at(X,Yy,1,a+1.57+d*.75,()=>{poly([[0,0],[-17,-32],[0,-66],[17,-32]],i%2?Y:'#FFE27A',3);st([[0,0],[-17,-32],[0,-66],[17,-32],[0,0]],6,K,{dry:0})})}});
const shades=(x,y,s,k)=>{if(k<=0)return;at(x,y-(1-eo(k/.35))*500,s,(1-cl(k/.35))*.6,()=>{poly([[-150,-40],[150,-40],[150,-12],[128,-12],[128,44],[26,44],[26,-8],[-26,-8],[-26,44],[-128,44],[-128,-12],[-150,-12]],'#0b0a09',2);for(const X of[-104,54]){poly(box(X,-14,24,15),WH,1);poly(box(X+24,1,24,15),WH,1)}})};
const capHat=(x,y,s,rot=0)=>at(x,y,s,rot,()=>{const p=[[-150,0],[-142,-80],[-70,-140],[40,-142],[120,-84],[132,0]];poly(p,'#2F6FE4',5);poly([[90,-34],[270,-6],[262,24],[80,10]],'#1F4FB0',5);scr(-110,-110,200,90,'#1F4FB0',6,7,.7);st([...p,p[0]],14,K);st([[90,-34],[270,-6],[262,24],[80,10]],13,K);disc(-14,-146,15,'#1F4FB0')});
const king=(x,y,s,o={})=>{archi(x,y,s,{young:1,sash:PU,...o});at(x,y,s,o.tilt||0,()=>{if(o.cap)capHat(0,-262,1.18,-.06);else{st([[-150,-268],[0,-292],[150,-268]],34,Y);for(let i=-3;i<4;i++)disc(i*44,-284+Math.abs(i)*5,11,i%2?R:PU)}})};
const goat=(x,y,s)=>at(x,y,s,Math.sin(T*4)*.06,()=>{for(const d of[-1,1]){st([[d*45,-110],[d*95,-190],[d*170,-200],[d*190,-130]],40,K,{dry:0});st([[d*45,-110],[d*95,-190],[d*170,-200],[d*190,-130]],24,'#C98A2B',{dry:K});poly([[d*80,-70],[d*190,-60],[d*170,-10],[d*84,-24]],WH,4);st([[d*80,-70],[d*190,-60],[d*170,-10],[d*84,-24]],11,K)}
 const p=[[-92,-120],[92,-120],[84,10],[48,120],[-48,120],[-84,10]];poly(p,WH,6);st([...p,p[0]],15,K);for(const d of[-1,1]){disc(d*44,-44,26,Y);ring(d*44,-44,26,7,K);L(d*44-15,-44,d*44+15,-44,10,K)}L(-16,76,-6,86,8,K);L(16,76,6,86,8,K);for(let i=-2;i<3;i++)st([[i*12,122],[i*14,170],[i*8+Math.sin(T*5+i)*8,212]],11,i%2?WH:'#cfc6b8',{dry:K})});
const pan=(x,y,s)=>at(x,y,s,0,()=>{L(330,40,620,-40,54,K);L(350,34,600,-36,26,'#7A421A');const p=[[-360,-40],[360,-40],[300,110],[-300,110]];poly(p,'#3a3632',6);st([...p,p[0]],24,K);st(circ(0,-40,360,54),20,K);for(let i=0;i<5;i++)L(-250+i*30,20+i*16,200+i*10,24+i*16,6,'#6b645d')});
const night=()=>{const w=A.WIDE;for(let i=0;i<(w?32:14);i++)star(w?-60+(i*173)%2340:60+(i*173)%980,120+(i*97)%330,9+i%3*7,i%3?WH:Y,T*.5+i)};
const grass=()=>{poly([[-30,1250],[400,1215],[1110,1250],[1110,1960],[-30,1960]],G,10);for(let i=0;i<5;i++)L(-20,1300+i*110,1100,1295+i*110,34,i%2?'#3E8468':'#7DBE98')};
const vines=(k,n=34)=>{const q=rng(12);for(let i=0;i<n;i++){const x0=60+q()*960,h=(420+q()*620),dl=q()*.45,cu=(q()-.5)*460,kk=eo((k-dl)/.55),kc=[K,'#2F6B57','#1f4a3b','#3E8468'][i%4],w=14+q()*20;if(kk<=.02)continue;const p=[];for(let j=0;j<=10;j++){const v=j/10*kk;p.push([x0+Math.sin(v*2.6)*cu+Math.sin(v*9+i)*34+Math.sin(T*2+i)*v*8,1300-v*h])}st(p,w,kc);for(let j=2;j<p.length;j+=2)L(p[j][0],p[j][1],p[j][0]+(j%4?40:-40),p[j][1]-26,9,kc)}};
const cat=(x,y,s,a)=>at(x,y,s,0,()=>{L(-170,60,190,60,34,'#7A421A',{dry:K});L(-110,60,0,-120,28,'#7A421A',{dry:K});L(120,60,0,-120,28,'#7A421A',{dry:K});const c0=Math.cos(a),s0=Math.sin(a);L(-c0*70,-110-s0*-70,c0*250,-110+s0*250,26,'#A8652E',{dry:K});ring(c0*262,-110+s0*262,36,14,K);for(const X of[-130,150]){disc(X,96,46,O);ring(X,96,46,12,K);disc(X,96,10,K)}});
const claw=(x,y,s,cp)=>at(x,y,s,0,()=>{for(const d of[-1,1])st([[0,0],[d*(70+cp*60),44],[d*(70+cp*70),110],[d*(12+cp*90),170]],26,K);for(const d of[-1,1])st([[0,0],[d*(70+cp*60),44],[d*(70+cp*70),110],[d*(12+cp*90),170]],11,'#9AA5AE');disc(0,0,24,R)});
module.exports={SK,set(x,t){c=x;T=t},pop,ol,hnd,archi,roman,ship,waves,water,wall,pulley,flame,tomb,tag,say,wreath,shades,capHat,king,goat,pan,night,grass,vines,cat,claw};
