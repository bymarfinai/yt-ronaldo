#!/usr/bin/env python3
"""Ambil data peta 2 km di sekitar tiap stadion. Butuh: pip install pyarrow numpy pillow shapely scipy
   python3 tools/peta/ambil.py <folder kerja> [id,…]          # ±6 menit untuk semua, ±4 GB
Sumber (S3 publik, tanpa kunci): Overture Maps (bangunan, jalan, air, lahan, pohon, perabot jalan; isinya OpenStreetMap dan lainnya) dan
Terrain Tiles (ketinggian). Hanya potongan berkas yang menyentuh kotak stadion yang diunduh. Titik tengah lapangan: titik.txt.
Lanjutkan dengan: python3 -I tools/peta/padat.py <folder kerja> stadion/kota [id,…], lalu python3 -I tools/peta/kompleks.py <folder kerja> stadion/kota stadion/kompleks [id,…]"""
import sys, os, re, io, json, math, time, pickle, urllib.request, numpy as np, pyarrow.parquet as pq
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
B = 'https://overturemaps-us-west-2.s3.amazonaws.com/'; RILIS = os.environ.get('RILIS', '2026-12-16.0'); R_KM = 2.4
UMUM = ['id', 'names', 'subtype', 'class', 'geometry']
LAPIS = {'land_use': ('base', UMUM + ['source_tags', 'surface']), 'land': ('base', UMUM), 'water': ('base', UMUM), 'infrastructure': ('base', UMUM + ['height']),
         'segment': ('transportation', ['id', 'subtype', 'class', 'subclass', 'level_rules', 'road_flags', 'rail_flags', 'width_rules', 'geometry']),
         'building': ('buildings', UMUM + ['height', 'num_floors', 'is_underground', 'roof_shape', 'roof_color', 'facade_color'])}

def unduh(url, a=None, b=None):
    for c in range(5):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers={'Range': f'bytes={a}-{b - 1}'} if a is not None else {}), timeout=60).read()
            if a is None or len(r) == b - a: return r
        except Exception as e: gagal = e
        time.sleep(1 + c)
    raise RuntimeError(f'gagal mengunduh {url}')
class Potongan(io.RawIOBase):
    """berkas parquet yang hanya sebagian isinya ada di memori"""
    def __init__(s, n, bl): s.n, s.bl, s.p = n, bl, 0
    def seekable(s): return True
    def readable(s): return True
    def tell(s): return s.p
    def seek(s, o, w=0): s.p = o if w == 0 else s.p + o if w == 1 else s.n + o; return s.p
    def read(s, n=-1):
        for a, b in s.bl:
            if a <= s.p and s.p + n <= a + len(b): r = b[s.p - a:s.p - a + n]; s.p += n; return r
        raise IOError((s.p, n))
def daftar(tema, jenis):
    tok, L = '', []
    while True:
        x = unduh(f'{B}?list-type=2&prefix=release/{RILIS}/theme={tema}/type={jenis}/' + (f'&continuation-token={urllib.request.quote(tok, safe="")}' if tok else '')).decode(); L += [(a, int(b)) for a, b in re.findall(r'<Key>([^<]+)</Key>.*?<Size>(\d+)</Size>', x)]; m = re.search(r'<NextContinuationToken>([^<]+)', x)
        if not m: return L
        tok = m[1]
def kaki(D, k, n):
    f = f'{D}/kaki/{RILIS}-' + re.sub(r'\W', '_', k[-60:])
    if not os.path.exists(f): z = int.from_bytes(unduh(B + k, n - 8, n)[:4], 'little'); t = f'{f}.{os.getpid()}'; open(t, 'wb').write(unduh(B + k, n - 8 - z, n)); os.replace(t, f)
    return open(f, 'rb').read()
def batas(a):
    D, (k, n) = a; b = kaki(D, k, n); m = pq.read_metadata(Potongan(n, [(n - len(b), b)])); o = []
    for g in range(m.num_row_groups):
        r = m.row_group(g); s = {c.path_in_schema: c.statistics for c in (r.column(j) for j in range(r.num_columns)) if c.path_in_schema.startswith('bbox')}; o.append((k, n, g, s['bbox.xmin'].min, s['bbox.xmax'].max, s['bbox.ymin'].min, s['bbox.ymax'].max))
    return o
