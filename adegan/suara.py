"""Musik dan efek suara buatan sendiri (numpy, tanpa rekaman orang lain, tanpa kredit).
   python3 adegan/suara.py his|fdor keluar.wav [narator.mp3]
Waktu setiap bunyi mengikuti bidikan di adegan/uji-gaya.js; kalau bidikannya digeser, geser juga di sini."""
import sys, subprocess, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR = 48000; rng = np.random.default_rng(7)
def tm(d): return np.arange(int(d * SR)) / SR
def saring(x, jenis, f, n=2): return sosfilt(butter(n, f, jenis, fs=SR, output='sos'), x)
def bising(d): return rng.standard_normal(len(tm(d)))
def nada(m): return 440 * 2 ** ((m - 69) / 12)
def halus(a, b, x): u = np.clip((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)

class Lagu:
    def __init__(s, dur): s.n = int(dur * SR); s.jalur = {}
    def taruh(s, jalur, t, x, vol=1., pan=0.):
        b = s.jalur.setdefault(jalur, np.zeros((s.n, 2))); i = int(t * SR)
        if i < 0: x = x[-i:]; i = 0
        x = x[:max(0, s.n - i)]; a = (pan + 1) * np.pi / 4
        b[i:i + len(x), 0] += x * vol * np.cos(a) * 1.414; b[i:i + len(x), 1] += x * vol * np.sin(a) * 1.414
def ruang(x, detik, basah, gelap=5000, awal=.018):
    n = int(detik * 1.3 * SR); t = np.arange(n) / SR; o = np.zeros_like(x)
    for k in (0, 1):
        ir = saring(np.random.default_rng(11 + k).standard_normal(n), 'low', gelap, 1) * 10 ** (-3 * t / detik) * halus(0, awal, t); ir /= np.sqrt((ir ** 2).sum())
        o[:, k] = fftconvolve(x[:, k], ir)[:len(x)]
    return x * (1 - basah * .4) + o * basah

# ---------- alat musik
def piano(m, d=3.5, keras=.6):
    f = nada(m); t = tm(d); x = np.zeros_like(t); B = 2.2e-4 * 2 ** ((m - 60) / 14)
    for senar in (-.6, .0, .7):
        for k in range(1, 15):
            fk = f * k * np.sqrt(1 + B * k * k) * 2 ** (senar / 1200)
            if fk > 11000: break
            a = k ** -(1.9 - .8 * keras) * abs(np.sin(np.pi * k / 7.3)) ; r = (.55 + .16 * k) * 2 ** ((m - 60) / 20)
            x += a * np.sin(2 * np.pi * fk * t + k * senar * 3) * (.72 * np.exp(-t * r * 1.7) + .28 * np.exp(-t * r * .42))
    palu = saring(bising(.05), 'band', [180, 1500]) * np.exp(-tm(.05) * 90)
    x[:len(palu)] += palu * .35 * keras; x *= halus(0, .004 + .01 * (1 - keras), t) * (1 - halus(d - .5, d, t))
    return saring(x, 'low', 1100 + 5200 * keras, 1) * .28
def gesek(m, d, naik=.5, turun=.7, terang=.5):
    """seksi gesek: beberapa pemain yang sedikit beda nada dan getarannya"""
    t = tm(d + turun); x = np.zeros_like(t)
    for p in range(7):
        f = nada(m) * 2 ** (rng.normal(0, 5) / 1200); vb = 5 + rng.random() * .9; g = 1 + .0032 * halus(.25, .9, t) * np.sin(2 * np.pi * vb * t + rng.random() * 6); ph = 2 * np.pi * np.cumsum(f * g) / SR + rng.random() * 6
        for k in range(1, 13):
            if f * k > 9000: break
            x += np.sin(ph * k) * k ** -(1.55 - .35 * terang) * (1 + .12 * np.sin(2 * np.pi * (vb * .5) * t + p + k))
    x += saring(rng.standard_normal(len(t)), 'band', [1800, 5200]) * .1 * terang
    x *= halus(0, naik, t) * (1 - halus(d, d + turun, t)) * (.93 + .07 * np.sin(2 * np.pi * .31 * t + m))
    return saring(saring(x, 'low', 1300 + 3400 * terang, 1), 'high', 90) * .035
def petik(m, d=.5, keras=.6):
    f = nada(m); t = tm(d); x = sum(k ** -1.25 * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t * (5 + 2.6 * k)) for k in range(1, 12) if f * k < 9000)
    return x * halus(0, .003, t) * (1 - halus(d - .08, d, t)) * .3 * keras
