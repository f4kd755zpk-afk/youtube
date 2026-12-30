// Drawing kit: outlined cartoon characters, buildings and props in the style of the Volt thumbnails.
const path=require('path');const N=path.join(__dirname,'../../node_modules/');
const {createCanvas,GlobalFonts,Path2D,loadImage}=require(N+'@napi-rs/canvas');
for(const w of [700,800,900])GlobalFonts.registerFromPath(N+`@fontsource/montserrat/files/montserrat-latin-${w}-normal.woff2`,'M'+w);
const W=1920,H=1080,INK='#12082E',YEL='#FFD91A',WH='#FFFFFF',RED='#E23B4E',GRN='#1FB36B',SKIN='#FFD9B8',GOLD='#FFC400';
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},back=x=>{x=cl(x);const k=1.5;return 1+(k+1)*Math.pow(x-1,3)+k*Math.pow(x-1,2)},lerp=(a,b,k)=>a+(b-a)*k,rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
let c,T=0;const set=(ctx,t)=>{c=ctx;T=t;c.lineCap='round';c.lineJoin='round'};
const cache={},P=d=>cache[d]||(cache[d]=new Path2D(d));
const at=(x,y,s,rot,f)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(s,s);f();c.restore()};
const al=(a,f)=>{if(a<=0)return;c.save();c.globalAlpha*=cl(a);f();c.restore()};
const pop=(t,x,y,f,d=.4)=>{if(t<=0)return;const k=back(t/d);c.save();c.globalAlpha*=cl(t/.15);c.translate(x,y);c.scale(.4+.6*k,.4+.6*k);c.translate(-x,-y);f();c.restore()};
const up=(t,f,d=.5,dy=120)=>{if(t<=0)return;c.save();c.globalAlpha*=cl(t/.2);c.translate(0,dy*(1-back(t/d)));f();c.restore()};
// filled and outlined path string
const sp=(d,fill,lw=9,st=INK)=>{const p=typeof d==='string'?P(d):d;if(fill){c.fillStyle=fill;c.fill(p)}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.stroke(p)}};
const circ=(x,y,r,fill,lw=9,st=INK)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const ell=(x,y,rx,ry,fill,lw=9,st=INK)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const rr=(x,y,w,h,r,fill,lw=9,st=INK)=>{c.beginPath();c.roundRect(x,y,Math.max(0,w),Math.max(0,h),r);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const poly=(pts,fill,lw=9,st=INK,close=true)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const line=(pts,col,w,out=9)=>{if(out)poly(pts,null,w+out*2,INK,false);poly(pts,null,w,col,false)};
// plain text and outlined title text
const tx=(s,x,y,sz,col=INK,al_='center',max,w=900)=>{c.font=`${sz}px M${w}`;if(max){const m=c.measureText(s).width;if(m>max){sz*=max/m;c.font=`${sz}px M${w}`}}c.textAlign=al_;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);return sz};
const lab=(s,x,y,sz,col=WH,al_='center',max=1760)=>{c.font=`${sz}px M900`;const m=c.measureText(s).width;if(m>max){sz*=max/m;c.font=`${sz}px M900`}c.textAlign=al_;c.textBaseline='middle';c.strokeStyle=INK;c.lineWidth=sz*.24;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
const tag=(s,x,y,sz,fill=YEL,col=INK)=>{c.font=`${sz}px M900`;const w=c.measureText(s).width+sz*1.1;rr(x-w/2,y-sz*.8,w,sz*1.6,sz*.4,fill,sz*.14);tx(s,x,y+sz*.05,sz,col)};
const year=(s,t=1)=>up(t,()=>{c.font='64px M900';const w=c.measureText(s).width+70;rr(60,50,w,104,24,INK,8,YEL);tx(s,60+w/2,105,64,YEL)},.4,-60);
// ---- backdrops
const grad=(a,b,y0=0,y1=H)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const rays=(x,y,o=.07)=>{c.save();c.globalAlpha*=o;c.fillStyle='#fff';for(let i=0;i<18;i++){const a=i*Math.PI/9+T*.05;c.beginPath();c.moveTo(x,y);c.lineTo(x+2400*Math.cos(a),y+2400*Math.sin(a));c.lineTo(x+2400*Math.cos(a+.17),y+2400*Math.sin(a+.17));c.fill()}c.restore()};
const BG={purple:['#7A5BD6','#150737'],green:['#1FB36B','#04301F'],red:['#D9455A','#3F0716'],blue:['#2F86DE','#061B45'],gold:['#FFC04A','#8A3A12'],grey:['#8391AB','#232B40'],pink:['#D46BD0','#3A0F5E'],teal:['#23A6A0','#062F3A']};
const burst=(k,x=960,y=540)=>{const [a,b]=BG[k],g=c.createRadialGradient(x,y,60,x,y,1250);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-100,-100,W+200,H+200);rays(x,y)};
const cloud=(x,y,s,o=.9)=>al(o,()=>at(x,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.arc(-70,0,46,0,7);c.arc(0,-26,64,0,7);c.arc(72,0,48,0,7);c.rect(-70,0,142,46);c.fill()}));
const sky=(k='day')=>{const S={day:['#4FB3F2','#D9F2FF'],dusk:['#3B1E6E','#FF9A5A'],night:['#070B2A','#2B2A6B'],grey:['#5E6B82','#C2CBD8'],snow:['#7FA6CF','#EAF4FF']}[k];c.fillStyle=grad(S[0],S[1],0,900);c.fillRect(-100,-100,W+200,H+200);if(k=='night'){for(let i=0;i<70;i++)al(.4+.5*Math.sin(T*2+i),()=>circ(rnd(i)*W,rnd(i+99)*560,1.5+rnd(i+7)*2.5,'#fff',0));circ(1620,190,80,'#FFF3C4',0)}else{for(let i=0;i<4;i++)cloud(((i*560+T*14)%2300)-190,130+(i%3)*85,.8+.35*(i%2),k=='dusk'?.35:.85)}};
const ground=(y,col='#5DBB63')=>{c.fillStyle=col;c.fillRect(-100,y,W+200,H-y+100);poly([[-100,y],[W+100,y]],null,9,INK,false)};
const sea=(y,col='#1C6FB8')=>{c.fillStyle=col;c.beginPath();c.moveTo(-100,H+100);for(let x=-100;x<=W+100;x+=20)c.lineTo(x,y+9*Math.sin(x*.02+T*1.8));c.lineTo(W+100,H+100);c.fill();c.strokeStyle=INK;c.lineWidth=8;c.beginPath();for(let x=-100;x<=W+100;x+=20)c.lineTo(x,y+9*Math.sin(x*.02+T*1.8));c.stroke();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=7;for(let i=0;i<16;i++){const x=((i*263+T*22)%(W+200))-100,yy=y+50+(i*67)%Math.max(60,H-y-40);c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+24,yy-14,x+48,yy);c.quadraticCurveTo(x+72,yy+14,x+96,yy);c.stroke()}};
const room=(wall='#7C3F58',floor='#8A5A3B',y=850)=>{c.fillStyle=wall;c.fillRect(-100,-100,W+200,H+200);c.save();c.globalAlpha*=.16;c.strokeStyle='#000';c.lineWidth=8;for(let x=60;x<W;x+=300)c.strokeRect(x,120,230,y-240);c.restore();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-100,y-60,W+200,60);c.fillStyle=floor;c.fillRect(-100,y,W+200,H-y+100);poly([[-100,y],[W+100,y]],null,9,INK,false)};
const shadow=(x,y,w)=>al(.25,()=>ell(x,y,w,w*.14,'#000',0));
// ---- faces, drawn in a head of radius 100
const eye=(x,px,py,r=33)=>{ell(x,-10,r,r*1.18,'#fff',8);circ(x+px,-10+py,11.5,INK,0)};
const FACE={
 smile:(p,q)=>{eye(-39,p,q);eye(39,p,q);sp('M-42 40 Q0 56 42 40 Q36 86 0 86 Q-36 86 -42 40 Z',INK,3);sp('M-34 46 Q0 58 34 46 L31 55 Q0 66 -31 55 Z','#fff',0)},
 calm:(p,q)=>{eye(-39,p,q);eye(39,p,q);sp('M-26 56 Q4 72 32 50',null,9)},
 sad:(p,q)=>{eye(-39,p,q+8);eye(39,p,q+8);sp('M-74 -52 L-30 -72 M74 -52 L30 -72',null,10);sp('M-30 74 Q0 44 30 74',null,10)},
 scared:(p,q)=>{eye(-39,p,q,36);eye(39,p,q,36);sp('M-74 -66 L-34 -78 M74 -66 L34 -78',null,10);sp('M-32 54 Q0 36 32 54 Q38 90 0 91 Q-38 90 -32 54 Z',INK,3);sp('M-17 80 Q0 68 17 80 Q0 89 -17 80 Z','#FF5A6E',0)},
 angry:(p,q)=>{eye(-39,p,q);eye(39,p,q);sp('M-80 -70 L-24 -44 M80 -70 L24 -44',null,13);sp('M-30 68 Q0 50 30 68',null,10)},
 smug:(p,q)=>{eye(-39,p,q);eye(39,p,q);sp('M-72 -26 L-8 -26 M8 -26 L72 -26',null,12);sp('M-20 60 Q20 70 38 42',null,10)},
 rich:()=>{for(const x of[-39,39]){circ(x,-10,35,'#fff',8);tx('$',x,-7,60,'#12A150')}sp('M-46 40 Q0 56 46 40 Q40 90 0 90 Q-40 90 -46 40 Z',INK,3);sp('M-38 46 Q0 58 38 46 L34 56 Q0 68 -34 56 Z','#fff',0)},
 love:()=>{const s=1+.12*Math.sin(T*8);for(const x of[-39,39])at(x,-12,1.05*s,0,()=>heart(0,0,34));sp('M-42 40 Q0 56 42 40 Q36 86 0 86 Q-36 86 -42 40 Z',INK,3)},
 dead:()=>{sp('M-62 -12 Q-40 6 -18 -12 M18 -12 Q40 6 62 -12',null,10);sp('M-22 56 L22 56',null,9)}};