def baca(a):
    D, (k, n, g), kol, us = a; b = kaki(D, k, n); bl = [(n - len(b), b)]; G = pq.read_metadata(Potongan(n, bl)).row_group(g); R = []
    for j in range(G.num_columns):
        c = G.column(j)
        if c.path_in_schema.split('.')[0] in kol + ['bbox']: o = min(x for x in (c.data_page_offset, c.dictionary_page_offset) if x); R.append([o, o + c.total_compressed_size])
    R.sort(); S = [R[0]]
    for r in R[1:]:
        if r[0] - S[-1][1] < 400000: S[-1][1] = max(S[-1][1], r[1])
        else: S.append(r)
    bl += [(x, unduh(B + k, x, y)) for x, y in S]; t = pq.ParquetFile(Potongan(n, bl)).read_row_group(g, columns=kol + ['bbox'], use_threads=False); q = t['bbox'].combine_chunks(); x0, x1, y0, y1 = (np.asarray(q.field(c)) for c in ('xmin', 'xmax', 'ymin', 'ymax')); o = []
    for id, X0, X1, Y0, Y1 in us:
        i = np.nonzero((x0 <= X1) & (x1 >= X0) & (y0 <= Y1) & (y1 >= Y0))[0]
        if len(i): o += [(id, r) for r in t.select(kol).take(i).to_pylist()]
    return o
def lapisan(D, jenis, T):
    tema, kol = LAPIS[jenis]; w = time.time()
    with ProcessPoolExecutor(24) as e:
        I = [x for o in e.map(batas, [(D, f) for f in daftar(tema, jenis)], chunksize=4) for x in o]
        for i in range(0, len(T), 60):          # per 60 stadion supaya memori cukup
            H = {t[0]: [] for t in T[i:i + 60]}; pakai = {}
            for id, la, lo in T[i:i + 60]:
                dy = R_KM / 111.3; dx = dy / math.cos(math.radians(la))
                for k, n, g, a, b, c, d in I:
                    if a <= lo + dx and b >= lo - dx and c <= la + dy and d >= la - dy: pakai.setdefault((k, n, g), []).append((id, lo - dx, lo + dx, la - dy, la + dy))
            for o in e.map(baca, [(D, k, kol, u) for k, u in pakai.items()]):
                for id, r in o: H[id].append(r)
            for id, v in H.items(): os.makedirs(f'{D}/per/{id}', exist_ok=True); pickle.dump(v, open(f'{D}/per/{id}/{jenis}.pkl', 'wb'), protocol=5)
    print(jenis, round(time.time() - w), 'detik', flush=True)
def ketinggian(D, T):
    def px(z, la, lo): n = 256 * 2 ** z; s = math.sin(math.radians(la)); return (lo + 180) / 360 * n, (.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n
    perlu = set()
    for _, la, lo in T:
        for z, r in ((13, 3600), (10, 21000)): d = r / 111000; e = d / math.cos(math.radians(la)); x0, y0 = px(z, la + d, lo - e); x1, y1 = px(z, la - d, lo + e); perlu |= {(z, x, y) for x in range(int(x0 // 256), int(x1 // 256) + 1) for y in range(int(y0 // 256), int(y1 // 256) + 1)}
    def satu(p):
        f = '{}/ubin/{}-{}-{}.png'.format(D, *p)
        if not os.path.exists(f): open(f, 'wb').write(unduh('https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{}/{}/{}.png'.format(*p)))
    with ThreadPoolExecutor(24) as e: list(e.map(satu, perlu))
    print('ketinggian', len(perlu), 'ubin')

if __name__ == '__main__':
    D = sys.argv[1]; mau = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None; [os.makedirs(f'{D}/{x}', exist_ok=True) for x in ('kaki', 'ubin', 'per')]
    T = [(a, float(b), float(c)) for a, b, c in (l.split() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'titik.txt'))) if mau is None or a in mau]; open(f'{D}/pasti.txt', 'w').write(''.join(f'{a} {b} {c}\n' for a, b, c in T)); ketinggian(D, T)
    for j in LAPIS: lapisan(D, j, T)
