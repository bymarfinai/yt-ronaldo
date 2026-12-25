#!/usr/bin/env python3
"""Data peta mentah satu stadion → stadion/kota/<id>.kota (biner dipadatkan, dibaca stadion/lingkungan.js).
   python3 -I tools/peta/padat.py <folder kerja> <folder keluar> [id,…]
Folder kerja dibuat ambil.py: pasti.txt (id lat lon), per/<id>/<lapisan>.pkl, ubin/ (ketinggian).
Sumbu lokal, meter asli: x = sepanjang lapangan, z negatif = arah tribun utama (perkiraan: barat, kecuali tabel UTAMA)."""
import re, sys, os, math, json, pickle, zlib, struct, numpy as np, shapely, shapely.ops
from shapely.strtree import STRtree
from collections import Counter
from PIL import Image
from scipy.ndimage import grey_opening, gaussian_filter, zoom
R = 2350; Q = 4                       # jari-jari data (m), langkah koordinat 1/4 m
KIRI = {'GB', 'IE', 'ID', 'MY', 'TH', 'JP', 'AU', 'ZA', 'ZM', 'MW', 'MT', 'IN'}

def wilayah(la, lo):
    """(negara kira-kira, gaya kota) dari koordinat; hanya untuk memilih palet dan bentuk atap"""
    K = [('IT', 44, 46, 7, 9.2), ('IE', 51, 55.5, -10.6, -6), ('GB', 49.8, 59, -6, 1.8), ('PT', 36.8, 42.2, -9.6, -7), ('MC', 43.72, 43.76, 7.4, 7.45), ('ES', 36, 43.8, -9.4, 3.4), ('IS', 63, 67, -25, -13), ('NL', 51.9, 53.6, 4.6, 7.05), ('NL', 51.35, 51.9, 4.6, 6.1), ('NL', 50.7, 51.35, 5.65, 6.05), ('NL', 51.35, 53.6, 3.4, 4.6), ('BE', 49.5, 51.4, 2.9, 6), ('CH', 45.8, 47.6, 6, 10.4), ('FR', 42.3, 51, -5, 7.9), ('DK', 54.6, 57.8, 8, 12.8), ('SE', 55, 69, 11, 24), ('NO', 58, 71, 4.5, 11.5), ('SI', 45.4, 46.9, 13.7, 16.5), ('AT', 46.4, 48.35, 9.5, 17), ('SK', 47.7, 49.6, 17, 22.5), ('HU', 45.7, 48.5, 16.1, 22.9), ('HR', 42.4, 46.5, 15, 19), ('IT', 36.6, 46.6, 7, 14.5), ('DE', 47.3, 55, 6.05, 15), ('CZ', 48.5, 51, 12, 18.8), ('PL', 49, 54.8, 14.1, 24), ('RS', 42.2, 46.2, 19, 23), ('GR', 35, 41.0, 20, 26.5), ('TR', 36, 42, 26, 41.4), ('GE', 41.1, 43.6, 41.4, 46.7), ('RU', 54, 60, 28, 60), ('SA', 16, 32, 36, 50.4), ('QA', 24.5, 26.3, 50.7, 51.7), ('AE', 22.6, 26.1, 51.7, 56.4), ('IR', 25, 39.5, 46, 60), ('EG', 22, 31.7, 25, 35), ('MA', 28, 36, -13, -1), ('DZ', 30, 37.2, -1, 8.5), ('ID', -10, 0.9, 95, 141), ('MY', .9, 7, 100, 119), ('VN', 20, 23, 105, 108), ('TH', 6, 20.4, 97.4, 105), ('JP', 30, 46, 130.5, 146), ('KR', 33.5, 38.5, 125.5, 130.4), ('AU', -44, -10, 113, 154), ('ZA', -35, -22, 16, 33), ('ZM', -18, -8.2, 22, 32.7), ('MW', -17.2, -9.3, 32.7, 36)]
    ne = next((k for k, a, b, c, d in K if a <= la <= b and c <= lo <= d), None)
    if ne is None: ne = 'CA' if la > 43 and lo < -70 and lo > -80 else 'US' if la > 25 and -125 < lo < -66 and not (la < 32.53 and lo < -106) and not (la < 25.9 and lo < -97) else 'MX' if 14 < la < 33 and -118 < lo < -86 else 'BR' if -34 < la < 5 and -60 < lo < -34 and not (la < -30 and lo < -53) and not (-28 < la < -19 and lo < -54.5) else 'LA' if lo < -34 else 'AF'
    G = {'GB': 'inggris', 'IE': 'inggris', **dict.fromkeys(['NL', 'BE', 'DE', 'DK', 'AT', 'CH', 'CZ', 'PL', 'SK', 'HU', 'SI'], 'eropa'), **dict.fromkeys(['SE', 'NO', 'RU', 'GE', 'RS'], 'utara'), 'FR': 'mediteran' if la < 44.5 else 'eropa', **dict.fromkeys(['PT', 'ES', 'IT', 'GR', 'HR', 'MC', 'TR'], 'mediteran'), **dict.fromkeys(['SA', 'QA', 'AE'], 'teluk'), **dict.fromkeys(['IR', 'EG', 'MA', 'DZ'], 'gurun'), **dict.fromkeys(['ID', 'MY', 'VN', 'TH'], 'tropis'), 'JP': 'jepang', 'KR': 'jepang', 'AU': 'amerika', 'US': 'amerika', 'CA': 'amerika', 'MX': 'latin', 'LA': 'latin', 'BR': 'latin', 'ZA': 'amerika', 'ZM': 'afrika', 'MW': 'afrika', 'AF': 'afrika'}
    return ne, G[ne]

