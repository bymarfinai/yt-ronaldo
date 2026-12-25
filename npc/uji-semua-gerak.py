"""Uji semua gerak di semua tokoh (pemain, NPC, keluarga, warga). Rangkanya sama persis, jadi satu data gerak dipasang ke tiap tokoh lalu diukur bentuk badannya.
     python3 npc/uji-semua-gerak.py keluar.json gerak.json[,gerak2.json] tokoh.glb …        (JARAK=detik antar potret, bawaan .25)
   gerak.json = bola/gerak/ronaldo.json atau hasil panggang gerak umum ({tulang, pinggul, k, fps, gerak: {nama: {M, q, h}}}).
   JAGA=folder = uji gerak yang sudah dijaga npc/jaga.js (keluaran npc/alat/panggang-jaga.cjs, satu JSON per tokoh); kain dan kulit di balik baju diperlakukan seperti di jaga.js.
   Ukuran (cm, untuk tokoh 1,75 m; tokoh kecil dikecilkan utuh):
     tanah  = bagian badan atau baju yang turun di bawah lantai
     tangan = lengan bawah dan telapak yang masuk ke kepala, rambut, badan, kaki, atau baju
     kepala = rambut atau kepala yang masuk ke badan
     kain   = kulit yang tertutup baju saat berdiri tapi keluar menembus bajunya (lengan yang keluar dari lubang rompi atau jaket tidak dihitung)
     bola   = bola yang masuk ke badan
   Tiap ukuran dikurangi keadaan berdiri diam, dan ditulis juga jumlah titiknya. Tetap lihat gambarnya: angka tidak tahu gerak yang janggal. """
import json, struct, sys, os, base64, re, numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix; from scipy.sparse.csgraph import connected_components
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NK = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}

def baca(p):
    b = open(p, 'rb').read(); n = struct.unpack_from('<I', b, 12)[0]; return json.loads(b[20:20 + n]), b[28 + n:]
