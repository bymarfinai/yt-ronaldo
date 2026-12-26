"""Memeriksa adegan/kata-<nama>.json dengan alat lain: python3 adegan/cek-kata.py haaland   (pip install pocketsphinx scipy)
1) pocketsphinx mencocokkan teks ke rekaman, lalu awal katanya dibandingkan; 2) 24 kata digunting dari rekaman, lalu ditebak dari enam pilihan kata."""
import json, os, random, re, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pocketsphinx import Decoder
DI = os.path.dirname(os.path.abspath(__file__)); nama = sys.argv[1]
S = DI + '/../dist/adegan/suara/' + nama; a, sr = sf.read(S + '.wav'); a = resample_poly(a, 2, 3); I = (a / abs(a).max() * 26000).astype(np.int16)
KT = json.load(open(f'{DI}/kata-{nama}.json')); KL = json.load(open(S + '.json')); bersih = lambda s: re.sub(r"[^a-z' ]", '', s.lower())
D = Decoder(samprate=16000, loglevel='FATAL')
for k, f in {'relegation': 'R EH L AH G EY SH AH N', 'haaland': 'HH AA L AH N D', 'erling': 'ER L IH NG', 'pochettino': 'P AA CH AH T IY N OW', "pochettino's": 'P AA CH AH T IY N OW Z', 'mauricio': 'M AW R IY S IY OW', 'mikel': 'M IY K EH L', 'arteta': 'AA R T EH T AH'}.items():
    if D.lookup_word(k) is None: D.add_word(k, f, True)
B = []
for i, q in enumerate(KL):
    x = [k for k in KT if k['kal'] == i]; g = I[int(q['mulai'] * 16000):int((q['mulai'] + q['lama'] + .2) * 16000)]
    D.set_align_text(' '.join(bersih(k['k']) for k in x)); D.start_utt(); D.process_raw(g.tobytes(), full_utt=True); D.end_utt()
    s = [z for z in D.seg() if not z.word.startswith(('<', '['))] if D.hyp() else []
    if len(s) != len(x): print('kalimat', i, 'tidak terbaca pocketsphinx', len(s), len(x)); continue
    for k, z in zip(x, s): B.append((k['a'] - q['mulai'] - z.start_frame / 100, k['k'], k['a'], round(q['mulai'] + z.start_frame / 100, 2)))
e = np.array([b[0] for b in B]); print(f'{len(B)} dari {len(KT)} kata dibandingkan; selisih awal kata: tengah {np.median(abs(e)) * 1e3:.0f} md, 90% di bawah {np.percentile(abs(e), 90) * 1e3:.0f} md, arah rata-rata {e.mean() * 1e3:+.0f} md')
print('paling beda (kata, berkas, pocketsphinx):', [b[1:] for b in sorted(B, key=lambda b: -abs(b[0]))[:8]])
random.seed(4); C = [k for k in KT if len(bersih(k['k'])) > 4]; b = 0; U = random.sample(C, min(24, len(C))); salah = []
for k in U:
    P = [bersih(k['k'])] + random.sample([w for w in {bersih(c['k']) for c in C} if w != bersih(k['k'])], 5); random.shuffle(P)
    D.add_jsgf_string('p', '#JSGF V1.0; grammar p; public <p> = ' + ' | '.join(P) + ';'); D.activate_search('p')
    g = np.concatenate([np.zeros(3200, np.int16), I[int((k['a'] - .03) * 16000):int((k['b'] + .03) * 16000)], np.zeros(3200, np.int16)]); D.start_utt(); D.process_raw(g.tobytes(), full_utt=True); D.end_utt()
    h = D.hyp(); ok = h and h.hypstr == bersih(k['k']); b += bool(ok); ok or salah.append((k['k'], h and h.hypstr))
print(f'guntingan kata yang dikenali: {b} dari {len(U)}; meleset: {salah}')
