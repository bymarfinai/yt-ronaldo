"""Suara narator short (Kokoro, gratis): python3 adegan/suara-short.py haaland FOLDER_MODEL
FOLDER_MODEL berisi k.onnx dan voices.bin (kokoro-onnx, lihat TAHAP-FILM.md). Hasil: dist/adegan/suara/<nama>.wav, .mp3,
dan .json berisi awal dan lama tiap kalimat. Waktu per kata BELUM ada; itu bagian tahap 1 sesi film."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
DI = os.path.dirname(os.path.abspath(__file__))
def buat(nama, model, jeda=.38):
    kal = json.load(open(DI + '/kalimat-short.json'))[nama]
    K = Kokoro(model + '/k.onnx', model + '/voices.bin'); o, n, w = [], 0, []
    for s in kal:
        a, sr = K.create(s, voice='am_michael', speed=1.1, lang='en-us')
        q = np.where(abs(a) > .01)[0]; a = a[max(0, q[0] - 600):q[-1] + 1800]
        w.append({'mulai': round(n / sr, 3), 'lama': round(len(a) / sr, 3), 'teks': s})
        o += [a, np.zeros(int(jeda * sr), a.dtype)]; n += len(a) + int(jeda * sr)
    ke = os.path.join(DI, '..', 'dist', 'adegan', 'suara'); os.makedirs(ke, exist_ok=True); p = os.path.join(ke, nama)
    sf.write(p + '.wav', np.concatenate(o), sr); json.dump(w, open(p + '.json', 'w'), indent=1)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p + '.wav', '-b:a', '128k', p + '.mp3'], check=True)
    print(nama, round(n / sr, 1), 'detik', sum(len(s.split()) for s in kal), 'kata')
if __name__ == '__main__': buat(sys.argv[1], sys.argv[2])
