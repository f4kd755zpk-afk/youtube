// Neo-expressionist brush engine: rough strokes, oil-stick scribbles, painted canvases, the robot.
const path=require('path'),{createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const FS=path.join(__dirname,'../../node_modules/@fontsource/');
// NEO_LANG=ky: a marker font with Kyrgyz letters, and build/ky as the work folder
const KY=process.env.NEO_LANG=='ky',F=KY?'KC,KX,KL':'PM',DIR=KY?'build/ky':'build';
GlobalFonts.registerFromPath(FS+'permanent-marker/files/permanent-marker-latin-400-normal.woff2','PM');
if(KY)for(const[n,q]of[['KC','cyrillic'],['KX','cyrillic-ext'],['KL','latin']])GlobalFonts.registerFromPath(FS+`shantell-sans/files/shantell-sans-${q}-800-normal.woff2`,n);
// NEO_WIDE=1: 1920x1080. The scene keeps its own coordinates, sits on the left; captions go right. Shapes that run off the
// vertical frame's sides (x about -30 or 1110, outside at()) are stretched to the wide frame's sides.
const WIDE=!!process.env.NEO_WIDE,X0=WIDE?-240:-30,X1=WIDE?2420:1110;let dep=0;
const ex=p=>!WIDE||dep?p:p.map(q=>!Number.isInteger(q[0])?q:q[0]>=-45&&q[0]<=-15?[X0,q[1]]:q[0]>=1095&&q[0]<=1125?[X1,q[1]]:q);
const W=1080,H=1920,TAU=Math.PI*2;
const K='#14110F',WH='#F8F3EA',Y='#F7C81E',P='#F5DAD5',B='#7EC3E6',R='#D9261C',PU='#8A4BB0',G='#4F9A78',O='#E88B1A',N='#10203F';
let c,boil=0,sid=0;
const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,eo=t=>1-(1-cl(t))**3,io=t=>{t=cl(t);return t*t*(3-2*t)},back=t=>{t=cl(t);const s=1.9;return 1+(s+1)*(t-1)**3+s*(t-1)**2};
const nr=()=>rng(++sid*7+boil*1013+11);
const begin=(ctx,b)=>{c=ctx;boil=b;sid=0};
function resample(p,step){const o=[p[0]];let acc=0;for(let i=1;i<p.length;i++){const [x0,y0]=p[i-1],[x1,y1]=p[i],d=Math.hypot(x1-x0,y1-y0);let q=step-acc;while(q<d){o.push([lerp(x0,x1,q/d),lerp(y0,y1,q/d)]);q+=step}acc=(acc+d)%step}o.push(p.at(-1));return o}
const line=(p)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.stroke()};
// round shapes, rays and backdrops are never stretched
const keep_=f=>(...a)=>{dep++;try{return f(...a)}finally{dep--}};
const ring=keep_((...a)=>ring_(...a)),disc=keep_((...a)=>disc_(...a)),scr=keep_((...a)=>scr_(...a)),gear=keep_((...a)=>gear_(...a)),star=keep_((...a)=>star_(...a)),amph=keep_((...a)=>amph_(...a)),painting=keep_((...a)=>painting_(...a)),rays=keep_((...a)=>rays_(...a));
// one loaded-brush stroke with ragged bristle edges and dry streaks
function st(pts,w,col,o={}){pts=ex(pts);const r=o.r||nr();const p=resample(pts,Math.max(7,w*.45)),n=p.length,j=o.j??(1.2+w*.07);let a=0,b=0;
 const q=p.map(([x,y])=>{a=a*.6+(r()-.5)*j*1.6;b=b*.6+(r()-.5)*j*1.6;return[x+a,y+b]});
 const nm=q.map((_,i)=>{const u=q[Math.max(0,i-1)],v=q[Math.min(n-1,i+1)],d=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[-(v[1]-u[1])/d,(v[0]-u[0])/d]});
 const off=(k,s=0,e=n)=>{const z=[];for(let i=s;i<e;i++)z.push([q[i][0]+nm[i][0]*k,q[i][1]+nm[i][1]*k]);return z};
 c.save();c.lineCap=o.cap||'round';c.lineJoin='round';c.strokeStyle=col;
 if(w<8){c.lineWidth=w;line(q);if(w>3){c.lineWidth=w*.5;line(off(w*.45))}c.restore();return}
 for(const k of[-.17,.02,.18]){c.lineWidth=w*(.55+r()*.14);line(off(k*w))}
 const m=Math.ceil(w/7);for(let i=0;i<m;i++){const s=(r()*n*.5)|0,e=Math.min(n,s+2+(r()*n)|0);if(e-s<2)continue;c.lineWidth=1.5+r()*w*.07;line(off((r()<.5?-1:1)*w*(.42+r()*.16),s,e))}
 if(o.dry!==0){c.strokeStyle=o.dry||(col===K?'#5a524b':WH);for(let i=0;i<m*.7;i++){const s=(r()*n*.8)|0,e=Math.min(n,s+2+(r()*n*.35)|0);if(e-s<2)continue;c.globalAlpha=(.15+r()*.3);c.lineWidth=1+r()*2;line(off((r()-.5)*w*.8,s,e))}}
 c.restore()}