def bas(m, d):
    t = tm(d); f = nada(m); x = np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .12 * np.sin(6 * np.pi * f * t); return x * halus(0, .03, t) * (1 - halus(d - .15, d, t)) * .3
def gedug(keras=1.):
    t = tm(.55); f = 46 + 58 * np.exp(-t * 26); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8.5); x += saring(bising(.55), 'band', [300, 1800]) * np.exp(-t * 130) * .35; return x * .7 * keras
def kocok(keras=1.):
    t = tm(.11); return saring(bising(.11), 'high', 5200) * halus(0, .012, t) * np.exp(-t * 42) * .16 * keras
def mengembang(d):
    t = tm(d); return saring(bising(d), 'band', [500, 6500]) * (t / d) ** 3 * (1 - halus(d - .03, d, t)) * .25

# ---------- efek suara
def tendang():
    t = tm(.3); f = 72 + 130 * np.exp(-t * 55); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 24) * .95; x += saring(bising(.3), 'band', [700, 3800]) * np.exp(-t * 95) * .75; x += saring(bising(.3), 'band', [200, 700]) * np.exp(-t * 34) * .5; return x * .75
def langkah(k=1.):
    t = tm(.17); x = saring(bising(.17), 'low', 260) * np.exp(-t * 38) * 1.5 + saring(bising(.17), 'band', [900, 5200]) * np.exp(-t * 30) * (rng.random(len(t)) > .9) * 1.5 + saring(bising(.17), 'band', [600, 2600]) * np.exp(-t * 45) * .25; return x * halus(0, .004, t) * .32 * k
def tepuk(k=1.):
    t = tm(.16); fa = 950 + rng.random() * 350; x = saring(bising(.16), 'band', [fa * .72, fa * 1.6]) * np.exp(-t * 62) * 1.6 + saring(bising(.16), 'high', 2600) * np.exp(-t * 170) * .7; return x * .42 * k
def jaring():
    t = tm(.55); x = saring(bising(.55), 'band', [1600, 7500]) * (np.exp(-t * 10) * halus(0, .02, t)) * (.6 + .4 * np.sin(2 * np.pi * 31 * t) ** 2) + saring(bising(.55), 'band', [250, 900]) * np.exp(-t * 26) * .6; return x * .4
def desis(d=.34):
    t = tm(d); u = t / d; x = bising(d); a = saring(x, 'band', [500, 1500]) * (1 - u) + saring(x, 'band', [1400, 4200]) * u; return a * np.sin(np.pi * u) ** 1.6 * .3
def denting(k=1.):
    t = tm(.42); b = 1 + rng.random() * .09; x = sum(a * np.sin(2 * np.pi * f * b * t) * np.exp(-t * r) for f, a, r in ((2310, .5, 17), (3720, .42, 22), (5480, .3, 30), (7900, .16, 44), (1180, .16, 26))); x += saring(bising(.42), 'high', 3500) * np.exp(-t * 260) * .5; return x * .16 * k
def goresan():
    t = tm(.24); x = saring(bising(.24), 'band', [2600, 7600]) * np.sin(np.pi * t / .24) ** 2 * .1 + sum(np.sin(2 * np.pi * f * t * (1 + .01 * t)) * .008 for f in (2950, 4410)) * np.sin(np.pi * t / .24); return x
def derit():
    d = .42; t = tm(d); g = np.cumsum(38 + 46 * np.sin(np.pi * t / d) + 9 * np.sin(2 * np.pi * 7 * t)) / SR; p = np.diff(np.floor(g), prepend=0) > 0; x = np.zeros_like(t); x[p] = 1
    x = saring(x, 'band', [380, 620]) * 5 + saring(x, 'band', [1100, 1700]) * 3.5; return x * np.sin(np.pi * t / d) * .3
