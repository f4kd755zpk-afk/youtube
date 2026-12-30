// Shared stage for all videos: helpers, backgrounds, props and the frame loop.
// Usage in a video folder: const G=require('../lib/stage.js')(__dirname) ; G.run(scenes, options)
const K=require('../characters.js'),fs=require('fs'),{P,tx,ot,shape,ell}=K;
module.exports=dir=>{const C=JSON.parse(fs.readFileSync(dir+'/cues.json'));
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)},lerp=(a,b,k)=>a+(b-a)*k;
let c,T;const BY={};C.lines.forEach(l=>BY[l.id]=l);const L=i=>T-BY[i].s,E=i=>T-BY[i].e;
const pop=(t,x,y,f,d=.4)=>{if(t<=0)return;const k=back(t/d);c.save();c.globalAlpha*=cl(t/.12);c.translate(x,y);c.scale(.5+.5*k,.5+.5*k);c.translate(-x,-y);f();c.restore()};
const src=(s,t)=>{if(t>0){c.save();c.globalAlpha=cl(t/.4);c.fillStyle='rgba(11,37,44,.75)';c.font='28px Mono';const w=c.measureText('Source: '+s).width;c.fillRect(40,1010,w+40,48);tx(c,'Source: '+s,60,1036,28,P.cream,'Mono','left');c.restore()}};
function city(t,cam=0){const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'#0E2A36');g.addColorStop(1,'#1F5A5F');c.fillStyle=g;c.fillRect(0,0,1920,1080);
 ell(c,1600,190,74,74,P.cream,0);ell(c,1572,174,66,66,'#12333e',0);
 for(let l=0;l<2;l++){c.fillStyle=l?'#12404A':'#164B54';for(let i=0;i<16;i++){const w=170,x=((i*w-cam*(l?.35:.15))%(16*w)+16*w)%(16*w)-w,h=220+((i*73+l*50)%5)*60-l*70;c.fillRect(x,880-h,w-12,h);c.save();c.fillStyle='rgba(237,164,55,.55)';for(let a=0;a<3;a++)for(let b=0;b<4;b++)if((i*7+a*3+b*5+l)%4==0)c.fillRect(x+24+a*42,900-h+b*46,20,26);c.restore();c.fillStyle=l?'#12404A':'#164B54'}}
 c.fillStyle='#0B252C';c.fillRect(0,880,1920,200);c.fillStyle='#17404A';c.fillRect(0,880,1920,14);c.fillStyle='rgba(247,236,213,.35)';for(let i=-1;i<9;i++)c.fillRect(((i*260-cam)%2340+2340)%2340-200,985,130,12)}
function bank(x,t){c.save();c.translate(x,0);shape(c,()=>c.rect(-360,470,720,420),'#D9C9A6');for(const d of [-270,-140,140,270]){shape(c,()=>c.rect(d-30,520,60,340),P.cream);shape(c,()=>c.rect(d-44,500,88,28),P.cream);shape(c,()=>c.rect(d-44,846,88,34),P.cream)}
 shape(c,()=>c.rect(-85,590,170,290),'#3A2A2A');shape(c,()=>{c.moveTo(-410,480);c.lineTo(0,270);c.lineTo(410,480);c.closePath()},'#EADBB8');shape(c,()=>c.rect(-400,440,800,56),'#C9B68E');tx(c,'BANK',0,400,82,P.ink);
 const on=Math.sin(t*14)>0;if(on){const g=c.createRadialGradient(0,250,10,0,250,300);g.addColorStop(0,'rgba(226,67,47,.65)');g.addColorStop(1,'rgba(226,67,47,0)');c.fillStyle=g;c.fillRect(-300,-50,600,600)}shape(c,()=>{c.arc(0,262,34,Math.PI,0);c.closePath()},on?'#FF6B55':'#8A2A20');c.restore()}
