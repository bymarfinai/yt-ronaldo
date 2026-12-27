# Menjaga warna rambut pelatih berjas: racik.py tanpa gambar acuan menaruh warna rambut di petak yang sama dengan petak warna jas (bola/alat/pahat/jas.py), jadi rambut ikut berwarna jas.
#   python3 resep/tim/rambut-jas.py <mentah.glb> <antara.glb>             1. rambut menunjuk ke petak baru
#   python3 bola/alat/pahat/jas.py <antara.glb> <jadi.glb> '{…}'            2. jas dipasang (petak di luar badan diisi ulang olehnya)
#   python3 resep/tim/rambut-jas.py pulih <mentah.glb> <jadi.glb>          3. warna rambut dicat lagi di petak baru. Berkas di bola/ tidak diubah.
import sys, os, io, json, struct
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'bola', 'alat', 'pahat'))
import numpy as np, racik as R
from scipy import ndimage as nd
from PIL import Image
from jas import baca, ambil

def gambar(g, B):
    vi = g['images'][0]['bufferView']; v = g['bufferViews'][vi]
    return vi, np.asarray(Image.open(io.BytesIO(B[v.get('byteOffset', 0):][:v['byteLength']])).convert('RGB')).copy()

def petak():   # tempat kosong kedua: paling jauh dari bagian yang dipakai badan dan dari petak lama
    N, (r0, c0), RR = R.N, R.JJ, R.RR; pakai = R.ada.copy(); pakai[r0 - RR - 3:r0 + RR + 4, c0 - RR - 3:c0 + RR + 4] = True
    e = nd.distance_transform_edt(~pakai); k_ = RR + 2; e[:k_] = 0; e[-k_:] = 0; e[:, :k_] = 0; e[:, -k_:] = 0
    assert e.max() > RR + 2, 'tidak ada tempat kosong untuk petak rambut'; return np.unravel_index(e.argmax(), e.shape)

def tulis(g, B, vi, T, keluar):
    e_ = io.BytesIO(); Image.fromarray(T).save(e_, 'PNG' if g['images'][0].get('mimeType') == 'image/png' else 'JPEG', quality=92, subsampling=0); baru = bytearray(); bvs = []
    for i, x in enumerate(g['bufferViews']):
        d = e_.getvalue() if i == vi else B[x.get('byteOffset', 0):][:x['byteLength']]
        while len(baru) % 4: baru.append(0)
        y = dict(x); y['byteOffset'] = len(baru); y['byteLength'] = len(d); bvs.append(y); baru.extend(d)
    while len(baru) % 4: baru.append(0)
    g.update(bufferViews=bvs, buffers=[dict(byteLength=len(baru))]); j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
    open(keluar, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(j) + len(baru)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(baru), 0x004E4942) + bytes(baru))

def pindah(masuk, keluar):
    g, B = baca(masuk); N, (r0, c0), RR = R.N, R.JJ, R.RR; vi, T = gambar(g, B); pn = T.shape[1] // N; r1, c1 = petak(); n = 0
    for m in g['meshes']:
        for p in m['primitives']:
            a = g['accessors'][p['attributes']['TEXCOORD_0']]; uv = ambil(g, B, p['attributes']['TEXCOORD_0']).astype(float); s = 65535. if a['componentType'] == 5123 else 1.
            col, row = uv[:, 0] / s * N * pn, uv[:, 1] / s * N
            k = (np.abs(col - (c0 + .5)) <= RR + 1) & (np.abs(row - (r0 + .5)) <= RR + 1)
            if not k.any(): continue
            uv[k, 0] += (c1 - c0) / (N * pn) * s; uv[k, 1] += (r1 - r0) / N * s; n += int(k.sum())
            bv = g['bufferViews'][a['bufferView']]; o = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
            d = uv.round().astype('<u2') if s > 1 else uv.astype('<f4'); B = B[:o] + d.tobytes() + B[o + d.nbytes:]
    T[r1 - RR:r1 + RR + 1, c1 - RR:c1 + RR + 1] = T[r0 - RR:r0 + RR + 1, c0 - RR:c0 + RR + 1]; tulis(g, B, vi, T, keluar)
    print(keluar, 'titik rambut dipindah', n, 'petak', (int(r0), int(c0)), '→', (int(r1), int(c1)))

def pulih(mentah, jadi):
    g0, B0 = baca(mentah); _, T0 = gambar(g0, B0); g, B = baca(jadi); vi, T = gambar(g, B); (r0, c0), RR = R.JJ, R.RR; r1, c1 = petak()
    T[r1 - RR:r1 + RR + 1, c1 - RR:c1 + RR + 1] = T0[r0 - RR:r0 + RR + 1, c0 - RR:c0 + RR + 1]; tulis(g, B, vi, T, jadi); print(jadi, 'warna rambut dicat lagi')

if __name__ == '__main__':
    if sys.argv[1] == 'pulih': pulih(sys.argv[2], sys.argv[3])
    else: pindah(sys.argv[1], sys.argv[2])