def taruhGelas():
    t = tm(.22); return (np.sin(2 * np.pi * 172 * t) * np.exp(-t * 36) * .5 + np.sin(2 * np.pi * 2650 * t) * np.exp(-t * 28) * .12 + saring(bising(.22), 'low', 900) * np.exp(-t * 60) * .5) * .4
def napas(d, tarik=True, k=1.):
    t = tm(d); u = t / d; x = bising(d); a = saring(x, 'band', [900, 3600] if tarik else [450, 1900]) + .45 * saring(x, 'band', [4200, 7500]) * tarik; e = (u ** .8 * (1 - halus(.72, 1, u))) if tarik else (halus(0, .16, u) * (1 - u) ** 1.4); return a * e * .16 * k
def angin(d, k=1., tinggi=900):
    t = tm(d); x = bising(d); e = .6 + .25 * np.sin(2 * np.pi * .23 * t + 1) + .15 * np.sin(2 * np.pi * .61 * t + 2.2); return (saring(x, 'band', [140, 520]) * .8 * e + saring(x, 'band', [500, tinggi + 500]) * .28 * e ** 2) * .2 * k * halus(0, .25, t) * (1 - halus(d - .25, d, t))
def burung(k=1.):
    x = np.zeros(int(.6 * SR)); i = 0
    for _ in range(int(rng.integers(2, 5))):
        d = .05 + rng.random() * .05; t = tm(d); f = 3300 + rng.random() * 1300; s = np.sin(2 * np.pi * np.cumsum(f + 900 * np.sin(np.pi * t / d) * rng.choice([-1, 1])) / SR) * np.sin(np.pi * t / d) ** 2; x[i:i + len(s)] += s; i += len(s) + int((.03 + rng.random() * .06) * SR)
        if i > len(x) - SR // 8: break
    return x * .035 * k
def dengung(d, k=1.):
    t = tm(d); return (np.sin(2 * np.pi * 100 * t) * .5 + np.sin(2 * np.pi * 200 * t) * .3 + saring(bising(d), 'low', 220) * .5) * .022 * k * halus(0, .12, t) * (1 - halus(d - .12, d, t))
def giring(x, tt, k=1.):
    for t in tt: x.taruh('sfx', t, langkah(k), 1, rng.uniform(-.2, .2))

def jalan(x, awal, akhir, akord, bpm, keras):   # denyut lembut yang mendorong (HIS)
    s = 60 / bpm / 2; i = 0; t = awal
    while t < akhir - .02:
        c = akord[min(len(akord) - 1, int((t - awal) / (akhir - awal) * len(akord)))]; g = keras((t - awal) / (akhir - awal)); pola = [0, 1, 2, 1, 2, 1, 0, 1]; m = c[1 + pola[i % 8] % (len(c) - 1)]
        x.taruh('musik', t, petik(m + 12, .42, .62 * g * (1.2 if i % 2 == 0 else .85)), .8, -.25 + .5 * (i % 2)); x.taruh('musik', t, piano(m, 1.4, .3 + .25 * g), .34 * g, .12)
        if i % 4 == 0: x.taruh('kering', t, gedug(.62 * g)); x.taruh('kering', t, bas(c[0], s * 3.6), .75 * g)
        if i % 2: x.taruh('kering', t, kocok(.85 * g), 1, .3)
        t += s; i += 1

