// node thumb.js : writes thumbnail.png (1280x720) from a story frame plus a big "1%"
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require('./draw');
const C=createCanvas(W,H);draw(C.getContext('2d'),35.02);
const O=createCanvas(1280,720),o=O.getContext('2d');o.filter='brightness(1.45) saturate(1.3)';o.drawImage(C,40,130,1640,922,0,0,1280,720);o.filter='none';
o.font='250px M900';o.textAlign='right';o.lineJoin='round';o.lineWidth=34;o.strokeStyle='#0b0714';o.strokeText('1%',1235,260);o.fillStyle='#ff3347';o.fillText('1%',1235,260);
fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'));
