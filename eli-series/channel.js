// Draws channel-avatar.png (800x800) and channel-banner.png (2560x1440): run from ep03, node ../channel.js
const fs=require('fs'),Lb=require('./ep02/lib.js'),{D,G,RG,fill}=Lb,{R,T,P,at}=D;
const rays=(a,b)=>{for(let i=0;i<18;i++){const k=i*Math.PI/9;P(`M${a},${b} L${a+Math.cos(k)*3200},${b+Math.sin(k)*3200} L${a+Math.cos(k+.17)*3200},${b+Math.sin(k+.17)*3200}Z`,'rgba(255,255,255,.2)',0)}};
let cv=D.createCanvas(800,800),c=cv.getContext('2d');Lb.setX(c);
fill(G(0,800,'#ff9a3d','#ffe08a'));rays(400,400);D.who('eli',400,350,1.32,{body:'big',mood:'cool',t:1.1,look:[0,0]});
fs.writeFileSync('../channel-avatar.png',cv.toBuffer('image/png'));
cv=D.createCanvas(2560,1440);c=cv.getContext('2d');Lb.setX(c);
const g=c.createLinearGradient(0,0,0,1440);g.addColorStop(0,'#ff8f3d');g.addColorStop(1,'#ffe08a');c.fillStyle=g;c.fillRect(0,0,2560,1440);rays(1280,720);
D.who('eli',690,715,.8,{body:'big',mood:'cool',t:1.1,look:[.6,0]});
for(const [k,a,m] of[['dad',330,'happy'],['walt',2440,'flat'],['junie',2210,'flat']])D.who(k,a,k==='junie'?760:700,.8,{mood:m,t:1.1,look:[a<1280?.5:-.5,0]});
c.fillStyle='#2f7a55';c.fillRect(0,900,2560,540);R(-60,880,2700,60,0,'#3b9468',12);
T('BROKE ELI',1390,650,190,'#ffe21f');T('$12 → RICH.  WEAK → STRONG.',1390,800,60,'#fff');
fs.writeFileSync('../channel-banner.png',cv.toBuffer('image/png'));
