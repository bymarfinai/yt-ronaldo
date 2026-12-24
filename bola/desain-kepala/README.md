# Pustaka desain kepala pemain bola

Referensi visual kepala karakter 3D kartun bergaya clay-toy, untuk produksi pemain di proyek YT Ronaldo. Gambar asli hasil generasi dipertahankan, bukan model GLB atau render rotasi 3D yang presisi.

## Katalog

24 lembar PNG, 1920 × 1080, total 90 pemain pada 8 batch. Nama di bawah kepala dan urutan pemain sama untuk ketiga tampak.

| Batch | Pemain | Depan | Samping (profil kiri) | Belakang |
|---|---:|---|---|---|
| Timnas Indonesia — Batch 01 | 12 | [Depan](timnas-indonesia/batch-01/depan.png) | [Samping](timnas-indonesia/batch-01/samping.png) | [Belakang](timnas-indonesia/batch-01/belakang.png) |
| Timnas Indonesia — Batch 02 | 12 | [Depan](timnas-indonesia/batch-02/depan.png) | [Samping](timnas-indonesia/batch-02/samping.png) | [Belakang](timnas-indonesia/batch-02/belakang.png) |
| Arsenal | 11 | [Depan](liga-inggris/2026-27/arsenal/depan.png) | [Samping](liga-inggris/2026-27/arsenal/samping.png) | [Belakang](liga-inggris/2026-27/arsenal/belakang.png) |
| Chelsea | 11 | [Depan](liga-inggris/2026-27/chelsea/depan.png) | [Samping](liga-inggris/2026-27/chelsea/samping.png) | [Belakang](liga-inggris/2026-27/chelsea/belakang.png) |
| Liverpool | 11 | [Depan](liga-inggris/2026-27/liverpool/depan.png) | [Samping](liga-inggris/2026-27/liverpool/samping.png) | [Belakang](liga-inggris/2026-27/liverpool/belakang.png) |
| Manchester City | 11 | [Depan](liga-inggris/2026-27/manchester-city/depan.png) | [Samping](liga-inggris/2026-27/manchester-city/samping.png) | [Belakang](liga-inggris/2026-27/manchester-city/belakang.png) |
| Manchester United | 11 | [Depan](liga-inggris/2026-27/manchester-united/depan.png) | [Samping](liga-inggris/2026-27/manchester-united/samping.png) | [Belakang](liga-inggris/2026-27/manchester-united/belakang.png) |
| Tottenham Hotspur | 11 | [Depan](liga-inggris/2026-27/tottenham-hotspur/depan.png) | [Samping](liga-inggris/2026-27/tottenham-hotspur/samping.png) | [Belakang](liga-inggris/2026-27/tottenham-hotspur/belakang.png) |

Timnas Indonesia: dua lembar depan menggunakan latar abu-abu terang dari hasil awal; semua lembar samping dan belakang serta seluruh lembar Liga Inggris menggunakan latar hijau. Starting XI Liga Inggris merupakan pilihan referensi musim 2026/27, bukan susunan resmi satu pertandingan.

## Standar batch berikutnya

- Kepala saja, tetap dalam lembar berkelompok (11–12 pemain), tanpa dipisah per pemain.
- Tiga PNG 1920 × 1080 per folder: `depan.png`, `samping.png`, `belakang.png`.
- Latar hijau polos, pencahayaan merata, gaya dan skala kepala konsisten, nama di bawah tiap kepala.
- Pertahankan susunan grid, urutan, nama, rambut dan bentuk wajah pada tiga tampak; samping menghadap kiri.
- Tambah folder baru sesuai timnas/kompetisi/musim/klub/batch, jangan timpa gambar lama tanpa persetujuan.
- Perbarui tabel katalog dan `index.json` pada commit yang sama. Jika suatu tim membutuhkan lebih dari satu batch, gunakan subfolder `batch-01`, `batch-02`, dan seterusnya.
- Ini referensi generatif visual; cek konsistensi antartampak sebelum dipakai untuk pemodelan 3D.

Batch awal dibuat 24 Desember 2026.
