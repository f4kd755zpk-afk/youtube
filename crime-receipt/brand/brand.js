const K=require('../characters.js'),fs=require('fs'),{P}=K;const save=(cv,n)=>fs.writeFileSync(__dirname+'/'+n,cv.toBuffer('image/png'));
{ // character sheet
 const cv=K.createCanvas(1920,1080),c=cv.getContext('2d');c.fillStyle=P.night;c.fillRect(0,0,1920,1080);c.fillStyle=P.deep;c.fillRect(0,900,1920,180);
 K.rocco(c,{x:400,y:950,s:1.2,mood:'smug',L:[-165,-250],R:[150,-150],behind:()=>K.bag(c,-215,-330,1.05)});K.penny(c,{x:1540,y:950,s:1.15,mood:'smug',L:[-205,-290],R:[150,-215],hold:(c,L)=>K.calc(c,L[0]-45,L[1]-60,1)});
 K.ot(c,'ROCCO',400,1022,64,P.red);K.ot(c,'PENNY',1540,1022,64,P.must);
 [['shock',740],['sad',910],['happy',1080]].forEach(([m,x],i)=>{c.save();c.translate(x,260);c.scale(.39,.39);K.roccoHead(c,{mood:m,look:[0,0]});c.restore();c.save();c.translate(x,480);c.scale(.39,.39);K.pennyHead(c,{mood:m,look:[0,0]});c.restore()});save(cv,'characters.png')}
{ // avatar 800
 const cv=K.createCanvas(800,800),c=cv.getContext('2d');c.fillStyle=P.must;c.fillRect(0,0,800,800);c.fillStyle='#DD9630';for(let i=0;i<8;i++)c.fillRect(0,i*100,800,8);
 c.save();c.translate(400,385);c.scale(1.62,1.62);K.roccoHead(c,{mood:'smug',look:[.5,0]});c.restore();
 K.receipt(c,190,560,420,300);K.tx(c,'5¢/HR',400,650,104,P.red);save(cv,'avatar.png')}
{ // banner 2560x1440, safe area 1546x423 in the centre
 const cv=K.createCanvas(2560,1440),c=cv.getContext('2d');c.fillStyle=P.night;c.fillRect(0,0,2560,1440);c.fillStyle=P.deep;c.fillRect(0,900,2560,540);
 for(let i=0;i<26;i++){const x=(i*457)%2560,y=(i*331)%1440;if(y<430||y>980)K.bill(c,x,y,i,1.1)}
 K.receipt(c,860,525,840,345);K.tx(c,'THE CRIME',1280,605,96,P.ink);K.tx(c,'RECEIPT',1280,708,120,P.red);K.tx(c,'Every crime gets a bill.',1280,810,42,P.ink,'Mono');
 K.rocco(c,{x:705,y:910,s:.62,mood:'shock',look:[1,0],L:[-150,-140],R:[165,-330]});K.penny(c,{x:1900,y:910,s:.58,mood:'smug',look:[-1,0],L:[-190,-270],R:[150,-215],hold:(c,L)=>K.calc(c,L[0]-20,L[1]-60,1)});save(cv,'banner.png')}
