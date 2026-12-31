// node stills.js out.jpg expr1 expr2 … – frames at given times; expressions may use A(id), B(id), EV
const F=require(process.cwd()+'/film.js'),fs=require('fs'),c=require(process.cwd()+'/cues.json'),Q={};c.lines.forEach(l=>Q[l.id]=l);const A=i=>Q[i].a,B=i=>Q[i].b;let EV=F.EV;try{EV=EV||require('./film2.js').EV}catch(e){}
const [,,out,...ex]=process.argv,cv=F.createCanvas(1920,1080),n=Math.ceil(ex.length/4),o=F.createCanvas(2000,n*281),ox=o.getContext('2d');
ex.forEach((e,i)=>{const t=eval(e);F.frame(cv.getContext('2d'),t);ox.drawImage(cv,(i%4)*500,(i/4|0)*281,500,281);ox.fillStyle='#fff';ox.font='18px sans-serif';ox.fillText(e+' '+t.toFixed(1),(i%4)*500+6,(i/4|0)*281+274)});fs.writeFileSync(out,o.toBuffer('image/jpeg',85));
