// Channel banner 2560x1440 (all content in the middle 1546x423 every device shows) and avatar 800x800. Run: node channel.js
const A=require('../../videos/03-mansa-musa/kit.js'),fs=require('fs');A.SYM.v='';A.SYM.blink=0;
const {YEL,WH,volt,who,pile,coin,at,lab,rnd}=A;
{const cv=A.createCanvas(2560,1440),c=cv.getContext('2d');A.set(c,1.3);
at(1280,720,1.7,0,()=>{c.translate(-960,-540);A.burst('purple')});
for(let i=0;i<46;i++){const x=rnd(i)*2560,y=rnd(i+70)*1440;if(Math.abs(x-1280)>800||Math.abs(y-720)>235)coin(x,y,30+rnd(i+9)*26,rnd(i+5)*3)}
pile(680,1010,460,1,34);pile(1880,1010,460,1,34);
volt(680,905,.66,{f:'smile',l:'up',r:'up'});
who('king',1880,905,.62,{f:'rich',l:'up',r:'up'});
lab('VOLT',1280,650,210,YEL,'center',760);
lab('WHERE DID THE MONEY GO?',1280,790,64,WH,'center',800);
lab('TRUE STORIES ABOUT BIG MONEY',1280,872,42,YEL,'center',800);
fs.writeFileSync('banner.png',cv.toBuffer('image/png'));
const s=A.createCanvas(1546,423);s.getContext('2d').drawImage(cv,-507,-508);fs.writeFileSync(process.env.CHECK||'/dev/null',s.toBuffer('image/png'))}
{const cv=A.createCanvas(800,800),c=cv.getContext('2d');A.set(c,1.3);at(400,400,1,0,()=>{c.translate(-960,-540);A.burst('purple')});
volt(400,1290,2.05,{f:'smile',l:'hip',r:'hip'});fs.writeFileSync('avatar-new.png',cv.toBuffer('image/png'))}
