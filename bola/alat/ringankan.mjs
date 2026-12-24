/* Ringankan model Tripo HD sendiri (tanpa Smart Low Poly, 0 kredit) dan hadapkan ke +Z.
     node bola/alat/ringankan.mjs <masuk.glb> <keluar.glb> <rasio, mis. 0.032>
   GLB Tripo yang dipadatkan meshopt dibuka dulu. Perlu paket di luar repo: npm i --prefix <folder> @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
   lalu GLTF_MODULES=<folder>/node_modules */
const N=(process.env.GLTF_MODULES||'node_modules').replace(/\/?$/,'/').replace(/^(?!\/)/,process.cwd()+'/');const [,,MASUK,KELUAR,RASIO]=process.argv;
import fs from 'node:fs';const im=k=>{const g=JSON.parse(fs.readFileSync(N+k+'/package.json'));let e=g.exports?.['.']??g.exports;while(e&&typeof e==='object')e=e.import??e.default??Object.values(e)[0];return import(N+k+'/'+(e||g.module||g.main))};const {NodeIO}=await im('@gltf-transform/core'),E=await im('@gltf-transform/extensions'),F=await im('@gltf-transform/functions');
const {MeshoptSimplifier,MeshoptDecoder}=await import(N+'meshoptimizer/index.js');
const io=new NodeIO().registerExtensions(E.ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});await MeshoptDecoder.ready;await MeshoptSimplifier.ready;const d=await io.read(MASUK);
await d.transform(F.dequantize(),F.weld(),F.simplify({simplifier:MeshoptSimplifier,ratio:+RASIO,error:.003}));
const n=d.getRoot().listNodes().find(x=>x.getMesh());const r=n.getRotation();console.log('rot',r,n.getName());
// hadap +X → hadap +Z: (x,z) → (-z... ) putar -90° di sumbu Y, ditanam ke titik
for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives())for(const s of ['POSITION','NORMAL']){const a=p.getAttribute(s);if(!a)continue;const v=[0,0,0];for(let i=0;i<a.getCount();i++){a.getElement(i,v);a.setElement(i,[-v[2],v[1],v[0]])}}
await d.transform(F.prune());for(const e of d.getRoot().listExtensionsUsed())e.dispose();
await io.write(KELUAR,d);const p=d.getRoot().listMeshes()[0].listPrimitives()[0];console.log(p.getIndices().getCount()/3,'segitiga',p.getAttribute('POSITION').getCount(),'titik',p.getAttribute('POSITION').getMin([]),p.getAttribute('POSITION').getMax([]))
