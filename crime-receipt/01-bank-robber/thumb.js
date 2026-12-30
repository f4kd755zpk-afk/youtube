// node thumb.js -> thumbnail.png (1280x720)
const D=require('./draw.js'),fs=require('fs'),{K,P,ot,tx,shape,bars}=D.h,cv=D.createCanvas(1280,720),c=cv.getContext('2d');D.use(c,1);
c.fillStyle=P.must;c.fillRect(0,0,1280,720);c.fillStyle='#F6BB5C';for(let i=0;i<14;i++){const q=i*Math.PI/7;c.beginPath();c.moveTo(400,420);c.arc(400,420,1300,q,q+Math.PI/14);c.fill()}
c.save();c.translate(370,470);c.scale(2.15,2.15);K.roccoHead(c,{t:1,mood:'shock',look:[.7,.1],jail:0});c.restore();
c.save();c.translate(960,330);c.rotate(.05);c.translate(-960,-330);K.receipt(c,700,70,500,560);tx(c,'YOUR PAY',950,160,68,P.ink);c.fillStyle=P.ink;for(let i=0;i<15;i++)c.fillRect(735+i*29,215,17,6);ot(c,'5¢',950,365,250,P.red);tx(c,'PER HOUR',950,540,68,P.ink);c.restore();
fs.writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
