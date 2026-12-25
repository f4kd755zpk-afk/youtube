// Volt flies up a stack of $100 bills. One continuous world: heights in feet, camera = (top height, px per foot).
const fs=require('fs'),path=require('path'),N=path.join(__dirname,'../../node_modules/');
const {createCanvas,GlobalFonts,Path2D}=require(N+'@napi-rs/canvas'),topo=require(N+'topojson-client'),d3=require('../../videos/01-100k-in-america/d3geo.js');
for(const w of [700,900])GlobalFonts.registerFromPath(N+`@fontsource/montserrat/files/montserrat-latin-${w}-normal.woff2`,'M'+w);
const J=JSON.parse(fs.readFileSync(__dirname+'/build/cues.json'));
const W=1080,H=1920,MI=5280,RE=3959*MI,INK='#12082E',YEL='#FFD91A',WH='#fff',CY='#7DF9FF';
const FT=d=>d/100*.0043/12; // dollars -> feet of $100 bills (0.0043 in per note)
const H100K=FT(1e5),H1M=FT(1e6),H1B=FT(1e9),H1T=FT(1e12);
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k,xl=(a,b,k)=>Math.exp(lerp(Math.log(a),Math.log(b),k)),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
let c,T;const S=(i,j=0)=>J.lines[i].ch[j][0],E=i=>J.lines[i].e,A=(i,j=0)=>T-S(i,j);
const al=(a,f)=>{if(a<=0)return;c.save();c.globalAlpha*=cl(a);f();c.restore()};
const pop=(t,x,y,f,d=.3)=>{if(t<=0)return;const k=.5+.5*back(t/d);c.save();c.globalAlpha*=cl(t/(d*.4));c.translate(x,y);c.scale(k,k);c.translate(-x,-y);f();c.restore()};
const rr=(x,y,w,h,r,f,s,lw=4)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}};
function tx(s,x,y,sz,col=WH,o={}){c.font=`${sz}px M${o.w||900}`;const m=c.measureText(s).width;if(o.max&&m>o.max)c.font=`${sz=sz*o.max/m}px M${o.w||900}`;c.textAlign=o.a||'center';c.textBaseline='middle';c.lineJoin='round';if(o.st!==0){c.strokeStyle='#050914';c.lineWidth=o.st||sz*.24;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
const glow=(x,y,r,col,a=1)=>{c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
function bolt(x1,y1,x2,y2,w=8,sd=0,j=.16){const f=Math.floor(T*18)+sd*31,l=Math.hypot(x2-x1,y2-y1),n=8;c.save();c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(x1,y1);for(let i=1;i<n;i++){const k=i/n,o=(rnd(f+i*7)-.5)*2*j*l;c.lineTo(lerp(x1,x2,k)-(y2-y1)/l*o,lerp(y1,y2,k)+(x2-x1)/l*o)}c.lineTo(x2,y2);const ga=c.globalAlpha;for(const [m,col,a] of [[3.4,CY,.3],[1.5,CY,1],[.6,WH,1]]){c.globalAlpha=ga*a;c.lineWidth=w*m;c.strokeStyle=col;c.stroke()}c.restore()}

// ---- Volt: angles in degrees, 0 = down, + = to the right
const P={
 stand:{lean:3,la:[-28,-12],ra:[30,14],ll:[-12,-8],rl:[14,8],eye:1,m:0},
 lean:{lean:-10,la:[-75,-95],ra:[35,140],ll:[-14,-4],rl:[24,8],eye:1,m:0},
 point:{lean:-4,la:[-95,-100],ra:[40,130],ll:[-10,-6],rl:[16,8],eye:1,m:1},
 crouch:{lean:16,la:[-60,20],ra:[62,-10],ll:[-62,30],rl:[66,-24],eye:.7,m:2},
 fly:{lean:6,la:[-172,-176],ra:[34,70],ll:[-6,-14],rl:[30,-30],eye:1,m:1},
 shock:{lean:0,la:[-120,-170],ra:[120,170],ll:[-24,-10],rl:[24,10],eye:1.45,m:3},
 run:{lean:26,la:[-70,-20],ra:[70,120],ll:[-60,-95],rl:[62,-6],eye:1,m:1},
 hold:{lean:0,la:[-50,-120],ra:[95,140],ll:[-12,-8],rl:[14,8],eye:1.1,m:1}};
const mix=(a,b,k)=>{const o={eye:lerp(a.eye,b.eye,k),lean:lerp(a.lean,b.lean,k),m:k>.5?b.m:a.m};for(const q of ['la','ra','ll','rl'])o[q]=[0,1].map(i=>lerp(a[q][i],b[q][i],k));return o};
const HEAD=new Path2D('M-138 -60 L-150 -178 L-84 -146 L-52 -244 L2 -170 L104 -286 L88 -176 L190 -196 L138 -60 A150 150 0 1 1 -138 -60 Z');
// (x,y) = hips; s=1 is 840 px from feet to hair; returns hand positions
function volt(x,y,s,p,o={}){const D=Math.PI/180,go=(q,a,l)=>[q[0]+Math.sin(a*D)*l,q[1]+Math.cos(a*D)*l],hip=[0,0],nk=go(hip,180-p.lean,205),sh=go(hip,180-p.lean,165),J2=(q,a,l1,l2)=>{const e=go(q,a[0],l1);return[e,go(e,a[1],l2)]};
 const l=J2(sh,p.la,125,130),r=J2(sh,p.ra,125,130),a=J2(hip,p.ll,145,145),b=J2(hip,p.rl,145,145);
 glow(x,y-180*s,620*s,'rgba(255,200,30,.55)',o.glow??.6);
 c.save();c.translate(x,y);c.rotate((o.rot||0)*D);c.scale(s*(o.flip?-1:1),s);c.lineJoin=c.lineCap='round';
 c.beginPath();for(const q of [[hip,...a],[hip,...b],[nk,hip],[sh,...l],[sh,...r]]){c.moveTo(...q[0]);q.slice(1).forEach(z=>c.lineTo(...z))}
 c.strokeStyle=INK;c.lineWidth=74;c.stroke();c.strokeStyle=YEL;c.lineWidth=50;c.stroke();
 const hd=go(nk,180-p.lean*1.2,100);c.save();c.translate(...hd);c.rotate(p.lean*.6*D);c.scale(.86,.86);c.lineWidth=28;c.strokeStyle=INK;c.stroke(HEAD);const g=c.createLinearGradient(0,-240,0,150);g.addColorStop(0,'#FFF69A');g.addColorStop(1,'#FFC400');c.fillStyle=g;c.fill(HEAD);
 const bl=((T+1)%2.7)<.1?.12:1;c.save();c.translate(0,14);c.scale(1.2,1.2*p.eye*bl);c.fillStyle=INK;for(const k of[-1,1]){c.beginPath();if(p.m==3)c.ellipse(k*46,6,32,34,0,0,7);else{c.moveTo(k*78,-34);c.lineTo(k*18,-10);c.lineTo(k*18,34);c.quadraticCurveTo(k*48,52,k*74,28)}c.fill();c.fillStyle=WH;c.beginPath();c.arc(k*42+(o.look||0)*9,8+(o.lookY||0)*9,p.m==3?8:10,0,7);c.fill();c.fillStyle=INK}c.restore();
 c.strokeStyle=INK;c.lineWidth=14;c.beginPath();if(p.m==0){c.moveTo(-34,86);c.quadraticCurveTo(14,110,52,72);c.stroke()}else if(p.m==1){c.moveTo(-44,76);c.quadraticCurveTo(4,84,54,68);c.quadraticCurveTo(44,128,4,126);c.quadraticCurveTo(-34,122,-44,76);c.fillStyle=INK;c.fill();c.fillStyle='#FF5A6E';c.beginPath();c.ellipse(6,112,22,9,0,0,7);c.fill()}else if(p.m==2){c.moveTo(-38,92);c.lineTo(-14,82);c.lineTo(10,94);c.lineTo(40,82);c.stroke()}else{c.beginPath();c.ellipse(4,104,24,32,0,0,7);c.fillStyle=INK;c.fill()}
 c.restore();c.restore();
 const wp=q=>{const X=q[0]*s*(o.flip?-1:1),Y=q[1]*s,R=(o.rot||0)*D;return[x+X*Math.cos(R)-Y*Math.sin(R),y+X*Math.sin(R)+Y*Math.cos(R)]};return{l:wp(l[1]),r:wp(r[1])}}
const orb=(q,r)=>{glow(q[0],q[1],r*3.2,'rgba(125,249,255,.9)');c.fillStyle=WH;c.beginPath();c.arc(q[0],q[1],r*.62,0,7);c.fill()};

// ---- money stack: front face at x, from y0 (top) down to y1, bundle pitch b px, offset by scroll
function stack(x,y0,y1,w,b,scr=0){if(y1<=y0)return;y1=Math.min(y1,H+80);const top=Math.max(y0,-80),d=w*.16;
 while(b<16)b*=5;c.save();c.shadowColor='transparent';
 const g=c.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,'#1F7A45');g.addColorStop(.25,'#55C97F');g.addColorStop(.6,'#3DB26B');g.addColorStop(1,'#14532D');c.fillStyle=g;c.fillRect(x-w/2,top,w,y1-top);
 c.beginPath();c.rect(x-w/2,top,w,y1-top);c.clip();const k0=Math.floor((top-y0)/b)-1;
 for(let k=k0;y0+k*b<y1;k++){const y=y0+k*b;if(b>26){c.fillStyle='rgba(5,46,22,.28)';for(let i=1;i<6;i++)c.fillRect(x-w/2,y+b*i/6,w,Math.max(1,b*.02))}
  c.fillStyle='#F5C542';c.fillRect(x-w*.13,y+1,w*.26,b-2);c.fillStyle='rgba(120,70,0,.25)';c.fillRect(x+w*.07,y+1,w*.06,b-2);c.fillStyle='rgba(3,30,15,.75)';c.fillRect(x-w/2,y-Math.max(1,b*.05),w,Math.max(2,b*.09))}
 c.restore();c.strokeStyle='#04150C';c.lineWidth=5;c.beginPath();c.moveTo(x-w/2,y1);c.lineTo(x-w/2,top);c.moveTo(x+w/2,top);c.lineTo(x+w/2,y1);c.stroke();
 if(y0>-d)bill(x,y0,w,d)}
function bill(x,y,w,d){c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2+d*.7,y-d);c.lineTo(x+w/2-d*.7,y-d);c.lineTo(x+w/2,y);c.closePath();c.fillStyle='#A7E8BF';c.fill();c.strokeStyle='#04150C';c.lineWidth=5;c.lineJoin='round';c.stroke();c.fillStyle='#F5C542';c.beginPath();c.moveTo(x-w*.13,y);c.lineTo(x-w*.115,y-d);c.lineTo(x+w*.115,y-d);c.lineTo(x+w*.13,y);c.fill()}

// ---- landmarks, drawn in feet with base at (x,gy)
function lm(x,gy,s,f){c.save();c.translate(x,gy);c.scale(s,-s);f();c.restore()}
const poly=(col,...p)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
const liberty=()=>{poly('#B8A88A',[-65,0],[65,0],[55,60],[-55,60]);poly('#D6C7A6',[-36,60],[36,60],[26,154],[-26,154]);poly('#5FB8A0',[-24,154],[24,154],[17,235],[13,250],[-13,250],[-18,230]);poly('#7ACFB6',[-6,154],[10,154],[5,245],[-3,245]);poly('#5FB8A0',[8,232],[17,240],[27,282],[20,284]);c.fillStyle='#5FB8A0';c.beginPath();c.arc(-2,258,9,0,7);c.fill();for(let i=-3;i<4;i++)poly('#7ACFB6',[-2+i*3-1.5,265],[-2+i*3+1.5,265],[-2+i*6,277]);poly('#FFD91A',[17,284],[30,284],[24,305]);poly('#468F7C',[-26,205],[-12,212],[-15,240],[-28,233])};
const empire=()=>{const k='#C9B79C',d='#A08D70';poly(k,[-212,0],[212,0],[212,80],[-212,80]);poly(k,[-140,80],[140,80],[140,320],[-140,320]);poly(k,[-95,320],[95,320],[95,1050],[-95,1050]);poly(d,[-60,1050],[60,1050],[60,1130],[-60,1130]);poly(k,[-38,1130],[38,1130],[24,1250],[-24,1250]);poly('#E5E7EB',[-9,1250],[9,1250],[3,1454],[-3,1454]);c.fillStyle='#6B5B45';for(let i=-5;i<6;i++)c.fillRect(i*16-4,340,8,690);for(let i=-7;i<8;i++)c.fillRect(i*17-4,95,8,210)};
const burj=()=>{const L=[[150,0],[150,420],[118,420],[118,850],[92,850],[92,1250],[68,1250],[68,1620],[46,1620],[46,1960],[26,1960],[26,2250],[10,2250],[0,2717]];poly('#9CC3DE',...L,...L.map(q=>[-q[0],q[1]]).reverse());poly('#6D9ABB',...L.map(q=>[q[0],q[1]]),[0,0]);c.fillStyle='rgba(255,255,255,.35)';for(let y=60;y<2200;y+=70)c.fillRect(-150+Math.min(124,y*.057),y,Math.max(20,(150-y*.057)*2),9)};
const name=(s,ft,x,y)=>{tx(s,x,y,38);tx(ft,x,y+42,34,CY)};
function can(x,gy,s){const w=.217*s,h=.4025*s;c.save();c.translate(x,gy);const g=c.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'#8E0E1F');g.addColorStop(.3,'#FF4D5E');g.addColorStop(1,'#7A0917');c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(-w*.42,0);c.lineTo(w*.42,0);c.lineTo(w/2,-h*.07);c.lineTo(w/2,-h*.9);c.lineTo(w*.4,-h);c.lineTo(-w*.4,-h);c.lineTo(-w/2,-h*.9);c.lineTo(-w/2,-h*.07);c.closePath();c.fillStyle='#D5DBE3';c.fill();c.stroke();c.fillStyle=g;c.fillRect(-w/2,-h*.9,w,h*.83);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-w*.33,-h*.9,w*.08,h*.83);c.save();c.rotate(-Math.PI/2);tx('SODA',h*.48,0,w*.36,WH,{st:0});c.restore();c.restore()}
function iss(x,y,s){c.save();c.translate(x,y);c.rotate(-.14);c.scale(s,s);c.strokeStyle='#E5E7EB';c.lineWidth=7;c.beginPath();c.moveTo(-150,0);c.lineTo(150,0);c.stroke();for(const k of[-1,1])for(const q of[92,138])for(const v of[-1,1]){rr(k*q-18,v>0?8:-78,36,70,3,'#C98A1B','#5B3A05',3);c.fillStyle='#5B3A05';c.fillRect(k*q-1,v>0?8:-78,2,70)}rr(-46,-15,92,30,12,'#F1F5F9','#64748B',3);rr(-13,-46,26,92,10,'#CBD5E1','#64748B',3);c.restore()}