function heart(x,y,r,col='#FF4D6D'){at(x,y,r/34,0,()=>sp('M0 32 C-50 0 -36 -38 -12 -32 Q-2 -29 0 -18 Q2 -29 12 -32 C36 -38 50 0 0 32 Z',col,7))}
const face=(k,look=[0,0],id=0)=>{if(SYM.blink!==0&&!['rich','love','dead'].includes(k)&&(T*1.0+id*1.7)%3.7<.12){FACE.calm(0,0);ell(-39,-10,33,39,null,0);return}FACE[k](look[0]*13,look[1]*15)};
// arm from shoulder to hand with a bent elbow
const arm=(sx,sy,h,col,skin,w,bend)=>{const mx=(sx+h[0])/2,my=(sy+h[1])/2,dx=h[0]-sx,dy=h[1]-sy,l=Math.hypot(dx,dy)||1,b=Math.max(0,170-l)*.5+14;const ex=mx-dy/l*b*bend,ey=my+dx/l*b*bend;line([[sx,sy],[ex,ey],h],col,w,8);circ(h[0],h[1],19,skin,8)};
const ARM={down:[112,-128],up:[150,-440],out:[190,-280],hold:[66,-185],hip:[88,-160],chest:[40,-215],wave:[165,-420]};
const hand=(a,s)=>{const h=typeof a==='string'?ARM[a]:a;return[h[0]*s+(a=='wave'?16*Math.sin(T*7):0),h[1]+(a=='up'?8*Math.sin(T*6+s):0)]};
// Volt: x, ground y, scale. f=face, l/r=arms
const HEAD='M-92 -40 L-100 -119 L-56 -97 L-35 -163 L1 -113 L69 -191 L59 -117 L127 -131 L92 -40 Z';
function volt(x,g,s,{f='smile',look=[0,0],l='down',r='down',rot=0,run=0,hat}={}){at(x,g,s,rot,()=>{const y=run?-Math.abs(Math.sin(T*11))*18:-3+3*Math.sin(T*3);c.translate(0,y);const gl=c.createRadialGradient(0,-300,20,0,-300,330);gl.addColorStop(0,'rgba(255,212,0,.42)');gl.addColorStop(1,'rgba(255,212,0,0)');c.fillStyle=gl;c.fillRect(-340,-640,680,680);
 const k=run?Math.sin(T*11)*62:0,L=[[0,-150],[-26-k*.7,-75],[-38-k,run&&k<0?-26:-y]],R=[[0,-150],[26+k*.7,-75],[38+k,run&&k>0?-26:-y]],hl=hand(l,-1),hr=hand(r,1),el=(h,b)=>{const dx=h[0],dy=h[1]+255,n=Math.hypot(dx,dy)||1,q=Math.max(0,180-n)*.45+16;return[[0,-255],[dx/2-dy/n*q*b,-255+dy/2+dx/n*q*b],h]};
 const A=[[[0,-290],[0,-150]],L,R,el(hl,1),el(hr,-1)];for(const p of A)poly(p,null,46,INK,false);for(const p of A)poly(p,null,28,YEL,false);
 c.save();c.translate(0,-372);const g2=c.createLinearGradient(0,-190,0,100);g2.addColorStop(0,'#FFF27A');g2.addColorStop(1,'#FFC400');sp(HEAD,INK,20);circ(0,0,100,INK,20);c.fillStyle=g2;c.fill(P(HEAD));circ(0,0,100,g2,0);face(f,look,x*.01);if(hat)HAT[hat]();c.restore()})}
