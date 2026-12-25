"""Pratinjau yang bisa diputar di browser (gambar kecil + suara + teks), tanpa membuat MP4. Hasilnya satu folder: index.html, lembar gambar, suara.
   python3 adegan/pratinjau.py folder_keluar his=folder,suara.wav kecil=folder,suara.wav [fps=12]
Dibuka lewat halaman (artifact atau server), bukan dari kartu berkas di aplikasi: di situ pemutarnya tidak jalan."""
import sys, os, glob, json, subprocess
from PIL import Image
from gabung import TEKS
JUDUL = dict(kursihis='HIS style', his='HIS style', fdor='FDOR style', kecil='FDOR style', bangku='FDOR style', kursi='FDOR style'); KET = dict(kursihis='Who Took Ronaldo\'s Seat? Kamera bergerak, naskah narator jadi teks (belum bersuara)', kursi='Who Took Ronaldo\'s Seat? 45 detik pertama, tanpa kata', bangku='Tanpa kata: dari bangku cadangan ke masa kecil, lalu masuk lapangan', his='Ada narator, kamera bergerak, teks kecil', fdor='Tanpa kata, kamera tenang, warna yang bercerita', kecil='Too Small: tanpa kata, sudut kamera mengikuti ukuran FDOR')
# kursihis: teks (ucapan narator dipotong per 1-4 kata) dan kartu keterangan laga dibaca dari kursi-his.json
KARTU = dict(kursi=[(.3, 2.9, "2 DEC 2022 · SOUTH KOREA 1-1 PORTUGAL · 65'"), (3, 4.1, 'LATER'), (5.6, 8.9, '6 DEC 2022 · PORTUGAL v SWITZERLAND · ROUND OF 16'), (11.5, 13, "17' · 1-0"), (15.1, 16.6, "51' · 3-0"), (18.46, 20, "67' · 5-1"), (23.7, 26.3, 'PORTUGAL 5-1 SWITZERLAND'), (31.5, 33.3, 'FULL TIME · 6-1'), (36.4, 38.9, '10 DEC 2022 · MOROCCO 1-0 PORTUGAL · QUARTER-FINAL'), (39, 41.5, "51' · MOROCCO 1-0 PORTUGAL")])
def waktu_kursihis():
    T, K, t = [], [], 0
    for b in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kursi-his.json')))['bidikan']:
        for x, y, s in b['ucap']:
            p = s.split('|'); n = sum(map(len, p)); c = 0
            for q in p: T.append((round(t + x + (y - x) * c / n, 2), round(t + x + (y - x) * (c + len(q)) / n, 2), q)); c += len(q)
        K += [(round(t + x, 2), round(t + y, 2), s) for x, y, s in b.get('kartu', [])]; t += b['lama']
    return T, K