// ---- Earth
const WD=JSON.parse(fs.readFileSync(N+'world-atlas/land-110m.json')),land=topo.feature(WD,WD.objects.land);
function earth(gy,R,rot,phi=52){const cy=gy+R;if(gy>H+200)return;if(R>9e4){const g=c.createLinearGradient(0,gy,0,gy+500);g.addColorStop(0,'#3F9B57');g.addColorStop(1,'#14532D');c.fillStyle=g;c.fillRect(0,gy,W,H-gy+200);c.fillStyle='#6BC77F';c.fillRect(0,gy,W,8);return}
 const at=c.createRadialGradient(540,cy,R*.96,540,cy,R*1.0+90+R*.05);at.addColorStop(0,'rgba(90,190,255,.95)');at.addColorStop(.35,'rgba(70,150,255,.4)');at.addColorStop(1,'rgba(40,90,255,0)');c.fillStyle=at;c.beginPath();c.arc(540,cy,R+90+R*.05,0,7);c.fill();
 c.save();c.beginPath();c.arc(540,cy,R,0,7);const g=c.createRadialGradient(540-R*.35,cy-R*.4,R*.1,540,cy,R);g.addColorStop(0,'#2E8FE8');g.addColorStop(.7,'#125BB5');g.addColorStop(1,'#082C6B');c.fillStyle=g;c.fill();c.clip();
 const pr=d3.geoOrthographic().rotate([90+rot,phi]).scale(R).translate([540,cy]).clipAngle(90).precision(.5);if(R>1500)pr.clipExtent([[-50,-50],[W+50,H+50]]);c.fillStyle='#4CB86A';c.strokeStyle='#8FE3A2';c.lineWidth=2;c.beginPath();d3.geoPath(pr,c)(land);c.fill();c.stroke();
 const sh=c.createRadialGradient(540-R*.35,cy-R*.4,R*.4,540,cy,R*1.05);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,5,30,.6)');c.fillStyle=sh;c.fillRect(0,cy-R,W,Math.min(2*R,H-cy+R));c.restore()}

