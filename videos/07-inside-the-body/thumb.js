const D=require('./draw.js'),cv=D.createCanvas(D.W,D.H),c=cv.getContext('2d');D.use(c,150.1);const {tile,acid,glow,who,P,tx,wbc,vig,rbc}=D.all;
tile('stomach',0,0,2);vig(.7);acid(800);glow(560,480,700,'rgba(255,240,120,.55)');wbc(1480,430,1.9,{lx:-1,reach:1,dir:3.14,open:1});who('volt',560,560,1.02,{...P.shock,eye:1.5},{air:1,look:1,glow:1.4,sparks:1});
tx('INSIDE YOU',1130,930,215,'#FFD91A',{max:1480});require('fs').writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
