// Draws ../cover-ep02.png (1280x720): node cover.js
const fs=require('fs'),Lb=require('./lib.js'),St=require('./sets.js'),{D,G,RG,fill,safe}=Lb,{P,E,R,L,T,at,INK}=D;
const cv=D.createCanvas(1280,720),c=cv.getContext('2d');Lb.setX(c);c.save();c.scale(1280/1920,1280/1920);
fill(G(0,1080,'#ff9a3d','#ffe08a'));for(let i=0;i<18;i++){const a=i*Math.PI/9;P(`M760,430 L${760+Math.cos(a)*2200},${430+Math.sin(a)*2200} L${760+Math.cos(a+.17)*2200},${430+Math.sin(a+.17)*2200}Z`,'rgba(255,255,255,.22)',0)}
R(-60,-40,2040,96,0,'#59647d',14);
for(let i=0;i<4;i++)L([[470+i*44,50],[470+i*44,170]],16,'#e3c78f',6);
L([[350,250],[536,150],[722,250]],22,'#c8321f',8);St.block(536,150,1.15);St.pulley(1420,70,84);
at(536,500,1.2,-.06,()=>safe(1));
L([[1420,80],[1420,200]],26,'#e3c78f',8);
St.hang(1.1,1420,150,1.32,{p:.22,body:'rip',mood:'shock',g:22,dh:46,look:[-.8,.1],sweat:1,kick:1});
fill(RG(960,480,1300,'rgba(30,8,40,0)','rgba(30,8,40,.35)'));
c.save();c.translate(960,925);c.rotate(-.035);T('TOO HEAVY?',0,0,240,'#ffe21f');c.restore();
c.restore();fs.writeFileSync('../cover-ep02.png',cv.toBuffer('image/png'));