// ---- camera keyframes: [time, stack top (ft), px per foot, screen y of the top]
const K=[
 [S(2)-.12,H100K,1000,850],[S(2)+.5,H1M,150,715],[S(3)+.2,H1M,150,715],[S(3)+1.1,H1M,165,680],[S(4)-.1,H1M,165,680],
 [S(4)+.35,372,1.6,720],[S(4)+1.1,480,1.27,720],[S(4,1)+.45,1580,.39,720],[S(4,1)+1.05,1720,.36,720],[S(4,2)+.6,H1B,.172,720],[S(5)+.2,H1B,.17,720],
 [S(5,1)-.1,16000,.09,740],[S(5,1)+.7,150000,.012,740],[S(6)-.1,900000,.0012,740],[S(6)+.75,250*MI,.0006,740],[S(6,1)+.35,H1T,630/H1T,720],[S(7)+.2,H1T,620/H1T,720],[S(8)-.05,H1T,600/H1T,720],[S(8)+.9,H1T,280/RE,580-H1T*280/RE]];
function cam(){let i=0;while(i<K.length-2&&T>K[i+1][0])i++;const a=K[i],b=K[i+1],k=io((T-a[0])/(b[0]-a[0]));return{h:xl(a[1],b[1],k),s:xl(a[2],b[2],k),y:lerp(a[3],b[3],k)}}
const SKY=[[0,'#5BB8F5','#CDEEFF'],[30000,'#2F7FD6','#8CCBF7'],[110000,'#123B86','#3C82CF'],[330000,'#070D2C','#14336F'],[9e5,'#04061A','#0B1540']];
const hx=(a,b,k)=>'rgb('+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k))).join()+')';
function sky(alt){let i=0;while(i<SKY.length-2&&alt>SKY[i+1][0])i++;const a=SKY[i],b=SKY[i+1],k=cl((alt-a[0])/(b[0]-a[0])),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,hx(a[1],b[1],k));g.addColorStop(1,hx(a[2],b[2],k));c.fillStyle=g;c.fillRect(0,0,W,H);
 al((alt-9e4)/3e5,()=>{for(let i=0;i<170;i++){c.globalAlpha=.35+.5*Math.abs(Math.sin(T*2+i));c.fillStyle=WH;c.beginPath();c.arc(rnd(i)*W,rnd(i+500)*H,1.2+rnd(i+900)*2.6,0,7);c.fill()}})}
