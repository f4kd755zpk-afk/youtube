// node thumb.js : writes thumbnail.png (1280x720)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require('./draw'),{otxt}=require('../volt/rig');
const C=createCanvas(W,H);draw(C.getContext('2d'),29.35);const O=createCanvas(1280,720),o=O.getContext('2d');
o.filter='brightness(1.25) saturate(1.35)';o.drawImage(C,462,190,1330,748,0,0,1280,720);o.filter='none';otxt(o,'CTRL + V',330,110,125,'#ff2e88');
fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'));
