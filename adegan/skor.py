"""Musik dan bunyi adegan uji (aturan: adegan/CATATAN-USER.md bagian 9). Satu cerita satu lagu, lagunya buatan kita, alatnya rekaman sungguhan (orkes.py), bunyinya rekaman CC0.
     python3 adegan/skor.py bangku keluar.wav (atau kursi)      python3 adegan/skor.py his keluar.wav narator.mp3
   Bunyi dibaca dari dist/adegan/bunyi/*.mp3 (tidak di-commit). Ambil: npm pack game-sound-effects, lalu salin berkas yang disebut di bawah dari public/sounds/. Rincian lisensi: adegan/README.md.
   Asisten tidak bisa mendengar hasilnya; angka yang dicetak cuma ukuran keras-pelan. User yang menilai."""
import sys, os, subprocess, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
from orkes import Orkes, SR
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist', 'adegan', 'bunyi'); rng = np.random.default_rng(5); SIMPAN = {}
def halus(a, b, t): u = np.clip((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)
def saring(x, jenis, f, n=2): return sosfilt(butter(n, f, jenis, fs=SR, output='sos'), x, axis=0)
def baca(n, laju=1.):
    if (n, laju) not in SIMPAN:
        f = n if os.path.sep in n else f'{A}/{n}.mp3'; b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(int(SR / laju)), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; x = np.frombuffer(b, 'f4').astype(float); SIMPAN[n, laju] = x / (np.sqrt((x ** 2).mean()) * 10 + 1e-9)     # disamakan: rms -20 dB
    return SIMPAN[n, laju]
def gema(x, detik, basah, gelap=4200, awal=.02):
    n = int(detik * SR); t = np.arange(n) / SR; r = np.random.default_rng(11); I = r.standard_normal((n, 2)) * np.exp(-6.9 * t / detik)[:, None] * halus(0, awal, t)[:, None]; I = saring(saring(I, 'low', gelap), 'high', 160); I /= np.sqrt((I ** 2).sum(0)); w = np.stack([fftconvolve(x[:, c], I[:, c])[:len(x)] for c in (0, 1)], 1); return x * (1 - basah * .35) + w * basah
class Lapis:
    def __init__(s, dur): s.n = int(dur * SR); s.t = np.arange(s.n) / SR; s.dur = dur; s.x = np.zeros((s.n, 2))
    def pan(s, y, p): return np.stack([y * np.sqrt(.5 * (1 - p)), y * np.sqrt(.5 * (1 + p))], 1) * 1.41
    def sekali(s, n, t, db, p=0., laju=1., panjang=None, rendah=None):
        y = baca(n, laju).copy()
        if panjang: y = y[:int(panjang * SR)]
        k = np.minimum(1, np.minimum(np.arange(len(y)) / 200, (len(y) - np.arange(len(y))) / 2400)); y = y * k
        if rendah: y = saring(y, 'low', rendah)
        i = int(t * SR); y = y[:max(0, s.n - i)]; s.x[i:i + len(y)] += s.pan(y, p) * 10 ** (db / 20)
    def alas(s, n, kunci, p=0., laju=1., rendah=None, tinggi=None, mulai=0.):      # bunyi latar yang menyambung; kunci = [(detik, dB)], -90 = hening
        y = baca(n, laju); m = int(1.2 * SR); L = len(y) - m; o = np.zeros(s.n + len(y)); w = np.ones(len(y)); w[:m] = np.sin(np.linspace(0, np.pi / 2, m)); w[-m:] = np.cos(np.linspace(0, np.pi / 2, m)); i = -int(mulai * SR) % L - L
        while i < s.n: a = max(0, i); o[a:i + len(y)] += (y * w)[a - i:]; i += L
        o = o[:s.n]
        if rendah: o = saring(o, 'low', rendah)
        if tinggi: o = saring(o, 'high', tinggi)
        s.x += s.pan(o * 10 ** (np.interp(s.t, [a for a, _ in kunci], [b for _, b in kunci]) / 20), p)
def riuh(L, kunci, rendah=None):      # ribuan orang: rekaman kerumunan yang sama ditumpuk dengan saat dan kecepatan berbeda
    for i, (v, p) in enumerate(((.82, -.7), (.9, .6), (1., -.2), (1.09, .35))): L.alas('crowd-1', [(a, b - 5) for a, b in kunci], p, v, rendah, 120, 2.7 + i * 3.4)
# satu tema untuk Ronaldo, dipakai di dua cerita: la do re, do la sol, fa sol la, sol mi fa
TEMA = [(69, 1), (72, 1), (74, 2), (72, 1), (69, 1), (67, 2), (65, 1), (67, 1), (69, 2), (67, 1), (64, 1), (65, 2)]
def frase(O, alat, t, ketuk, nada, keras, geser=0, sambung=1.05):
    for i, (m, k) in enumerate(nada): O.main(alat, t + rng.normal(0, .008), m + geser, k * ketuk * sambung, keras + rng.integers(-3, 4)); t += k * ketuk
    return t
def akord(O, alat, t, d, nada, keras):
    for i, m in enumerate(nada): O.main(alat, t + i * .012, m, d, keras + rng.integers(-3, 4))

def bangku(dur=54.1):
    O = Orkes(dur + 3); P = 'piano'; n0 = 11.1; e0 = 44.1
    for a, b in ((0, 3.6), (3.65, 5.9), (9.25, 11.05), (11.1, 13.35), (13.4, 15.25), (15.3, 16.85), (16.9, 17.85), (17.9, 21.4), (21.5, 24.9), (25.5, 29), (44.1, 48), (48, 50.4), (50.5, 51.85), (51.9, 53.15), (53.2, 56)): O.pedal(P, a, b)
    # sendirian di bangku: piano jarang
    akord(O, P, .25, 3, (38, 45), 38); frase(O, P, .7, .8, TEMA[:3], 50); akord(O, P, 3.7, 2, (34, 41), 38); frase(O, P, 4.0, .72, [(72, 1), (69, 1), (67, 1)], 48)
    # orang lain bersorak, yang terdengar perasaannya: gesekan rendah pelan
    akord(O, 'cello', 6.3, 4.6, (50,), 60); akord(O, 'viola', 6.9, 4, (57, 65), 60); O.main('bas', 6.3, 38, 4.6, 60); akord(O, P, 9.35, 1.7, (43, 50), 40); frase(O, P, 9.5, .7, [(65, 1), (67, 1.2)], 44)
    # masa kecil: hangat, mengalir
    for t0, t1, c in ((11.1, 13.4, (53, 60, 57, 60)), (13.4, 15.3, (50, 57, 53, 57)), (15.3, 16.9, (46, 53, 50, 53)), (16.9, 17.85, (48, 55, 52, 55))):
        O.main(P, t0, c[0] - 12, t1 - t0, 40)
        for i in range(int((t1 - t0 - .05) / .38) + 1): O.main(P, t0 + i * .38 + rng.normal(0, .006), c[i % 4], .5, 33 + (i % 4 == 0) * 6)
    frase(O, P, 11.5, .62, [(69, 1), (72, 1), (74, 2), (72, 1), (69, 1), (67, 2), (69, 1)], 56); akord(O, 'cello', 13.4, 1.9, (50,), 55); O.main('cello', 15.3, 46, 1.6, 55); O.main('cello', 16.9, 48, 1, 55)
    # ditertawakan: tidak ada petikan lucu; cello turun sendirian
    akord(O, P, 17.95, 3.4, (38, 45, 53), 42); [O.main('cello', 17.95 + i * .88, m, .95, 62) for i, m in enumerate((50, 48, 46, 45))]; O.main('viola', 18.8, 57, 2.6, 55); O.main(P, 19.75, 65, 1.6, 40); O.main(P, 20.6, 64, 1, 38)
    # senyumnya hilang: piano sendiri, nada terakhir dibiarkan menggantung
    akord(O, P, 21.55, 3, (34, 41), 36); frase(O, P, 21.95, .74, [(74, 1), (72, 1), (69, 1), (67, 2)], 46)
    # malam
    akord(O, 'biola', 25.6, 3.6, (69, 74), 50); frase(O, P, 25.95, .78, TEMA[:3], 40); O.main('bas', 27.6, 38, 1.7, 60); O.main('cello', 27.6, 50, 1.7, 60)
    # berlatih: denyut rendah, akord naik
    KD = ((29.1, 38, (50, 57, 62, 65)), (30.9, 34, (50, 58, 62, 65)), (32.7, 41, (53, 57, 65, 69)), (34.0, 36, (52, 60, 67, 72)), (35.3, 34, (53, 58, 65, 70)), (36.6, 36, (55, 60, 67, 72)), (37.8, 41, (57, 60, 69, 72, 77)))
    for i, (t, b, c) in enumerate(KD):
        t1 = KD[i + 1][0] if i < 6 else 38.95; O.main('bas', t, b, t1 - t, 70); akord(O, 'viola', t, t1 - t + .05, c[:2], 66); akord(O, 'biola', t, t1 - t + .05, c[2:], 66)
        for j in range(int(round((t1 - t) / .3))): q = t + j * .3; q < 38.6 and (O.main(P, q, b + (12 if j % 2 else 0), .24, 40 + int((q - 29) * 2.6) + (j % 2 == 0) * 6), O.main('cello', q, b + 12, .2, 70))
    frase(O, P, 32.75, .6, TEMA[:3], 60); frase(O, P, 32.75, .6, TEMA[:3], 50, 12)
    for i, m in enumerate((65, 67, 69, 72)): akord(O, P, 35.79 + i * .49, 1.2, (m, m + 12), 60 + i * 4)
    akord(O, P, 37.85, 2, (53, 60, 65, 69, 77), 74); O.main('timpani', 37.82, 41, 2, 66)
    # yang tertawa jadi diam: jeda, lalu temanya pulang
    akord(O, 'biola', 39, 1.15, (67, 72), 50); O.pedal(P, 40.15, 41.9); O.pedal(P, 41.95, 44)
    for t, d, b, c in ((40.15, 1.85, 41, (53, 57, 60, 65)), (42, 1.2, 38, (50, 57, 62, 65)), (43.2, 1.3, 34, (50, 58, 62, 65))): O.main('bas', t, b, d, 70); O.main('cello', t, b + 12, d, 66); akord(O, 'viola', t, d + .05, c[:2], 66); akord(O, 'biola', t, d + .05, c[2:], 62); akord(O, P, t, d, (b, b + 12, c[1]), 52)
    frase(O, 'biola2', 40.2, .6, [(69, 1), (72, 1), (74, 2), (72, 1), (69, 1.4)], 74, 0, 1.12); frase(O, P, 40.2, .6, [(69, 1), (72, 1), (74, 2), (72, 1), (69, 1.4)], 58, 12)
    # kembali ke bangku
    akord(O, P, 44.3, 2, (38, 45), 42); frase(O, P, 44.5, .62, TEMA[:3], 50); O.main('timpani', 46.05, 38, 2.4, 60); O.main(P, 46.05, 26, 2.5, 60); O.main('tiup', 46.1, 50, 1.9, 62); akord(O, 'viola', 46.1, 1.95, (53, 58), 62); O.main('bas', 46.1, 34, 1.9, 66)
    O.main('tiup', 48, 52, 2.5, 66); O.main('bas', 48, 36, 2.5, 70); akord(O, 'viola', 48, 2.5, (55, 60), 66); akord(O, 'biola', 48, 2.5, (64, 67, 72), 66); [O.main('cello', 48 + j * .3, 48, .2, 74) for j in range(8)]; O.main('timpani', 50.46, 41, 3, 76)
    for t, d, b, c in ((50.5, 1.4, 41, (53, 57, 65, 69)), (51.9, 1.3, 46, (53, 58, 65, 70)), (53.2, 3.5, 41, (53, 60, 65, 69))): O.main('bas', t, b - (12 if b > 45 else 0), d, 80); O.main('cello', t, b + 12, d, 76); akord(O, 'viola', t, d + .05, c[:2], 76); akord(O, 'biola', t, d + .05, c[2:], 74); O.main('tiup', t, b + 12, d, 70); akord(O, P, t, d, (b - 12, b, c[1], c[2]), 68)
    frase(O, 'biola2', 50.5, .46, [(69, 1), (72, 1), (74, 2), (72, 1), (74, 1), (77, 6)], 84, 0, 1.12); frase(O, P, 50.5, .46, [(69, 1), (72, 1), (74, 2), (72, 1), (74, 1), (77, 5)], 70, 12)
    K = [(0, 0), (6.2, 0), (7.6, .42), (9, .55), (11, .2), (13.4, .3), (15.5, .42), (17.8, .35), (18.3, .55), (20.5, .42), (21.4, .05), (25.5, 0), (26.4, .22), (28.9, .3), (29.2, .42), (32.6, .55), (35.3, .64), (37.8, .84), (38.6, .5), (39, .12), (39.9, .16), (40.3, .66), (42.4, .62), (43.9, .34), (44.4, 0), (46, .1), (46.6, .4), (48, .46), (50.3, .8), (50.6, .92), (52.6, .86), (54.1, .5)]
    for a in ('cello', 'viola', 'biola', 'biola2', 'bas', 'tiup'): O.napas(a, K)
    H = O.bunyi(); L = Lapis(dur); LT = Lapis(dur); t = L.t
    G = dict(piano=1.7, cello=.95, viola=.85, biola=.62, biola2=.85, bas=.85, tiup=.6, timpani=.8)
    # latar: riuh stadion, lalu meredup seperti di dalam kepalanya; ruang tenang; jangkrik; kembali ke stadion
    riuh(LT, [(0, -11), (5.85, -11), (6.1, -4), (6.7, -2), (7.6, -6), (8.3, -40), (8.4, -90), (44.0, -90), (44.1, -34), (45.6, -20), (46.4, -13), (48.5, -9), (50.4, -5), (52.5, -3), (54.1, -8)]); riuh(LT, [(0, -90), (7.3, -90), (7.6, -7), (9.3, -15), (11.05, -34), (11.2, -90), (54, -90)], 420)
    LT.alas('wind-4', [(0, -90), (11, -90), (11.6, -26), (25.1, -26), (25.4, -22), (29, -22), (29.3, -29), (35.2, -29), (35.6, -26), (43.8, -26), (44.2, -90), (54, -90)], 0, 1, 900); LT.alas('crickets-2', [(0, -90), (24.9, -90), (25.6, -20), (28.8, -20), (29.4, -36), (35, -38), (35.4, -90), (54, -90)], .3, 1, 6500); LT.alas('bird-1', [(0, -90), (11, -90), (11.3, -31), (17.8, -33), (18.2, -90), (54, -90)], -.5, 1, 6000)
    s = L.sekali; s('impactPlank_medium_002', 6.02, -15, .3, rendah=2500); s('footstep_wood_000', 6.35, -14, .3); s('footstep_wood_001', 6.52, -16, .5)
    s('footstep_concrete_001', n0 + 4.2 + 1.93, -17, -.1); [s(f'footstep_concrete_00{i}', n0 + 28.42 + i * .3, -11 - i * .5, -.45 + i * .1) for i in range(4)]
    [s('impactMetal_light_000' if i % 2 else 'impactMetal_light_002', n0 + 18.0 + 1.1 * i + .98, -21, .3, .82) for i in range(3)]; s('breath-3', n0 + 21.65, -21, .2, 1, 2.4, 4200)
    [s('pencil-1' if i % 2 else 'pencil-2', n0 + 24.2 + .49 * (i + 1) + .02, -13, .05, 1, .26) for i in range(4)]; s('pencil-1', n0 + 26.77, -10, .05, .92, .5)
    s('impactSoft_medium_001', 46.02, -15, 0, .9); [s(f'footstep_grass_00{i % 4}', 50.6 + i * .6, -13 - i, -.1 + .2 * (i % 2)) for i in range(5)]
    return O, H, G, L, LT, [(24.75, 25.5)], None, [(0, 1), (11, 1), (17.9, .9), (25, .85), (29, .9), (38, 1.05), (44.1, .95), (50.5, 1.15), (54, 1.1)]

def his(nr, dur=21.2):
    # 0 mata, 2.1 tendang, 2.97 jaring, 3.45 bapak sendirian, 6.7 makan malam, 13.2 pemanasan, 15-16.6 hening (cuma angin), 16.7 temanya pulang saat mereka terlihat
    O = Orkes(dur + 3); P = 'piano'
    for a, b in ((0, 2.9), (3.45, 6.65), (6.7, 8.5), (8.55, 11), (11.05, 13.15), (13.2, 14.9), (16.65, 18.35), (18.4, 19.7), (19.75, 24)): O.pedal(P, a, b)
    akord(O, 'biola', .1, 2.2, (69, 72), 46); O.main('bas', .1, 38, 2.3, 56); O.main('cello', .1, 50, 2.3, 56); frase(O, P, .35, .62, TEMA[:2], 42)
    # bapak bertepuk sendirian: piano, satu cello
    akord(O, P, 3.5, 3, (41, 48), 38); frase(O, P, 3.75, .7, TEMA[:4], 48); O.main('cello', 4.4, 45, 2.3, 54)
    # makan malam: hangat, mengalun pelan
    for t0, t1, c in ((6.7, 8.5, (46, 53, 50, 53)), (8.55, 9.8, (41, 48, 53, 57)), (9.8, 11.0, (48, 55, 52, 55)), (11.05, 12.2, (50, 57, 53, 57))):
        O.main(P, t0, c[0] - 12, t1 - t0, 36)
        for i in range(int((t1 - t0 - .05) / .42) + 1): O.main(P, t0 + i * .42 + rng.normal(0, .006), c[i % 4], .5, 30 + (i % 4 == 0) * 6)
    frase(O, P, 8.6, .62, TEMA[5:9], 44); O.main('cello', 6.8, 46, 1.7, 52); O.main('cello', 8.55, 53, 1.2, 52); O.main('cello', 9.8, 48, 1.2, 52); O.main('cello', 11.05, 50, 1.6, 50)
    frase(O, P, 11.9, .66, [(65, 1), (64, 1)], 36)                                        # senyum sopan: kalimatnya tidak selesai
    akord(O, P, 13.3, 1.6, (38, 45), 32); O.main('viola', 13.3, 57, 1.6, 46)
    for t, d, b, c in ((16.7, 1.65, 41, (53, 57, 60, 65)), (18.4, 1.3, 46, (53, 58, 62, 65)), (19.75, 3.6, 41, (53, 60, 65, 69))):
        O.main('bas', t, b - (12 if b > 45 else 0), d, 66); O.main('cello', t, b + (12 if b < 45 else 0), d, 64); akord(O, 'viola', t, d + .05, c[:2], 64); akord(O, 'biola', t, d + .05, c[2:], 62); akord(O, P, t, d, (b - 12, b, c[1]), 48)
    q = [(69, 1), (72, 1), (74, 2), (72, 1), (69, 1), (72, 5)]; frase(O, 'biola2', 16.75, .56, q, 72, 0, 1.12); frase(O, P, 16.75, .56, q, 54, 12)
    K = [(0, 0), (1.4, .34), (2.3, .1), (3.4, 0), (4.6, .2), (6.6, .16), (8, .24), (10.9, .3), (13, .08), (14.4, .1), (15, 0), (16.6, .06), (17.3, .5), (18.5, .66), (19.8, .74), (20.6, .56), (21.2, .3)]
    for a in ('cello', 'viola', 'biola', 'biola2', 'bas'): O.napas(a, K)
    H = O.bunyi(); L = Lapis(dur); LT = Lapis(dur); luar = lambda d: [(0, d), (6.6, d), (6.75, -90), (13.1, -90), (13.3, d), (21.2, d)]
    # angin, burung, dan sedikit orang kampung di lapangan; di rumah: malam, jangkrik di luar jendela
    LT.alas('wind-4', [(0, -17), (6.6, -17), (6.8, -90), (13.1, -90), (13.3, -18), (15, -13), (16.6, -12), (17.4, -19), (21.2, -19)], .1, 1, 1400); LT.alas('wind-4', [(a, b - 5) for a, b in luar(-17)], -.5, 1.2, 2600, None, 3.); LT.alas('bird-1', luar(-27), .5, 1, 7000, 700)
    LT.alas('crowd-1', [(0, -27), (2.5, -26), (3.1, -20), (4.6, -30), (6.6, -31), (6.75, -90), (13.1, -90), (13.3, -29), (14.9, -30), (15.2, -90), (16.6, -90), (17.4, -30), (21.2, -30)], -.4, 1.06, 3200, 250); LT.alas('crickets-2', [(0, -90), (6.65, -90), (6.8, -27), (13.05, -28), (13.2, -90), (21.2, -90)], .6, 1, 5000)
    s = L.sekali; s('impactSoft_medium_001', 2.11, -5, 0, 1.05); [s(f'footstep_grass_00{i % 4}', .95 + i * .27, -20 + i, -.2) for i in range(4)]; s('impactSoft_medium_001', 2.97, -13, .2, .7, None, 1800); s('footstep_grass_001', 2.99, -11, .25, .7)
    for i, a in enumerate((5.75, 5.95, 6.15, 6.45)): s(f'clap-{1 + i % 3}', a, -19 + (i == 0) * -3, .1, .92)      # tepuk tangan satu orang, tepat saat telapaknya bertemu
    [s(('porcelain-1', 'dishes-2')[i % 2], a, d, p, .95) for i, (a, d, p) in enumerate(((7.35, -27, -.4), (8.05, -30, .3), (9.3, -31, -.5), (11.5, -26, .2), (12.3, -29, -.2)))]
    [s('impactSoft_medium_001', a, -17, 0, 1.25, .3) for a in (13.75, 14.35)]
    suara = np.zeros((L.n, 2))
    for a, b, t in ((.1, 3.7, .3), (4.25, 7.95, 3.5), (8.33, 10.62, 6.75), (10.66, 13.5, 8.7), (13.7, 16.0, 11.2), (17.0, 19.05, 13.35), (19.6, 22.35, 16.75), (22.9, 23.64, 19.32)):
        y = nr[int(a / 1.12 * SR):int(b / 1.12 * SR)].copy(); y *= np.clip(.105 / np.sqrt(np.sort(y ** 2)[len(y) // 2:].mean()), .5, 4); w = int(.012 * SR); y[:w] *= np.linspace(0, 1, w); y[-w:] *= np.linspace(1, 0, w); i = int(t * SR); y = y[:L.n - i]; suara[i:i + len(y)] += y[:, None]
    G = dict(piano=1.6, cello=.85, viola=.75, biola=.6, biola2=.8, bas=.8)
    return O, H, G, L, LT, [(14.7, 16.62)], suara, [(0, .8), (3.4, .8), (6.7, .85), (13, .8), (16.6, .6), (18.9, .62), (20.1, 1.15), (21.2, 1.15)]

def kursi(dur=45.):
    # 0 dinding punggung, 3.2 Ronaldo, 6 dari matanya, 9 pelatih, 11.55 gol, 13.8 ia ikut senang, 15.5 bangku melompat (17.3 ia duduk lagi), 19.2 nomor 26, 23 layar, 27.2 pelatih melirik, 30.2 Ronaldo membalas, 34.8 gol kedua, 38.8 pemanasan, 41.7 senyum
    O = Orkes(dur + 3); P = 'piano'
    for a, b in ((0, 3.1), (3.2, 5.9), (6, 8.9), (9, 11.4), (13.8, 15.6), (15.7, 17.4), (17.45, 19.1), (19.2, 21.1), (21.15, 22.9), (23, 25), (25.05, 27.1), (27.2, 30.1), (30.2, 33.6), (35.3, 37), (37.05, 38.7), (38.8, 40.7), (40.75, 42.5), (42.55, 47)): O.pedal(P, a, b)
    # denyut rendah yang tidak berubah: menunggu
    denyut = lambda t0, t1, b, k, d=.4: [(O.main('cello', t0 + i * d, b, d * .55, k + (i % 4 == 0) * 10), O.main(P, t0 + i * d, b - 12, d * .8, k - 32 + (i % 4 == 0) * 6)) for i in range(int((t1 - t0 - .05) / d) + 1)]
    denyut(0, 6, 50, 62); O.main('bas', 0, 38, 5.9, 58); O.main(P, 1.6, 69, 1.4, 38); O.main(P, 2.4, 72, .8, 38)
    frase(O, P, 3.35, .8, TEMA[:3], 52); O.main('viola', 3.3, 57, 2.6, 54)                       # temanya dikenalkan bersama mukanya
    denyut(6, 9, 46, 62); O.main('bas', 6, 34, 2.95, 58); akord(O, 'viola', 6, 2.95, (53, 58), 56); frase(O, P, 6.5, .72, [(72, 1), (69, 1), (67, 1)], 44)
    denyut(9, 11.4, 43, 66); O.main('bas', 9, 31, 2.4, 62); akord(O, 'viola', 9, 2.4, (55, 58), 58); O.main('getar', 10, 62, 1.5, 54); O.main('timpani', 9.05, 43, 2, 50)
    # gol pertama: satu akord besar, bukan sorak; lalu tinggal piano
    O.main('timpani', 11.55, 38, 2, 74); O.main('bas', 11.55, 34, 2.2, 78); O.main('cello', 11.55, 46, 2.2, 76); akord(O, 'viola', 11.55, 2.2, (53, 58), 74); akord(O, 'biola', 11.55, 2.2, (62, 65), 72); O.main('tiup', 11.55, 46, 2.1, 66)
    akord(O, P, 13.9, 1.6, (38, 45), 36); frase(O, P, 14.0, .5, TEMA[:3], 52)
    akord(O, P, 15.8, 1.5, (34, 41), 38); O.main('cello', 15.8, 46, 1.6, 60); frase(O, P, 16.1, .66, [(65, 1), (67, 1)], 44); akord(O, P, 17.5, 1.5, (36, 43), 38); O.main('cello', 17.45, 48, 1.7, 60); frase(O, P, 17.7, .66, [(64, 1), (62, 1)], 42); akord(O, 'viola', 15.8, 3.3, (57, 62), 54)
    # nomor 26: temanya yang sama, sekarang terang dan milik orang lain
    for t, d, b, c in ((19.2, 1.95, 41, (57, 60, 65, 69)), (21.15, 1.8, 46, (58, 62, 65, 70))): O.main('bas', t, b - 12, d, 70); O.main('cello', t, b, d, 68); akord(O, 'viola', t, d + .05, c[:2], 66); akord(O, 'biola', t, d + .05, c[2:], 64); akord(O, P, t, d, (b - 12, b, c[1]), 50)
    frase(O, 'biola2', 19.3, .48, TEMA[:7], 74, 0, 1.12); frase(O, P, 19.3, .48, TEMA[:7], 52, 12)
    # tayangan ulang: denyutnya kembali, lebih rendah
    denyut(23, 27.1, 43, 66); O.main('bas', 23, 31, 2, 64); O.main('bas', 25.05, 33, 2.05, 66); akord(O, 'viola', 23, 2.05, (55, 58), 60); akord(O, 'viola', 25.05, 2.05, (55, 61), 62); O.main(P, 23.4, 70, 1.4, 44); O.main(P, 25.4, 69, 1.4, 46)
    # saling lirik: nyaris diam, satu nada panjang
    O.main('bas', 27.2, 38, 5.6, 58); O.main('cello', 27.2, 50, 3, 54); O.main('viola', 28.2, 57, 4.4, 54); O.main('viola', 30.7, 58, 1.6, 52); O.main(P, 28.25, 74, 1.6, 42); O.main(P, 30.85, 73, 1.6, 44); O.main(P, 32.5, 69, 1.2, 38); denyut(30.6, 32.4, 50, 52, .6)
    # gol kedua, lalu fotografer terakhir: temanya turun dan tidak selesai
    O.main('getar', 33.9, 62, .9, 54); O.main('timpani', 34.8, 38, 2, 66); O.main('bas', 34.8, 34, 2.2, 72); O.main('cello', 34.8, 46, 2.2, 70); akord(O, 'viola', 34.8, 2.3, (53, 58), 66); akord(O, 'biola', 34.8, 1.6, (62, 65), 60)
    akord(O, P, 35.7, 1.3, (34, 41), 36); frase(O, P, 35.9, .7, [(74, 1), (72, 1)], 46); akord(O, P, 37.1, 1.5, (38, 45), 36); O.main('cello', 37.05, 50, 1.6, 56); frase(O, P, 37.3, .7, [(69, 1), (67, 1)], 42)
    # pemanasan: temanya kembali ke dia, akord akhirnya belum pulang
    denyut(38.8, 43.8, 50, 68)
    for t, d, b, c in ((38.8, 1.9, 38, (50, 57, 62, 65)), (40.75, 1.75, 46, (53, 58, 62, 65)), (42.55, 2.4, 45, (52, 57, 61, 64))): O.main('bas', t, b - (12 if b > 42 else 0), d, 68); akord(O, 'viola', t, d + .05, c[:2], 64); akord(O, 'biola', t, d + .05, c[2:], 60); akord(O, P, t, d, (b - 12 if b > 42 else b, c[0]), 48)
    frase(O, P, 38.95, .56, [(69, 1), (72, 1), (74, 2), (72, 1), (69, 1.4), (69, 3)], 58); frase(O, 'biola2', 40.75, .56, [(72, 1), (69, 1.6), (69, 3)], 62, 0, 1.12)
    K = [(0, .1), (3, .3), (5.9, .36), (9, .4), (11.2, .62), (11.6, .85), (12.6, .6), (13.7, .1), (15.6, .1), (16.5, .34), (18.8, .3), (19.4, .6), (21.4, .7), (22.8, .4), (23.2, .3), (26.8, .5), (27.4, .22), (30, .3), (32.4, .26), (33.4, .06), (34.7, .4), (35, .72), (36, .4), (38.4, .12), (39.2, .42), (41, .56), (43, .6), (44.6, .2)]
    for a in ('cello', 'viola', 'biola', 'biola2', 'bas', 'tiup', 'getar'): O.napas(a, K)
    H = O.bunyi(); L = Lapis(dur); LT = Lapis(dur)
    G = dict(piano=1.7, cello=.95, viola=.85, biola=.6, biola2=.8, bas=.85, tiup=.55, timpani=.8, getar=.5)
    # stadion menyambung terus; waktu tinggal mukanya, riuhnya teredam seperti dari balik dinding
    riuh(LT, [(0, -13), (3, -14), (5.9, -16), (6.1, -12), (11.5, -13), (11.75, -4), (12.4, -1), (13.7, -4), (15.5, -5), (17.2, -7), (17.9, -26), (19.1, -28), (19.3, -5), (22.8, -9), (23.2, -15), (29.9, -18), (33.7, -18), (34.75, -17), (35.0, -6), (35.8, -4), (38.4, -11), (41.5, -12), (43.6, -14), (45, -20)])
    riuh(LT, [(0, -90), (17.2, -90), (17.8, -7), (19.1, -9), (19.4, -90), (45, -90)], 420)
    s = L.sekali
    for i, (t, d, p) in enumerate(((.5, -9, -.3), (1.15, -10, .5), (1.85, -10, -.6), (2.55, -8, 0), (3.55, -9, -.4), (4.95, -9, .4), (7.1, -13, -.4), (8.6, -14, .3), (9.7, -17, -.6), (11.3, -10, 0), (12.75, -11, -.4), (13.2, -12, .4), (19.7, -10, .4), (20.8, -10, -.4), (21.9, -14, .2), (34.25, -8, 0), (36.1, -19, -.5))): s(f'camera-{2 + i % 2}', t, d, p, 1 + .06 * ((i * 7) % 5 - 2))
    [s(f'footstep_grass_00{i % 4}', 11.85 + i * .11, -16, -.6 + .2 * i) for i in range(6)]; [s(f'footstep_grass_00{i % 4}', 36.85 + i * .48, -13 - i, .05) for i in range(4)]; [s(f'footstep_grass_00{i % 4}', 19.25 + i * .29, -15, -.1) for i in range(3)]; s('impactPlank_medium_002', 15.65, -17, .3, rendah=2500); s('footstep_wood_001', 15.9, -16, .5)
    return O, H, G, L, LT, [(33.2, 33.85)], None, [(0, .85), (11, .95), (12, 1.05), (13.8, .8), (19.2, 1), (23, .95), (27.2, .8), (33, .75), (34.8, .95), (37, .8), (39, .95), (45, 1)]

if __name__ == '__main__':
    nama, keluar = sys.argv[1:3]; nr = None
    if len(sys.argv) > 3: b = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[3], '-af', 'atempo=1.12', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; nr = np.frombuffer(b, 'f4').astype(float); nr = nr / np.abs(nr).max() * .8
    O, H, G, L, LT, hening, suara, ayun = his(nr) if nama == 'his' else dict(bangku=bangku, kursi=kursi)[nama](); n = L.n; t = L.t
    kering = sum(H[a][:n] * G.get(a, .8) for a in H if a in ('piano', 'harpa', 'timpani')); gesek = sum(H[a][:n] * G.get(a, .8) for a in H if a not in ('piano', 'harpa', 'timpani'))
    print('rms per alat', ' '.join(f"{a} {20 * np.log10(np.sqrt((H[a] ** 2).mean()) + 1e-9):.0f}" for a in H))
    M = gema(saring(kering, 'low', 7500, 1), 2.6, .42, 4000) + gema(saring(gesek, 'low', 6500, 1), 3.0, .5, 4200); M = saring(M, 'high', 32)
    for a, b in hening: M *= (1 - halus(a, a + .45, t) * (1 - halus(b - .02, b + .05, t)))[:, None]
    M *= np.interp(t, [a for a, _ in ayun], [b for _, b in ayun])[:, None]; M /= np.sqrt((M ** 2).mean()) * 13; sfx = gema(L.x, .7, .22, 5000, .006) * 1.8; latar = gema(LT.x, 1.6, .25, 5000); V = np.zeros((n, 2))
    if suara is not None: V = gema(suara, .35, .05); e = np.sqrt(sosfilt(butter(1, 4, 'low', fs=SR, output='sos'), (V ** 2).mean(1)).clip(0)); tekan = (1 - .5 * halus(.008, .05, e))[:, None]; M = M * tekan; latar = latar * (.4 + .6 * tekan)
    m = M + sfx + latar + V; m *= (halus(0, .25, t) * (1 - halus(L.dur - 1.1, L.dur - .03, t)))[:, None]; m = m / np.abs(m).max() * 1.25; m = np.tanh(m) / np.tanh(1.25) * .86; wavfile.write(keluar, SR, (m * 32767).astype('i2'))
    db = lambda x, i: 10 * np.log10((x[int(i * SR):int((i + 1) * SR)] ** 2).mean() + 1e-9)
    for a, x in (('jumlah', m), ('musik', M), ('bunyi', sfx), ('latar', latar), ('suara', V)): print(f'{a:7s}', ' '.join(f'{db(x, i):4.0f}' for i in range(int(L.dur))))