def his(x, narator):
    D3, F3, A3, Bb2, C3 = 50, 53, 57, 46, 48
    ak = [[38, 62, 65, 69], [34, 62, 65, 70], [41, 60, 65, 69], [36, 60, 64, 67]]; H = 14.32   # H = saat musik berhenti: matanya mulai naik
    jalan(x, .9, 6.7, ak, 104, lambda u: .62 + .3 * u); jalan(x, 6.7, 11.05, [ak[1], ak[2], ak[3]], 104, lambda u: .62 + .38 * u); jalan(x, 11.05, H, [ak[0], ak[1]], 104, lambda u: .62 - .24 * u)
    for t, d, c in ((.0, 2.6, ak[0]), (2.75, 3.8, ak[1]), (6.7, 1.7, ak[1]), (8.5, 2.5, ak[2]), (11.05, H - 11.05, ak[0])):
        for m in c[1:]: x.taruh('musik', t, gesek(m, d, .7, .35, .3), .5, (m % 5 - 2) * .2)
    for i, t in enumerate((8.75, 9.62, 10.46)): [x.taruh('musik', t, piano(m, 2, .75), .75) for m in ((65, 69), (67, 72), (69, 77))[i]]      # satu, dua, tiga
    # melambai: hangat, pelan-pelan penuh
    for t, d, c in ((16.72, 1.5, [41, 60, 65, 69]), (18.1, 1.35, [46, 62, 65, 70]), (19.3, 1.9, [41, 60, 65, 69, 72])):
        x.taruh('musik', t, bas(c[0], d + .3), .4 if t < 19 else .7)
        for m in c[1:]: x.taruh('musik', t, gesek(m, d, .55, 1.0, .5), .42 if t < 19 else .95, (m % 5 - 2) * .22); x.taruh('musik', t, gesek(m + 12, d, .8, 1.0, .35), .16 if t < 19 else .42, (m % 4 - 1.5) * .25)
    for t, m in ((16.8, 69), (17.25, 72), (17.7, 77), (18.12, 76), (18.55, 74), (18.95, 72), (19.35, 77), (19.95, 81)): x.taruh('musik', t, piano(m, 3, .55), .85, .1)
    # efek
    x.taruh('latar', 0, angin(6.8, .9)); x.taruh('latar', 13.15, angin(8.05, .8)); [x.taruh('latar', t, burung(), 1, p) for t, p in ((.5, .6), (3.6, -.6), (5.0, .5), (13.5, .5), (17.4, -.4), (19.6, .5))]
    x.taruh('sfx', .1, napas(.5, True, .5)); x.taruh('sfx', .62, desis(.42), 1.1); giring(x, (.95, 1.2, 1.44, 1.66, 1.86), 1.2); x.taruh('sfx', 2.1, tendang(), 1.1); x.taruh('sfx', 2.24, desis(.4), 1.2, -.4); x.taruh('sfx', 3.0, jaring(), 1.15, .2); x.taruh('sfx', 3.0, gedug(.5))
    giring(x, (3.95, 4.18, 4.42, 4.66, 4.9), 1.25); [x.taruh('sfx', t, tepuk(.9), 1, -.1) for t in np.arange(5.62, 6.7, .27)]
    x.taruh('latar', 6.65, dengung(6.6)); [x.taruh('sfx', t, denting(k), 1, p) for t, k, p in ((6.9, 1, .3), (7.35, .7, -.3), (7.9, .8, .3), (11.2, .8, .2), (12.85, .9, .25), (13.08, .7, -.2))]; x.taruh('sfx', 7.5, goresan(), 1, .3); x.taruh('sfx', 12.62, goresan(), 1.2, .2); x.taruh('sfx', 6.78, derit(), .55, -.2); x.taruh('sfx', 11.12, taruhGelas(), .8, .3)
    giring(x, (13.3, 13.52, 13.95), 1.); x.taruh('sfx', 13.88, langkah(1.4)); x.taruh('sfx', 15.12, napas(.6, True, .85)); x.taruh('sfx', 15.8, napas(.8, False, .75)); x.taruh('sfx', 19.45, napas(.7, False, .5))
    if narator is not None:
        K = 1.12
        for a, b, t in ((.1, 3.7, .3), (4.25, 7.95, 3.5), (8.33, 10.62, 6.75), (10.66, 13.5, 8.7), (13.7, 16.0, 11.2), (17.0, 19.05, 13.35), (19.6, 22.35, 16.75), (22.9, 23.64, 19.32)):
            p = narator[int(a / K * SR):int(b / K * SR)].copy(); f = int(.02 * SR); kr = np.sqrt((p[np.abs(p) > .02] ** 2).mean()); print(f'narator {t:5.2f} {20 * np.log10(kr):.1f} dB'); p *= np.clip(.135 / kr, .6, 2.6); p[:f] *= np.linspace(0, 1, f); p[-f:] *= np.linspace(1, 0, f); x.taruh('narator', t, p)
    return dict(musik=(.85, 2.2, .34), hening=(H, 16.55))