UTAMA = {'estadio-municipal-braga': 'balik'}                            # id → 'balik' kalau tribun utama ternyata di sisi seberang

class Tulis:
    def __init__(s): s.b = bytearray()
    def v(s, n):
        n = int(n)
        while n > 127: s.b.append(n & 127 | 128); n >>= 7
        s.b.append(n)
    def z(s, n): n = int(n); s.v(n << 1 if n >= 0 else (-n << 1) - 1)
def warna_data(x):
    """warna fasad/atap dari peta, diredam supaya tidak menyala; None kalau tidak terbaca"""
    if not (x and re.fullmatch('#[0-9a-fA-F]{6}', x)): return None
    c = [int(x[i:i + 2], 16) for i in (1, 3, 5)]; t = sum(c) / 3; sel = max(c) - min(c); k = min(1, 95 / sel) if sel else 1
    c = [min(238, max(38, t + (v - t) * k)) for v in c]; return (round(c[0]) >> 4) << 8 | (round(c[1]) >> 4) << 4 | round(c[2]) >> 4
class Lapis:
    """kumpulan bentuk: angka sifat lalu titik (selisih dari titik sebelumnya)"""
    def __init__(s): s.L = []
    def tambah(s, sifat, cincin): c0 = cincin[0][0]; d = math.hypot(*c0); k = 1 if d < 700 else 2 if d < 1500 else 3; s.L.append((sifat, [np.round(np.asarray(c) * Q / k).astype(int) * k for c in cincin]))   # makin jauh makin kasar
    def tulis(s, t, titik=False, urut=True):
        def mort(p): x, y = int(p[0]) + 16384 >> 6, int(p[1]) + 16384 >> 6; return sum(((x >> i & 1) << 2 * i | (y >> i & 1) << 2 * i + 1) for i in range(9))
        if urut: s.L.sort(key=lambda f: (f[0][0] if titik and f[0] else 0, mort(f[1][0][0])))
        t.v(len(s.L)); a = np.zeros(2, int)
        for sf, C in s.L:
            for x in sf: t.v(x)
            if titik: C = [C[0][:1]]
            else: t.v(len(C))
            for c in C:
                if not titik: t.v(len(c))
                for p in c: t.z(p[0] - a[0]); t.z(p[1] - a[1]); a = p

