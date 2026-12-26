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
