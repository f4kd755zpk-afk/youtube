// Shared: static server + Chromium page.
const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');
const MT={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'};
exports.open=async(w,fps,onFrame,lang='ky')=>{const srv=http.createServer((q,r)=>{if(q.method=='POST'){const b=[];q.on('data',d=>b.push(d));q.on('end',async()=>{await onFrame(Buffer.concat(b),q.url.split('l=')[1]);r.end('ok')});return}
  const p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!p.startsWith(ROOT)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',MT[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(r)});
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;const {chromium}=require('playwright');
  const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await br.newPage();pg.on('console',m=>{if(m.type()=='error'||m.type()=='log')console.error(m.text())});pg.on('pageerror',e=>{console.error('PAGE',e.stack||e);process.exit(1)});
  await pg.goto(`http://127.0.0.1:${port}/videos/02-tall-vs-short/main.html?w=${w}&fps=${fps}&l=${lang}`);await pg.waitForFunction('window.ready',null,{timeout:25000});return{pg,close:async()=>{await br.close();srv.close()},url:`http://127.0.0.1:${port}/f`}};
