// Draws ../cover-ep03.png (1280x720): node cover.js
const fs=require('fs'),Lb=require('../ep02/lib.js'),S=require('./sets.js'),{D,G,RG,fill}=Lb,{P,E,R,L,T,at,full,hand,C,INK}=D;
const cv=D.createCanvas(1280,720),c=cv.getContext('2d');Lb.setX(c);c.save();c.scale(1280/1920,1280/1920);
fill(G(0,1080,'#ff8f3d','#ffe08a'));for(let i=0;i<18;i++){const a=i*Math.PI/9;P(`M900,430 L${900+Math.cos(a)*2200},${430+Math.sin(a)*2200} L${900+Math.cos(a+.17)*2200},${430+Math.sin(a+.17)*2200}Z`,'rgba(255,255,255,.22)',0)}
fill(RG(1400,420,560,'rgba(255,255,220,.75)','rgba(255,255,220,0)'));
D.who('eli',560,400,1.62,{body:'big',mood:'shock',t:1.1,look:[.85,.05],open:0});
at(1330,470,1.3,.08,()=>S.frog({}));
L([[800,900],[1000,800],[1110,500]],100,C.eli.jacket||'#2f6fd0',14);hand(1118,488,70,C.eli.skin);
for(const [a,b,s] of[[120,760,1.5],[1810,810,1.4],[1010,800,1.2]])S.bag(a,b,s);
R(-60,800,2040,90,12,'#3b9468',16);R(-60,884,2040,300,0,'#2f7a55',16);for(let i=0;i<9;i++)L([[i*240+40,900],[i*240+40,1100]],10,'rgba(0,30,20,.25)',0);
fill(RG(960,480,1300,'rgba(30,8,40,0)','rgba(30,8,40,.35)'));
c.save();c.translate(960,940);c.rotate(-.03);T('IT’S TRASH?!',0,0,235,'#ffe21f');c.restore();
at(1705,430,.95,.08,()=>{R(-185,-80,370,160,24,'#8ed08a',14);T('$10,000',0,6,82,'#fff')});
c.restore();fs.writeFileSync('../cover-ep03.png',cv.toBuffer('image/png'));
