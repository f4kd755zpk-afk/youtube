const D=require('./draw.js'),cv=D.createCanvas(D.W,D.H),c=cv.getContext('2d');D.use(c,1);const {ocean,dark,who,P,tx,dragon,redAt,reds,FALL,face,glow}=D.parts;
ocean(5000);dragon(1230,440,2.05,1.1);dark(.9,[[1080,470,900,.98],[330,520,800]]);reds(redAt(1230,440,2.05),1.7);
who('volt',330,610,.86,{...FALL(),m:3,eye:1.45},{air:1,look:1,glow:1.6});tx('35,800 FEET',1130,930,225,'#FFD91A',{max:1400});
require('fs').writeFileSync('thumbnail.png',cv.toBuffer('image/png'));
