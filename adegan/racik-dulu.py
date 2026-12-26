"""Versi masa muda dari tokoh yang mukanya sudah disetujui: kepala dari GLB aslinya (brewok dihapus, rambut boleh dipanjangkan), badan dari racikan tanpa jas.
     node adegan/racik-paris.cjs && python3 adegan/racik-dulu.py adegan/orang-paris.json dist/adegan/short        → <id>.glb ditimpa dengan hasil sambungan
   Kunci `dulu` di resepnya: {dari: berkas GLB, kepala: besar kepala, rahang: rampingnya rahang, gondrong: turunnya ujung rambut belakang (satuan model)}. Berkas di bola/ hanya dipakai, tidak diubah."""
import sys, os, json, io, struct
sys.dont_write_bytecode = True; A = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, A + '/bola/alat/pahat')
import numpy as np, racik as R, jas
from racik import sm
from PIL import Image
def ambil(g, B, i):                                          # seperti jas.ambil, ditambah bilangan kecil bertanda dan jarak antartitik
    a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; dt = np.dtype({5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}[a['componentType']]); st = v.get('byteStride') or dt.itemsize * k; o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    d = np.ndarray((a['count'], k), dt, B, o, (st, dt.itemsize)).copy(); return d / {5120: 127., 5121: 255., 5122: 32767., 5123: 65535.}[a['componentType']] if a.get('normalized') else d
def isi(f):
    g, B = jas.baca(f); p = g['meshes'][0]['primitives'][0]; a = p['attributes']; q = lambda k: ambil(g, B, a[k]); uv = q('TEXCOORD_0').astype(float)
    v = g['bufferViews'][g['images'][0]['bufferView']]; T = np.asarray(Image.open(io.BytesIO(B[v.get('byteOffset', 0):][:v['byteLength']])).convert('RGB')).astype(float)
    return g, B, dict(P=q('POSITION').astype(float), N=q('NORMAL').astype(float), uv=uv, J=q('JOINTS_0'), W=q('WEIGHTS_0'), I=ambil(g, B, p['indices']).reshape(-1, 3).astype(int)), T