const HAT={
 top:()=>{sp('M-70 -78 L-80 -200 Q0 -224 80 -200 L70 -78 Z','#1B1330',9);sp('M-73 -112 L-70 -80 Q0 -62 70 -80 L73 -112 Q0 -92 -73 -112 Z',RED,8);sp('M-126 -76 Q0 -38 126 -76 Q108 -98 70 -88 Q0 -72 -70 -88 Q-108 -98 -126 -76 Z','#1B1330',9)},
 cap:()=>{sp('M-104 -40 Q-108 -128 0 -132 Q108 -128 104 -40 Q0 -76 -104 -40 Z','#6B7A94',9);sp('M20 -58 Q100 -66 146 -28 Q90 -26 40 -40 Z','#4A5670',9)},
 captain:()=>{sp('M-112 -66 Q-140 -128 -70 -138 Q0 -156 70 -138 Q140 -128 112 -66 Z','#fff',9);sp('M-104 -44 L-108 -76 Q0 -98 108 -76 L104 -44 Q0 -70 -104 -44 Z','#1E2F57',9);circ(0,-98,15,GOLD,6)},
 fedora:()=>{sp('M-74 -70 L-66 -150 Q-20 -138 0 -150 Q20 -138 66 -150 L74 -70 Z','#6B5B4B',9);sp('M-75 -92 L-73 -68 Q0 -50 73 -68 L75 -92 Q0 -74 -75 -92 Z',INK,5);sp('M-132 -66 Q0 -26 132 -66 Q110 -86 74 -76 Q0 -58 -74 -76 Q-110 -86 -132 -66 Z','#6B5B4B',9)},
 police:()=>{sp('M-92 -48 Q-90 -190 0 -194 Q90 -190 92 -48 Q0 -76 -92 -48 Z','#22356B',9);circ(0,-112,22,GOLD,7);sp('M-112 -44 Q0 -84 112 -44 Q0 -58 -112 -44 Z','#162450',8)},
 maid:()=>{sp('M-80 -64 Q-90 -118 -50 -112 Q-40 -146 0 -132 Q40 -146 50 -112 Q90 -118 80 -64 Q0 -98 -80 -64 Z','#fff',8)},
 chef:()=>{sp('M-74 -66 V-116 Q-128 -150 -76 -186 Q-30 -226 0 -190 Q30 -226 76 -186 Q128 -150 74 -116 V-66 Q0 -88 -74 -66 Z','#fff',8)},
 tiara:()=>{sp('M-72 -104 L-80 -160 L-40 -132 L0 -186 L40 -132 L80 -160 L72 -104 Q0 -136 -72 -104 Z','#CFF3FF',8);circ(0,-138,10,'#59C7FF',4)},
 crown:()=>{sp('M-86 -84 L-106 -176 L-54 -132 L0 -200 L54 -132 L106 -176 L86 -84 Q0 -116 -86 -84 Z',GOLD,9);circ(0,-126,13,RED,6)},
 cat:()=>{sp('M-104 -50 L-112 -176 L-52 -138 Q0 -152 52 -138 L112 -176 L104 -50 Q0 -92 -104 -50 Z','#D98A3D',9);sp('M-86 -138 L-90 -158 L-72 -142 M86 -138 L90 -158 L72 -142','#FFB9C6',6);circ(-32,-106,11,INK,0);circ(32,-106,11,INK,0);sp('M-9 -90 L9 -90 L0 -80 Z','#FF7F95',5);sp('M-104 -88 L-58 -84 M104 -88 L58 -84',null,5)},
 light:()=>{for(let i=0;i<9;i++){const a=Math.PI*(1.08+.105*i),k=1+.12*Math.sin(T*9+i);sp(`M${82*Math.cos(a)|0} ${82*Math.sin(a)|0} L${165*Math.cos(a)|0} ${165*Math.sin(a)|0}`,null,19);poly([[86*Math.cos(a),86*Math.sin(a)],[162*k*Math.cos(a),162*k*Math.sin(a)]],null,9,'#FFF27A',false)}}};
