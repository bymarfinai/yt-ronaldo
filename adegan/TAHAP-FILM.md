# Tahap membuat film short (dari user, 26 Des 2026, WAJIB)

Sama dengan seri perang. Dimulai kalau naskahnya sudah disetujui user; tahap 3 ke atas menunggu asetnya disetujui.

**Gaya: HIS** (ditegaskan user 26 Des 2026). Ada narator, kamera bergerak, bidikan dramatis, menurut `GAYA-HIS.md`. Bukan gaya FDOR.

| # | Tahap | Selesai kalau |
|---|---|---|
| 1 | Naskah, suara narator, dan waktu per kata | tiap kata punya detik mulai dan selesai, dicocokkan ke rekamannya |
| 2 | Papan cerita: tiap kalimat gambarnya apa dan kameranya bagaimana | tiap kalimat punya bidikan, gerak kamera, orang dan kerjaannya, suasana; **user setuju** |
| 3 | Siapkan tokoh dan geraknya | tokoh dan gerak ada, tidak ada yang tembus, geraknya versi terbaru |
| 4 | Bangun adegan mengikuti waktu suara | pergantian gambar jatuh di kata yang tepat |
| 5 | Potret tiap adegan, cek, benerin, diulang sampai rapi | daftar cek `CATATAN-USER.md` lulus semua |
| 6 | Efek suara (dan musik), buatan sendiri | mendukung suasana, tidak menutupi narator |
| 7 | Cek otomatis, pratinjau HTML ke user, **baru render MP4 kalau user setuju** | user bilang setuju |

- Suara: `python3 adegan/suara-short.py haaland FOLDER_MODEL`, kalimatnya di `kalimat-short.json` (Kokoro `am_michael`, 1,1). Model `kokoro-v1.0.onnx` dan `voices-v1.0.bin` dari rilis GitHub `thewh1teagle/kokoro-onnx` (`model-files-v1.0`), disimpan sebagai `k.onnx` dan `voices.bin` di luar repo. ElevenLabs hanya dengan izin user.
- Kalau naskah berubah: ubah `NASKAH-*.md` dan `kalimat-short.json` bersamaan, lalu ulangi tahap 1.
- Fakta yang bisa basi dicek ulang sebelum tahap 7.
- Waktu per kata: `kata-<nama>.json`, ditulis otomatis oleh `suara-short.py` dari hitungan Kokoro sendiri (butuh `pip install onnx`). Diperiksa dengan `cek-kata.py`: 205 kata Haaland dan 204 kata Pochettino, selisih tengah ke alat pembanding 37 dan 42 milidetik, 24 dari 24 guntingan kata dikenali.
- Papan cerita: ubah `papan-<nama>.json`, lalu `ASET=folder_branch_aset node adegan/papan.cjs adegan/papan-haaland.json folder_sketsa hull,sidang,papanMeja,papanStadion` dan `python3 adegan/papan-halaman.py haaland folder_sketsa dist/adegan/papan-haaland "One Verdict"`. Selama aset belum disetujui, `ASET` menunjuk salinan branch `claude/aset-short`.
- Videonya tegak 9:16; bidikan di `uji-hull.js` dan `uji-sidang.js` dibuat mendatar, jadi kameranya memakai angka di `papan-haaland.json`.

| Status 26 Des 2026 | Tahap 1 | Tahap 2 |
|---|---|---|
| Haaland | selesai | **disetujui user** (26 Des 2026) |
| Pochettino | suara dan waktu per kata selesai | belum |

- Tahap 3 sampai 5 Haaland (26 Des 2026): bidikan 1, 2, dan 9 sampai 16 (laga Hull, asetnya disetujui user) sudah bergerak, **menunggu pendapat user**. Empat belas bidikan lain menunggu asetnya disetujui.
- Bidikan bergerak: isi `film-haaland.json`, cek dulu dengan `ASET=folder_aset POTRET=4 node adegan/film.cjs haaland folder`, lalu tanpa `POTRET` untuk gerak penuh (belasan menit), lalu `python3 adegan/papan-halaman.py haaland folder_sketsa dist/adegan/papan-haaland "One Verdict" folder_gerak`.
