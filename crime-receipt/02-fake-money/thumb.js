// node thumb.js -> thumbnail.png (1280x720)
const D=require('./draw.js'),fs=require('fs'),{K,P,ot,tx,shape,ell}=D.h,cv=D.createCanvas(1280,720),c=cv.getContext('2d');D.use(c,1);
c.fillStyle='#2C6E73';c.fillRect(0,0,1280,720);c.fillStyle='#38858A';for(let i=0;i<14;i++){const q=i*Math.PI/7;c.beginPath();c.moveTo(380,420);c.arc(380,420,1300,q,q+Math.PI/14);c.fill()}
c.save();c.translate(350,475);c.scale(2.05,2.05);K.roccoHead(c,{t:1,mood:'shock',look:[.8,-.1]});c.restore();
c.save();c.translate(935,225);c.rotate(.06);c.scale(1.62,1.62);shape(c,()=>c.roundRect(-190,-105,380,210,14),'#A9CFA0',12);c.strokeStyle=P.cashD;c.lineWidth=5;c.strokeRect(-170,-85,340,170);ell(c,0,0,66,76,P.cream,7);c.save();c.scale(.33,.33);K.roccoHead(c,{t:9,mood:'smug'});c.restore();tx(c,'100',-115,-52,38,P.cashD);tx(c,'100',115,54,38,P.cashD);c.restore();
ot(c,'WORTH',935,480,120,P.cream);ot(c,'-$88,571',945,622,122,P.red);
fs.writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
