// Preview: node sheet.js <page> – 12 stills per page, one mid-shot and one late frame per shot
const F=require('./film.js'),fs=require('fs');const pg=+process.argv[2];const T=[];F.ST.forEach((s,i)=>{const e=F.ST[i+1]||F.total;T.push(s+(e-s)*.45,s+(e-s)*.93)});
const cv=F.createCanvas(1920,1080),o=F.createCanvas(1920,1440),ox=o.getContext('2d');T.slice(pg*12,pg*12+12).forEach((t,i)=>{F.frame(cv.getContext('2d'),t);ox.drawImage(cv,(i%3)*640,(i/3|0)*360,640,360)});fs.writeFileSync(`build/s${pg}.jpg`,o.toBuffer('image/jpeg',85));
