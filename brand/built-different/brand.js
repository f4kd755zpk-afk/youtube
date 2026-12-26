// node brand.js -> logo.png (800x800), banner.jpg (2560x1440), preview.png. Channel art for "Built Different".
const fs=require('fs'),A=require('../../lib/neo/paint.js'),C=require('../../lib/neo/cast.js');
const {K,WH,Y,P,B,R,PU,G,O,createCanvas,begin,painting,st,L,tx,at,gear,star,disc,ring,rays,robot,rng,doodles}=A;
const start=(w,h)=>{const v=createCanvas(w,h),c=v.getContext('2d');begin(c,1);C.set(c,1.05);return[v,c]};
const grain=(c,w,h)=>{const g=A.grain();c.save();c.globalCompositeOperation='multiply';for(let x=0;x<w;x+=1080){c.drawImage(g,40,40,1000,1840,x,0,1080,Math.max(h,1987))}c.restore()};
// logo: robot head only, bold enough for a 40 px circle
{const bg=painting(71,{base:Y,cols:[Y,O,Y,'#FFE27A',WH],mid:Y,dood:0});const[v,c]=start(1600,1600);c.drawImage(bg[0],0,300,1240,1240,0,0,1600,1600);
 rays(800,830,610,1080,22,62,R,.07);disc(800,840,640,WH,14);ring(800,840,640,34,K);
 robot(800,1290,2.45,{noLegs:1,L:[-300,900],R:[300,900],look:[.25,-.15],mouth:.55,hair:.95});grain(c,1600,1600);
 const o=createCanvas(800,800),x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(v,0,0,800,800);fs.writeFileSync('logo.png',o.toBuffer('image/png'))}
// banner: everything essential sits in the 1546x423 centre that phones show (x 507-2053, y 508-931)
{const bg=painting(74,{cols:[Y,WH,P,B,O],mid:P,dood:0,n:190});const[v,c]=start(2560,1440);c.save();c.translate(2560,0);c.rotate(Math.PI/2);c.drawImage(bg[0],0,0,1240,2180,0,0,1440,2560);c.restore();
 const r=rng(21),sp=[];for(let i=0;i<900&&sp.length<48;i++){const x=50+r()*2460,y=50+r()*1340,s=22+r()*26;if(y>470&&y<970&&x>480&&x<2080)continue;if(sp.every(q=>Math.hypot(q[0]-x,q[1]-y)>125)){sp.push([x,y]);c.globalAlpha=.8;doodles[(r()*doodles.length)|0](x,y,s,r()<.72?K:r()<.5?R:PU)}}c.globalAlpha=1;
 C.ship(250,720,.8,-.12,{crew:1});for(let i=0;i<3;i++)st(Array.from({length:9},(_,j)=>[-20+j*62,850+i*42+Math.sin(j*1.3+i)*14]),16,[WH,'#1F5E90',B][i]);
 C.cat(2300,760,.95,-1.9);disc(2170,520,50,'#8d867c');ring(2170,520,50,13,K);
 gear(1010,220,130,18,.2,K,14,{fill:Y});gear(1218,180,78,11,.1,K,12,{fill:R});star(1480,210,80,R,.1);C.wreath(1690,230,1.05);C.claw(740,130,1.25,.35);L(740,-20,740,130,14,K);
 for(const[x,q]of[[-190,1],[0,2.2],[190,3.4]])C.roman(1280+x,1130-(x?0:26),.52,{panic:1,arm:1,walk:q,lx:0,ly:-12,tilt:x/2400});C.pan(1262,1370,.92);
 robot(690,850,.86,{noLegs:0,look:[.7,0],mouth:.5,L:[-240,330],R:[235,330],hair:.55});
 C.archi(1880,850,.84,{look:[-.6,0],grin:1,L:[-235,400],R:[235,400]});C.shades(1880,850-196*.84,.9,1);
 st([[925,592],[1280,584],[1635,594]],150,K,{cap:'butt',dry:'#3a332d'});tx('BUILT',1280,590,172,WH);
 st([[885,752],[1280,744],[1675,756]],156,R,{cap:'butt',dry:'#ff8a7c'});tx('DIFFERENT',1280,752,168,Y,{ol:K,olw:24,max:735});
 st([[905,877],[1280,872],[1655,879]],78,K,{cap:'butt',dry:0});tx("HISTORY'S ENGINEERS. NO CAP.",1280,876,56,WH,{max:690});
 grain(c,2560,1440);fs.writeFileSync('banner.jpg',v.toBuffer('image/jpeg',92));
 const p=createCanvas(1600,1500),x=p.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1600,1500);x.drawImage(v,0,0,1600,900);x.drawImage(v,507,508,1546,423,20,930,900,246);x.drawImage(v,0,508,2560,423,20,1210,1560,258);
 A.createCanvas;require('@napi-rs/canvas').loadImage('logo.png').then(m=>{let X=960;for(const s of[240,100,48]){x.save();x.beginPath();x.arc(X+s/2,930+120,s/2,0,7);x.clip();x.drawImage(m,X,930+120-s/2,s,s);x.restore();X+=s+30}fs.writeFileSync('/tmp/claude-0/s/499089593106/scratchpad/preview.png',p.toBuffer('image/png'))})}