const cloud=(x,y,s,a)=>al(a,()=>{c.fillStyle='#fff';for(const [dx,dy,r] of[[0,0,70],[80,12,56],[-82,14,52],[40,-38,52],[-36,-30,46]]){c.beginPath();c.arc(x+dx*s,y+dy*s,r*s,0,7);c.fill()}});
function speed(a){al(a,()=>{c.strokeStyle='rgba(255,255,255,.75)';c.lineCap='round';for(let i=0;i<34;i++){const x=rnd(i*3)*W,l=160+rnd(i)*380,y=((rnd(i+50)*2600+T*(4200+rnd(i+9)*2600))%2700)-400;if(Math.abs(x-540)<100)continue;c.lineWidth=3+rnd(i+70)*5;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+l);c.stroke()}})}
const flash=(t,d=.28)=>{if(t>=0&&t<d){c.save();c.globalAlpha=Math.pow(1-t/d,1.5);c.fillStyle='#fff';c.fillRect(-60,-60,W+120,H+120);c.restore()}};
function tag(big,sub,t,col=YEL){pop(t,540,195,()=>{tx(big,540,185,big.length>9?112:150,col,{max:960});if(sub)tx(sub,540,287,50,WH,{max:900})})}
const note=(s,dark)=>tx(s,54,1590,25,WH,{w:700,a:'left',st:7});
function caps(){for(const l of J.lines)l.ch.forEach(([a,b,s],i)=>{const e=i<l.ch.length-1?l.ch[i+1][0]:l.e+.18;if(T<a||T>=e)return;const R=[''];c.font='78px M900';for(const w of s.split(' ')){const q=(R.at(-1)+' '+w).trim();if((c.measureText(q).width>930||w[0]=='|')&&R.at(-1))R.push(w.replace('|',''));else R[R.length-1]=q}
 pop(T-a+.08,540,1420,()=>R.forEach((r,k)=>tx(r,540,1420+(k-(R.length-1)/2)*94,78,/\$|\d/.test(r)?YEL:WH,{max:930})),.2)})}

