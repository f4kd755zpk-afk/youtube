// Contact sheets of every shot, two moments each. Run: node sheet.js [part of 4]
const D=require('./draw.js'),fs=require('fs');fs.mkdirSync('build',{recursive:true});(async()=>{await D.init();const part=process.argv[2],cv=D.createCanvas(1920,1080),x=cv.getContext('2d');
const ts=[];D.SH.forEach((s,i)=>{const d=s.b-s.a;ts.push([i,s,s.a+d*(+process.env.P1||.3)],[i,s,s.a+d*(+process.env.P2||.65)])});const per=16;
for(let k=0;k*per<ts.length;k++){if(part!==undefined&&k%4!=part)continue;const o=D.createCanvas(4*480,4*290),g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1920,1160);
ts.slice(k*per,k*per+per).forEach(([i,s,t],j)=>{try{D.frame(x,t)}catch(e){console.log('ERR',s.id,s.i,e.message)}const X=(j%4)*480,Y=Math.floor(j/4)*290;g.drawImage(cv,X,Y,476,268);g.fillStyle='#000';g.font='16px sans-serif';g.fillText(`${s.id} ${s.i} @${t.toFixed(1)}`,X+4,Y+284)});fs.writeFileSync(`build/sheet${String(k).padStart(2,'0')}.png`,o.toBuffer('image/png'))}
if(!part||part=='0'){const n=Date.now();for(let i=0;i<30;i++)D.frame(x,100+i*15);cv.data();console.log('ms/frame',(Date.now()-n)/30,D.SH.length,'shots')}})()
