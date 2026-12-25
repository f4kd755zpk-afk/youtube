// Thumbnail: rich on the left, ruined on the right, Volt shocked in the middle
const D=require('./draw.js'),fs=require('fs'),cv=D.createCanvas(1920,1080),c=cv.getContext('2d'),{bg,tx,who,P,mansion,heap,rain,sign}=D.parts;
D.use(c,1.2);bg('gold',null,'#4A2A0B');heap(400,1060,1000,300,130);who('musa',400,1070,1.0,P.cheer);
c.save();c.beginPath();c.moveTo(1010,0);c.lineTo(1920,0);c.lineTo(1920,1080);c.lineTo(870,1080);c.closePath();c.clip();bg('dark',null,'#2A0C12');c.save();c.translate(1530,1010);c.rotate(.14);mansion(0,0,1.25,{dark:1});c.restore();who('vand',1560,1040,.95,P.shock);c.restore();
c.strokeStyle='#fff';c.lineWidth=16;c.beginPath();c.moveTo(1010,-10);c.lineTo(870,1090);c.stroke();who('volt',940,1090,.92,P.shock,{glow:1});
c.save();c.translate(460,130);tx('RICHEST EVER',0,0,125,'#FFD91A',{max:860});c.restore();c.save();c.translate(1470,130);tx('LOST IT ALL',0,0,125,'#FF4D5E',{max:800});c.restore();
const o=D.createCanvas(1280,720);o.getContext('2d').drawImage(cv,0,0,1280,720);fs.writeFileSync('thumbnail.png',o.toBuffer('image/png'));
