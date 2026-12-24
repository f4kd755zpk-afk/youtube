const N=require('path').join(__dirname,'../../node_modules/'),vm=require('vm'),fs=require('fs');
const g={Math,Array,Float64Array,Map,Set,Symbol,Object};g.self=g;g.globalThis=g;const x=vm.createContext(g);
for(const f of ['internmap/dist/internmap.min.js','d3-array/dist/d3-array.min.js','d3-geo/dist/d3-geo.min.js'])vm.runInContext(fs.readFileSync(N+f,'utf8'),x);
module.exports=g.d3;
