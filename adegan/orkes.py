"""Orkes kecil: memainkan not buatan kita dengan rekaman alat sungguhan (SoundFont), lalu mengembalikan suaranya sebagai array.
   Butuh: apt-get install fluidsynth musescore-general-soundfont-lossless   (lisensi MIT, sebagian CC0 dan domain publik)
     O = Orkes(33.6); O.main('piano', t, nada, lama, keras); O.napas('cello', [(t, kuat 0..1), …]); x = O.bunyi()['piano']"""
import os, struct, subprocess, tempfile, numpy as np
from scipy.io import wavfile
SR = 48000; SF = '/usr/share/sounds/sf2/MuseScore_General_Full.sf2'
# bank dan nomor alat; bank 21, 26, 31, 17 mengikuti pengatur kuat (CC2), jadi gesekannya bisa membesar dan mengecil di tengah nada
ALAT = dict(piano=(8, 0), pianoTerang=(0, 0), biola=(21, 49), biola2=(26, 49), viola=(31, 49), cello=(17, 42), bas=(17, 43), harpa=(0, 46), tiup=(17, 60), timpani=(0, 47), getar=(21, 44), biolaSendiri=(18, 40), paduan=(17, 53))
def _var(n):
    b = [n & 127]; n >>= 7
    while n: b.append(n & 127 | 128); n >>= 7
    return bytes(reversed(b))
class Orkes:
    def __init__(s, dur): s.dur = dur; s.E = {}
    def main(s, alat, t, nada, lama, keras=60, geser=0.):
        for m in (nada if isinstance(nada, (list, tuple)) else [nada]): s.E.setdefault(alat, []).extend([(t + geser, 1, bytes([0x90, m, int(max(1, min(127, keras)))])), (t + geser + lama, 0, bytes([0x80, m, 0]))])
    def pedal(s, alat, a, b): s.E.setdefault(alat, []).extend([(a, 0, bytes([0xB0, 64, 127])), (b, 0, bytes([0xB0, 64, 0]))])
    def napas(s, alat, L):
        T = np.arange(0, s.dur, .05); v = np.interp(T, [a for a, _ in L], [b for _, b in L]); akhir = -1
        for t, k in zip(T, v):
            n = int(round(k * 127))
            if n != akhir: s.E.setdefault(alat, []).extend([(t, 0, bytes([0xB0, 2, n])), (t, 0, bytes([0xB0, 11, n]))]); akhir = n
    def bunyi(s, ekor=4.):
        H = {}
        for a, E in s.E.items():
            bank, no = ALAT[a]; d = b''; akhir = 0; E = [(0, -1, bytes([0xB0, 0, bank])), (0, -1, bytes([0xC0, no])), (0, -1, bytes([0xB0, 91, 0])), (0, -1, bytes([0xB0, 93, 0]))] + E
            for t, _, b in sorted(E, key=lambda e: (e[0], e[1])): n = int(round(max(0, t) * 960)); d += _var(n - akhir) + b; akhir = n
            d += _var(int(ekor * 960)) + b'\xff\x2f\x00'; mid = b'MThd' + struct.pack('>IHHH', 6, 0, 1, 480) + b'MTrk' + struct.pack('>I', len(d) + 7) + b'\x00\xff\x51\x03' + (500000).to_bytes(3, 'big') + d
            with tempfile.TemporaryDirectory() as f:
                open(f + '/a.mid', 'wb').write(mid); subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '.6', '-r', str(SR), '-o', 'synth.midi-bank-select=mma', '-F', f + '/a.wav', SF, f + '/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                x = wavfile.read(f + '/a.wav')[1].astype(float) / 32768
            n = int(s.dur * SR); y = np.zeros((n, 2)); y[:min(n, len(x))] = x[:n]; H[a] = y
        return H