def fdor(x, narator):
    # piano sepi: tema 4 nada, belum selesai
    tema = [(0, 69), (.75, 72), (1.5, 76), (2.25, 74)]
    for t, m in tema: x.taruh('musik', t + .15, piano(m, 4, .42), 1.1, .1)
    for t, m in ((.15, 45), (.15, 52), (2.75, 41), (2.75, 48), (5.5, 45), (5.5, 52), (7.9, 38), (7.9, 45), (9.5, 40)): x.taruh('musik', t, piano(m, 4.5, .3), .75, -.2)
    for t, m in ((3.3, 72), (4.3, 69), (5.75, 69), (6.5, 72), (7.2, 76), (8.15, 69), (8.75, 72), (9.7, 71), (10.4, 68), (11.15, 69), (12.2, 64)): x.taruh('musik', t, piano(m, 4, .34), .95, .1)
    x.taruh('musik', 7.9, gesek(57, 2.9, 1.2, .8, .2), .55, -.2); x.taruh('musik', 9.5, gesek(52, 1.6, .8, .6, .2), .6, .2); x.taruh('musik', 11.0, gesek(57, 2.6, 1, .6, .2), .5)
    x.taruh('nahan', 14.45, gesek(76, 1.9, 1.2, .5, .3), .9); x.taruh('nahan', 15.2, gesek(64, 1.15, .9, .5, .3), .8); x.taruh('nahan', 15.3, mengembang(1.0), .35)     # satu nada panjang saat dia menengadah
    # tema pulang: lengkap, dalam mayor
    for t, d, c in ((16.3, 1.45, [41, 60, 65, 69]), (17.75, 1.45, [43, 59, 62, 67]), (19.2, 1.7, [36, 60, 64, 67, 72])):
        x.taruh('musik', t, bas(c[0], d + .2), .8); x.taruh('musik', t, piano(c[0] + 12, 4, .5), .7, -.2)
        for m in c[1:]: x.taruh('musik', t, gesek(m, d, .35, 1.1, .55), 1.15, (m % 5 - 2) * .22); x.taruh('musik', t, gesek(m + 12, d, .6, 1.1, .4), .5, (m % 4 - 1.5) * .25)
    for t, m in ((16.32, 69), (16.8, 72), (17.28, 76), (17.76, 74), (18.24, 71), (18.72, 74), (19.22, 72), (19.7, 79), (20.0, 84)): x.taruh('musik', t, piano(m, 3.5, .62), 1.1, .1)
    for t, d, m in ((16.35, 1.35, 81), (17.76, 1.35, 79), (19.22, 1.6, 84)): x.taruh('musik', t, gesek(m, d, .5, .9, .5), .5)
    x.taruh('latar', 0, angin(5.6, 1.15)); x.taruh('latar', 10.95, angin(3.1, 1.7, 1300)); x.taruh('latar', 13.9, angin(6.9, .55)); [x.taruh('latar', t, burung(1.1), 1, p) for t, p in ((16.7, .5), (18.1, -.5), (19.4, .4))]
    giring(x, (.2, .42, .62, .82), 1.); x.taruh('sfx', 1.06, tendang(), 1., -.1); x.taruh('sfx', 1.55, jaring(), 1.1, -.2); x.taruh('sfx', 1.95, langkah(1.5), 1, -.3)
    [x.taruh('sfx', t, tepuk(.8), 1, -.45) for t in np.arange(2.8, 5.45, .27)]                         # satu orang saja yang bertepuk
    x.taruh('latar', 5.45, dengung(5.6, 1.3)); x.taruh('sfx', 5.6, derit(), .8, -.3); [x.taruh('sfx', t, denting(k), 1, p) for t, k, p in ((5.8, 1, .4), (6.35, .8, .3), (7.05, .7, .4), (7.55, .9, .3), (8.1, .9, .4), (8.85, .7, .3), (9.4, .8, .35), (10.35, 1, .1), (10.72, .9, -.1))]; x.taruh('sfx', 8.35, goresan(), 1.2, .4); x.taruh('sfx', 10.05, goresan(), 1.2, .1); x.taruh('sfx', 7.7, taruhGelas(), .8, .3)
    x.taruh('sfx', 13.0, langkah(.9), 1, .2); x.taruh('sfx', 14.0, napas(.6, True, .85)); x.taruh('sfx', 14.85, napas(.8, False, .7))
    return dict(musik=(.9, 3.0, .48), hening=(13.45, 16.28))

