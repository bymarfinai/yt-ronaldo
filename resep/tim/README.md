# Tim karangan

Skuad karangan yang bisa dipakai lagi sebagai lawan mana pun dan tinggal ganti kaus: 14 pemain dan 1 pelatih berjas yang tidak menyerupai siapa pun, 8 tim karangan dengan kaus kandang dan tandang, plus resep kostum untuk klub sungguhan. **Disetujui user 27 Des 2026.**

## Isi
- `orang.json`: 15 orang (`nama`, `posisi`, `nomor`, ciri muka). Enam di antaranya dari tim Hull di cabang `claude/film-short` dengan id netral (`KARANGAN-kiper`, `-bek-a`, `-bek-b`, `-tengah`, `-sayap`, `-depan`). Sisanya ciri baru: `-bek-c`, `-bek-d`, `-tengah-b`, `-tengah-c`, `-sayap-b`; cadangan `-kiper-b`, `-bek-e`, `-depan-b`; pelatih `KARANGAN-pelatih` (jas biru tua, dasi merah marun).
- `tim.js` (global `YTTimKarangan`): Norhaven FC, Port Alvar, Kingsmere United, Redhaven Town, Eastvale Athletic, Silverford City, Marrowby Rovers, Halden Albion. Namanya karangan, tanpa lambang, sponsor, atau logo.
- `racik.cjs`: meracik GLB ke `dist/resep/tim/` (tidak di-commit). Pelatih dibuat lewat `rambut-jas.py` lalu `bola/alat/pahat/jas.py`. Tanpa langkah ini rambutnya ikut berwarna jas, karena tokoh tanpa gambar acuan menaruh warna rambut di petak tekstur yang sama dengan petak warna jas.
- `uji-tim.js` + `pratinjau.cjs` → `tim.jpg`: skuad yang sama dengan tiga kaus berbeda, dilihat dari jauh, dari depan, dan dari belakang. Jarak antar-tulang dan tinggi kaki dicek dengan angka.

## Pakai
```
node resep/tim/racik.cjs                       # semua, atau: node resep/tim/racik.cjs KARANGAN-bek-a
node bola/putar360.cjs cek.jpg dist/resep/tim/*.glb
node resep/tim/pratinjau.cjs resep/tim/tim.jpg "Norhaven FC" "Port Alvar:tandang" Arsenal
```
Di adegan, muat `resep/tim/tim.js` setelah `bola/tim.js`, isi daftar orangnya, lalu pasang kaus saat memuat aktor:
```js
YTTimKarangan.isi(orangJson);                                            // di Node otomatis
P.aktor('dist/resep/tim/KARANGAN-bek-a.glb', { resep: YTTimKarangan.resep('KARANGAN-bek-a', 'Port Alvar', 4, { tandang: true }) });
YTTimKarangan.resep('KARANGAN-kiper', 'Arsenal', 1)                        // klub dari bola/klub.js atau kode timnas, lewat YTBola.baju
YTTimKarangan.skuad()                                                    // 14 id pemain, tanpa pelatih
```
Pelatih dimuat tanpa `resep`, lalu dipasangi `YTJasAngin.pasang(T, A.U.G)` dan `kain.waktu(t)` tiap frame (contoh di `uji-tim.js`). Satu GLB hanya bisa memakai satu kaus, jadi dua tim di satu adegan perlu dua salinan aktor.

## Uji gerak (27 Des 2026)
25 gerak bola diuji di ke-15 orang dengan `bola/alat/panggang.cjs`: **360 dari 375 lulus**. Ke-15 yang gagal adalah gerak yang sama, `tepisMistar` (kiper menepis lewat mistar): sesudah ditepis, bola menyerempet rambut 0,9 sampai 8,6 cm (dua kiper: 1,1 dan 1,2 cm, batasnya 0,5 cm). Jadi jangan pakai `tepisMistar` untuk tim ini; pakai `terbang`, `terbangBawah`, `terbangTangkap`, `tinju`, `tangkap`, atau `selamatkan`. Pemain asli juga bisa kena (Saka 5,8 cm; Ronaldo dan Donnarumma lulus), jadi yang perlu dibetulkan geraknya, di `bola/alat/adegan-bola.js`.
Gambarnya `gerak.jpg` (`CERITA=gerakTim node resep/pratinjau.cjs resep/tim/gerak.jpg semua 230`, sebagian: `PEGANG=lari,sundul`). Gambar itu memakai gerak panggangan Ronaldo, jadi bola sundulan sedikit masuk ke rambut afro `KARANGAN-tengah-c`; untuk adegan sundulan dekat, panggang geraknya khusus untuk orang itu.