const HAIR={
 short:h=>[()=>{},()=>sp('M-103 -22 Q-116 -126 0 -122 Q116 -126 103 -22 Q84 -72 40 -74 Q-40 -66 -76 -74 Q-92 -52 -103 -22 Z',h,8)],
 slick:h=>[()=>{},()=>{sp('M-103 -22 Q-116 -120 0 -118 Q116 -120 103 -22 Q86 -72 0 -78 Q-40 -76 -58 -84 Q-90 -56 -103 -22 Z',h,8)}],
 burns:h=>[()=>sp('M-92 -50 Q-142 0 -126 70 Q-100 102 -62 80 L-66 -40 Z M92 -50 Q142 0 126 70 Q100 102 62 80 L66 -40 Z',h,9),()=>sp('M-102 -26 Q-108 -112 0 -112 Q108 -112 102 -26 Q86 -76 0 -84 Q-86 -76 -102 -26 Z',h,8)],
 updo:h=>[()=>{circ(0,-122,54,h,9);sp('M-106 10 Q-122 -118 0 -122 Q122 -118 106 10 Z',h,9)},()=>sp('M-102 -14 Q-112 -112 0 -114 Q112 -112 102 -14 Q80 -74 0 -72 Q-80 -74 -102 -14 Z',h,8)],
 long:h=>[()=>sp('M-104 -30 Q-112 -126 0 -124 Q112 -126 104 -30 Q128 60 112 110 Q0 130 -112 110 Q-128 60 -104 -30 Z',h,9),()=>sp('M-102 -14 Q-112 -112 0 -114 Q112 -112 102 -14 Q70 -78 -10 -76 Q-80 -70 -102 -14 Z',h,8)],
 bob:h=>[()=>sp('M-104 -20 Q-118 -130 0 -126 Q118 -130 104 -20 Q134 40 120 74 Q90 90 70 74 L-70 74 Q-90 90 -120 74 Q-134 40 -104 -20 Z',h,9),()=>sp('M-102 -6 Q-112 -114 0 -114 Q112 -114 102 -6 Q92 -52 40 -76 Q-30 -30 -102 -6 Z',h,8)],
 bald:h=>[()=>{},()=>sp('M-103 0 Q-112 -50 -88 -58 L-84 -8 Z M103 0 Q112 -50 88 -58 L84 -8 Z',h,8)],
 judge:h=>[()=>sp('M-100 -40 Q-150 30 -118 122 L-60 110 L60 110 L118 122 Q150 30 100 -40 Z','#EDEDF2',9),()=>sp('M-104 -8 Q-116 -118 0 -120 Q116 -118 104 -8 Q88 -70 0 -72 Q-88 -70 -104 -8 Z','#EDEDF2',9)],
 baby:h=>[()=>{},()=>sp('M-8 -98 Q-22 -140 14 -138 Q30 -124 10 -118',null,9)]};
const BEARD={stache:h=>sp('M0 28 Q-28 14 -52 40 Q-24 50 0 38 Q24 50 52 40 Q28 14 0 28 Z',h,6),full:h=>sp('M-96 6 Q-92 112 0 118 Q92 112 96 6 Q66 30 40 26 Q0 14 -40 26 Q-66 30 -96 6 Z M-28 56 Q0 72 28 56 Q0 44 -28 56 Z',h,8),mutton:h=>sp('M-100 -20 Q-112 64 -66 86 Q-46 60 -62 24 Z M100 -20 Q112 64 66 86 Q46 60 62 24 Z',h,8)};
// person: x, ground y, scale
function man(x,g,s,o={}){const {skin=SKIN,coat='#23365E',pants='#2A2440',hair='short',hc='#4A2E1C',hat,beard,f='smile',look=[0,0],l='down',r='down',dress,tie,rot=0,walk=0,vest='#fff',extra,necklace,al_:a=1}=o;al(a,()=>at(x,g,s,rot,()=>{const id=x*.013+s,b=walk?-Math.abs(Math.sin(T*8+id))*10:0;c.translate(0,b);const [hb,hf]=HAIR[hair](hc);
 if(dress)sp('M-58 -290 Q0 -306 58 -290 L74 -190 L150 0 Q0 26 -150 0 L-74 -190 Z',dress);
 else{const k=walk?Math.sin(T*8+id)*34:0;for(const q of[-1,1]){line([[q*32,-120],[q*36+q*k,-14-b]],pants,34,8);ell(q*44+q*k,-8-b,32,15,'#1B1330',7)}sp('M-80 -276 Q0 -306 80 -276 L88 -96 Q0 -80 -88 -96 Z',coat);if(vest)sp('M-26 -292 L0 -190 L26 -292 Z',vest,7);if(tie)sp('M0 -276 L-36 -294 V-256 Z M0 -276 L36 -294 V-256 Z',tie,7)}
 c.save();c.translate(0,-372);hb();circ(0,0,100,skin,10);face(f,look,id);if(beard)BEARD[beard](hc);hf();if(hat)HAT[hat]();c.restore();
 if(necklace)for(let i=0;i<9;i++){const q=(i/8-.5)*2;circ(q*58,-262+34*(1-q*q),10,'#F4F1FF',4)}
 arm(-66,-256,hand(l,-1),dress||coat,skin,34,1);arm(66,-256,hand(r,1),dress||coat,skin,34,-1);if(extra)extra()}))}
const WHO={
 boy:{hair:'short',hat:'cap',coat:'#B5672E',vest:'#F2E3C4',pants:'#4A5670'},
 commo:{hair:'burns',hc:'#F3F3F7',hat:'top',tie:RED,f:'smug'},
 will:{hair:'burns',hc:'#7A4A28',coat:'#5A3A6E',tie:GOLD},
 corneel:{hair:'short',hc:'#3A2A22',coat:'#6E7A4A',f:'sad'},
 corn2:{hair:'slick',hc:'#3A2A22',beard:'mutton',coat:'#1F4E4A',tie:RED},
 willk:{hair:'slick',hc:'#4A2E1C',beard:'stache',coat:'#7A2438',tie:'#fff'},
 george:{hair:'slick',hc:'#1E1626',beard:'stache',coat:'#3C6E47',tie:GOLD},
 alva:{hair:'updo',hc:'#9A4A22',dress:'#C2338B',necklace:1},
 astor:{hair:'updo',hc:'#1B1330',hat:'tiara',dress:'#3A2A6B',f:'smug',necklace:1},
 alice:{hair:'updo',hc:'#C9C6D6',dress:'#5B6FA8',necklace:1},
 edith:{hair:'updo',hc:'#3A2A22',dress:'#2A2440',f:'sad'},
 reggie:{hair:'slick',hc:'#2A1A14',beard:'stache',coat:'#1B1330',tie:'#fff',f:'smug'},
 bride:{hair:'long',hc:'#1E1626',dress:'#F3EDF7'},
 young:{hair:'slick',hc:'#EDEDF2',hat:'fedora',coat:'#6E7A8F',tie:'#2F86DE',f:'smug'},
 harold:{hair:'bald',hc:'#EDEDF2',hat:'captain',coat:'#1E2F57',tie:RED},
 gloria:{hair:'bob',hc:'#1B1330',coat:'#fff',vest:null,pants:'#2F5FA8'},
 police:{hair:'short',hat:'police',coat:'#22356B',pants:'#22356B',vest:null,beard:'stache',f:'angry'},
 cap1:{hair:'burns',hc:'#8A5A3B',hat:'captain',beard:'full',coat:'#2F4A78'},
 mother:{hair:'updo',hc:'#6B4A2B',dress:'#8C6A4A'},
 father:{hair:'burns',hc:'#6B4A2B',coat:'#5E4A38'},
 judge:{hair:'judge',coat:'#1B1330',f:'calm',vest:'#fff'},
 maid:{hair:'updo',hc:'#4A2E1C',hat:'maid',dress:'#2A2440',f:'calm'},
 butler:{hair:'slick',hc:'#4A2E1C',coat:'#1B1330',tie:'#1B1330',f:'calm'},
 king:{skin:'#7A4526',hair:'short',hc:'#1B1330',hat:'crown',coat:'#1F6E8C',vest:GOLD}};
