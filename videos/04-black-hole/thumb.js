const D=require('./draw.js'),cv=D.createCanvas(D.W,D.H),c=cv.getContext('2d');D.use(c,1);const {space,bh,who,P,tx,glow,tr}=D.all;
space();bh(1130,430,1.12);tr(330,560,[.62,1.12],()=>who('volt',0,0,1,{...P.shock,eye:1.5},{air:1,look:1,glow:.9}),.1);
tx('NO WAY BACK',1130,925,215,'#FFD91A',{max:1420});require('fs').writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
