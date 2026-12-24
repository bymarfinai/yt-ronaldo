#!/usr/bin/env node
/* Halaman "Pemain bola kartun": cari pemain, ganti baju timnas/klub, putar geraknya. Jalankan bola/potret.mjs dulu (gambar kecilnya).
     node bola/pratinjau.mjs [--out dist/bola/index.html]      hasil: index.html + timnas.webp + klub.webp di folder yang sama */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), i0 = process.argv.indexOf('--out'), OUT = path.resolve(ROOT, i0 > 0 ? process.argv[i0 + 1] : 'dist/bola/index.html');
const KLIP = ['tripo:idle', 'tripo:football_pass', 'tripo:football_save', 'tripo:football_catch', 'tripo:run', 'tripo:walk', 'tripo:jump', 'tripo:warm_up', 'tripo:cheer', 'tripo:victory_celebration', 'tripo:clap', 'tripo:greet_02', 'tripo:fold_arms', 'tripo:frustrated_01', 'tripo:sob', 'tripo:dance_01'];
fs.mkdirSync(path.dirname(OUT), { recursive: true }); execFileSync('node', [path.join(ROOT, 'tools/tripo/galeri-tripo.mjs'), '--klip', KLIP.join(','), '--out', OUT], { stdio: ['ignore', 'ignore', 'inherit'] });
const berkas = ['pemain', 'klub', 'pindah', 'tim']; for (const f of berkas) await import(`./${f}.js`); const B = globalThis.YTBola, n = Object.keys(B.PEMAIN).length;
let h = fs.readFileSync(OUT, 'utf8'); const potong = (a, b) => { const i = h.indexOf(a), j = h.indexOf(b, i); if (i < 0 || j < 0) throw new Error('penanda hilang: ' + a); const x = h.slice(i, j); h = h.slice(0, i) + h.slice(j); return x; };
const kepala = `<title>Pemain bola kartun</title>
<meta name="claude:search" content="Stok pemain bola kartun 3D: ${n} pemain aktif dari ${Object.keys(B.TIM).length} timnas, tiap orang punya baju timnas dan baju klub. Cari nama, negara, atau klub, lalu putar pemainnya di lapangan dan pilih geraknya.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Barlow:wght@400;600&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0f1a13);--ink:light-dark(#11211a,#eef5ec);--abu:light-dark(#52635a,#a9baae);--garis:light-dark(#cfd9d0,#2d3d33);--isi:light-dark(#eef3ec,#1a281f);--tua:#14532b;--kuning:#ffd21f}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Barlow,system-ui,sans-serif;overflow-x:clip}
h1,h2,#nama{font-family:"Barlow Condensed",Barlow,sans-serif;font-weight:700;line-height:1.05;margin:0}h1{font-size:clamp(34px,5vw,48px)}
header{background:var(--tua);color:#fff;padding:14px max(4vw,16px);display:flex;flex-wrap:wrap;gap:2px 24px;align-items:baseline}header p{margin:0;max-width:62ch}
main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}
.panggung{background:#4a9f47;color:#0d1f14;position:sticky;top:0;align-self:start}.papan{position:relative}
#v{display:block;width:100%;height:min(66vh,620px);touch-action:pan-y;cursor:grab}
#kartu{position:absolute;left:max(4vw,16px);top:14px;pointer-events:none}#nama{font-size:34px;max-width:11ch}#asal{margin:4px 0 0;font-weight:600}
#rakit{position:absolute;right:16px;top:16px;background:#11211a;color:#fff;padding:6px 14px;border-radius:99px;font-weight:600}
.kendali{display:flex;flex-wrap:wrap;gap:8px;padding:12px max(4vw,16px)}
button,select,input{font:inherit;font-size:16px;min-height:44px;border:1px solid var(--garis);border-radius:8px;background:var(--isi);color:var(--ink);padding:6px 14px}button{cursor:pointer;font-weight:600}
.kendali select,.kendali button{background:#fff;color:#11211a;border-color:#2c6b31}button[aria-pressed=true]{background:#11211a;color:#fff}.baju button[aria-pressed=true]{background:var(--kuning);color:#11211a}.baju{display:flex}.baju button{border-radius:8px 0 0 8px}.baju button+button{border-radius:0 8px 8px 0;border-left:0}
:focus-visible{outline:3px solid #1240e0;outline-offset:2px}
.sisi{padding:16px max(3vw,16px) 40px}.cari{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cari input{grid-column:1/-1}.cari select{width:100%}
#jumlah{margin:12px 0 8px;color:var(--abu)}#kisi{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
#kisi button{padding:0;overflow:hidden;text-align:left;display:block;border:2px solid transparent;font-size:14px;line-height:1.2;background:var(--isi);color:var(--ink)}#kisi button[aria-pressed=true]{border-color:var(--kuning);background:#11211a;color:#fff}
#kisi i{display:block;aspect-ratio:1;background-color:#8fc9a0;background-size:2400% auto}#kisi b{display:block;padding:6px 8px 0;font-weight:600}#kisi span{display:block;padding:0 8px 8px;font-size:13px;opacity:.75}
#lagi{margin:14px 0;width:100%}#ket{color:var(--abu);font-size:15px;max-width:66ch}.sembunyi{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none!important}
@media(max-width:820px){main{grid-template-columns:minmax(0,1fr)}.panggung{position:static}#v{height:52vh}}
</style>`;
potong('<title>', '</head>'); h = h.replace('</head>', () => kepala + '</head>'); const opsi = potong('<optgroup', '</select>'); potong('<header>', '<script>');
const badan = `<header><h1>Pemain bola kartun</h1><p>${n} pemain aktif, ${Object.keys(B.TIM).length} timnas. Tiap orang punya baju timnas dan baju klub.</p></header>
<main><section class="panggung"><div class="papan"><canvas id="v" aria-label="Pemain 3D di lapangan; seret untuk memutar"></canvas><div id="kartu"><p id="nama"></p><p id="asal"></p></div><div id="rakit" role="status">Merakit…</div></div>
<div class="kendali"><div class="baju" role="group" aria-label="Baju"><button id="bt" aria-pressed="true">Timnas</button><button id="bk" aria-pressed="false">Klub</button></div><label class="sembunyi" for="k">Gerak</label><select id="k">${opsi}</select><button id="blk">Lihat punggung</button><button id="dk" aria-pressed="false">Dekatkan muka</button><button id="p" aria-pressed="true">Jeda</button><button id="salin">Salin resep</button></div>
<div class="sembunyi" aria-hidden="true"><select id="tk" tabindex="-1"><option value="0">0</option></select><select id="ek" tabindex="-1"><option value=""></option></select><button id="bc" tabindex="-1"></button><select id="ly" tabindex="-1"><option value="1">1</option></select><select id="sp" tabindex="-1"><option value="1">1</option></select><button id="tl" tabindex="-1"></button><select id="mk" tabindex="-1"><option value="bulat">bulat</option></select><div id="info"></div><div id="ukur"></div></div></section>
<section class="sisi"><div class="cari"><label class="sembunyi" for="q">Cari pemain</label><input id="q" type="search" placeholder="Cari nama, negara, atau klub"><label class="sembunyi" for="fn">Negara</label><select id="fn"></select><label class="sembunyi" for="fk">Klub</label><select id="fk"></select></div><p id="jumlah" role="status"></p><div id="kisi"></div><button id="lagi">Tampilkan lagi</button>
<p id="ket">Mukanya karikatur dari ciri khas tiap orang (rambut, brewok, alis, hidung, postur), jadi tingkat miripnya tidak sama. Baju dibuat dari warna dan motif jersey musim ini, tanpa lambang, sponsor, atau logo merek. Tanda “?” di nomor berarti sumbernya belum pasti.</p></section></main>`;
h = h.replace('</head><body>', () => '</head><body>' + badan);
const awal = 'IDN-jay-idzes';
const naskah = `<script>${berkas.map(f => fs.readFileSync(path.join(ROOT, 'bola', f + '.js'), 'utf8')).join('')}
{const $=i=>document.getElementById(i),B=YTBola,L=Object.keys(B.PEMAIN),polos=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase(),cari=L.map(i=>{const r=B.PEMAIN[i];return polos([r.nama,r.negara,r.klub||''].join(' '))});
let ke='${awal}',baju='timnas',batas=48,jeda=0;
const isiPilih=(e,a,b)=>{e.replaceChildren(new Option(a,''),...b.map(([v,t])=>new Option(t,v)))};
isiPilih($('fn'),'Semua negara',Object.keys(B.TIM).map(t=>[t,B.JERSEY[t][0]+' ('+B.TIM[t].length+')']));isiPilih($('fk'),'Semua klub',Object.keys(B.KLUB).sort((a,b)=>a.localeCompare(b)).map(k=>[k,k+' ('+B.KLUB[k].length+')']));
const sumber=()=>baju==='klub'?'klub.webp':'timnas.webp',baris=Math.ceil(L.length/24);
function daftar(){const q=polos($('q').value.trim()),n=$('fn').value,k=$('fk').value,H=L.map((id,i)=>i).filter(i=>{const r=B.PEMAIN[L[i]];return(!q||cari[i].includes(q))&&(!n||r.tim===n)&&(!k||r.klub===k)});
 $('jumlah').textContent=H.length?H.length+' pemain':'Tidak ada yang cocok. Coba nama yang lebih pendek.';$('lagi').hidden=H.length<=batas;
 $('kisi').replaceChildren(...H.slice(0,batas).map(i=>{const r=B.PEMAIN[L[i]],b=document.createElement('button'),g=document.createElement('i'),t=document.createElement('b'),s=document.createElement('span');g.style.backgroundImage='url('+sumber()+')';g.style.backgroundPosition=(i%24)/23*100+'% '+Math.floor(i/24)/(baris-1)*100+'%';t.textContent=r.nama;s.textContent=baju==='klub'?r.klub||'Tanpa klub':r.negara;b.append(g,t,s);b.dataset.id=L[i];b.setAttribute('aria-pressed',L[i]===ke);b.onclick=()=>{ke=b.dataset.id;tampil()};return b}))}
const siap=async()=>{while(!window.__siap)await new Promise(r=>setTimeout(r,60));$('rakit').hidden=true};
function kartu(){const r=B.PEMAIN[ke],pk=baju==='klub'&&r.klub;$('nama').textContent=r.nama;$('asal').textContent=(pk?r.klub:r.negara)+' · '+(pk?(r.nomorKlub||r.nomor)+(!r.nomorKlub||r.nomorKlubRagu?'?':''):r.nomor)+(r.pensiunTimnas&&!pk?' · sudah pamit dari timnas':'');$('bk').disabled=!r.klub;$('bt').setAttribute('aria-pressed',!pk);$('bk').setAttribute('aria-pressed',!!pk)}
const resep=()=>B.resep(ke,baju==='klub'&&B.PEMAIN[ke].klub?'klub':undefined);
function tampil(){kartu();for(const b of $('kisi').children)b.setAttribute('aria-pressed',b.dataset.id===ke);$('rakit').hidden=false;clearTimeout(jeda);jeda=setTimeout(()=>{window.__resep(resep());siap()},80)}
const ganti=j=>{baju=j;daftar();tampil()};$('bt').onclick=()=>ganti('timnas');$('bk').onclick=()=>ganti('klub');
for(const i of ['q','fn','fk'])$(i).oninput=()=>{batas=48;daftar()};$('lagi').onclick=()=>{batas+=96;daftar()};
let blk=false;$('blk').onclick=()=>{blk=!blk;window.__putar(blk?Math.PI+.25:.35);$('blk').textContent=blk?'Lihat depan':'Lihat punggung'};
$('salin').onclick=async()=>{const t=JSON.stringify(resep());try{await navigator.clipboard.writeText(t);$('salin').textContent='Tersalin'}catch{$('salin').textContent='Gagal menyalin'}setTimeout(()=>$('salin').textContent='Salin resep',1600)};
const pb=$('p');new MutationObserver(()=>{const t=pb.getAttribute('aria-pressed')==='true'?'Jeda':'Putar';if(pb.textContent!==t)pb.textContent=t}).observe(pb,{childList:true});
const mulaiDari=d=>{if(d&&B.PEMAIN[d.ke]){ke=d.ke;baju=d.baju}daftar();if(ke!=='${awal}'||baju!=='timnas')tampil();else{kartu();siap()}};
window.claude?.hot?.snapshot?.(()=>({ke,baju}));window.claude?.hot?.ready?window.claude.hot.ready(mulaiDari):mulaiDari(window.claude?.hot?.data);}
</script>`;
h = h.replace('<script>', () => `<script>window.__latar=['#8fcdec','#4a9f47'];window.__awal=[${JSON.stringify(B.resep(awal))},'tripo:idle'];window.__fokus=null;window.__zy=.86;window.__zd=4.3</script><script>`).replace('</body>', () => naskah + '</body>');
fs.writeFileSync(OUT, h); console.log(OUT, (fs.statSync(OUT).size / 1048576).toFixed(1) + ' MB,', n, 'pemain');