const L=(x0,y0,x1,y1,w,col,o)=>{if(WIDE)[[x0,y0],[x1,y1]]=ex([[x0,y0],[x1,y1]]);return st([[x0,y0],[(x0+x1)/2,(y0+y1)/2],[x1,y1]],w,col,o)};
function poly(p,col,j=5){p=ex(p);const r=nr();const q=resample([...p,p[0]],26).map(([x,y])=>[x+(r()-.5)*j,y+(r()-.5)*j]);c.fillStyle=col;c.beginPath();q.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.closePath();c.fill()}
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const circ=(x,y,r,ry=r,a0=0,a1=TAU*1.04,n=26)=>Array.from({length:n+1},(_,i)=>{const a=lerp(a0,a1,i/n);return[x+Math.cos(a)*r,y+Math.sin(a)*ry]});
const ring_=(x,y,r,w,col,o)=>st(circ(x,y,r,o?.ry||r,(o?.a||0),(o?.a||0)+TAU*1.05,Math.max(14,(r/5)|0)),w,col,o);
const disc_=(x,y,r,col,j=4)=>poly(circ(x,y,r,r,0,TAU*.97,22),col,j);
// zigzag oil-stick fill
function scr_(x,y,w,h,col,lw=4,n=10,al=.8){const r=nr(),p=[];for(let i=0;i<=n;i++)p.push([x+(i%2?w:0)*(.85+r()*.2)+(r()-.5)*w*.1,y+h*i/n+(r()-.5)*h*.07]);c.save();c.globalAlpha*=al;st(p,lw,col,{j:1.5});c.restore()}
function drip(x,y,len,w,col){const r=nr();c.save();c.strokeStyle=col;c.lineCap='round';c.lineWidth=w;line([[x,y],[x+(r()-.5)*4,y+len*.5],[x+(r()-.5)*5,y+len]]);c.lineWidth=w*1.7;line([[x,y+len],[x,y+len+2]]);c.restore()}
function tx(s,x,y,z,col,o={}){const r=o.steady?rng(5):nr();c.save();c.font=`${z}px ${F}`;c.textBaseline='middle';c.textAlign='left';let w=0;const m=[...s].map(k=>{const v=c.measureText(k).width;w+=v;return v});const f=o.max?Math.min(1,o.max/w):1;c.translate(x,y);c.rotate(o.rot||0);c.scale(f,f);let px=o.left?0:-w/2;[...s].forEach((k,i)=>{c.save();c.translate(px+m[i]/2,(r()-.5)*z*.07);c.rotate((r()-.5)*.09);if(o.ol){c.lineWidth=o.olw||z*.16;c.lineJoin='round';c.strokeStyle=o.ol;c.strokeText(k,-m[i]/2,0)}c.fillStyle=col;c.fillText(k,-m[i]/2,0);c.restore();px+=m[i]});c.restore();return w*f}
const at=(x,y,s,rot,f)=>{if(s<=0)return;c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s);dep++;f();dep--;c.restore()};
function gear_(x,y,r,n,a,col,w=9,o={}){const p=[],h=o.h||Math.min(r*.17,TAU*r/n*.55);for(let i=0;i<n;i++)for(const[u,v]of[[0,0],[.22,h],[.5,h],[.72,0]])p.push([x+Math.cos(a+(i+u)/n*TAU)*(r-h/2+v),y+Math.sin(a+(i+u)/n*TAU)*(r-h/2+v)]);p.push(p[0],p[1]);
 if(o.fill){c.fillStyle=o.fill;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.fill()}
 if(o.dash){c.save();c.setLineDash([14,16]);c.strokeStyle=col;c.lineWidth=w;line(p);c.restore()}else{const k=nr();c.save();c.strokeStyle=col;c.lineJoin='round';for(const q of[1,.5]){c.lineWidth=w*q;line(p.map(([X,Yy])=>[X+(k()-.5)*3,Yy+(k()-.5)*3]))}c.restore()}
 if(o.dash)return;if(r>34){ring(x,y,r*.72,w*.45,col);for(let i=0;i<4;i++){const b=a+i*TAU/4;L(x+Math.cos(b)*r*.2,y+Math.sin(b)*r*.2,x+Math.cos(b)*r*.7,y+Math.sin(b)*r*.7,w*.8,col)}}ring(x,y,r*.17,w*.7,col)}
