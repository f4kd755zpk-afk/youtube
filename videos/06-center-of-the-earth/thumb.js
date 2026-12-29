const D=require('./draw.js'),cv=D.createCanvas(D.W,D.H),c=cv.getContext('2d');D.use(c,150);const {space,globe,who,P,FALL,tx,glow,box,tr,poly}=D.all;
space();globe(1290,500,520,{hole:1,spin:1.3});glow(460,520,620,'rgba(30,4,20,.8)');who('volt',470,640,1.0,{...P.shock,eye:1.5},{air:1,look:1,glow:1.6,sparks:1});
tx('0 LB',1290,500,330,'#FFD91A');tx('THE CENTER',1290,950,170,'#fff',{max:1100});require('fs').writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