const who=(k,x,g,s,o={})=>man(x,g,s,{...WHO[k],...o});
const DR=['#E07A5F','#5FA8D3','#81B29A','#F2A65A','#9A6FB0','#D66BA0','#6BBF8A','#C96A6A','#7F8FD9'],HC=['#4A2E1C','#8A5A3B','#1E1626','#9A4A22','#C99A4A'];
const guest=(i,x,g,s,o={})=>i%2?man(x,g,s,{hair:'updo',hc:HC[i%5],dress:DR[i%9],...o}):man(x,g,s,{hair:['short','slick','burns'][i%3],hc:HC[(i*3)%5],coat:['#3E4A6B','#6B4A3E','#4A6B52'][i%3],...o});
// crowd as heads only, cheap to draw
const crowd=(y,n,s,seed=0,x0=0,x1=W)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n+(rnd(i+seed)-.5)*40,yy=y+Math.abs(Math.sin(T*4+i*1.9))*-12*s+rnd(i+seed+5)*22*s;at(x,yy,s,0,()=>{sp('M-70 150 Q-70 70 0 70 Q70 70 70 150 Z',DR[(i+seed)%9],8);circ(0,0,66,['#FFD9B8','#E8B48A','#8A5230'][(i*7+seed)%3],8);sp('M-68 -8 Q-74 -76 0 -78 Q74 -76 68 -8 Q40 -48 -30 -46 Z',HC[(i+seed)%5],7)})}};
// ---- money. SYM.v is the sign on coins and bags; empty = old coin with a diamond
const SYM={v:'$'};
const coin=(x,y,r,rot=0,sq=1)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(1,sq);circ(0,0,r,GOLD,r*.15);circ(0,0,r*.72,'#FFE36B',r*.08,'#D98E00');if(SYM.v)tx(SYM.v,0,r*.06,r*1.0,'#C77700');else poly([[0,-r*.42],[r*.3,0],[0,r*.42],[-r*.3,0]],'#E09A00',0);c.restore()};
// pyramid of coins; k = share of the pile already visible
const pile=(x,g,w,k=1,r=44)=>{const L=[];for(let row=0;;row++){const ww=w-row*r*1.75;if(ww<r)break;const n=Math.max(1,Math.round(ww/(r*1.55)));for(let i=0;i<n;i++)L.push([x-ww/2+ww*(i+.5)/n+(rnd(row*31+i)-.5)*r*.5,g-r*.55-row*r*.92+(rnd(row*17+i+3)-.5)*r*.25,(rnd(i+row*7)-.5)*.9])}const m=Math.ceil(L.length*cl(k));for(let i=0;i<m;i++)coin(L[i][0],L[i][1],r,L[i][2],.86)};
const bag=(x,y,s,t='$',col='#C99A5B')=>at(x,y,s,0,()=>{sp('M-34 -112 Q0 -96 34 -112 L24 -82 Q96 -40 90 34 Q84 72 0 72 Q-84 72 -90 34 Q-96 -40 -24 -82 Z',col);sp('M-28 -84 Q0 -72 28 -84',null,12);if(t=='$'&&!SYM.v)coin(0,2,40);else tx(t,0,2,t.length>2?52:78,INK,'center',150)});
const bill=(x,y,s,rot,t='BILL',col='#fff')=>at(x,y,s,rot,()=>{rr(-80,-105,160,210,8,col,8);tx(t,0,-64,38,RED,'center',140);c.fillStyle='#B9C0D0';for(let i=0;i<4;i++)c.fillRect(-56,-30+i*26,i==3?60:112,10)});
const sign=(x,g,s,L,col='#fff',tc=RED)=>at(x,g,s,0,()=>{rr(-12,-190,24,190,3,'#8A5A3B',8);rr(-150,-330,300,160,12,col,9);L=[].concat(L);L.forEach((t,i)=>tx(t,0,-250+(i-(L.length-1)/2)*58,L.length>1?50:84,tc,'center',270))});
const stamp=(t,s,x,y,sz,col=RED,rot=-.16)=>{if(t<=0)return;const k=1+1.4*(1-eo(t/.22));al(t/.1,()=>at(x,y,k,rot,()=>{c.font=`${sz}px M900`;const w=c.measureText(s).width+sz*.8;rr(-w/2,-sz*.78,w,sz*1.56,sz*.2,'rgba(255,255,255,.94)',sz*.13,col);tx(s,0,sz*.05,sz,col)}))};
// ---- buildings: x centre, ground, width, wall height
function win(x,y,w,h,lit){c.beginPath();c.moveTo(x-w/2,y+h);c.lineTo(x-w/2,y+w*.4);c.quadraticCurveTo(x,y-w*.35,x+w/2,y+w*.4);c.lineTo(x+w/2,y+h);c.closePath();c.fillStyle=lit?'#FFE58A':'#3A3266';c.fill();c.strokeStyle=INK;c.lineWidth=6;c.stroke()}
function palace(x,g,w,h,{wall='#E3D2AE',roof='#7C3F58',floors=2,cols=8,towers=2,lit=0,crack=0,rh=.4,spire=0,arch=0,door=1}={}){const R=h*rh,l=x-w/2;
 poly([[l-14,g-h],[l+w*.07,g-h-R],[l+w*.93,g-h-R],[l+w+14,g-h]],roof,9);
 for(let i=0;i<Math.max(2,cols/2|0);i++){const n=Math.max(2,cols/2|0),cx=l+w*(.16+.68*i/(n-1));rr(cx-w*.012-20,g-h-R-w*.045,w*.022+14,w*.05,2,'#B07A5A',7)}
 if(spire){poly([[x-w*.09,g-h],[x-w*.05,g-h-R*1.25],[x,g-h-R*1.95],[x+w*.05,g-h-R*1.25],[x+w*.09,g-h]],roof,8);win(x,g-h-R*.62,w*.04,h*.16,lit)}
 rr(l,g-h,w,h,4,wall,9);const fh=h/floors;
 for(let f=0;f<floors;f++){poly([[l,g-f*fh],[l+w,g-f*fh]],null,5,'rgba(18,8,46,.35)',false);for(let i=0;i<cols;i++){const wx=l+w*(i+.5)/cols;if(door&&f==0&&Math.abs(wx-x)<w*.1)continue;const big=arch&&f==0;win(wx,g-(f+1)*fh+fh*(big?.2:.26),w/cols*(big?.66:.46),fh*(big?.78:.52),lit)}}
 if(towers)for(const q of towers>2?[-1,-.45,.45,1]:[-1,1]){const tw=w*(towers>2?.085:.1),tx_=x+q*(w/2-tw/2-6),th=h*(Math.abs(q)<1?1.42:1.22);rr(tx_-tw/2,g-th,tw,th,3,wall,8);poly([[tx_-tw*.72,g-th],[tx_,g-th-tw*2.1],[tx_+tw*.72,g-th]],roof,8);win(tx_,g-th+tw*.45,tw*.4,tw*.62,lit)}
 if(door){const dw=Math.min(w*.13,fh*.8);c.beginPath();c.moveTo(x-dw/2,g);c.lineTo(x-dw/2,g-fh*.5);c.quadraticCurveTo(x,g-fh*1.02,x+dw/2,g-fh*.5);c.lineTo(x+dw/2,g);c.closePath();c.fillStyle='#2A1748';c.fill();c.strokeStyle=INK;c.lineWidth=8;c.stroke()}
 if(crack>0){c.save();c.strokeStyle=INK;c.lineWidth=11;c.beginPath();const Q=[[.02,-1.38],[-.05,-1.1],[.05,-.9],[-.04,-.64],[.05,-.42],[0,-.2]],n=Q.length*cl(crack);Q.slice(0,Math.ceil(n)).forEach(([a,b],i)=>i?c.lineTo(x+a*w*1.6+w*.18,g+b*h):c.moveTo(x+a*w*1.6+w*.18,g+b*h));c.stroke();c.restore()}}