def sambung(id_, d, keluar):
    f = f"{keluar}/{id_.replace('@', '--')}.glb"; g, B, K, TK = isi(f'{A}/{d["dari"]}'); gb, Bb, D, TD = isi(f); N = R.N; pn = TK.shape[1] // N; assert TD.shape[1] == N and pn == 3
    # kepala: segitiga di atas pangkal leher yang bukan kain
    (jr, jc), q = R.JJ, R.RR; ux, uy = K['uv'][:, 0] * pn * N, K['uv'][:, 1] * N; kain = (np.abs(ux - jc) <= q + 1) & (np.abs(uy - jr) <= q + 1); t = K['I']; t = t[(K['P'][t][:, :, 1] > .664).all(1) & ~kain[t].any(1)]
    P = K['P']; rambut = ux > 2 * N - 1; y, z, x = P[:, 1], P[:, 2], P[:, 0]
    if d.get('gondrong'):                                    # ujung rambut belakang dan samping ditarik turun ke tengkuk
        w = rambut * sm(.02, -.035, z) * sm(.875, .765, y); P[:, 1] -= d['gondrong'] * w * (1 + .16 * np.sin(np.arctan2(x, -z) * 11)); P[:, 2] += .010 * w; P[:, 0] *= 1 - .05 * w
    if d.get('rahang'): w = sm(.79, .735, P[:, 1]) * sm(.668, .70, P[:, 1]) * ~rambut; P[:, 0] *= 1 - d['rahang'] * w
    # brewok dihapus: panel muka (proyeksi depan) di bawah hidung, lalu petak dasar di sekitar rahang
    kulit = np.array(next(n['extras']['muka']['kulit'] for n in g['nodes'] if n.get('extras', {}).get('muka')), float); T = TK.copy(); b = np.arange(N)[:, None, None]; w = sm(612, 640, b) if d.get('brewok') is not True else 0 * b; T[:, N:2 * N] = T[:, N:2 * N] * (1 - w) + kulit * w
    O, Q = T[:, :N][R.ada], R.q; m = (Q[:, 1] > .66) & (Q[:, 1] < .785) & (Q[:, 2] > -.030); O[m] = kulit
    b = Q[:, 1] < .672; O[b] = TD[R.ada][b]; F = T[:, :N].copy(); F[R.ada] = O; pk = T[jr - q:jr + q + 1, jc - q:jc + q + 1].copy(); T[:, :N] = F[R._i[0], R._i[1]]; T[jr - q:jr + q + 1, jc - q:jc + q + 1] = pk
    # badan: sampai sedikit di atas pangkal leher, bagian yang bertumpuk dikecilkan supaya tersembunyi di dalam leher
    i = D['I']; nb = len(R.P); v = D['P'][i]; i = i[(i < nb).all(1) & (v[:, :, 1] < np.where(v[:, :, 2] < -.02, .745, .690)).all(1)]; p = D['P']; w = sm(.664, .676, p[:, 1])[:, None] * .045 + sm(.695, .738, p[:, 1])[:, None] * .24; p = p * (1 - w) + np.array([0, 0, -.022]) * w + p * [0, 1, 0] * w; D['P'] = p; D['uv'][:, 0] /= pn
    # potongan leher dari badan ikut tulang yang sama dengan kulit kepala terdekat, supaya tengkuk tidak mencuat saat menunduk
    from scipy.spatial import cKDTree
    kp = K['P'][:, 1] < .80; q = D['P'][:, 1] > .672; n_ = np.flatnonzero(kp)[cKDTree(K['P'][kp]).query(D['P'][q])[1]]; D['J'] = np.array(D['J']); D['W'] = np.array(D['W']); D['J'][q] = K['J'][n_]; D['W'][q] = K['W'][n_]
    M = {k: np.concatenate([D[k], K[k]]) for k in ('P', 'N', 'uv', 'J')}; W = np.concatenate([a['W'] for a in (D, K)]); I = np.concatenate([i, t + len(D['P'])]); pk, iv = np.unique(I, return_inverse=True); I = iv.reshape(-1, 3); W = W[pk]; M = {k: v[pk] for k, v in M.items()}
    Z = bytearray(B)
    def taruh(b):
        while len(Z) % 4: Z.append(0)
        g['bufferViews'].append(dict(buffer=0, byteOffset=len(Z), byteLength=len(b))); Z.extend(b); return len(g['bufferViews']) - 1
    def tb(a, ct, ty, **o): g['accessors'].append(dict(bufferView=taruh(np.ascontiguousarray(a).tobytes()), componentType=ct, count=a.size if ty == 'SCALAR' else len(a), type=ty, **o)); return len(g['accessors']) - 1
    # urutan tulang di dua berkas harus sama
    nm = lambda g_: [g_['nodes'][j]['name'] for j in g_['skins'][0]['joints']]; assert nm(g) == nm(gb)
    v = M['P'].astype('<f4'); g['meshes'][0]['primitives'][0].update(attributes=dict(POSITION=tb(v, 5126, 'VEC3', min=v.min(0).tolist(), max=v.max(0).tolist()), NORMAL=tb(M['N'].astype('<f4'), 5126, 'VEC3'), TEXCOORD_0=tb(M['uv'].astype('<f4'), 5126, 'VEC2'), JOINTS_0=tb(M['J'].astype('u1'), 5121, 'VEC4'), WEIGHTS_0=tb(W.astype('<f4'), 5126, 'VEC4')), indices=tb(I.astype('<u4').ravel(), 5125, 'SCALAR'))
    e = io.BytesIO(); Image.fromarray(T.clip(0, 255).astype('u1')).save(e, 'JPEG', quality=92, subsampling=0); g['images'][0].update(bufferView=taruh(e.getvalue()), mimeType='image/jpeg')
    tk = next(n['extras']['tokoh'] for n in gb['nodes'] if n.get('extras', {}).get('tokoh'))
    for n in g['nodes']:
        if n.get('extras', {}).get('tokoh'): n['extras']['tokoh'] = {**tk, 'skala': tk['skala']}
        if n['name'].replace(':', '').endswith('mixamorigHead') and d.get('kepala'): n['scale'] = [d['kepala']] * 3
    while len(Z) % 4: Z.append(0)
    g['buffers'][0]['byteLength'] = len(Z); j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); open(f, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(j) + len(Z)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(Z), 0x004E4942) + bytes(Z)); print(id_, 'titik', len(v), 'rambut', int(rambut.sum()), 'skala', tk['skala'])
if __name__ == '__main__':
    for k, r in json.load(open(sys.argv[1])).items():
        if k != '_' and r.get('dulu'): sambung(k, r['dulu'], sys.argv[2])
