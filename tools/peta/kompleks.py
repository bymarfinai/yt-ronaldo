#!/usr/bin/env python3
"""Kompleks olahraga di sekitar stadion: stadion kecil, arena tertutup, dan jenis lapangan → stadion/kompleks/<id>.json (dibaca stadion/kompleks.js).
   python3 -I tools/peta/kompleks.py <folder kerja> stadion/kota stadion/kompleks [id,…]       (setelah ambil.py dan padat.py)
Letak, bentuk luar, dan jenis olahraga dari peta. Undakan, atap, dan jumlah baris kursi stadion kecil itu perkiraan dari lebar tribunnya.
Koordinat: meter asli di sumbu lokal stadion (sama dengan padat.py)."""
import re, sys, os, json, math, zlib, struct, pickle, numpy as np, shapely, shapely.ops
from shapely import affinity
from concurrent.futures import ProcessPoolExecutor
R = 900; NAMA = re.compile(r'stadi|arena|istora|gelanggang|gimnas|gymnas|gin[aá]s|gimn[aá]s|maracan[aã]zinho|pabell[oó]n|pavell[oó]|polideport|pala(zz|sport)|sporthal|\bhala\b|\bdome\b|velodr|sport|olahraga|a[kq]uati[kc]|velodrom|palasport|palais des|coliseum|colise|piscin|swimming|natatori|ice rink|体育|武道|경기장|체육|체조|спорт|арена|στάδιο', re.I)
SAMA = {'football': 'soccer', 'five-a-side': 'futsal', 'rugby_union': 'rugby', 'rugby_league': 'rugby', 'hockey': 'field_hockey', 'team_handball': 'handball', 'softball': 'baseball', 'paddle_tennis': 'tennis', 'pickleball': 'tennis', 'running': 'athletics'}
KENAL = {'soccer', 'futsal', 'tennis', 'padel', 'basketball', 'volleyball', 'beachvolleyball', 'badminton', 'baseball', 'field_hockey', 'rugby', 'american_football', 'handball', 'cricket', 'archery', 'athletics', 'skateboard', 'netball'}
def luas(g): return [x for x in (shapely.get_parts(g) if g.geom_type.startswith('Multi') or g.geom_type == 'GeometryCollection' else [g]) if x.geom_type == 'Polygon' and x.area > 4]
def isi(p): return shapely.Polygon(p.exterior)
def cc(p, s=.3):
    p = p.simplify(s); p = p if p.geom_type == 'Polygon' and not p.is_empty else None
    return None if p is None else [[round(float(v), 1) for v in np.asarray(shapely.geometry.polygon.orient(p, 1).exterior.coords)[:-1].ravel()]] + [[round(float(v), 1) for v in np.asarray(h.coords)[:-1].ravel()] for h in p.interiors if shapely.Polygon(h).area > 3]
def sisi(p):
    c = np.asarray(shapely.minimum_rotated_rectangle(p).exterior.coords); s = [np.linalg.norm(c[i + 1] - c[i]) for i in (0, 1)]; i = int(s[1] > s[0]); u = (c[i + 1] - c[i]) / s[i]; return s[i], s[1 - i], u
def olahraga(t, nama, p):
    s = (t.get('sport') or '').split(';'); s = [SAMA.get(x, x) for x in s]; k = next((x for x in s if x in KENAL), None)
    if k: return k
    if s[0] in ('bullfighting', 'equestrian'): return 'pasir'
    n = (nama or '').lower()
    for a, b in (('tenis', 'tennis'), ('tennis', 'tennis'), ('basket', 'basketball'), ('hoki', 'field_hockey'), ('hockey', 'field_hockey'), ('bisbol', 'baseball'), ('baseball', 'baseball'), ('softball', 'baseball'), ('panah', 'archery'), ('rugby', 'rugby'), ('voli', 'volleyball'), ('futsal', 'futsal'), ('sepak bola', 'soccer'), ('football', 'soccer')):
        if a in n: return b
    if s and s != ['']: return 'lain'
    L, B, _ = sisi(p); r = L / max(B, 1)       # tanpa keterangan: tebak dari ukuran
    if p.area < .82 * L * B: return 'lain'
    return 'soccer' if L > 80 and 1.2 < r < 2.1 else 'tennis' if 20 < L < 42 and 1.7 < r < 2.4 else 'basketball' if 22 < L < 32 and 1.4 < r < 2 else 'futsal' if 30 < L < 70 and 1.2 < r < 2.3 else 'lain'

