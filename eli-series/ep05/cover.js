// Draws ../cover-ep05.png (1280x720): node cover.js
const fs=require('fs'),Lb=require('../ep02/lib.js'),V=require('./sets.js'),{D,G,fill}=Lb,{P,E,R,L,T,at,C,INK}=D;
const cv=D.createCanvas(1280,720),c=cv.getContext('2d');Lb.setX(c);c.save();c.scale(1280/1920,1280/1920);
fill(G(0,1080,'#19a7e8','#c9f1ff'));for(let i=0;i<18;i++){const a=i*Math.PI/9;P(`M1300,520 L${1300+Math.cos(a)*2400},${520+Math.sin(a)*2400} L${1300+Math.cos(a+.17)*2400},${520+Math.sin(a+.17)*2400}Z`,'rgba(255,255,255,.28)',0)}

at(1850,255,1.08,-Math.PI/2-.06,()=>V.statue());
for(const q of[-1,1]){L([[1410+q*200,1120],[1410+q*330,860],[1410+q*255,500]],104,C.eli.skin,14)}
at(1410,760,1.3,-.03,()=>D.who('eli',0,0,1,{body:'gray',mood:'strain',t:1.1,look:[-.1,-.8],sweat:1}));
for(const q of[-1,1]){D.hand(1410+q*250,490,68,C.eli.skin)}
c.save();c.translate(470,290);c.rotate(-.05);T("YOU'RE",0,0,190,'#fff');T('DONE',10,225,265,'#ffe21f');c.restore();
at(440,850,1,-.04,()=>{R(-300,-95,600,190,18,'#fff',15,'#c8321f');T('600 LB',0,6,140,'#e0301e',{st:0})});
c.restore();fs.writeFileSync('../cover-ep05.png',cv.toBuffer('image/png'));
