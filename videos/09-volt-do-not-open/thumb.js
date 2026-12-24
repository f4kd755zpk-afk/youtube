// node thumb.js : writes thumbnail.png (1280x720)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require('./draw');
const C=createCanvas(W,H);draw(C.getContext('2d'),35.45);const O=createCanvas(1280,720),o=O.getContext('2d');
o.filter='brightness(1.12) saturate(1.3)';o.drawImage(C,400,165,1360,765,0,0,1280,720);fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'));