const star_=(x,y,r,col,a=0)=>poly(Array.from({length:8},(_,i)=>{const q=a+i*TAU/8-TAU/4,k=i%2?r*.32:r;return[x+Math.cos(q)*k,y+Math.sin(q)*k]}),col,3);
const amph_=(x,y,s,col,rot=0,fill)=>at(x,y,s,rot,()=>{const p=[[-18,-90],[-22,-60],[-55,-20],[-45,40],[-10,95],[10,95],[45,40],[55,-20],[22,-60],[18,-90]];if(fill)poly(p,fill,4);st([...p,p[0]],8,col);st([[-20,-80],[-62,-70],[-50,-22]],7,col);st([[20,-80],[62,-70],[50,-22]],7,col);L(-46,-5,46,-5,5,col);st([[-44,15],[-25,30],[-8,14],[10,30],[26,14],[42,28]],4,col)});
const D=[(x,y,s,k)=>st([[x-s,y+s],[x,y-s],[x+s,y+s],[x-s,y+s]],5,k),(x,y,s,k)=>{L(x-s,y-s,x+s,y+s,6,k);L(x+s,y-s,x-s,y+s,6,k)},
(x,y,s,k)=>{L(x-s*.4,y-s*1.5,x-s*.5,y+s*1.5,5,k);L(x+s*.5,y-s*1.5,x+s*.4,y+s*1.5,5,k);for(let i=-2;i<3;i++)L(x-s*.6,y+i*s*.55,x+s*.6,y+i*s*.55,5,k)},
(x,y,s,k)=>st(Array.from({length:30},(_,i)=>[x+Math.cos(i*.6)*s*i/26,y+Math.sin(i*.6)*s*i/26]),4,k),
(x,y,s,k)=>st(Array.from({length:9},(_,i)=>[x-s*1.4+i*s*.35,y+(i%2?-s:s)*.5]),6,k),(x,y,s,k)=>{L(x-s*1.5,y,x+s*1.5,y,6,k);st([[x+s*.7,y-s*.6],[x+s*1.5,y],[x+s*.7,y+s*.6]],6,k)},
(x,y,s,k)=>gear(x,y,s*1.1,11,.2,k,4),(x,y,s,k)=>{ring(x,y,s,5,k,{ry:s*.55});disc(x,y,s*.3,k)},(x,y,s,k)=>{for(let i=0;i<4;i++){L(x-s,y-s+i*s*.66,x+s,y-s+i*s*.66,4,k);L(x-s+i*s*.66,y-s,x-s+i*s*.66,y+s,4,k)}},
(x,y,s,k)=>{for(let i=0;i<4;i++)L(x-s+i*s*.45,y-s*.7,x-s+i*s*.45,y+s*.7,6,k);L(x-s*1.3,y+s*.5,x+s*.8,y-s*.5,6,k)},(x,y,s,k)=>amph(x,y,s/80,k),
(x,y,s,k)=>{const r=nr(),w=['ΑΝΤΙ','ΗΛΙΟΣ','ΚΥΘΗΡΑ','ΣΕΛΗΝΗ','ΟΚΤΩ'][r()*5|0];c.save();c.font=`700 ${s*1.1}px "DejaVu Sans"`;c.fillStyle=k;c.textAlign='center';c.fillText(w,x,y+s*.4);c.restore();if(r()<.5)L(x-s*1.7,y,x+s*1.7,y+4,7,k)}];
// big painted canvas: scumbled colour patches, drips, doodles (two jittered doodle variants)
const BW=WIDE?1480:1240,BH=2180,PW=WIDE?2600:BW,PH=WIDE?1720:BH;
function painting_(seed,{base=P,cols=[Y,WH,B,P],mid=P,ink=K,n=150,dood=46,midA=.85}){if(WIDE){n=n*1.65|0;dood=dood*1.7|0}const mk=()=>createCanvas(PW,PH),a=mk(),keep=c;c=a.getContext('2d');const r=rng(seed);boil=0;sid=seed*100;c.fillStyle=base;c.fillRect(0,0,PW,PH);
 for(let i=0;i<n;i++){const x=r()*PW,y=r()*PH,w=30+r()*90,l=90+r()*330,v=r()<.6,col=cols[Math.min(cols.length-1,((Math.sin(x/260+seed)+Math.cos(y/330+seed*2)+2)/4*cols.length+(r()-.5)*1.6))|0]||cols[0];c.globalAlpha=.55+r()*.4;const k=(r()-.5)*70;st(v?[[x,y],[x+k,y+l/2],[x+k*.4,y+l]]:[[x,y],[x+l/2,y+k],[x+l,y+k*.5]],w,col,{cap:'butt',dry:cols[(r()*cols.length)|0]})}
 for(let i=0;i<26;i++){c.globalAlpha=midA*(.35+r()*.5);const y=330+r()*(WIDE?1000:1350),x=(WIDE?380:260)+r()*160;st([[x,y],[BW/2,y+(r()-.5)*60],[BW-x,y+(r()-.5)*50]],60+r()*60,mid,{cap:'butt',dry:cols[(r()*cols.length)|0]})}
 c.globalAlpha=.8;for(let i=0;i<22;i++)drip(r()*PW,r()*PH*.9,60+r()*300,2+r()*4,[ink,...cols][(r()*(cols.length+1))|0]);
 for(let i=0;i<500;i++){c.globalAlpha=r()*.7;c.fillStyle=[ink,...cols][(r()*(cols.length+1))|0];c.beginPath();c.arc(r()*PW,r()*PH,r()*r()*7,0,TAU);c.fill()}
 const spots=[];for(let i=0;i<900&&spots.length<dood;i++){const x=60+r()*(PW-120),y=60+r()*(PH-120),s=20+r()*30;if(spots.every(q=>Math.hypot(q[0]-x,q[1]-y)>s*2.2+q[2]*1.8+10))spots.push([x,y,s,(r()*D.length)|0,r()])}
 const out=[0,1].map(b=>{const z=mk();c=z.getContext('2d');c.drawImage(a,0,0);boil=b;sid=seed*50;for(const[x,y,s,d,q]of spots){const m=Math.abs(x-BW/2)<330&&y>330&&y<1600;c.globalAlpha=m?.16:.85;D[d](x,y,s,q<.72?ink:q<.86?R:q<.93?PU:O)}return z});c=keep;return out}
