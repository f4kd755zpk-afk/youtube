// node film.js sheet | node film.js still T out.png | node film.js A B out.mp4 (frames, 30 fps)
const fs=require('fs'),{spawn}=require('child_process'),A=require('../../lib/neo/paint.js');
const {W,H,BW,BH,TAU,K,WH,Y,P,B,R,PU,G,O,N,createCanvas,rng,cl,lerp,eo,io,back,begin,st,L,poly,box,circ,ring,disc,scr,drip,tx,at,gear,star,amph,robot,lump,rays,resample}=A;
const J=JSON.parse(fs.readFileSync(__dirname+'/build/cues.json')),S=J.scenes;S.forEach((s,i)=>s.end=S[i+1]?.cut??J.total);
let c,T,t,sc;const C=i=>T-sc.ch[i][0],talk=()=>T>sc.s&&T<sc.e;
const PAL={hook:{},sea:{base:'#2C7FB0',cols:['#1F5E90',B,'#2C7FB0','#143F6B',WH],mid:'#3C93C2',n:170},loot:{cols:[Y,O,P,WH],mid:WH},crack:{base:Y,cols:[Y,O,Y,R,WH],mid:Y},xray:{base:K,cols:['#0c1a2b','#17324e',K,'#1d1a18'],mid:'#0d1420',ink:'#7fa9c4'},sky:{cols:[P,Y,WH,B],mid:P},eclipse:{base:N,cols:[N,'#2a2358','#0b1226','#3a1c4c'],mid:N,ink:'#c9b98f'},gone:{cols:[O,Y,P,B],mid:P},years:{base:WH,cols:[WH,P,'#EFE6D6','#DCE8EC'],mid:WH,dood:18},missing:{cols:[B,WH,P,Y],mid:WH},who:{base:R,cols:[R,'#A81912',O,R,P],mid:'#E5483B'},end:{base:'#0B2340',cols:['#0B2340','#123A5E','#06121F','#1B5276'],mid:'#0B2340',ink:'#6fb0cf'}};
const bgs={};const bg=(px=0,py=0,id=sc.id,b)=>{bgs[id]??=A.painting(Object.keys(PAL).indexOf(id)+3,PAL[id]);c.drawImage(bgs[id][b??(Math.floor(T*4)%2)],-(BW-W)/2+cl(px,-78,78),-(BH-H)/2+cl(py,-128,128))};
const pop=(k,x,y,f,rot=0)=>{if(k>0)at(x,y,back(k/.3),rot*(1+(1-cl(k/.3))*3),()=>f())};
const gt=(k,f)=>{if(k>0)f(k)};
const bub=(x,y0,n,sd)=>{const r=rng(sd);for(let i=0;i<n;i++){const y=y0-((T*(120+r()*90)+r()*900)%900);ring(x+Math.sin(T*2+i)*22+(r()-.5)*90,y,7+r()*14,4,WH)}};
function machine(x,y,s,a,o={}){at(x,y,s,0,()=>{const q=box(-230,-310,460,620);poly(q,'#8A4F22',6);for(let i=0;i<7;i++)L(-215+i*70,-300,-212+i*70,300,26,i%2?'#A8652E':'#7A421A');st([...q,q[0]],20,K);
 disc(0,-90,186,Y);ring(0,-90,186,14,K);ring(0,-90,140,7,K);for(let i=0;i<24;i++){const b=i/24*TAU;L(Math.cos(b)*146,-90+Math.sin(b)*146,Math.cos(b)*(i%6?164:178),-90+Math.sin(b)*(i%6?164:178),i%6?5:9,i%6?K:R)}
 gear(0,-90,92,16,a*.5,K,8);L(0,-90,Math.cos(a)*150,-90+Math.sin(a)*150,12,R);disc(Math.cos(a)*120,-90+Math.sin(a)*120,20,O);L(0,-90,Math.cos(a*2.6)*110,-90+Math.sin(a*2.6)*110,10,K);disc(Math.cos(a*2.6)*108,-90+Math.sin(a*2.6)*108,17,WH);disc(0,-90,18,K);
 for(const d of[-1,1]){disc(d*100,205,66,WH);ring(d*100,205,66,10,K);L(d*100,205,d*100+Math.cos(a*d*1.3)*50,205+Math.sin(a*d*1.3)*50,9,R)}
 if(!o.nocrank){const cx=250,cy=-20,hx=cx+70+Math.cos(a*3)*20,hy=cy+Math.sin(a*3)*80;L(225,cy,cx+40,cy,22,K);L(cx+40,cy,hx,hy,20,K);disc(hx,hy,24,R)}})}
