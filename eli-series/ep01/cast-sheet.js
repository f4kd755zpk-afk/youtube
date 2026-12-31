const D=require('./cast.js'),fs=require('fs');const cv=D.createCanvas(1920,1080),x=cv.getContext('2d');D.setCtx(x);x.fillStyle='#7fa3b5';x.fillRect(0,0,1920,1080);
[['eli','worry'],['junie','flat'],['mom','tired'],['dad','sad'],['voss','smug'],['cust','angry']].forEach(([k,m],i)=>D.who(k,170+i*316,260,.8,{mood:m,t:1,open:i==5?.8:0}));
[['eli','shock'],['junie','happy'],['mom','happy'],['dad','angry'],['voss','flat'],['eli','cool','strong']].forEach(([k,m,b],i)=>D.who(k,170+i*316,800,.7,{mood:m,t:1,body:b,open:i==3||i==4?.7:0}));
fs.writeFileSync('build/cast.png',cv.toBuffer('image/png'));
