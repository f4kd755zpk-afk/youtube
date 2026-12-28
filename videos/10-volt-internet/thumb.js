// node thumb.js : writes thumbnail.png (1280x720)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require('./draw');
const C=createCanvas(W,H);draw(C.getContext('2d'),17.28);const O=createCanvas(1280,720),o=O.getContext('2d');
o.filter='brightness(1.15) saturate(1.3)';o.drawImage(C,40,150,1450,815.6,0,0,1280,720);fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'));
