// Draws ../cover-ep06.png (1280x720): node cover.js
const fs=require('fs'),Lb=require('../ep02/lib.js'),V=require('./sets.js'),F=require('./film.js'),{D,G,fill}=Lb,{P,E,R,L,T,at,C,INK}=D;
const cv=D.createCanvas(1280,720),c=cv.getContext('2d');F.frame(c,10);Lb.setX(c);c.save();c.scale(1280/1920,1280/1920);
fill(G(0,1080,'#19a7e8','#c9f1ff'));for(let i=0;i<18;i++){const a=i*Math.PI/9;P(`M1400,560 L${1400+Math.cos(a)*2400},${560+Math.sin(a)*2400} L${1400+Math.cos(a+.17)*2400},${560+Math.sin(a+.17)*2400}Z`,'rgba(255,255,255,.28)',0)}
at(1470,395,1.1,-.1,()=>{L([[0,-470],[0,-900]],16,'#e3c78f',7);V.piano();V.sling()});
at(1440,745,1.3,.03,()=>D.who('eli',0,0,1,{body:'big',mood:'shock',t:1.1,look:[-.1,-.9]}));
['ruth','bo','mov2'].forEach((k,i)=>D.who(k,190+i*330,800-(i===1?40:0),.98,{mood:['strain','strain','happy'][i],t:1,sweat:i<2,look:[.6,-.3]}));
at(880,960,.55,-.1,()=>Lb.sandwich());
c.save();c.translate(530,230);c.rotate(-.05);T("HIRED!",0,0,250,'#ffe21f');c.restore();
c.restore();fs.writeFileSync('../cover-ep06.png',cv.toBuffer('image/png'));