function space1(H0,s,y){const gy=y+H0*s;sky(1e6);earth(gy,RE*s,0);return gy}
function hook(){const k=eo((T+.45)/1.9),h=lerp(120*MI,H1T,k),s=760/H1T*lerp(1.5,1,k),y=lerp(800,640,k),gy=space1(h,s,y);al(1,()=>iss(215,gy-250*MI*s,.85));speed(.5*(1-k));
 stack(540,y,gy+14,120,30);const p=volt(540,y-255*.62-20,.62,mix(P.fly,P.hold,io((T-1.25)/.4)),{glow:.9});if(T<1.5){orb(p.l,26);bolt(...p.l,p.l[0]-170,p.l[1]-130,8,1);bolt(...p.l,p.l[0]+190,p.l[1]-90,7,2)}
 note('Stack width not to scale')}
function table(){const s=1000,gy=1210;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3A1D8A');g.addColorStop(1,'#150737');c.fillStyle=g;c.fillRect(0,0,W,H);glow(540,850,760,'rgba(120,80,255,.55)');c.fillStyle='#0F0528';c.fillRect(0,gy,W,H);c.fillStyle='#6D4BE0';c.fillRect(0,gy,W,8);
 const t=T-S(1)-.05;
 // Volt peeks in from behind the table
 volt(985,1700-370*eo((T-S(1)-.1)/.5),1.0,{...P.lean,la:[-20,-10],ra:[25,10],m:A(1,1)>0?1:0},{glow:.35,look:-1,lookY:1});
 c.fillStyle='#0F0528';c.fillRect(0,gy+8,W,H);
 const b=.03583*s,w=.512*s;for(let i=0;i<10;i++){const q=(t-i*.07)/.16;if(q<=0)continue;const y=gy-(i+1)*b-(1-cl(q))**2*500;stack(300,y,y+b,w,b)}
 pop(A(1,1)-.15,690,gy,()=>can(690,gy,s),.35);
 pop(t-.75,300,700,()=>{tx('4.3 INCHES',300,705,62,CY)});
 tag('$100,000','1,000 BILLS',T-S(1)+.1)}
