"""Bunyi latar dari resep suasana (resep/suasana.js) untuk adegan/skor.py.
     from resep.suasana import latar      # atau: sys.path.insert(0, 'resep'); import suasana
     latar(L, 'hujan-stadion', [(0, 0), (8, 0), (9, -90)], riuh=riuh)      # L = Lapis di skor.py; kunci = [(detik, tambahan dB)], -90 = hening
   'riuh' bukan berkas: dipanggil lewat fungsi riuh(L, kunci) milik skor.py. Bunyi lain dibaca dari dist/adegan/bunyi/<nama>.mp3."""
import json, os, subprocess

_DI = os.path.dirname(os.path.abspath(__file__))
_SIMPAN = {}

def resep(nama=None):
    if not _SIMPAN:
        _SIMPAN.update(json.loads(subprocess.run(['node', os.path.join(_DI, 'suasana.js'), 'json'], capture_output=True, check=True, text=True).stdout))
    return _SIMPAN if nama is None else _SIMPAN[nama]

def bunyi(nama):
    return [tuple(b) for b in resep(nama).get('bunyi') or []]

def latar(L, nama, kunci=((0, 0),), riuh=None):
    for n, db, pan in bunyi(nama):
        k = [(t, d + db if d > -90 else -90) for t, d in kunci]
        if n == 'riuh':
            if riuh: riuh(L, k)
        else:
            L.alas(n, k, pan)

if __name__ == '__main__':
    for k, r in resep().items(): print(f"{k:14s} {r['nama']:26s} bunyi: {', '.join(f'{n} {d} dB' for n, d, _ in r.get('bunyi') or []) or '-'}")
