/* Halaman pratinjau gerak bola: pilih gerak, putar kamera, gerak lambat, geser waktu. Tampilan saja, bukan mesin episode.
     node bola/pratinjau-bola.cjs bola/tokoh/ronaldo.glb bola/gerak/ronaldo.json dist/bola/gerak-bola.html */
const fs = require('fs'), path = require('path'), [, , MODEL, GERAK, KELUAR, JUDUL = 'Gerak bola 3D', BAJU = 'berbaju merah'] = process.argv, rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/<\/script/gi, '<\\/script');
fs.mkdirSync(path.dirname(path.resolve(KELUAR)), { recursive: true });
fs.writeFileSync(KELUAR, `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${JUDUL}</title>
<meta name="claude:search" content="Penampil 3D karakter kartun pemain bola ${BAJU} di lapangan rumput: menendang ke gawang, menahan dan mengoper, menangkap bola tinggi, menyelamatkan bola bawah, dan selebrasi lompat putar. Pilih gerak, geser untuk memutar kamera, perlambat, atau geser waktunya untuk memeriksa sentuhan bola.">
<style>
:root{color-scheme:light dark;--langit:light-dark(#a9d8f0,#0d1b33);--ink:light-dark(#10231a,#f2f7f2);--panel:light-dark(#ffffffe6,#0b1712e6);--aksen:light-dark(#b3121d,#ff6b6b);--pd:light-dark(#fff,#1b0506)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}html,body{height:100%}body{margin:0;background:var(--langit);color:var(--ink);font:16px/1.4 "Barlow",system-ui,sans-serif;overflow:hidden}
canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
header{position:fixed;left:16px;right:16px;top:14px;pointer-events:none}h1{font-size:26px;line-height:1.05;margin:0}header p{margin:4px 0 0}
footer{position:fixed;left:0;right:0;bottom:0;padding:10px 16px 14px;background:var(--panel);display:grid;gap:8px;justify-items:center}
.baris{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:100%}
.geser{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;padding:3px}.geser button{flex:none}#grup{gap:2px}#grup button{border-color:transparent;border-radius:0;padding:0 10px}#grup button[aria-pressed=true]{background:none;color:inherit;border-bottom:3px solid var(--aksen)}
button{min-height:44px;padding:0 14px;border:1px solid currentColor;border-radius:8px;background:none;color:inherit;font:inherit;cursor:pointer}
button[aria-pressed=true]{background:var(--aksen);border-color:var(--aksen);color:var(--pd);font-weight:600}
button:focus-visible,input:focus-visible{outline:3px solid var(--aksen);outline-offset:2px}
input{width:min(760px,100%);height:28px;margin:0;accent-color:var(--aksen)}
@media(max-width:560px){button{padding:0 10px;font-size:15px}.baris{gap:6px}}
</style></head><body>
<canvas id="c" aria-label="Pemain bola 3D di lapangan, bisa diputar"></canvas>
<header><h1 id="judul">Gerak bola 3D</h1><p id="ket" aria-live="polite">Memuat model…</p></header>
<footer><div class="baris geser" id="grup" aria-label="Kelompok gerak"></div><div class="baris geser" id="gerak" tabindex="0" aria-label="Pilih gerak"></div><input id="waktu" type="range" min="0" max="1" step="0.001" value="0" aria-label="Geser waktu">
<div class="baris"><button id="jeda" aria-pressed="false">Jeda</button><button id="lambat" aria-pressed="false">Lambat</button><button data-a="0">Depan</button><button data-a="1.5708">Samping</button><button data-a="3.1416">Belakang</button><button id="dekat" aria-pressed="false">Dekat</button></div></footer>
<script>${rd('../engine/three.iife.min.js')}</script><script>${rd('../engine/three-gltf.iife.min.js')}</script>
<script>${rd('muka-pahat.js')}</script><script>${rd('bola.js')}</script>
<script>const DATA=${fs.readFileSync(GERAK, 'utf8').trim()};const MODEL='${fs.readFileSync(MODEL).toString('base64')}';</script>
<script>{
const T=THREE,$=q=>document.querySelector(q),cv=$('#c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:!!window.__uji}),S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.05,80),k=DATA.k;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const hemi=new T.HemisphereLight(0xffffff,0x9fb48a,1.9),sun=new T.DirectionalLight(0xfff6e4,2.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:.5,far:9});sun.shadow.bias=-.0003;sun.shadow.normalBias=.002;S.add(hemi,sun,sun.target);
// rumput bergaris potong + garis putih
const rumput=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let i=0;i<2;i++){g.fillStyle=i?'#4f9a45':'#5aa84e';g.fillRect(0,i*256,512,256)}let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9000;i++){g.fillStyle=r()>.5?'rgba(255,255,190,.07)':'rgba(10,50,10,.09)';g.fillRect(r()*512,r()*512,2,5)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(26,26);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
const tanah=new T.Mesh(new T.CircleGeometry(30,64),new T.MeshLambertMaterial({map:rumput}));tanah.rotation.x=-Math.PI/2;tanah.receiveShadow=true;S.add(tanah);S.fog=new T.Fog(0xa9d8f0,14,30);
const cat=new T.MeshBasicMaterial({color:0xf4f7f0,transparent:true,opacity:.85}),garis=(x,z,w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),cat);m.rotation.x=-Math.PI/2;m.position.set(x,.0015,z);return m};
const bola=YTBola3D.bola(T,DATA.jari2);bola.castShadow=true;S.add(bola);
const gw=DATA.gerak.tendangan&&DATA.gerak.tendangan.gawang,gawang=new T.Group();let G=null;if(gw){G=YTBola3D.gawang(T,gw);G.traverse(o=>{if(o.isMesh)o.castShadow=true});G.position.z=gw.z;gawang.add(G,garis(0,gw.z,16,.07),garis(0,gw.z-2.1,gw.lebar+2.2,.07),garis(-(gw.lebar+2.2)/2,gw.z-1.05,.07,2.17),garis((gw.lebar+2.2)/2,gw.z-1.05,.07,2.17))}S.add(gawang);
// sudut kamera awal tiap gerak: [arah, tinggi, jarak]
const KAM={tendangan:[2.45,.16,1.25],giring:[-.9,.1,1.1],juggling:[.45,.06,1.15],sundul:[-1.9,.1,1.2],salto:[1.75,.08,1.2],tekel:[-1.1,.12,1.05],terbang:[.25,.08,1.25],kecewa:[.4,.05,1.1],protes:[.4,.05,1.1],kalah:[.4,.08,1.1],tepuk:[.3,.05,1.1],umpan:[-.95,.1,1.05],oper:[-1,.12,1.1],terobosan:[2.5,.16,1.15],umpanJauh:[2.6,.14,1.2],umpanLambung:[-1.2,.1,1.15],umpanSilang:[2.6,.18,1.2],terbangBawah:[-.25,.12,1.2],terbangTangkap:[.25,.08,1.2],tepisMistar:[-.7,.06,1.3],tinju:[-.6,.08,1.2],tangkap:[.7,.05,1.15],selamatkan:[.75,.12,1.1],selebrasi:[.18,.04,1.2],selebrasiLangit:[.3,.03,1.2]},NAMA=Object.keys(DATA.gerak);for(const n of NAMA)if(DATA.gerak[n].kidal)KAM[n][0]*=-1;
let main=null,muka=null,kini=DATA.gerak.oper?'oper':NAMA[0],t=0,az=0,el=.1,z=1,taz=0,tz=1,jalan=true,laju=1,dekat=0,td=0;const tuju=new T.Vector3(0,.45,0),sasar=new T.Vector3();let pinggul;
const GRUP=[['Oper & umpan',{oper:'Oper pendek',umpan:'Tahan + oper',terobosan:'Terobosan',umpanJauh:'Umpan jauh',umpanLambung:'Umpan lambung',umpanSilang:'Umpan silang'}],['Tembak',{tendangan:'Tendang',sundul:'Sundul',salto:'Salto'}],['Kiper',{terbang:'Tepis atas',terbangBawah:'Tepis bawah',terbangTangkap:'Terbang tangkap',tepisMistar:'Lewat mistar',tinju:'Tinju',tangkap:'Tangkap',selamatkan:'Bola bawah'}],['Olah bola',{giring:'Giring',juggling:'Juggling',tekel:'Tekel'}],['Reaksi',{selebrasi:'Selebrasi',selebrasiLangit:'Tunjuk langit',kecewa:'Kecewa',protes:'Protes',kalah:'Kalah',tepuk:'Tepuk tangan'}]].map(([l,o])=>[l,Object.entries(o).filter(([n])=>DATA.gerak[n])]).filter(g=>g[1].length);
let grup=-1;const bukaGrup=i=>{if(i===grup)return;grup=i;$('#grup').innerHTML=GRUP.map((g,j)=>'<button data-p="'+j+'" aria-pressed="'+(j===i)+'">'+g[0]+'</button>').join('');$('#gerak').innerHTML=GRUP[i][1].map(([n,l])=>'<button data-g="'+n+'" aria-pressed="false">'+l+'</button>').join('');$('#gerak').scrollLeft=0};
$('#grup').onclick=e=>{const b=e.target.closest('[data-p]');if(b){const i=+b.dataset.p;pilih(GRUP[i][1][0][0]);$('#grup').children[i].focus({preventScroll:true})}};$('#gerak').onclick=e=>{const b=e.target.closest('[data-g]');if(b)pilih(b.dataset.g)};
let sentuh=false;const pilih=(n,lompat)=>{kini=n;t=0;bukaGrup(GRUP.findIndex(g=>g[1].some(x=>x[0]===n)));sentuh=false;taz=KAM[n][0];el=KAM[n][1];tz=KAM[n][2];if(lompat){az=taz;z=tz}document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===n));$('#judul').textContent=DATA.gerak[n].l;{const w=DATA.gerak[n].gawang;gawang.visible=!!w;if(w){gawang.rotation.y=w.balik?Math.PI:0;gawang.position.z=w.balik?w.z+gw.z:w.z-gw.z}}};
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{sentuh=true;const a=+b.dataset.a;taz=a+Math.round((taz-a)/6.28318)*6.28318});
const sakelar=(id,f)=>$(id).onclick=e=>{const v=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',v);f(v)};
sakelar('#jeda',v=>jalan=!v);sakelar('#lambat',v=>laju=v?.2:1);sakelar('#dekat',v=>td=v?1:0);
$('#waktu').oninput=e=>{t=+e.target.value*DATA.gerak[kini].dur;jalan=false;$('#jeda').setAttribute('aria-pressed',true)};
const jari=new Map();let cubit=0;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);jari.set(e.pointerId,[e.clientX,e.clientY]);cubit=0;sentuh=true};
cv.onpointermove=e=>{const a=jari.get(e.pointerId);if(!a)return;if(jari.size===1){taz-=(e.clientX-a[0])*.009;el=Math.max(.01,Math.min(1.2,el+(e.clientY-a[1])*.006))}jari.set(e.pointerId,[e.clientX,e.clientY]);if(jari.size===2){const[u,v]=[...jari.values()],d=Math.hypot(u[0]-v[0],u[1]-v[1]);if(cubit)tz=Math.max(.3,Math.min(3,tz*cubit/d));cubit=d}};
cv.onpointerup=cv.onpointercancel=e=>{jari.delete(e.pointerId);cubit=0};cv.addEventListener('wheel',e=>{e.preventDefault();tz=Math.max(.3,Math.min(3,tz*Math.exp(e.deltaY*.001)))},{passive:false});
const malam=matchMedia('(prefers-color-scheme: dark)'),tema=()=>{const a=document.documentElement.dataset.theme,d=a?a==='dark':malam.matches;S.fog.color.set(d?0x0d1b33:0xa9d8f0);hemi.intensity=d?1.15:1.9;sun.intensity=d?2.5:2.1;tanah.material.color.set(d?0x8aa39a:0xffffff)};tema();malam.addEventListener('change',tema);const pantauTema=new MutationObserver(tema);pantauTema.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const kepala=new T.Vector3();let jam=0;
function pasang(){const g=DATA.gerak[kini],w=Math.min(t,g.dur),e=main.pose(kini,w,bola);jam+=1/60;muka.pose(jam,{expr:e.expr,talk:e.bicara,look:main.lirik(bola),langsung:!!window.__uji});
 if(G){const b=bola.position,x=g.gol?Math.max(0,b.z+DATA.jari2-(gw.z+.314+.343*(1-Math.min(1,b.y/gw.tinggi)))):0;G.userData.dorong(x>.004?[b.x,b.y,b.z-gw.z]:null,x)}
 $('#waktu').value=w/g.dur}
function gambar(d){const W=innerWidth,H=innerHeight,ft=window.__uji?0:document.querySelector('footer').offsetHeight,h=H-ft;R.setPixelRatio(Math.min(2,devicePixelRatio));if(cv.width!==Math.round(W*R.getPixelRatio())||cv.height!==Math.round(H*R.getPixelRatio()))R.setSize(W,H,false);
 const e=d?1-Math.exp(-d*7):1;az+=(taz-az)*e;z+=(tz-z)*e;dekat+=(td-dekat)*e;const p=pinggul.position;pinggul.getWorldPosition(sasar);sasar.y=.43+Math.max(0,sasar.y-.42)*.6;
 // bingkai: pemain dan bola sama-sama kelihatan; sesudah gol kamera kembali ke pemain
 let jauh=1.45;if(bola.visible){const b=bola.position,dx=b.x-sasar.x,dz=b.z-sasar.z,j=Math.hypot(dx,dz)||1e-6,g=DATA.gerak[kini],usai=g.gol?g.gol+.45:g.luas?g.kontak[0][0]+.95:0,balik=usai?1-T.MathUtils.smoothstep(t,usai,usai+.5):1,m=Math.min(j,g.gol&&t<g.gol+1?9:g.luas||1.1)*balik,lebar=Math.abs(dx*Math.cos(az)-dz*Math.sin(az))/j;sasar.x+=dx/j*m*.5;sasar.z+=dz/j*m*.5;jauh+=m*(.3+.75*lebar)}
 if(dekat>.01){main_kepala.getWorldPosition(kepala);kepala.y+=.06;sasar.lerp(kepala,dekat);jauh+=(.62-jauh)*dekat}
 tuju.lerp(sasar,d?1-Math.exp(-d*5):1);jr+=(jauh-jr)*(d?1-Math.exp(-d*4):1);cam.aspect=W/H;const r=jr/2/Math.tan(cam.fov*Math.PI/360)*z*Math.max(H/h,.82/cam.aspect);
 cam.position.set(tuju.x+Math.sin(az)*Math.cos(el)*r,tuju.y+Math.sin(el)*r,tuju.z+Math.cos(az)*Math.cos(el)*r);if(cam.position.y<.03)cam.position.y=.03;cam.setViewOffset(W,H,0,ft/2,W,H);cam.lookAt(tuju);cam.updateProjectionMatrix();
 sun.target.position.set(p.x,0,pinggul.getWorldPosition(kepala).z);if(bola.visible&&DATA.gerak[kini].gol){sun.target.position.lerp(bola.position,.5);const s=1.6+bola.position.distanceTo(kepala)*.5;if(Math.abs(s-sun.shadow.camera.right)>.1){Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s});sun.shadow.camera.updateProjectionMatrix()}}sun.position.copy(sun.target.position).add(new T.Vector3(-1.6,4,1.4));R.render(S,cam)}
let jr=1.6,main_kepala,t0=0;const putar=n=>{const d=Math.min(.05,(n-t0)/1000||0);t0=n;if(jalan){t+=d*laju;const g=DATA.gerak[kini];if(g.ulang)t%=g.dur;else if(t>g.dur+.7)t=0}
 const gk=DATA.gerak[kini],gl=gk.gol||(gk.luas?gk.kontak[0][0]+.4:0);if(gl&&!sentuh)taz=t>gl+.9?(kini==='salto'?2.7:.5)*(gk.kidal?-1:1):KAM[kini][0];   // sesudah gol atau umpan kamera memutar ke muka pemain
 pasang();gambar(d);requestAnimationFrame(putar)};
new T.GLTFLoader().parse(Uint8Array.from(atob(MODEL),c=>c.charCodeAt(0)).buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.material.metalness=0;o.material.roughness=.8;o.frustumCulled=false;o.castShadow=o.name!=='muka';o.receiveShadow=o.name!=='muka'}if(o.isBone&&/Hips$/.test(o.name))pinggul=o;if(o.isBone&&/Head$/.test(o.name))main_kepala=o});
 g.scene.updateMatrixWorld(true);S.add(g.scene);main=YTBola3D.pemutar(T,g.scene,DATA);muka=YTMukaPahat.pasang(T,g.scene);pilih(kini,true);$('#ket').textContent='Geser untuk memutar, cubit atau gulir untuk mendekat.';
 window.__lihat=(n,x,a,e2,zm,dk)=>{if(n!==kini)pilih(n,true);t=x;az=taz=a??KAM[n][0];el=e2??KAM[n][1];z=tz=zm??KAM[n][2];dekat=td=dk||0;pasang();S.updateMatrixWorld(true);gambar(0)};window.__siap=1;if(!window.__uji)requestAnimationFrame(putar)},()=>{$('#ket').textContent='Modelnya gagal dimuat. Coba muat ulang halaman.'});
}</script></body></html>`);
console.log(KELUAR, (fs.statSync(KELUAR).size / 1048576).toFixed(1) + ' MB');
