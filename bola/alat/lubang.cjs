// node lubang.cjs a.glb … : cari lubang tembus (langit terlihat di dalam kepala) dari beberapa sudut kamera
const fs=require('fs'),{chromium}=require('playwright'),R=require('path').join(__dirname,'../../');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent('<body></body>');
for(const f of fs.readdirSync(R+'engine').filter(f=>/^three.*iife.*js$/.test(f)).sort((a,b)=>a.length-b.length))await p.addScriptTag({path:R+'engine/'+f});
const F=process.argv.slice(2);
for(const f of F){const o=await p.evaluate(async d=>{const T=THREE,N=260;window.r??=(()=>{const r=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});r.setSize(N,N);r.setClearColor(0,0);return r})();
const q=await new Promise((o,x)=>new T.GLTFLoader().parse(Uint8Array.from(atob(d),c=>c.charCodeAt(0)).buffer,'',o,x)),s=new T.Scene();q.scene.traverse(o=>{if(o.isMesh)o.frustumCulled=false});s.add(q.scene,new T.AmbientLight(0xffffff,2));const cam=new T.PerspectiveCamera(24,1,.02,20),out={};
for(const [n,a,el] of[['depanRendah',0,-.22],['depan',0,0],['depanAtas',0,.3],['serongRendah',.6,-.22],['serongKiri',-.6,-.22],['serong',.6,.1],['belakang',3.14,.1],['belakangAtas',2.5,.4]]){const y=.87,j=1.0;cam.position.set(Math.sin(a)*Math.cos(el)*j,y+Math.sin(el)*j,Math.cos(a)*Math.cos(el)*j);cam.lookAt(0,y,0);r.render(s,cam);
const g=r.getContext(),px=new Uint8Array(N*N*4);g.readPixels(0,0,N,N,g.RGBA,g.UNSIGNED_BYTE,px);const m=new Uint8Array(N*N),st=[];for(let i=0;i<N*N;i++)m[i]=px[i*4+3]>0?1:0;
const push=i=>{if(!m[i]){m[i]=2;st.push(i)}};for(let i=0;i<N;i++){push(i);push(N*(N-1)+i);push(i*N);push(i*N+N-1)}while(st.length){const i=st.pop(),x=i%N;if(x)push(i-1);if(x<N-1)push(i+1);if(i>=N)push(i-N);if(i<N*(N-1))push(i+N)}
let c=0,sx=0,sy=0;for(let i=0;i<N*N;i++)if(!m[i]){c++;sx+=i%N;sy+=N-1-(i/N|0)}if(c>5)out[n]=[c,Math.round(sx/c),Math.round(sy/c)]}
q.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const k of['map','normalMap'])o.material[k]?.dispose();o.material.dispose()}});return out},fs.readFileSync(f).toString('base64'));
console.log(f.split('/').pop().slice(0,-4),Object.keys(o).length?JSON.stringify(o):'bersih')}await b.close()})()
