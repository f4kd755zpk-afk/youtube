// node thumb.js : writes thumbnail.png (1280x720)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require('./draw'),{otxt,heart}=require('../volt/rig');
const C=createCanvas(W,H),k=C.getContext('2d');draw(k,31.56);k.fillStyle='#093440';k.fillRect(560,938,960,40);const O=createCanvas(1280,720),o=O.getContext('2d');
o.filter='brightness(1.35) saturate(1.35)';o.drawImage(C,560,425,960,540,0,0,1280,720);o.filter='none';
for(let i=0;i<3;i++)heart(o,760+i*175,130,20,i<1);
fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'));