const PAL={breakers:{wall:'#EAD9B4',roof:'#B5563C',floors:3,cols:9,towers:0,rh:.2,arch:1},fifth:{wall:'#D8785E',roof:'#4A5670',floors:3,cols:8,towers:2,rh:.42},alva:{wall:'#EDE7DA',roof:'#56657F',floors:3,cols:5,towers:2,rh:.45},biltmore:{wall:'#EFE4CC',roof:'#4F6A8F',floors:3,cols:12,towers:4,rh:.5,spire:1}};
const pal=(k,x,g,w,h,o={})=>palace(x,g,w,h,{...PAL[k],...o});
const tower=(x,g,w,h,col='#8FA0BC',lit=.5,i0=0)=>{rr(x-w/2,g-h,w,h,3,col,8);const n=Math.max(2,Math.round(w/46)),m=Math.floor((h-30)/58);for(let i=0;i<n;i++)for(let j=0;j<m;j++){c.fillStyle=rnd(i*13+j*7+i0)<lit?'#FFE58A':'#33406B';c.fillRect(x-w/2+w*(i+.5)/n-10,g-h+24+j*58,20,32)}};
const cottage=(x,g,s,col='#E9D7B0',roof='#7C3F58')=>at(x,g,s,0,()=>{rr(70,-300,34,90,2,'#B07A5A',8);rr(-130,-170,260,170,4,col);poly([[-160,-168],[0,-300],[160,-168]],roof);rr(-28,-92,56,92,[20,20,0,0],'#5A2E1C',8);rr(-104,-130,54,50,4,'#FFE58A',7);rr(50,-130,54,50,4,'#FFE58A',7)});
const tree=(x,g,s,k='pine')=>at(x,g,s,0,()=>{rr(-12,-60,24,60,2,'#7A4A28',8);if(k=='pine'){for(const [w,y] of [[80,-50],[64,-110],[46,-168]])poly([[-w,y],[0,y-100],[w,y]],'#2E8B57',8)}else{circ(0,-120,72,'#4CAF6A',8)}});
const store=(x,g,w,h)=>{rr(x-w/2,g-h,w,h,4,'#F4F1EA',9);for(let i=0;i<7;i++)for(let j=0;j<4;j++)rr(x-w/2+w*(i+.5)/7-20,g-h+40+j*(h*.17),40,h*.1,3,'#7FA6CF',6);for(let i=0;i<5;i++){rr(x-w/2+20+i*(w-40)/5,g-h*.22,(w-40)/5-12,h*.2,4,'#FFE58A',7)}rr(x-w/2-12,g-h*.31,w+24,h*.085,4,INK,0);tx('DEPARTMENT STORE',x,g-h*.267,h*.058,YEL,'center',w-30)};
// ---- transport
const wheel=(x,y,r,a,col='#C8324A')=>{circ(x,y,r,col,9);for(let i=0;i<4;i++){const q=a+i*Math.PI/4;poly([[x-r*.8*Math.cos(q),y-r*.8*Math.sin(q)],[x+r*.8*Math.cos(q),y+r*.8*Math.sin(q)]],null,6,INK,false)}circ(x,y,r*.22,GOLD,6)};
const puff=(x,y,s,n=6)=>{for(let i=0;i<n;i++){const k=((T*.9+i/n)%1);al(.75*(1-k),()=>circ(x-k*190*s,y-k*150*s-10,(18+k*52)*s,'#E8ECF5',0))}};
const rails=(g)=>{for(let x=-40;x<W+60;x+=70)rr(x,g+6,42,20,3,'#7A4A28',6);rr(-60,g-6,W+120,14,2,'#B9C0D0',6)};
// engine faces right; x = front
function train(x,g,s,{cars=2,col='#1F6E8C',label='',load,spin=1,smoke=1,name}={}){at(x,g,s,0,()=>{const a=T*7*spin;if(smoke)puff(-110,-330,1.2);
 rr(-430,-290,150,215,8,col);rr(-400,-262,90,80,8,'#FFE58A',8);rr(-446,-312,182,30,8,'#7A2438',8);rr(-290,-222,230,140,[10,50,50,10],col);rr(-150,-318,46,100,4,INK,8);sp('M-166 -318 L-88 -318 L-100 -350 L-154 -350 Z','#7A2438',8);sp('M-240 -222 Q-212 -268 -184 -222 Z',GOLD,8);circ(-52,-168,24,'#FFF3C4',8);poly([[-70,-60],[10,-20],[-70,-20]],'#7A2438',8);rr(-430,-92,370,36,6,'#7A2438',8);wheel(-360,-52,50,a);wheel(-236,-52,50,a);wheel(-126,-36,34,a*1.4);line([[-360+24*Math.cos(a),-52+24*Math.sin(a)],[-236+24*Math.cos(a),-52+24*Math.sin(a)]],'#D5DAE6',10,5);
 if(label)tx(label,-178,-150,30,'#fff','center',170);
 for(let i=0;i<cars;i++){const x0=-460-i*400;rr(x0,-78,36,14,2,INK,0);if(load=='coins'){pile(x0-190,-150,300,1,34);rr(x0-370,-170,360,96,8,'#8A5A3B')}else{rr(x0-370,-262,360,190,14,col);rr(x0-384,-284,388,30,10,'#7A2438',8);for(let j=0;j<4;j++)rr(x0-346+j*84,-226,58,70,8,'#FFE58A',7);if(name)tx(name,x0-190,-114,34,YEL,'center',330)}wheel(x0-300,-38,36,a*1.3);wheel(x0-80,-38,36,a*1.3)}})}
