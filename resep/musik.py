"""Potongan musik per suasana (tegang, menunggu hasil, menang, kalah, haru, kilas balik, misteri, harapan) dari alat musik sungguhan, panjangnya bisa diatur. Pustaka bersama untuk adegan/skor.py.
     import sys; sys.path.insert(0, 'resep'); import musik
     x = musik.potong('haru', 20, kunci_nada=57, keras=0)     # array stereo 48 kHz, masuk dan keluar pelan
     x = musik.untuk_suasana('hujan-stadion', 15)               # potongan yang cocok untuk resep di resep/suasana.js
     python3 resep/musik.py pratinjau resep/musik               # satu mp3 ±12 detik per potongan + angka keras tiap potongan
   Not dan susunannya karangan kita sendiri, tidak meniru lagu mana pun. Alatnya rekaman sungguhan (adegan/orkes.py, SoundFont MuseScore, lisensi MIT).
   Mengikuti adegan/CATATAN-USER.md bagian 9: pelan, dua atau tiga alat, masuk dan keluar pelan, musik di bawah suara lain.
   Untuk satu cerita tetap pakai satu nada dasar (kunci_nada sama) supaya terdengar satu lagu, bukan ganti lagu tiap adegan.
   Belum dinilai user: asisten hanya bisa mengukur, bukan mendengar."""
import os, sys, subprocess, numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'adegan'))
from orkes import Orkes, SR

# nama: (keterangan, tempo ketuk per menit, alat, minor?)
POTONGAN = {
    'tegang':   dict(nama='Tegang', ket='Cello rendah berdenyut pelan, biola tinggi menahan nada, timpani lembut tiap dua birama. Detik-detik penentuan, laga malam', tempo=60, alat=['cello', 'biola', 'timpani'], minor=True),
    'menunggu': dict(nama='Menunggu hasil', ket='Satu nada piano berulang seperti jam, gesek panjang di bawahnya. Menunggu keputusan, pengumuman, adu penalti', tempo=50, alat=['piano', 'biola2', 'cello'], minor=True),
    'menang':   dict(nama='Menang', ket='Akor gesek naik ke nada mayor, piano membawa tema, timpani menggulung pelan. Gol, juara, akhirnya berhasil', tempo=72, alat=['biola', 'viola', 'piano', 'timpani'], minor=False),
    'kalah':    dict(nama='Kalah', ket='Piano minor jarang dan cello turun panjang. Kalah, dicadangkan, cedera', tempo=52, alat=['piano', 'cello'], minor=True),
    'haru':     dict(nama='Haru', ket='Piano berpetik pelan dan biola sendirian membawa tema. Keluarga, pelukan, terima kasih', tempo=56, alat=['piano', 'biolaSendiri', 'cello'], minor=False),
    'kilas-balik': dict(nama='Kilas balik', ket='Harpa berpetik dan piano tinggi yang samar seperti ingatan. Masa kecil, kenangan', tempo=64, alat=['harpa', 'pianoTerang', 'viola'], minor=False),
    'misteri':  dict(nama='Misteri dan rumor', ket='Gesek bergetar di akor yang belum selesai, nada piano rendah sesekali. Kabar yang belum pasti, rapat tertutup', tempo=54, alat=['getar', 'piano', 'harpa'], minor=True),
    'harapan':  dict(nama='Harapan', ket='Piano berpetik mayor dan gesek yang pelan naik. Pagi baru, kesempatan kedua, mulai lagi', tempo=66, alat=['piano', 'viola', 'biola2'], minor=False),
}
# resep/suasana.js → potongan
SUASANA = {'pagi': 'harapan', 'siang': 'harapan', 'sore': 'haru', 'senja': 'kalah', 'malam': 'misteri', 'lampu-stadion': 'tegang', 'hujan-stadion': 'kalah', 'kabut-pagi': 'misteri',
           'salju': 'menunggu', 'keluarga': 'haru', 'dibuang': 'kalah', 'ruang-ganti': 'menunggu', 'laga': 'tegang', 'kantor': 'misteri', 'kilas-balik': 'kilas-balik'}
# letak kiri-kanan dan besar tiap alat dalam campuran
PAN = dict(piano=-.15, pianoTerang=.2, biola=-.45, biola2=-.35, viola=.35, cello=.3, bas=.1, harpa=-.3, tiup=.1, timpani=0., getar=.15, biolaSendiri=-.1, paduan=0.)
BESAR = dict(piano=1., pianoTerang=.8, biola=.6, biola2=.6, viola=.65, cello=.8, bas=.7, harpa=.85, timpani=.5, getar=.45, biolaSendiri=.75)

