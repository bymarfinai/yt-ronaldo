"""Pratinjau yang bisa diputar di browser (satu berkas HTML: gambar kecil + suara + teks), tanpa membuat MP4.
   python3 adegan/pratinjau.py keluar.html his=folder,suara.wav fdor=folder,suara.wav [fps=12]"""
import sys, io, glob, json, base64, subprocess
from PIL import Image
from gabung import TEKS
JUDUL = dict(his='HIS style', fdor='FDOR style'); KET = dict(his='Pakai narator, kamera bergerak, ada teks kecil', fdor='Tanpa kata, kamera tenang, warna yang bercerita')
keluar = sys.argv[1]; fps = 12; D = []
b64 = lambda b: base64.b64encode(b).decode()
for a in sys.argv[2:]:
    if a.startswith('fps='): fps = int(a[4:]); continue
    g, r = a.split('='); map_, wav = r.split(','); G = []
    for f in sorted(glob.glob(map_ + '/*.jpg')): o = io.BytesIO(); Image.open(f).convert('RGB').save(o, 'WEBP', quality=74, method=4); G.append(b64(o.getvalue()))
    s = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=14', '-ar', '44100', '-b:a', '128k', '-f', 'mp3', '-'], capture_output=True, check=True).stdout
    D.append(dict(id=g, judul=JUDUL[g], ket=KET[g], teks=TEKS[g], gambar=G, suara=b64(s)))
HTML = """<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pratinjau HIS dan FDOR</title><style>
*{box-sizing:border-box}body{margin:0;background:#14161a;color:#e9e6df;font:16px/1.45 system-ui,sans-serif;display:flex;justify-content:center}main{width:min(1000px,100%);padding:16px}
.gaya{display:flex;gap:8px;margin-bottom:12px}.gaya button{flex:1;text-align:left;padding:10px 14px;border:1px solid #363a43;border-radius:8px;background:#1d2026;color:inherit;font:inherit;cursor:pointer}.gaya button small{display:block;color:#a5a49e;font-size:13px}.gaya button[aria-pressed=true]{border-color:#e8b45a;background:#2a261d}
.layar{position:relative;aspect-ratio:16/9;background:#000;border-radius:8px;overflow:hidden;cursor:pointer}canvas{width:100%;height:100%;display:block}
.teks{position:absolute;left:0;right:0;bottom:7%;text-align:center;font-weight:700;font-size:clamp(15px,3.6vw,34px);text-shadow:0 0 6px #000,0 1px 3px #000,0 0 2px #000;color:#fff;pointer-events:none}
.main{position:absolute;inset:0;margin:auto;width:76px;height:76px;border-radius:50%;border:0;background:#e8b45a;color:#14161a;font-size:28px;cursor:pointer}.main[hidden]{display:none}
.bawah{display:flex;align-items:center;gap:12px;margin-top:12px}.bawah button{min-width:92px;padding:9px 14px;border:0;border-radius:8px;background:#e8b45a;color:#14161a;font:600 15px system-ui;cursor:pointer}input{flex:1;accent-color:#e8b45a;min-width:0}output{font-variant-numeric:tabular-nums;color:#a5a49e;min-width:84px;text-align:right}button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
</style></head><body><main><div class="gaya" id="gaya"></div><div class="layar" id="layar"><canvas id="k" width="640" height="360"></canvas><div class="teks" id="teks"></div><button class="main" id="besar" aria-label="Putar">&#9654;</button></div>
<div class="bawah"><button id="putar">Putar</button><input id="geser" type="range" min="0" max="1000" value="0" aria-label="Posisi"><output id="jam"></output></div></main><script>
const FPS=__FPS__,D=__DATA__,$=i=>document.getElementById(i),c=$('k').getContext('2d');let A,S,kini,posisi=0,mulai=0,main=false,ke=0;
const biner=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer,dur=()=>kini.gambar.length/FPS,waktu=()=>main?Math.min(dur(),posisi+A.currentTime-mulai):posisi;
D.forEach(d=>{const b=document.createElement('button');b.innerHTML=d.judul+'<small>'+d.ket+'</small>';b.onclick=()=>pilih(d);d.tombol=b;$('gaya').append(b)});
function siap(d){return d.img||(d.img=d.gambar.map(g=>{const i=new Image();i.src='data:image/webp;base64,'+g;return i}))}
function pilih(d){henti();kini=d;posisi=0;siap(d);D.forEach(x=>x.tombol.setAttribute('aria-pressed',x===d));const i=d.img[0];i.complete?gambar():i.onload=gambar}
function gambar(){const t=waktu(),i=kini.img[Math.min(kini.img.length-1,Math.floor(t*FPS+1e-4))];if(i.complete&&i.naturalWidth)c.drawImage(i,0,0,640,360);const s=kini.teks.find(x=>t>=x[0]&&t<x[1]);$('teks').textContent=s?s[2]:'';$('geser').value=t/dur()*1000;$('jam').textContent=t.toFixed(1)+' / '+dur().toFixed(1)}
function henti(){ke++;if(main)posisi=waktu();main=false;if(S){try{S.stop()}catch(e){}S=null}$('putar').textContent='Putar';$('besar').hidden=false}
async function putar(){const n=++ke;A=A||new (window.AudioContext||window.webkitAudioContext)();A.resume();if(!kini.bunyi)kini.bunyi=await A.decodeAudioData(biner(kini.suara));if(n!==ke)return;if(posisi>=dur()-.05)posisi=0;S=A.createBufferSource();S.buffer=kini.bunyi;S.connect(A.destination);S.start(0,posisi);mulai=A.currentTime;main=true;$('putar').textContent='Jeda';$('besar').hidden=true;(function ulang(){if(!main||n!==ke)return;gambar();if(waktu()>=dur()-.01){henti();return}requestAnimationFrame(ulang)})()}
const ganti=()=>main?(henti(),gambar()):putar();$('putar').onclick=ganti;$('layar').onclick=ganti;$('geser').oninput=e=>{const p=main;henti();posisi=e.target.value/1000*dur();gambar();if(p)putar()};pilih(D[0]);
</script></body></html>"""
open(keluar, 'w').write(HTML.replace('__FPS__', str(fps)).replace('__DATA__', json.dumps(D))); print(keluar, f'{len(open(keluar).read()) / 1e6:.1f} MB', [len(d['gambar']) for d in D])
