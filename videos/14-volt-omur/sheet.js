// node sheet.js out.jpg from to [per scene] : contact sheet, frames at given fractions of each scene
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H,S,DUR}=require('./draw');
const [out,a,b]=process.argv.slice(2),F=[.3,.85],sc=S.slice(+a,+b),C=createCanvas(W,H),c=C.getContext('2d'),w=290,h=515,cols=6,n=sc.length*F.length,O=createCanvas(cols*w,Math.ceil(n/cols)*h),o=O.getContext('2d');let k=0;
sc.forEach(s=>{const e=(S[S.indexOf(s)+1]||{t0:DUR-.5}).t0;for(const f of F){const t=s.t0+(e-s.t0)*f;draw(c,t);o.drawImage(C,(k%cols)*w,Math.floor(k/cols)*h,w,h);o.fillStyle='#fff';o.font='18px sans-serif';o.fillText(t.toFixed(1),(k%cols)*w+6,Math.floor(k/cols)*h+500);k++}});fs.writeFileSync(out,O.toBuffer('image/jpeg'));