function rays(a,b,t){c.fillStyle=a;c.fillRect(0,0,1920,1080);c.fillStyle=b;for(let i=0;i<14;i++){const q=i*Math.PI/7+t*.12;c.beginPath();c.moveTo(960,620);c.arc(960,620,1500,q,q+Math.PI/14);c.fill()}}
function rain(t,n){for(let i=0;i<n;i++){const y=((i*197+t*(330+i%5*60))%1300)-110;K.bill(c,(i*283)%1920+Math.sin(t*2+i)*40,y,Math.sin(t*2.4+i)*.9+i,1.25)}}
function sunglasses(x,y,s){c.save();c.translate(x,y);c.scale(s,s);for(const d of [-1,1])shape(c,()=>c.roundRect(d*66-56,-40,112,72,[12,12,34,34]),'#0d0d16',10);c.strokeStyle=P.ink;c.lineWidth=16;c.beginPath();c.moveTo(-14,-24);c.lineTo(14,-24);c.stroke();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=8;for(const d of [-1,1]){c.beginPath();c.moveTo(d*66-30,-20);c.lineTo(d*66-10,10);c.stroke()}c.restore()}
const nm=(n,s,x,y,t,col)=>pop(t,x,y,()=>{c.save();c.translate(x,y);c.rotate(-.04);ot(c,n,0,0,190,col);c.restore();c.fillStyle=P.ink;c.fillRect(x-330,y+120,660,74);tx(c,s,x,y+160,42,P.cream,'Mono')});
const J=s=>T-BY[s].s,wd=(id,k)=>BY[id].s+(BY[id].e-BY[id].s)*k; // wd: rough moment inside a line
const W=id=>k=>T-wd(id,k);
const NIGHT=()=>rays(P.night,'#17464F',T*.4),TEAL=()=>rays('#2C6E73','#347B80',T),MUST=()=>rays(P.must,'#F3B34F',T),GREEN=()=>rays('#3F8F66','#4DA177',T),RED=()=>rays('#A83224','#B73B2B',T),DARK=()=>rays('#2A2A3E','#30304a',T*.2);
const R=(x,y,s,mood,o={})=>K.rocco(c,{x,y,s,t:T,mood,...o}),PN=(x,y,s,mood,o={})=>K.penny(c,{x,y,s,t:T,mood,L:[-215,-300+(o.type?Math.sin(T*16)*7:0)],R:[150,-215],hold:(c,L)=>K.calc(c,L[0]-42,L[1]-52,1,o.txt||'0.05'),...o}),N=(k,x,y,s,o={})=>K.npc(c,k,{x,y,s,t:T,...o});
const ttl=(s,t,y=150,sz=78,col=P.must)=>pop(t,960,y,()=>ot(c,s,960,y,sz,col));
const lab=(s,x,y,sz=44,col=P.cream)=>tx(c,s,x,y,sz,col,'Mono');
const tag=(s,x,y,sz=44,bg=P.ink,col=P.cream)=>{c.font=`${sz}px Mono`;const w=c.measureText(s).width+sz*1.2;c.fillStyle=bg;c.fillRect(x-w/2,y-sz*.85,w,sz*1.7);tx(c,s,x,y+sz*.08,sz,col,'Mono')};
const card=(n,a,col,bg,who)=>t=>{bg();const y=lerp(-900,140,back(t/.45));K.receipt(c,560,y,800,560);tx(c,'LINE '+n,960,y+110,64,P.ink,'Mono');c.fillStyle=P.ink;for(let i=0;i<22;i++)c.fillRect(620+i*31,y+170,18,5);const L=Array.isArray(a)?a:[a];L.forEach((q,i)=>tx(c,q,960,y+(L.length>1?270+i*120:320),q.length>9?84:L.length>1?108:128,col));K.barcode(c,700,y+470,520,54);who(t)};
const stack=(x,y,s=1,col)=>{c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<5;i++)shape(c,()=>c.roundRect(-150+i*3,60-i*24,300,70,8),i%2?P.cash:'#97D3AF',8);shape(c,()=>c.roundRect(-138,-36,300,70,8),P.cash,8);shape(c,()=>c.rect(-24,-38,60,166),col||P.cream,7);tx(c,'$',6,0,44,P.cashD);c.restore()};
function room(w='#28545A',f='#1B3B41'){c.fillStyle=w;c.fillRect(0,0,1920,1080);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<10;i++)c.fillRect(i*210,0,8,860);c.fillStyle=f;c.fillRect(0,860,1920,220);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,850,1920,14)}
function counter(x,y,w){shape(c,()=>c.rect(x,y,w,400),'#7B4B32');shape(c,()=>c.rect(x-20,y-26,w+40,40),'#A56A48');c.fillStyle='rgba(0,0,0,.15)';for(let i=1;i<w/170;i++)c.fillRect(x+i*170,y+40,8,360)}
function note(x,y,s,L,r=-.05){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=30;c.fillStyle='#FFFDF6';c.fillRect(-300,-200,600,400);c.shadowBlur=0;c.fillStyle='#B9D5E6';for(let i=0;i<6;i++)c.fillRect(-300,-130+i*60,600,4);L.forEach((q,i)=>tx(c,q,0,(i-(L.length-1)/2)*92,64,P.ink));c.restore()}
function bars(x,w,n=6,k=1){for(let i=0;i<n;i++)shape(c,()=>c.rect(x+i*(w-34)/(n-1),-1100+1100*k,34,1090),'#A9B1BF',9);shape(c,()=>c.rect(x-40,-1000+1100*k,w+80,40),'#8790A2',9)}
const wall=(a='#16304F')=>{c.fillStyle=a;c.fillRect(0,0,1920,1080);c.fillStyle='rgba(255,255,255,.05)';for(let r=0;r<9;r++)for(let i=0;i<9;i++)c.fillRect(i*240-(r%2)*120+6,r*120+6,228,108)};
const cam=(x,y,s,f=1)=>{c.save();c.translate(x,y);c.scale(s*f,s);c.rotate(Math.sin(T*1.5)*.18);shape(c,()=>c.roundRect(-90,-40,150,80,12),'#C6CCD8');shape(c,()=>c.rect(60,-28,34,56),P.ink);ell(c,-62,-14,9,9,Math.sin(T*8)>0?P.red:'#6b1a12',0);c.restore();c.fillStyle='rgba(226,67,47,.08)';};
function clock(x,y,r,k){ell(c,x,y,r,r,P.cream);c.fillStyle=P.red;c.beginPath();c.moveTo(x,y);c.arc(x,y,r*.82,-Math.PI/2,-Math.PI/2+k*2*Math.PI);c.fill();for(let i=0;i<12;i++){c.save();c.translate(x,y);c.rotate(i*Math.PI/6);c.fillStyle=P.ink;c.fillRect(-4,-r*.92,8,r*.14);c.restore()}ell(c,x,y,r*.08,r*.08,P.ink,0)}
const bar=(x,h,w,col,top,bot,k=1)=>{h*=k;shape(c,()=>c.roundRect(x-w/2,880-h,w,h,[14,14,0,0]),col);if(k>.5)ot(c,top,x,880-h-56,70,P.cream);tag(bot,x,940,38)};
const cross=(x,y,s)=>{c.strokeStyle=P.red;c.lineWidth=26*s;c.lineCap='round';c.beginPath();c.moveTo(x-90*s,y-90*s);c.lineTo(x+90*s,y+90*s);c.moveTo(x+90*s,y-90*s);c.lineTo(x-90*s,y+90*s);c.stroke()};
const tick=(x,y,s)=>{c.strokeStyle=P.cash;c.lineWidth=22*s;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-40*s,y);c.lineTo(x-8*s,y+34*s);c.lineTo(x+50*s,y-40*s);c.stroke()};
const dyed=f=>{const o={...P};Object.assign(P,{fur:'#D9554A',furD:'#B63A32',tan:'#F0A196',mask:'#7A1F22',white:'#FFE3DE'});f();Object.assign(P,o)};
const splat=(x,y,r,n=11)=>{c.fillStyle=P.red;c.beginPath();for(let i=0;i<=n*2;i++){const a=i*Math.PI/n,q=r*(i%2?.62:1+.18*((i*7)%3));c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill();for(let i=0;i<6;i++){const a=i*1.1+x;ell(c,x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.35,r*.12,r*.12,P.red,0)}};
function tracker(x,y,s){c.save();c.translate(x,y);c.scale(s,s);shape(c,()=>c.roundRect(-110,-44,220,88,14),'#2B3A55',9);ell(c,-66,0,16,16,Math.sin(T*9)>0?'#8CFF9E':'#2c6b3a',5);tx(c,'GPS',26,3,50,P.cream);c.restore()}
const waves=(x,y,t)=>{for(let i=0;i<3;i++){const k=(t*.8+i/3)%1;c.strokeStyle=`rgba(140,255,158,${1-k})`;c.lineWidth=10;c.beginPath();c.arc(x,y,60+k*260,0,7);c.stroke()}};
function drawer(x,y,s,n,o={}){c.save();c.translate(x,y);c.scale(s,s);shape(c,()=>c.rect(-420,-150,840,300),'#7B4B32');shape(c,()=>c.rect(-390,-125,780,215),'#3A2620');for(let i=0;i<4;i++){c.fillStyle='#553A30';c.fillRect(-390+i*195,-125,10,215);for(let j=0;j<n;j++)if(!o.skip||i*10+j<o.skip)K.bill(c,-290+i*195,60-j*22,(i+j)%2?.04:-.05,1.35)}shape(c,()=>c.rect(-440,90,880,90),'#A56A48');ell(c,0,135,46,16,P.must,8);c.restore()}
function safe(x,y,s,k){c.save();c.translate(x,y);c.scale(s,s);shape(c,()=>c.roundRect(-230,-230,460,460,26),'#7F8AA0');shape(c,()=>c.roundRect(-185,-185,370,370,16),'#99A4B8');ell(c,0,30,84,84,'#5E687D');c.save();c.translate(0,30);c.rotate(Math.sin(T*2)*.6);for(let i=0;i<3;i++){c.rotate(Math.PI/3);shape(c,()=>c.roundRect(-100,-9,200,18,9),P.cream,6)}c.restore();shape(c,()=>c.roundRect(-105,-160,210,70,10),P.ink,0);tx(c,k,0,-122,50,P.red,'Mono');c.restore()}
const worker=(x,y,s,o={})=>{N('kid',x,y,s,{shirt:'#4C7FA3',tie:P.red,mood:'happy',L:[-60,-190+Math.sin(T*14)*8],R:[60,-190-Math.sin(T*14)*8],...o})};
const desk=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);shape(c,()=>c.roundRect(-80,-150,160,110,10),'#39465F');shape(c,()=>c.rect(-240,-44,480,34),'#A56A48');shape(c,()=>c.rect(-210,-10,40,190),'#7B4B32');shape(c,()=>c.rect(170,-10,40,190),'#7B4B32');c.restore()};
function calRow(x,y,w,n,t,col){const g=16,cw=(w-g*4)/5;for(let r=0;r<4;r++)for(let i=0;i<5;i++){const q=r*5+i;shape(c,()=>c.roundRect(x+i*(cw+g),y+r*116,100,12),P.cream,8);if(q<n&&t>q*.09){c.fillStyle=col;c.beginPath();c.roundRect(x+i*(cw+g)+8,y+r*116+8,cw-16,84,8);c.fill();tx(c,'$',x+i*(cw+g)+cw/2,y+r*116+52,50,P.cream)}}}
const mask5=(x,y,s,mood,o={})=>{c.save();c.translate(x,y);c.scale(s,s);K.roccoHead(c,{t:T+x,mood,...o});c.restore()};
const head=(k,x,y,s,o={})=>{c.save();c.translate(x,y);c.scale(s,s);K.npcHead(c,k,{t:T,...o});c.restore()};
const line=(a,k,x0=260,x1=1660,y=620)=>{shape(c,()=>c.roundRect(x0,y-14,x1-x0,28,14),P.cream,8);c.fillStyle=a;c.beginPath();c.roundRect(x0+5,y-9,Math.max(18,(x1-x0-10)*k),18,9);c.fill()};
const rowR=(l,v,y,t,col=P.ink,x0=510,x1=1410,sz=50)=>{if(t<=0)return;c.save();c.globalAlpha=cl(t/.15);tx(c,l,x0,y,sz,P.ink,'Mono','left');tx(c,v,x1,y,sz,col,'Mono','right');c.restore()};
const paper=(h,x=440,w=1040,y=70)=>K.receipt(c,x,y,w,h);
function bars_small(x,y,w,h){for(let i=0;i<5;i++)shape(c,()=>c.rect(x+40+i*(w-100)/4,y,20,h),'#A9B1BF',7)}