const TRAIN=[[0,40,205,28,1],[232,-128,92,13,-28/13],[-205,-155,78,11,-28/11],[-240,170,88,12,-28/12],[222,205,72,10,-2.8],[20,-245,70,10,-2.8],[30,322,66,9,-3.1]];
const train=(a,col,w,f)=>TRAIN.forEach(([x,y,r,n,k],i)=>{const o=f?.(i)||{};if(!o.skip)gear(x,y,r,n,a*k+i*.13,o.col||col,o.w||w,o)});
const V={
hook(){bg(T*12-30,T*8);const hit=C(1)>.35;const k=cl((C(1)-.35)/.3);
 if(hit)rays(540,650,300,300+k*330,18,26,Y,T*.25);
 robot(540,1130,1,{look:[Math.sin(T*3)*.25,-.95],mouth:hit?.7:.05,eye:hit?1.12:1,hair:.6,L:[-228,-440],R:[228,-440],bend:120,elb:20,panel:hit?'gears':'',g:T*2});
 lump(540,640+Math.sin(T*2.2)*8,1.08,{rot:Math.sin(T*1.7)*.05,ghost:hit?.95:0,g:T*1.3});
 pop(T+.3,540,240,()=>{tx('ROCK?',0,0,190,K,{ol:WH});if(hit){L(-300,20,-300+600*k,-10,34,R);if(k>=1)L(290,-50,-280,46,26,R)}},-.05);
 gt(C(1)-1.3,q=>pop(q,540,395,()=>tx('COMPUTER',0,0,150,R,{ol:WH}),.03))},
sea(){bg(0,-100+t*45);const s=t*46;
 at(540,0,1,Math.sin(T*1.5)*.02,()=>{poly([[-250,310-s],[250,300-s],[180,400-s],[-190,405-s]],R,8);st([[-250,310-s],[250,300-s],[180,400-s],[-190,405-s],[-250,310-s]],18,K);L(0,300-s,0,150-s,18,K);scr(-150,325-s,300,50,K,5,6);poly([[12,155-s],[150,230-s],[12,290-s]],WH);st([[12,155-s],[150,230-s],[12,290-s],[12,155-s]],10,K)});
 for(let i=0;i<3;i++)st(Array.from({length:19},(_,j)=>[j*62-20,390-s+i*24+Math.sin(j*1.2+T*3+i)*12]),10-i*2,i%2?B:WH);
 const up=1560-s;c.save();poly([[60,up-250],[180,up-60],[420,up+30],[800,up+20],[1010,up-300],[960,up+140],[90,up+140]],'#3b2615',10);for(let i=0;i<9;i++)st([[150+i*98,up+90],[140+i*100,up-60-Math.abs(i-4)*24],[125+i*105,up-150-Math.abs(i-4)*34]],20,K);st([[60,up-250],[180,up-60],[420,up+30],[800,up+20],[1010,up-300]],26,K);c.restore();
 amph(330,up-110,1,K,.5,O);amph(640,up-90,1.15,K,-.3,'#C9632A');amph(480,up-60,.8,K,1.3,Y);
 at(540+Math.sin(T*1.3)*40,560+eo(t/3.6)*380,1.15,Math.sin(T*2)*.09,()=>{st([[0,-120],[-60,-420],[-20,-900]],9,Y,{dry:0});const f=Math.sin(T*7)*24;st([[-26,130],[-50,210],[-40+f,290]],30,K);st([[26,130],[52,210],[44-f,290]],30,K);poly(box(-62,-30,124,170),K,8);scr(-44,0,90,110,WH,5,8);st([[-55,0],[-130,50+f],[-170,120+f]],26,K);st([[55,0],[125,60-f],[165,135-f]],26,K);A.hand(-170,120+f,2,.8);A.hand(165,135-f,1.1,.8);disc(0,-90,78,O);ring(0,-90,78,14,K);disc(0,-90,46,B);ring(0,-90,46,11,K);disc(-16,-94,8,K);disc(16,-94,8,K);disc(-60,-140,10,Y);disc(60,-140,10,Y)});
 bub(620,820,7,4);
 for(const[x,y,d,k]of[[200,760,1,R],[880,1010,-1,Y],[170,1080,1,WH]]){const X=x+Math.sin(T*.9+y)*60;st([[X-46*d,y-22],[X,y+20],[X+50*d,y],[X,y-22],[X-46*d,y+24],[X-46*d,y-22]],9,k)}
 if(t<2.6)pop(t-.02,540,300,()=>tx('1901',0,0,270,Y,{ol:K}),-.05)},
loot(){bg(30-t*14,20);
 pop(C(0)-.5,300,500,()=>{poly([[-120,130],[-150,220],[150,220],[110,120],[50,90],[90,60],[120,10],[150,-20],[118,-60],[110,-140],[40,-210],[-70,-205],[-135,-130],[-120,-20],[-50,80]],WH);st([[-120,130],[-150,220],[150,220],[110,120],[50,90],[90,60],[120,10],[150,-20],[118,-60],[110,-140],[40,-210],[-70,-205],[-135,-130],[-120,-20],[-50,80],[-120,130]],17,K);for(let i=0;i<6;i++)ring(-105+i*36,-165-Math.sin(i/5*3.1)*28,20,8,K);L(58,-70,108,-66,9,K);disc(82,-48,10,K);st([[60,30],[95,26]],9,R);scr(-90,-90,90,120,B,5,8);L(-140,190,140,185,10,R)},-.04);
 pop(C(1)-.05,790,520,()=>{ring(0,0,135,16,K,{ry:160});for(let i=0;i<13;i++){const a=.3+i/12*2.54;disc(Math.cos(a)*138,Math.sin(a)*162,i==6?46:23,i==6?R:i%2?Y:B);ring(Math.cos(a)*138,Math.sin(a)*162,i==6?46:23,8,K)}},.05);
 gt(C(2)-.1,q=>{const f=eo(q/.32),y=lerp(-300,1020,f*f);if(q>.32)rays(540,1040,330,430+Math.sin(T*9)*12,16,14,R);lump(540,y,1.06,{rot:lerp(-.6,.04,f)});if(q>.9){pop(q-.9,235,830,()=>tx('?',0,0,210,R,{ol:WH}),-.2);pop(q-1.1,870,850,()=>tx('?',0,0,170,PU,{ol:WH}),.2)}})},
crack(){const op=eo((C(1)-.15)/.45),k=cl((T-sc.s-.75)/.75),sh=k>0&&!op?(Math.sin(T*70)*9):0;bg(0,-30);
 if(op){rays(540,800,150,260+op*430,22,34,WH,T*.3);rays(540,800,150,200+op*340,14,18,R,-T*.2)}
 lump(540+sh,800,1.42,{k:k,open:op,rot:sh*.002});
 if(op){at(540,800,back((C(1)-.15)/.4),0,()=>{gear(0,0,215,24,T*1.1,K,17,{fill:O})})}
 pop(t-.1,540,300,()=>tx('1902',0,0,210,K,{ol:WH}),.04)},
xray(){bg(0,t*14-30);const a=T*.9,sy=lerp(330,1330,cl((t-.1)/1.9)),bx=box(150,350,780,930);
 c.save();c.beginPath();c.rect(0,0,W,sy);c.clip();at(540,810,1.13,0,()=>train(a,'#CFEFFF',9,i=>({col:i==0?WH:i%3==1?Y:'#A8DDF5'})));c.restore();
 if(sy<1325){for(const[w,al]of[[90,.15],[40,.3],[12,1]]){c.save();c.globalAlpha=al;L(60,sy,1020,sy,w,'#8FE3FF',{dry:0,j:2});c.restore()}}
 const nn=Math.round(lerp(1,30,cl(C(0)/1.55)));pop(t,540,215,()=>tx(nn+' GEARS',0,0,165,Y,{ol:K}),-.03);
 gt(C(1)-.05,q=>{const p=resample([...bx,bx[0]],20);st(p.slice(0,Math.max(2,p.length*eo(q/.8)|0)),20,R)});
 gt(C(2),q=>{const g=eo(q/.4);const X=490*g;L(540-X*.8,1335,540+X*.8,1335,10,WH);if(g>.9){st([[185,1310],[148,1335],[185,1360]],10,WH);st([[895,1310],[932,1335],[895,1360]],10,WH)}})},
sky(){const a=-1.2+Math.max(0,C(0))*1.55;bg(0,0);
 const q=eo((C(1)+.15)/.5);if(q>0){c.save();c.globalAlpha=q;poly([[40,120],[1040,100],[1060,560],[30,590]],N,30);for(let i=0;i<6;i++)L(60,150+i*78,1030,140+i*80,64,i%2?'#1b3566':N);const r=rng(9);for(let i=0;i<26;i++)star(70+r()*940,130+r()*420,8+r()*14,i%4?WH:Y,T*.4+i);c.restore();
  const z=(T-sc.ch[2][0]),su=z>0&&z<.62?1.35:1,mo=z>.62?1.45:1;const sx=540-Math.cos(a*.62+.9)*390,sY=590-Math.sin(cl(a*.62+.9,0,3.1))*330;
  at(280+Math.sin(a*.5)*60,330-Math.sin(a*.7)*30,q*su,0,()=>{rays(0,0,98,150,14,14,O,a*.4);disc(0,0,88,Y);ring(0,0,86,13,K);scr(-50,-40,100,80,O,7,7)});
  at(800-Math.sin(a*.6)*50,330+Math.cos(a*.8)*40,q*mo,-.3,()=>{poly([...circ(0,0,86,86,.9,5.4,20),...circ(38,0,62,66,5.1,1.2,14)],WH);st([...circ(0,0,86,86,.9,5.4,20),...circ(38,0,62,66,5.1,1.2,14)],10,B)})}
 machine(420,930,.98,a);const cx=665,cy=910,hx=cx+69+Math.cos(a*3)*20,hy=cy+Math.sin(a*3)*78;
 robot(880,1090,.62,{look:[-.4,q>.3?-.9:.2],mouth:q>.3?.6:.1,L:[(hx-880)/.62,(hy-1090)/.62],R:q>.5?[250,-260]:[230,380],bend:60,hair:1,panel:'gears',g:a})},
eclipse(){const k=io((t-.1)/1.75),X=lerp(1010,540,k),tot=cl((k-.9)/.1);bg(0,-20+t*10);
 c.save();c.globalAlpha=1-k;c.fillStyle='#5AA9D6';c.fillRect(0,0,W,H);c.restore();
 rays(540,640,300,lerp(560,470,k)+Math.sin(T*8)*14,26,lerp(30,16,k),tot?WH:Y,T*.12);if(tot)rays(540,640,290,620,17,9,O,-T*.15);
 disc(540,640,272,Y,8);scr(350,470,380,330,O,14,12,.8);ring(540,640,272,18,O);
 disc(X,640-(1-k)*90,268,'#0a0908',6);c.save();c.globalAlpha=.55;scr(X-150,500-(1-k)*90,300,260,'#3b3550',7,14);c.restore();
 if(tot)star(735,455,60+Math.sin(T*14)*14,WH,T*.5);
 robot(540,1330,.78,{look:[0,-1],oh:k>.75,mouth:.3,eye:1.1+.12*tot,L:[-300,-120],R:[300,-120],hair:1+.5*tot,noLegs:0,panel:'gears',g:T})},
gone(){bg(0,0);const dr=Math.max(0,t-.3);robot(300,1000,.68,{look:[.9,-.1],oh:t>.6,L:[-220,360],R:[330,60+Math.sin(T*9)*30],hair:.8});machine(690,820,.95,2.2,{nocrank:1});
 const cv=[[-60,330,1140,360],[1140,520,-60,560],[-60,720,1140,700],[1140,880,-60,910],[-60,1080,1140,1060],[1140,1250,-60,1280],[-60,150,1140,130],[1140,1450,-60,1480],[-60,1640,1140,1660],[1140,1830,-60,1850],[-60,10,1140,20]];
 cv.forEach(([x,y,X,Yy],i)=>{const k=eo((dr-i*.11)/.34);if(k>0)st([[x,y],[lerp(x,X,k*.5),y+14],[lerp(x,X,k),lerp(y,Yy,k)]],215,i%4==3?P:WH,{cap:'butt',dry:'#d8ccbc',r:rng(i+40)})});
 gt(dr-1.25,q=>pop(q,540,800,()=>{tx('GONE',0,0,300,K)},-.06))},
years(){const d=T-sc.s,p=cl(d/3.2),e=io(p),wx=e*2300;bg(60-e*120,0);
 const gy=1290;st([[-30,gy],[300,gy+8],[800,gy-6],[1110,gy]],20,K);
 for(let i=0;i<14;i++){const x=120+i*200-wx*.9;if(x>-120&&x<1200){const n=i;for(let j=0;j<4;j++)L(x+j*22,gy+38,x+j*22-4,gy+100,9,K);L(x-18,gy+92,x+86,gy+46,9,R)}}
 const tw=(x,s)=>at(x,gy,s,0,()=>{poly(box(-120,-560,240,560),'#B9A48C',6);scr(-90,-250,180,230,K,6,10,.6);st([...box(-120,-560,240,560),[-120,-560]],18,K);poly([[-150,-555],[0,-780],[150,-560]],R);st([[-150,-555],[0,-780],[150,-560],[-150,-555]],16,K);disc(0,-420,92,WH);ring(0,-420,92,14,K);for(let i=0;i<12;i++)L(Math.cos(i/12*TAU)*70,-420+Math.sin(i/12*TAU)*70,Math.cos(i/12*TAU)*82,-420+Math.sin(i/12*TAU)*82,7,K);L(0,-420,Math.cos(T*4)*62,-420+Math.sin(T*4)*62,10,R);L(0,-420,Math.cos(T*.7)*42,-420+Math.sin(T*.7)*42,12,K);poly(box(-34,-110,68,110),K)});
 tw(3080-wx,1);
 [[560,'skull'],[1100],[1650],[2150]].forEach(([x],i)=>{const X=x-wx*.95+300;if(X>-150&&X<1250){at(X,gy-90,.9,0,()=>{L(-46,90,-46,-90-i*14,26,'#cbbfae',{dry:K});L(46,90,46,i%2?-20:-70,26,'#cbbfae',{dry:K});if(!(i%2))L(-75,-100,75,-85,24,'#cbbfae',{dry:K})})}});
 const w=p<1&&d>0?T*11:null;robot(330,gy-545,.62,{walk:w??undefined,look:[.8,p>.85?-.5:0],oh:p>.95,mouth:0,L:[-190,330+Math.sin(T*11)*50],R:[200,330-Math.sin(T*11)*50],hair:1+e*.9,tilt:.03+Math.sin(T*11)*.03*(p<1)});
 // beard of rust
 if(e>.12)at(330,gy-545,.62,0,()=>{for(let i=0;i<11;i++)st([[-100+i*20,-20],[-96+i*19+Math.sin(T*6+i)*8,60*e+20],[-80+i*16+Math.sin(T*6+i)*14,330*e*(1-Math.abs(i-5)*.09)]],13,i%2?'#cfc6b8':'#f3ece0',{dry:K})});
 tx(p>=1?'1,000+':String(Math.round(e*100)*10).replace(/^(\d)(\d{3})$/,'$1,$2'),540,300,250,R,{ol:WH});tx('YEARS OF NOTHING',540,470,88,K,{max:900})},
missing(){bg(20,t*12);const bx=box(130,330,820,960);poly(bx,'#E9DCC6',8);st([...bx,bx[0]],20,K);const k=i=>C(0)-i*.12;
 at(540,810,1.13,0,()=>{TRAIN.forEach(([x,y,r,n,q],i)=>{const solid=i<2||i==5;if(solid)gear(x,y,r,n,T*.4*q+i*.13,K,i?9:13,{fill:i?'#7DBE98':G});else pop(k(i)-.15,x,y,()=>{gear(0,0,r,n,0,R,7,{dash:1});tx('?',0,0,r*1.35,R)})})
 ;[[150,-335,52],[-90,-330,50],[-290,20,58],[300,45,58],[-120,300,54],[140,330,50]].forEach(([x,y,r],i)=>pop(k(i+3)-.15,x,y,()=>{gear(0,0,r,9,0,PU,6,{dash:1});tx('?',0,0,r*1.2,PU)}))});
 pop(t-.05,540,215,()=>tx('MISSING',0,0,185,R,{ol:WH}),-.03)},
who(){bg(-20,20-t*10);at(540,820,1.12,Math.sin(T*1.6)*.015,()=>{
  poly([[-330,470],[-290,190],[-120,100],[120,100],[290,190],[340,470]],WH,12);for(let i=0;i<7;i++)st([[-250+i*84,190],[-270+i*88,330],[-280+i*94,470]],13,i%2?B:K);st([[-330,470],[-290,190],[-120,100],[120,100],[290,190],[340,470]],24,K);
  L(0,0,0,130,90,K);poly([[-150,-230],[-90,-310],[70,-315],[155,-235],[160,-30],[90,70],[-80,75],[-150,-40]],K,14);for(let i=0;i<9;i++)ring(-140+i*35,-265-Math.sin(i/8*3.14)*50,30,10,K);
  scr(-135,-230,270,260,WH,12,17,1);scr(-120,-200,240,220,Y,8,12,.9);scr(-110,-170,220,170,R,7,9,.9)});
 at(860,1130,1,0,()=>gear(0,0,115,15,T*.8,K,13,{fill:Y}));
 [['ARCHIMEDES',300,330,-.07],['HIPPARCHUS',760,430,.06],['POSIDONIUS',330,1190,.05]].forEach(([s,x,y,r],i)=>pop(C(0)-.1-i*.28,x,y,()=>{tx(s,0,0,78,K,{ol:P});const q=eo((C(1)-.1-i*.1)/.2);if(q>0)L(-250,8,-250+500*q,-8,17,WH)},r));
 gt(C(1)-.15,q=>pop(q,540,740,()=>tx('?',0,0,480,Y,{ol:K,olw:46}),.04))},
end(){const d=t,k=io(d/2.9);bg(0,-110+k*220);const ry=lerp(150,560,k),y0=lerp(1560,1230,k);
 c.save();c.globalAlpha=.24;poly([[500,ry-120],[580,ry-120],[960,1500],[120,1500]],Y,10);c.globalAlpha=.2;poly([[520,ry-120],[560,ry-120],[760,1500],[330,1500]],WH,10);c.restore();
 poly([[-20,y0+110],[250,y0+60],[540,y0+90],[830,y0+50],[1100,y0+110],[1100,1960],[-20,1960]],'#1d3a3c',14);for(let i=0;i<5;i++)st([[-20,y0+150+i*90],[540,y0+120+i*90],[1100,y0+150+i*90]],40,i%2?'#27504c':'#122a33');
 const g=cl((d-.9)/.5);[[230,60,.42,.3],[860,40,.46,-.3],[560,10,.75,0]].forEach(([x,y,s,r],i)=>lump(x,y0+y,s,{rot:r,ghost:g*(.7+.3*Math.sin(T*7+i*2)),g:T*1.2+i}));
 amph(400,y0+120,.7,K,1.2,O);
 robot(540+Math.sin(T*1.6)*20,ry,.66,{tilt:Math.sin(T*1.8)*.06,look:[0,1],oh:g>.5,mouth:.2,eye:1.15,L:[-290,-40+Math.sin(T*5)*70],R:[290,-40+Math.cos(T*5)*70],walk:T*3,panel:'gears',g:T*2,hair:1.35});bub(700,ry+100,8,8)}};
const at_=n=>S.find(s=>s.id==n);
require('../../lib/neo/player.js')({S,total:J.total,draw:(x,TT,tt,q)=>{c=x;T=TT;t=tt;sc=q;V[q.id]()},noWipe:['years'],hits:[S[0].ch[1][0]+.35,at_('loot').ch[2][0]+.2,at_('crack').ch[1][0]+.15,at_('who').ch[1][0]-.1]});
