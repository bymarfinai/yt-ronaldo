/* Halaman pratinjau VFX dan jurus (beberapa berkas dalam satu folder):
     PUNCAK=1 KOLOM=8 node vfx/potret-vfx.cjs dist/vfx/sampul-jurus.jpg jurus semua 240 1
     PUNCAK=1 KOLOM=8 node vfx/potret-vfx.cjs dist/vfx/sampul-efek.jpg efek semua 240 1
     node vfx/pratinjau-vfx.cjs dist/vfx/hal */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..') + '/', { SKRIP, LAIN } = require('./potret-vfx.cjs'), O = process.argv[2] || R + 'dist/vfx/hal';
fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O, { recursive: true }); const salin = (f, k = path.basename(f)) => (fs.copyFileSync(R + f, O + '/' + k), k), ADA = SKRIP.filter(f => fs.existsSync(R + f)).map(f => salin(f));
salin('bola/tokoh/ronaldo.glb'); salin('bola/gerak/ronaldo.json', 'gerak.json'); salin('dist/vfx/sampul-jurus.jpg'); salin('dist/vfx/sampul-efek.jpg'); const KP = LAIN.map(([k, f, id]) => [k, f ? salin(f) : 'ronaldo.glb', f ? id : null]);
const BERKAS = ['gerak.json', ...new Set(['ronaldo.glb', ...KP.map(k => k[1])])], TOTAL = BERKAS.reduce((a, f) => a + fs.statSync(O + '/' + f).size, 0);
fs.writeFileSync(O + '/index.html', `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jurus dan efek bola</title>
<meta name="claude:search" content="Penampil 3D jurus sepak bola kartun dan efek visualnya: naga api, halilintar, tembok bata kiper, konfeti, kembang api, gerak lambat, dan transisi layar. Pilih gambar di daftar untuk memutarnya, lalu jeda, perlambat, geser waktu, atau ganti ke layar tegak. Latar merah marun dengan aksen kuning.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,800&family=Barlow:wght@400;600&display=swap">
<style>
:root{color-scheme:dark;--bg:#3b0b14;--tua:#22060c;--ink:#fff4e4;--redup:#e7bfb4;--aksen:#ffd23f}
*{box-sizing:border-box;min-width:0}html,body{height:100%}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.4 Barlow,system-ui,sans-serif;display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr);overflow:hidden}
h1,h2,h3{font-family:"Barlow Condensed",Impact,sans-serif;font-style:italic;font-weight:800;text-transform:uppercase;line-height:1;margin:0;text-wrap:balance}
#panggung{background:var(--tua);display:grid;grid-template-rows:minmax(0,1fr) auto}
#layar{position:relative;height:min(56.25vw,44vh);display:grid;place-items:center;overflow:hidden}.tegak #layar{height:58vh}
canvas{display:block}#muat{position:absolute;inset:0;display:grid;place-content:center;gap:12px;text-align:center;padding:16px;background:var(--tua)}#muat progress{width:min(300px,70vw);accent-color:var(--aksen)}#muat[hidden]{display:none}
#kendali{padding:8px 16px 10px;display:grid;gap:6px}#nama{font-size:32px;color:var(--aksen)}.baris{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.baris #nama{flex:1 1 100%}.baris button{flex:1}
input[type=range]{width:100%;height:28px;margin:0;accent-color:var(--aksen)}
button{min-height:44px;padding:0 14px;border:0;border-radius:6px;background:#ffffff1c;color:inherit;font:600 16px Barlow,system-ui,sans-serif;cursor:pointer}button[aria-pressed=true]{background:var(--aksen);color:#2a0710}:focus-visible{outline:3px solid #fff;outline-offset:2px}
#daftar{overflow-y:auto;padding:0 16px 32px}.tab{position:sticky;top:0;background:var(--bg);padding:12px 0;display:flex;gap:8px;z-index:1}.tab button{flex:1}
h2{font-size:26px;margin:14px 0 10px}ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}
.kartu{display:block;width:100%;padding:0;background:none;text-align:left;border-radius:6px;line-height:1.2}.kartu i{display:block;background-size:800% auto;border-radius:6px;margin-bottom:6px}.kartu span{display:block;padding:0 2px 4px}
.kartu[aria-pressed=true]{background:none;color:var(--aksen)}.kartu[aria-pressed=true] i{outline:4px solid var(--aksen)}
@media(min-width:900px){body{grid-template:minmax(0,1fr)/minmax(0,1.9fr) minmax(330px,1fr)}#layar,.tegak #layar{height:auto}#kendali{padding:14px 24px 20px}#nama{font-size:44px}.baris #nama{flex:1 1 180px}.baris button{flex:none}}
</style></head><body>
<main id="panggung"><div id="layar"><canvas id="c" aria-label="Panggung jurus dan efek"></canvas><div id="muat"><h1>Jurus dan efek bola</h1><progress id="maju" max="${TOTAL}" value="0"></progress><p id="kabar" role="status">Memuat pemain…</p></div></div>
<div id="kendali"><div class="baris"><h2 id="nama" style="margin:0" aria-live="polite">Naga Api</h2><button id="jeda" aria-pressed="false">Jeda</button><button id="lambat" aria-pressed="false">Lambat</button><button id="tegak" aria-pressed="false">Tegak</button></div><input id="waktu" type="range" min="0" max="1" step="0.001" value="0" aria-label="Geser waktu"></div></main>
<section id="daftar" aria-label="Daftar jurus dan efek"><div class="tab"><button id="tab-jurus" aria-pressed="true">Jurus</button><button id="tab-efek" aria-pressed="false">Efek</button></div><div id="isi"></div></section>
${ADA.map(f => `<script src="${f}"></script>`).join('\n')}
<script>{
const $ = q => document.querySelector(q), cv = $('#c'), KP = ${JSON.stringify(KP)}, BERKAS = ${JSON.stringify(BERKAS)}, UJI = !!window.__uji;
const DATA = { jurus: YTJurus.DAFTAR.map((j, i) => ({ id: j.id, nama: j.nama, kel: j.kelompok, i })), efek: Object.keys(YTVfx.efek).map((id, i) => ({ id, nama: YTVfx.efek[id].label, kel: YTVfx.efek[id].kelompok, i })) }, RASIO = { jurus: '16 / 9', efek: '5 / 4' };
let tab = 'jurus', kini = ['jurus', 'nagaApi'], X = null, C = null, P, A, t = 0, jalan = true, laju = 1, lama = 0;
const teks = (el, s) => { const e = document.createElement(el); e.textContent = s; return e; };
const susun = () => { const L = DATA[tab], wadah = $('#isi'), brs = Math.ceil(L.length / 8); wadah.replaceChildren(); for (const k of [...new Set(L.map(x => x.kel))]) { const ul = document.createElement('ul'); for (const x of L.filter(x => x.kel === k)) { const li = document.createElement('li'), b = document.createElement('button'), g = document.createElement('i'); b.className = 'kartu'; b.dataset.id = x.id; b.setAttribute('aria-pressed', kini[0] === tab && kini[1] === x.id); g.style.cssText = 'aspect-ratio:' + RASIO[tab] + ';background-image:url(sampul-' + tab + '.jpg);background-position:' + (x.i % 8) / 7 * 100 + '% ' + Math.floor(x.i / 8) / (brs - 1) * 100 + '%'; b.append(g, teks('span', x.nama)); li.append(b); ul.append(li); } wadah.append(teks('h2', k), ul); } $('#tab-jurus').setAttribute('aria-pressed', tab === 'jurus'); $('#tab-efek').setAttribute('aria-pressed', tab === 'efek'); };
const pilih = (jenis, id) => { kini = [jenis, id]; $('#nama').textContent = DATA[jenis].find(x => x.id === id).nama; document.querySelectorAll('.kartu').forEach(b => b.setAttribute('aria-pressed', jenis === tab && b.dataset.id === id)); if (!C) return; C.jurus.bersih(); C.efek.bersih(); A.G.visible = true; P.bola.visible = true; X = C[jenis].siapkan(id); t = 0; jalan = true; $('#jeda').setAttribute('aria-pressed', false); };
$('#tab-jurus').onclick = () => { tab = 'jurus'; susun(); $('#daftar').scrollTop = 0; }; $('#tab-efek').onclick = () => { tab = 'efek'; susun(); $('#daftar').scrollTop = 0; };
$('#isi').onclick = e => { const b = e.target.closest('.kartu'); if (b) pilih(tab, b.dataset.id); };
const sakelar = (id, f) => $(id).onclick = e => { const v = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', v); f(v); };
sakelar('#jeda', v => jalan = !v); sakelar('#lambat', v => laju = v ? .3 : 1); sakelar('#tegak', v => { document.body.classList.toggle('tegak', v); ukur(); });
$('#waktu').oninput = e => { if (!X) return; t = +e.target.value * X.dur; jalan = false; $('#jeda').setAttribute('aria-pressed', true); };
const ukur = () => { if (!P) return; const k = $('#layar').getBoundingClientRect(), a = document.body.classList.contains('tegak') ? 9 / 16 : 16 / 9, w = Math.max(2, Math.floor(Math.min(k.width, k.height * a))), h = Math.max(2, Math.floor(w / a)); P.ukuran(w, h, Math.min(k.width < 700 ? 1.6 : 1.5, devicePixelRatio || 1)); cv.style.width = w + 'px'; cv.style.height = h + 'px'; };
const gambar = () => { P.gambar(X.waktu(Math.min(t, X.dur))); $('#waktu').value = Math.min(1, t / X.dur); };
const putar = n => { const d = Math.min(.05, (n - lama) / 1000 || 0); lama = n; if (jalan) { t += d * laju; if (t > X.dur + .5) t = 0; } gambar(); requestAnimationFrame(putar); };
const muat = async () => { let dapat = 0; const B = {}; await Promise.all(BERKAS.map(async f => { const r = await fetch(f); if (!r.ok) throw new Error(f); const rd = r.body.getReader(), L = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; L.push(value); n += value.length; dapat += value.length; $('#maju').value = dapat; } const u = new Uint8Array(n); let i = 0; for (const x of L) { u.set(x, i); i += x.length; } B[f] = u.buffer; }));
  $('#kabar').textContent = 'Menyiapkan lapangan…'; await new Promise(r => setTimeout(r, 30)); P = await YTPanggungVfx(THREE, cv, { gerak: JSON.parse(new TextDecoder().decode(B['gerak.json'])), samples: innerWidth < 700 ? 2 : 4, rumput: innerWidth < 700 ? 18000 : 40000 }); A = await P.pelaku(B['ronaldo.glb'].slice(0)); const M = {}; for (const [k, f, id] of KP) M[k] = await P.pelaku(B[f].slice(0), { siap: x => id && YTKostum.pasang(THREE, x, YTBola.resep(id)) });
  const e = YTContohVfx(P, A); C = { efek: e, jurus: YTJurus(P, A, M) }; ukur(); pilih(...kini); new ResizeObserver(ukur).observe($('#layar')); $('#muat').hidden = true; window.__siap = 1; if (!UJI) requestAnimationFrame(putar); };
window.__lihat = (j, id, x) => { pilih(j, id); t = X.dur * x; gambar(); }; susun(); $('#nama').textContent = 'Naga Api';
muat().catch(e => { console.error(e); $('#maju').hidden = true; $('#kabar').textContent = 'Gagal dimuat. Coba muat ulang halaman ini.'; });
}</script></body></html>`);
console.log(O, (fs.readdirSync(O).reduce((a, f) => a + fs.statSync(O + '/' + f).size, 0) / 1048576).toFixed(1) + ' MB');
