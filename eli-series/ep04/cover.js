// Draws ../cover-ep04.png (1280x720): node cover.js
const fs=require('fs'),Lb=require('../ep02/lib.js'),K=require('./sets.js'),{D,G,RG,fill}=Lb,{P,E,R,L,T,at,C,INK}=D;
const cv=D.createCanvas(1280,720),c=cv.getContext('2d');Lb.setX(c);c.save();c.scale(1280/1920,1280/1920);
fill(G(0,1080,'#2fb4f0','#d9f6ff'));for(let i=0;i<18;i++){const a=i*Math.PI/9;P(`M1290,430 L${1290+Math.cos(a)*2400},${430+Math.sin(a)*2400} L${1290+Math.cos(a+.17)*2400},${430+Math.sin(a+.17)*2400}Z`,'rgba(255,255,255,.28)',0)}
// the hill
P('M-100,640 L2020,1060 V1200 H-100Z','#5a6074',16);for(let i=0;i<6;i++)at(i*380+60,770+i*75,1,.196,()=>R(-90,-12,180,24,6,'#ffe27a'));
// speed lines
for(const [a,b,d] of[[1610,300,250],[1680,560,200],[1640,760,240]])L([[a,b],[a+d,b-d*.0+d*.1]],16,'#fff',0);
at(1390,1570,1.15,.1,()=>{at(0,-1085,1.2,0,()=>D.who('eli',0,0,1,{body:'big',mood:'shock',t:1.1,look:[-.6,.45],open:0,sweat:1}));K.fw({h:0,sp:1});
 for(const q of[-1,1]){L([[q*300,-610],[q*275,-720],[q*205,-800]],96,C.eli.jacket||'#2f6fd0',13);D.hand(q*190,-808,62,C.eli.skin)}});
// money
for(const [a,b,s,r] of[[1010,150,1,-.5],[950,470,.9,.4],[1800,420,.9,.5],[1080,880,.8,-.3],[860,300,.7,.9],[1060,690,.8,-.2]])K.note1(a,b,s,r);
// the house that is for sale
at(470,1010,1,-.03,()=>{R(-250,-210,500,300,0,'#e9a95f',14);P('M-310,-205 L0,-400 L310,-205Z','#c8432b',14);R(-370,-170,740,170,18,'#fff',15,'#c8321f');T('FOR SALE',0,-80,118,'#e0301e',{st:0})});
c.save();c.translate(440,245);c.rotate(-.05);T('24',0,0,430,'#ffe21f');T('HOURS',20,275,215,'#fff');c.restore();
c.restore();fs.writeFileSync('../cover-ep04.png',cv.toBuffer('image/png'));