TEKS['kursihis'], KARTU['kursihis'] = waktu_kursihis()
o = sys.argv[1]; os.makedirs(o, exist_ok=True); fps = 12; D = []; W, H, KL, BR = 640, 360, 3, 4
for a in sys.argv[2:]:
    if a.startswith('fps='): fps = int(a[4:]); continue
    g, r = a.split('='); map_, wav = r.split(','); F = sorted(glob.glob(map_ + '/*.jpg')); n = KL * BR; L = []
    for k in range(0, len(F), n):
        im = Image.new('RGB', (W * KL, H * BR))
        for i, f in enumerate(F[k:k + n]): im.paste(Image.open(f).convert('RGB').resize((W, H)), (i % KL * W, i // KL * H))
        L.append(f'{g}-{k // n:02d}.webp'); im.save(f'{o}/{L[-1]}', quality=78, method=4)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-15:TP=-3:LRA=14', '-ar', '44100', '-b:a', '128k', f'{o}/{g}.mp3'], check=True)
    D.append(dict(id=g, judul=JUDUL[g], ket=KET[g], teks=TEKS.get(g, []), kartu=KARTU.get(g, []), n=len(F), lembar=L, suara=g + '.mp3'))
HTML = """<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Pratinjau gaya HIS dan FDOR</title><meta name="claude:search" content="Pemutar pratinjau animasi 3D pendek tentang Ronaldo, dalam dua gaya: FDOR tanpa kata (Who Took Ronaldo's Seat) dan HIS dengan kamera bergerak dan naskah narator. Ada tombol ganti gaya, putar, jeda, dan geser. Nama lain: animatic, video preview, storyboard player."><meta name="viewport" content="width=device-width,initial-scale=1"><style>
:root{color-scheme:dark}*{box-sizing:border-box;min-width:0}body{margin:0;background:#17191b;color:#f1f0ec;font:16px/1.45 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:16px}button{font:inherit;cursor:pointer;color:inherit}
.gaya{display:flex;gap:8px;margin-bottom:12px}.gaya button{flex:1;text-align:start;padding:10px 14px;border:0;border-radius:8px;background:#26292c}.gaya small{display:block;color:#b9b8b2;font-size:13px}.gaya [aria-pressed=true]{background:#1f5fbf}.gaya [aria-pressed=true] small{color:#dfe9f8}
.layar{position:relative;aspect-ratio:16/9;background:#000;border-radius:8px;overflow:hidden;cursor:pointer}canvas{width:100%;height:100%;display:block}
#teks{position:absolute;inset:auto 0 7%;text-align:center;font-weight:700;font-size:clamp(16px,3.6vw,34px);text-shadow:0 0 6px #000,0 1px 3px #000,0 0 2px #000;color:#fff;pointer-events:none}
#kartu{position:absolute;top:4%;left:2.5%;max-width:95%;padding:.35em .75em;background:rgba(10,14,24,.82);font-weight:700;font-size:clamp(10px,2vw,19px);letter-spacing:.02em;pointer-events:none}#kartu:empty{display:none}
#besar{position:absolute;inset:0;margin:auto;width:84px;height:84px;border-radius:50%;border:0;background:#1f5fbf;color:#fff;font-size:15px;font-weight:600}#besar[hidden]{display:none}
.bawah{display:flex;align-items:center;gap:12px;margin-top:12px}#putar{min-width:92px;min-height:44px;border:0;border-radius:8px;background:#1f5fbf;color:#fff;font-weight:600}#geser{flex:1;height:44px;accent-color:#5b97ea}#jam{font-variant-numeric:tabular-nums;color:#b9b8b2;min-width:84px;text-align:end}#pesan{color:#ffc9b8;min-height:1.5em;margin:6px 0}button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
</style></head><body><main><div class="gaya" id="gaya"></div><div class="layar" id="layar"><canvas id="k" width="640" height="360"></canvas><div id="teks"></div><div id="kartu"></div><button id="besar">Memuat</button></div>
<div class="bawah"><button id="putar" disabled>Putar</button><input id="geser" type="range" min="0" max="1000" value="0" aria-label="Posisi"><span id="jam"></span></div><p id="pesan" role="status"></p></main><script>{
const FPS=__FPS__,KL=__KL__,N=__N__,D=__DATA__,$=i=>document.getElementById(i),c=$('k').getContext('2d'),bunyi=new Audio();let kini,posisi=0,mulai=0,main=false,bersuara=false,ke=0;
const dur=()=>kini.n/FPS,waktu=()=>!main?posisi:Math.min(dur(),bersuara?bunyi.currentTime:posisi+(performance.now()-mulai)/1000),pesan=s=>$('pesan').textContent=s;
// berkas disimpan mentah; yang dibuka jadi gambar cuma lembar yang sedang dipakai dan dua berikutnya, supaya ringan di HP
const ambil=(u,k)=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{throw Error('gambar '+(k+1))});
const muat=d=>d.janji||(d.selesai=0,d.img=[],d.url_=[],d.janji=Promise.all(d.lembar.map((u,k)=>ambil(u,k).then(x=>{d.url_[k]=x;d.selesai++;if(d===kini&&!d.siap)$('besar').textContent=Math.round(d.selesai/d.lembar.length*100)+'%'})).concat(fetch(d.suara).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{d.url=URL.createObjectURL(b)}).catch(()=>{d.url=d.suara}))).then(()=>{d.siap=true}));
const buka=(d,a)=>{d.img.forEach((x,k)=>{if(k<a||k>a+2)delete d.img[k]});for(let k=a;k<Math.min(a+3,d.lembar.length);k++)if(!d.img[k]){const i=d.img[k]=new Image();i.src=d.url_[k];i.decode().then(()=>{i.ada=true;if(d===kini&&!main)gambar()}).catch(()=>{})}return d.img[a]};
D.forEach(d=>{const b=document.createElement('button'),s=document.createElement('small');b.textContent=d.judul;s.textContent=d.ket;b.append(s);b.onclick=()=>pilih(d);d.tombol=b;$('gaya').append(b)});
function gambar(){const t=waktu(),f=Math.min(kini.n-1,Math.floor(t*FPS+1e-4)),i=buka(kini,Math.floor(f/N)),k=f%N;if(i.ada)c.drawImage(i,k%KL*640,Math.floor(k/KL)*360,640,360,0,0,640,360);const s=kini.teks.find(x=>t>=x[0]&&t<x[1]);$('teks').textContent=s?s[2]:'';const q=kini.kartu.find(x=>t>=x[0]&&t<x[1]);$('kartu').textContent=q?q[2]:'';$('geser').value=t/dur()*1000;$('jam').textContent=t.toFixed(1)+' / '+dur().toFixed(1)}
function henti(){ke++;if(main)posisi=waktu();main=false;bunyi.pause();$('putar').textContent='Putar';$('besar').hidden=false}
async function pilih(d){henti();kini=d;posisi=0;pesan('');D.forEach(x=>x.tombol.setAttribute('aria-pressed',x===d));$('putar').disabled=true;$('besar').textContent='Memuat';$('teks').textContent=$('kartu').textContent='';try{await muat(d)}catch(e){d.janji=null;if(d===kini){$('besar').textContent='Ulangi';pesan('Gagal memuat '+e.message+'. Tekan Ulangi.')}return}if(d!==kini)return;bunyi.src=d.url;bunyi.load();$('putar').disabled=false;$('besar').textContent='Putar';gambar()}
function putar(){const n=++ke;if(posisi>=dur()-.05)posisi=0;bersuara=false;mulai=performance.now();main=true;$('putar').textContent='Jeda';$('besar').hidden=true;pesan('');
try{bunyi.currentTime=posisi}catch(e){}const p=bunyi.play();if(p)p.then(()=>{if(n!==ke)return;if(Math.abs(bunyi.currentTime-waktu())>.08)bunyi.currentTime=waktu();bersuara=true}).catch(e=>{if(n===ke&&main)pesan('Gambar jalan, tapi suaranya ditolak browser ('+e.name+').')});
(function ulang(){if(!main||n!==ke)return;gambar();if(waktu()>=dur()-.04||(bersuara&&bunyi.ended)){posisi=dur();main=false;henti();gambar();return}requestAnimationFrame(ulang)})()}
const ganti=()=>{if(!kini.siap){if(!kini.janji)pilih(kini);return}if(main){henti();gambar()}else putar()};$('putar').onclick=ganti;$('layar').onclick=ganti;$('geser').oninput=e=>{if(!kini.siap)return;const p=main;henti();posisi=e.target.value/1000*dur();gambar();if(p)putar()};
pilih(D[0]);
}</script></body></html>"""
for k, v in dict(__FPS__=fps, __KL__=KL, __N__=KL * BR, __DATA__=json.dumps(D)).items(): HTML = HTML.replace(k, str(v))
open(o + '/index.html', 'w').write(HTML); print(o, f'{sum(os.path.getsize(f) for f in glob.glob(o + "/*")) / 1e6:.1f} MB', len(glob.glob(o + '/*')), 'berkas')