LEBAR = dict(motorway=11, trunk=11, primary=11, secondary=10, tertiary=9, residential=7, unclassified=6.5, living_street=5.5, service=4.2, pedestrian=5, footway=2.2, path=1.6, cycleway=2.6, steps=2.4, track=3, bridleway=2, unknown=4.5)
KJ = {k: i for i, k in enumerate(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service', 'pedestrian', 'footway', 'path', 'cycleway', 'steps', 'track', 'bridleway', 'unknown'])}
KR = {'rail': 0, 'standard_gauge': 0, 'light_rail': 1, 'tram': 2, 'subway': 3, 'narrow_gauge': 1, 'monorail': 4, 'funicular': 1, 'unknown': 0}
# lahan: urutan = urutan menggambar (belakangan menutup yang duluan)
LAHAN = ['perumahan', 'komersial', 'industri', 'pendidikan', 'konstruksi', 'sawah', 'kebun', 'rumput', 'semak', 'rawa', 'pasir', 'batu', 'hutan', 'taman', 'makam', 'golf', 'taman_bermain', 'halaman_rel', 'alun', 'parkir', 'lapangan', 'lintasan', 'bunga', 'petak_parkir', 'peron', 'lapangan_keras']
KL = {k: i for i, k in enumerate(LAHAN)}
def lahan(st, k):
    if k in ('pitch',): return 'lapangan'
    if k == 'track': return 'lintasan'
    if k in ('playground',): return 'taman_bermain'
    if k in ('stadium',): return 'komersial'
    if k in ('park', 'village_green', 'dog_park', 'recreation_ground', 'nature_reserve', 'garden', 'zoo', 'theme_park', 'water_park', 'camp_site', 'resort'): return 'taman'
    if k in ('grass', 'grassland', 'meadow', 'greenfield', 'fairway', 'rough', 'driving_range', 'traffic_island'): return 'rumput'
    if k in ('green', 'tee'): return 'golf'
    if k in ('golf_course',): return 'rumput'
    if k in ('bunker', 'sand', 'beach', 'shoal', 'beach_resort'): return 'pasir'
    if k in ('flowerbed',): return 'bunga'
    if k in ('forest', 'wood'): return 'hutan'
    if k in ('scrub', 'shrubbery', 'heath', 'shrub'): return 'semak'
    if k == 'wetland': return 'rawa'
    if k in ('bare_rock', 'scree', 'shingle', 'quarry', 'landfill'): return 'batu'
    if k in ('farmland', 'farmyard', 'plant_nursery', 'greenhouse_horticulture'): return 'sawah'
    if k in ('orchard', 'vineyard', 'allotments'): return 'kebun'
    if k in ('cemetery', 'grave_yard'): return 'makam'
    if k in ('residential', 'garages', 'static_caravan'): return 'perumahan'
    if k in ('retail', 'commercial'): return 'komersial'
    if k in ('industrial', 'works', 'depot'): return 'industri'
    if k in ('railway',): return 'halaman_rel'
    if k in ('construction', 'brownfield'): return 'konstruksi'
    if k in ('school', 'university', 'college', 'kindergarten', 'hospital', 'clinic', 'education', 'schoolyard', 'religious', 'institutional'): return 'pendidikan'
    if k in ('pedestrian', 'plaza'): return 'alun'
# perabot jalan: jenis → kode (ikon 3D di lingkungan.js)
KT = {'street_lamp': 0, 'lighting': 1, 'traffic_signals': 2, 'crossing': 3, 'bus_stop': 4, 'bench': 5, 'fountain': 6, 'artwork': 7, 'statue': 7, 'monument': 7, 'memorial': 7, 'power_tower': 8, 'power_pole': 9, 'catenary_mast': 10, 'mobile_phone_tower': 11, 'communication_tower': 11, 'communication_pole': 11, 'storage_tank': 12, 'fire_hydrant': 13, 'waste_basket': 14, 'recycling': 15, 'flagpole': 16, 'water_tower': 17, 'post_box': 18, 'charging_station': 19, 'bicycle_parking': 20, 'bicycle_rental': 20, 'generator_wind': 21, 'silo': 12, 'chimney': 22, 'observation': 23, 'crane': 24, 'minaret': 25, 'bell_tower': 23, 'radar': 11, 'kiosk': 26, 'atm': 26, 'vending_machine': 27, 'bollard': 28, 'planter': 29, 'gate': 30, 'lift_gate': 31}
BATAS = {'fountain': 900, 'crossing': 1500, 'bench': 900, 'fire_hydrant': 600, 'waste_basket': 500, 'recycling': 700, 'post_box': 700, 'vending_machine': 400, 'bollard': 350, 'atm': 500, 'gate': 500, 'lift_gate': 700, 'bicycle_parking': 600, 'bicycle_rental': 700, 'charging_station': 600, 'bus_stop': 1500, 'traffic_signals': 1500, 'street_lamp': 1300}
KG = {'wall': 0, 'fence': 1, 'hedge': 2, 'retaining_wall': 3, 'guard_rail': 4, 'city_wall': 5, 'barrier': 1, 'tree_row': 6, 'pier': 7, 'power_line': 8, 'platform': 9, 'cliff': 10, 'quay': 7, 'breakwater': 7}

def garis(g):
    g = shapely.get_parts(g) if g.geom_type.startswith('Multi') or g.geom_type == 'GeometryCollection' else [g]
    return [x for x in g if x.geom_type == 'LineString' and x.length > .5]
def luas(g):
    g = shapely.get_parts(g) if g.geom_type.startswith('Multi') or g.geom_type == 'GeometryCollection' else [g]
    return [x for x in g if x.geom_type == 'Polygon' and x.area > .5]
def cincin(p, kecil=4): return [np.asarray(p.exterior.coords)[:-1]] + [np.asarray(h.coords)[:-1] for h in p.interiors if shapely.Polygon(h).area > kecil]
def nilai(aturan, a, b):
    """nilai aturan bergaris (between) yang berlaku di tengah ruas a…b"""
    m = (a + b) / 2; r = None
    for x in aturan or []:
        t = x.get('between') or [0, 1]
        if t[0] <= m <= t[1]: r = x
    return r

def ubin(D, z, la, lo, r, n):
    """kisi n×n ketinggian, −r…r meter timur dan utara (baris = utara menaik)"""
    kx = 111320 * math.cos(math.radians(la)); e = np.linspace(-r, r, n); E, N = np.meshgrid(e, e); LA = la + N / 110574; LO = lo + E / kx; m = 256 * 2 ** z; s = np.sin(np.radians(LA)); X = (LO + 180) / 360 * m; Y = (.5 - np.log((1 + s) / (1 - s)) / (4 * np.pi)) * m; simpan = {}; H = np.zeros((n, n))
    def ambil(ix, iy):
        o = np.zeros(ix.shape)
        for k in set(zip((ix // 256).ravel().tolist(), (iy // 256).ravel().tolist())):
            if k not in simpan:
                f = f'{D}/ubin/{z}-{k[0]}-{k[1]}.png'; a = np.asarray(Image.open(f).convert('RGB')).astype(float) if os.path.exists(f) else None; simpan[k] = None if a is None else a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
            q = (ix // 256 == k[0]) & (iy // 256 == k[1])
            if simpan[k] is not None: o[q] = simpan[k][iy[q] % 256, ix[q] % 256]
        return o
    x0, y0 = np.floor(X - .5).astype(int), np.floor(Y - .5).astype(int); fx, fy = X - .5 - x0, Y - .5 - y0
    return (ambil(x0, y0) * (1 - fx) + ambil(x0 + 1, y0) * fx) * (1 - fy) + (ambil(x0, y0 + 1) * (1 - fx) + ambil(x0 + 1, y0 + 1) * fx) * fy

def kerjakan(a):
    D, keluar, id, la, lo = a; P = f'{D}/per/{id}/'; baca = lambda n: pickle.load(open(P + n + '.pkl', 'rb')) if os.path.exists(P + n + '.pkl') else []
    kx, ky = 111320 * math.cos(math.radians(la)), 110574; ne, gaya = wilayah(la, lo); meter = lambda w: shapely.transform(shapely.from_wkb(w), lambda p: (p - [lo, la]) * [kx, ky])
    # ---------- arah lapangan ----------
    lu = [(r['class'], r['subtype'], meter(r['geometry'])) for r in baca('land_use')]; best = None
    for k, _, g in lu:
        if k == 'pitch' and g.geom_type == 'Polygon' and g.distance(shapely.Point(0, 0)) < 25:
            q = shapely.minimum_rotated_rectangle(g)
            if q.geom_type != 'Polygon': continue
            c = np.asarray(q.exterior.coords); s = [np.linalg.norm(c[i + 1] - c[i]) for i in (0, 1)]; i = int(s[1] > s[0])
            if 80 < s[i] < 140 and 45 < s[1 - i] < 100 and (best is None or abs(s[i] - 105) < abs(best[0] - 105)): best = (s[i], math.atan2(*(c[i + 1] - c[i])[::-1]) % math.pi, g.centroid)
    bg = baca('building'); sudut = 'lapangan'
    if best: th = best[1]
    else:
        th = math.pi / 2; sudut = 'perkiraan'; G = [meter(r['geometry']) for r in bg if r['class'] in ('stadium', 'grandstand')]; G = [g for g in G if g.distance(shapely.Point(0, 0)) < 60 and g.area > 6000]
        if G:
            q = np.asarray(shapely.minimum_rotated_rectangle(max(G, key=lambda g: g.area)).exterior.coords); s = [np.linalg.norm(q[i + 1] - q[i]) for i in (0, 1)]; i = int(s[1] > s[0])
            if s[i] > 1.06 * s[1 - i]: th = math.atan2(*(q[i + 1] - q[i])[::-1]) % math.pi; sudut = 'bangunan'
    # tribun utama ke barat; lapangan yang membujur timur-barat: ke sisi matahari (selatan di belahan utara)
    kiri = (-math.sin(th), math.cos(th))
    if abs(kiri[0]) > .35: balik = kiri[0] > 0
    else: balik = (kiri[1] > 0) == (la > 0)
    if UTAMA.get(id) == 'balik': balik = not balik
    if balik: th += math.pi
    c, s = math.cos(th), math.sin(th); putar = lambda g: shapely.transform(g, lambda p: np.c_[p[:, 0] * c + p[:, 1] * s, p[:, 0] * s - p[:, 1] * c]); O = shapely.Point(0, 0); BUL = O.buffer(R, 24); lok = lambda w: putar(meter(w))
    lu = [(k, st, putar(g)) for k, st, g in lu]; infra = [(r['class'], r['subtype'], lok(r['geometry']), r.get('height')) for r in baca('infrastructure')]; tanah = [(r['class'], r['subtype'], lok(r['geometry'])) for r in baca('land')]; air = [(r['class'], r['subtype'], lok(r['geometry'])) for r in baca('water')]
    potong = lambda g: shapely.intersection(shapely.make_valid(g), BUL)
    # ---------- lahan ----------
    LL = Lapis(); daf = []
    for k, st, g in lu + [t for t in tanah if t[0] not in ('tree', 'tree_row', 'peninsula', 'island', 'archipelago', 'mountain_range', 'valley', 'islet', 'land', 'cliff', 'ridge', 'peak')] + [(k if k not in ('parking', 'parking_space', 'platform') else {'parking': 'P', 'parking_space': 'S', 'platform': 'N'}[k], st, g) for k, st, g, _ in infra if k in ('parking', 'parking_space', 'platform', 'plaza')]:
        if g.geom_type not in ('Polygon', 'MultiPolygon'): continue
        n = {'P': 'parkir', 'S': 'petak_parkir', 'N': 'peron'}.get(k) or lahan(st, k)
        if not n: continue
        d = g.distance(O)
        if d > R or n in ('petak_parkir', 'bunga') and d > 1000 or g.area < (3 if d < 600 else 25 if d < 1200 else 60): continue
        if n == 'lapangan' and g.area < 900: n = 'lapangan_keras'
        for p in luas(potong(g).simplify(.4 if d < 700 else 1.2)): daf.append((KL[n], -p.area, p))
    daf.sort(key=lambda x: x[:2])
    for n, _, p in daf: LL.tambah([n], cincin(p))
    pohon_lahan = Counter()
    # ---------- air ----------
    LA, LW = Lapis(), Lapis(); airp = []
    for k, st, g in air:
        if k in ('bay', 'strait', 'cape', 'fairway', 'shoal', 'waterfall') or st == 'physical' and k != 'sea' or g.distance(O) > R: continue
        if g.geom_type in ('Polygon', 'MultiPolygon'):
            for p in luas(potong(g).simplify(.6)):
                if p.area > 6: airp.append(p)
        elif g.geom_type in ('LineString', 'MultiLineString'):
            w = {'river': 14, 'canal': 9, 'stream': 2.6, 'ditch': 1.5, 'drain': 1.6}.get(k)
            if w:
                for l in garis(shapely.intersection(g, BUL).simplify(.8)): LW.tambah([round(w * 10)], [l.coords])
    for p in sorted(airp, key=lambda p: -p.area): LA.tambah([], cincin(p))
    AT = STRtree(airp) if airp else None; basah = lambda x, y: AT is not None and len(AT.query(shapely.Point(x, y), predicate='within')) > 0
    # ---------- jalan, rel, jembatan ----------
    ruas = []; simpul = {}
    for r in baca('segment'):
        g = lok(r['geometry'])
        if g.geom_type != 'LineString' or g.distance(O) > R: continue
        rel = r['subtype'] == 'rail'
        if r['subtype'] not in ('road', 'rail'): continue
        k = r['class'] or 'unknown'; bend = (r['rail_flags'] if rel else r['road_flags']) or []; patah = {0., 1.}
        for x in bend + (r['level_rules'] or []): patah |= set((x.get('between') or [0, 1]))
        patah = sorted(patah)
        for p, q in zip(patah, patah[1:]):
            if q - p < 1e-6: continue
            fl = set(v for x in bend for v in x['values'] or [] if (x.get('between') or [0, 1])[0] <= (p + q) / 2 <= (x.get('between') or [0, 1])[1]); lv = nilai(r['level_rules'], p, q); lv = lv['value'] if lv else 0
            if 'is_tunnel' in fl or lv < 0 and 'is_bridge' not in fl or rel and k == 'subway' and 'is_bridge' not in fl and lv <= 0: continue
            l = shapely.ops.substring(g, p, q, normalized=True) if p > 0 or q < 1 else g
            if l.geom_type != 'LineString' or l.length < .5: continue
            w = nilai(r['width_rules'], p, q); w = w['value'] if w else None; jb = 'is_bridge' in fl
            if jb: lv = max(1, lv or 1)
            u = [tuple(np.round(l.coords[i], 1)) for i in (0, -1)]; j = [len(ruas), l, k, rel, jb, lv, w, r.get('subclass'), u]; ruas.append(j)
            for e in u: simpul.setdefault(e, []).append(jb)
    LJ, LR = Lapis(), Lapis(); nj = 0
    for i, l, k, rel, jb, lv, w, sub, u in ruas:
        d = l.distance(O)
        if not rel and (k in ('path', 'track', 'bridleway') and l.length < 6 or sub in ('driveway', 'parking_aisle') and d > 1600 or k == 'footway' and (sub == 'crosswalk' or sub == 'sidewalk' and d > 700)): continue
        # ujung jembatan yang bersambung ke jembatan lain tetap di atas; yang bersambung ke jalan biasa turun ke tanah
        h = [int(jb and all(simpul[e]) and len(simpul[e]) > 1) for e in u] if jb else [0, 0]; nj += jb
        for q in garis(shapely.intersection(l.simplify(.35 if d < 700 else .8), BUL)) if l.hausdorff_distance(O) > R else [l.simplify(.35 if d < 700 else .8)]:
            if rel: LR.tambah([KR.get(k, 0), (1 | min(lv, 4) << 1 | h[0] << 4 | h[1] << 5) if jb else 0], [q.coords])
            else: LJ.tambah([KJ.get(k, 16), round((min(w, 30) if w and w > 1 else LEBAR.get(k, 4.5) * (.75 if sub == 'link' else 1)) * 10), (1 | min(lv, 4) << 1 | h[0] << 4 | h[1] << 5) if jb else 0], [q.coords])
    # ---------- bangunan ----------
    kawasan = [(g, lahan(st, k)) for k, st, g in lu if g.geom_type in ('Polygon', 'MultiPolygon') and lahan(st, k) in ('komersial', 'industri', 'perumahan', 'pendidikan')]; kawasan = [x for x in kawasan if x[0].is_valid]; KW = STRtree([g for g, _ in kawasan]) if kawasan else None
    B = []; asli = 0
    for r in bg:
        if r['is_underground']: continue
        g = lok(r['geometry'])
        if g.distance(O) > R: continue
        for p in luas(shapely.make_valid(g)):
            A = p.area; d = math.hypot(p.centroid.x, p.centroid.y)
            if A < (6 if d < 500 else 14 if d < 1000 else 32): continue
            h = r['height'] or (r['num_floors'] or 0) * 3.2 or None
            if h and h < 2: h = 2.4
            if h: asli += 1
            B.append([p, r['class'], r['subtype'], h, r['roof_shape'], r['roof_color'], r['facade_color'], A, d])
    pus = np.array([[b[0].centroid.x, b[0].centroid.y] for b in B]).reshape(-1, 2)
    from scipy.spatial import cKDTree
    ada = [i for i, b in enumerate(B) if b[3] and b[7] > 30]; TT = cKDTree(pus[ada]) if len(ada) > 8 else None; hh = np.array([B[i][3] for i in ada]); rg = np.random.default_rng(zlib.crc32(id.encode()))
    LB = Lapis(); real = [b[0] for b in B if (b[1] in ('stadium', 'grandstand') and b[8] < 230 and b[0].distance(O) < 130) or b[7] < 9e4 and shapely.Polygon(b[0].exterior).contains(O)]; lub = shapely.union_all(real).convex_hull.buffer(4) if real else None; hitung = Counter()
    NK = dict(rumah=0, apartemen=1, kantor=2, industri=3, toko=4, publik=5, gereja=6, masjid=7, kuil=8, gudang=9, kanopi=10, arena=11, kaca=12, hotel=13, parkir=14)
    for i, (p, k, st, h, rs, rc, fc, A, d) in enumerate(B):
        # stadion aslinya sendiri digantikan model kita
        if lub is not None and (p in real or p.intersection(lub).area > .3 * A or k in (None, 'roof') and st in (None, 'outbuilding', 'entertainment') and A < 400 and (h or 0) >= 22 and p.distance(lub) < 50): hitung['stadion asli'] += 1; continue
        kw = None
        if KW is not None:
            q = KW.query(p.representative_point(), predicate='within'); kw = next((kawasan[j][1] for n in ('industri', 'komersial', 'pendidikan', 'perumahan') for j in q if kawasan[j][1] == n), None)
        if h is None:
            m = None
            if TT is not None:
                ds, ix = TT.query(pus[i], k=8); ok = ds < 160
                if ok.sum() >= 4: m = float(np.median(hh[ix[ok]]))
            u = rg.random(); dasar = {'tropis': 4.5, 'afrika': 3.6, 'teluk': 9, 'gurun': 10, 'latin': 6, 'jepang': 7, 'amerika': 5.5, 'mediteran': 9, 'eropa': 8, 'utara': 9, 'inggris': 7}[gaya]
            h = 3 if A < 25 or k in ('shed', 'garage', 'garages', 'carport', 'hut', 'kiosk') else m * (.85 + .3 * u) if m and A > 45 else dasar * (.75 + .5 * u) * (1.15 if A > 300 else 1)
            if A > 2500: h = max(min(h, 14), 7)
            # kota bergedung tinggi: hotel, kantor, apartemen tanpa data tinggi jangan ikut rendahnya rumah sekitar
            if k in ('hotel', 'office', 'apartments', 'commercial') and 450 < A < 5000 and gaya in ('tropis', 'teluk', 'latin', 'jepang', 'gurun'): h = max(h, {'hotel': 24, 'office': 20, 'apartments': 16, 'commercial': 9}[k] * (1 + 1.6 * u * u))
        h = max(2.2, min(h, 830))
        n = {'house': 'rumah', 'detached': 'rumah', 'semidetached_house': 'rumah', 'terrace': 'rumah', 'bungalow': 'rumah', 'farm': 'rumah', 'cabin': 'rumah', 'villa': 'rumah', 'apartments': 'apartemen', 'dormitory': 'apartemen', 'residential': None, 'office': 'kantor', 'commercial': 'kantor', 'industrial': 'industri', 'warehouse': 'industri', 'manufacture': 'industri', 'factory': 'industri', 'hangar': 'industri', 'retail': 'toko', 'supermarket': 'toko', 'mall': 'toko', 'church': 'gereja', 'chapel': 'gereja', 'cathedral': 'gereja', 'mosque': 'masjid', 'temple': 'kuil', 'shrine': 'kuil', 'pagoda': 'kuil', 'shed': 'gudang', 'garage': 'gudang', 'garages': 'gudang', 'carport': 'kanopi', 'roof': 'kanopi', 'hut': 'gudang', 'greenhouse': 'kaca', 'glasshouse': 'kaca', 'stadium': 'arena', 'grandstand': 'arena', 'sports_hall': 'publik', 'sports_centre': 'publik', 'hotel': 'hotel', 'parking': 'parkir', 'school': 'publik', 'hospital': 'publik', 'university': 'publik', 'college': 'publik', 'public': 'publik', 'civic': 'publik', 'government': 'publik', 'train_station': 'publik', 'kindergarten': 'publik', 'service': 'gudang', 'kiosk': 'toko'}.get(k)
        if n is None: n = 'gudang' if A < 28 else {'industrial': 'industri', 'commercial': 'kantor', 'education': 'publik', 'medical': 'publik', 'civic': 'publik', 'religious': None, 'transportation': 'publik', 'entertainment': 'publik'}.get(st)
        if n is None: n = 'industri' if kw == 'industri' and A > 180 else 'toko' if kw == 'komersial' and h < 14 and A > 120 else 'kantor' if kw == 'komersial' and h >= 14 else 'publik' if kw == 'pendidikan' and A > 200 else 'rumah' if h < 10.5 and A < 420 else 'apartemen' if h >= 10.5 and A < 3500 else 'toko' if A > 420 and h < 10.5 and st != 'residential' else 'apartemen'
        if n == 'kanopi': h = min(h, 9)
        hitung[n] += 1; at = {None: 0, 'flat': 1, 'gabled': 2, 'hipped': 3, 'pyramidal': 4, 'half_hipped': 3, 'gambrel': 2, 'mansard': 3, 'dome': 5, 'onion': 5, 'round': 6, 'skillion': 7, 'saltbox': 2, 'spherical': 5, 'sawtooth': 8}.get(rs, 0)
        w = warna_data; w1, w2 = w(fc), w(rc)
        q = p.simplify(.3 if d < 700 else .8 if d < 1200 else 1.4)
        if q.geom_type != 'Polygon' or q.area < 4: q = p
        q = shapely.geometry.polygon.orient(q, 1); LB.tambah([NK[n] | at << 4, round(h * 5), 0 if w1 is None else w1 + 1, 0 if w2 is None else w2 + 1], cincin(q, 12 if d < 1200 else 60))
    # ---------- pohon ----------
    LP = Lapis(); acak = np.random.default_rng(7 + zlib.crc32(id.encode()))
    tk = [np.asarray(g.coords)[0] for k, st, g in tanah if g.geom_type == 'Point' and k in ('tree', 'shrub') and g.distance(O) < R]
    for k, st, g in tanah:
        if k == 'tree_row' and g.geom_type == 'LineString' and g.distance(O) < R: tk += [np.asarray(g.interpolate(x).coords)[0] for x in np.arange(0, g.length, 7.5)]
    tk = np.array(tk).reshape(-1, 2)
    if len(tk): tk = tk[np.hypot(tk[:, 0], tk[:, 1]) < R]
    if len(tk) > 9000: q = np.hypot(tk[:, 0], tk[:, 1]); jaga = acak.random(len(tk)) < np.clip(9000 / len(tk) * 2.2 * (1.25 - q / R), 0, 1) ; tk = tk[jaga | (q < 450)]
    for p in tk: LP.tambah([], [[p]])
    # ---------- perabot jalan ----------
    LT = Lapis(); LG = Lapis()
    for k, st, g, h in infra:
        if k == 'generator' : continue
        if k == 'fountain' or k in KT:
            c0 = g.centroid; d = c0.distance(O)
            if d > min(R, BATAS.get(k, R)): continue
            uk = math.sqrt(g.area / math.pi) if g.geom_type == 'Polygon' else 0; LT.tambah([KT[k], round(min(uk, 60) * 2), round(min(h or 0, 700))], [[(c0.x, c0.y)]])
        elif k in KG and g.geom_type in ('LineString', 'MultiLineString', 'Polygon'):
            d = g.distance(O); 
            if d > (900 if KG[k] in (0, 1, 2, 3, 4) else R) or KG[k] == 9: continue
            for l in garis(shapely.intersection(g.exterior if g.geom_type == 'Polygon' else g, BUL).simplify(.5)):
                if l.length > 2: LG.tambah([KG[k], round((h or 0) * 5)], [l.coords])
    # ---------- tanah ----------
    def kisi(r, n, z, buka, halus):
        e = np.linspace(-r, r, n); m = int(r * 1.45); N = int(n * 1.45) | 1; H = ubin(D, z, la, lo, m, N); L = 2 * m / (N - 1)
        if buka: H = grey_opening(H, size=(max(3, int(buka / L) | 1),) * 2)
        H = gaussian_filter(H, halus / L); X, Z = np.meshgrid(e, e); E = X * c + Z * s; Nn = X * s - Z * c      # kebalikan putar
        from scipy.ndimage import map_coordinates
        return map_coordinates(H, [(Nn + m) / L, (E + m) / L], order=1, mode='nearest')
    H1 = kisi(2400, 97, 13, 170, 75); H2 = kisi(14000, 71, 10, 0, 160); h0 = float(np.median(H1[44:53, 44:53])); H1 -= h0; H2 -= h0
    t = Tulis()
    for l, tt, ur in ((LB, 0, 1), (LJ, 0, 1), (LR, 0, 1), (LA, 0, 0), (LW, 0, 1), (LL, 0, 0), (LP, 1, 1), (LT, 1, 1), (LG, 0, 1)): l.tulis(t, bool(tt), bool(ur))
    for H, k in ((H1, 5), (H2, 1)):
        q = np.round(H * k).astype(int)
        for i, b in enumerate(q): x = q[i - 1][0] if i else 0; [t.z(v - y) for v, y in zip(b, [x, *b[:-1]])]
    kep = dict(id=id, lat=round(la, 5), lon=round(lo, 5), utara=round(math.degrees(th), 1), arah=sudut, negara=ne, gaya=gaya, kiri=ne in KIRI, r=R, h0=round(h0, 1), tinggiAsli=round(asli / max(1, len(B)), 2), stadionAsli=round(max((max(math.hypot(*q) for q in g.exterior.coords) for g in luas(lub)), default=0)) if lub is not None else 0, petakAsli=[[round(x), round(y)] for x, y in lub.simplify(3).exterior.coords[:-1]] if lub is not None else [], isi=[len(l.L) for l in (LB, LJ, LR, LA, LW, LL, LP, LT, LG)], kisi=[[97, 2400, 5], [71, 14000, 1]])
    j = json.dumps(kep, separators=(',', ':')).encode(); b = struct.pack('<I', len(j)) + j + bytes(t.b); o = zlib.compressobj(9, zlib.DEFLATED, -15); z = o.compress(b) + o.flush(); os.makedirs(keluar, exist_ok=True); open(f'{keluar}/{id}.kota', 'wb').write(z)
    return id, len(z), kep, dict(hitung), nj, float(H1.min()), float(H1.max()), float(H2.max())

if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    D, K = sys.argv[1:3]; mau = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else None; T = [(D, K, a, float(b), float(c)) for a, b, c in (l.split() for l in open(D + '/pasti.txt'))]; T = [t for t in T if (mau is None or t[2] in mau) and os.path.exists(f'{D}/per/{t[2]}/building.pkl')]; tot = 0
    with ProcessPoolExecutor(4) as e:
        for r in e.map(kerjakan, T): tot += r[1]; print(r[0], r[1] // 1024, 'KB', r[2]['negara'], r[2]['gaya'], r[2]['arah'], r[2]['utara'], 'isi', r[2]['isi'], 'tinggi asli', r[2]['tinggiAsli'], r[3] if mau else '', 'jembatan', r[4], 'tanah %.0f…%.0f / %.0f' % r[5:], flush=True)
    print('total', round(tot / 1e6, 1), 'MB', len(T))
