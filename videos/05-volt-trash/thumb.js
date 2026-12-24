// node thumb.js : writes thumbnail.png (1280x720)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require('./draw');
const C=createCanvas(W,H);draw(C.getContext('2d'),20.1);const O=createCanvas(1280,720),o=O.getContext('2d');
o.filter='brightness(1.35) saturate(1.4)';o.drawImage(C,170,180,1422,800,0,0,1280,720);fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'));
