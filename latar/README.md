# Latar cerita, cuaca, dan alat penjelas

**Sudah disetujui user** (25 Des 2026), belum dipasang di episode. Efek yang juga ada di `vfx/` (rumput, debu, keringat, konfeti, asap suar, kembang api) memakai versi `vfx/`; dari sini hujan, salju, kabut, dan selimut. Gambar: `pratinjau/tempat-karier.jpg`, `kampung.jpg`, `efek.jpg`, `penjelas.jpg`.
Melengkapi `tempat/` (kisah Ronaldo) dengan tempat yang bisa dipakai pemain mana pun. Cara merakitnya sama: `YTTempat`.

| Kelompok | Berkas | Isi |
|---|---|---|
| Tempat karier | `tempat-dalam.js`, `tempat-luar.js` | `ruang-kontrak`, `kamar-hotel`, `dalam-bus`, `dalam-pesawat`, `pusat-latihan`, `rumah-mewah`, `futsal`, `nobar-warung`, `pawai-juara` |
| Kampung halaman | `tempat-kampung.js` | `gang-indonesia`, `rosario-jalan`, `rosario-lapangan`, `brasil-bukit`, `senegal-pantai`, `inggris-bata` |
| Cuaca dan efek | `efek.js` | hujan, salju, kabut, lumpur, rumput, debu, keringat, konfeti, asap suar, kembang api; `selimut` (salju menumpuk, permukaan basah) |
| Alat penjelas | `penjelas.js`, `peta-dunia.js` | garis arah, lingkaran, daerah, papan taktik 3D, peta karier, angka; tempat jadinya `garis-umpan`, `papan-taktik`, `peta-karier`, `banding-angka` |
| Foto | `foto-latar.js` | latar untuk `tools/forma/foto-karakter.cjs` |
| Orang | `orang-latar.js`, `orang-kampung.json` | penempatan dan pose; 18 anak dan warga baru |

Cara memanggil dan pilihannya ditulis di atas tiap berkas. Semua gerak dihitung dari detik video, jadi hasil render selalu sama.

## Alat
```
python3 npc/alat/racik-npc.py latar/orang-kampung.json dist/latar/orang <ID…>          # warga kampung (tidak di-commit)
node latar/potret-latar.cjs keluar.jpg <tempat> [pandangan|semua] [lebar]              # KOLOM, DETIK, EFEK, SELIMUT, MENDUNG, VIDEO, …
node latar/lembar.cjs karier|efek|kampung|penjelas|baju keluar.jpg                     # lembar berlabel
```

## Yang harus diketahui
- **Tidak boleh ada yang tembus** (permintaan user). Setelah mengubah tempat, orang, atau posenya: `node kampung/cek-tembus.cjs <kunci>` untuk satu tempat, `node kampung/cek-tembus.cjs lama` untuk ke-15 tempat di sini dan 8 adegan Ronaldo. Keluarannya harus "bersih" (25 Des 2026: ke-23-nya bersih). Setelah itu tetap lihat potret dekatnya, karena pengecek tidak tahu pose yang janggal atau kepala yang menutupi kamera.
- Orang duduk: `{ duduk: .41, maju: .34, lantai: .24 }` (sesuaikan `duduk` dengan tinggi dudukan + 4 cm). Tanpa `maju` dan `lantai` badannya masuk ke kursi. Mencari pose yang bersih: `CARI='{"i":[0],"y":[0.4,0.45],"maju":[0.34],"lantai":0.24,"d":[-0.1,0,0.1]}' node kampung/cek-tembus.cjs <kunci>`.
- Rumah deret: `X.gedung(…, { samping: false })`, atap dan lisnya tidak menjulur ke rumah sebelah.
- `ry` gawang = arah mulutnya; jaringnya di belakang. Gerak `giring`, `oper`, dan `timang` membawa bola sendiri, jadi jangan menaruh bola kedua.
- Angka dan kota di alat penjelas adalah isian naskah: cek dulu sumbernya, jangan dikarang.
- Orang harus cocok dengan ceritanya. `MESSI-kampung` dan `MESSI-klub` adalah Messi kecil racikan; mukanya perkiraan, bukan dari foto masa kecil.
- Bayangan panggung diam, jadi butiran cuaca tidak menjatuhkan bayangan. Berat satu tempat 0,2 sampai 0,92 juta segitiga; belum diukur di HP.

