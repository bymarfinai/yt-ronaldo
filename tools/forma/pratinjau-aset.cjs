/* Halaman pratinjau aset cerita bola: pilih aset, putar, bandingkan dengan Ronaldo.
     node tools/forma/pratinjau-aset.cjs dist/forma/pratinjau.html        (membaca tools/forma/aset-bola.js) */
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '../..') + '/', O = process.argv[2] || 'dist/forma/pratinjau.html';
const js = f => fs.readFileSync(R + f, 'utf8').replace(/<\/script/gi, '<\\/script'), b64 = f => fs.readFileSync(R + f).toString('base64');
require(R + 'tools/forma/aset-bola.js'); const A = globalThis.YTAsetBola;
fs.mkdirSync(path.dirname(path.resolve(O)), { recursive: true });
fs.writeFileSync(O, `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aset cerita bola 3D</title>
<meta name="claude:search" content="Penampil model 3D ${A.length} benda bergaya mainan kartun untuk cerita sepak bola: lapangan, latihan, rumah kampung dan warung, piala, perlengkapan pemain dan wasit, kamera pers, barang penonton, bus tim, mobil, ambulans, dan pesawat. Pilih kelompok dan benda, geser untuk memutar, lalu bandingkan ukurannya dengan tokoh pemain berbaju merah.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap"><style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#10301b);--ink:light-dark(#14331d,#f1f8ec);--garis:light-dark(#cfe3c6,#2c5a39);--merah:light-dark(#c4221f,#ff8b80);--isi:light-dark(#fff,#17402500)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:500 17px/1.5 "Baloo 2",system-ui,sans-serif;overflow-x:clip}
#panggung{position:relative;height:min(74vh,760px);min-height:380px;background:#a9d8ef}canvas{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}
header{max-width:1240px;margin:auto;padding:18px 20px 12px}h1{font-size:clamp(28px,5vw,44px);line-height:1.05;margin:0;font-weight:800}header p{margin:4px 0 0}
nav{display:flex;flex-wrap:wrap;gap:8px;padding:14px 20px;max-width:1240px;margin:auto}button{min-height:44px;padding:4px 16px;border:2px solid var(--garis);border-radius:14px;background:none;color:inherit;font:inherit;cursor:pointer}
button[aria-pressed=true]{background:#d8322f;border-color:#d8322f;color:#fff}button:focus-visible{outline:3px solid #f7bf2b;outline-offset:2px}#pilih{padding-top:0}#atur button[aria-pressed=true]{background:#1d5c34;border-color:#1d5c34}
#kelompok{padding-bottom:4px}#kelompok button{border-color:transparent;font-weight:700}#kelompok button[aria-pressed=true]{background:none;border-color:transparent;color:var(--merah);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}footer{max-width:1240px;margin:auto;padding:12px 20px 40px}footer p{margin:0;max-width:65ch}
@media(max-width:600px){#panggung{height:54vh;min-height:320px}nav{gap:6px;padding:10px 16px}#kelompok button{padding:4px 8px}header{padding:14px 16px 10px}footer{padding:10px 16px 32px}}
</style></head><body><header><h1 id="nama">Aset cerita bola</h1><p id="ket">Memuat model…</p></header><div id="panggung"><canvas id="c" aria-label="Model 3D aset, bisa diputar"></canvas></div>
<nav id="atur" aria-label="Pose dan arah kamera"></nav><nav id="kelompok" aria-label="Pilih kelompok"></nav><nav id="pilih" aria-label="Pilih aset"></nav>
<footer><p>${A.length} benda, gayanya sudah disetujui. Stadion dan ruang dalamnya ada di halaman lain.</p></footer>
${['engine/three.iife.min.js', 'engine/three-gltf.iife.min.js', 'bola/muka-pahat.js', 'tools/forma/pose-uji.js', 'tools/forma/aset-bola.js', 'tempat/topeng.js', 'npc/serat.js', 'tools/forma/serat-benda.js', 'tools/forma/panggung-aset.js'].map(f => `<script>${js(f)}</script>`).join('\n')}
<script>const GLB={${A.map(a => `"${a.kunci}":"${b64('assets/forma/' + a.kunci + '.glb')}"`).join(',')}},TOKOH="${b64('bola/tokoh/ronaldo.glb')}";</script>
<script>{
const $ = q => document.querySelector(q), buf = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, c = $('#c'), kotak = $('#panggung');
let S, pilih = 0, pose = 0, az = -.45, el = .16, zoom = 1, taz = az, tel = el, tz = 1, kotor = true;
const tombol = (teks, tekan, fn) => { const b = document.createElement('button'); b.textContent = teks; b.setAttribute('aria-pressed', tekan); b.onclick = fn; return b; };
function menu() { const a = YTAsetBola[pilih];
  const buka = i => { pilih = i; pose = 0; ganti(); };
  $('#kelompok').replaceChildren(...[...new Set(YTAsetBola.map(x => x.kelompok))].map(k => tombol(k, k === a.kelompok, () => buka(YTAsetBola.findIndex(x => x.kelompok === k)))));
  $('#pilih').replaceChildren(...YTAsetBola.map((x, i) => [x, i]).filter(([x]) => x.kelompok === a.kelompok).map(([x, i]) => tombol(x.nama, i === pilih, () => buka(i))));
  $('#atur').replaceChildren(...a.pose.map((p, i) => tombol('Ronaldo: ' + p[0].toLowerCase(), pose === i, () => { pose = i; ganti(); })), tombol('Tanpa Ronaldo', pose === null, () => { pose = null; ganti(); }),
    ...[['Depan', 0], ['Samping', 1.571], ['Belakang', 3.142]].map(([t, x]) => tombol(t, false, () => { taz = x; tel = .1; kotor = true; })), tombol('Atas', false, () => { tel = .8; kotor = true; }), tombol('Lebih dekat', false, () => { tz = Math.min(4, tz * 1.4); kotor = true; }), tombol('Lebih jauh', false, () => { tz = Math.max(.6, tz / 1.4); kotor = true; })); }
async function ganti() { const a = YTAsetBola[pilih]; tz = 1; taz = -.45; tel = .16; menu(); await S.tampil(a.kunci, pose); $('#nama').textContent = a.nama; $('#ket').textContent = a.kelompok + '. Geser untuk memutar.'; kotor = true; }
const ukur = () => { if (!S) return; S.ukuran(kotak.clientWidth, kotak.clientHeight, Math.min(2, devicePixelRatio)); kotor = true; }, ro = new ResizeObserver(ukur);
const P = new Map(); let jarak = 0;
c.onpointerdown = e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); jarak = 0; };
c.onpointermove = e => { const a = P.get(e.pointerId); if (!a) return; if (P.size === 1) { taz -= (e.clientX - a[0]) * .008; tel = Math.max(-.05, Math.min(1.35, tel + (e.clientY - a[1]) * .006)); } P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [u, v] = [...P.values()], d = Math.hypot(u[0] - v[0], u[1] - v[1]); if (jarak) tz = Math.max(.6, Math.min(4, tz * d / jarak)); jarak = d; } kotor = true; };
c.onpointerup = c.onpointercancel = e => { P.delete(e.pointerId); jarak = 0; };
c.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); tz = Math.max(.6, Math.min(4, tz * Math.exp(-e.deltaY * .01))); kotor = true; }, { passive: false });
const putar = () => { requestAnimationFrame(putar); if (!kotor || !S) return; az += (taz - az) * .2; el += (tel - el) * .2; zoom += (tz - zoom) * .2; if (Math.abs(taz - az) + Math.abs(tel - el) + Math.abs(tz - zoom) < .001) kotor = false; S.kamera(az, el, zoom); S.gambar(); };
YTPanggungAset(THREE, c, { glb: k => buf(GLB[k]), tokoh: buf(TOKOH) }).then(async s => { S = s; ukur(); ro.observe(kotak); await ganti(); putar(); window.siap = 1; }).catch(e => { console.error(e); $('#ket').textContent = 'Modelnya gagal dimuat. Coba muat ulang halaman.'; });
}</script></body></html>`);
console.log(O, (fs.statSync(O).size / 1e6).toFixed(1) + ' MB');