function climb(){const {h,s,y}=cam(),gy=y+h*s,alt=Math.max(0,h-(H*.45)/s*.3);sky(h*.8);
 const early=T<S(4)+.2,x=lerp(400,540,io((T-S(4)+.2)/.5)),vel=cl((T>S(4)-.1&&T<S(6)+1.1)?(T<S(4)+.5||T>S(5)+.2?1:0):0);
 // clouds at 4,000-40,000 ft
 for(let i=0;i<46;i++){const ca=3900+i*820+rnd(i)*600,cy=y+(h-ca)*s;if(cy>-250&&cy<H+250&&T<S(6)&&T>S(5))cloud(rnd(i+20)*1200-60,cy,.6+rnd(i+40)*1.0,.85)}
 if(T<S(4)+1.2)for(let i=0;i<5;i++)cloud((rnd(i+3)*1300+T*14)%1300-100,430+rnd(i+8)*520+Math.max(0,T-S(4)+.2)*300,.6+rnd(i)*.5,.75);
 earth(gy,RE*s,0);
 const vis=(f,a,b=99)=>al(Math.min((T-a)/.25,(b-T)/.3),f);
 vis(()=>{lm(870,gy,s,liberty);if(A(4,1)<.1)name('STATUE OF LIBERTY','305 FT',830,gy-305*s-90)},S(4)+.22,S(5)+.6);
 vis(()=>{lm(790,gy,s,empire);if(A(4,2)<.1)name('EMPIRE STATE','1,454 FT',800,gy-1454*s-90)},S(4,1)-.02,S(5)+.6);
 vis(()=>{lm(235,gy,s,burj);name('BURJ KHALIFA','2,717 FT',235,gy-2717*s-90)},S(4,2)-.02,S(5)+.5);
 if(T>S(5)+.3&&T<S(6)){const ly=y+(h-62*MI)*s;if(ly>390&&ly<H){c.setLineDash([26,18]);c.strokeStyle=CY;c.lineWidth=5;c.beginPath();c.moveTo(0,ly);c.lineTo(W,ly);c.stroke();c.setLineDash([]);tx('SPACE STARTS HERE',250,ly-36,38,CY)}}
 if(T>S(6)-.3){const q=y+(h-250*MI)*s;iss(lerp(-250,200,eo((T-S(6)+.3)/.8)),q,.85);al((T-S(6)-.4)/.3,()=>name('SPACE STATION','250 MILES',215,q+100))}
 if(vel)speed(vel*(T>S(5)?.6:.8)*cl((S(6)+1.1-T)/.4));
 const shk=T>S(3)&&T<S(4)?(T-S(3))/(S(4)-S(3))*13:0,sx=x+(rnd(Math.floor(T*60))-.5)*shk*2,w=Math.max(130,.512*s);
 const scr=T>S(4)-.1&&h<H1T*.99?(T*2600)%30:0; // bundles rush past while the stack grows
 stack(sx,y,Math.min(gy+4,H+60),w,early&&s>20?.03583*s:30,scr);
 if(scr){c.save();c.beginPath();c.rect(sx-w/2,y,w,Math.min(gy,H)-y);c.clip();c.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<9;k++)c.fillRect(sx-w/2,y+((k*230+T*3600)%2000),w,46);c.restore()}
 if(T<S(4)-.12){const q=io((T-S(3)+.05)/.35),k2=eo((T-S(2)+.05)/.45),st=mix(P.lean,P.crouch,q),vs=1.01*Math.min(s,165)/150;const p=volt(765+500*(1-k2),gy-290*vs+q*95*vs,vs,st,{look:-1,glow:.5+q*.8});
  if(q>.5){orb(p.l,24+8*Math.sin(T*40));orb(p.r,24+8*Math.cos(T*40));for(let i=0;i<4;i++)bolt(...(i%2?p.l:p.r),sx+(rnd(i+Math.floor(T*9))-.5)*160,lerp(y,gy,rnd(i*5+Math.floor(T*9))),7,i)}
  if(q<.5)pop(T-S(2)-.55,190,y,()=>{c.strokeStyle=CY;c.lineWidth=7;c.beginPath();c.moveTo(270,y);c.lineTo(270,gy);c.moveTo(245,y);c.lineTo(295,y);c.moveTo(245,gy);c.lineTo(295,gy);c.stroke();c.save();c.translate(205,(y+gy)/2);c.rotate(-Math.PI/2);tx('3 FT 7 IN',0,0,66,CY);c.restore()})}
 else{const k=T>S(7)-.05?io((T-S(7)+.05)/.25):0,vs=.46,p=volt(540+Math.sin(T*5)*8*(1-k),y-lerp(152,290*vs+18,k)+Math.sin(T*7)*7*(1-k),vs,mix(P.fly,A(7,1)>0?P.shock:P.stand,k),{glow:.9});
  if(!k){orb(p.l,24);bolt(...p.l,p.l[0]-150,p.l[1]-90,7,1);bolt(...p.l,p.l[0]+150,p.l[1]-110,7,2)}}
 if(T>S(4))note('Stack width not to scale');
 if(T<S(3))tag('$1 MILLION','10,000 BILLS',T-S(2)+.05);
 else if(T<S(5)-.05)tag('$1 BILLION',T>S(4,2)+.6?'3,583 FEET':T>S(4)?Math.round(Math.min(h,H1B)).toLocaleString('en-US')+' FEET':null,T-S(3)-.55);
 else if(T<S(7)-.05)tag('$1 TRILLION',(h>MI?Math.min(679,Math.round(h/MI))+' MILES':Math.round(h).toLocaleString('en-US')+' FEET'),T-S(5));
 else debt()}
