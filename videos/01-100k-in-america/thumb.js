const D=require('./draw.js'),fs=require('fs');(async()=>{await D.init();const cv=D.createCanvas(1920,1080),x=cv.getContext('2d');D.frame(x,1);x.fillStyle='#0F172A';x.fillRect(0,0,1920,1080);const {tx,rr,state}=D.api();
x.fillStyle='#7F1D1D';x.beginPath();x.moveTo(0,0);x.lineTo(1040,0);x.lineTo(880,1080);x.lineTo(0,1080);x.fill();x.fillStyle='#14532D';x.beginPath();x.moveTo(1040,0);x.lineTo(1920,0);x.lineTo(1920,1080);x.lineTo(880,1080);x.fill();
state('California',470,610,560,'#EF4444');state('Arkansas',1450,610,540,'#22C55E');
x.lineWidth=34;x.strokeStyle='#0B1120';x.lineJoin='round';x.font='300px M900';x.textAlign='center';x.textBaseline='middle';for(const [s,X] of [['$90K',470],['$115K',1430]]){x.strokeText(s,X,640);tx(s,X,640,300,'#fff',900)}
rr(330,50,1260,210,40,'#FACC15');tx('SAME SALARY',960,158,142,'#0F172A',900);
const o=D.createCanvas(1280,720);o.getContext('2d').drawImage(cv,0,0,1280,720);fs.writeFileSync('thumbnail.png',o.toBuffer('image/png'))})()