MAYOR, MINOR = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]
def _nada(akar, tangga, deg, okt=0):   # deg = tingkat tangga nada (0 = do), boleh lebih dari 6 atau negatif
    return akar + tangga[deg % 7] + 12 * (deg // 7 + okt)
def _akor(akar, tangga, deg, n=3, okt=0): return [_nada(akar, tangga, deg + 2 * i, okt) for i in range(n)]
def _halus(a, b, t): u = np.clip((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)

def _gema(x, detik=2.2, basah=.28):
    n = int(detik * SR); t = np.arange(n) / SR; r = np.random.default_rng(11); I = r.standard_normal((n, 2)) * np.exp(-6.9 * t / detik)[:, None] * _halus(0, .03, t)[:, None]
    I = sosfilt(butter(2, 5200, 'low', fs=SR, output='sos'), I, axis=0); I /= np.sqrt((I ** 2).sum(0))
    w = np.stack([fftconvolve(x[:, i], I[:, i])[:len(x)] for i in range(2)], 1); return x * (1 - basah) + w * basah * 1.6

def _susun(nama, detik, akar, rng):
    p = POTONGAN[nama]; tg = MINOR if p['minor'] else MAYOR; k = 60 / p['tempo']; bir = 4 * k; O = Orkes(detik + 4); main = O.main
    jam = lambda: rng.normal(0, .01)
    def ulang(siklus, f):   # f(t0, ke) mengisi satu siklus; diulang sampai akhir
        t, i = 0., 0
        while t < detik: f(t, i); t += siklus; i += 1
    if nama == 'tegang':
        prog = [0, 0, 5, 4]   # i i VI v
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; r = _nada(akar, tg, d, -2)
                for e in range(8): main('cello', t + e * k / 2 + jam(), r if e % 4 else r, k * .42, 40 + (8 if e % 4 == 0 else 0))
                if b % 2 == 0: main('timpani', t + jam(), _nada(akar, tg, 0, -2), k, 34)
            main('biola', t0 + .05, [_nada(akar, tg, 4, 1), _nada(akar, tg, 5, 1)][i % 2], 4 * bir - .2, 46)
        ulang(4 * bir, f); O.napas('biola', [(0, .25), (detik * .5, .45), (detik, .35)]); O.napas('cello', [(0, .5), (detik, .55)])
    elif nama == 'menunggu':
        prog = [0, 5, 3, 4]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir
                for e in range(4): main('piano', t + e * k + jam(), _nada(akar, tg, 4, 1), k * .9, 30 + (6 if e == 0 else 0))
                main('biola2', t + .02, _akor(akar, tg, d, 3, 0), bir * .98, 40); main('cello', t, _nada(akar, tg, d, -2), bir * .98, 36)
        ulang(4 * bir, f); O.napas('biola2', [(0, .2), (detik, .4)]); O.napas('cello', [(0, .3), (detik, .4)])
    elif nama == 'menang':
        prog = [0, 4, 5, 3]   # I V vi IV
        tema = [(4, 1), (5, 1), (6, 2), (4, 2), (7, 3), (6, 1), (4, 4), (2, 2)]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; main('viola', t + .02, _akor(akar, tg, d, 3, 0), bir * .98, 46); main('biola', t + .03, [_nada(akar, tg, d + 4, 1)], bir * .98, 42)
                main('piano', t + jam(), _nada(akar, tg, d, -1), bir * .9, 42)
            if i % 2 == 0: main('timpani', t0, _nada(akar, tg, 0, -2), k * 2, 30)
            t = t0
            for d, l in tema: main('piano', t + jam(), _nada(akar, tg, d, 1), l * k * 1.02, 50); t += l * k
        ulang(4 * bir, f); O.napas('viola', [(0, .3), (detik, .6)]); O.napas('biola', [(0, .2), (detik, .55)])
    elif nama == 'kalah':
        prog = [0, 5, 3, 4]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 3, -1)
                for e, m in enumerate([c[0], c[2], c[1], c[2]]): main('piano', t + e * k + jam(), m, k * 1.6, 34 - 3 * (e % 2))
                main('cello', t, _nada(akar, tg, [0, -1, -2, -3][b], -2), bir * .99, 38)
        ulang(4 * bir, f); O.pedal('piano', 0, detik + 4); O.napas('cello', [(0, .35), (detik, .45)])
    elif nama == 'haru':
        prog = [5, 3, 0, 4]   # vi IV I V
        tema = [(2, 2), (4, 1), (2, 1), (1, 2), (0, 2), (5, 3), (4, 1), (2, 4)]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 3, -1)
                for e, m in enumerate([c[0], c[1], c[2], c[1] + 12, c[2], c[1]]): main('piano', t + e * k * 2 / 3 + jam(), m, k * 1.4, 30 + (5 if e == 0 else 0))
                main('cello', t, _nada(akar, tg, d, -2), bir * .99, 30)
            # biola masuk pelan: di siklus pertama baru separuh tema mulai birama ketiga, sesudahnya penuh (temanya tumbuh, bukan langsung penuh)
            t = t0 + (2 * bir if i == 0 else 0)
            for d, l in (tema[:4] if i == 0 else tema): main('biolaSendiri', t + jam(), _nada(akar, tg, d, 1), l * k * 1.03, 40 if i == 0 else 44); t += l * k
        ulang(4 * bir, f); O.pedal('piano', 0, detik + 4); O.napas('biolaSendiri', [(0, .4), (detik, .5)]); O.napas('cello', [(0, .25), (detik, .3)])
    elif nama == 'kilas-balik':
        prog = [0, 3, 5, 3]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 4, 0)   # akor bertujuh: lebih samar
                for e, m in enumerate(c + [c[2] + 12, c[1] + 12]): main('harpa', t + e * k / 2 + jam(), m, k * 2.5, 40 - 2 * e)
                if b % 2 == 0: main('pianoTerang', t + k * 2 + jam(), _nada(akar, tg, d + 4, 1), k * 3, 40)
                main('viola', t, _nada(akar, tg, d, -1), bir * .98, 36)
        ulang(4 * bir, f); O.napas('viola', [(0, .2), (detik, .3)])
    elif nama == 'misteri':
        def f(t0, i):
            for b, d in enumerate([0, 5, 1, 4]):
                t = t0 + b * bir; c = [_nada(akar, tg, d, 0), _nada(akar, tg, d + 2, 0), _nada(akar, tg, d + 3, 0)]   # akor tanpa penyelesaian
                main('getar', t + .03, c, bir * .98, 38)
                if b % 2 == 1: main('piano', t + k * 1.5 + jam(), _nada(akar, tg, d, -2), k * 3, 34)
                main('harpa', t + k * 3 + jam(), _nada(akar, tg, d + 6, 1), k * 2, 32)
        ulang(4 * bir, f); O.napas('getar', [(0, .2), (detik * .5, .35), (detik, .25)])
    elif nama == 'harapan':
        prog = [0, 4, 5, 3]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 3, 0)
                for e, m in enumerate([c[0] - 12, c[2] - 12, c[0], c[1], c[2], c[1], c[0], c[2] - 12]): main('piano', t + e * k / 2 + jam(), m, k * .9, 34 + (6 if e == 0 else 0))
                main('viola', t + .02, c[1], bir * .98, 34)
                if i >= 1: main('biola2', t + .03, c[2] + 12, bir * .98, 32)
        ulang(4 * bir, f); O.pedal('piano', 0, detik + 4); O.napas('viola', [(0, .25), (detik, .45)]); O.napas('biola2', [(0, .2), (detik, .45)])
    return O