const sail=(x,y,s,o={})=>at(x,y+8*Math.sin(T*2+x),s,.03*Math.sin(T*1.6+x),()=>{line([[-40,-20],[-40,-300]],'#8A5A3B',12,6);line([[60,-20],[60,-250]],'#8A5A3B',12,6);sp('M-34 -290 Q70 -180 34 -50 L-34 -50 Z','#FFF6E0');sp('M66 -240 Q150 -150 124 -50 L66 -50 Z','#FFF6E0');if(o.load){rr(-120,-74,56,54,4,'#C99A5B',7);rr(-62,-60,40,40,4,'#B07A5A',7)}sp('M-170 -30 H170 Q150 50 100 50 H-110 Q-150 40 -170 -30 Z','#A5552E');if(o.name)tx(o.name,0,10,32,'#fff','center',220)});
const steam=(x,y,s,{name='',col='#fff'}={})=>at(x,y+6*Math.sin(T*1.7+x),s,0,()=>{puff(-40,-330,1);rr(-64,-330,44,150,4,INK,8);rr(44,-300,40,120,4,INK,8);rr(-190,-190,390,90,8,'#F2E3C4');for(let i=0;i<6;i++)rr(-168+i*62,-168,36,44,4,'#3A6EA5',6);sp('M-280 -100 H290 L240 40 H-240 Z',col);wheel(10,-20,92,T*3,'#C8324A');rr(-92,-50,204,30,6,'#8A2B3B',7);if(name)tx(name,-170,-40,38,INK,'center',130)});
// ---- props
const pizza=(x,y,r,n,k=1,pull=0)=>{for(let i=0;i<n;i++){const a0=i*2*Math.PI/n-Math.PI/2,a1=(i+1)*2*Math.PI/n-Math.PI/2,m=(a0+a1)/2,d=pull*r*.16;c.save();c.translate(x+d*Math.cos(m),y+d*Math.sin(m));c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a0,a1);c.closePath();c.fillStyle='#D98A3D';c.fill();c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.88,a0,a1);c.closePath();c.fillStyle='#FFD45A';c.fill();c.save();c.clip();for(let j=0;j<14;j++){const q=j*2.4,rr_=r*(.22+.55*rnd(j));circ(rr_*Math.cos(q),rr_*Math.sin(q),r*.085,'#D8402F',4,'#9A2A1C')}c.restore();c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a0,a1);c.closePath();c.strokeStyle=INK;c.lineWidth=n>1?Math.max(4,9-n/14):10;if(n>1)c.stroke();else{circ(0,0,r,null,10)}c.restore()}};
const paper=(x,y,w,h,f,rot=0,col='#FFF6E0')=>at(x,y,1,rot,()=>{rr(-w/2+12,-h/2+14,w,h,10,'rgba(0,0,0,.3)',0);rr(-w/2,-h/2,w,h,10,col);f()});
const grave=(x,g,s,a,b)=>at(x,g,s,0,()=>{shadow(0,8,220);sp('M-150 0 V-250 Q-150 -390 0 -390 Q150 -390 150 -250 V0 Z','#A9B2C6',11);tx(a,0,-250,44,INK,'center',260);tx(b,0,-180,46,INK,'center',260)});
const safe=(x,g,s,{open=0,t}={})=>at(x,g,s,0,()=>{rr(-180,-360,360,330,20,'#4A5670',11);for(const q of[-120,120])rr(q-24,-34,48,34,4,INK,0);if(open){rr(-150,-330,300,270,10,'#1B1330',8)}else{rr(-150,-330,300,270,10,'#6B7A94',8);circ(0,-195,58,'#D5DAE6',9);for(let i=0;i<3;i++){const a=i*Math.PI/3+T*.3;poly([[-80*Math.cos(a),-195-80*Math.sin(a)],[80*Math.cos(a),-195+80*Math.sin(a)]].map(([p,q],j)=>j?[80*Math.cos(a),-195+80*Math.sin(a)]:[-80*Math.cos(a),-195-80*Math.sin(a)]),null,12,INK,false)}circ(0,-195,18,GOLD,7)}if(t)tx(t,0,-92,44,'#fff','center',280)});
const bubble=(x,y,w,h,tx_,ty,f,think)=>{if(think){circ(lerp(x,tx_,.62),lerp(y,ty,.72),24,'#fff',8);circ(lerp(x,tx_,.8),lerp(y,ty,.88),14,'#fff',7);ell(x,y,w/2,h/2,'#fff')}else{const bx=Math.max(x-w/2+110,Math.min(x+w/2-110,tx_));poly([[bx-34,y+h/2-14],[tx_,ty],[bx+44,y+h/2-14]],'#fff');rr(x-w/2,y-h/2,w,h,40,'#fff');poly([[bx-24,y+h/2-6],[bx+34,y+h/2-6]],null,16,'#fff',false)}f()};
const ghost=(x,y,s)=>al(.92,()=>at(x,y+10*Math.sin(T*2.4),s,0,()=>{sp('M-80 90 V-20 Q-80 -110 0 -110 Q80 -110 80 -20 V90 L52 64 L26 90 L0 64 L-26 90 L-52 64 Z','#EAF0FF',8);circ(-28,-26,13,INK,0);circ(28,-26,13,INK,0);ell(0,16,14,20,INK,0)}));
const pearls=(x,y,w,d,n,a0=0,a1=1)=>{for(let i=0;i<n;i++){const k=i/(n-1);if(k<a0||k>a1)continue;const q=(k-.5)*2;circ(x+q*w/2,y+d*(1-q*q),15,'#F7F3FF',5)}};
const flame=(x,y,s,i=0)=>{const k=1+.16*Math.sin(T*13+i*2.1);at(x,y,s,0,()=>{c.scale(1,k);sp('M0 0 C-80 -10 -80 -90 -40 -130 C-36 -96 -20 -96 -14 -110 C-24 -170 10 -210 30 -232 C24 -180 84 -130 76 -66 C70 -10 40 0 0 0 Z','#FF7A1A',8);sp('M4 -4 C-36 -10 -34 -60 -6 -96 C2 -66 40 -76 36 -36 C34 -8 20 -2 4 -4 Z','#FFE14A',0)})};
const jeans=(x,y,s)=>at(x,y,s,0,()=>{sp('M-300 -260 Q0 -300 300 -260 L330 300 H-330 Z','#2F5FA8',12);sp('M-300 -200 Q0 -240 300 -200',null,6,'#F2B45A');sp('M-150 -110 H150 V90 L0 170 L-150 90 Z','#3A70C2',11);c.setLineDash([16,12]);sp('M-132 -92 H132 V80 L0 150 L-132 80 Z',null,6,'#F2B45A');c.setLineDash([])});
const cards=(x,y,s)=>{[['A','#1B1330',-.3,-90],['K',RED,-.05,0],['Q','#1B1330',.2,90]].forEach(([t,col,r,dx])=>at(x+dx*s,y,s,r,()=>{rr(-70,-100,140,200,14,'#fff',8);tx(t,0,4,100,col)}))};
const roulette=(x,y,r)=>{circ(x,y,r,'#7A4A28',10);for(let i=0;i<20;i++){const a=i*Math.PI/10+T*1.6;c.beginPath();c.moveTo(x,y);c.arc(x,y,r*.88,a,a+Math.PI/10);c.closePath();c.fillStyle=i==0?GRN:i%2?RED:'#1B1330';c.fill()}circ(x,y,r*.88,null,6,GOLD);circ(x,y,r*.5,'#8A5A3B',7);circ(x,y,r*.14,GOLD,6);const a=-T*3;circ(x+r*.72*Math.cos(a),y+r*.72*Math.sin(a),r*.06,'#fff',4)};
const arrow=(x0,y0,x1,y1,col=YEL,w=26)=>{const a=Math.atan2(y1-y0,x1-x0),h=w*2;for(const [cc,q] of [[INK,18],[col,0]]){poly([[x0,y0],[x1,y1]],null,w+q,cc,false);poly([[x1-h*Math.cos(a-.6),y1-h*Math.sin(a-.6)],[x1,y1],[x1-h*Math.cos(a+.6),y1-h*Math.sin(a+.6)]],null,w+q,cc,false)}};
const cross=(x,y,r,col=RED)=>{for(const [cc,w] of [[INK,r*.52],[col,r*.32]]){poly([[x-r,y-r],[x+r,y+r]],null,w,cc,false);poly([[x+r,y-r],[x-r,y+r]],null,w,cc,false)}};
const tick=(x,y,r,col=GRN)=>{for(const [cc,w] of [[INK,r*.52],[col,r*.32]])poly([[x-r,y],[x-r*.25,y+r*.75],[x+r,y-r*.75]],null,w,cc,false)};
const calc=n=>'$'+Math.round(n).toLocaleString('en-US'),num=n=>Math.round(n).toLocaleString('en-US');
module.exports={SYM,HAT,HAIR,WHO,grad,createCanvas,loadImage,W,H,INK,YEL,WH,RED,GRN,SKIN,GOLD,cl,eo,io,back,lerp,rnd,set,at,al,pop,up,sp,circ,ell,rr,poly,line,tx,lab,tag,year,rays,burst,cloud,sky,ground,sea,room,shadow,face,heart,volt,man,who,guest,crowd,coin,pile,bag,bill,sign,stamp,win,palace,pal,tower,cottage,tree,store,wheel,puff,rails,train,sail,steam,pizza,paper,grave,safe,bubble,ghost,pearls,flame,jeans,cards,roulette,arrow,cross,tick,calc,num,DR,HC,ctx:()=>c,now:()=>T};