function grain(){const W=WIDE?1920:1080,H=WIDE?1080:1920,g=createCanvas(W,H),x=g.getContext('2d'),d=x.createImageData(W,H),r=rng(77);for(let i=0;i<W*H;i++){const X=i%W,Yy=i/W|0,v=238+((X&3)<2?6:-5)+((Yy&3)<2?6:-5)+(r()-.5)*34;d.data[i*4]=v;d.data[i*4+1]=v-1;d.data[i*4+2]=v-4;d.data[i*4+3]=255}x.putImageData(d,0,0);
 x.globalCompositeOperation='multiply';const q=x.createRadialGradient(W/2,WIDE?540:900,WIDE?650:700,W/2,WIDE?540:900,WIDE?1250:1300);q.addColorStop(0,'#fff');q.addColorStop(1,'#b9ada4');x.fillStyle=q;x.fillRect(0,0,W,H);return g}
function hand(x,y,a,s=1){at(x,y,s,a,()=>{for(const q of[-.75,-.25,.25,.75])L(0,0,Math.cos(q)*62,Math.sin(q)*62,15,K,{dry:0});disc(0,0,24,K)})}
// robot; origin = neck. arms: hand targets in local units
function robot(x,y,s,o={}){at(x,y,s,o.tilt||0,()=>{const g=o.g||0,[lx,ly]=o.look||[0,0],e=o.eye||1,wk=o.walk;
 if(!o.noLegs){const f=wk==null?[0,0]:[Math.sin(wk)*70,-Math.sin(wk)*70],u=wk==null?[0,0]:[Math.max(0,Math.cos(wk))*40,Math.max(0,-Math.cos(wk))*40];[-1,1].forEach((d,i)=>{const X=d*85+f[i],Yy=850-u[i];st([[d*85,420],[d*88+f[i]*.3,630],[X,Yy]],42,K);poly([[X-48,Yy-10],[X+52+d*14,Yy-18],[X+72+d*14,Yy+46],[X-52,Yy+48]],R);st([...box(X-50,Yy-12,112,60),[X-50,Yy-12]],8,K);scr(X-30,Yy,70,36,K,4,6)})}
 L(0,-30,0,70,46,K);
 poly([[-150,55],[150,48],[142,430],[-138,436]],K,12);for(let i=0;i<4;i++)L(-142+i*6,60+i*2,-134,430,10,K);
 const pn=box(-98,100,196,250);poly(pn,'#2a2420',4);st([...pn,pn[0]],7,WH);
 if(o.panel==='gears'){c.save();c.fillStyle=Y;c.fillRect(-92,106,184,238);c.restore();gear(-26,190,54,12,g,K,6);gear(48,262,42,9,-g*12/9+.3,R,6);gear(-46,296,30,7,g*1.6,K,5)}
 else{scr(-84,116,70,60,WH,5,9);poly(box(6,116,72,58),R);scr(10,122,60,46,K,4,6);st([[-84,205],[20,205],[20,240],[84,240]],10,Y);ring(-8,222,15,7,Y);for(let i=0;i<4;i++)L(-84,262+i*20,30,260+i*20,7,i%2?R:WH);st([[84,262],[46,300],[84,300],[50,338]],8,R)}
 L(-120,392,118,388,8,WH,{j:5});
 for(const[d,h]of[[-1,o.L||[-240,400]],[1,o.R||[240,400]]]){const sx=d*140,sy=85,ex=(sx+h[0])/2+d*(o.bend??40),ey=(sy+h[1])/2+(o.elb??30);st([[sx,sy],[ex,ey],h],36,K);hand(h[0],h[1],Math.atan2(h[1]-ey,h[0]-ex))}
 // head
 const r=nr(),hl=o.hair||1;for(let i=0;i<19;i++){const X=-150+i*16.5,l=(70+((i*37)%50))*hl;st([[X,-300],[X*1.08+(r()-.5)*8,-300-l*.6],[X*1.2+(r()-.5)*16,-300-l]],i%3?11:15,i%3==1?K:R,{dry:0})}
 poly(box(-222,-210,56,96),R);st([...box(-222,-210,60,98),[-222,-210]],14,K);poly(box(168,-212,58,98),K);st([[180,-190],[212,-182],[206,-134],[182,-140],[180,-190]],5,WH);
 poly([[-172,-318],[168,-324],[178,-18],[-166,-8]],K,14);L(-165,-310,-162,-20,18,K);L(166,-312,170,-24,18,K);scr(-150,-306,300,44,'#5a524b',4,9,.7);scr(-150,-80,300,50,'#4a433d',4,8,.6);
 for(const[d,a,b]of[[-1,B,WH],[1,PU,'#EE8DB5']]){const X=d*82,Yy=-206;if(o.blink){L(X-56,Yy,X+56,Yy+4,14,a);continue}disc(X,Yy,66*e,a);ring(X,Yy,63*e,9,d<0?WH:R);disc(X,Yy,44*e,d<0?WH:b);if(d>0)disc(X,Yy,36*e,WH);disc(X+lx*20,Yy+ly*20,20*(o.pup||1),K);disc(X+lx*20-6,Yy+ly*20-7,5,WH,1)}
 st([[-20,-118],[0,-152],[22,-118],[-20,-118]],6,WH);
 const m=o.mouth||0,mh=48+m*46;if(o.oh){disc(0,-62,40,R);disc(0,-62,28,K)}else{poly(box(-112,-98,224,mh),WH);for(let i=0;i<=8;i++)L(-112+i*28,-98,-112+i*28,-98+mh,6,K,{dry:0});L(-112,-98+mh/2,112,-98+mh/2,6,K,{dry:0});st([...box(-116,-102,232,mh+8),[-116,-102]],10,R)}
 drip(-120,-14,30,5,K);drip(60,-16,46,5,K);
 })}