def potong(nama, detik, kunci_nada=57, keras=0., benih=3):
    """Satu potongan musik `detik` detik → array stereo (n, 2) 48 kHz. kunci_nada = nada dasar MIDI (57 = A3); keras dalam dB (0 = keras baku, rata-rata ±-22 dBFS)."""
    if nama not in POTONGAN: raise KeyError(f'potongan tidak ada: {nama} (ada: {", ".join(POTONGAN)})')
    rng = np.random.default_rng(benih); O = _susun(nama, detik, kunci_nada, rng); H = O.bunyi(ekor=3.); n = int(detik * SR); x = np.zeros((n, 2))
    for a, y in H.items():
        y = y[:n].mean(1); p = PAN.get(a, 0.); x += np.stack([y * np.sqrt(.5 * (1 - p)), y * np.sqrt(.5 * (1 + p))], 1) * 1.41 * BESAR.get(a, .7)
    x = _gema(x); t = np.arange(n) / SR; x *= (_halus(0, min(1.5, detik * .2), t) * (1 - _halus(detik - min(2.5, detik * .3), detik, t)))[:, None]
    r = np.sqrt((x ** 2).mean()) + 1e-9; x *= 10 ** ((-22 + keras) / 20) / r; pk = np.abs(x).max()
    if pk > .89: x *= .89 / pk   # puncak di bawah -1 dBFS
    return x

def untuk_suasana(kunci, detik, **o):
    """Potongan yang cocok untuk satu resep suasana (resep/suasana.js)."""
    if kunci not in SUASANA: raise KeyError(f'suasana tidak ada: {kunci} (ada: {", ".join(SUASANA)})')
    return potong(SUASANA[kunci], detik, **o)

def ukur(x):
    db = lambda v: 20 * np.log10(v + 1e-12); n = SR // 2; blok = [np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)]
    return dict(puncak=round(db(np.abs(x).max()), 1), rata=round(db(np.sqrt((x ** 2).mean())), 1), hening=round(float(np.mean([db(b) < -50 for b in blok])), 2), potong=int((np.abs(x) >= .999).sum()))

if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'pratinjau':
        d = sys.argv[2]; os.makedirs(d, exist_ok=True); detik = float(sys.argv[3]) if len(sys.argv) > 3 else 12
        for k, p in POTONGAN.items():
            x = potong(k, detik); u = ukur(x); f = os.path.join(d, k + '.mp3')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '96k', f], input=x.astype('<f4').tobytes(), check=True)
            print(f"{k:12s} puncak {u['puncak']:6.1f} dB  rata {u['rata']:6.1f} dB  hening {u['hening']:.2f}  terpotong {u['potong']}  {os.path.getsize(f) // 1024} KB  {p['tempo']} ketuk/menit  {', '.join(p['alat'])}")
    else:
        for k, p in POTONGAN.items(): print(f"{k:12s} {p['nama']:18s} {p['tempo']:3d} ketuk/menit  {', '.join(p['alat']):30s} {p['ket']}")
        print('suasana → potongan:', ', '.join(f'{a}={b}' for a, b in SUASANA.items()))
