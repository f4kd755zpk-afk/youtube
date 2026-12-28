const D=require('./draw.js'),cv=D.createCanvas(D.W,D.H),c=cv.getContext('2d');D.use(c,150);const {space,sun,who,P,tx,bolt,glow}=D.all;
space();sun(1330,470,520,{spin:.0127});glow(400,560,560,'rgba(30,4,20,.8)');const h=who('volt',400,700,1.0,{...P.shock,eye:1.5},{air:1,look:1,glow:1.6,sparks:1});for(let i=0;i<4;i++)bolt(h[i%2?'r':'l'][0],h[i%2?'r':'l'][1],i%2?860:-40,140+i*170,11,i+4);
tx('NO GROUND',1225,925,230,'#FFD91A',{max:1300});require('fs').writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
