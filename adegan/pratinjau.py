"""Pratinjau yang bisa diputar di browser (gambar kecil + suara + teks), tanpa membuat MP4. Hasilnya satu folder: index.html, lembar gambar, suara.
   python3 adegan/pratinjau.py folder_keluar his=folder,suara.wav kecil=folder,suara.wav [fps=12]
Dibuka lewat halaman (artifact atau server), bukan dari kartu berkas di aplikasi: di situ pemutarnya tidak jalan."""
import sys, os, glob, json, subprocess
from PIL import Image
from gabung import TEKS
JUDUL = dict(his='HIS style', fdor='FDOR style', kecil='FDOR style', bangku='FDOR style', kursi='FDOR style'); KET = dict(kursi='Who Took Ronaldo\'s Seat? 45 detik pertama, tanpa kata', bangku='Tanpa kata: dari bangku cadangan ke masa kecil, lalu masuk lapangan', his='Ada narator, kamera bergerak, teks kecil', fdor='Tanpa kata, kamera tenang, warna yang bercerita', kecil='Too Small: tanpa kata, sudut kamera mengikuti ukuran FDOR')
o = sys.argv[1]; os.makedirs(o, exist_ok=True); fps = 12; D = []; W, H, KL, BR = 640, 360, 3, 4
for a in sys.argv[2:]:
    if a.startswith('fps='): fps = int(a[4:]); continue
    g, r = a.split('='); map_, wav = r.split(','); F = sorted(glob.glob(map_ + '/*.jpg')); n = KL * BR; L = []
    for k in range(0, len(F), n):
        im = Image.new('RGB', (W * KL, H * BR))
        for i, f in enumerate(F[k:k + n]): im.paste(Image.open(f).convert('RGB').resize((W, H)), (i % KL * W, i // KL * H))
        L.append(f'{g}-{k // n:02d}.webp'); im.save(f'{o}/{L[-1]}', quality=78, method=4)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=14', '-ar', '44100', '-b:a', '128k', f'{o}/{g}.mp3'], check=True)
    D.append(dict(id=g, judul=JUDUL[g], ket=KET[g], teks=TEKS.get(g, []), n=len(F), lembar=L, suara=g + '.mp3'))
HTML = """<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Pratinjau gaya HIS dan FDOR</title><meta name="claude:search" content="Pemutar pratinjau animasi 3D pendek tentang Ronaldo, dalam dua gaya: FDOR tanpa kata (45 detik pertama Who Took Ronaldo's Seat) dan HIS dengan narator. Ada tombol ganti gaya, putar, jeda, dan geser. Nama lain: animatic, video preview, storyboard player."><meta name="viewport" content="width=device-width,initial-scale=1"><style>
:root{color-scheme:dark}*{box-sizing:border-box;min-width:0}body{margin:0;background:#17191b;color:#f1f0ec;font:16px/1.45 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:16px}button{font:inherit;cursor:pointer;color:inherit}
.gaya{display:flex;gap:8px;margin-bottom:12px}.gaya button{flex:1;text-align:start;padding:10px 14px;border:0;border-radius:8px;background:#26292c}.gaya small{display:block;color:#b9b8b2;font-size:13px}.gaya [aria-pressed=true]{background:#1f5fbf}.gaya [aria-pressed=true] small{color:#dfe9f8}
.layar{position:relative;aspect-ratio:16/9;background:#000;border-radius:8px;overflow:hidden;cursor:pointer}canvas{width:100%;height:100%;display:block}
#teks{position:absolute;inset:auto 0 7%;text-align:center;font-weight:700;font-size:clamp(16px,3.6vw,34px);text-shadow:0 0 6px #000,0 1px 3px #000,0 0 2px #000;color:#fff;pointer-events:none}
#besar{position:absolute;inset:0;margin:auto;width:84px;height:84px;border-radius:50%;border:0;background:#1f5fbf;color:#fff;font-size:15px;font-weight:600}#besar[hidden]{display:none}
.bawah{display:flex;align-items:center;gap:12px;margin-top:12px}#putar{min-width:92px;min-height:44px;border:0;border-radius:8px;background:#1f5fbf;color:#fff;font-weight:600}#geser{flex:1;height:44px;accent-color:#5b97ea}#jam{font-variant-numeric:tabular-nums;color:#b9b8b2;min-width:84px;text-align:end}#pesan{color:#ffc9b8;min-height:1.5em;margin:6px 0}button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
</style></head><body><main><div class="gaya" id="gaya"></div><div class="layar" id="layar"><canvas id="k" width="640" height="360"></canvas><div id="teks"></div><button id="besar">Memuat</button></div>
<div class="bawah"><button id="putar" disabled>Putar</button><input id="geser" type="range" min="0" max="1000" value="0" aria-label="Posisi"><span id="jam"></span></div><p id="pesan" role="status"></p></main><script>{
const FPS=__FPS__,KL=__KL__,N=__N__,D=__DATA__,$=i=>document.getElementById(i),c=$('k').getContext('2d'),bunyi=new Audio();let kini,posisi=0,mulai=0,main=false,bersuara=false,ke=0;
const dur=()=>kini.n/FPS,waktu=()=>!main?posisi:Math.min(dur(),bersuara?bunyi.currentTime:posisi+(performance.now()-mulai)/1000),pesan=s=>$('pesan').textContent=s;
const muat=d=>d.janji||(d.selesai=0,d.img=d.lembar.map(()=>new Image()),d.janji=Promise.all(d.img.map((i,k)=>new Promise((ya,tidak)=>{i.onload=()=>{d.selesai++;if(d===kini&&!d.siap)$('besar').textContent=Math.round(d.selesai/d.img.length*100)+'%';ya()};i.onerror=()=>tidak(Error('gambar '+(k+1)));i.src=d.lembar[k]})).concat(fetch(d.suara).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{d.url=URL.createObjectURL(b)}).catch(()=>{d.url=d.suara}))).then(()=>{d.siap=true}));
D.forEach(d=>{const b=document.createElement('button'),s=document.createElement('small');b.textContent=d.judul;s.textContent=d.ket;b.append(s);b.onclick=()=>pilih(d);d.tombol=b;$('gaya').append(b)});
function gambar(){const t=waktu(),f=Math.min(kini.n-1,Math.floor(t*FPS+1e-4)),i=kini.img[Math.floor(f/N)],k=f%N;if(i.complete&&i.naturalWidth)c.drawImage(i,k%KL*640,Math.floor(k/KL)*360,640,360,0,0,640,360);const s=kini.teks.find(x=>t>=x[0]&&t<x[1]);$('teks').textContent=s?s[2]:'';$('geser').value=t/dur()*1000;$('jam').textContent=t.toFixed(1)+' / '+dur().toFixed(1)}
function henti(){ke++;if(main)posisi=waktu();main=false;bunyi.pause();$('putar').textContent='Putar';$('besar').hidden=false}
async function pilih(d){henti();kini=d;posisi=0;pesan('');D.forEach(x=>x.tombol.setAttribute('aria-pressed',x===d));$('putar').disabled=true;$('besar').textContent='Memuat';$('teks').textContent='';try{await muat(d)}catch(e){d.janji=null;if(d===kini){$('besar').textContent='Ulangi';pesan('Gagal memuat '+e.message+'. Tekan Ulangi.')}return}if(d!==kini)return;bunyi.src=d.url;bunyi.load();$('putar').disabled=false;$('besar').textContent='Putar';gambar()}
function putar(){const n=++ke;if(posisi>=dur()-.05)posisi=0;bersuara=false;mulai=performance.now();main=true;$('putar').textContent='Jeda';$('besar').hidden=true;pesan('');
try{bunyi.currentTime=posisi}catch(e){}const p=bunyi.play();if(p)p.then(()=>{if(n!==ke)return;if(Math.abs(bunyi.currentTime-waktu())>.08)bunyi.currentTime=waktu();bersuara=true}).catch(e=>{if(n===ke&&main)pesan('Gambar jalan, tapi suaranya ditolak browser ('+e.name+').')});
(function ulang(){if(!main||n!==ke)return;gambar();if(waktu()>=dur()-.04||(bersuara&&bunyi.ended)){posisi=dur();main=false;henti();gambar();return}requestAnimationFrame(ulang)})()}
const ganti=()=>{if(!kini.siap){if(!kini.janji)pilih(kini);return}if(main){henti();gambar()}else putar()};$('putar').onclick=ganti;$('layar').onclick=ganti;$('geser').oninput=e=>{if(!kini.siap)return;const p=main;henti();posisi=e.target.value/1000*dur();gambar();if(p)putar()};
pilih(D[0]).then(()=>muat(D[1]||D[0]).catch(()=>{D[1].janji=null}));
}</script></body></html>"""
for k, v in dict(__FPS__=fps, __KL__=KL, __N__=KL * BR, __DATA__=json.dumps(D)).items(): HTML = HTML.replace(k, str(v))
open(o + '/index.html', 'w').write(HTML); print(o, f'{sum(os.path.getsize(f) for f in glob.glob(o + "/*")) / 1e6:.1f} MB', len(glob.glob(o + '/*')), 'berkas')
