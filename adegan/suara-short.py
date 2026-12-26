"""Suara narator short (Kokoro, gratis): python3 adegan/suara-short.py haaland FOLDER_MODEL
FOLDER_MODEL berisi k.onnx dan voices.bin (kokoro-onnx, lihat TAHAP-FILM.md); butuh juga pip install onnx.
Hasil: dist/adegan/suara/<nama>.wav, .mp3, .json (awal dan lama tiap kalimat), dan adegan/kata-<nama>.json (awal dan akhir tiap kata).
Waktu per kata bukan perkiraan: Kokoro sendiri menghitung lama tiap bunyi sebelum bicara, dan hitungan itu dibuka di sini.
Pemeriksanya, dengan alat lain: python3 adegan/cek-kata.py haaland"""
import json, os, subprocess, sys
import numpy as np, onnx, onnxruntime as ort, soundfile as sf
from kokoro_onnx import Kokoro
DI = os.path.dirname(os.path.abspath(__file__))
GESER = .05   # hitungan model telat ±50 md dari bunyi aslinya (diukur di 31 awal kata sesudah jeda)
def buka(model):
    # keluaran tambahan "duration": jumlah petak 600 sampel (25 md) untuk tiap bunyi
    f = model + '/k-waktu.onnx'
    if not os.path.exists(f):
        m = onnx.load(model + '/k.onnx'); n = next(n for n in m.graph.node if n.name == '/encoder/Clip')
        m.graph.node.append(onnx.helper.make_node('Cast', [n.output[0]], ['duration'], to=onnx.TensorProto.INT64)); m.graph.output.append(onnx.helper.make_tensor_value_info('duration', onnx.TensorProto.INT64, None)); onnx.save(m, f)
    return Kokoro.from_session(ort.InferenceSession(f, providers=['CPUExecutionProvider']), model + '/voices.bin')
def pisah(K, s):
    """kelompok bunyi per kata; kata yang dilebur espeak (mis. "of a") dipasangkan lewat bunyi tiap katanya sendiri"""
    ph = K.tokenizer.phonemize(s, 'en-us'); G = ph.split(' '); W = s.split()
    if len(G) == len(W): return ph, [[w] for w in W]
    L = [len(K.tokenizer.phonemize(w, 'en-us')) for w in W]; n, m = len(W), len(G); B = {(0, 0): (0, None)}
    for j in range(1, m + 1):
        for i in range(1, n + 1):
            c = [(B[i - k, j - 1][0] + abs(sum(L[i - k:i]) - len(G[j - 1])) + .5 * (k - 1), k) for k in (1, 2, 3) if (i - k, j - 1) in B]
            if c: B[i, j] = min(c)
    i, o = n, []
    for j in range(m, 0, -1): k = B[i, j][1]; o.insert(0, W[i - k:i]); i -= k
    return ph, o
def buat(nama, model, jeda=.38):
    kal = json.load(open(DI + '/kalimat-short.json'))[nama]
    K = buka(model); o, n, w, kata = [], 0, [], []
    for no, s in enumerate(kal):
        ph, kel = pisah(K, s); tk = K.tokenizer.tokenize(ph) if hasattr(K.tokenizer, 'tokenize') else K._tokenize(ph)
        assert len(tk) == len(ph), 'ada bunyi yang tidak dikenal model'
        a, dur = K._infer(tk, K._style_for(K.get_voice_style('am_michael'), len(tk)), 1.1); sr = 24000
        assert abs(dur.sum() * 600 - len(a)) <= 600, (dur.sum() * 600, len(a))
        q = np.where(abs(a) > .01)[0]; p0 = max(0, q[0] - 600); T = np.concatenate([[0], np.cumsum(dur)]) * 600 / sr; a = a[p0:q[-1] + 1800]
        i = 0
        for g, bunyi in zip(kel, ph.split(' ')):
            e = i + len(bunyi.rstrip('.,?!;:')); t0, t1 = [max(n / sr, n / sr + T[x + 1] - p0 / sr - GESER) for x in (i, e)]
            for k, x in enumerate(g): kata.append({'k': x, 'a': round(float(t0 + (t1 - t0) * k / len(g)), 3), 'b': round(float(t0 + (t1 - t0) * (k + 1) / len(g)), 3), 'kal': no, **({'lebur': True} if len(g) > 1 else {})})
            i += len(bunyi) + 1
        w.append({'mulai': round(n / sr, 3), 'lama': round(len(a) / sr, 3), 'teks': s})
        o += [a, np.zeros(int(jeda * sr), a.dtype)]; n += len(a) + int(jeda * sr)
    ke = os.path.join(DI, '..', 'dist', 'adegan', 'suara'); os.makedirs(ke, exist_ok=True); p = os.path.join(ke, nama)
    sf.write(p + '.wav', np.concatenate(o), sr); json.dump(w, open(p + '.json', 'w'), indent=1)
    open(f'{DI}/kata-{nama}.json', 'w').write('[\n' + ',\n'.join(' ' + json.dumps(x) for x in kata) + '\n]\n')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p + '.wav', '-b:a', '128k', p + '.mp3'], check=True)
    print(nama, round(n / sr, 1), 'detik', len(kata), 'kata; dilebur:', [x['k'] for x in kata if 'lebur' in x])
if __name__ == '__main__': buat(sys.argv[1], sys.argv[2])