const G={K,P,tx,ot,shape,ell,C,BY,createCanvas:K.createCanvas,use:(ctx,t)=>{c=ctx;T=t},DARK,E,GREEN,J,MUST,N,NIGHT,PN,R,RED,TEAL,W,back,bank,bar,bars,bars_small,calRow,cam,card,city,cl,clock,counter,cross,desk,drawer,dyed,eo,head,io,lab,lerp,line,mask5,nm,note,paper,pop,rain,rays,room,rowR,safe,splat,src,stack,sunglasses,tag,tick,tracker,ttl,wall,waves,wd,worker};
// scenes: {line id: f(seconds since the line started)}; a line without a scene keeps the previous one
G.run=(SC,{hit=[],nowipe=[]}={})=>{const TL=[];C.lines.forEach((l,i)=>{if(SC[l.id])TL.push({at:i?l.s-.12:0,s:l.s,f:SC[l.id],id:l.id})});
 const frame=(ctx,t)=>{G.use(ctx,t);G.onframe&&G.onframe(ctx,t);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=P.night;c.fillRect(0,0,1920,1080);let i=0;TL.forEach((s,j)=>{if(t>=s.at)i=j});const f=t-TL[i].at;c.save();
  const h=hit.map(([id,d])=>t-BY[id].s-d).find(x=>x>0&&x<.35);if(h)c.translate(Math.sin(h*90)*16*(1-h/.35),Math.cos(h*70)*12*(1-h/.35));
  const z=1+.025*io(f/6);c.translate(960,540);c.scale(z,z);c.translate(-960,-540);TL[i].f(t-TL[i].s);c.restore();
  if(i&&!nowipe.includes(TL[i].id)&&f<.2){c.fillStyle=/[a-g]0$/.test(TL[i].id)?P.must:P.red;c.beginPath();const x=lerp(0,2300,f/.2);c.moveTo(x,0);c.lineTo(2400,0);c.lineTo(2400,1080);c.lineTo(x-250,1080);c.fill()}
  const e=C.total-t;if(e<.5){c.fillStyle=`rgba(11,37,44,${1-e/.5})`;c.fillRect(0,0,1920,1080)}};
 return {frame,C,BY,createCanvas:K.createCanvas}};
return G};
