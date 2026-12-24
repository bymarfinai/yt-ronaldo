/* Ringankan GLB pemain hasil racik.py: jala rambut disederhanakan (muka, badan, dan telinga tidak disentuh), arah permukaan 1 byte, titik yang tidak terpakai dibuang.
     node bola/alat/ringankan-pemain.mjs <folder keluar> <a.glb> <b.glb> …
   Perlu paket di luar repo: npm i --prefix <folder> meshoptimizer, lalu GLTF_MODULES=<folder>/node_modules. GALAT = selisih bentuk terbesar (satuan model). */
import fs from 'node:fs';import path from 'node:path';
const N=(process.env.GLTF_MODULES||'node_modules').replace(/\/?$/,'/').replace(/^(?!\/)/,process.cwd()+'/');const {MeshoptSimplifier:M}=await import(N+'meshoptimizer/index.js');await M.ready;
const [,,KELUAR,...F]=process.argv,GALAT=+(process.env.GALAT||.0004),JT={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array,5120:Int8Array},NK={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};fs.mkdirSync(KELUAR,{recursive:true});
for(const f of F){
  const b=fs.readFileSync(f),n=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+n)),B=b.subarray(28+n);
  const baca=i=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView],o=(v.byteOffset||0)+(a.byteOffset||0),L=a.count*NK[a.type]*JT[a.componentType].BYTES_PER_ELEMENT;return new JT[a.componentType](new Uint8Array(B.subarray(o,o+L)).buffer)};
  const data=g.accessors.map((_,i)=>baca(i)),gambar=(g.images||[]).map(i=>{const v=g.bufferViews[i.bufferView];return Buffer.from(B.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength))});
  g.meshes.forEach((m,mi)=>m.primitives.forEach(p=>{
    const at=p.attributes,P=data[at.POSITION],Nr=data[at.NORMAL],U=data[at.TEXCOORD_0],ku=U instanceof Uint16Array?65535:1;let I=Uint32Array.from(data[p.indices]);const t0=I.length/3;
    if(mi===0){                                                             // rambut = segitiga yang memakai petak ketiga peta warna
      const r=[],l=[];for(let i=0;i<I.length;i+=3){const h=[0,1,2].every(k=>U[I[i+k]*2]/ku>.6667);(h?r:l).push(I[i],I[i+1],I[i+2])}
      if(r.length>3000){const c=P.length/3,A=new Float32Array(c*5);for(let i=0;i<c;i++){A[i*5]=Nr[i*3];A[i*5+1]=Nr[i*3+1];A[i*5+2]=Nr[i*3+2];A[i*5+3]=U[i*2]/ku*3;A[i*5+4]=U[i*2+1]/ku}
        const [baru]=M.simplifyWithAttributes(Uint32Array.from(r),P,3,A,5,[.0012,.0012,.0012,.25,.25],null,Math.floor(r.length/3*.30)*3,GALAT,['Sparse','ErrorAbsolute']);I=new Uint32Array(l.length+baru.length);I.set(l);I.set(baru,l.length)}}
    const peta=new Int32Array(P.length/3).fill(-1);let c=0;const J=I.map(i=>peta[i]<0?(peta[i]=c++):peta[i]);
    for(const k of Object.values(at)){const a=g.accessors[k],w=NK[a.type],s=data[k],d=new s.constructor(c*w);peta.forEach((q,i)=>{if(q>=0)for(let j=0;j<w;j++)d[q*w+j]=s[i*w+j]});data[k]=d;a.count=c}
    if(data[at.NORMAL] instanceof Float32Array){const s=data[at.NORMAL],d=new Int8Array(c*4);for(let i=0;i<c;i++){const L=Math.hypot(s[i*3],s[i*3+1],s[i*3+2])||1;for(let j=0;j<3;j++)d[i*4+j]=Math.round(s[i*3+j]/L*127)}data[at.NORMAL]=d;Object.assign(g.accessors[at.NORMAL],{componentType:5120,normalized:true,_lebar:4});delete g.accessors[at.NORMAL].min;delete g.accessors[at.NORMAL].max}
    data[p.indices]=c<65535?Uint16Array.from(J):J;Object.assign(g.accessors[p.indices],{count:J.length,componentType:c<65535?5123:5125});if(mi===0)p._info=[t0,J.length/3,c]}));
  const info=g.meshes[0].primitives[0]._info;delete g.meshes[0].primitives[0]._info;
  const out=[];let o=0;g.bufferViews=[];const taruh=(d,x={})=>{const q=Buffer.from(d.buffer,d.byteOffset,d.byteLength);g.bufferViews.push({buffer:0,byteOffset:o,byteLength:q.length,...x});out.push(q);o+=q.length;const s=(4-o%4)%4;if(s){out.push(Buffer.alloc(s));o+=s}return g.bufferViews.length-1};
  g.accessors.forEach((a,i)=>{const s=a._lebar;delete a._lebar;delete a.byteOffset;a.bufferView=taruh(data[i],s?{byteStride:s}:{})});(g.images||[]).forEach((im,i)=>im.bufferView=taruh(gambar[i]));g.buffers=[{byteLength:o}];
  for(const k of['extensionsUsed','extensionsRequired'])g[k]=[...new Set([...(g[k]||[]),'KHR_mesh_quantization'])];
  let j=Buffer.from(JSON.stringify(g));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const h=Buffer.alloc(20);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(28+j.length+o,8);h.writeUInt32LE(j.length,12);h.writeUInt32LE(0x4E4F534A,16);const h2=Buffer.alloc(8);h2.writeUInt32LE(o,0);h2.writeUInt32LE(0x004E4942,4);
  const hasil=path.join(KELUAR,path.basename(f));fs.writeFileSync(hasil,Buffer.concat([h,j,h2,...out]));console.log(path.basename(f,'.glb'),(b.length/1e6).toFixed(2),'→',(fs.statSync(hasil).size/1e6).toFixed(2),'MB · segitiga',info[0],'→',info[1],'· titik',info[2]);
}
