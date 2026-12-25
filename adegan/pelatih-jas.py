"""Pelatih berjas dari resep saja (tanpa gambar muka): racik.py -> jas.py, warna rambutnya dipindah dulu ke panel sendiri.
     python3 adegan/pelatih-jas.py adegan/orang-kursi.json dist/adegan/kursi KURSI-pelatih
   jas.py menaruh warna kain di petak warna rambut. Untuk kepala dari gambar tidak masalah (rambutnya punya panel sendiri); untuk kepala dari resep rambutnya ikut berubah warna.
   Resepnya memakai kunci `jas` {jas, celana, dasi, sepatu} sebagai ganti `busana`. Berkas di bola/ hanya dipakai, tidak diubah."""
import sys, os, json, io, struct, tempfile
sys.dont_write_bytecode = True; A = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, A + '/bola/alat/pahat')
import numpy as np, racik as R, jas
from PIL import Image
def pisah(f):
    g, B = jas.baca(f); N = R.N; m = g['meshes'][0]['primitives'][0]; i = m['attributes']['TEXCOORD_0']; a = g['accessors'][i]; nr = a['componentType'] == 5123; uv = jas.ambil(g, B, i).astype(float) / (65535 if nr else 1)
    v = g['bufferViews'][g['images'][0]['bufferView']]; im = Image.open(io.BytesIO(B[v.get('byteOffset', 0):][:v['byteLength']])).convert('RGB'); assert im.width == N, 'rambutnya sudah punya panel sendiri'
    (r, c), q = R.JJ, R.RR; x, y = uv[:, 0] * N, uv[:, 1] * N; h = (np.abs(x - c) <= q) & (np.abs(y - r) <= q); uv[:, 0] = uv[:, 0] / 2 + h * .5; print('titik rambut', h.sum(), 'dari', len(h))
    o = Image.new('RGB', (2 * N, N)); o.paste(im, (0, 0)); o.paste(im, (N, 0)); e = io.BytesIO(); o.save(e, 'PNG'); B = bytearray(B)
    def tambah(d):
        while len(B) % 4: B.append(0)
        g['bufferViews'].append(dict(buffer=0, byteOffset=len(B), byteLength=len(d))); B.extend(d); return len(g['bufferViews']) - 1
    g['images'][0].update(bufferView=tambah(e.getvalue()), mimeType='image/png'); a.update(bufferView=tambah(uv.astype('<f4').tobytes()), byteOffset=0, componentType=5126); a.pop('normalized', None); g['buffers'][0]['byteLength'] = len(B)
    j = json.dumps(g).encode(); j += b' ' * (-len(j) % 4); B.extend(b'\0' * (-len(B) % 4)); open(f, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(j) + len(B)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(B), 0x004E4942) + bytes(B))
if __name__ == '__main__':
    P = json.load(open(sys.argv[1])); os.makedirs(sys.argv[2], exist_ok=True)
    for k in sys.argv[3:]:
        r = dict(P[k]); w = r.pop('jas'); r.update(tim='', negara='', posisi='pemain', volume=1, nomor=None, lis=None, celana=w['celana'], kausKaki=w['celana'], warnaNomor='#ffffff'); r['kepala'] = {**dict(lebar=1, tinggi=1, rahang=0, lancip=0, dagu=0, tirus=0, pipi=0), **r['kepala']}
        with tempfile.TemporaryDirectory() as d: json.dump({k: r}, open(d + '/r.json', 'w')); os.system(f'{sys.executable} {A}/bola/alat/pahat/racik.py {d}/r.json {d} {k}'); f = f'{d}/{k}.glb'; pisah(f); jas.pakaikan(f, f'{sys.argv[2]}/{k}.glb', w)