// corroded bronze lump. open 0..1 splits it, k = crack progress
const LUMP=[[-250,-60],[-210,-170],[-110,-215],[10,-240],[130,-205],[225,-120],[262,10],[215,130],[120,205],[-20,228],[-150,190],[-235,90]];
function lump(x,y,s,o={}){at(x,y,s,o.rot||0,()=>{const op=o.open||0,CR=[[30,-245],[-20,-150],[45,-70],[-25,20],[40,100],[-10,232]];
 const half=(d)=>{const h=LUMP.filter(p=>d<0?p[0]<=0:p[0]>10);let e=[...CR];const pts=d<0?[...e,...[[-20,228],[-150,190],[-235,90],[-250,-60],[-210,-170],[-110,-215]]]:[...e.slice().reverse(),...[[130,-205],[225,-120],[262,10],[215,130],[120,205]]];
  c.save();c.translate(d*op*190,op*20);c.rotate(d*op*.16);poly(pts,G,10);c.save();c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();
  const r=rng(5+d);for(let i=0;i<16;i++){const X=(r()-.5)*480,Yy=(r()-.5)*420;st([[X,Yy],[X+(r()-.5)*120,Yy+(r()-.5)*80]],20+r()*40,['#2F6B57','#7DBE98','#A9702E','#3E8468','#C9D8B0'][r()*5|0])}scr(-200,-150,150,120,K,5,8,.7);scr(70,40,130,110,'#2b4c40',5,8,.8);for(let i=0;i<16;i++)disc((r()-.5)*460,(r()-.5)*400,4+r()*12,r()<.5?K:'#D6E4BE');c.restore();
  const ol=pts.concat([pts[0]]);if(op>0||0)st(ol,16,K);c.restore()};
 half(-1);half(1);if(!op)st([...LUMP,LUMP[0]],18,K);
 if(o.k&&!op){const p=resample(CR,12),n=Math.max(2,p.length*cl(o.k)|0);st(p.slice(0,n),16,K);st(p.slice(0,n),6,Y,{dry:0})}
 if(o.ghost)c.save(),c.globalAlpha=o.ghost,gear(-20,0,150,18,o.g||0,Y,11),gear(135,-70,52,9,-(o.g||0)*2,Y,8),c.restore()})}
const rays_=(x,y,r0,r1,n,w,col,a=0)=>{for(let i=0;i<n;i++){const q=a+i/n*TAU,k=i%2?.82:1;L(x+Math.cos(q)*r0,y+Math.sin(q)*r0,x+Math.cos(q)*r1*k,y+Math.sin(q)*r1*k,w,col)}};
module.exports={WIDE,X0,X1,KY,F,DIR,doodles:D,W,H,BW,BH,TAU,K,WH,Y,P,B,R,PU,G,O,N,createCanvas,rng,nr,cl,lerp,eo,io,back,begin,st,L,poly,box,circ,ring,disc,scr,drip,tx,at,gear,star,amph,painting,grain,hand,robot,lump,rays,resample,ctx:()=>c};
