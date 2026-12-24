"""Putar kota satu stadion 180 derajat (sumbu x lokal dibalik):  python3 tools/peta/balik.py id
Dipakai kalau ujung atau tribun yang khas ternyata menghadap sisi seberang di peta, mis. tebing Braga harus di sisi bukitnya (data ketinggian: lereng naik ke x negatif).
Mengubah stadion/kota/<id>.kota dan stadion/kompleks/<id>.json di tempat; dijalankan dua kali = kembali semula. Catat id-nya di UTAMA (padat.py) supaya ikut terbalik saat dibuat ulang."""
import sys, os, json, zlib, struct, math
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); id = sys.argv[1]; f = f'{R}/stadion/kota/{id}.kota'; u = zlib.decompress(open(f, 'rb').read(), -15); n = struct.unpack('<I', u[:4])[0]; K = json.loads(u[4:4 + n]); i = 4 + n; o = bytearray()
def v():
    global i; r = 0; s = 1
    while True:
        b = u[i]; i += 1; r += (b & 127) * s; s *= 128
        if b < 128: return r
def tv(a):
    while a > 127: o.append(a & 127 | 128); a >>= 7
    o.append(a)
z = lambda: (lambda a: -(a + 1) // 2 if a & 1 else a // 2)(v()); tz = lambda a: tv(-2 * a - 1 if a < 0 else 2 * a); salin = lambda: (lambda a: (tv(a), a)[1])(v())
for ns, titik in ((4, 0), (3, 0), (2, 0), (0, 0), (1, 0), (1, 0), (0, 1), (3, 1), (2, 0)):
    for _ in range(salin()):
        for _ in range(ns): salin()
        if titik: tz(-z()); tz(-z()); continue
        for _ in range(salin()):
            for _ in range(salin()): tz(-z()); tz(-z())
for m, r, q in K['kisi']:
    H = []
    for a in range(m):
        x = H[a - 1][0] if a else 0; b = []
        for _ in range(m): x += z(); b.append(x)
        H.append(b)
    H = [b[::-1] for b in H[::-1]]
    for a in range(m):
        x = H[a - 1][0] if a else 0
        for h in H[a]: tz(h - x); x = h
assert i == len(u), (i, len(u))
K['utara'] = round((K['utara'] + 180) % 360, 1); K['petakAsli'] = [[-a, -b] for a, b in K['petakAsli']]; k = json.dumps(K, separators=(',', ':'), ensure_ascii=False).encode(); c = zlib.compressobj(9, zlib.DEFLATED, -15); open(f, 'wb').write(c.compress(struct.pack('<I', len(k)) + k + bytes(o)) + c.flush())
g = f'{R}/stadion/kompleks/{id}.json'; J = json.load(open(g)); neg = lambda L: [-x for x in L] if L and not isinstance(L[0], list) else [neg(x) for x in L]
for a in ('undak', 'atap', 'arena', 'lapangan', 'garis'):
    for x in J.get(a, []):
        if isinstance(x, dict) and 'c' in x: x['c'] = neg(x['c'])
        elif isinstance(x, list): x[:] = neg(x)
for a in ('kolam', 'taman'): J[a] = neg(J.get(a, [])) if J.get(a) else []
for a in ('ganti', 'tiang', 'kolom', 'tangga', 'pusat'):
    for x in J.get(a, []): x[0], x[1] = -x[0], -x[1]
for x in J.get('tangga', []): x[2] = round((x[2] + 2 * math.pi) % (2 * math.pi) - math.pi, 3)
json.dump(J, open(g, 'w'), separators=(',', ':'), ensure_ascii=False); print(id, 'dibalik; utara', K['utara'])