def acc(j, b, i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(CT[a['componentType']]); c = NK[a['type']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); s = v.get('byteStride') or t.itemsize * c
    r = np.lib.stride_tricks.as_strided(np.frombuffer(b, t, offset=o, count=(s * (a['count'] - 1)) // t.itemsize + c) if s % t.itemsize == 0 else None, (a['count'], c), (s, t.itemsize)).astype(np.float64)
    if a.get('normalized') or (t.kind in 'iu' and a.get('normalized')): r = np.maximum(r / np.iinfo(t).max, -1)
    return r
def qm(q):
    q = q / np.linalg.norm(q, axis=-1, keepdims=True); x, y, z, w = np.moveaxis(q, -1, 0)
    return np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1).reshape(*q.shape[:-1], 3, 3)

class Tokoh:
    def __init__(s, p):
        j, b = baca(p); s.j = j; N = j['nodes']; s.N = N; sk = j['skins'][0]; s.jt = sk['joints']; s.ibm = acc(j, b, sk['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)
        s.induk = [-1] * len(N)
        for i, n in enumerate(N):
            for c in n.get('children', []): s.induk[c] = i
        s.urut = []; lihat = lambda i: (lihat(s.induk[i]) if s.induk[i] >= 0 and s.induk[i] not in s.urut else None, s.urut.append(i) if i not in s.urut else None)
        for i in s.jt: lihat(i)
        s.nm = [re.sub(r'^mixamorig[:_]?', '', N[i].get('name', '')) for i in range(len(N))]; s.jn = [s.nm[i] for i in s.jt]
        P, NR, JI, W, B, F, T3 = [], [], [], [], [], [], []; nol = 0
        for n in N:
            if 'mesh' not in n or 'skin' not in n: continue
            for q in j['meshes'][n['mesh']]['primitives']:
                a = q['attributes']; pos = acc(j, b, a['POSITION']); P.append(pos); NR.append(acc(j, b, a['NORMAL'])); JI.append(acc(j, b, a['JOINTS_0']).astype(int)); W.append(acc(j, b, a['WEIGHTS_0'])); B.append(np.full(len(pos), 1 if n.get('name') == 'busana' else 2 if n.get('name') == 'muka' else 0)); f = acc(j, b, q['indices']).astype(int).ravel(); F.append(np.unique(f) + nol); T3.append(f.reshape(-1, 3) + nol); nol += len(pos)
        s.tri = np.concatenate(T3); s.P, s.NR, s.J, s.W, s.B = map(np.concatenate, (P, NR, JI, W, B)); s.W /= s.W.sum(1, keepdims=True); s.NR /= np.linalg.norm(s.NR, axis=1, keepdims=True) + 1e-9; pakai = np.zeros(nol, bool); pakai[np.concatenate(F)] = True; s.pakai = pakai
        for _ in range(3):   # kain yang jaringnya renggang dirapatkan (sisi > 3,5 cm dibelah), sama dengan jaga.js
            T = s.tri; e = np.stack([np.linalg.norm(s.P[T[:, i]] - s.P[T[:, (i + 1) % 3]], axis=1) for i in range(3)], 1); m = e.argmax(1); z = np.flatnonzero((s.B[T[:, 0]] == 1) & (e.max(1) > 3.5 / 176.9))
            if not len(z): break
            x, y, w = (T[z, (m[z] + i) % 3] for i in range(3)); u, kb = np.unique(np.sort(np.stack([x, y], 1), 1), axis=0, return_inverse=True); g = kb.ravel() + len(s.P); a_, b_ = u.T; JJ = np.concatenate([s.J[a_], s.J[b_]], 1); WW = np.concatenate([s.W[a_], s.W[b_]], 1) / 2
            for i in range(1, 8):
                for q in range(i): d = (JJ[:, i] == JJ[:, q]) & (WW[:, i] > 0) & (WW[:, q] > 0); WW[d, q] += WW[d, i]; WW[d, i] = 0
            o = np.argsort(-WW, 1)[:, :4]; WW = np.take_along_axis(WW, o, 1); JJ = np.take_along_axis(JJ, o, 1); n = s.NR[a_] + s.NR[b_]
            s.P = np.r_[s.P, (s.P[a_] + s.P[b_]) / 2]; s.NR = np.r_[s.NR, n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)]; s.J = np.r_[s.J, JJ]; s.W = np.r_[s.W, WW / WW.sum(1, keepdims=True)]; s.B = np.r_[s.B, np.ones(len(u), s.B.dtype)]; s.pakai = np.r_[s.pakai, np.ones(len(u), bool)]
            s.tri[z] = np.stack([x, g, w], 1); s.tri = np.r_[s.tri, np.stack([g, y, w], 1)]
        s.utama = np.array([s.jn[i] for i in s.J[np.arange(len(s.P)), s.W.argmax(1)]])
    def rangka(s, gerak, n, ts):
        """matriks tulang (F, J, 3, 4)"""
        D, x = gerak; F = len(ts); L = {}; idx = {m: i for i, m in enumerate([re.sub(r'^mixamorig[:_]?', '', t) for t in D['tulang']])}; Q, H = x['_q'], x['_h']; hip = re.sub(r'^mixamorig[:_]?', '', D['pinggul'])
        for i in s.urut:
            nd = s.N[i]; m = np.zeros((F, 4, 4)); m[:, 3, 3] = 1; nmn = s.nm[i]
            if 'matrix' in nd: m[:] = np.array(nd['matrix']).reshape(4, 4).T
            else:
                m[:, :3, :3] = qm(Q[ts, idx[nmn]]) if Q is not None and nmn in idx else qm(np.array(nd.get('rotation', [0, 0, 0, 1.]))); m[:, :3, :3] *= np.array(nd.get('scale', [1, 1, 1.])); m[:, :3, 3] = H[ts] if Q is not None and nmn == hip else nd.get('translation', [0, 0, 0])
            L[i] = L[s.induk[i]] @ m if s.induk[i] >= 0 else m
        return np.stack([L[i] for i in s.jt], 1) @ s.ibm
class Kulit:
    """sekumpulan titik kulit beserta tulangnya; k(M) = (tempat titik, matriks per titik)"""
    def __init__(s, t, i): s.P = t.P[i]; s.W = csr_matrix((t.W[i].ravel(), t.J[i].ravel(), np.arange(0, 4 * len(i) + 1, 4)), (len(i), len(t.jt)))
    def __call__(s, M): A = (s.W @ M[:, :3].reshape(-1, 12)).reshape(-1, 3, 4); return np.einsum('vab,vb->va', A[:, :, :3], s.P) + A[:, :, 3], A
def arah(A, NR): v = np.einsum('vab,vb->va', A[:, :3, :3], NR); return v / (np.linalg.norm(v, axis=1, keepdims=True) + 1e-9)

def luas(t, i, m):
    """permukaan bagian m (topeng titik) diringkas ke titik contoh i: vektor luas per titik contoh, di pose istirahat"""
    T = t.tri[m[t.tri].all(1)]; a = t.P[T]; n = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]) / 2; q = cKDTree(t.P[i]).query(a.mean(1))[1]; return np.stack([np.bincount(q, n[:, c], len(i)) for c in range(3)], 1)
LILIT = float(os.environ.get('LILIT', .5))   # .5 = garis batas; baju yang terbuka di bawah memberi angka tengah-tengah di lipatannya, .6 untuk memastikan
def di_dalam(V, S, L):
    """bilangan lilit: > .5 berarti titik V sungguh berada di dalam permukaan (S, L)"""
    V, S, L = V.astype(np.float32), S.astype(np.float32), L.astype(np.float32); d2 = (V * V).sum(1)[:, None] + (S * S).sum(1) - 2 * V @ S.T; atas = (S * L).sum(1) - V @ L.T; d2 = np.maximum(d2, 1e-6)
    return (atas / (d2 * np.sqrt(d2))).sum(1) / (4 * np.pi)

def muat(files):
    G = {}
    for f in files:
        D = json.load(open(f)); nt = len(D['tulang'])
        for n, x in D['gerak'].items():
            if isinstance(x['q'], str): x['_q'] = np.frombuffer(base64.b64decode(x['q']), np.int16).reshape(-1, nt, 4) / 32767.; x['_h'] = np.frombuffer(base64.b64decode(x['h']), np.float32).reshape(-1, 3).astype(float); x['_b'] = np.frombuffer(base64.b64decode(x['b']), np.float32).reshape(-1, 7).astype(float) if x.get('b') else None; x['jr'] = D['jari2']; nama = 'bola:' + n
            else: x['_q'] = np.array(x['q']).reshape(-1, nt, 4); x['_h'] = np.array(x['h']).reshape(-1, 3); x['_b'] = None; nama = n
            x['q'] = x['h'] = x['b'] = None; G[nama] = (D, x)
    return G

def susut(t):   # kulit di balik baju dikecilkan, sama dengan npc/jaga.js
    c, s = np.flatnonzero(t.B == 1), np.flatnonzero(t.B == 0); d, q = cKDTree(t.P[c]).query(t.P[s], distance_upper_bound=3 / 176.9); ok = np.isfinite(d); s, q = s[ok], c[q[ok]]; z = np.einsum('ij,ij->i', t.P[s] - t.P[q], t.NR[q]) * 176.9; m = z < -.2; t.P[s[m]] -= t.NR[s[m]] * (1.2 / 176.9 * np.minimum(1, (-z[m] - .2) / .5))[:, None]
def uji(p, G, jarak=.25, jaga=False):
    t = Tokoh(p); ut = t.utama; pk = t.pakai; k = 176.9; tangan = np.array([bool(re.search(r'Hand|ForeArm', u)) for u in ut]); kep = np.array([bool(re.search(r'Head|Neck', u)) for u in ut]); lengan = np.array([bool(re.search(r'Arm|Hand|Shoulder', u)) for u in ut]); rng = np.random.default_rng(1)
    pilih = lambda m, n: (lambda i: i if len(i) <= n else np.sort(rng.choice(i, n, replace=False)))(np.flatnonzero(m & pk))
    # kulit yang terbungkus baju tidak dihitung: tangan di dalam gaun harus diukur ke kain, bukan ke kaki di dalamnya
    bungkus = np.zeros(len(ut), bool)
    if (t.B == 1).any(): iq = pilih(t.B == 1, 3000); Lq = luas(t, iq, t.B == 1); calon = np.flatnonzero((t.B == 0) & pk & ~lengan & ~np.array([bool(re.search('Head|Foot|Toe', u)) for u in ut])); bungkus[calon[np.concatenate([di_dalam(t.P[c], t.P[iq], Lq) for c in np.array_split(calon, 1 + len(calon) // 2000)]) > .5]] = True
    if bungkus.any():   # celana di dalam jubah juga tidak dihitung (jaga.js merampingkannya)
        q = np.unique(np.round(t.P, 4), axis=0, return_inverse=True)[1].ravel(); T = q[t.tri[(t.B == 1)[t.tri].all(1)]]; kp = connected_components(csr_matrix((np.ones(len(T) * 2), (np.r_[T[:, 0], T[:, 1]], np.r_[T[:, 1], T[:, 2]])), (q.max() + 1,) * 2), directed=False)[1][q]; kn = np.flatnonzero((t.B == 1) & pk); kc, nk = np.unique(kp[kn], return_counts=True)
        for c in kc[nk > 700]:
            y = t.P[kn[kp[kn] == c], 1]
            if y.min() > .26 or y.max() < .36: continue
            iq = pilih((t.B == 1) & (kp == c), 1500); Lq = luas(t, iq, (t.B == 1) & (kp == c))
            for e in kc:
                z = kn[(kp[kn] == e) & (t.P[kn, 1] > y.min() + .12)]
                if e != c and len(z) > 60 and (di_dalam(t.P[z], t.P[iq], Lq) > .4).mean() > .7: bungkus[z] = True
    iT = pilih(tangan & (t.B == 0), 420); iS = pilih(~lengan & ~bungkus, 7000); iK = pilih((ut == 'Head') & (t.B != 2) & (t.P[:, 1] < .80), 420); iBdn = pilih(~kep & ~lengan & ~bungkus, 5000); LS = luas(t, iS, ~lengan & ~bungkus); LB = luas(t, iBdn, ~kep & ~lengan & ~bungkus); kain = (t.B == 1).any()
    if kain:
        iC = pilih(t.B == 1, 9000); iU = pilih((t.B == 0) & ~np.array([bool(re.search('Hand|Foot|Toe|Head|Neck', u)) for u in ut]), 9000)   # tangan, kaki, dan kepala memang keluar dari bukaan baju
    if jaga and (t.B == 1).any(): susut(t)
    M0 = t.rangka(({'tulang': [], 'pinggul': ''}, {'_q': None, '_h': None}), '', np.array([0]))[0]; lantai = Kulit(t, np.flatnonzero(pk))(M0)[0][:, 1].min(); KS, KT, KK, KB = (Kulit(t, i) for i in (iS, iT, iK, iBdn))
    if kain:   # titik kulit yang tertutup baju saat berdiri: titik baju terdekat < 3 cm dan kulitnya di dalam
        KC = Kulit(t, iC); VU, _ = Kulit(t, iU)(M0); VC, AC = KC(M0); NC = arah(AC, t.NR[iC]); d, q = cKDTree(VC).query(VU); s = np.einsum('ij,ij->i', VU - VC[q], NC[q]); iU = iU[(d * k < 3) & (s * k < -.2)]; iU = iU if len(iU) <= 1800 else np.sort(rng.choice(iU, 1800, replace=False)); kain = len(iU) > 30; KU = Kulit(t, iU)
    lipat = lambda V, b: np.where((b == 1)[:, None] & (np.arange(3) == 1), np.maximum(V, lantai), V) if jaga else V
    def dalam(V, S, NS, bts, luar=False):   # kedalaman titik V di balik permukaan S (cm)
        d, q = cKDTree(S, leafsize=16, compact_nodes=False, balanced_tree=False).query(V, distance_upper_bound=bts / k); ok = np.isfinite(d); q = np.where(ok, q, 0); s = np.einsum('ij,ij->i', V - S[q], NS[q]) * k * (1 if luar else -1); h = np.linalg.norm(V - S[q], axis=1) * k; return np.where(ok & (s > .7 * h), s, 0)
    def masuk(V, S, NS, AS, L):   # kedalaman (cm) titik V yang sungguh di dalam badan; calon dipilih dulu lewat arah permukaan terdekat
        d, q = cKDTree(S, leafsize=16, compact_nodes=False, balanced_tree=False).query(V); c = np.flatnonzero((np.einsum('ij,ij->i', V - S[q], NS[q]) < 0) & (d * k > 1)); z = np.zeros(len(V))
        if len(c): w = di_dalam(V[c], S, np.einsum('sab,sb->sa', AS[:, :3, :3], L)); z[c] = np.where(w > LILIT, d[c] * k, 0)
        return z
    # PANDANG=1: pemastian untuk lipatan baju longgar. Titik tangan yang dari ±1/4 arah bisa melihat ke luar tanpa terhalang kain atau badan tidak dihitung masuk.
    if os.environ.get('PANDANG'): TP = t.tri[(~lengan & ~bungkus & (t.B != 2))[t.tri].all(1)]; vp, TP = np.unique(TP, return_inverse=True); TP = TP.reshape(-1, 3); KP_ = Kulit(t, vp); gm = np.arange(28) + .5; ph, th = np.arccos(1 - 2 * gm / 28), np.pi * (1 + 5 ** .5) * gm; RY = np.stack([np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)], 1)
    def terlihat(V, M):
        V = V.astype(np.float32); X = lipat(KP_(M)[0], t.B[vp])[TP].astype(np.float32); a, e1, e2 = X[:, 0], X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]; lihat = np.zeros(len(V))
        for d in RY:   # semua titik dan segitiga diproyeksikan sejajar d
            h = np.cross(d, e2); D_ = np.einsum('ij,ij->i', e1, h); ok = np.abs(D_) > 1e-12; f = 1 / D_[ok]; s_ = V[:, None] - a[ok][None]; u = np.einsum('vtj,tj->vt', s_, h[ok]) * f; q = np.cross(s_, e1[ok][None]); v = q @ d * f; r = np.einsum('vtj,tj->vt', q, e2[ok]) * f; lihat += ~((u >= 0) & (v >= 0) & (u + v <= 1) & (r > .002)).any(1)
        return lihat / len(RY)
    def ukur(M, b, jr):
        o = {}; VS, AS = KS(M); VS = lipat(VS, t.B[iS]); NS = arah(AS, t.NR[iS]); VT, _ = KT(M); o['tanah'] = max(0, (lantai - min(VS[:, 1].min(), VT[:, 1].min())) * k), int((lantai - VS[:, 1] > .01 / 1.77).sum())
        z = masuk(VT, VS, NS, AS, LS)
        if os.environ.get('PANDANG') and (z > 1.5).sum() > 24: c = np.flatnonzero(z > 1.5); z[c[terlihat(VT[c], M) > .25]] = 0
        o['tangan'] = z.max(), int((z > 1.5).sum()); im = z.argmax(); o['di'] = ut[iS[cKDTree(VS).query(VT[im])[1]]] if z.max() > 1.5 else ''
        if len(iK): VK, _ = KK(M); VB, AB = KB(M); z = masuk(VK, VB, arah(AB, t.NR[iBdn]), AB, LB); o['kepala'] = z.max(), int((z > 1.5).sum())
        if kain: VU, _ = KU(M); VC, AC = KC(M); z = dalam(VU, VC, arah(AC, t.NR[iC]), 8, True); z[lengan[iU] & ~lengan[iC[cKDTree(VC).query(VU)[1]]]] = 0; o['kain'] = z.max(), int((z > .8).sum())
        if b is not None: d = min(np.linalg.norm(VS - b, axis=1).min(), np.linalg.norm(VT - b, axis=1).min()); o['bola'] = max(0, (jr - d) * k), 1
        return o
    z0 = ukur(M0, None, 0); H = {}
    for n, g in G.items():
        D, x = g; F = len(x['_q']); ts = np.unique(np.linspace(0, F - 1, max(3, int(round(F / D['fps'] / jarak)))).round().astype(int)); M = t.rangka(g, n, ts); r = {}
        for i, f in enumerate(ts):
            o = ukur(M[i], x['_b'][f, :3] if x['_b'] is not None else None, x.get('jr'))
            for m in ('tanah', 'tangan', 'kepala', 'kain', 'bola'):
                if m in o:
                    v = o[m][0]; c = o[m][1] - (z0.get(m, (0, 0))[1] if m in ('kepala', 'kain') else 0)
                    if m not in r or (c, v) > (r[m][1], r[m][0]): r[m] = [round(float(v), 2), int(c), round(float(f / D['fps']), 2), o['di'] if m == 'tangan' else '']
        H[n] = r
    return H

if __name__ == '__main__':
    os.environ.setdefault('OMP_NUM_THREADS', '1'); keluar, ger, *T = sys.argv[1:]; G = {} if os.environ.get('JAGA') else muat(ger.split(',')); pilih = os.environ.get('GERAK'); G = {n: g for n, g in G.items() if not pilih or n in pilih.split(',')}; jg = os.environ.get('JAGA'); H = json.load(open(keluar)) if os.path.exists(keluar) else {}
    LW = {os.path.basename(p)[:-4]: set(m) for p, m in json.load(open(os.environ['LEWATI']))} if os.environ.get('LEWATI') else {}   # LEWATI=tugas.json: gerak yang tidak perlu diuji lagi
    for p in T:
        n = os.path.basename(p)[:-4]
        if n in H: continue
        if jg:
            if not os.path.exists(f'{jg}/{n}.json'): continue
            G = {}
            for m, x in json.load(open(f'{jg}/{n}.json')).items():
                nt = len(x['tulang']); G[m] = (x, x); x['_q'] = np.frombuffer(base64.b64decode(x['q']), np.int16).reshape(-1, nt, 4) / 32767.; x['_h'] = np.frombuffer(base64.b64decode(x['h']), np.float32).reshape(-1, 3).astype(float); x['_b'] = np.frombuffer(base64.b64decode(x['b']), np.float32).reshape(-1, 7).astype(float) if x.get('b') else None; x['jr'] = x.get('jari2')
        try: H[n] = uji(p, {m: g for m, g in G.items() if m not in LW.get(n, ())}, float(os.environ.get('JARAK', .25)), bool(jg))
        except Exception as e: print('GALAT', n, repr(e)[:200], flush=True); continue
        json.dump(H, open(keluar + '.tmp', 'w')); os.replace(keluar + '.tmp', keluar)