def kerjakan(a):
    D, kota, keluar, id, la, lo = a; u = zlib.decompress(open(f'{kota}/{id}.kota', 'rb').read(), -15); K = json.loads(u[4:4 + struct.unpack('<I', u[:4])[0]])
    kx, ky = 111320 * math.cos(math.radians(la)), 110574; th = math.radians(K['utara']); c, s = math.cos(th), math.sin(th); O = shapely.Point(0, 0)
    def lok(w): return shapely.transform(shapely.from_wkb(w), lambda p: (lambda q: np.c_[q[:, 0] * c + q[:, 1] * s, q[:, 0] * s - q[:, 1] * c])((p - [lo, la]) * [kx, ky]))
    baca = lambda f: pickle.load(open(f, 'rb')) if os.path.exists(f) else []
    utama = shapely.Polygon(K['petakAsli']).buffer(3) if K['petakAsli'] else O.buffer(120)
    lap, luasL = [], []
    for r in baca(f'{D}/lu/per/{id}/land_use.pkl') or baca(f'{D}/per/{id}/land_use.pkl'):
        k = r['class']
        if k not in ('pitch', 'track', 'stadium', 'recreation_ground', 'sports_centre'): continue
        g = lok(r['geometry'])
        if g.geom_type not in ('Polygon', 'MultiPolygon') or g.distance(O) > R: continue
        nm = (r['names'] or {}).get('primary'); t = dict(r['source_tags'] or [])
        for p in luas(shapely.make_valid(g)):
            if k in ('pitch', 'track'):
                if p.contains(O) or p.intersection(utama).area > .4 * p.area or p.area < 60: continue
                lap.append([p, 'lain' if k == 'track' and r.get('surface') == 'recreation_grass' else 'lintasan' if k == 'track' and (t.get('sport') or 'athletics') in ('athletics', 'running', 'athletics;running') else 'lain' if k == 'track' else olahraga(t, nm, p)])
            elif k != 'stadium' and not p.contains(O) and p.distance(O) > 400: continue
            elif k != 'stadium' and p.area > 4e4: luasL.append(p)
    # lapangan atletik yang besar itu rumput di tengah lintasan, atau satu oval utuh yang lintasannya tidak dipetakan terpisah
    lintas = [isi(q) for q, o in lap if o == 'lintasan']
    for x in lap:
        if x[1] == 'athletics' and x[0].area > 2500:
            L, B_, _ = sisi(x[0]); ada = any(q.intersection(x[0]).area > .7 * x[0].area for q in lintas); x[1] = 'lintasan' if x[0].area > 9000 and not ada else 'soccer' if L > 80 and x[0].area > .9 * L * B_ else 'lain'
    for x in [x for x in lap if x[1] == 'lintasan' and not x[0].interiors and x[0].area > 9000]:
        d = x[0].buffer(-10.6)
        if d.geom_type == 'Polygon' and d.area > 3000:
            if not any(o != 'lintasan' and q.intersection(d).area > .4 * q.area and q.area > 2500 for q, o in lap): lap.append([d, 'lain'])
            x[0] = x[0].difference(d.buffer(.01))
    B = []
    for r in baca(f'{D}/per/{id}/building.pkl'):
        if r['is_underground']: continue
        g = lok(r['geometry'])
        if g.distance(O) > R: continue
        nm = (r['names'] or {}).get('primary') or ''
        for p in luas(shapely.make_valid(g)):
            if p.contains(O) or isi(p).contains(O) or p.intersection(utama).area > .3 * p.area: continue
            if r['class'] in ('stadium', 'grandstand', 'sports_hall', 'sports_centre') or p.area > 1500 and NAMA.search(nm) and r['class'] not in ('hotel', 'apartments', 'residential', 'retail', 'office', 'parking', 'supermarket', 'commercial'):
                if p.area > 250: B.append((p, r['class'], r['height'] if (r['height'] or 0) > 5 else None))
    besar = [(q, isi(q)) for q, o in lap if q.area > 1500 or o == 'lintasan']
    undak, atap, arena, ganti, tiang, kolom, tangga, pusat = [], [], [], [], [], [], [], []; pakai = []
    for p, k, h in sorted(B, key=lambda b: -b[0].area):
        F = isi(p)
        if any(x.contains(p.representative_point()) for x in pakai): ganti.append(p); continue
        dalam = [i for q, i in besar if q.intersection(F).area > .55 * q.area]; lub = [shapely.Polygon(x) for x in p.interiors if shapely.Polygon(x).area > 1800]; dekat = [i for q, i in besar if q.distance(p) < 14 and q.area > 2500]
        inti = shapely.union_all(dalam) if sum(x.area for x in dalam) > 3500 else shapely.union_all(lub) if lub and k in ('stadium', 'grandstand') else None
        if inti is not None and lub:
            for x in lub:
                if x.area < 25000 and not any(q.intersection(x).area > .3 * x.area for q, _ in lap): lap.append([x.buffer(-1.5), 'pasir' if x.area < 5500 and 4 * math.pi * x.area / x.length ** 2 > .93 else 'lain'])
        if inti is None and dekat and (k in ('stadium', 'grandstand')):
            L, B_, _ = sisi(p)
            if B_ < 45: inti = min(dekat, key=lambda q: q.distance(p))
        if inti is None or inti.is_empty:
            if p.area < 700 or k == 'grandstand': continue
            L, B_, _ = sisi(F); H = h or min(26, 8 + .1 * min(L, B_)); hull = F.convex_hull
            if F.area < .9 * hull.area or p.area < .8 * F.area: continue      # bentuk rumit: tetap gedung biasa
            arena.append({'c': cc(hull if F.area > .97 * hull.area else F, .5), 'h': round(min(max(H, 7), 42), 1), 'bulat': int(F.area > .97 * hull.area and F.area < .87 * L * B_)}); ganti.append(p); pakai.append(F); continue
        # tribun berundak: irisan bangunan dengan cincin-cincin di sekeliling lapangan
        inti = inti.convex_hull.buffer(2); dasar = (F if lub or dalam else p).difference(inti); ujung = max(math.hypot(x - y_.x, z - y_.y) for g in luas(dasar) for x, z in g.exterior.coords for y_ in [shapely.ops.nearest_points(inti, shapely.Point(x, z))[0]]) if luas(dasar) else 0
        mulai = max(0, dasar.distance(inti)); lebar = ujung - mulai
        if lebar < 3: continue
        n = int(min(13, max(3, round(lebar / 2.6)))); w = lebar / n; naik = min(1.55, max(.7, w * .52)); naik = min(naik, (h - 2) / n) if h and h > 6 else naik
        for i in range(n):
            q = inti.buffer(mulai + (i + 1) * w + (3 if i == n - 1 else 0), 8).difference(inti.buffer(mulai + i * w, 8)) if mulai + i * w > 0 else inti.buffer((i + 1) * w, 8).difference(inti)
            for g in luas(shapely.intersection(q, dasar)):
                if g.area > 5 and (x := cc(g, .25)): undak.append({'c': x, 'h': round(1.3 + (i + 1) * naik, 2), 'k': 0 if i in (0, n - 1) else 1})
        # tangga penonton memotong undakan tiap ±15 m
        b = inti.buffer(mulai, 8).exterior; m_ = max(4, round(b.length / 15))
        for a in range(m_):
            q = b.interpolate((a + .5) * b.length / m_); q2 = b.interpolate((a + .5) * b.length / m_ + .5); e = np.array([q2.x - q.x, q2.y - q.y]); e /= np.linalg.norm(e) or 1; v = np.array([e[1], -e[0]])
            if inti.contains(shapely.Point(q.x + v[0] * (mulai + 1), q.y + v[1] * (mulai + 1))): v = -v
            for i in range(n):
                z = np.array([q.x, q.y]) + v * (i + .5) * w
                if dasar.contains(shapely.Point(*z).buffer(w * .45)): tangga.append([round(float(z[0]), 1), round(float(z[1]), 1), round(float(math.atan2(v[1], v[0])), 3), round(1.3 + (i + 1) * naik, 2), round(w, 2)])
        # atap di atas tribun sisi panjang yang paling dalam (perkiraan)
        L, B_, u = sisi(inti); m = inti.centroid; nn = np.array([-u[1], u[0]]); pilihan = []
        for t in (1, -1):
            z = shapely.Polygon([(m.x + u[0] * a + nn[0] * b * t, m.y + u[1] * a + nn[1] * b * t) for a, b in ((-L * .36, 0), (L * .36, 0), (L * .36, 400), (-L * .36, 400))]); q = shapely.intersection(dasar, z); pilihan.append((q.area, q))
        q = max(pilihan, key=lambda x: x[0])[1]
        if lebar > 7: q = shapely.intersection(q, dasar.difference(inti.buffer(mulai + lebar * .3)))
        H = 1.3 + n * naik + 2.6
        q = q.buffer(-2.2, join_style=2).buffer(3, join_style=2, mitre_limit=1.6)
        for g in luas(q):
            if g.area < 90 or g.area < .78 * g.convex_hull.area or g.area < .6 * shapely.minimum_rotated_rectangle(g).area or not (x := cc(shapely.Polygon(g.simplify(.6).segmentize(9).exterior), .02)): continue
            jr = lambda t: inti.distance(shapely.Point(*t)) - mulai; tg = lambda t: H + 3.4 * (1 - min(1, jr(t) / lebar)); y = [round(tg(x[0][i:i + 2]), 1) for i in range(0, len(x[0]), 2)]
            # tiang: satu baris di tepi belakang, satu baris lebih ke depan supaya atapnya tertumpu
            e = shapely.Polygon(np.asarray(x[0]).reshape(-1, 2)).exterior; T_ = [np.array(e.interpolate(q).coords[0]) for q in np.arange(0, e.length, 1.)]; jauh = max(jr(t) for t in T_); lama = None; ini = []
            for t in T_:
                if jr(t) < jauh - 2.5 or lama is not None and np.linalg.norm(t - lama) < 8.5: continue
                lama = t; o = np.array(shapely.ops.nearest_points(inti, shapely.Point(*t))[0].coords[0]) - t; o /= np.linalg.norm(o) or 1
                for m1 in (1.4, max(3.2, .33 * lebar)):
                    a = t + o * m1; d = jr(a)
                    if not g.contains(shapely.Point(*a)): continue
                    di = dasar.contains(shapely.Point(*a)); ini.append([round(float(a[0]), 1), round(float(a[1]), 1), round(float(tg(a)), 1), round(1.3 + min(n, math.floor(max(0, d) / w) + 1) * naik, 1) if di else 0])
            if len(ini) < 3: continue
            kolom += ini; atap.append({'c': [x[0]], 'y': y})
        if inti.area > 5000:
            for a in (1, -1):
                for b in (1, -1):
                    P = np.array([m.x, m.y]) + u * a * L * .5 + nn * b * B_ * .5; e = P - [m.x, m.y]; P = P + e / np.linalg.norm(e) * (ujung + 5); tiang.append([round(float(P[0]), 1), round(float(P[1]), 1), round(float(math.atan2(-e[0], -e[1])), 2)])
        ganti.append(p); pakai.append(F); pusat.append([round(m.x, 1), round(m.y, 1), round(L / 2 + ujung), round(1.3 + n * naik, 1)])
    garis, lp = [], []
    for p, o in lap:
        d = p.distance(O)
        if o == 'lintasan':
            F = isi(p); lp.append({'o': o, 'c': cc(p if p.interiors else p, .2)})
            if d < 700 and F.area > 2500:
                lebar = 1.22; ada = list(p.interiors)
                for i in range(9):
                    q = F.buffer(-.25 - i * lebar, join_style=1)
                    if q.is_empty or q.geom_type != 'Polygon' or i and not ada and q.area < .6 * F.area or ada and any(shapely.Polygon(x).area > 1000 and not q.contains(shapely.Polygon(x).buffer(-1)) for x in ada): break
                    garis.append([round(float(v), 1) for v in np.asarray(q.simplify(.12).exterior.coords).ravel()])
        else: lp.append({'o': o, 'c': cc(p, .3)})
    lp = [x for x in lp if x['c']]; kolam = []; BB = shapely.union_all([isi(b[0]) if not b[0].interiors else b[0] for b in B]) if B else None
    for r in baca(f'{D}/per/{id}/water.pkl'):
        if r['class'] != 'swimming_pool': continue
        for p in luas(shapely.make_valid(lok(r['geometry']))):
            if p.area > 180 and p.distance(O) < 650 and not p.intersects(utama) and (BB is None or not BB.contains(p.representative_point())): kolam.append(cc(p, .2))
    J = dict(id=id, undak=undak, atap=[x for x in atap if x['c']], arena=[x for x in arena if x['c']], ganti=[[round(q.x, 1), round(q.y, 1), round(p.area)] for p in ganti for q in [p.representative_point()]], tiang=tiang, kolom=kolom, tangga=tangga, pusat=pusat, kolam=[x for x in kolam if x], lapangan=lp, garis=garis, taman=[x for x in (cc(p, 2) for p in luasL) if x])
    t = json.dumps(J, separators=(',', ':')); open(f'{keluar}/{id}.json', 'w').write(t); return f'{id} {len(t) // 1000} KB undak {len(undak)} atap {len(atap)} arena {len(arena)} lapangan {len(lp)} garis {len(garis)} tiang {len(tiang)}'

if __name__ == '__main__':

    D, kota, keluar = sys.argv[1:4]; mau = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else None; os.makedirs(keluar, exist_ok=True); T = [(D, kota, keluar, a, float(b), float(c)) for a, b, c in (l.split() for l in open(D + '/pasti.txt')) if mau is None or a in mau]
    with ProcessPoolExecutor(4) as e: [print(x, flush=True) for x in e.map(kerjakan, T)]
