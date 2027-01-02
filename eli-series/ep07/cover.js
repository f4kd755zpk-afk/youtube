// Draws ../cover-ep07.png (1280x720): node cover.js
const fs=require('fs'),Lb=require('../ep02/lib.js'),V=require('./sets.js'),F=require('./film.js'),{D,G,fill}=Lb,{P,E,R,L,T,at,C,INK}=D;
const cv=D.createCanvas(1280,720),c=cv.getContext('2d');F.frame(c,10);Lb.setX(c);c.save();c.scale(1280/1920,1280/1920);
fill(G(0,1080,'#ff9a1f','#ffe98a'));for(let i=0;i<18;i++){const a=i*Math.PI/9;P(`M560,640 L${560+Math.cos(a)*2400},${640+Math.sin(a)*2400} L${560+Math.cos(a+.17)*2400},${640+Math.sin(a+.17)*2400}Z`,'rgba(255,255,255,.3)',0)}
at(690,680,1.22,-.03,()=>V.safe({v:.75,in:()=>at(75,135,1.4,0,()=>V.half())}));
at(1455,745,1.8,.03,()=>D.who('eli',0,0,1,{body:'big',mood:'shock',t:1.1,look:[-.9,.3]}));
c.save();c.translate(700,160);c.rotate(-.04);T("HE TOOK IT",0,0,205,'#ffe21f');c.restore();
c.restore();fs.writeFileSync('../cover-ep07.png',cv.toBuffer('image/png'));
