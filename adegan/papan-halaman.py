"""Halaman papan cerita: gambar kasar + suara narator + teks per kata, bisa diputar; di bawahnya daftar bidikan. Juga menulis PAPAN-<NAMA>.md.
   python3 adegan/papan-halaman.py haaland folder_sketsa folder_keluar "Judul" [folder_gerak]      (folder_gerak = hasil film.cjs; terbitkan foldernya sebagai artifact)"""
import json, os, shutil, sys
from PIL import Image
DI = os.path.dirname(os.path.abspath(__file__)); nama, sk, ke, judul = sys.argv[1:5]; os.makedirs(ke, exist_ok=True)
D = json.load(open(f'{DI}/papan-{nama}.json'))['bidikan']; K = json.load(open(f'{DI}/kata-{nama}.json'))
for b in D:
    for g in b['sketsa']: Image.open(f'{sk}/{g}.jpg').convert('RGB').resize((450, 800), Image.LANCZOS).save(f'{ke}/{g}.jpg', quality=82)
GR = None
if len(sys.argv) > 5:
    GR = json.load(open(sys.argv[5] + '/gerak.json'))
    for x in os.listdir(sys.argv[5]):
        if x.endswith('.jpg'): shutil.copy(f'{sys.argv[5]}/{x}', ke)
LK = f'{DI}/../dist/adegan/suara/{nama}-lengkap.mp3'; LK = LK if GR and os.path.exists(LK) else ''; shutil.copy(LK or f'{DI}/../dist/adegan/suara/{nama}.mp3', ke + '/suara.mp3')   # -lengkap = narator + musik + bunyi dari skor.py
# teks 1 sampai 3 kata, tidak melewati tanda baca atau pergantian bidikan
T, g = [], []; potong = {b['a'] for b in D}
for i, k in enumerate(K):
    g.append(k); n = K[i + 1] if i + 1 < len(K) else None
    if len(g) == 3 or k['k'][-1] in '.,?' or not n or any(k['a'] < p <= n['a'] + .02 for p in potong): T.append([g[0]['a'], n['a'] if n and n['a'] - k['b'] < .35 else k['b'] + .15, ' '.join(x['k'] for x in g).rstrip('.,')]); g = []
STATUS = dict(ada='', loker='loker kosong', terowongan='terowongan', tangan='tangan petugas', hp='HP dan tangan', kosong='', kontrak='kontrak dan tanda tangan')
TG = dict(P='Pembuka', U='Tanpa jalan keluar', L='Makin sempit', S='Kejutan', E='Pertanyaan')
f = lambda x: f'{x:.1f}'.replace('.', ',')
md = [f'# Papan cerita "{judul}"', '', f'Dibuat dari `papan-{nama}.json` oleh `papan-halaman.py`; ubah JSON-nya, bukan berkas ini. Status: **disetujui user** (26 Des 2026). Waktunya dari `kata-{nama}.json` (diukur dari rekaman). Gambarnya masih kasar.', '', '| # | Detik | Narator | Gambar | Kamera | Orang dan kerjaannya | Suasana | Tulisan di layar | Belum ada |', '|---|---|---|---|---|---|---|---|---|']
md += [f"| {b['n']} {b['tugas']} | {f(b['a'])}-{f(b['b'])} | {b['ucap']} | {b['gambar']} | {b['kamera']} | {b['orang']} | {b['suasana']} | {b['kartu']} | {STATUS[b['aset']]} |" for b in D]
open(f'{DI}/PAPAN-{nama.upper()}.md', 'w').write('\n'.join(md) + '\n')
H = open(DI + '/papan-halaman.html').read().replace('__JUDUL__', judul).replace('__PENGANTAR__', 'Pratinjau dengan suara narator. Semua bidikan sudah bergerak, masih versi draf (gambar lebih kecil). ' + ('Musik dan efek suara sudah masuk.' if LK else 'Belum ada musik dan efek suara.') if GR else 'Sketsa kasar per bidikan, sudah pas dengan suara narator. Yang dinilai: urutan gambarnya dan arah kameranya. Orang belum bergerak, dan belum ada musik.').replace('__DATA__', json.dumps(dict(b=[{**b, 'kurang': '' if GR and any(x['n'] == b['n'] for x in GR['b']) else STATUS[b['aset']], 'bagian': TG[b['tugas']]} for b in D], t=T, gerak=GR), ensure_ascii=False).replace('<', '\\u003c'))
open(ke + '/index.html', 'w').write(H); print(ke, len(D), 'bidikan', len(T), 'potong teks', f'{sum(os.path.getsize(ke + "/" + x) for x in os.listdir(ke)) / 1e6:.1f} MB')