if __name__ == '__main__':
    gaya, keluar = sys.argv[1:3]; dur = dict(his=21.2, fdor=20.8)[gaya]; nr = None
    if len(sys.argv) > 3:
        b = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[3], '-af', 'atempo=1.12', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; nr = np.frombuffer(b, 'f4').astype(float); nr = nr / np.abs(nr).max() * .8
    x = Lagu(dur); o = (his if gaya == 'his' else fdor)(x, nr); t = np.arange(x.n) / SR; J = lambda n: x.jalur.get(n, np.zeros((x.n, 2)))
    h0, h1 = o['hening']; senyap = 1 - halus(h0, h0 + (.09 if gaya == 'his' else .9), t) * (1 - halus(h1 - .02, h1 + .02, t))
    vol, gema, basah = o['musik']; musik = ruang(J('musik') * senyap[:, None], gema, basah, 4800) + J('kering') * .9 * senyap[:, None]; musik *= (senyap * .97 + .03)[:, None] if gaya == 'his' else 1
    musik = musik * vol + ruang(J('nahan'), 3, .5, 4200) * .8; dalam = ((t > 6.7) & (t < 13.2)) if gaya == 'his' else ((t > 5.5) & (t < 11)); s = J('sfx'); d = dalam[:, None]
    sfx = ruang(s * d, .45, .32, 6000, .004) + ruang(s * ~d, .9, .1, 3500, .03); latar = J('latar') * (.35 + .65 * senyap)[:, None]; suara = J('narator')
    e = np.sqrt(sosfilt(butter(1, 5, 'low', fs=SR, output='sos'), (suara ** 2).mean(1)).clip(0)); tekan = 1 - .58 * halus(.008, .05, e)      # musik mengalah saat narator bicara
    kuat = (.62 - .3 * halus(16.3, 16.7, t) + .3 * halus(19.75, 20.3, t))[:, None] if gaya == 'his' else (.55 + .22 * halus(15.8, 16.4, t))[:, None]
    m = musik * tekan[:, None] * kuat + sfx * (.55 + .45 * tekan)[:, None] * 1.5 + latar * 1.3 + ruang(suara, .35, .05) * 1.05
    m *= (halus(0, .03, t) * (1 - halus(dur - .75, dur - .02, t)))[:, None]; m = saring(m.T, 'high', 28).T; m = np.tanh(m / np.abs(m).max() * 1.5) / np.tanh(1.5) * .84
    for n, a in (('musik', musik), ('sfx', sfx), ('latar', latar), ('narator', suara)): print(f'{n:8s} rms {20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9):6.1f} dB  puncak {np.abs(a).max():.2f}')
    r = [20 * np.log10(np.sqrt((m[int(i * SR):int((i + 1) * SR)] ** 2).mean()) + 1e-9) for i in range(int(dur))]; print('per detik', ' '.join(f'{v:.0f}' for v in r)); print('selisih suara - musik per detik', ' '.join(f'{10 * np.log10(((sfx * 1.5 * (.55 + .45 * tekan)[:, None] + suara)[int(i * SR):int((i + 1) * SR)] ** 2).mean() / ((musik * tekan[:, None] * kuat)[int(i * SR):int((i + 1) * SR)] ** 2).mean() + 1e-9):.0f}' for i in range(int(dur)))); wavfile.write(keluar, SR, (m * 32767).astype('i2'))