function debt(){const q=A(7);if(A(7,1)<0)tag('U.S. DEBT',null,q+.05);else{const t=A(7,1),v=lerp(1,40.87,eo(t/.9));pop(t,540,240,()=>{tx('$'+v.toFixed(2)+' TRILLION',540,185,110,'#FF4D5E',{max:980});tx('U.S. NATIONAL DEBT',540,287,50)},.25)}}
function wrap(){const {h,s,y}=cam(),gy=y+h*s,R=RE*s,cy=gy+R;const t=T-S(8);sky(1e6);const k=io((t-.55)/2.45),tot=27737/24901*Math.PI*2,an=tot*k;earth(gy,R,-t*7,lerp(52,-14,io(t/.95)));
 if(t<.62){al(1,()=>stack(540,y,gy+6,lerp(130,58,io(t/.6)),30))}
 const rad=a=>R+30+ (a/(Math.PI*2))*62,pt=a=>[540+Math.sin(a)*rad(a),cy-Math.cos(a)*rad(a)];
 if(k>0){const path=()=>{c.beginPath();c.moveTo(...pt(0));for(let a=0;a<an;a+=.03)c.lineTo(...pt(a));c.lineTo(...pt(an))};c.lineCap='butt';c.lineJoin='round';for(const [w,col] of[[60,'#04150C'],[50,'#3DB26B'],[14,'#F5C542']]){path();c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  c.strokeStyle='rgba(3,30,15,.75)';c.lineWidth=4;c.beginPath();for(let a=0;a<an;a+=.055){const r=rad(a);c.moveTo(540+Math.sin(a)*(r-25),cy-Math.cos(a)*(r-25));c.lineTo(540+Math.sin(a)*(r+25),cy-Math.cos(a)*(r+25))}c.stroke()}
 const q=pt(an),done=T>E(8)+.2,run=mix(P.run,{...P.run,ll:[62,-6],rl:[-60,-95],la:[70,120],ra:[-70,-20]},.5+.5*Math.sin(T*22)),r2=an*180/Math.PI,off=.34*290+22;
 const z=io((t-.5)/.2),p=volt(q[0]+Math.sin(an)*off,lerp(y-290*.34-14,q[1]-Math.cos(an)*off,z),.34,done?P.hold:run,{rot:r2,glow:.9});if(!done&&k>0&&k<1)for(let i=0;i<3;i++){const b=pt(Math.max(0,an-.35-i*.1));bolt(q[0]+Math.sin(an)*60,q[1]-Math.cos(an)*60,b[0]+Math.sin(an)*(40+i*30),b[1]-Math.cos(an)*(40+i*30),5,i)}
 tx('27,700 MILES'.replace('27,700',(Math.round(lerp(679,27737,k)/100)*100).toLocaleString('en-US')),540,185,120,YEL,{max:960});tx(k>=.9?'EARTH IS 24,900 AROUND':'OF $100 BILLS',540,290,50,k>=.9?CY:WH,{max:900});note('Stack not to scale. 0.0043 in per bill. Debt: U.S. Treasury, Dec 2026')}
function inch(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1267D6');g.addColorStop(1,'#060B2B');c.fillStyle=g;c.fillRect(0,0,W,H);glow(540,850,800,'rgba(60,140,255,.5)');
 c.save();c.translate(540,850);c.rotate(T*.12);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(0,0);c.lineTo(-150,-1500);c.lineTo(150,-1500);c.fill()}c.restore();
 const bob=Math.sin(T*4)*8,p=volt(690,1010+bob,1.0,A(10)>0?{...P.point,la:[-85,-100]}:{...P.hold,la:[-85,-100]},{glow:.7,look:-1,lookY:1});
 pop(T-S(9)+.05,280,880,()=>{const x=290,y=p.l[1]-140,w=350;stack(x,y,y+116,w,58);c.strokeStyle=CY;c.lineWidth=8;c.beginPath();c.moveTo(85,y);c.lineTo(85,y+116);c.moveTo(62,y);c.lineTo(108,y);c.moveTo(62,y+116);c.lineTo(108,y+116);c.stroke();tx('1 INCH',x-60,y-125,70,CY)});
 if(A(10)>.35)for(let i=0;i<16;i++){const t=(T*.55+rnd(i))%1;c.save();c.translate(rnd(i+30)*W,-80+t*2100);c.rotate(Math.sin(T*3+i)*.7);al(.75,()=>{rr(-46,-20,92,40,4,'#55C97F','#0B3D22',4);c.fillStyle='#0B3D22';c.beginPath();c.arc(0,0,11,0,7);c.fill()});c.restore()}
 orb(p.l,16);if(A(9,1)>0)tag('$23,000','232 BILLS',A(9,1)+.05);}
function frame(ctx,t){c=ctx;T=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.save();
 const hits=[[S(2)+.35,14],[S(4)-.05,26],[S(4,2)+.6,14],[S(6,1)+.3,16],[S(7,1)+.1,34],[S(8)+3.0,16],[0,16]];let q=0;for(const [a,m] of hits)if(T>=a&&T<a+.5)q+=m*(1-(T-a)/.5)**2;c.translate(540,960);c.scale(1+q*.0012,1+q*.0012);c.translate(-540+(rnd(T*61)-.5)*q*2,-960+(rnd(T*67+5)-.5)*q*2);
 const c1=S(1)-.12,c2=S(2)-.12,c3=S(9)-.12;
 if(T<c1)hook();else if(T<c2)table();else if(T<S(8))climb();else if(T<c3)wrap();else inch();
 flash(T-c1);flash(T-c2,.2);flash(T-S(4)+.12,.25);flash(T-S(7,1)-.08,.18);flash(T-c3);c.restore();caps()}
module.exports={createCanvas,frame,J,W,H};
