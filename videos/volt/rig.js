// Shared VOLT parts: hero, Bit (the pixel), icons, effects. Everything is a function of time.
const path=require('path'),{GlobalFonts}=require('@napi-rs/canvas');
const X=require('../02-volt-1-percent/engine'),{clamp,lerp,D,E,seg,K,rnd,POSES,joints}=X;
const fd=path.join(path.dirname(require.resolve('@fontsource/montserrat/package.json')),'files');
for(const w of [600,800,900])GlobalFonts.registerFromPath(`${fd}/montserrat-latin-${w}-normal.woff2`,'M'+w);
const G=900,HS=1.3,PINK='#ff2e88',CYAN='#22e6ff',INK='#0b0714';
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(k)))).join()})`;
const txt=(c,s,x,y,z,col='#fff',al='center',w=800)=>{c.font=`${Math.max(1,z)}px M${w}`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
const otxt=(c,s,x,y,z,col,o=INK,lw=z*.17)=>{c.font=`${Math.max(1,z)}px M900`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=lw;c.strokeStyle=o;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
function gait(p,amp,lean){const s=Math.sin(p),q=Math.cos(p),L=(s,c)=>{const th=8+46*amp*s;return[th,th-12-52*amp*clamp(.5+c*.75)]};const a=46*amp,b=20+62*amp;
 return[lean,2,-a*s-4,-a*s+b,a*s-4,a*s+b,...L(s,q),...L(-s,-q)]}
const line=(c,pts,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
// scarf ribbon trailing behind an anchor history: at(i) -> [x,y], dir = facing
function scarf(c,t,at,f,n=9,sc=1,cols=['#1fd3e6','#0fa3b8']){c.save();c.lineCap=c.lineJoin='round';for(let s=0;s<2;s++){const p=[];for(let i=0;i<n;i++){const q=at(i);p.push([q[0]-f*(i*5.5+s*3)*sc,q[1]+(4+i*(3.2+s*2.5)+Math.sin(t*7-i*.8+s)*i*1.3)*sc])}line(c,p,(12-s*2)*sc,cols[s])}c.restore()}
// T: {X,H,R,F,P,EY,SQ,SC} tracks; o: {start(t), scarf(t), place(t,x,h), floor}
function makeHero(T,o){
 const memo=new Map(),pose=(t,n)=>{const p=K(T.X,t)*.0205*K(T.F,t);return n==='run'?gait(p,1,20):n==='walk'?gait(p*1.5,.5,6):POSES[n]};
 function hero(t){const key=Math.round(t*1e4);if(memo.has(key))return memo.get(key);const[a,b,k]=seg(T.P,t),pa=pose(t,a[1]),pb=pose(t,b[1]),p=pa.map((v,i)=>lerp(v,pb[i],k));
  p[0]+=Math.sin(t*3.2)*1.6;p[2]+=Math.sin(t*3.2+1)*3;p[4]+=Math.sin(t*3.2+2)*3;
  const j=joints(p,HS,K(T.R,t)),f=K(T.F,t);let x=K(T.X,t),h=K(T.H,t);if(o.place)[x,h]=o.place(t,x,h);
  let low=-1e9;for(const q of['hip','lk','lf','rk','rf','ah','bh','head'])low=Math.max(low,j[q][1]+(q==='head'?31:q==='hip'?6:0));
  const y=G-7-low-h,J={};for(const q in j)if(q!=='ang')J[q]=[x+j[q][0]*f,y+j[q][1]];
  const r={x,y,h,f,J,ang:j.ang*f};if(memo.size>500)memo.clear();memo.set(key,r);return r}
 function draw(c,t,ghost=0){const h=hero(t),{J,f}=h,pw=o.power?o.power(t):1,lk=o.look||{},col=mix(lk.off||[112,104,84],lk.on||[255,214,60],pw),dk=mix(lk.offDark||[80,76,68],lk.onDark||[226,164,24],pw),gc=lk.glow||'255,200,60',sq=T.SQ?K(T.SQ,t):1,sc=T.SC?K(T.SC,t):1,w=15;if(sc<.03)return;
  c.save();c.translate(h.x,G-h.h);c.scale(sc*(1+(1-sq)*.9),sc*sq);c.translate(-h.x,-(G-h.h));c.lineCap=c.lineJoin='round';
  if(ghost)c.globalAlpha*=ghost;else{c.shadowColor=`rgba(${gc},${.8*pw})`;c.shadowBlur=8+34*pw}
  line(c,[J.sh,J.be,J.bh],w,dk);line(c,[J.hip,J.rk,J.rf],w,dk);const sf=o.scarf(t)&&!ghost;
  if(sf){c.save();c.shadowBlur=0;scarf(c,t,i=>hero(Math.max(o.start(t),t-i*.026)).J.neck,f,lk.scarfLen||9,1,lk.scarf);c.restore()}
  line(c,[J.hip,J.neck],w+2,col);line(c,[J.hip,J.lk,J.lf],w,col);
  c.save();c.translate(...J.head);c.rotate(h.ang*D);const r=32.3;c.fillStyle=col;if(lk.old){line(c,[[-f*8,-r+2],[-f*12,-r-16],[-f*2,-r-24]],7,dk);c.beginPath();c.arc(-f*2,-r-24,7,0,7);c.fill()}else{c.beginPath();c.moveTo(-f*2,-r+3);c.lineTo(-f*10,-r-17);c.lineTo(-f,-r-13);c.lineTo(-f*6,-r-32);c.lineTo(f*9,-r-9);c.lineTo(f*2,-r-11);c.lineTo(f*8,-r+3);c.fill()}c.beginPath();c.roundRect(-r,-r,r*2,r*2,r*(lk.old?.2:.62));c.fill();c.shadowBlur=0;
  if(!ghost){const e=T.EY.filter(q=>q[0]<=t).pop(),since=t-e[0];let m=e[1];if((m==='open'||m==='angry')&&(t+(o.blink||0))%2.7<.1)m='closed';const K0=o.eye?o.eye(t):'#1c1a2b';c.fillStyle=c.strokeStyle=K0;c.lineWidth=5;const pop=m==='wide'?1+.35*clamp(1-since*4):1;
   for(const s of[-1,1]){const x=f*7+s*11,y=1;c.beginPath();if(m==='closed'){c.arc(x,y-2,6,.2,Math.PI-.2);c.stroke()}else if(m==='happy'){c.arc(x,y+4,7,Math.PI+.1,-.1);c.stroke()}else if(m==='x'){c.moveTo(x-6,y-6);c.lineTo(x+6,y+6);c.moveTo(x+6,y-6);c.lineTo(x-6,y+6);c.stroke()}
    else if(m==='wide'){c.ellipse(x,y,6.5*pop,10*pop,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+2,y-4,2.4,0,7);c.fill();c.fillStyle=K0}
    else{c.ellipse(x,y,5.5,8.5,0,0,7);c.fill();if(m==='angry'){c.fillStyle=col;c.beginPath();c.moveTo(x-10,y-12);c.lineTo(x+10,y-12);c.lineTo(x+10,y-(s>0?9:1));c.lineTo(x-10,y-(s>0?1:9));c.fill();c.fillStyle=K0}}}}
  c.restore();if(sf)line(c,[[J.neck[0]-9,J.neck[1]+4],[J.neck[0]+9,J.neck[1]+4]],13,(lk.scarf||['#1fd3e6'])[0]);line(c,[J.sh,J.ae,J.ah],w,col);c.restore()}
 return{hero,draw}}
// Bit: x,y = bottom centre. mood: open, evil, wide, sad, happy, closed, x
function bit(c,t,x,y,s,mood,o={}){const fr=Math.floor(t*10),j=(rnd(fr)-.5)*s*.09*(1-(o.good||0)),q=o.sq||1,g=o.good||0;c.save();c.translate(x,y);c.scale(1+(1-q)*.7,q);const w=s,h=s*.5;
 c.fillStyle=PINK;c.fillRect(-h-s*.07+j,-w,w,w);c.fillStyle=g?mix([34,230,255],[255,255,255],g):CYAN;c.fillRect(-h+s*.07,-w+j,w,w);if(g){c.shadowColor=o.skin?'#ff7ab8':'#7df3ff';c.shadowBlur=40*g}c.fillStyle=mix([11,7,20],o.skin||[60,214,240],g);c.fillRect(-h,-w,w,w);c.shadowBlur=0;
 const ec=g>.5?'#0b2030':'#fff',L=(o.look||0)*s*.08,ey=-s*.62,ew=s*.2;c.fillStyle=c.strokeStyle=ec;c.lineWidth=s*.08;c.lineCap='round';
 for(const d of[-1,1]){const ex=L+d*s*.21;if(mood==='closed'||mood==='happy'){c.beginPath();mood==='happy'?c.arc(ex,ey+s*.06,s*.1,Math.PI,0):c.arc(ex,ey,s*.09,.1,Math.PI-.1);c.stroke()}else if(mood==='x'){c.beginPath();c.moveTo(ex-ew/2,ey-ew/2);c.lineTo(ex+ew/2,ey+ew/2);c.moveTo(ex+ew/2,ey-ew/2);c.lineTo(ex-ew/2,ey+ew/2);c.stroke()}
  else{const a=mood==='evil'?.5:0,b=mood==='sad'?.5:0,H=mood==='wide'||mood==='sad'?1.7:1.35;c.beginPath();c.moveTo(ex-ew/2,ey-ew*H/2+ew*(d>0?a:0)*1+ew*(d<0?b:0));c.lineTo(ex+ew/2,ey-ew*H/2+ew*(d<0?a:0)+ew*(d>0?b:0));c.lineTo(ex+ew/2,ey+ew*H/2);c.lineTo(ex-ew/2,ey+ew*H/2);c.fill()}}
 c.lineWidth=s*.07;if(mood==='evil'){c.beginPath();c.moveTo(L-s*.26,-s*.28);for(let i=0;i<=6;i++)c.lineTo(L-s*.26+i*s*.087,-s*(i%2?.2:.3));c.stroke()}else if(mood==='happy'){c.beginPath();c.arc(L,-s*.33,s*.12,.1,Math.PI-.1);c.stroke()}else if(mood==='sad'){c.beginPath();c.arc(L,-s*.17,s*.1,Math.PI+.2,-.2);c.stroke();const u=t*1.3%1;c.fillStyle='#8fe9ff';c.fillRect(-s*.36,-s*.5+u*s*.5,s*.1,s*.12);c.fillRect(s*.27,-s*.5+((u+.5)%1)*s*.5,s*.1,s*.12)}else if(mood==='wide'){c.beginPath();c.arc(L,-s*.24,s*.06,0,7);c.stroke()}
 c.restore()}
// effects
function burst(c,t,t0,x,y,n,cols,sp,life,sz,grav=900){const u=t-t0;if(u<0||u>life)return;for(let i=0;i<n;i++){const a=rnd(i*3.1+t0+1)*6.283,v=sp*(.3+.7*rnd(i*7.7+t0)),z=sz*(.4+.6*rnd(i+t0))*(1-u/life);c.fillStyle=cols[i%cols.length];c.fillRect(x+Math.cos(a)*v*u-z/2,y+Math.sin(a)*v*u+grav*u*u/2-z/2,z,z)}}
function star(c,t,t0,x,y,s){const u=(t-t0)/.2;if(u<0||u>1)return;c.save();c.translate(x,y);c.rotate(t0*7);c.globalAlpha=1-u*u;for(const[k,col]of[[1,'#fff'],[.62,'#ffd63c']]){c.fillStyle=col;c.beginPath();for(let i=0;i<16;i++){const r=(i%2?.35:1)*s*k*(.6+.6*E.o(u))*(1+.3*rnd(i+t0)),a=i/16*6.283;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()}c.restore()}
function ring(c,t,t0,x,y,r,d=.45,col='255,255,255',flat=1){const u=(t-t0)/d;if(u<0||u>1)return;c.strokeStyle=`rgba(${col},${1-u})`;c.lineWidth=16*(1-u)+2;c.beginPath();c.ellipse(x,y,r*E.o(u),r*E.o(u)*flat,0,0,7);c.stroke()}
function dust(c,t,t0,x,y=G,n=8){const u=t-t0;if(u<0||u>.55)return;for(let i=0;i<n;i++){const d=E.o(u/.55)*(60+90*rnd(i+t0));c.fillStyle=`rgba(255,245,230,${.55*(1-u/.55)})`;c.beginPath();c.arc(x+(i%2?1:-1)*d,y-6-rnd(i*3+t0)*60*u,(8+14*rnd(i+5))*(.5+u),0,7);c.fill()}}
function mark(c,t,t0,s,x,y){const u=t-t0;if(u<0||u>.8)return;const k=E.b(clamp(u/.18))*clamp((.8-u)*8);if(k<=.02)return;if(s==='idea'||s==='heart'){c.save();c.translate(x,y);c.scale(k,k);if(s==='idea'){c.shadowColor='#ffe066';c.shadowBlur=40;c.fillStyle='#ffe066';c.beginPath();c.arc(0,0,24,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#dfe3f5';c.fillRect(-10,21,20,14)}else heart(c,0,-u*40,7);c.restore()}else otxt(c,s,x,y,72*k,s==='?'?'#fff':'#ff4d5e')}
const HEART=['0110110','1111111','1111111','0111110','0011100','0001000'];
function heart(c,x,y,z,on=1){for(const[o,col]of[[1,INK],[0,on?'#ff3d63':'#3a3550']])HEART.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1'){c.fillStyle=col;const p=o*z*.6;c.fillRect(x+(i-3.5)*z-p,y+(j-3)*z-p,z+2*p+.5,z+2*p+.5)}}));if(on){c.fillStyle='#ffd0da';c.fillRect(x-2.5*z,y-2*z,z,z)}}
function bolt(c,x,y,s,a=1){c.save();c.translate(x,y);c.scale(a*s,s);c.fillStyle='#ffe066';c.strokeStyle='#7a4a00';c.lineWidth=.16;c.beginPath();c.moveTo(.25,-1);c.lineTo(-.6,.18);c.lineTo(-.05,.18);c.lineTo(-.25,1);c.lineTo(.6,-.18);c.lineTo(.05,-.18);c.closePath();c.stroke();c.fill();c.restore()}
// home-screen icons and wallpaper, same look as episode 1
const ICOL={mail:['#4aa8ff','#2362ee'],map:['#4fe39a','#1f9d63'],sun:['#6fc9ff','#3b7de8'],game:['#b277ff','#7a3df0'],music:['#ff6f91','#e9305f'],camera:['#8b97bd','#4a5478']};
function icon(c,n,x,y,s){c.save();c.translate(x,y);const g=c.createLinearGradient(0,-s/2,0,s/2);g.addColorStop(0,ICOL[n][0]);g.addColorStop(1,ICOL[n][1]);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(-s/2,-s/2+8,s,s,s*.24);c.fill();c.fillStyle=g;c.beginPath();c.roundRect(-s/2,-s/2,s,s,s*.24);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.roundRect(-s/2+5,-s/2+5,s-10,s*.4,s*.2);c.fill();
 c.scale(s/100,s/100);c.fillStyle=c.strokeStyle='#fff';c.lineWidth=7;c.lineJoin=c.lineCap='round';c.beginPath();
 if(n==='mail'){c.roundRect(-30,-21,60,42,6);c.moveTo(-28,-17);c.lineTo(0,6);c.lineTo(28,-17);c.stroke()}
 if(n==='map'){c.arc(0,-8,21,Math.PI*.85,Math.PI*.15);c.lineTo(0,34);c.closePath();c.fill();c.fillStyle='#1f9d63';c.beginPath();c.arc(0,-8,8,0,7);c.fill()}
 if(n==='sun'){c.fillStyle='#ffe066';c.arc(8,-8,18,0,7);c.fill();c.fillStyle='#fff';for(const[a,b,r]of[[-14,12,14],[6,6,17],[22,14,12]]){c.beginPath();c.arc(a,b,r,0,7);c.fill()}c.fillRect(-14,12,36,14)}
 if(n==='game'){c.roundRect(-34,-18,68,38,19);c.fill();c.fillStyle='#7a3df0';c.fillRect(-23,-3,16,6);c.fillRect(-18,-8,6,16);c.beginPath();c.arc(14,5,4.5,0,7);c.arc(23,-4,4.5,0,7);c.fill()}
 if(n==='music'){c.ellipse(-16,22,11,8.5,-.3,0,7);c.fill();c.beginPath();c.ellipse(18,15,11,8.5,-.3,0,7);c.fill();c.lineWidth=6;c.beginPath();c.moveTo(-8,20);c.lineTo(-8,-22);c.lineTo(26,-29);c.lineTo(26,13);c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(-6,-18);c.lineTo(24,-24);c.stroke()}
 if(n==='camera'){c.roundRect(-34,-20,68,46,9);c.fill();c.fillRect(-12,-28,24,12);c.fillStyle='#2b3350';c.beginPath();c.arc(0,3,17,0,7);c.fill();c.fillStyle='#6d7bb0';c.beginPath();c.arc(0,3,10,0,7);c.fill()}
 c.restore()}
function home(c,t,cx){const W=1920;let g=c.createLinearGradient(0,-900,0,0);g.addColorStop(0,'#090522');g.addColorStop(1,'#1b1147');c.fillStyle=g;c.fillRect(-400,-1600,W+800,1602);g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#1b1147');g.addColorStop(.45,'#5a2a86');g.addColorStop(.75,'#e0567f');g.addColorStop(1,'#ffb06b');c.fillStyle=g;c.fillRect(-400,0,W+800,1080);
 for(let i=0;i<170;i++){c.fillStyle=`rgba(255,255,255,${.2+.45*Math.abs(Math.sin(t*1.2+i))})`;const z=1+rnd(i)*2.5;c.fillRect(rnd(i+90)*W,520-rnd(i+200)*1500,z,z)}
 const p=cx-960;c.fillStyle='#ffd9a0';c.beginPath();c.arc(1190+p*.25,505,72,0,7);c.fill();[['#8a3a86',.2,650,90],['#5b2a78',.12,730,80],['#35195a',.05,810,60]].forEach(([col,k,y,a],n)=>{c.fillStyle=col;c.beginPath();c.moveTo(-400,1080);for(let x=-400;x<=W+400;x+=30){const u=(x-p*k)/200+n*3;c.lineTo(x,y+Math.sin(u)*a*.6+Math.sin(u*2.3+n)*a*.4)}c.lineTo(W+400,1080);c.fill()});
 g=c.createLinearGradient(0,G+200,0,G+700);g.addColorStop(0,'#1d1238');g.addColorStop(1,'#0b0618');c.fillStyle=g;c.fillRect(-400,G,W+800,1500);c.fillStyle='#7d5bd6';c.fillRect(-400,G,W+800,6);for(let r=0;r<9;r++){c.fillStyle=`rgba(125,91,214,${.22-r*.02})`;for(let i=-6;i<40;i++)c.fillRect(i*60-20,G+30+r*62+(i&1)*22,34,8)}}
function battery(c,x,y,b,z=1){c.save();c.translate(x,y);c.scale(z,z);c.lineWidth=5;c.strokeStyle=c.fillStyle='#fff';c.beginPath();c.roundRect(-65,-27,130,54,15);c.stroke();c.beginPath();c.roundRect(71,-10,8,20,4);c.fill();c.fillStyle='#3ee07a';c.beginPath();c.roundRect(-58,-20,116*b/100,40,9);c.fill();txt(c,b+'%',0,2,28);c.restore()}
// the antivirus: o = {x, h, host, happy, asleep, ko, hit, tilt, look:[x,y], open}
function guardBot(c,t,o){const x=o.x,h=o.h,y=G-h,ko=o.ko,hit=o.hit||0,fr=o.happy,host=o.host||0;c.save();c.translate(x+(hit>0?Math.sin(t*90)*9*hit:0),y);c.rotate(o.tilt||0);
 const main=fr?'#36d684':host>.5?'#ff3b57':'#4a8dff',S=1.12;c.scale(S,S);
 // thruster
 if(!ko){for(let i=0;i<4;i++){const u=(t*2.6+i/4)%1;c.fillStyle=`rgba(${fr?'90,255,170':host>.5?'255,110,120':'130,190,255'},${.55*(1-u)})`;c.beginPath();c.ellipse(0,142+u*62,30*(1-u*.6),9,0,0,7);c.fill()}}
 const sh=(k,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,-122*k);c.bezierCurveTo(40*k,-96*k,82*k,-92*k,112*k,-94*k);c.bezierCurveTo(116*k,10*k,84*k,90*k,0,136*k);c.bezierCurveTo(-84*k,90*k,-116*k,10*k,-112*k,-94*k);c.bezierCurveTo(-82*k,-92*k,-40*k,-96*k,0,-122*k);c.fill()};
 // floating side plates
 const fl=Math.sin(t*3)*5;for(const d of[-1,1]){c.save();c.translate(d*(142+(ko?-6:fl)),6+(ko?26:0));c.scale(d,1);c.fillStyle='#27304f';c.beginPath();c.moveTo(-10,-62);c.lineTo(24,-40);c.lineTo(20,34);c.lineTo(-14,66);c.closePath();c.fill();c.fillStyle=main;c.fillRect(-2,-30,8,56);c.restore()}
 c.shadowColor='rgba(20,20,60,.4)';c.shadowBlur=26;sh(1,'#27304f');c.shadowBlur=0;sh(.93,hit>.6?'#ffd9df':'#f7f9ff');c.save();c.beginPath();c.rect(0,-140,140,300);c.clip();sh(.93,hit>.6?'#ffc4cd':'#dfe6fa');c.restore();
 c.fillStyle='#161b33';c.beginPath();c.roundRect(-74,-52,148,76,34);c.fill();
 // eye
 const foc=o.look||[x,G],dx=clamp((foc[0]-x)/300,-1,1)*26,dy=clamp((foc[1]-y)/400,-1,1)*9;
 const op=o.asleep?.08:o.open??(t%3.1<.1?.1:1);c.fillStyle=main;c.shadowColor=main;c.shadowBlur=26;if(fr){c.lineWidth=11;c.lineCap='round';c.strokeStyle=main;for(const d of[-1,1]){c.beginPath();c.arc(dx*.6+d*26,-4,13,Math.PI+.15,-.15);c.stroke()}}else{c.beginPath();c.ellipse(dx,-14+dy*.6,25,Math.max(2,25*op),0,0,7);c.fill();c.shadowBlur=0;if(op>.5){c.fillStyle='#fff';c.beginPath();c.arc(dx+3,-18+dy*.6,9,0,7);c.fill();if(host>.5){c.fillStyle='#161b33';c.beginPath();c.moveTo(dx-34,-46);c.lineTo(dx+34,-46);c.lineTo(dx+34,-32);c.lineTo(dx-34,-32+(foc[0]>x?0:0));c.fill()}}}
 c.shadowBlur=0;c.strokeStyle=main;c.lineWidth=11;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(-20,62);c.lineTo(-4,78);c.lineTo(24,46);c.stroke();
 c.restore()}
function day(c,t,cx,hw){const x0=cx-hw-80,x1=cx+hw+80,w=x1-x0;let g=c.createLinearGradient(0,-700,0,G);g.addColorStop(0,'#3b46c9');g.addColorStop(.5,'#6d78f2');g.addColorStop(.85,'#b7a8ff');g.addColorStop(1,'#ffd0ea');c.fillStyle=g;c.fillRect(x0,-1700,w,1700+G);
 c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(cx+260,380,88,0,7);c.fill();c.fillStyle='rgba(255,255,255,.16)';for(const r of[130,185,250]){c.beginPath();c.arc(cx+260,380,r,0,7);c.fill()}
 for(let i=0;i<16;i++){const px=cx-1500+((rnd(i)*3000-cx*(.12+.1*rnd(i+3))+t*14)%3000+3000)%3000,py=520-rnd(i+20)*1300,s=.6+rnd(i+40);c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.roundRect(px-90*s,py,180*s,44*s,22*s);c.roundRect(px-50*s,py-30*s,100*s,60*s,30*s);c.fill()}
 for(const[k,b,col,am,wl]of[[.7,690,'#8f8cf5',120,330],[.45,790,'#7a72e6',90,260]]){c.fillStyle=col;c.beginPath();c.moveTo(x0,G);for(let x=x0;x<=x1+30;x+=30){const u=(x-cx*k)/wl;c.lineTo(x,b-Math.sin(u)*am*.6-Math.sin(u*2.1+1)*am*.3)}c.lineTo(x1,G);c.fill()}
 g=c.createLinearGradient(0,G,0,G+800);g.addColorStop(0,'#f3f5ff');g.addColorStop(.35,'#c9d0fa');g.addColorStop(1,'#7f86d8');c.fillStyle=g;c.fillRect(x0,G,w,1700);c.fillStyle='#fff';c.fillRect(x0,G-4,w,12);c.fillStyle='rgba(90,100,210,.16)';for(let i=Math.floor(x0/120);i*120<x1;i++)for(let r=0;r<9;r++){c.beginPath();c.arc(i*120+(r%2)*60,G+60+r*70,9,0,7);c.fill()}
}
// the owner's finger, tip at (x, y)
function finger(c,x,y,rot=.2){c.save();c.translate(x,y);c.rotate(rot);c.shadowColor='rgba(0,0,20,.55)';c.shadowBlur=60;const g=c.createLinearGradient(-75,0,75,0);g.addColorStop(0,'#1a1440');g.addColorStop(.55,'#3a2f7c');g.addColorStop(1,'#140f33');c.fillStyle=g;c.beginPath();c.roundRect(-74,-1900,148,1912,74);c.fill();c.shadowBlur=0;c.fillStyle='rgba(190,180,255,.3)';c.beginPath();c.roundRect(-44,-112,88,96,40);c.fill();c.strokeStyle='rgba(10,5,40,.5)';c.lineWidth=5;for(const q of[-270,-288]){c.beginPath();c.moveTo(-48,q);c.quadraticCurveTo(0,q+14,48,q);c.stroke()}c.restore()}
// camera keys: [t, x, action width, action height, ease, centre-y]; fits both screen shapes, floor near the bottom
function makeCam(CAM,V,SW,SH){return t=>{let i=CAM.findIndex(q=>q[0]>t);const b=CAM[i<0?CAM.length-1:i],a=CAM[Math.max(0,(i<0?CAM.length:i)-1)],k=a===b?0:E[b[4]||'io'](clamp((t-a[0])/(b[0]-a[0])));
 const v=q=>{const f=V?.65:.8,z=V?Math.min(SW/(q[2]*1.1),f*SH/(q[3]*1.05)):Math.min(SW/(q[2]*1.35),f*SH/(q[3]*1.12));return[q[1],q[5]??G-(f-.5)*SH/z,Math.log(z)]},A=v(a),B=v(b);
 return[lerp(A[0],B[0],k),lerp(A[1],B[1],k),Math.exp(lerp(A[2],B[2],k))]}}
function titleCard(c,t,t0,DUR,SW,SH,name,extra){c.fillStyle=INK;c.fillRect(0,0,SW,SH);const u=t-t0;if(u<0)return;const gl=u<.35||(u>2&&u<2.15),k=Math.max(.01,E.b(clamp(u/.25))),f=Math.floor(t*30),o=gl?26:5;c.save();c.translate(SW/2,SH/2-40);c.scale(k,k);for(const[d,col]of[[-o,PINK],[o,CYAN],[0,'#ffd63c']])txt(c,'VOLT',d+(gl?(rnd(f+d)-.5)*30:0),0,300,col,'center',900);c.restore();
 c.globalAlpha=clamp((u-.6)*4);txt(c,name,SW/2,SH/2+165,56);if(extra)extra(c,u);c.globalAlpha=clamp((u-1.5)*4);txt(c,'TO BE CONTINUED',SW/2,SH/2+260,34,'#8d84b5','center',600);c.globalAlpha=1;if(t>DUR-.5){c.fillStyle=`rgba(0,0,0,${(t-DUR+.5)*2})`;c.fillRect(0,0,SW,SH)}}
module.exports={...X,guardBot,day,finger,makeCam,titleCard,G,PINK,CYAN,INK,ICOL,mix,txt,otxt,line,scarf,makeHero,bit,burst,star,ring,dust,mark,heart,bolt,icon,home,battery};
