# YT Bola: baca ini dulu

Repo cerita bola 3D, dipindah dari `YT-Perang/bola/` (24 Des 2026, permintaan user). Berlaku untuk semua asisten. Jawab user dalam bahasa Indonesia santai.

## Mulai dari mana
- Karakter: `bola/README.md` (data pemain, jersey, gerak) dan bagian "Racik karakter" di bawah.
- Folder `engine/`, `tools/tripo/`, `assets/` adalah salinan dari YT-Perang yang dibutuhkan alat bola. Perubahan di sini tidak kembali ke sana.
- Hasil kerja ada di `dist/` dan **tidak di-commit** (550 tokoh ±2 GB). Yang disimpan resepnya; tokohnya diracik ulang kapan saja.

## Racik karakter (tanpa Tripo)
```
pip install numpy scipy pillow scikit-image
node bola/alat/resep.cjs dist/bola/resep.json
python3 bola/alat/pahat/racik.py dist/bola/resep.json dist/bola/tokoh IDN-jay-idzes ARG-lionel-messi@anak      # atau: semua
node bola/lembar-tokoh.cjs dist/bola/cek.jpg muka dist/bola/tokoh/IDN-jay-idzes.glb                              # muka | badan | tim
node bola/galeri-tokoh.cjs dist/bola/resep.json dist/bola/tokoh dist/bola/galeri/index.html
```
- Umur: `@anak` (±9 th), `@remaja` (±15), `@muda` (±20), tanpa akhiran = sekarang. Tinggi badan ada di `extras.tokoh.skala` dalam GLB; adegan yang memasangnya. Rambut masa muda yang berbeda dari sekarang: tabel `DULU` di `racik.py` (perkiraan).
- Data ciri tiap pemain: `bola/pemain.js`. Muka yang disesuaikan dengan gambar kiriman user: `bola/alat/acuan.json` (menimpa data ciri). Gambar acuannya sendiri tidak disimpan di repo.
- **Muka 1:1 dari gambar user** (24 pemain timnas): `python3 bola/alat/pahat/ambil-acuan.py lembar.webp bola/alat/acuan id1 … id12` memotong lembar 2 × 6 muka menjadi satu PNG per pemain (folder `bola/alat/acuan/` tidak di-commit). Kalau PNG pemain ada, `racik.py` otomatis memakai `acuan.py`: kontur kepala, rambut, alis, mulut, dan warna muka diambil dari gambar itu. Kalau tidak ada, pemain dibuat dari resep biasa dan **hasilnya kurang mirip**, jadi minta gambarnya lagi ke user. Baru berlaku untuk umur sekarang.
- Semua tokoh memakai rangka dan badan yang sama dengan `bola/tokoh/ronaldo.glb`, jadi gerak yang sudah ada langsung cocok. 15 gerak sudah diuji di badan anak (Messi) dan lolos gerbang `bola/alat/panggang.cjs`.
- `bola/tokoh/ronaldo.glb` dan `messi.glb` adalah pahatan khusus dan tetap dipakai sebagai versi utama kedua pemain itu.

## Status
- Gerak Ronaldo (24) disetujui user. Muka Messi dinilai mirip; geraknya belum disetujui.
- Karakter racikan (550 pemain, 24 di antaranya mengikuti gambar user) dan versi umur: **belum disetujui user**. Muka 1:1 timnas: 15 gerak lulus uji di Pratama Arhan. Setelah disetujui, simpan GLB ke-24 pemain di repo.
- Istilah: "umpan" untuk umpan jauh, silang, lambung, terobosan; bola pendek disebut "oper" (koreksi user).

## Aturan tetap
- Tanpa Tripo untuk karakter baru (keputusan user). Tanya dulu sebelum memakai kredit ElevenLabs.
- Selalu tunjukkan gambar dan tunggu persetujuan sebelum dipasang ke episode.
- Tidak ada bagian tokoh yang menembus benda, badan, atau tanah.
- Tanpa logo, lambang, sponsor, atau merek. Tokoh adalah karikatur yang sopan; foto asli orang tidak diedit dan tidak disimpan di repo.
- Repo publik: tidak ada key, data pribadi, kode CozyClay/Baku, atau isi skill motion-format.