## Fakta dan perkiraan (dibaca 25 Des 2026)
| Tempat | Dari sumber | Perkiraan |
|---|---|---|
| Rosario, jalan | Rumah masa kecil Messi di jalan Estado de Israel, sederhana, dua lantai; jarang ada rumah lebih tinggi; jalan sempit; trotoar biru-putih dan mural (keadaan **sekarang**, bukan waktu Messi kecil) ([NBC](https://www.nbcsports.com/soccer/news/messis-hometown-offers-emotional-trip-to-his-childhood), [NPR](https://www.npr.org/2026/08/04/nx-s1-5915787/lionel-messis-rosario-argentina), [Al Jazeera](https://www.aljazeera.com/sports/2022/11/9/in-the-neighbourhood-of-argentinian-star-footballer-messi)) | Bentuk tiap rumah, pohon, mobil |
| Rosario, lapangan | Klub pertama Abanderado Grandoli; nenek Celia yang mengantar; tanah berdebu di dekat blok apartemen ([Al Jazeera](https://www.aljazeera.com/features/2011/7/7/lionel-messis-first-football-club), [WTOP](https://wtop.com/world/2026/05/from-grandoli-to-the-world-cup-the-neighborhood-club-where-messis-journey-started/), [El Gráfico](https://www.elgrafico.com.ar/articulo/1088/2928/vida-y-obra-de-lionel-messi)) | Warna baju, letak gedung, pagar, bangku |
| Brasil, bukit | Umum, bukan satu kampung: bata di rangka beton, dibangun ke atas, celah sempit, atap datar dipakai bersama ([ArchDaily](https://www.archdaily.com/531253/case-study-the-unspoken-rules-of-favela-construction/), [Al Jazeera](https://www.aljazeera.com/amp/video/rebel-architecture/2014/9/23/rocinha-the-pedreiro-and-the-master-planner)) | Tangki biru, tangga berwarna, lapangan semen, teluk |
| Senegal, pantai | Umum, bukan satu kampung: bola kampung di pasir dan tanah berpuing ([Africanews 2022](https://www.africanews.com/2022/11/25/on-rubble-pitches-senegalese-youngsters-dream-big/), [Africanews 2023](https://www.africanews.com/2023/07/20/senegal-young-football-lovers-flock-to-artificial-turfs)) | Rumah, perahu bercat, angkutan |
| Inggris utara | Umum, bukan satu kota: rumah bata berderet, atap batu sabak, pabrik bata besar ([Historic England](https://historicengland.org.uk/local/locations/rochdale/), [Victorian Web](https://www.victorianweb.org/victorian/art/architecture/lockwood/8.html)) | Jalan batu, letak cerobong, warna pintu |
| Gang Indonesia | Tidak meniru tempat tertentu dan tidak diriset | Semuanya |
| Peta karier | Garis pantai Natural Earth 1:50 juta (domain publik); klub Ronaldo: Sporting, Man United, Real Madrid, Juventus, Man United, Al Nassr ([Gulf News](https://gulfnews.com/photos/sports-photos/a-club-by-club-look-at-cristiano-ronaldos-glittering-career-1.1672913379708)) | Tinggi gunung, warna daratan |
| Perbandingan angka | Ballon d'Or 2026 dimenangi Harry Kane ([ESPN](https://www.espn.com/soccer/story/_/id/50259091/2026-ballon-dor-live-updates-winners-results-reaction)) | Jumlah Messi 8 dan Ronaldo 5 ditulis dari pengetahuan umum; **cek lagi sebelum dipakai di naskah** |
