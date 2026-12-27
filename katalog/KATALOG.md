# Daftar pusat aset

Dibuat otomatis oleh `katalog/katalog.cjs` (isi sampai 2026-12-27), dari 8 cabang: `main` eaa4615, `claude/aset-short` 975ce7f, `claude/beautiful-franklin-lxpdif` 8bd5b5f, `claude/bola-aset` 18543ad, `claude/bola-interior` eaa4615, `claude/bola-karakter` 4e65f9e, `claude/film-short` fc050c0, `claude/gerak-harian` efb4156. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.

**Cari dulu sebelum membuat apa pun** (Indonesia atau Inggris, ikut mencari di semua cabang):
```
node katalog/katalog.cjs cari ruang pers
node katalog/katalog.cjs cari pegang hp
node katalog/katalog.cjs cek          # usul perapihan
```

Kolom **Nama** untuk dibaca dan dicari (diatur di `katalog/nama.json`); kolom **Kunci** yang ditulis di kode.

| Jenis | Di main | Hanya di cabang |
|---|---|---|
| [Tempat](#tempat) | 41 | 11 |
| [Ruang di dalam stadion](#ruang-di-dalam-stadion) | 20 | 0 |
| [Benda 3D (GLB)](#benda-3d-glb) | 129 | 0 |
| [Benda bergerak buatan adegan](#benda-bergerak-buatan-adegan) | 0 | 16 |
| [Perabot dan kamar rumah](#perabot-dan-kamar-rumah) | 73 | 0 |
| [Foto untuk bingkai dan layar](#foto-untuk-bingkai-dan-layar) | 16 | 0 |
| [Gerak](#gerak) | 132 | 28 |
| [Tokoh](#tokoh) | 566 | 0 |
| [Orang karangan (NPC, keluarga, warga, pemain karangan)](#orang-karangan-npc-keluarga-warga-pemain-karangan) | 88 | 27 |
| [Stadion](#stadion) | 235 | 0 |
| [Resep suasana (cahaya, cuaca, warna, bunyi)](#resep-suasana-cahaya-cuaca-warna-bunyi) | 15 | 0 |
| [Resep gerak kamera dan pola adegan](#resep-gerak-kamera-dan-pola-adegan) | 21 | 0 |
| [Pose memegang benda](#pose-memegang-benda) | 11 | 0 |
| [Pose tangan orang di tempat cerita](#pose-tangan-orang-di-tempat-cerita) | 10 | 0 |
| [Gaya tulisan di layar](#gaya-tulisan-di-layar) | 10 | 0 |
| [Efek (VFX)](#efek-vfx) | 84 | 0 |
| [Jurus](#jurus) | 40 | 0 |
| [Transisi layar](#transisi-layar) | 6 | 0 |
| [Pohon fraktal](#pohon-fraktal) | 8 | 0 |
| [Tekstur (bahan permukaan)](#tekstur-bahan-permukaan) | 65 | 2 |
| [Suara: musik, bunyi, dan alat musik](#suara-musik-bunyi-dan-alat-musik) | 32 | 3 |
| [Raut muka](#raut-muka) | 17 | 0 |
| [Cetakan bidikan kamera](#cetakan-bidikan-kamera) | 11 | 0 |
| [Baju di luar laga](#baju-di-luar-laga) | 7 | 0 |
| [Kaus klub](#kaus-klub) | 191 | 0 |
| [Kain dan benda ikut angin](#kain-dan-benda-ikut-angin) | 16 | 0 |
| [Alat adegan](#alat-adegan) | 127 | 19 |
| [Adegan contoh (uji)](#adegan-contoh-uji) | 5 | 9 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung, jadi sesi yang mulai dari main tidak melihatnya. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
| alat | Alat adegan pertandingan | `alat-laga.js` | `adegan/alat-laga.js` | claude/aset-short |
| alat | Halaman papan cerita yang bisa diputar | `papan-halaman.py` | `adegan/papan-halaman.py` | claude/film-short |
| alat | Kumpulan benda hotel Paris | `benda-paris.js` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| alat | Kumpulan benda kantor dan cerita | `benda-short.js` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| alat | Kumpulan tanah becek dan air | `alam-short.js` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| alat | Kumpulan tempat Paris 2001 | `tempat-paris.js` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| alat | Kumpulan tempat short Endrick | `tempat-endrick.js` | `adegan/tempat-endrick.js` | claude/aset-short |
| alat | Kumpulan tempat short Haaland | `tempat-short.js` | `adegan/tempat-short.js` | claude/aset-short, claude/film-short |
| alat | Pemotret benda dari beberapa arah | `potret-benda.cjs` | `adegan/potret-benda.cjs` | claude/aset-short, claude/film-short |
| alat | Pengecek tembus sepanjang adegan | `cek-tabrak.js` | `adegan/cek-tabrak.js` | claude/aset-short, claude/film-short |
| alat | Pengecek waktu tiap kata narator | `cek-kata.py` | `adegan/cek-kata.py` | claude/film-short |
| alat | Penggambar papan cerita | `papan.cjs` | `adegan/papan.cjs` | claude/film-short |
| alat | Peracik pemain Hull karangan | `racik-hull.cjs` | `adegan/racik-hull.cjs` | claude/aset-short, claude/film-short |
| alat | Peracik tokoh Paris 2001 | `racik-paris.cjs` | `adegan/racik-paris.cjs` | claude/aset-short, claude/film-short |
| alat | Peracik versi muda dari tokoh | `racik-dulu.py` | `adegan/racik-dulu.py` | claude/aset-short, claude/film-short |
| alat | Perekam bidikan bergerak jadi lembar gambar | `film.cjs` | `adegan/film.cjs` | claude/film-short |
| alat | Pintu besi yang membuka dan menutup | `pintu-endrick.js` | `adegan/pintu-endrick.js` | claude/aset-short |
| alat | Resep pemain Hull karangan | `resep-hull.js` | `adegan/resep-hull.js` | claude/aset-short, claude/film-short |
| alat | Sketsa papan cerita Haaland | `papan-haaland.js` | `adegan/papan-haaland.js` | claude/film-short |
| benda bergerak | Cangkir, teko, dan keranjang roti | `benda-paris.js:cangkir` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | Koper dan tas jinjing | `benda-paris.js:koper` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | Koran terbuka | `benda-paris.js:koran` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | Kunci kamar hotel | `benda-paris.js:kunci` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | Payung buka-tutup | `benda-paris.js:payung` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | Amplop bersegel | `benda-short.js:amplop` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Jam meja | `benda-short.js:jam` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Kalender sobek | `benda-short.js:kalender` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Kaus di gantungan | `benda-short.js:kaus` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Papan klasemen | `benda-short.js:klasemen` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Tumpukan map berkas | `benda-short.js:berkas` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Air kali mengalir | `alam-short.js:kali` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Genangan air yang memantul | `alam-short.js:genangan` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Jejak sepatu di tanah | `alam-short.js:jejak` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Pembaca langkah kaki untuk jejak | `alam-short.js:langkah` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | Tanah becek yang bisa berubah bentuk | `alam-short.js:medan` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| gerak | Berdiri mengambil HP dari saku | `rogoh_saku_hp` | `assets/gerak/harian/rogoh_saku_hp.json` | claude/gerak-harian |
| gerak | Duduk bercerita dengan dua tangan | `duduk_bercerita` | `assets/gerak/harian/duduk_bercerita.json` | claude/gerak-harian |
| gerak | Duduk bercerita lalu mendadak diam | `cerita_gantung` | `assets/gerak/harian/cerita_gantung.json` | claude/gerak-harian |
| gerak | Duduk bertopang dagu, bosan | `duduk_topang_dagu` | `assets/gerak/harian/duduk_topang_dagu.json` | claude/gerak-harian |
| gerak | Duduk di tepi kasur berpikir | `duduk_tepi_mikir` | `assets/gerak/harian/duduk_tepi_mikir.json` | claude/gerak-harian |
| gerak | Duduk di tepi kasur melihat HP | `duduk_tepi_hp` | `assets/gerak/harian/duduk_tepi_hp.json` | claude/gerak-harian |
| gerak | Duduk gugup memutar cangkir | `duduk_gugup` | `assets/gerak/harian/duduk_gugup.json` | claude/gerak-harian |
| gerak | Duduk lalu menoleh tajam | `duduk_menoleh` | `assets/gerak/harian/duduk_menoleh.json` | claude/gerak-harian |
| gerak | Duduk mengaduk kopi | `aduk_kopi_duduk` | `assets/gerak/harian/aduk_kopi_duduk.json` | claude/gerak-harian |
| gerak | Duduk mengangkat tangan | `duduk_angkat_tangan` | `assets/gerak/harian/duduk_angkat_tangan.json` | claude/gerak-harian |
| gerak | Duduk mengetik | `ketik_hidup_duduk` | `assets/gerak/harian/ketik_hidup_duduk.json` | claude/gerak-harian |
| gerak | Duduk menulis dengan pena | `menulis_pena` | `assets/gerak/harian/menulis_pena.json` | claude/gerak-harian |
| gerak | Duduk merogoh saku | `rogoh_saku_duduk` | `assets/gerak/harian/rogoh_saku_duduk.json` | claude/gerak-harian |
| gerak | Duduk minum dari gelas | `minum_duduk` | `assets/gerak/harian/minum_duduk.json` | claude/gerak-harian |
| gerak | Duduk terpaku menatap cangkir | `duduk_dejavu` | `assets/gerak/harian/duduk_dejavu.json` | claude/gerak-harian |
| gerak | Duduk tertawa terbahak | `duduk_tertawa` | `assets/gerak/harian/duduk_tertawa.json` | claude/gerak-harian |
| gerak | Duduk tertidur lalu tersentak | `duduk_terangguk` | `assets/gerak/harian/duduk_terangguk.json` | claude/gerak-harian |
| gerak | Jabat tangan (dua orang) | `jabat_tangan` | `assets/gerak/harian/jabat_tangan.json` | claude/gerak-harian |
| gerak | Jalan menarik koper | `tarik_koper` | `assets/gerak/harian/tarik_koper.json` | claude/gerak-harian |
| gerak | Jalan sambil melihat HP | `jalan_lihat_hp` | `assets/gerak/harian/jalan_lihat_hp.json` | claude/gerak-harian |
| gerak | Membuka tas dan memeriksa isinya | `buka_tas_periksa` | `assets/gerak/harian/buka_tas_periksa.json` | claude/gerak-harian |
| gerak | Menerima kartu nama | `terima_kartu` | `assets/gerak/harian/terima_kartu.json` | claude/gerak-harian |
| gerak | Mengangkat bahu | `angkat_bahu` | `assets/gerak/harian/angkat_bahu.json` | claude/gerak-harian |
| gerak | Menyodorkan kartu nama | `sodorkan_kartu` | `assets/gerak/harian/sodorkan_kartu.json` | claude/gerak-harian |
| gerak | Pelayan meletakkan cangkir | `letakkan_cangkir` | `assets/gerak/harian/letakkan_cangkir.json` | claude/gerak-harian |
| gerak | Selonjor di kasur main HP | `selonjor_main_hp` | `assets/gerak/harian/selonjor_main_hp.json` | claude/gerak-harian |
| gerak | Tersentak tegak dari selonjor | `kaget_tegak` | `assets/gerak/harian/kaget_tegak.json` | claude/gerak-harian |
| gerak | Tidur bersandar di kasur | `tidur_bersandar` | `assets/gerak/harian/tidur_bersandar.json` | claude/gerak-harian |
| orang | Anggota sidang, kanan | `SIDANG-kanan` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Anggota sidang, kiri | `SIDANG-kiri` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Arteta remaja (2001) | `PARIS-mikel@remaja` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Ketua sidang | `SIDANG-ketua` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Orang kantor menelepon di pintu | `KANTOR-telepon` | `adegan/orang-kontrak.json` | claude/aset-short, claude/film-short |
| orang | Pelayan sarapan hotel | `HOTEL-pelayan` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Pemain baru karangan di hotel A | `PARIS-baru-a` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Pemain baru karangan di hotel B | `PARIS-baru-b` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Pemain baru karangan di hotel C | `PARIS-baru-c` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Pemain Hull karangan, bek A | `HULL-bek-a` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Pemain Hull karangan, bek B | `HULL-bek-b` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Pemain Hull karangan, gelandang | `HULL-tengah` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Pemain Hull karangan, kiper | `HULL-kiper` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Pemain Hull karangan, penyerang | `HULL-depan` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Pemain Hull karangan, sayap | `HULL-sayap` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Pengacara klub A | `SIDANG-bela-a` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pengacara klub B | `SIDANG-bela-b` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pengacara kontrak | `KANTOR-pengacara` | `adegan/orang-kontrak.json` | claude/aset-short, claude/film-short |
| orang | Pengacara liga A | `SIDANG-liga-a` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pengacara liga B | `SIDANG-liga-b` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Petugas sidang | `SIDANG-petugas` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pochettino muda (2001) | `PARIS-mauricio` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Porter hotel | `HOTEL-porter` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Resepsionis hotel | `HOTEL-resepsionis` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Staf klub di kantor | `KANTOR-staf` | `adegan/orang-kontrak.json` | claude/aset-short, claude/film-short |
| orang | Tamu hotel berpayung | `HOTEL-payung` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Tamu hotel membaca koran | `HOTEL-koran` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| suara | Bunyi hujan | `rain-1` | `adegan/skor.py` | claude/film-short |
| suara | Bunyi jepretan kamera 1 | `camera-2` | `adegan/skor.py` | claude/film-short |
| suara | Bunyi jepretan kamera 2 | `camera-3` | `adegan/skor.py` | claude/film-short |
| tekstur | Tekstur karpet | `karpet` | `adegan/tempat-endrick.js` | claude/aset-short |
| tekstur | Tekstur polos | `polos` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Jalan basah sesudah hujan, Paris | `jalan-paris` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Lobi hotel, Paris | `hotel-paris` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Lorong belakang berpintu besi | `lorong-besi` | `adegan/pintu-endrick.js` | claude/aset-short |
| tempat | Lorong wawancara (mixed zone) | `lorong-pers` | `adegan/tempat-endrick.js` | claude/aset-short |
| tempat | Meja di ruang gelap | `meja-gelap` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Meja untuk memeriksa benda | `meja-periksa` | `adegan/uji-benda-paris.js` | claude/aset-short, claude/film-short |
| tempat | Papan di ruang gelap | `papan-gelap` | `adegan/uji-sisa.js` | claude/aset-short |
| tempat | Ruang ganti kosong | `ruang-ganti-kosong` | `adegan/uji-sisa.js` | claude/aset-short |
| tempat | Ruang jumpa pers kecil | `ruang-pers` | `adegan/tempat-endrick.js` | claude/aset-short |
| tempat | Ruang sarapan hotel, Paris | `sarapan-paris` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Ruang sidang | `ruang-sidang` | `adegan/tempat-short.js` | claude/aset-short, claude/film-short |

## Tempat

Gambar: [tempat-karier.jpg](../latar/pratinjau/tempat-karier.jpg) · [kampung.jpg](../latar/pratinjau/kampung.jpg) · [semua-luar.jpg](../kampung/pratinjau/semua-luar.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Alat penjelas: garis arah umpan | `garis-umpan` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Alat penjelas: papan taktik 3D | `papan-taktik` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Alat penjelas: perbandingan angka | `banding-angka` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Alat penjelas: peta perjalanan karier | `peta-karier` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Asrama akademi, Lisbon | `asrama` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Bandara tepi laut | `bandara` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Dalam bus tim | `dalam-bus` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dalam pesawat | `dalam-pesawat` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Desa bersalju, Skandinavia | `desa-nordik` |  | `kampung/nordik.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Desa, Eropa timur | `desa-eropa-timur` |  | `kampung/timur.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang kampung, Indonesia | `gang-indonesia` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang kota tua, Afrika Utara | `kota-tua-maroko` |  | `kampung/maroko.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang kota tua, Laut Tengah | `kota-tua-mediterania` |  | `kampung/italia.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang rumah bata, Korea | `kota-korea` |  | `kampung/korea.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jalan basah sesudah hujan, Paris | `jalan-paris` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Jalan masa kecil Messi, Rosario | `rosario-jalan` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar hotel | `kamar-hotel` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar rumah sakit | `rumah-sakit` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kampung di bukit, Brasil | `brasil-bukit` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kampung kota, Afrika Barat | `kampung-kota-afrika-barat` |  | `kampung/ghana.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kampung pantai, Senegal | `senegal-pantai` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kampung Ronaldo di lereng, Madeira | `madeira-kampung` |  | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kota berwarna, Amerika Latin | `kota-latin` |  | `kampung/latin.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lapangan futsal | `futsal` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lapangan klub pertama Messi | `rosario-lapangan` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lapangan klub pertama Ronaldo | `madeira-lapangan` |  | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Latar foto: halaman rumah | `foto-halaman` |  | `latar/foto-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Latar foto: laga di lapangan | `foto-laga` |  | `latar/foto-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Latar foto: mural tembok | `foto-mural` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lobi hotel, Paris | `hotel-paris` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Lorong belakang berpintu besi | `lorong-besi` |  | `adegan/pintu-endrick.js` | cabang claude/aset-short |
| Lorong wawancara (mixed zone) | `lorong-pers` |  | `adegan/tempat-endrick.js` | cabang claude/aset-short |
| Meja di ruang gelap | `meja-gelap` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Meja untuk memeriksa benda | `meja-periksa` |  | `adegan/uji-benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Papan di ruang gelap | `papan-gelap` |  | `adegan/uji-sisa.js` | cabang claude/aset-short |
| Pawai juara | `pawai-juara` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Perumahan, Jepang | `perumahan-jepang` |  | `kampung/jepang.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pinggiran kota, Amerika Utara | `pinggiran-kota-amerika` |  | `kampung/amerika.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pusat latihan | `pusat-latihan` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ruang ganti kosong | `ruang-ganti-kosong` |  | `adegan/uji-sisa.js` | cabang claude/aset-short |
| Ruang jumpa pers kecil | `ruang-pers` |  | `adegan/tempat-endrick.js` | cabang claude/aset-short |
| Ruang kelas sekolah | `kelas` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Ruang latihan beban, malam | `gym-malam` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Ruang sarapan hotel, Paris | `sarapan-paris` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Ruang sidang | `ruang-sidang` |  | `adegan/tempat-short.js` | cabang claude/aset-short, claude/film-short |
| Ruang tanda tangan kontrak | `ruang-kontrak` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumah bata tepi kanal, Belanda | `belanda-kanal` | Jalan rumah bata di tepi kanal, Belanda | `kampung/belanda.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumah bata, Inggris utara | `inggris-bata` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumah masa kecil Ronaldo, Madeira | `madeira-rumah` |  | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Rumah mewah | `rumah-mewah` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumah susun, pinggiran kota Prancis | `rumah-susun-prancis` |  | `kampung/prancis.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Warung nobar | `nobar-warung` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Ruang di dalam stadion

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Area wawancara | `wawancara` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Gudang perlengkapan | `gudang` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kamar mandi tamu | `basahTamu` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kamar mandi tuan rumah | `basah` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lobi dan lemari piala | `lobi` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lorong penonton | `serambi` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lorong utama | `lorong` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lounge di sisi terowongan | `klub` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lounge VIP | `lounge` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang anak gawang | `anak` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang ganti tamu | `tamu` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang ganti tuan rumah | `ganti` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang jumpa pers | `pers` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang medis dan pijat | `medis` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang pelatih | `pelatih` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang pemanasan | `pemanasan` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang wasit | `wasit` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang wasit video | `video` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Terowongan pemain | `terowongan` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Toilet penonton | `toilet` | ada di ke-235 stadion, dirakit stadion/ruang.js | `stadion/ruang.js` | main +7 cabang · disetujui user (24-25 Des 2026) |

## Benda 3D (GLB)

Gambar: [semua-aset.jpg](../assets/forma/semua-aset.jpg) · [benda-cerita.jpg](../assets/forma/benda-cerita.jpg) · [perabot-ruang.jpg](../assets/forma/perabot-ruang.jpg)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Alat latihan | Bangku angkat beban | `latihan-bangku-beban` |  | `assets/forma/latihan-bangku-beban.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Jaring berisi bola latihan | `latihan-jaring-bola` |  | `assets/forma/latihan-jaring-bola.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Pagar betis orang-orangan | `latihan-pagar-orangan` |  | `assets/forma/latihan-pagar-orangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Piringan penanda latihan | `latihan-piringan` |  | `assets/forma/latihan-piringan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Rintangan lompat latihan | `latihan-rintangan` |  | `assets/forma/latihan-rintangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Tangga kelincahan | `latihan-tangga` |  | `assets/forma/latihan-tangga.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Treadmill | `latihan-treadmill` |  | `assets/forma/latihan-treadmill.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Bangku cadangan | `stadion-bangku-cadangan` |  | `assets/forma/stadion-bangku-cadangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Gerbang putar | `stadion-gerbang-putar` |  | `assets/forma/stadion-gerbang-putar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Kanopi lorong pemain | `stadion-kanopi-lorong` |  | `assets/forma/stadion-kanopi-lorong.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Lampu taman | `stadion-lampu-taman` |  | `assets/forma/stadion-lampu-taman.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Layar besar stadion | `stadion-layar-besar` |  | `assets/forma/stadion-layar-besar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Loket tiket | `stadion-loket` |  | `assets/forma/stadion-loket.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Menara lampu | `stadion-menara-lampu` |  | `assets/forma/stadion-menara-lampu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Pagar kawat | `stadion-pagar-kawat` |  | `assets/forma/stadion-pagar-kawat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Papan iklan pinggir lapangan | `stadion-papan-pinggir` |  | `assets/forma/stadion-papan-pinggir.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Pohon di luar stadion | `stadion-pohon` |  | `assets/forma/stadion-pohon.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Tangga di gundukan rumput | `stadion-tangga-rumput` |  | `assets/forma/stadion-tangga-rumput.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Foto keluarga kampung Indonesia | `cerita-foto-keluarga` |  | `assets/forma/cerita-foto-keluarga.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Foto keluarga Ronaldo | `cerita-foto-keluarga-ronaldo` |  | `assets/forma/cerita-foto-keluarga-ronaldo.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Gulungan perban | `cerita-perban` |  | `assets/forma/cerita-perban.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | HP | `cerita-hp` |  | `assets/forma/cerita-hp.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kalender | `cerita-kalender` |  | `assets/forma/cerita-kalender.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kardus sepatu | `cerita-dus-sepatu` |  | `assets/forma/cerita-dus-sepatu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kertas kontrak | `cerita-kontrak` |  | `assets/forma/cerita-kontrak.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kruk | `cerita-kruk` |  | `assets/forma/cerita-kruk.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Pulpen | `cerita-pulpen` |  | `assets/forma/cerita-pulpen.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Ransel | `cerita-ransel` |  | `assets/forma/cerita-ransel.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Ransel dipakai di punggung | `cerita-ransel-pakai` |  | `assets/forma/cerita-ransel-pakai.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Surat | `cerita-surat` |  | `assets/forma/cerita-surat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Uang | `cerita-uang` |  | `assets/forma/cerita-uang.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Bola plastik | `kampung-bola-plastik` |  | `assets/forma/kampung-bola-plastik.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Bola tambalan | `kampung-bola-tambalan` |  | `assets/forma/kampung-bola-tambalan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Gawang bambu | `kampung-gawang-bambu` |  | `assets/forma/kampung-gawang-bambu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Jemuran | `kampung-jemuran` |  | `assets/forma/kampung-jemuran.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Pagar bambu | `kampung-pagar-bambu` |  | `assets/forma/kampung-pagar-bambu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Pohon kelapa | `kampung-pohon-kelapa` |  | `assets/forma/kampung-pohon-kelapa.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Pohon pisang | `kampung-pohon-pisang` |  | `assets/forma/kampung-pohon-pisang.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Rumah kampung | `kampung-rumah` |  | `assets/forma/kampung-rumah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Sepeda kampung | `kampung-sepeda` |  | `assets/forma/kampung-sepeda.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Tembok gang | `kampung-tembok-gang` |  | `assets/forma/kampung-tembok-gang.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | TV tabung | `kampung-tv-tabung` |  | `assets/forma/kampung-tv-tabung.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Warung | `kampung-warung` |  | `assets/forma/kampung-warung.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Cetakan tokoh | Prajurit infantri (cetakan tokoh) | `infantri-tripo` |  | `assets/tokoh/infantri-tripo.glb` | main +7 cabang · cetakan tokoh seri perang |
| Jumpa pers dan kamera | Kamera TV | `pers-kamera-tv` |  | `assets/forma/pers-kamera-tv.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Kamera wartawan | `pers-kamera-wartawan` |  | `assets/forma/pers-kamera-wartawan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Meja jumpa pers dengan latar | `pers-meja-latar` |  | `assets/forma/pers-meja-latar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Meja komentator | `pers-meja-komentator` |  | `assets/forma/pers-meja-komentator.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Mikrofon | `pers-mikrofon` |  | `assets/forma/pers-mikrofon.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Ambulans | `kendaraan-ambulans` |  | `assets/forma/kendaraan-ambulans.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Bus tim | `kendaraan-bus` |  | `assets/forma/kendaraan-bus.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Mobil golf | `kendaraan-mobil-golf` |  | `assets/forma/kendaraan-mobil-golf.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Mobil pemain | `kendaraan-mobil` |  | `assets/forma/kendaraan-mobil.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Pesawat | `kendaraan-pesawat` |  | `assets/forma/kendaraan-pesawat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Tangga pesawat | `kendaraan-tangga-pesawat` |  | `assets/forma/kendaraan-tangga-pesawat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lapangan | Bendera sudut lapangan | `lapangan-bendera-sudut` |  | `assets/forma/lapangan-bendera-sudut.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Medali di gantungan | `piala-medali` |  | `assets/forma/piala-medali.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Medali di leher | `piala-medali-leher` |  | `assets/forma/piala-medali-leher.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Meriam kertas | `piala-meriam-kertas` |  | `assets/forma/piala-meriam-kertas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Panggung juara | `piala-panggung-juara` |  | `assets/forma/piala-panggung-juara.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Piala juara | `piala-juara` |  | `assets/forma/piala-juara.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Trofi bola emas | `piala-bola-emas` |  | `assets/forma/piala-bola-emas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Trofi sepatu emas | `piala-sepatu-emas` |  | `assets/forma/piala-sepatu-emas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bak es | `ruang-bak-es` |  | `assets/forma/ruang-bak-es.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bangku bar | `ruang-bangku-bar` |  | `assets/forma/ruang-bangku-bar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bangku panjang ruang ganti | `ruang-bangku` |  | `assets/forma/ruang-bangku.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bola latihan besar | `ruang-bola-latihan` |  | `assets/forma/ruang-bola-latihan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Etalase piala | `ruang-etalase-piala` |  | `assets/forma/ruang-etalase-piala.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Gawang kecil | `ruang-gawang-kecil` |  | `assets/forma/ruang-gawang-kecil.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Keranjang handuk | `ruang-keranjang-handuk` |  | `assets/forma/ruang-keranjang-handuk.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kerucut | `ruang-kerucut` |  | `assets/forma/ruang-kerucut.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kios | `ruang-kios` |  | `assets/forma/ruang-kios.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kulkas | `ruang-kulkas` |  | `assets/forma/ruang-kulkas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kursi kantor | `ruang-kursi-kantor` |  | `assets/forma/ruang-kursi-kantor.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kursi tamu | `ruang-kursi-tamu` |  | `assets/forma/ruang-kursi-tamu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kursi tribun | `ruang-kursi-tribun` |  | `assets/forma/ruang-kursi-tribun.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Lampu studio | `ruang-lampu-studio` |  | `assets/forma/ruang-lampu-studio.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Latar wawancara polos | `ruang-latar-polos` |  | `assets/forma/ruang-latar-polos.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Lemari obat | `ruang-lemari-obat` |  | `assets/forma/ruang-lemari-obat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Loker ruang ganti klasik | `ruang-loker-klasik` |  | `assets/forma/ruang-loker-klasik.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Loker ruang ganti modern | `ruang-loker-modern` |  | `assets/forma/ruang-loker-modern.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Loker ruang ganti sederhana | `ruang-loker-sederhana` |  | `assets/forma/ruang-loker-sederhana.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Matras | `ruang-matras` |  | `assets/forma/ruang-matras.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja bar | `ruang-meja-bar` |  | `assets/forma/ruang-meja-bar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja kerja | `ruang-meja-kerja` |  | `assets/forma/ruang-meja-kerja.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja monitor | `ruang-meja-monitor` |  | `assets/forma/ruang-meja-monitor.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja pers | `ruang-meja-pers` |  | `assets/forma/ruang-meja-pers.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja pijat | `ruang-meja-pijat` |  | `assets/forma/ruang-meja-pijat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja rendah | `ruang-meja-rendah` |  | `assets/forma/ruang-meja-rendah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja resepsionis | `ruang-resepsionis` |  | `assets/forma/ruang-resepsionis.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja tinggi untuk berdiri | `ruang-meja-berdiri` |  | `assets/forma/ruang-meja-berdiri.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Pancuran | `ruang-pancuran` |  | `assets/forma/ruang-pancuran.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Papan menu | `ruang-papan-menu` |  | `assets/forma/ruang-papan-menu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Papan taktik | `ruang-papan-taktik` |  | `assets/forma/ruang-papan-taktik.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Rak beban | `ruang-rak-beban` |  | `assets/forma/ruang-rak-beban.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Rak bola | `ruang-rak-bola` |  | `assets/forma/ruang-rak-bola.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Rak perlengkapan | `ruang-rak-perlengkapan` |  | `assets/forma/ruang-rak-perlengkapan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Sepeda statis | `ruang-sepeda` |  | `assets/forma/ruang-sepeda.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Sofa | `ruang-sofa` |  | `assets/forma/ruang-sofa.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Sofa satu orang | `ruang-sofa-satu` |  | `assets/forma/ruang-sofa-satu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tanaman dalam pot | `ruang-tanaman` |  | `assets/forma/ruang-tanaman.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tandu medis | `ruang-tandu` |  | `assets/forma/ruang-tandu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tempat sampah | `ruang-tempat-sampah` |  | `assets/forma/ruang-tempat-sampah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tiang antrean | `ruang-tiang-antrean` |  | `assets/forma/ruang-tiang-antrean.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Toilet | `ruang-toilet` |  | `assets/forma/ruang-toilet.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tripod kamera | `ruang-tripod-kamera` |  | `assets/forma/ruang-tripod-kamera.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Trolley botol | `ruang-trolley-botol` |  | `assets/forma/ruang-trolley-botol.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | TV layar datar | `ruang-tv` |  | `assets/forma/ruang-tv.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Wastafel | `ruang-wastafel` |  | `assets/forma/ruang-wastafel.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Ban kapten | `orang-ban-kapten` |  | `assets/forma/orang-ban-kapten.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Bendera hakim garis | `orang-bendera-garis` |  | `assets/forma/orang-bendera-garis.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Botol minum | `orang-botol-minum` |  | `assets/forma/orang-botol-minum.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Kartu kuning | `orang-kartu-kuning` |  | `assets/forma/orang-kartu-kuning.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Kartu merah | `orang-kartu-merah` |  | `assets/forma/orang-kartu-merah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Papan jepit catatan | `orang-papan-jepit` |  | `assets/forma/orang-papan-jepit.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Papan pergantian pemain | `orang-papan-pergantian` |  | `assets/forma/orang-papan-pergantian.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Peluit | `orang-peluit` |  | `assets/forma/orang-peluit.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Sarung tangan kiper | `orang-sarung-tangan` |  | `assets/forma/orang-sarung-tangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Sepatu bola | `orang-sepatu-bola` |  | `assets/forma/orang-sepatu-bola.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Tas medis | `orang-tas-medis` |  | `assets/forma/orang-tas-medis.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Bendera penonton | `penonton-bendera` |  | `assets/forma/penonton-bendera.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Drum penonton | `penonton-drum` |  | `assets/forma/penonton-drum.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Pagar pembatas | `penonton-pagar-pembatas` |  | `assets/forma/penonton-pagar-pembatas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Spanduk penonton | `penonton-spanduk` |  | `assets/forma/penonton-spanduk.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Syal penonton | `penonton-syal` |  | `assets/forma/penonton-syal.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Terompet penonton | `penonton-terompet` |  | `assets/forma/penonton-terompet.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang ganti | Keranjang baju | `ruangganti-keranjang-baju` |  | `assets/forma/ruangganti-keranjang-baju.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang ganti | Loker tim berisi kaus | `ruangganti-loker-tim` |  | `assets/forma/ruangganti-loker-tim.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Senjata (seri perang) | Senapan (seri perang) | `senapan-tripo` |  | `assets/tokoh/senapan-tripo.glb` | main +7 cabang · cetakan tokoh seri perang |

## Benda bergerak buatan adegan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Benda hotel dan perjalanan | Cangkir, teko, dan keranjang roti | `benda-paris.js:cangkir` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Benda hotel dan perjalanan | Koper dan tas jinjing | `benda-paris.js:koper` | berdiri di y = 0; pegangan di .pegang [x, y, z] | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Benda hotel dan perjalanan | Koran terbuka | `benda-paris.js:koran` | koran terbuka dibaca, dipegang di kiri dan kanan bawah; muka tulisan ke -z | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Benda hotel dan perjalanan | Kunci kamar hotel | `benda-paris.js:kunci` | kunci kamar hotel: batang kuningan, cincin, buah gantungan kayu bernomor, rumbai merah. Rebah di y = 0. jatuh… | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Benda hotel dan perjalanan | Payung buka-tutup | `benda-paris.js:payung` | gagang di titik nol, naik ke +y. buka(u) 0 kuncup … 1 terbuka | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Benda kantor dan cerita | Amplop bersegel | `benda-short.js:amplop` | amplop bersegel lilin polos; rebah dengan segel ke atas. `tegak: true` = berdiri | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Benda kantor dan cerita | Jam meja | `benda-short.js:jam` | jam meja. atur(jam desimal), mis. 15.55; jarum detik ikut | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Benda kantor dan cerita | Kalender sobek | `benda-short.js:kalender` | kalender sobek. atur(n) n desimal = lembar ke-n sedang lepas. B.hari(tahun, bulan, tgl) membuat isi halaman, … | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Benda kantor dan cerita | Kaus di gantungan | `benda-short.js:kaus` | kaus belang polos di gantungan. waktu(t, angin) | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Benda kantor dan cerita | Papan klasemen | `benda-short.js:klasemen` | papan klasemen 20 baris. coret(i, u) angka poin dicoret; turun(i, u) baris meluncur turun; ganti(i, teks) | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Benda kantor dan cerita | Tumpukan map berkas | `benda-short.js:berkas` | enam map berpita, 114 aturan (6 × 19). atur(u) u 0…6 = map jatuh satu per satu; rapi 0 = berantakan, kertas t… | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Tanah dan air | Air kali mengalir | `alam-short.js:kali` | air mengalir berbuih, percik di batu dan di undakan. S.waktu(t) | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| Tanah dan air | Genangan air yang memantul | `alam-short.js:genangan` | air diam yang memantulkan seluruh pemandangan (pantulan cermin datar). G.waktu(t, [{ t, x, z, k }]) = riak | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| Tanah dan air | Jejak sepatu di tanah | `alam-short.js:jejak` | telapak sepatu: tertekan pada detik t, tepinya terangkat M.alur([{ t0, t1, L: [[x, z], …], l, dalam, ban }]) … | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| Tanah dan air | Pembaca langkah kaki untuk jejak | `alam-short.js:langkah` | membaca kapan dan di mana telapak tokoh menapak → daftar untuk M.jejak | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| Tanah dan air | Tanah becek yang bisa berubah bentuk | `alam-short.js:medan` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |

## Perabot dan kamar rumah

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Ayunan | `ayunan` | YTRumah.isi.ayunan(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bak mandi | `bakMandi` | YTRumah.isi.bakMandi(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bangku | `bangku` | YTRumah.isi.bangku(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bangku empuk bulat (puf) | `puf` | YTRumah.isi.puf(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bantal lantai | `bantalLantai` | YTRumah.isi.bantalLantai(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bingkai foto | `bingkai` | YTRumah.isi.bingkai(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Boneka | `boneka` | YTRumah.isi.boneka(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cermin | `cermin` | YTRumah.isi.cermin(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ceruk dinding | `ceruk` | YTRumah.isi.ceruk(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dapur lengkap dengan lemari | `dapur` | YTRumah.isi.dapur(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gantungan baju | `gantungan` | YTRumah.isi.gantungan(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gendang djembe | `djembe` | YTRumah.isi.djembe(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gentong | `gentong` | YTRumah.isi.gentong(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jam dinding | `jam` | YTRumah.isi.jam(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kaktus | `kaktus` | YTRumah.isi.kaktus(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar anak siap pakai | `kamar-anak` | satu ruangan berisi perabot: YTRumah.kamar.anak({ … }) | `kampung/kamar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar mandi siap pakai | `kamar-mandi` | satu ruangan berisi perabot: YTRumah.kamar.mandi({ … }) | `kampung/kamar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar tidur siap pakai | `kamar-tidur` | satu ruangan berisi perabot: YTRumah.kamar.tidur({ … }) | `kampung/kamar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Karpet | `karpet` | YTRumah.isi.karpet(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kasur lantai Jepang (futon) | `futon` | YTRumah.isi.futon(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Keranjang | `keranjang` | YTRumah.isi.keranjang(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kipas angin langit-langit | `kipas` | YTRumah.isi.kipas(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kipas berdiri | `kipasBerdiri` | YTRumah.isi.kipasBerdiri(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kompor | `kompor` | YTRumah.isi.kompor(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kulkas | `kulkas` | YTRumah.isi.kulkas(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kursi makan | `kursi` | YTRumah.isi.kursi(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kursi plastik | `kursiPlastik` | YTRumah.isi.kursiPlastik(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lampu belajar | `lampuBelajar` | YTRumah.isi.lampuBelajar(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lampu gantung | `lampuGantung` | YTRumah.isi.lampuGantung(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lampu lantai | `lampuLantai` | YTRumah.isi.lampuLantai(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lampu meja | `lampuMeja` | YTRumah.isi.lampuMeja(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lemari baju | `lemariBaju` | YTRumah.isi.lemariBaju(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lemari laci | `laci` | YTRumah.isi.laci(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lemari TV | `lemariTV` | YTRumah.isi.lemariTV(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lentera | `lentera` | YTRumah.isi.lentera(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lorong rumah siap pakai | `kamar-lorong` | satu ruangan berisi perabot: YTRumah.kamar.lorong({ … }) | `kampung/kamar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lukisan dinding | `lukisan` | YTRumah.isi.lukisan(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Mainan anak | `mainan` | YTRumah.isi.mainan(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makanan tersaji | `sajian` | YTRumah.isi.sajian(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meja belajar | `mejaBelajar` | YTRumah.isi.mejaBelajar(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meja berpenghangat Jepang (kotatsu) | `kotatsu` | YTRumah.isi.kotatsu(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meja makan | `mejaMakan` | YTRumah.isi.mejaMakan(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meja rendah | `mejaRendah` | YTRumah.isi.mejaRendah(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meja tamu | `mejaTamu` | YTRumah.isi.mejaTamu(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Mesin cuci | `mesinCuci` | YTRumah.isi.mesinCuci(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pemanas ruangan | `radiator` | YTRumah.isi.radiator(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Perapian | `perapian` | YTRumah.isi.perapian(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Piala di rak | `piala` | YTRumah.isi.piala(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pintu geser kertas Jepang (shoji) | `shoji` | YTRumah.isi.shoji(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Piring | `piring` | YTRumah.isi.piring(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pola ubin lantai | `polaUbin` | YTRumah.isi.polaUbin(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Poster | `poster` | YTRumah.isi.poster(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rak buku | `rakBuku` | YTRumah.isi.rakBuku(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rak bumbu | `rakBumbu` | YTRumah.isi.rakBumbu(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rak sepatu | `rakSepatu` | YTRumah.isi.rakSepatu(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ranjang | `ranjang` | YTRumah.isi.ranjang(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ranjang besar | `ranjangBesar` | YTRumah.isi.ranjangBesar(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ranjang susun | `ranjangSusun` | YTRumah.isi.ranjangSusun(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ruang dapur siap pakai | `kamar-dapur` | satu ruangan berisi perabot: YTRumah.kamar.dapur({ … }) | `kampung/kamar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ruang keluarga siap pakai | `kamar-keluarga` | satu ruangan berisi perabot: YTRumah.kamar.keluarga({ … }) | `kampung/kamar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sepatu di lantai | `sepatu` | YTRumah.isi.sepatu(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sofa | `sofa` | YTRumah.isi.sofa(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sofa lantai Maroko (majlis) | `majlis` | YTRumah.isi.majlis(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Talenan | `talenan` | YTRumah.isi.talenan(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Taplak | `taplak` | YTRumah.isi.taplak(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tikar | `tikar` | YTRumah.isi.tikar(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tikar tatami Jepang | `tatami` | YTRumah.isi.tatami(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Toilet | `toilet` | YTRumah.isi.toilet(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Toples | `toples` | YTRumah.isi.toples(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tumpukan buku | `tumpukanBuku` | YTRumah.isi.tumpukanBuku(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tungku berlapis ubin | `tungkuUbin` | YTRumah.isi.tungkuUbin(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| TV rumah | `tv` | YTRumah.isi.tv(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Wastafel | `wastafel` | YTRumah.isi.wastafel(B, …) di kampung/perabot.js | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Foto untuk bingkai dan layar

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Foto keluarga Afrika Barat | `keluarga-ghana` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-ghana.jpg` | main +7 cabang |
| Foto keluarga Amerika Latin | `keluarga-latin` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-latin.jpg` | main +7 cabang |
| Foto keluarga Amerika Utara | `keluarga-amerika` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-amerika.jpg` | main +7 cabang |
| Foto keluarga Belanda | `keluarga-belanda` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-belanda.jpg` | main +7 cabang |
| Foto keluarga Eropa timur | `keluarga-timur` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-timur.jpg` | main +7 cabang |
| Foto keluarga Italia | `keluarga-italia` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-italia.jpg` | main +7 cabang |
| Foto keluarga Jepang | `keluarga-jepang` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-jepang.jpg` | main +7 cabang |
| Foto keluarga kampung Indonesia | `keluarga` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga.jpg` | main +7 cabang |
| Foto keluarga Korea | `keluarga-korea` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-korea.jpg` | main +7 cabang |
| Foto keluarga Maroko | `keluarga-maroko` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-maroko.jpg` | main +7 cabang |
| Foto keluarga Prancis | `keluarga-prancis` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-prancis.jpg` | main +7 cabang |
| Foto keluarga Ronaldo | `keluarga-ronaldo` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-ronaldo.jpg` | main +7 cabang |
| Foto keluarga Skandinavia | `keluarga-nordik` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/keluarga-nordik.jpg` | main +7 cabang |
| Foto laga, mendatar | `laga` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/laga.jpg` | main +7 cabang |
| Foto laga, tegak | `laga-tegak` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/laga-tegak.jpg` | main +7 cabang |
| Mural Messi | `mural-messi` | foto berisi karakter kita untuk bingkai, layar, dan poster; dibuat tools/forma/foto-karakter.cjs | `assets/foto/mural-messi.jpg` | main +7 cabang |

## Gerak

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Bola (gerak Messi) | Juggling bola (Messi) | `juggling` | Menimang bola | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Kalah, jongkok lemas (Messi) | `kalah` | Kalah, jongkok lemas | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Kecewa sesudah gagal (Messi) | `kecewa` | Kecewa | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Menendang ke gawang (Messi) | `tendangan` | Menendang ke gawang | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Menggiring bola (Messi) | `giring` | Menggiring bola (membawa bola sendiri) | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Menyundul bola (Messi) | `sundul` | Menyundul bola | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Oper pendek (Messi) | `oper` | Oper pendek | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Protes ke wasit (Messi) | `protes` | Protes ke wasit | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Selebrasi menunjuk langit (Messi) | `selebrasiLangit` | Selebrasi menunjuk langit | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Tekel meluncur (Messi) | `tekel` | Tekel meluncur | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Tendangan salto (Messi) | `salto` | Tendangan salto | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Tepuk tangan pemain (Messi) | `tepuk` | Bertepuk tangan | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Umpan (Messi) | `umpan` | Umpan | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Umpan jauh (Messi) | `umpanJauh` | Umpan jauh | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Umpan lambung (Messi) | `umpanLambung` | Umpan lambung | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Umpan silang (Messi) | `umpanSilang` | Umpan silang | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Messi) | Umpan terobosan (Messi) | `terobosan` | Umpan terobosan | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| Bola (gerak Ronaldo) | Juggling bola (Ronaldo) | `juggling` | Menimang bola | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kalah, jongkok lemas (Ronaldo) | `kalah` | Kalah, jongkok lemas | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kecewa sesudah gagal (Ronaldo) | `kecewa` | Kecewa | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper menangkap bola tinggi (Ronaldo) | `tangkap` | Kiper menangkap | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper menepis lewat mistar (Ronaldo) | `tepisMistar` | Kiper menepis ke atas mistar | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper meninju bola (Ronaldo) | `tinju` | Kiper meninju bola | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper menyelamatkan bola bawah (Ronaldo) | `selamatkan` | Kiper menyelamatkan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper terbang menangkap (Ronaldo) | `terbangTangkap` | Kiper terbang lalu menangkap | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper terbang menepis (Ronaldo) | `terbang` | Kiper terbang ke samping | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Kiper terbang rendah (Ronaldo) | `terbangBawah` | Kiper terbang rendah | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Menendang ke gawang (Ronaldo) | `tendangan` | Menendang ke gawang | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Menggiring bola (Ronaldo) | `giring` | Menggiring bola (membawa bola sendiri) | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Menyundul bola (Ronaldo) | `sundul` | Menyundul bola | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Oper pendek (Ronaldo) | `oper` | Oper pendek | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Protes ke wasit (Ronaldo) | `protes` | Protes ke wasit | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Selebrasi gol, lompat putar (Ronaldo) | `selebrasi` | Selebrasi gol | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Tekel meluncur (Ronaldo) | `tekel` | Tekel meluncur | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Tendangan salto (Ronaldo) | `salto` | Tendangan salto | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Tepuk tangan pemain (Ronaldo) | `tepuk` | Bertepuk tangan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Umpan (Ronaldo) | `umpan` | Umpan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Umpan jauh (Ronaldo) | `umpanJauh` | Umpan jauh | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Umpan lambung (Ronaldo) | `umpanLambung` | Umpan lambung | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Umpan silang (Ronaldo) | `umpanSilang` | Umpan silang | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Bola (gerak Ronaldo) | Umpan terobosan (Ronaldo) | `terobosan` | Umpan terobosan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| Gerak dasar | Berbalik badan | `turn` | Berbalik badan | `assets/gerak/tripo/turn.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Berdiri bertepuk tangan | `clap` | Bertepuk tangan berdiri | `assets/gerak/tripo/clap.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Berdiri diam bernapas | `idle` | Berdiri diam bernapas | `assets/gerak/tripo/idle.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Berdiri melipat tangan | `fold_arms` | Berdiri melipat tangan di dada | `assets/gerak/tripo/fold_arms.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Berdiri santai | `standing_relax` | Berdiri santai | `assets/gerak/tripo/standing_relax.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Berjalan | `walk` | Berjalan | `assets/gerak/tripo/walk.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Berlari | `run` | Berlari | `assets/gerak/tripo/run.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Bersorak, tangan terangkat | `cheer` | Bersorak, tangan terangkat | `assets/gerak/tripo/cheer.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Duduk | `sit` | Duduk | `assets/gerak/tripo/sit.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Kalah, badan lunglai | `defeat_02` | Kalah, badan lunglai | `assets/gerak/tripo/defeat_02.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Kesal, tangan ke kepala | `frustrated_01` | Kesal, tangan ke kepala | `assets/gerak/tripo/frustrated_01.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Kiper menangkap (gerak dasar) | `football_catch` | Kiper menangkap bola | `assets/gerak/tripo/football_catch.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Kiper menyelamatkan (gerak dasar) | `football_save` | Kiper menyelamatkan bola | `assets/gerak/tripo/football_save.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Melambai pamit, dua tangan | `wave_goodbye_02` | Melambai pamit, dua tangan | `assets/gerak/tripo/wave_goodbye_02.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Melambai pamit, satu tangan | `wave_goodbye_01` | Melambai pamit | `assets/gerak/tripo/wave_goodbye_01.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Melihat sekeliling | `look_around` | Melihat sekeliling | `assets/gerak/tripo/look_around.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Memeluk | `hug` | Memeluk | `assets/gerak/tripo/hug.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Mengangguk setuju | `agree` | Mengangguk setuju | `assets/gerak/tripo/agree.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Mengoper bola (gerak dasar) | `football_pass` | Mengoper bola | `assets/gerak/tripo/football_pass.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Menunggu gelisah | `wait` | Menunggu, berdiri gelisah | `assets/gerak/tripo/wait.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Menyapa sambil melambai | `greet_01` | Menyapa, melambai | `assets/gerak/tripo/greet_01.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Menyapa sambil mengangguk | `greet_02` | Menyapa, mengangguk dan mengangkat tangan | `assets/gerak/tripo/greet_02.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Merayakan kemenangan | `victory_celebration` | Merayakan kemenangan | `assets/gerak/tripo/victory_celebration.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Pemanasan | `warm_up` | Pemanasan | `assets/gerak/tripo/warm_up.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Protes, tangan terbuka | `complain_01` | Protes atau mengeluh, tangan terbuka | `assets/gerak/tripo/complain_01.json` | main +7 cabang · dari library Tripo |
| Gerak dasar | Tertawa | `laugh_01` | Tertawa | `assets/gerak/tripo/laugh_01.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Tertawa terbahak | `laugh_02` | Tertawa terbahak | `assets/gerak/tripo/laugh_02.json` | main +3 cabang · dari library Tripo |
| Gerak dasar | Tertunduk sedih | `depressed` | Tertunduk sedih | `assets/gerak/tripo/depressed.json` | main +3 cabang · dari library Tripo |
| Jalan dan lari | Berdiri dalam barisan | `baris` | Berdiri dalam barisan, tegap | `assets/gerak/v3/baris.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berdiri menunggu | `menunggu` | Menunggu | `assets/gerak/v3/menunggu.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan gagah | `jalan-gagah` | Berjalan gagah | `assets/gerak/v3/jalan-gagah.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan mengendap | `mengendap` | Berjalan mengendap | `assets/gerak/v3/mengendap.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan menyamping | `jalan-samping` | Berjalan menyamping | `assets/gerak/v3/jalan-samping.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan mundur | `jalan-mundur` | Berjalan mundur | `assets/gerak/v3/jalan-mundur.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan pincang, cedera | `pincang` | Berjalan pincang, cedera | `assets/gerak/v3/pincang.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan takut-takut | `jalan-takut` | Berjalan takut-takut | `assets/gerak/v3/jalan-takut.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Berjalan waspada | `jalan-waspada` | Berjalan waspada, badan merendah | `assets/gerak/v3/jalan-waspada.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Joging pelan | `joging` | Joging pelan | `assets/gerak/v3/joging.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Kuda-kuda, siap bergerak | `kuda-kuda` | Kuda-kuda, siap bergerak | `assets/gerak/v3/kuda-kuda.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Lari cepat | `sprint` | Lari cepat | `assets/gerak/v3/sprint.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Lari lalu berhenti mendadak | `lari-berhenti` | Berlari lalu berhenti mendadak | `assets/gerak/v3/lari-berhenti.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Melompati rintangan | `lompat-rintangan` | Melompati rintangan | `assets/gerak/v3/lompat-rintangan.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Menoleh ke kiri dan kanan | `lihat-sekeliling` | Menoleh ke sekeliling | `assets/gerak/v3/lihat-sekeliling.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Merunduk | `merunduk` | Merunduk | `assets/gerak/v3/merunduk.json` | main +7 cabang · dari library seri perang |
| Jalan dan lari | Mulai lari dari diam | `mulai-lari` | Mulai berlari dari diam | `assets/gerak/v3/mulai-lari.json` | main +7 cabang · dari library seri perang |
| Kegiatan sehari-hari | Berdiri mengambil HP dari saku | `rogoh_saku_hp` | Berdiri: merogoh saku kanan, HP diangkat & dilihat (kosong), bahu turun, HP dimasukkan lagi (5 dtk) | `assets/gerak/harian/rogoh_saku_hp.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk bercerita dengan dua tangan | `duduk_bercerita` | Teman duduk bercerita, kedua tangan bergerak bergantian (berulang 5 dtk) | `assets/gerak/harian/duduk_bercerita.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk bercerita lalu mendadak diam | `cerita_gantung` | Duduk bercerita dua tangan, condong berbisik, MENDADAK berhenti: telunjuk di bibir (f80–122) (6 dtk) | `assets/gerak/harian/cerita_gantung.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk bertopang dagu, bosan | `duduk_topang_dagu` | Duduk di meja: bertopang dagu bosan membaca, kepala merosot pelan (berulang 5 dtk) | `assets/gerak/harian/duduk_topang_dagu.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk di tepi kasur berpikir | `duduk_tepi_mikir` | Duduk di tepi kasur, tangan kanan ke dagu berpikir/menebak, HP di tangan kiri (4 dtk) | `assets/gerak/harian/duduk_tepi_mikir.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk di tepi kasur melihat HP | `duduk_tepi_hp` | Duduk di tepi kasur/kursi rendah, HP di pangkuan, mengangguk mendengarkan (berulang 3 dtk) | `assets/gerak/harian/duduk_tepi_hp.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk gugup memutar cangkir | `duduk_gugup` | Duduk di meja kafe: dua tangan memutar cangkir, melirik ke depan lalu menunduk, kaki bergoyang (berulang 4 dt… | `assets/gerak/harian/duduk_gugup.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk lalu menoleh tajam | `duduk_menoleh` | Duduk di kursi: tenang lalu menoleh tajam ke KIRI-nya (+X) seperti mendengar suara, ditahan (2,5 dtk) | `assets/gerak/harian/duduk_menoleh.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk mengaduk kopi | `aduk_kopi_duduk` | Duduk di meja mengaduk kopi dengan sendok di tangan kanan (berulang 2 dtk) | `assets/gerak/harian/aduk_kopi_duduk.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk mengangkat tangan | `duduk_angkat_tangan` | Duduk: mengangkat tangan kanan tinggi ("angkat tangan di komentar"), sedikit melambai, lalu turun ke paha (4 … | `assets/gerak/harian/duduk_angkat_tangan.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk mengetik | `ketik_hidup_duduk` | Duduk di meja: mengetik sambil membaca, berhenti menggulir touchpad, condong mengetik cepat, bersandar sediki… | `assets/gerak/harian/ketik_hidup_duduk.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk menulis dengan pena | `menulis_pena` | Duduk di meja: menulis dengan pena bulu, sekali mencelup tinta (berulang 4 dtk) | `assets/gerak/harian/menulis_pena.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk merogoh saku | `rogoh_saku_duduk` | Duduk di kursi: tersentak, merogoh saku kanan, melihat HP, menaruhnya di meja (5 dtk) | `assets/gerak/harian/rogoh_saku_duduk.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk minum dari gelas | `minum_duduk` | Duduk di meja: tangan kanan meraih gelas di kanan, menyeruput, menaruh, kembali mengetik (3 dtk; gelas di tan… | `assets/gerak/harian/minum_duduk.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk terpaku menatap cangkir | `duduk_dejavu` | Duduk terpaku menatap cangkir, lalu perlahan menengok ke sekeliling dengan heran (6 dtk) | `assets/gerak/harian/duduk_dejavu.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk tertawa terbahak | `duduk_tertawa` | Duduk: tertawa terbahak, badan berguncang, tangan kiri di perut, kanan menepuk paha (berulang 2 dtk) | `assets/gerak/harian/duduk_tertawa.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Duduk tertidur lalu tersentak | `duduk_terangguk` | Duduk di kursi (dudukan .48), lengan terlipat, kepala tertunduk tertidur lalu tersentak (loop 4 dtk) | `assets/gerak/harian/duduk_terangguk.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Jabat tangan (dua orang) | `jabat_tangan` | Jabat tangan: dipakai DUA tokoh berhadapan 1,05 m, telapak bertemu di garis tengah f15–54, dua ayunan (3 dtk) | `assets/gerak/harian/jabat_tangan.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Jalan menarik koper | `tarik_koper` | Jalan menarik koper beroda di belakang, tangan kanan di gagang (siklus berulang) | `assets/gerak/harian/tarik_koper.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Jalan sambil melihat HP | `jalan_lihat_hp` | Jalan santai sambil melihat HP di tangan kanan (siklus berulang) | `assets/gerak/harian/jalan_lihat_hp.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Membuka tas dan memeriksa isinya | `buka_tas_periksa` | Berdiri di meja: membuka tutup tas (f8–24), merogoh (f34–50), mengangkat isinya untuk diperiksa (f56–84) (5 d… | `assets/gerak/harian/buka_tas_periksa.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Menerima kartu nama | `terima_kartu` | Menerima kartu dengan dua tangan (jepit f16), menatapnya (f34–70), mengangguk (f80–94) (4 dtk) | `assets/gerak/harian/terima_kartu.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Mengangkat bahu | `angkat_bahu` | Berdiri: angkat bahu, telapak terbuka ke atas, kepala miring "ya begitulah" (2 dtk) | `assets/gerak/harian/angkat_bahu.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Menyodorkan kartu nama | `sodorkan_kartu` | Menyodorkan kartu nama dengan dua tangan (f8–26), dilepas f50 (3 dtk) | `assets/gerak/harian/sodorkan_kartu.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Pelayan meletakkan cangkir | `letakkan_cangkir` | Pelayan membungkuk meletakkan cangkir di meja (turun f14–32, lepas f36), lalu tegak (3 dtk) | `assets/gerak/harian/letakkan_cangkir.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Selonjor di kasur main HP | `selonjor_main_hp` | Duduk selonjor bersandar bantal di kasur, HP dua tangan, jempol menggulir (berulang 4 dtk) | `assets/gerak/harian/selonjor_main_hp.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Tersentak tegak dari selonjor | `kaget_tegak` | Dari selonjor tersentak tegak, HP didekatkan ke wajah, menahan | `assets/gerak/harian/kaget_tegak.json` | cabang claude/gerak-harian |
| Kegiatan sehari-hari | Tidur bersandar di kasur | `tidur_bersandar` | Tertidur bersandar bantal di kasur, napas pelan, kepala miring (loop 4 dtk) | `assets/gerak/harian/tidur_bersandar.json` | cabang claude/gerak-harian |
| Orang di jalan | Jalan santai di trotoar | `jalan` | Orang berjalan di jalan | `stadion/gerak-orang.json` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Orang di jalan | Naik motor | `naikMotor` | Naik motor | `stadion/gerak-orang.json` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penonton tribun | Penonton berdiri bertepuk tangan | `berdiriTepuk` | Penonton berdiri bertepuk | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton berdiri diam | `berdiriDiam` | Penonton berdiri diam | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton berdiri kecewa | `kecewa` | Kecewa | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton bersorak | `sorak` | Penonton bersorak | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton duduk bertepuk tangan | `dudukTepuk` | Penonton duduk bertepuk | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton duduk diam | `dudukDiam` | Penonton duduk diam | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton duduk kecewa | `dudukKecewa` | Penonton duduk kecewa | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton meloncat | `loncat` | Penonton meloncat | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton membentangkan syal | `syal` | Penonton membentangkan syal | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Penonton tribun | Penonton mengibarkan bendera | `bendera` | Penonton mengibarkan bendera | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Senapan (seri perang) | Angkat bidik tembak (senapan) | `angkat-bidik-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Awas sekeliling (senapan) | `awas-sekeliling` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Baris sandang (senapan) | `baris-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Berdiri bidik (senapan) | `berdiri-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Berdiri sandang (senapan) | `berdiri-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Berdiri siaga (senapan) | `berdiri-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Berdiri tembak (senapan) | `berdiri-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Geser bidik (senapan) | `geser-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Jalan sandang (senapan) | `jalan-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Jongkok bidik (senapan) | `jongkok-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Jongkok tembak (senapan) | `jongkok-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Kuda kuda bidik (senapan) | `kuda-kuda-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Kuda kuda tembak (senapan) | `kuda-kuda-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Lari berhenti bidik (senapan) | `lari-berhenti-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Lari sandang (senapan) | `lari-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Lari siaga (senapan) | `lari-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Lompat rintangan sandang (senapan) | `lompat-rintangan-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Maju tembak (senapan) | `maju-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Mengendap bidik (senapan) | `mengendap-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Mengendap siaga (senapan) | `mengendap-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Merunduk bidik (senapan) | `merunduk-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Merunduk siaga (senapan) | `merunduk-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Mulai lari sandang (senapan) | `mulai-lari-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Mundur tembak (senapan) | `mundur-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Patroli (senapan) | `patroli` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Patroli bidik (senapan) | `patroli-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Pincang siaga (senapan) | `pincang-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Serbu tembak pinggul (senapan) | `serbu-tembak-pinggul` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Sprint sandang (senapan) | `sprint-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Takut siaga (senapan) | `takut-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Tembak cepat (senapan) | `tembak-cepat` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Tembak pinggul (senapan) | `tembak-pinggul` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Tiarap bidik (senapan) | `tiarap-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| Senapan (seri perang) | Tiarap tembak (senapan) | `tiarap-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |

## Tokoh

Gambar: [pemain.jpg](../bola/tokoh/pemain.jpg)

566 tokoh, letak `bola/tokoh/pemain/<kunci>.glb`. Klub dari `bola/pindah.js`.

- **AC Milan** (8): Adrien Rabiot, Christian Pulisic, Gonçalo Ramos, Luka Modrić, Mike Maignan, Pervis Estupiñán, Strahinja Pavlovic, Yunus Musah
- **Ajax** (1): Maarten Paes
- **Arsenal** (17): Bruno Guimarães, Bukayo Saka, David Raya, Declan Rice, Eberechi Eze, Ezri Konsa, Gabriel Magalhães, Jurriën Timber, Kai Havertz, Martin Ødegaard, Martín Zubimendi, Mikel Merino, Noni Madueke, Piero Hincapie, Riccardo Calafiori, Viktor Gyökeres, William Saliba
- **Aston Villa** (10): Aaron Wan-Bissaka, Alejandro Garnacho, Amadou Onana, Johan Manzambi, John McGinn, Leon Goretzka, Matty Cash, Nicolas Jackson, Victor Lindelof, Zion Suzuki
- **Atletico Madrid** (11): Ademola Lookman, Alejandro Grimaldo, Alexander Sørloth, Cristian Romero, Dávid Hancko, Jan Oblak, Jonathan David, Julián Álvarez, Lee Kang-in, Morten Hjulmand, Robin Le Normand
- **Barcelona** (15): Andreas Christensen, Anthony Gordon, Dani Olmo, Fermín López, Frenkie de Jong, Gavi, Joan García, João Cancelo, Jules Koundé, Karim Adeyemi, Lamine Yamal, Pau Cubarsí, Pedri, Raphinha, Rodri
- **Bayern Munich** (13): Aleksandar Pavlović, Alphonso Davies, Dayot Upamecano, Harry Kane, Hiroki Ito, Jamal Musiala, Jonathan Tah, Joshua Kimmich, Kim Min-jae, Konrad Laimer, Luis Díaz, Michael Olise, Serge Gnabry
- **Borussia Dortmund** (6): Gregor Kobel, Marcel Sabitzer, Nico Schlotterbeck, Ramy Bensebaini, Serhou Guirassy, Waldemar Anton
- **Borussia Monchengladbach** (1): Kevin Diks
- **Bournemouth** (3): António Silva, Justin Kluivert, Tyler Adams
- **Brentford** (4): Caoimhin Kelleher, Kristoffer Ajer, Mikkel Damsgaard, Nathan Collins
- **Brighton** (6): Bart Verbruggen, Evan Ferguson, Ferdi Kadıoğlu, Kaoru Mitoma, Luka Vušković, Yasin Ayari
- **Buriram United** (1): Sandy Walsh
- **Chelsea** (8): Cole Palmer, Emiliano Martínez, Estêvão, João Pedro, Moisés Caicedo, Morgan Rogers, Pedro Neto, Reece James
- **Crystal Palace** (7): Chris Richards, Daichi Kamada, Darío Osorio, Dean Henderson, Ismaïla Sarr, Jefferson Lerma, Takehiro Tomiyasu
- **Dewa United** (3): Egy Maulana Vikri, Ivar Jenner, Rafael Struick
- **Everton** (3): Brennan Johnson, Jack Grealish, Jordan Pickford
- **Fortuna Sittard** (2): Justin Hubner, Ole Romeny
- **Fulham** (7): Alex Iwobi, Antonee Robinson, Calvin Bassey, Joachim Andersen, Oscar Bobb, Sander Berge, Timothy Castagne
- **Go Ahead Eagles** (1): Dean James
- **Heerenveen** (1): Mees Hilgers
- **Inter Milan** (10): Alessandro Bastoni, Federico Dimarco, Hakan Çalhanoğlu, John Stones, Lautaro Martínez, Manuel Akanji, Marcus Thuram, Nicolò Barella, Petar Sučić, Piotr Zieliński
- **Java United** (2): Yakob Sayuri, Yance Sayuri
- **Juventus** (8): Francisco Conceição, Kenan Yıldız, Manuel Locatelli, Nick Woltemade, Pape Matar Sarr, Randal Kolo Muani, Teun Koopmeiners, Weston McKennie
- **Lain-lain (timnas / tanpa klub)** (287): Aaron Hickey, Abdukodir Khusanov, Adam Smith, Adam Wharton, Adrien Truffert, Ainsley Maitland-Niles, Aladji Bamba, Alejandro Balde, Aleksandar Stankovic, Alex Baena, Alex Scott, Alexander Meyer, Alexis Saelemaekers, Alphadjo Cisse, Alvaro Carreras, Amar Dedic, Amine Adli, Anan Khalaili, Andrea Cambiaso, Ange-Yoan Bonny, Antoni Milambo, Antonín Kinský, Archie Gray, Ardon Jashari, Arnaud Kalimuendo, Axel Disasi, Ayyoub Bouaddi, Bafode Diakite, Bara Sapoko Ndiaye, Bazoumana Toure, Ben Chilwell, Ben Gannon-Doak, Ben White, Benjamin Lecomte, Benjamin Pavard, Bernd Leno, Boubacar Kamara, Braiden Graham, Callum Hudson-Odoi, Callum Wilson, Carlos Augusto, Carney Chukwuemeka, Chadi Riad, Charalampos Kostoulas, Charly Alcaraz, Cheick Doucoure, Chema Andres, Chris Wood, Christian Norgaard, Claudio Echeverri, Conor Bradley, Conor Gallagher, Costinha, Cristhian Mosquera, Curtis Jones, Dan Burn, Dango Ouattara, Dani Martinez, Daniel Svensson, Danny Welbeck, David Affengruber, David Brooks, Davide Bartesaghi, Destiny Udogie, Diego Gomez, Diego Moreira, Djed Spence, Djordje Petrovic, Dominic Solanke, Douglas Luiz, Eddie Nketiah, Edon Zhegrova, El Hadji Malick Diouf, Emile Smith Rowe, Emiliano Buendia, Emmanuel Emegha, Emre Can, Eric Garcia, Ethan Nwaneri, Evanilson, Fabian Ruiz, Fabian Schar, Fabio Carvalho, Fabio Silva, Federico Gatti, Felix Nmecha, Fikayo Tomori, Filippo Mane, Filippo Terracciano, Francesco Camarda, Gabriel Jesus, Georginio Rutter, Geovany Quenda, Gerard Martin, Geronimo Rulli, Giannis Konstantelias, Giovanni Leoni, Giuliano Simeone, Gleison Bremer, Gonzalo Garcia, Guglielmo Vicario, Hakon Valdimarsson, Harrison Armstrong, Harrison Reed, Harry Maguire, Harvey Barnes, Hayden Hackney, Henrikh Mkhitaryan, Hugo Larsson, Ian Maatsen, Ibrahim Mbaye, Ibrahim Sangare, Igor Jesus, Igor Thiago, Ismael Saibari, Ivan Provedel, Jack Hinshelwood, Jacob Murphy, Jacob Ramsey, Jaidon Anthony, Jair Cunha, Jake O'Brien, James Garner, James Hill, James Maddison, James McAtee, James Tarkowski, Jamie Gittens, Jan Paul van Hecke, Jaouen Hadjam, Jarrad Branthwaite, Jason Steele, Jaydee Canvot, Jean-Philippe Mateta, Jeremy Jacquet, Jhon Lucumi, Joane Gadou, Joao Gomes, Jobe Bellingham, Joe Gomez, Joe Willock, Joelinton, Joey Veerman, John Victor, Johnny Cardoso, Jonas Urbig, Jordan Henderson, Jordi Amat, Jorge Cuenca, Jorgen Strand Larsen, Jorrel Hato, Josep Martinez, Josh King, Joshua Zirkzee, Josip Stanisic, Juan David Cabal, Juan Musso, Juanlu Sanchez, Julian Araujo, Julian Ryerson, Julio Soler, Junior Kroupi, Kamil Grabara, Karl Darlow, Keane Lewis-Potter, Kenny Tete, Kepa Arrizabalaga, Kevin, Kevin Schade, Khephren Thuram, Kiernan Dewsbury-Hall, Koke, Koni De Winter, Konstantinos Karetsas, Lennart Karl, Leny Yoro, Levi Colwill, Lewis Cook, Lewis Dunk, Lewis Hall, Lewis Miley, Liam Delap, Lloyd Kelly, Luca Netz, Luca Reggiani, Luis Henrique, Lukas Hornicek, Luke Shaw, Malick Thiaw, Malo Gusto, Mamadou Sangare, Manuel Neuer, Marc Bernal, Marc Pubill, Marco Bizot, Marco Palestra, Marcos Llorente, Marcos Senesi, Marcus Tavernier, Mario Gila, Mark Travers, Martin Dubravka, Mason Mount, Mateus Fernandes, Mathias Jensen, Mathis Albert, Matias Fernandez-Pardo, Mats Wieffer, Matt O'Riley, Matteo Gabbia, Matteo Ruggeri, Matz Sels, Maxence Lacroix, Maxim De Cuyper, Maximilian Beier, Merlin Rohl, Michael Kayode, Michael Keane, Michele Di Gregorio, Mike Penders, Morgan Gibbs-White, Murillo, Myles Lewis-Skelly, Nathaniel Brown, Neco Williams, Nick Pope, Nico Gonzalez, Nicolas Dominguez, Nicolas Gonzalez, Obed Vargas, Ola Aina, Olivier Boscagli, Omari Hutchinson, Oscar Mingueza, Pablo Barrios, Pascal Gross, Pascal Struijk, Patrick Dorgu, Pau Torres, Pierre Kalulu, Pietro Terracciano, Pio Esposito, Quinten Timber, Rayan, Rico Henry, Rico Lewis, Rodrigo Mendoza, Rodrigo Muniz, Romeo Lavia, Ross Barkley, Ruben Loftus-Cheek, Ryan Christie, Ryan Sessegnon, Ryan Yates, Sacha Boey, Senne Lammens, Sepp van den Berg, Shea Charles, Sven Botman, Tammy Abraham, Taylor Harwood-Bellis, Thierno Barry, Tom Bischof, Tom Cairney, Tom King, Tosin Adarabioyo, Tyler Dibling, Tyrick Mitchell, Tyrique George, Tyrone Mings, Valentin Barco, Victor Munoz, Vitalii Mykolenko, Vitaly Janelt, Vitor Reis, Walter Benitez, Wesley Fofana, William Osula, Wojciech Szczesny, Xaver Schlager, Xavi Espart, Yan Diomande, Yankuba Minteh, Yann Bisseck, Yehor Yarmoliuk, Yeremy Pino, Zeki Celik
- **Lille** (1): Calvin Verdonk
- **Liverpool** (17): Alexander Isak, Alexis Mac Allister, Alisson Becker, Bradley Barcola, Cody Gakpo, Dominik Szoboszlai, Federico Chiesa, Florian Wirtz, Giorgi Mamardashvili, Hugo Ekitike, Jeremie Frimpong, Kostas Tsimikas, Milos Kerkez, Ronald Araújo, Ryan Gravenberch, Virgil van Dijk, Wataru Endo
- **Manchester City** (16): Antoine Semenyo, Elliot Anderson, Enzo Fernández, Erling Haaland, Gianluigi Donnarumma, Iliman Ndiaye, Jérémy Doku, Joško Gvardiol, Marc Guéhi, Mateo Kovačić, Matheus Nunes, Nico O Reilly, Phil Foden, Rayan Aït-Nouri, Rayan Cherki, Rúben Dias
- **Manchester United** (14): Amad Diallo, Benjamin Šeško, Bruno Fernandes, Bryan Mbeumo, Carlos Baleba, Diogo Dalot, Kobbie Mainoo, Lisandro Martínez, Manuel Ugarte, Marcus Rashford, Matheus Cunha, Matthijs de Ligt, Noussair Mazraoui, Youri Tielemans
- **Newcastle United** (3): Anthony Elanga, Tino Livramento, Yoane Wissa
- **Nottingham Forest** (4): Dan Ndoye, Daniel Muñoz, Nikola Milenković, Ousmane Diomande
- **Pahatan khusus** (2): Cristiano Ronaldo (pahatan khusus), Lionel Messi (pahatan khusus)
- **Paris Saint-Germain** (10): Achraf Hakimi, Désiré Doué, João Neves, Khvicha Kvaratskhelia, Lucas Chevalier, Marquinhos, Nuno Mendes, Ousmane Dembélé, Vitinha, Willian Pacho
- **Pelatih** (23): Alvaro Arbeloa, Andoni Iraola, Cristian Chivu, David Moyes, Diego Simeone, Enzo Maresca, Fabian Hurzeler, Hansi Flick, Jose Mourinho, Keith Andrews, Luciano Spalletti, Marco Rose, Matthias Jaissle, Mauricio Pochettino, Mikel Arteta, Niko Kovac, Oliver Glasner, Roberto De Zerbi, Ruben Amorim, Thomas Frank, Unai Emery, Vincent Kompany, Xabi Alonso
- **Persib Bandung** (2): Ragnar Oratmangoen, Thom Haye
- **Persija Jakarta** (4): Marselino Ferdinan, Pratama Arhan, Rizky Ridho, Witan Sulaeman
- **Port FC** (1): Asnawi Mangkualam
- **Rayo Vallecano** (1): Emil Audero
- **Real Madrid** (20): Andriy Lunin, Antonio Rüdiger, Arda Güler, Aurélien Tchouaméni, Bernardo Silva, Brahim Díaz, Dean Huijsen, Denzel Dumfries, Éder Militão, Eduardo Camavinga, Endrick, Federico Valverde, Ibrahima Konaté, Jude Bellingham, Kylian Mbappé, Marc Cucurella, Rodrygo, Thibaut Courtois, Trent Alexander-Arnold, Vinícius Júnior
- **Sassuolo** (1): Jay Idzes
- **Tottenham Hotspur** (11): Andy Robertson, Dejan Kulusevski, Lucas Bergvall, Micky van de Ven, Mohammed Kudus, Omar Marmoush, Pedro Porro, Rodrigo Bentancur, Sandro Tonali, Savinho, Xavi Simons
- **Willem II** (1): Nathan Tjoe-A-On

## Orang karangan (NPC, keluarga, warga, pemain karangan)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Keluarga dan tokoh cerita Ronaldo | Bapak Ronaldo (karangan) | `KELUARGA-bapak` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Dokter | `DOKTER` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Guru | `GURU` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Ibu Ronaldo (karangan) | `KELUARGA-ibu` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Kakak laki-laki Ronaldo (karangan) | `KELUARGA-kakak-putra` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Kakak perempuan Ronaldo (karangan) | `KELUARGA-kakak-putri` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Ronaldo kecil di kampung | `RONALDO-kampung` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Ronaldo kecil di klub pertama | `RONALDO-klub` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Ronaldo remaja di akademi | `RONALDO-asrama` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga dan tokoh cerita Ronaldo | Ronaldo remaja sehari-hari | `RONALDO-sekolah` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: adik | `+adik` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: bapak | `+bapak` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: ibu | `+ibu` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: kakak | `+kakak` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: kakek | `+kakek` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: nenek | `+nenek` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Keluarga pemain (diracik per pemain) | Keluarga pemain: pemainnya waktu kecil | `+kecil` | mirip pemain mana pun, diracik: node kampung/keluarga.cjs <keluar.json> <id pemain>, lalu npc/alat/racik-npc.… | `kampung/keluarga.cjs` | main +7 cabang · disetujui user (25 Des 2026) |
| Orang di short yang sudah dibuat | Anggota sidang, kanan | `SIDANG-kanan` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Anggota sidang, kiri | `SIDANG-kiri` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Arteta remaja (2001) | `PARIS-mikel@remaja` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Fotografer lapangan A | `KURSI-foto-a` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Fotografer lapangan B | `KURSI-foto-b` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Fotografer lapangan C | `KURSI-foto-c` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Fotografer lapangan D | `KURSI-foto-d` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Ketua sidang | `SIDANG-ketua` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Orang kantor menelepon di pintu | `KANTOR-telepon` |  | `adegan/orang-kontrak.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pelatih Portugal 2022 (karikatur) | `KURSI-pelatih` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Pelayan sarapan hotel | `HOTEL-pelayan` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain baru karangan di hotel A | `PARIS-baru-a` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain baru karangan di hotel B | `PARIS-baru-b` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain baru karangan di hotel C | `PARIS-baru-c` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain Hull karangan, bek A | `HULL-bek-a` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain Hull karangan, bek B | `HULL-bek-b` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain Hull karangan, gelandang | `HULL-tengah` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain Hull karangan, kiper | `HULL-kiper` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain Hull karangan, penyerang | `HULL-depan` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pemain Hull karangan, sayap | `HULL-sayap` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pendukung berkumis | `KURSI-dukung-c` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Pendukung bertopi | `KURSI-dukung-a` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Pendukung putri | `KURSI-dukung-b` |  | `adegan/orang-kursi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Pengacara klub A | `SIDANG-bela-a` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pengacara klub B | `SIDANG-bela-b` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pengacara kontrak | `KANTOR-pengacara` |  | `adegan/orang-kontrak.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pengacara liga A | `SIDANG-liga-a` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pengacara liga B | `SIDANG-liga-b` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Petugas sidang | `SIDANG-petugas` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Pochettino muda (2001) | `PARIS-mauricio` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Porter hotel | `HOTEL-porter` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Resepsionis hotel | `HOTEL-resepsionis` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Ronaldo sesudah tumbuh tinggi | `AKADEMI-ronaldo-besar` |  | `adegan/orang-akademi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Ronaldo umur 11 di akademi | `AKADEMI-ronaldo-kecil` |  | `adegan/orang-akademi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Staf klub di kantor | `KANTOR-staf` |  | `adegan/orang-kontrak.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Tamu hotel berpayung | `HOTEL-payung` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Tamu hotel membaca koran | `HOTEL-koran` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| Orang di short yang sudah dibuat | Teman akademi berambut keriting | `AKADEMI-teman-b` |  | `adegan/orang-akademi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang di short yang sudah dibuat | Teman akademi berambut pirang | `AKADEMI-teman-a` |  | `adegan/orang-akademi.json` | main +3 cabang · lihat catatan di berkasnya |
| Orang umum (NPC) | Anak bersepeda | `NPC-anak-sepeda` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Anak gawang | `NPC-anak-gawang` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Anak gawang putri | `NPC-anak-gawang-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Anak kampung | `NPC-anak` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Anak kampung putri | `NPC-anak-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Asisten pelatih | `NPC-asisten-pelatih` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Bapak kampung | `NPC-bapak` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Fotografer | `NPC-fotografer` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Hakim garis | `NPC-hakim-garis` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Ibu kampung | `NPC-ibu` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Juru kamera | `NPC-juru-kamera` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Kakek kampung | `NPC-kakek` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Komentator | `NPC-komentator` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Komentator putri | `NPC-komentator-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Nenek kampung | `NPC-nenek` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Pelatih | `NPC-pelatih` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Penjaga warung | `NPC-penjaga-warung` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Petugas keamanan | `NPC-keamanan` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Petugas keamanan putri | `NPC-keamanan-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Suporter | `NPC-suporter` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Suporter putri | `NPC-suporter-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Tim medis | `NPC-medis` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Tim medis putri | `NPC-medis-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Wartawan | `NPC-wartawan` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Wasit | `NPC-wasit` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Orang umum (NPC) | Wasit cadangan | `NPC-wasit-cadangan` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| Tim karangan | Bek kanan karangan, pirang | `KARANGAN-bek-c` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Bek karangan cadangan, kepang | `KARANGAN-bek-e` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Bek kiri karangan, keriting | `KARANGAN-bek-d` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Bek tengah karangan A | `KARANGAN-bek-a` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Bek tengah karangan B, berewok merah | `KARANGAN-bek-b` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Gelandang karangan A | `KARANGAN-tengah` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Gelandang karangan B, berewok tipis | `KARANGAN-tengah-b` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Gelandang karangan C, afro | `KARANGAN-tengah-c` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Kiper karangan, cadangan | `KARANGAN-kiper-b` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Kiper karangan, utama | `KARANGAN-kiper` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Pelatih karangan berjas | `KARANGAN-pelatih` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Penyerang karangan A | `KARANGAN-depan` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Penyerang karangan B, cadangan | `KARANGAN-depan-b` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Sayap karangan A | `KARANGAN-sayap` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Tim karangan | Sayap karangan B, jambul | `KARANGAN-sayap-b` | pemain karangan, kaus bisa diganti (resep/tim) | `resep/tim/orang.json` | main +1 cabang · disetujui user 27 Des 2026 |
| Warga dan pemain kecil di kampung halaman | Anak Brasil 1 | `BRASIL-anak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak Brasil 2 | `BRASIL-anak2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak Inggris 1 | `INGGRIS-anak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak Inggris 2 | `INGGRIS-anak2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak putri Brasil | `BRASIL-putri` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak putri Inggris | `INGGRIS-putri` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak Senegal 1 | `SENEGAL-anak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak Senegal 2 | `SENEGAL-anak2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Anak Senegal 3 | `SENEGAL-anak3` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Bapak Inggris | `INGGRIS-bapak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Ibu Brasil | `BRASIL-ibu` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Ibu Senegal | `SENEGAL-ibu` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Kakek Senegal | `SENEGAL-kakek` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Messi kecil di kampung | `MESSI-kampung` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Messi kecil di klub pertama | `MESSI-klub` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Nenek Messi (karangan) | `ROSARIO-nenek` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Teman kecil Messi 1 | `ROSARIO-teman` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| Warga dan pemain kecil di kampung halaman | Teman kecil Messi 2 | `ROSARIO-teman2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |

## Stadion

| Stadion | Kunci | Kota dan tim |
|---|---|---|
| Stadion Daerah (fantasi) | `fantasi-daerah` | - |
| Stadion Klasik (fantasi) | `fantasi-klasik` | - |
| Stadion Megah (fantasi) | `fantasi-megah` | - |
| Abe Lenstra Stadion | `abe-lenstra` | Heerenveen · Heerenveen |
| AFAS Stadion | `afas-stadion` | Alkmaar · AZ Alkmaar |
| Agia Sophia Stadium (OPAP Arena) | `opap-arena` | Nea Filadelfeia · AEK Athens |
| Ahmad bin Ali Stadium | `ahmad-bin-ali` | Al Rayyan · Al-Rayyan |
| Al-Awwal Park | `al-awwal-park` | Riyadh · Al-Nassr, Al-Diriyah |
| Al-Shamal SC Stadium | `al-shamal-sc` | Madinat ash Shamal · Al-Shamal |
| Allianz Arena | `allianz-arena` | Munich · Bayern Munich |
| Allianz Riviera | `allianz-riviera` | Nice · Nice |
| Allianz Stadium | `allianz-stadium-turin` | Turin · Juventus |
| American Express Stadium | `amex-stadium` | Brighton · Brighton |
| Anfield | `anfield` | Liverpool · Liverpool |
| Aramco Stadium | `aramco-stadium` | Al Khobar · Al-Qadsiah |
| Audi Field | `audi-field` | Washington D.C. · Washington Spirit |
| Banten International Stadium | `banten-international-stadium` | Serang · Dewa United, Persita Tangerang |
| BayArena | `bayarena` | Leverkusen · Bayer Leverkusen |
| BG Stadium | `bg-stadium` | Pathum Thani · BG Pathum United |
| Bluenergy Stadium | `bluenergy-stadium` | Udine · Udinese |
| BMO Stadium | `bmo-stadium` | Los Angeles · LAFC |
| Bodrum İlçe Stadyumu | `bodrum-ilce` | Bodrum · Bodrumspor |
| Borussia-Park | `borussia-park` | Monchengladbach · Borussia Monchengladbach |
| Bosuilstadion | `bosuil` | Antwerp · Royal Antwerp |
| Bramall Lane | `bramall-lane` | Sheffield · Sheffield United |
| Cairo International Stadium | `cairo-international` | Cairo · Al Ahly, EGY |
| Çaykur Didi Stadium | `caykur-didi` | Rize · Rizespor |
| Cegeka Arena | `cegeka-arena` | Genk · Genk |
| Celtic Park | `celtic-park` | Glasgow · Celtic |
| Centennial Stadium | `centennial-stadium` | Centennial · Denver Summit |
| Chang Arena | `chang-arena` | Buriram · Buriram United |
| Chobani Stadium Sukru Saracoglu | `sukru-saracoglu` | Istanbul · Fenerbahce |
| City Ground | `city-ground` | Nottingham · Nottingham Forest |
| CPKC Stadium | `cpkc-stadium` | Kansas City · Kansas City Current |
| Craven Cottage | `craven-cottage` | London · Fulham |
| Daiwa House Premist Dome (Sapporo Dome) | `sapporo-dome` | Sapporo · Consadole Sapporo |
| De Adelaarshorst | `de-adelaarshorst` | Deventer · Go Ahead Eagles |
| De Grolsch Veste | `de-grolsch-veste` | Enschede · FC Twente |
| Decathlon Arena - Stade Pierre-Mauroy | `stade-pierre-mauroy` | Villeneuve-d'Ascq · Lille |
| Deutsche Bank Park | `waldstadion-frankfurt` | Frankfurt · Eintracht Frankfurt |
| Dignity Health Sports Park | `dignity-health-sports-park` | Carson · LA Galaxy |
| Edion Peace Wing Hiroshima | `edion-peace-wing` | Hiroshima · Sanfrecce Hiroshima |
| EGO Stadium (Al-Ettifaq Club Stadium) | `ego-stadium` | Dammam · Al-Ettifaq |
| Elland Road | `elland-road` | Leeds · Leeds United |
| Emirates Stadium | `emirates-stadium` | London · Arsenal |
| Estadi Ciutat de València | `ciutat-de-valencia` | Valencia · Levante |
| Estadi Montilivi | `montilivi` | Girona · Girona |
| Estadio Akron | `estadio-akron` | Zapopan · Guadalajara |
| Estadio Atanasio Girardot | `atanasio-girardot` | Medellin · Atletico Nacional |
| Estadio Banorte (Azteca) | `estadio-azteca` | Mexico City · Club America, Atlante, Cruz Azul, MEX |
| Estadio BBVA | `estadio-bbva` | Guadalupe (Monterrey) · Monterrey |
| Estadio Beira-Rio | `beira-rio` | Porto Alegre · Internacional |
| Estadio Caliente | `estadio-caliente` | Tijuana · Tijuana |
| Estadio da Luz | `estadio-da-luz` | Lisbon · Benfica |
| Estadio de La Cartuja | `la-cartuja` | Sevilla · Real Betis, ESP |
| Estadio de la Cerámica | `estadio-de-la-ceramica` | Villarreal · Villarreal |
| Estadio de Riazor | `riazor` | A Coruna · Deportivo La Coruna |
| Estadio de Vallecas | `estadio-vallecas` | Madrid · Rayo Vallecano |
| Estadio do Dragao | `estadio-do-dragao` | Porto · Porto |
| Estadio Jalisco | `estadio-jalisco` | Guadalajara · Atlas |
| Estadio Jose Alvalade | `estadio-jose-alvalade` | Lisbon · Sporting CP, POR |
| Estadio Mas Monumental | `monumental` | Buenos Aires · River Plate, ARG |
| Estadio Municipal de Braga | `estadio-municipal-braga` | Braga · Braga |
| Estadio Municipal de Butarque | `butarque` | Leganés · Leganes |
| Estadio Nemesio Diez | `estadio-nemesio-diez` | Toluca · Toluca |
| Estadio Nilton Santos (Engenhao) | `nilton-santos` | Rio de Janeiro · Botafogo |
| Estadio Universitario | `estadio-universitario` | San Nicolas de los Garza · Tigres |
| Etihad Stadium | `etihad-stadium` | Manchester · Manchester City |
| Europa-Park Stadion | `europa-park-stadion` | Freiburg · Freiburg |
| Fortuna Sittard Stadion | `fortuna-sittard-stadion` | Sittard · Fortuna Sittard |
| Gelora Bandung Lautan Api | `gelora-bandung-lautan-api` | Bandung · Persib Bandung |
| Georgios Karaiskakis Stadium | `karaiskakis` | Piraeus · Olympiacos |
| Gillette Stadium | `gillette-stadium` | Foxborough · New England Revolution |
| Groupama Stadium | `groupama-stadium` | Lyon · Lyon |
| Gtech Community Stadium | `gtech-community-stadium` | London · Brentford |
| Hamad bin Khalifa Stadium | `hamad-bin-khalifa` | Doha · Al-Ahli Doha |
| Hang Day Stadium | `hang-day` | Hanoi · Cong An Ha Noi |
| Hayes Lane (CopperJax Community Stadium) | `hayes-lane` | Bromley · London City Lionesses |
| Hill Dickinson Stadium | `hill-dickinson-stadium` | Liverpool · Everton |
| Ibrox Stadium | `ibrox-stadium` | Glasgow · Rangers |
| Inter&Co Stadium | `inter-co-stadium` | Orlando · Orlando City, Orlando Pride |
| Jakarta International Stadium | `jakarta-international-stadium` | Jakarta · Persija Jakarta |
| Jan Breydelstadion | `jan-breydel` | Bruges · Club Brugge |
| Jassim bin Hamad Stadium | `jassim-bin-hamad` | Doha · Al-Sadd |
| Johan Cruijff ArenA | `johan-cruijff-arena` | Amsterdam · Ajax, NED |
| King Abdullah Sports City (Alinma Stadium) | `king-abdullah-sports-city` | Jeddah · Al-Ittihad, Al-Ahli, KSA |
| King Power Stadium | `king-power-stadium` | Leicester · Leicester City |
| Kingdom Arena | `kingdom-arena` | Riyadh · Al-Hilal |
| Koning Willem II Stadion | `koning-willem-ii` | Tilburg · Willem II |
| Konya Metropolitan Municipality Stadium | `konya-metropolitan` | Konya · Konyaspor |
| La Bombonera | `bombonera` | Buenos Aires · Boca Juniors |
| London Stadium | `london-stadium` | London · West Ham United |
| Machida GION Stadium | `machida-gion-stadium` | Machida · Machida Zelvia |
| Mapei Stadium - Citta del Tricolore | `mapei-stadium` | Reggio Emilia · Sassuolo |
| Maracana | `maracana` | Rio de Janeiro · Flamengo, Fluminense, BRA |
| MCH Arena | `mch-arena` | Herning · Midtjylland |
| Mercedes-Benz Stadium | `mercedes-benz-stadium` | Atlanta · Atlanta United |
| Merkur Arena | `merkur-arena` | Graz · Sturm Graz |
| Mestalla | `mestalla` | Valencia · Valencia |
| Mewa Arena | `mewa-arena` | Mainz · Mainz |
| MHPArena | `mhparena-stuttgart` | Stuttgart · VfB Stuttgart |
| MKM Stadium | `mkm-stadium` | Hull · Hull City |
| Molineux Stadium | `molineux` | Wolverhampton · Wolverhampton Wanderers |
| Nelson Mandela Bay Stadium | `nelson-mandela-bay` | Gqeberha · Chippa United |
| Neo Quimica Arena | `neo-quimica-arena` | Sao Paulo · Corinthians |
| New Balance Arena | `new-balance-arena-bergamo` | Bergamo · Atalanta |
| Nu Stadium (Miami Freedom Park) | `nu-stadium` | Miami · Inter Miami |
| Nubank Parque (Allianz Parque) | `nubank-parque` | Sao Paulo · Palmeiras |
| Old Trafford | `old-trafford` | Manchester · Manchester United |
| Olympic Stadium Spyros Louis (OAKA) | `oaka` | Athens · Panathinaikos |
| Parc des Princes | `parc-des-princes` | Paris · Paris Saint-Germain |
| Parken | `parken` | Copenhagen · Copenhagen, DEN |
| Pars Stadium | `pars-stadium` | Shiraz · Fajr Sepasi |
| PAT Stadium | `pat-stadium` | Bangkok · Port FC |
| PayPal Park | `paypal-park` | San Jose · San Jose Earthquakes |
| Philips Stadion | `philips-stadion` | Eindhoven · PSV |
| Portman Road | `portman-road` | Ipswich · Ipswich Town |
| PreZero Arena | `prezero-arena` | Sinsheim · Hoffenheim |
| Providence Park | `providence-park` | Portland · Portland Thorns |
| Racecourse Ground | `racecourse-ground` | Wrexham · Wrexham |
| Rajko Mitić Stadium | `rajko-mitic` | Belgrade · Red Star Belgrade, SRB |
| Ramón Sánchez-Pizjuán | `sanchez-pizjuan` | Sevilla · Sevilla |
| RAMS Park | `rams-park` | Istanbul · Galatasaray |
| Rashid Stadium | `rashid-stadium` | Dubai · Shabab Al-Ahli |
| Reale Arena (Anoeta) | `anoeta` | San Sebastian · Real Sociedad |
| Red Bull Arena | `red-bull-arena-leipzig` | Leipzig · RB Leipzig |
| Riyadh Air Metropolitano | `metropolitano` | Madrid · Atletico Madrid |
| Roazhon Park | `roazhon-park` | Rennes · Rennes |
| RZD Arena | `rzd-arena` | Moscow · Lokomotiv Moscow |
| San Mamés | `san-mames` | Bilbao · Athletic Bilbao |
| Santiago Bernabéu | `santiago-bernabeu` | Madrid · Real Madrid |
| Selhurst Park | `selhurst-park` | London · Crystal Palace |
| Senol Gunes Stadium (Papara Park) | `senol-gunes` | Trabzon · Trabzonspor |
| SHG Arena (Al-Shabab Club Stadium) | `shg-arena` | Riyadh · Al-Shabab, Al-Riyadh |
| Signal Iduna Park | `westfalenstadion` | Dortmund · Borussia Dortmund |
| Soevereinstadion | `soevereinstadion` | Lommel · Lommel |
| Soldier Field | `soldier-field` | Chicago · Chicago Fire |
| Sports Illustrated Stadium | `sports-illustrated-stadium` | Harrison · Gotham FC |
| Spotify Camp Nou | `spotify-camp-nou` | Barcelona · Barcelona |
| St James' Park | `st-james-park` | Newcastle · Newcastle United |
| St Mary's Stadium | `st-marys` | Southampton · Southampton |
| Stade Bollaert-Delelis | `stade-bollaert-delelis` | Lens · Lens |
| Stade de la Meinau | `stade-de-la-meinau` | Strasbourg · Strasbourg |
| Stade Louis-II | `stade-louis-ii` | Monaco · Monaco |
| Stade Saputo | `stade-saputo` | Montreal · CF Montreal |
| Stade Velodrome | `stade-velodrome` | Marseille · Marseille |
| Stadio Artemio Franchi | `stadio-artemio-franchi` | Florence · Fiorentina |
| Stadio Diego Armando Maradona | `stadio-maradona` | Naples · Napoli |
| Stadio Giuseppe Meazza (San Siro) | `san-siro` | Milan · Inter Milan, AC Milan |
| Stadio Giuseppe Sinigaglia | `stadio-giuseppe-sinigaglia` | Como · Como |
| Stadio Luigi Ferraris | `luigi-ferraris` | Genoa · Genoa |
| Stadio Olimpico | `stadio-olimpico-roma` | Rome · Roma, Lazio, ITA |
| Stadio Olimpico Grande Torino | `stadio-grande-torino` | Turin · Torino |
| Stadio Renato Dall'Ara | `stadio-renato-dallara` | Bologna · Bologna |
| Stadion Feijenoord (De Kuip) | `de-kuip` | Rotterdam · Feyenoord |
| Stadion Galgenwaard | `stadion-galgenwaard` | Utrecht · FC Utrecht |
| Stadion Gelora Bung Tomo | `gelora-bung-tomo` | Surabaya · Persebaya Surabaya |
| Stadion Jatidiri | `jatidiri` | Semarang · Java United |
| Stadion Kanjuruhan | `kanjuruhan` | Kepanjen (Malang) · Arema |
| Stadion Kapten I Wayan Dipta | `kapten-i-wayan-dipta` | Gianyar · Bali United |
| Stadion Maguwoharjo | `maguwoharjo` | Sleman · PSS Sleman |
| Stadion Patriot Candrabhaga | `patriot-candrabhaga` | Bekasi · Semen Padang |
| Stadion Segiri | `segiri` | Samarinda · Borneo FC |
| Stadion Sultan Agung | `sultan-agung` | Bantul · PSIM Yogyakarta |
| Stadium of Light | `stadium-of-light` | Sunderland · Sunderland |
| Stadium Sultan Ibrahim | `sultan-ibrahim` | Iskandar Puteri · Johor Darul Ta'zim |
| Stamford Bridge | `stamford-bridge` | London · Chelsea |
| Swansea.com Stadium | `swansea-com-stadium` | Swansea · Swansea City |
| Thani bin Jassim Stadium | `thani-bin-jassim` | Doha · Al-Gharafa |
| Thien Truong Stadium | `thien-truong` | Nam Dinh · Nam Dinh |
| Tottenham Hotspur Stadium | `tottenham-hotspur-stadium` | London · Tottenham Hotspur |
| Tupras Stadium | `tupras-stadium` | Istanbul · Besiktas |
| Turf Moor | `turf-moor` | Burnley · Burnley |
| Ulsan Munsu Football Stadium | `ulsan-munsu` | Ulsan · Ulsan HD |
| Unipol Domus | `unipol-domus` | Cagliari · Cagliari |
| Veltins-Arena | `veltins-arena` | Gelsenkirchen · Schalke 04 |
| Vila Belmiro | `vila-belmiro` | Santos · Santos |
| Villa Park | `villa-park` | Birmingham · Aston Villa |
| Vitality Stadium | `vitality-stadium` | Bournemouth · Bournemouth |
| Volkswagen Arena | `volkswagen-arena` | Wolfsburg · Wolfsburg |
| Weserstadion | `weserstadion` | Bremen · Werder Bremen |
| WWK Arena | `wwk-arena` | Augsburg · Augsburg |
| Yankee Stadium | `yankee-stadium` | New York · New York City FC |
| Yodoko Sakura Stadium | `yodoko-sakura` | Osaka · Cerezo Osaka |
| Zabeel Stadium | `zabeel-stadium` | Dubai · Al-Wasl |
| Accor Stadium (Stadium Australia) | `stadium-australia` | Sydney · AUS |
| Accra Sports Stadium | `accra-sports` | Accra · GHA |
| Anton Malatinsky Stadium | `anton-malatinsky-stadion` | Trnava · UKR |
| Aviva Stadium | `aviva-stadium` | Dublin · IRL |
| Azadi Stadium | `azadi-stadium` | Tehran · IRN |
| Bingu National Stadium | `bingu-national-stadium` | Lilongwe · MWI |
| BMO Field | `bmo-field` | Toronto · CAN |
| Boris Paichadze Dinamo Arena | `boris-paichadze-dinamo-arena` | Tbilisi · GEO |
| Bukit Jalil National Stadium | `bukit-jalil` | Kuala Lumpur · MAS |
| Cardiff City Stadium | `cardiff-city-stadium` | Cardiff · WAL |
| Ernst-Happel-Stadion | `ernst-happel-stadion` | Vienna · AUT |
| Estadio Centenario | `centenario` | Montevideo · URU |
| Estadio Defensores del Chaco | `estadio-defensores-del-chaco` | Asuncion · PAR |
| Estadio Metropolitano Roberto Meléndez | `metropolitano-barranquilla` | Barranquilla · COL |
| Estadio Nacional Julio Martinez Pradanos | `estadio-nacional-chile` | Santiago · CHI |
| Estadio Rodrigo Paz Delgado | `estadio-rodrigo-paz-delgado` | Quito · ECU |
| Fortuna Arena (Eden) | `fortuna-arena-eden` | Prague · CZE |
| Godswill Akpabio International Stadium | `godswill-akpabio` | Uyo · NGA |
| Hampden Park | `hampden-park` | Glasgow · SCO |
| Kocaeli Stadium | `kocaeli-stadium` | Izmit · TUR |
| Levy Mwanawasa Stadium | `levy-mwanawasa-stadium` | Ndola · ZAM |
| My Dinh National Stadium | `my-dinh-stadium` | Hanoi · VIE |
| Olympiastadion Berlin | `olympiastadion-berlin` | Berlin · GER |
| PGE Narodowy | `pge-narodowy` | Warsaw · POL |
| Puskas Arena | `puskas-arena` | Budapest · HUN |
| Rajamangala National Stadium | `rajamangala-stadium` | Bangkok · THA |
| Saitama Stadium 2002 | `saitama-2002` | Saitama · JPN |
| Seoul World Cup Stadium | `seoul-world-cup` | Seoul · KOR |
| SoFi Stadium | `sofi-stadium` | Inglewood · USA |
| St. Jakob-Park | `st-jakob-park` | Basel · SUI |
| Stade Abdoulaye Wade | `abdoulaye-wade` | Diamniadio · SEN |
| Stade de France | `stade-de-france` | Saint-Denis · FRA |
| Stade de Franceville | `stade-de-franceville` | Franceville · GAB |
| Stade des Martyrs | `stade-des-martyrs` | Kinshasa · COD |
| Stade du 26 Mars | `stade-du-26-mars` | Bamako · MLI |
| Stade du 28 Septembre | `stade-28-septembre` | Conakry · GUI |
| Stade du 4-Aout | `stade-du-4-aout` | Ouagadougou · BFA |
| Stade Hocine Aït Ahmed | `hocine-ait-ahmed` | Tizi Ouzou · ALG |
| Stade Olympique Alassane Ouattara | `alassane-ouattara` | Abidjan (Ébimpé) · CIV |
| Stade Prince Moulay Abdellah | `moulay-abdellah` | Rabat · MAR |
| Stade Roi Baudouin | `king-baudouin` | Brussels · BEL |
| Stade Roumdé Adjia | `roumde-adjia` | Garoua · CMR |
| Stadion Poljud | `poljud` | Split · CRO |
| Stadion Stozice | `stozice` | Ljubljana · SVN |
| Stadion Utama Gelora Bung Karno | `gelora-bung-karno` | Jakarta · IDN |
| Strawberry Arena (Nationalarenan) | `strawberry-arena` | Solna · SWE |
| Tehelne pole | `tehelne-pole` | Bratislava · SVK |
| Toumba Stadium | `toumba-stadium` | Thessaloniki · GRE |
| Ullevaal Stadion | `ullevaal` | Oslo · NOR |
| Wembley Stadium | `wembley` | London · ENG |

## Resep suasana (cahaya, cuaca, warna, bunyi)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Suasana dibuang, hijau pucat | `dibuang` | Hijau kebiruan dan pucat. Dicadangkan, dijual, tidak dipanggil · YTResepSuasana.bidikan('dibuang') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana hangat keluarga | `keluarga` | Jingga hangat, lampu rumah. Rumah, ibu, foto lama · YTResepSuasana.bidikan('keluarga') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana hujan malam di stadion | `hujan-stadion` | Hujan miring kena lampu sorot, rumput basah berkilap. Laga berat, pemain kalah · YTResepSuasana.bidikan('huja… | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana kabut pagi | `kabut-pagi` | Kabut tebal dekat tanah, cahaya lembut tanpa bayangan tajam. Latihan subuh, ragu · YTResepSuasana.bidikan('ka… | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana kantor dan ruang sidang | `kantor` | Neon datar dan sedikit dingin. Kontrak, rapat, sidang, ruang pers · YTResepSuasana.bidikan('kantor') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana kilas balik | `kilas-balik` | Pudar dan hangat, tepi gelap. Masa kecil, kenangan · YTResepSuasana.bidikan('kilas-balik') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana laga, putih dingin | `laga` | Putih dingin dan tajam. Di lapangan, saat main · YTResepSuasana.bidikan('laga') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana malam sepi | `malam` | Cahaya bulan kebiruan, tanpa lampu stadion. Menyelinap latihan, sendirian · YTResepSuasana.bidikan('malam') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana malam, lampu stadion | `lampu-stadion` | Lampu sorot putih dari atas, langit hitam. Laga malam · YTResepSuasana.bidikan('lampu-stadion') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana pagi cerah | `pagi` | Matahari rendah dan hangat, langit biru muda. Awal hari, harapan · YTResepSuasana.bidikan('pagi') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana ruang ganti, biru gelap | `ruang-ganti` | Biru gelap, lampu neon. Sebelum laga, sesudah kalah · YTResepSuasana.bidikan('ruang-ganti') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana salju | `salju` | Langit putih kelabu, salju turun dan menumpuk. Musim dingin Eropa, laga tandang jauh · YTResepSuasana.bidikan… | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana senja | `senja` | Langit ungu kemerahan, matahari hampir hilang, kabut tipis. Akhir sesuatu · YTResepSuasana.bidikan('senja') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana siang terang | `siang` | Matahari tinggi, bayangan pendek. Latihan, laga sore hari · YTResepSuasana.bidikan('siang') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Suasana sore keemasan | `sore` | Cahaya jingga dari samping, bayangan panjang. Kenangan, pulang · YTResepSuasana.bidikan('sore') | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |

## Resep gerak kamera dan pola adegan

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Kamera dari atas kepala | `dariAtas` | Kamera di atas kepala menatap ke bawah. Untuk yang tertekan, dimarahi, kalah · YTResepKamera.buat('dariAtas',… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera dari bawah | `dariBawah` | Kamera setinggi pinggang menatap ke atas. Untuk yang berkuasa: pelatih, presiden klub, wasit · YTResepKamera.… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera dari benda ke muka | `bendaKeMuka` | Mulai dari benda di tangan (HP, surat, kontrak, foto), naik ke muka yang memegangnya · YTResepKamera.buat('be… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera dari mata tokoh | `mata` | Kamera di mata tokoh, tangannya sendiri boleh masuk layar. Untuk pembuka · YTResepKamera.buat('mata', {…}) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera diam, fokus pindah | `fokusPindah` | Kamera hampir diam; yang tajam pindah dari benda di depan ke muka di belakang (atau sebaliknya) · YTResepKame… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera dua muka dari samping | `duaSamping` | Dua orang dari samping dalam satu bidikan, kamera bergeser pelan. Untuk momen jujur. Di layar tegak kamera se… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera ikut dari belakang | `ikutBelakang` | Mengikuti punggung tokoh yang berjalan, lewat bahunya. Masuk lorong, ke lapangan, pergi · YTResepKamera.buat(… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera lewat bahu | `lewatBahu` | Dari belakang bahu A ke muka B. Bahu A buram menutup 1/4 sampai 1/2 layar. Untuk ngobrol berdua · YTResepKame… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera maju pelan ke muka | `dorong` | Mendekat terus ke muka. Untuk tegang dan saat tokoh sadar sesuatu · YTResepKamera.buat('dorong', {…}) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera melayang pelan | `melayang` | Hampir diam, bergeser beberapa senti. Pengganti kamera diam (diam total hanya untuk lelucon atau haru) · YTRe… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera menyapu cepat | `sapuan` | Kamera berputar cepat dari satu titik ke titik lain. Hanya untuk kejutan; pasang garis gerak (vfx/layar.js) d… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera mundur pelan | `mundur` | Menjauh pelan dari muka sampai ruangnya terlihat. Untuk haru, sampai 14 detik · YTResepKamera.buat('mundur', … | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera naik tinggi | `naik` | Dari muka naik tinggi sampai tokoh kecil di tengah tempatnya. Untuk menang, atau sendirian di akhir · YTResep… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera setinggi rumput | `setinggiRumput` | Kamera 12 cm di atas rumput mengikuti bola dan sepatu dari samping · YTResepKamera.buat('setinggiRumput', {…}) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kamera terhalang lalu terbuka | `bukaTutup` | Mulai tertutup benda atau punggung di depan, kamera bergeser, lalu terbuka ke muka atau informasi · YTResepKa… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Urutan adegan: dimarahi | `pola-dimarahi` | 15-20 detik, urutan bidikan HIS · YTResepKamera.rangkai('dimarahi', peran) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Urutan adegan: haru | `pola-haru` | 25-30 detik, urutan bidikan HIS · YTResepKamera.rangkai('haru', peran) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Urutan adegan: menang | `pola-menang` | 20 detik, urutan bidikan HIS · YTResepKamera.rangkai('menang', peran) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Urutan adegan: menunggu hasil | `pola-menunggu` | 20-25 detik, urutan bidikan HIS · YTResepKamera.rangkai('menunggu', peran) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Urutan adegan: ngobrol berdua | `pola-ngobrol` | 20-25 detik, urutan bidikan HIS · YTResepKamera.rangkai('ngobrol', peran) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Urutan adegan: serangan | `pola-serangan` | 15-20 detik, urutan bidikan HIS · YTResepKamera.rangkai('serangan', peran) | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |

## Pose memegang benda

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Angkat piala | `angkatPiala` | Piala diangkat tinggi dengan tangan kanan di samping kepala, tangan kiri mengepal. Juara · benda piala-juara … | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Baca surat | `baca` | Surat bersampul dipegang dua tangan di depan dada. Surat, kontrak, berita acara · benda cerita-surat · YTRese… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Bawa piala | `bawaPiala` | Piala dipegang di kedua gagangnya di depan dada. Foto juara, serah terima piala · benda piala-juara · YTResep… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kepit bola | `kepitBola` | Bola dikepit lengan kanan di pinggang. Masuk lapangan, latihan, pulang · benda bola · YTResepPegang.pasang(P,… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Lihat HP | `hp` | HP di tangan kiri depan dada, mata ke layar. Membaca berita, pesan, media sosial · benda cerita-hp · YTResepP… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Motret | `motret` | Kamera wartawan dipegang dua tangan di bawah mata, dibidik lewat layar belakang. Wartawan, penonton · benda p… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Pegang bola dua tangan | `pelukBola` | Bola diapit dua telapak di depan perut. Anak gawang, pemain sebelum penalti · benda bola · YTResepPegang.pasa… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Pegang botol minum | `botol` | Botol minum tegak di tangan kanan depan dada. Jeda laga, latihan, sesudah minum · benda orang-botol-minum · Y… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Pegang mikrofon | `mikrofon` | Mikrofon di tangan kanan di depan mulut. Jumpa pers, wawancara, pidato · benda pers-mikrofon · YTResepPegang.… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Rangkul bahu | `rangkul` | Lengan kiri merangkul bahu orang di kirinya (jarak 0,48 m). Pelatih dan pemain, teman · YTResepPegang.pasang(… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Telepon di telinga | `telepon` | HP di telinga kanan, tangan kiri bebas. Ditelepon agen, kabar transfer · benda cerita-hp · YTResepPegang.pasa… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |

## Pose tangan orang di tempat cerita

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Dua tangan merangkul | `rangkulDua` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'rangkulDua' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan di atas meja | `meja` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'meja' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan di pinggang | `pinggang` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'pinggang' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan kanan merangkul | `rangkulKanan` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'rangkulKanan' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan kiri merangkul | `rangkulKiri` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'rangkulKiri' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan melambai | `lambai` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'lambai' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan mengepal | `kepal` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'kepal' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan menulis | `tulis` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'tulis' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan santai | `santai` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'santai' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tangan terangkat | `angkat` | pose orang di tempat cerita: YTLatar.orang(…, { tangan: 'angkat' }) | `latar/orang-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Gaya tulisan di layar

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Angka besar | `angka` | Statistik besar yang menghitung naik, label di bawahnya, mis. 37 GOALS IN 2026. Hanya angka yang ada sumberny… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Judul bab | `judul` | Judul bab pendek di tengah, garis tipis melebar lalu judulnya merenggang. Untuk ganti babak cerita atau lompa… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Kutipan | `kutipan` | Ucapan yang benar-benar ada sumbernya, kata demi kata muncul, nama pengucap dan sumber di bawah. Jangan untuk… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Menit laga | `jam` | Menit besar dan skor kecil di kiri atas selama adegan main bola, mis. 89' MAN CITY 2-1 HULL. Menit berjalan k… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Nama tokoh | `nama` | Nama dan peran di sepertiga bawah (di atas batas aman), garis warna tim lebih dulu lalu namanya terbuka. Supa… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Papan skor | `skor` | Papan skor ringkas di tengah atas: nama tim, strip warna tim (tanpa lambang), skor, menit. Turun dari atas; s… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Rumor | `rumor` | Cap kuning REPORT · NOT CONFIRMED dan sumbernya, tiap kali narator menyebut "reports say". Muncul seperti dic… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Sumber | `sumber` | Sumber kecil di bawah, tepat di atas batas aman, mis. Source: ESPN. Pudar masuk dan keluar · YTTulisan.gambar… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Tanggal dan tempat | `waktu` | Kartu kiri atas tiap ganti laga atau lompat waktu: tanggal, tempat, lawan, babak. Diketik · YTTulisan.gambar(… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| Tenggat mengecil | `hitung` | Angka tenggat besar yang menghitung mundur, mis. 21 DAYS LEFT → 1 DAY LEFT. Untuk jam berdetak di cerita · YT… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |

## Efek (VFX)

Gambar: [pratinjau-efek.jpg](../vfx/pratinjau-efek.jpg)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Bola, gerak, perasaan, tenaga alam | Angin puting beliung | `beliung` | YTVfx.buat(THREE, 'beliung', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Asap suar | `asapSuar` | YTVfx.buat(THREE, 'asapSuar', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Aura semangat | `aura` | YTVfx.buat(THREE, 'aura', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Awan murung di atas kepala | `awanMurung` | YTVfx.buat(THREE, 'awanMurung', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bayangan tertinggal | `bayangan` | YTVfx.buat(THREE, 'bayangan', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Benturan | `benturan` | YTVfx.buat(THREE, 'benturan', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola air | `jejakAir` | YTVfx.buat(THREE, 'jejakAir', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola api | `jejakApi` | YTVfx.buat(THREE, 'jejakApi', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola bayangan | `jejakGelap` | YTVfx.buat(THREE, 'jejakGelap', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola bor | `spiralBor` | YTVfx.buat(THREE, 'spiralBor', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola es | `jejakEs` | YTVfx.buat(THREE, 'jejakEs', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola kembar tiga | `bolaHantu` | YTVfx.buat(THREE, 'bolaHantu', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Bola petir | `jejakPetir` | YTVfx.buat(THREE, 'jejakPetir', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Cahaya di belakang tokoh | `sinarPenting` | YTVfx.buat(THREE, 'sinarPenting', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Cipratan air | `cipratanAir` | YTVfx.buat(THREE, 'cipratanAir', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Dapat ide (lampu menyala) | `lampuIde` | YTVfx.buat(THREE, 'lampuIde', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Debu lari | `debuLari` | YTVfx.buat(THREE, 'debuLari', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Debu tanah | `debuTanah` | YTVfx.buat(THREE, 'debuTanah', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Detak jantung | `detak` | YTVfx.buat(THREE, 'detak', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Garis kecepatan | `garisLari` | YTVfx.buat(THREE, 'garisLari', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Hati | `hati` | YTVfx.buat(THREE, 'hati', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Hentakan mendarat | `cincinDarat` | YTVfx.buat(THREE, 'cincinDarat', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Hujan bintang emas | `bintangTurun` | YTVfx.buat(THREE, 'bintangTurun', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Jaring bergetar | `jaringMeledak` | YTVfx.buat(THREE, 'jaringMeledak', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Jejak angin | `jejakAngin` | YTVfx.buat(THREE, 'jejakAngin', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Jejak daun | `jejakDaun` | YTVfx.buat(THREE, 'jejakDaun', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Jejak pelangi | `jejakPelangi` | YTVfx.buat(THREE, 'jejakPelangi', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Kembang api | `kembangApi` | YTVfx.buat(THREE, 'kembangApi', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Kilat kamera penonton | `kilatKamera` | YTVfx.buat(THREE, 'kilatKamera', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Kilau keren | `kilau` | YTVfx.buat(THREE, 'kilau', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Konfeti | `konfeti` | YTVfx.buat(THREE, 'konfeti', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Kristal es | `kristalEs` | YTVfx.buat(THREE, 'kristalEs', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Kubah pelindung | `perisai` | YTVfx.buat(THREE, 'perisai', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Ledakan | `ledakan` | YTVfx.buat(THREE, 'ledakan', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Lingkaran tenaga | `lingkaranTenaga` | YTVfx.buat(THREE, 'lingkaranTenaga', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Lubang hitam | `lubangHitam` | YTVfx.buat(THREE, 'lubangHitam', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Marah berasap | `marah` | YTVfx.buat(THREE, 'marah', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Meriam kertas | `meriamKertas` | YTVfx.buat(THREE, 'meriamKertas', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Ombak besar | `ombak` | YTVfx.buat(THREE, 'ombak', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Percikan meluncur di rumput | `seretan` | YTVfx.buat(THREE, 'seretan', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Pita kertas | `pitaKertas` | YTVfx.buat(THREE, 'pitaKertas', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Pusing | `pusing` | YTVfx.buat(THREE, 'pusing', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Rumput muncrat | `rumputMuncrat` | YTVfx.buat(THREE, 'rumputMuncrat', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Sambaran petir | `petirSambar` | YTVfx.buat(THREE, 'petirSambar', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Semburan api | `semburApi` | YTVfx.buat(THREE, 'semburApi', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Sorot lampu | `sorotLampu` | YTVfx.buat(THREE, 'sorotLampu', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Tanah retak | `retakTanah` | YTVfx.buat(THREE, 'retakTanah', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Tanda kaget | `seru` | YTVfx.buat(THREE, 'seru', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Tatapan berapi | `mataMenyala` | YTVfx.buat(THREE, 'mataMenyala', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Tebasan bulan sabit | `bulanSabit` | YTVfx.buat(THREE, 'bulanSabit', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola, gerak, perasaan, tenaga alam | Tebasan kaki | `jejakKaki` | YTVfx.buat(THREE, 'jejakKaki', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Asap suar (versi lama) | `asap-suar` | YTEfek.buat(THREE, 'asapSuar') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Debu (versi lama) | `debu` | YTEfek.buat(THREE, 'debu') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Hujan | `hujan` | YTEfek.buat(THREE, 'hujan') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Kabut | `kabut` | YTEfek.buat(THREE, 'kabut') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Kembang api (versi lama) | `kembang-api` | YTEfek.buat(THREE, 'kembangApi') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Keringat (versi lama) | `keringat` | YTEfek.buat(THREE, 'keringat') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Konfeti (versi lama) | `konfeti` | YTEfek.buat(THREE, 'konfeti') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Lumpur muncrat | `lumpur` | YTEfek.buat(THREE, 'lumpur') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Rumput muncrat (versi lama) | `rumput` | YTEfek.buat(THREE, 'rumput') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Salju | `salju` | YTEfek.buat(THREE, 'salju') | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cuaca | Salju menumpuk atau permukaan basah | `selimut` | YTEfek.selimut(THREE, grup, { salju } / { basah }): salju menumpuk atau permukaan basah | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: bergetar | `guncang` | isian layar dari YTVfx.buat(THREE, 'guncang').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: bertahun-tahun kemudian | `tahunKemudian` | isian layar dari YTVfx.buat(THREE, 'tahunKemudian').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: garis fokus | `garisFokus` | isian layar dari YTVfx.buat(THREE, 'garisFokus').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: gerak lambat | `gerakLambat` | isian layar dari YTVfx.buat(THREE, 'gerakLambat').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: kilas balik, warna pudar | `kilasBalik` | isian layar dari YTVfx.buat(THREE, 'kilasBalik').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: kilat putih | `kilat` | isian layar dari YTVfx.buat(THREE, 'kilat').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: menggelap | `layarGelap` | isian layar dari YTVfx.buat(THREE, 'layarGelap').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: pita hitam bioskop | `bioskop` | isian layar dari YTVfx.buat(THREE, 'bioskop').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: tulisan besar | `judul` | isian layar dari YTVfx.buat(THREE, 'judul').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Layar | Layar: waktu berhenti | `bekuWaktu` | isian layar dari YTVfx.buat(THREE, 'bekuWaktu').post(detik) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Batu pijar jatuh | `batuPijar` | YTVfx.buat(THREE, 'batuPijar', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Elang cahaya | `elang` | YTVfx.buat(THREE, 'elang', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Harimau raksasa | `harimau` | YTVfx.buat(THREE, 'harimau', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Jam raksasa | `jam` | YTVfx.buat(THREE, 'jam', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Jaring laba-laba raksasa | `jaringLaba` | YTVfx.buat(THREE, 'jaringLaba', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Naga raksasa | `naga` | YTVfx.buat(THREE, 'naga', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Rumpun bambu muncul | `bambu` | YTVfx.buat(THREE, 'bambu', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Tangan raksasa | `tangan` | YTVfx.buat(THREE, 'tangan', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Makhluk dan benda raksasa | Tembok bata raksasa | `tembok` | YTVfx.buat(THREE, 'tembok', { … }) | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Muka | Air mata di muka | `airMata` | YTVfx.buat(THREE, 'airMata', { wajah: YTVfx.wajah(THREE, tokoh) }) | `vfx/wajah.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Muka | Keringat di muka | `keringat` | YTVfx.buat(THREE, 'keringat', { wajah: YTVfx.wajah(THREE, tokoh) }) | `vfx/wajah.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Muka | Napas dingin | `napasDingin` | YTVfx.buat(THREE, 'napasDingin', { wajah: YTVfx.wajah(THREE, tokoh) }) | `vfx/wajah.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Jurus

Gambar: [pratinjau-jurus.jpg](../vfx/pratinjau-jurus.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Adu naga lawan benteng (Dragon vs Fortress) | `nagaLawanBenteng` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Adu petir lawan telapak (Thunder vs Palm) | `petirLawanTelapak` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Aura juara (Champion Aura) | `auraJuara` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Beku seketika (Instant Freeze) | `bekuSeketika` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Benteng bata (Brick Fortress) | `bentengBata` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola kembar (Ghost Ball) | `bolaKembar` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Elang menyambar (Diving Eagle) | `elangMenyambar` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gempa bumi (Earthquake) | `gempaBumi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gocek angin (Whirlwind Dribble) | `gocekAngin` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gocek bayangan (Shadow Dribble) | `gocekBayangan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gocek kilat (Lightning Dribble) | `gocekKilat` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jaring laba-laba (Spider Web) | `jaringLaba` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Juggling bintang (Star Juggle) | `jugglingBintang` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kiper kilat (Lightning Keeper) | `kilatPenjaga` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kubah pelindung (Shield Dome) | `kubahPelindung` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lubang hitam (Black Hole) | `lubangHitam` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Naga api (Fire Dragon) | `nagaApi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ombak penghalang (Tidal Barrier) | `ombakPenghalang` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pelangi sore (Sunset Rainbow) | `pelangiSore` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pusaran penyedot (Vortex Pull) | `pusaranPenyedot` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumpun bambu (Bamboo Wall) | `rumpunBambu` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Semangat membara (Burning Spirit) | `semangatMembara` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Seribu tangan (Thousand Hands) | `seribuTangan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sundulan meteor (Meteor Header) | `sundulanMeteor` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tekel api (Fire Tackle) | `tekelApi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tekel gempa (Quake Tackle) | `tekelGempa` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Telapak raksasa (Giant Palm) | `telapakRaksasa` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan bor emas (Golden Drill) | `borEmas` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan bulan sabit (Crescent Kick) | `bulanSabit` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan daun gugur (Falling Leaf) | `daunGugur` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan halilintar (Thunderbolt) | `halilintar` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan komet (Blazing Comet) | `komet` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan ombak (Monster Wave) | `ombakSelatan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tendangan pisang topan (Banana Tornado) | `pisangTopan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Terkaman harimau (Tiger Bite) | `terkamanHarimau` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tinju meteor (Meteor Punch) | `tinjuMeteor` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tombak es (Ice Spear) | `tombakEs` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Umpan elang (Eagle Pass) | `umpanElang` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Umpan pelangi (Rainbow Pass) | `umpanPelangi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Waktu berhenti (Time Stop) | `waktuBerhenti` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Transisi layar

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Transisi cipratan cat | `cat` | YTVfx.layar(...).gambar(scene, kamera, { transisi: ['cat', 0…1, warna] }) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Transisi garis cepat | `garis` | YTVfx.layar(...).gambar(scene, kamera, { transisi: ['garis', 0…1, warna] }) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Transisi lingkaran bola | `bola` | YTVfx.layar(...).gambar(scene, kamera, { transisi: ['bola', 0…1, warna] }) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Transisi sapuan kuas | `sapuan` | YTVfx.layar(...).gambar(scene, kamera, { transisi: ['sapuan', 0…1, warna] }) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Transisi tirai | `tirai` | YTVfx.layar(...).gambar(scene, kamera, { transisi: ['tirai', 0…1, warna] }) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Transisi titik-titik | `titik` | YTVfx.layar(...).gambar(scene, kamera, { transisi: ['titik', 0…1, warna] }) | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Pohon fraktal

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Cemara gunung | `cemara` | Kerucut, dahannya bersirip seperti pakis · YTPohon.buat(THREE, 'cemara') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Dedalu | `gantung` | Rantingnya menjuntai sampai dekat tanah · YTPohon.buat(THREE, 'gantung') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Jakaranda | `jakaranda` | Bunga ungu, banyak ditanam di jalan-jalan Funchal · YTPohon.buat(THREE, 'jakaranda') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Pakis pohon | `pakis` | Tiap pelepah mengulang bentuk pelepah besarnya. Untuk hutan dan lereng lembap · YTPohon.buat(THREE, 'pakis') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Pinus payung | `payung` | Batang tinggi, tajuk melebar di atas. Khas pantai Portugal dan Italia · YTPohon.buat(THREE, 'payung') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Pohon naga | `naga` | Dragoeiro, pohon asli Madeira. Tiap ujungnya selalu membelah lagi · YTPohon.buat(THREE, 'naga') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Pohon rindang | `rindang` | Tajuk bulat, cocok untuk taman dan pinggir jalan · YTPohon.buat(THREE, 'rindang') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Sipres | `sipres` | Ramping seperti lilin, untuk halaman gereja dan bukit · YTPohon.buat(THREE, 'sipres') | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |

## Tekstur (bahan permukaan)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Kain dan badan orang | Tekstur beludru | `beludru` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur celana jeans | `celana` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur handuk (orang) | `handuk` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur karet (sol dan perlengkapan orang) | `karet` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur katun | `katun` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur kaus | `kaos` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur kerudung | `kerudung` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur kulit orang | `kulit` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur polos (orang) | `polos` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur rajutan ujung kaus | `rib` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur rambut | `rambut` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur rompi | `rompi` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur sepatu | `sepatu` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur tenun | `tenun` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur topi bucket | `bucket` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur topi pet | `pet` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Kain dan badan orang | Tekstur wol | `wol` | bahan busana dan badan NPC, dipasang YTSerat.pasang | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| Permukaan benda dan tempat | Tekstur air | `air` | tulis warna '#rrggbb/air' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur aspal | `aspal` | tulis warna '#rrggbb/aspal' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur badan pesawat | `pesawat` | tulis warna '#rrggbb/pesawat' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur bambu | `bambu` | tulis warna '#rrggbb/bambu' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur ban kendaraan | `ban` | tulis warna '#rrggbb/ban' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur bata | `bata` | tulis warna '#rrggbb/bata' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur bata disusun | `susunbata` | tulis warna '#rrggbb/susunbata' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur batang pohon | `batang` | tulis warna '#rrggbb/batang' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/timur.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur batu | `batu` | tulis warna '#rrggbb/batu' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur batu disusun | `susunbatu` | tulis warna '#rrggbb/susunbatu' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur benang | `benang` | tulis warna '#rrggbb/benang' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur bersinar (lampu menyala) | `sinar` | tulis warna '#rrggbb/sinar' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur beton | `beton` | tulis warna '#rrggbb/beton' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur bodi mobil | `mobil` | tulis warna '#rrggbb/mobil' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur cat | `cat` | tulis warna '#rrggbb/cat' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `stadion/selasar.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Permukaan benda dan tempat | Tekstur daun | `daun` | tulis warna '#rrggbb/daun' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur dinding dalam gedung kena lampu | `dalam` | tulis warna '#rrggbb/dalam' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `stadion/stadion.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Permukaan benda dan tempat | Tekstur emas | `emas` | tulis warna '#rrggbb/emas' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur garis kapur lapangan | `kapur` | tulis warna '#rrggbb/kapur' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur genteng | `genteng` | tulis warna '#rrggbb/genteng' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur handuk | `handuk` | tulis warna '#rrggbb/handuk' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kaca | `kaca` | tulis warna '#rrggbb/kaca' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `stadion/stadion.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kaca bening | `bening` | tulis warna '#rrggbb/bening' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `stadion/selasar.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kaca susu, setengah tembus | `susu` | tulis warna '#rrggbb/susu' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kain | `kain` | tulis warna '#rrggbb/kain' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur karet | `karet` | tulis warna '#rrggbb/karet' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur karpet | `karpet` | tulis warna '#rrggbb/karpet' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `adegan/tempat-endrick.js` | cabang claude/aset-short |
| Permukaan benda dan tempat | Tekstur kayu | `kayu` | tulis warna '#rrggbb/kayu' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kayu dicat | `kayucat` | tulis warna '#rrggbb/kayucat' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur keramik | `keramik` | tulis warna '#rrggbb/keramik' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kertas | `kertas` | tulis warna '#rrggbb/kertas' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur kulit (bahan benda) | `kulit` | tulis warna '#rrggbb/kulit' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur lampu | `lampu` | tulis warna '#rrggbb/lampu' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/nordik.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur layar HP dan TV | `layar` | tulis warna '#rrggbb/layar' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/nordik.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur lensa | `lensa` | tulis warna '#rrggbb/lensa' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/perabot.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur licin mengilap | `licin` | tulis warna '#rrggbb/licin' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `tempat/alat.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur logam | `logam` | tulis warna '#rrggbb/logam' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur marmer | `marmer` | tulis warna '#rrggbb/marmer' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur parket | `parket` | tulis warna '#rrggbb/parket' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur paving | `paving` | tulis warna '#rrggbb/paving' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur plastik | `plastik` | tulis warna '#rrggbb/plastik' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur plester | `plester` | tulis warna '#rrggbb/plester' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur polos | `polos` | tulis warna '#rrggbb/polos' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Permukaan benda dan tempat | Tekstur rajut | `rajut` | tulis warna '#rrggbb/rajut' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/nordik.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur rumput | `rumput` | tulis warna '#rrggbb/rumput' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur seng | `seng` | tulis warna '#rrggbb/seng' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur tali | `tali` | tulis warna '#rrggbb/tali' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur tanah | `tanah` | tulis warna '#rrggbb/tanah' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur tanah liat | `liat` | tulis warna '#rrggbb/liat' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Permukaan benda dan tempat | Tekstur ubin | `ubin` | tulis warna '#rrggbb/ubin' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js) | `kampung/ghana.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Suara: musik, bunyi, dan alat musik

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Alat musik | Alat musik: biola tunggal | `biolaSendiri` | O.main('biolaSendiri', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: biola, kelompok | `biola` | O.main('biola', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: biola, kelompok kedua | `biola2` | O.main('biola2', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: cello | `cello` | O.main('cello', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: gesek bergetar (tegang) | `getar` | O.main('getar', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: harpa | `harpa` | O.main('harpa', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: kontrabas | `bas` | O.main('bas', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: paduan suara | `paduan` | O.main('paduan', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: piano | `piano` | O.main('piano', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: piano nada terang | `pianoTerang` | O.main('pianoTerang', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: timpani (drum besar) | `timpani` | O.main('timpani', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: tiup logam (horn) | `tiup` | O.main('tiup', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Alat musik | Alat musik: viola | `viola` | O.main('viola', detik, nada, lama, keras) di adegan/orkes.py | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi angin | `wind-4` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/wind-4.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi burung | `bird-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/bird-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi cangkir porselen | `porcelain-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/porcelain-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi daun | `leaves-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/leaves-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi hujan | `rain-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/rain-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | cabang claude/film-short |
| Bunyi rekaman | Bunyi jangkrik malam | `crickets-2` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/crickets-2.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi jepretan kamera 1 | `camera-2` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/camera-2.mp3, dipakai adegan/skor.py | `adegan/skor.py` | cabang claude/film-short |
| Bunyi rekaman | Bunyi jepretan kamera 2 | `camera-3` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/camera-3.mp3, dipakai adegan/skor.py | `adegan/skor.py` | cabang claude/film-short |
| Bunyi rekaman | Bunyi napas 1 | `breath-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/breath-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi napas 2 | `breath-3` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/breath-3.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi orang ramai | `crowd-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/crowd-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi pensil menulis 1 | `pencil-1` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/pencil-1.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi pensil menulis 2 | `pencil-2` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/pencil-2.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Bunyi rekaman | Bunyi piring dan sendok | `dishes-2` | paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/dishes-2.mp3, dipakai adegan/skor.py | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
| Potongan musik per suasana | Musik harapan | `musik-harapan` | Piano berpetik mayor dan gesek yang pelan naik. Pagi baru, kesempatan kedua, mulai lagi · tempo 66, piano, vi… | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik haru | `musik-haru` | Piano berpetik pelan dan biola sendirian membawa tema. Keluarga, pelukan, terima kasih · tempo 56, piano, bio… | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik kalah | `musik-kalah` | Piano minor jarang dan cello turun panjang. Kalah, dicadangkan, cedera · tempo 52, piano, cello · potong('kal… | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik kilas balik | `musik-kilas-balik` | Harpa berpetik dan piano tinggi yang samar seperti ingatan. Masa kecil, kenangan · tempo 64, harpa, pianoTera… | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik menang | `musik-menang` | Akor gesek naik ke nada mayor, piano membawa tema, timpani menggulung pelan. Gol, juara, akhirnya berhasil · … | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik menunggu hasil | `musik-menunggu` | Satu nada piano berulang seperti jam, gesek panjang di bawahnya. Menunggu keputusan, pengumuman, adu penalti … | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik misteri dan rumor | `musik-misteri` | Gesek bergetar di akor yang belum selesai, nada piano rendah sesekali. Kabar yang belum pasti, rapat tertutup… | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| Potongan musik per suasana | Musik tegang | `musik-tegang` | Cello rendah berdenyut pelan, biola tinggi menahan nada, timpani lembut tiap dua birama. Detik-detik penentua… | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |

## Raut muka

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Muka berpikir | `mikir` | F.pose(detik, { expr: 'mikir' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka biasa | `neutral` | F.pose(detik, { expr: 'neutral' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka cemas | `worried` | F.pose(detik, { expr: 'worried' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka datar | `deadpan` | F.pose(detik, { expr: 'deadpan' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka kaget | `shock` | F.pose(detik, { expr: 'shock' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka kesakitan | `sakit` | F.pose(detik, { expr: 'sakit' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka menangis | `tangis` | F.pose(detik, { expr: 'tangis' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka sedih | `sad` | F.pose(detik, { expr: 'sad' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka senyum | `senyum` | F.pose(detik, { expr: 'senyum' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka senyum lebar | `grin` | F.pose(detik, { expr: 'grin' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka senyum miring | `smirk` | F.pose(detik, { expr: 'smirk' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka takut | `takut` | F.pose(detik, { expr: 'takut' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka tegang, gigi rapat | `tegang` | F.pose(detik, { expr: 'tegang' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka tegas | `stern` | F.pose(detik, { expr: 'stern' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka teriak | `teriak` | F.pose(detik, { expr: 'teriak' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka teriak gembira (gol) | `gol` | F.pose(detik, { expr: 'gol' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |
| Muka tertawa | `tawa` | F.pose(detik, { expr: 'tawa' }) atau raut di adegan/aktor.js | `bola/muka-pahat.js` | main +7 cabang |

## Cetakan bidikan kamera

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Bidikan: bangun malam, selimut di depan | `bangunMalam` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'bangunMalam', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: benda besar di depan, tokoh jauh | `bendaDepan` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'bendaDepan', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: benda saja | `benda` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'benda', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: dua orang dekat | `berdua` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'berdua', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: orang pergi, seluruh badan | `pergi` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'pergi', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: satu orang di kanan | `sendiriKanan` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'sendiriKanan', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: satu orang di kiri | `sendiriKiri` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'sendiriKiri', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: satu orang di tengah | `sendiri` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'sendiri', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: satu orang lelah, di kanan | `lelah` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'lelah', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: tiga orang dekat | `bertigaDekat` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'bertigaDekat', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
| Bidikan: tiga orang seluruh badan | `bertigaUtuh` | cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, 'bertigaUtuh', 1) | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |

## Baju di luar laga

Gambar: [baju-lain.jpg](../kostum/pratinjau/baju-lain.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Atasan latihan | `latihan` | YTBalut.pakai(..., { jenis: 'latihan' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Hoodie dan jeans | `hoodie` | YTBalut.pakai(..., { jenis: 'hoodie' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jaket tebal cadangan | `tebal` | YTBalut.pakai(..., { jenis: 'tebal' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jaket tim | `jaket` | YTBalut.pakai(..., { jenis: 'jaket' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kaus dan celana chino | `santai` | YTBalut.pakai(..., { jenis: 'santai' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Perban lutut | `cedera` | YTBalut.pakai(..., { jenis: 'cedera' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rompi latihan | `rompi` | YTBalut.pakai(..., { jenis: 'rompi' }) | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Kaus klub

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Kaus AC Milan 2026/27 | `AC Milan` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'AC Milan')) | `bola/klub.js` | main +7 cabang |
| Kaus AEK Athens 2026/27 | `AEK Athens` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'AEK Athens')) | `bola/klub.js` | main +7 cabang |
| Kaus Ajax 2026/27 | `Ajax` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Ajax')) | `bola/klub.js` | main +7 cabang |
| Kaus Al Ahly 2026/27 | `Al Ahly` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al Ahly')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Ahli 2026/27 | `Al-Ahli` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Ahli')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Ahli Doha 2026/27 | `Al-Ahli Doha` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Ahli Doha')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Diriyah 2026/27 | `Al-Diriyah` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Diriyah')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Ettifaq 2026/27 | `Al-Ettifaq` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Ettifaq')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Gharafa 2026/27 | `Al-Gharafa` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Gharafa')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Hilal 2026/27 | `Al-Hilal` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Hilal')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Ittihad 2026/27 | `Al-Ittihad` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Ittihad')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Nassr 2026/27 | `Al-Nassr` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Nassr')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Qadsiah 2026/27 | `Al-Qadsiah` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Qadsiah')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Rayyan 2026/27 | `Al-Rayyan` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Rayyan')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Riyadh 2026/27 | `Al-Riyadh` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Riyadh')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Sadd 2026/27 | `Al-Sadd` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Sadd')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Shabab 2026/27 | `Al-Shabab` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Shabab')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Shamal 2026/27 | `Al-Shamal` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Shamal')) | `bola/klub.js` | main +7 cabang |
| Kaus Al-Wasl 2026/27 | `Al-Wasl` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Al-Wasl')) | `bola/klub.js` | main +7 cabang |
| Kaus Arema 2026/27 | `Arema` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Arema')) | `bola/klub.js` | main +7 cabang |
| Kaus Arsenal 2026/27 | `Arsenal` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Arsenal')) | `bola/klub.js` | main +7 cabang |
| Kaus Aston Villa 2026/27 | `Aston Villa` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Aston Villa')) | `bola/klub.js` | main +7 cabang |
| Kaus Atalanta 2026/27 | `Atalanta` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Atalanta')) | `bola/klub.js` | main +7 cabang |
| Kaus Athletic Bilbao 2026/27 | `Athletic Bilbao` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Athletic Bilbao')) | `bola/klub.js` | main +7 cabang |
| Kaus Atlanta United 2026/27 | `Atlanta United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Atlanta United')) | `bola/klub.js` | main +7 cabang |
| Kaus Atlante 2026/27 | `Atlante` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Atlante')) | `bola/klub.js` | main +7 cabang |
| Kaus Atlas 2026/27 | `Atlas` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Atlas')) | `bola/klub.js` | main +7 cabang |
| Kaus Atletico Madrid 2026/27 | `Atletico Madrid` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Atletico Madrid')) | `bola/klub.js` | main +7 cabang |
| Kaus Atletico Nacional 2026/27 | `Atletico Nacional` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Atletico Nacional')) | `bola/klub.js` | main +7 cabang |
| Kaus Augsburg 2026/27 | `Augsburg` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Augsburg')) | `bola/klub.js` | main +7 cabang |
| Kaus AZ Alkmaar 2026/27 | `AZ Alkmaar` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'AZ Alkmaar')) | `bola/klub.js` | main +7 cabang |
| Kaus Bali United 2026/27 | `Bali United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Bali United')) | `bola/klub.js` | main +7 cabang |
| Kaus Barcelona 2026/27 | `Barcelona` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Barcelona')) | `bola/klub.js` | main +7 cabang |
| Kaus Bayer Leverkusen 2026/27 | `Bayer Leverkusen` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Bayer Leverkusen')) | `bola/klub.js` | main +7 cabang |
| Kaus Bayern Munich 2026/27 | `Bayern Munich` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Bayern Munich')) | `bola/klub.js` | main +7 cabang |
| Kaus Benfica 2026/27 | `Benfica` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Benfica')) | `bola/klub.js` | main +7 cabang |
| Kaus Besiktas 2026/27 | `Besiktas` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Besiktas')) | `bola/klub.js` | main +7 cabang |
| Kaus BG Pathum United 2026/27 | `BG Pathum United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'BG Pathum United')) | `bola/klub.js` | main +7 cabang |
| Kaus Boca Juniors 2026/27 | `Boca Juniors` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Boca Juniors')) | `bola/klub.js` | main +7 cabang |
| Kaus Bodrumspor 2026/27 | `Bodrumspor` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Bodrumspor')) | `bola/klub.js` | main +7 cabang |
| Kaus Bologna 2026/27 | `Bologna` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Bologna')) | `bola/klub.js` | main +7 cabang |
| Kaus Borneo FC 2026/27 | `Borneo FC` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Borneo FC')) | `bola/klub.js` | main +7 cabang |
| Kaus Borussia Dortmund 2026/27 | `Borussia Dortmund` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Borussia Dortmund')) | `bola/klub.js` | main +7 cabang |
| Kaus Borussia Monchengladbach 2026/27 | `Borussia Monchengladbach` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Borussia Monchengladbach')) | `bola/klub.js` | main +7 cabang |
| Kaus Botafogo 2026/27 | `Botafogo` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Botafogo')) | `bola/klub.js` | main +7 cabang |
| Kaus Bournemouth 2026/27 | `Bournemouth` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Bournemouth')) | `bola/klub.js` | main +7 cabang |
| Kaus Braga 2026/27 | `Braga` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Braga')) | `bola/klub.js` | main +7 cabang |
| Kaus Brentford 2026/27 | `Brentford` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Brentford')) | `bola/klub.js` | main +7 cabang |
| Kaus Brighton 2026/27 | `Brighton` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Brighton')) | `bola/klub.js` | main +7 cabang |
| Kaus Buriram United 2026/27 | `Buriram United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Buriram United')) | `bola/klub.js` | main +7 cabang |
| Kaus Burnley 2026/27 | `Burnley` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Burnley')) | `bola/klub.js` | main +7 cabang |
| Kaus Cagliari 2026/27 | `Cagliari` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Cagliari')) | `bola/klub.js` | main +7 cabang |
| Kaus Celtic 2026/27 | `Celtic` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Celtic')) | `bola/klub.js` | main +7 cabang |
| Kaus Cerezo Osaka 2026/27 | `Cerezo Osaka` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Cerezo Osaka')) | `bola/klub.js` | main +7 cabang |
| Kaus CF Montreal 2026/27 | `CF Montreal` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'CF Montreal')) | `bola/klub.js` | main +7 cabang |
| Kaus Chelsea 2026/27 | `Chelsea` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Chelsea')) | `bola/klub.js` | main +7 cabang |
| Kaus Chicago Fire 2026/27 | `Chicago Fire` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Chicago Fire')) | `bola/klub.js` | main +7 cabang |
| Kaus Chippa United 2026/27 | `Chippa United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Chippa United')) | `bola/klub.js` | main +7 cabang |
| Kaus Club America 2026/27 | `Club America` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Club America')) | `bola/klub.js` | main +7 cabang |
| Kaus Club Brugge 2026/27 | `Club Brugge` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Club Brugge')) | `bola/klub.js` | main +7 cabang |
| Kaus Como 2026/27 | `Como` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Como')) | `bola/klub.js` | main +7 cabang |
| Kaus Cong An Ha Noi 2026/27 | `Cong An Ha Noi` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Cong An Ha Noi')) | `bola/klub.js` | main +7 cabang |
| Kaus Consadole Sapporo 2026/27 | `Consadole Sapporo` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Consadole Sapporo')) | `bola/klub.js` | main +7 cabang |
| Kaus Copenhagen 2026/27 | `Copenhagen` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Copenhagen')) | `bola/klub.js` | main +7 cabang |
| Kaus Corinthians 2026/27 | `Corinthians` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Corinthians')) | `bola/klub.js` | main +7 cabang |
| Kaus Cruz Azul 2026/27 | `Cruz Azul` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Cruz Azul')) | `bola/klub.js` | main +7 cabang |
| Kaus Crystal Palace 2026/27 | `Crystal Palace` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Crystal Palace')) | `bola/klub.js` | main +7 cabang |
| Kaus Denver Summit 2026/27 | `Denver Summit` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Denver Summit')) | `bola/klub.js` | main +7 cabang |
| Kaus Deportivo La Coruna 2026/27 | `Deportivo La Coruna` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Deportivo La Coruna')) | `bola/klub.js` | main +7 cabang |
| Kaus Dewa United 2026/27 | `Dewa United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Dewa United')) | `bola/klub.js` | main +7 cabang |
| Kaus Eintracht Frankfurt 2026/27 | `Eintracht Frankfurt` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Eintracht Frankfurt')) | `bola/klub.js` | main +7 cabang |
| Kaus Everton 2026/27 | `Everton` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Everton')) | `bola/klub.js` | main +7 cabang |
| Kaus Fajr Sepasi 2026/27 | `Fajr Sepasi` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Fajr Sepasi')) | `bola/klub.js` | main +7 cabang |
| Kaus FC Twente 2026/27 | `FC Twente` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'FC Twente')) | `bola/klub.js` | main +7 cabang |
| Kaus FC Utrecht 2026/27 | `FC Utrecht` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'FC Utrecht')) | `bola/klub.js` | main +7 cabang |
| Kaus Fenerbahce 2026/27 | `Fenerbahce` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Fenerbahce')) | `bola/klub.js` | main +7 cabang |
| Kaus Feyenoord 2026/27 | `Feyenoord` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Feyenoord')) | `bola/klub.js` | main +7 cabang |
| Kaus Fiorentina 2026/27 | `Fiorentina` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Fiorentina')) | `bola/klub.js` | main +7 cabang |
| Kaus Flamengo 2026/27 | `Flamengo` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Flamengo')) | `bola/klub.js` | main +7 cabang |
| Kaus Fluminense 2026/27 | `Fluminense` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Fluminense')) | `bola/klub.js` | main +7 cabang |
| Kaus Fortuna Sittard 2026/27 | `Fortuna Sittard` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Fortuna Sittard')) | `bola/klub.js` | main +7 cabang |
| Kaus Freiburg 2026/27 | `Freiburg` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Freiburg')) | `bola/klub.js` | main +7 cabang |
| Kaus Fulham 2026/27 | `Fulham` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Fulham')) | `bola/klub.js` | main +7 cabang |
| Kaus Galatasaray 2026/27 | `Galatasaray` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Galatasaray')) | `bola/klub.js` | main +7 cabang |
| Kaus Genk 2026/27 | `Genk` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Genk')) | `bola/klub.js` | main +7 cabang |
| Kaus Genoa 2026/27 | `Genoa` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Genoa')) | `bola/klub.js` | main +7 cabang |
| Kaus Girona 2026/27 | `Girona` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Girona')) | `bola/klub.js` | main +7 cabang |
| Kaus Go Ahead Eagles 2026/27 | `Go Ahead Eagles` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Go Ahead Eagles')) | `bola/klub.js` | main +7 cabang |
| Kaus Gotham FC 2026/27 | `Gotham FC` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Gotham FC')) | `bola/klub.js` | main +7 cabang |
| Kaus Guadalajara 2026/27 | `Guadalajara` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Guadalajara')) | `bola/klub.js` | main +7 cabang |
| Kaus Heerenveen 2026/27 | `Heerenveen` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Heerenveen')) | `bola/klub.js` | main +7 cabang |
| Kaus Hoffenheim 2026/27 | `Hoffenheim` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Hoffenheim')) | `bola/klub.js` | main +7 cabang |
| Kaus Hull City 2026/27 | `Hull City` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Hull City')) | `bola/klub.js` | main +7 cabang |
| Kaus Inter Miami 2026/27 | `Inter Miami` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Inter Miami')) | `bola/klub.js` | main +7 cabang |
| Kaus Inter Milan 2026/27 | `Inter Milan` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Inter Milan')) | `bola/klub.js` | main +7 cabang |
| Kaus Internacional 2026/27 | `Internacional` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Internacional')) | `bola/klub.js` | main +7 cabang |
| Kaus Ipswich Town 2026/27 | `Ipswich Town` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Ipswich Town')) | `bola/klub.js` | main +7 cabang |
| Kaus Java United 2026/27 | `Java United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Java United')) | `bola/klub.js` | main +7 cabang |
| Kaus Juventus 2026/27 | `Juventus` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Juventus')) | `bola/klub.js` | main +7 cabang |
| Kaus Kansas City Current 2026/27 | `Kansas City Current` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Kansas City Current')) | `bola/klub.js` | main +7 cabang |
| Kaus Konyaspor 2026/27 | `Konyaspor` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Konyaspor')) | `bola/klub.js` | main +7 cabang |
| Kaus LA Galaxy 2026/27 | `LA Galaxy` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'LA Galaxy')) | `bola/klub.js` | main +7 cabang |
| Kaus LAFC 2026/27 | `LAFC` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'LAFC')) | `bola/klub.js` | main +7 cabang |
| Kaus Lazio 2026/27 | `Lazio` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Lazio')) | `bola/klub.js` | main +7 cabang |
| Kaus Leeds United 2026/27 | `Leeds United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Leeds United')) | `bola/klub.js` | main +7 cabang |
| Kaus Leganes 2026/27 | `Leganes` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Leganes')) | `bola/klub.js` | main +7 cabang |
| Kaus Leicester City 2026/27 | `Leicester City` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Leicester City')) | `bola/klub.js` | main +7 cabang |
| Kaus Lens 2026/27 | `Lens` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Lens')) | `bola/klub.js` | main +7 cabang |
| Kaus Levante 2026/27 | `Levante` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Levante')) | `bola/klub.js` | main +7 cabang |
| Kaus Lille 2026/27 | `Lille` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Lille')) | `bola/klub.js` | main +7 cabang |
| Kaus Liverpool 2026/27 | `Liverpool` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Liverpool')) | `bola/klub.js` | main +7 cabang |
| Kaus Lokomotiv Moscow 2026/27 | `Lokomotiv Moscow` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Lokomotiv Moscow')) | `bola/klub.js` | main +7 cabang |
| Kaus Lommel 2026/27 | `Lommel` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Lommel')) | `bola/klub.js` | main +7 cabang |
| Kaus London City Lionesses 2026/27 | `London City Lionesses` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'London City Lionesses')) | `bola/klub.js` | main +7 cabang |
| Kaus Lyon 2026/27 | `Lyon` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Lyon')) | `bola/klub.js` | main +7 cabang |
| Kaus Machida Zelvia 2026/27 | `Machida Zelvia` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Machida Zelvia')) | `bola/klub.js` | main +7 cabang |
| Kaus Mainz 2026/27 | `Mainz` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Mainz')) | `bola/klub.js` | main +7 cabang |
| Kaus Manchester City 2026/27 | `Manchester City` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Manchester City')) | `bola/klub.js` | main +7 cabang |
| Kaus Manchester United 2026/27 | `Manchester United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Manchester United')) | `bola/klub.js` | main +7 cabang |
| Kaus Marseille 2026/27 | `Marseille` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Marseille')) | `bola/klub.js` | main +7 cabang |
| Kaus Midtjylland 2026/27 | `Midtjylland` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Midtjylland')) | `bola/klub.js` | main +7 cabang |
| Kaus Monaco 2026/27 | `Monaco` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Monaco')) | `bola/klub.js` | main +7 cabang |
| Kaus Monterrey 2026/27 | `Monterrey` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Monterrey')) | `bola/klub.js` | main +7 cabang |
| Kaus Nam Dinh 2026/27 | `Nam Dinh` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Nam Dinh')) | `bola/klub.js` | main +7 cabang |
| Kaus Napoli 2026/27 | `Napoli` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Napoli')) | `bola/klub.js` | main +7 cabang |
| Kaus New England Revolution 2026/27 | `New England Revolution` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'New England Revolution')) | `bola/klub.js` | main +7 cabang |
| Kaus New York City FC 2026/27 | `New York City FC` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'New York City FC')) | `bola/klub.js` | main +7 cabang |
| Kaus Newcastle United 2026/27 | `Newcastle United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Newcastle United')) | `bola/klub.js` | main +7 cabang |
| Kaus Nice 2026/27 | `Nice` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Nice')) | `bola/klub.js` | main +7 cabang |
| Kaus Nottingham Forest 2026/27 | `Nottingham Forest` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Nottingham Forest')) | `bola/klub.js` | main +7 cabang |
| Kaus Olympiacos 2026/27 | `Olympiacos` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Olympiacos')) | `bola/klub.js` | main +7 cabang |
| Kaus Orlando City 2026/27 | `Orlando City` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Orlando City')) | `bola/klub.js` | main +7 cabang |
| Kaus Orlando Pride 2026/27 | `Orlando Pride` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Orlando Pride')) | `bola/klub.js` | main +7 cabang |
| Kaus Palmeiras 2026/27 | `Palmeiras` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Palmeiras')) | `bola/klub.js` | main +7 cabang |
| Kaus Panathinaikos 2026/27 | `Panathinaikos` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Panathinaikos')) | `bola/klub.js` | main +7 cabang |
| Kaus Paris Saint-Germain 2026/27 | `Paris Saint-Germain` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Paris Saint-Germain')) | `bola/klub.js` | main +7 cabang |
| Kaus Persebaya Surabaya 2026/27 | `Persebaya Surabaya` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Persebaya Surabaya')) | `bola/klub.js` | main +7 cabang |
| Kaus Persib Bandung 2026/27 | `Persib Bandung` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Persib Bandung')) | `bola/klub.js` | main +7 cabang |
| Kaus Persija Jakarta 2026/27 | `Persija Jakarta` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Persija Jakarta')) | `bola/klub.js` | main +7 cabang |
| Kaus Persita Tangerang 2026/27 | `Persita Tangerang` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Persita Tangerang')) | `bola/klub.js` | main +7 cabang |
| Kaus Port FC 2026/27 | `Port FC` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Port FC')) | `bola/klub.js` | main +7 cabang |
| Kaus Portland Thorns 2026/27 | `Portland Thorns` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Portland Thorns')) | `bola/klub.js` | main +7 cabang |
| Kaus Porto 2026/27 | `Porto` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Porto')) | `bola/klub.js` | main +7 cabang |
| Kaus PSIM Yogyakarta 2026/27 | `PSIM Yogyakarta` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'PSIM Yogyakarta')) | `bola/klub.js` | main +7 cabang |
| Kaus PSS Sleman 2026/27 | `PSS Sleman` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'PSS Sleman')) | `bola/klub.js` | main +7 cabang |
| Kaus PSV 2026/27 | `PSV` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'PSV')) | `bola/klub.js` | main +7 cabang |
| Kaus Rangers 2026/27 | `Rangers` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Rangers')) | `bola/klub.js` | main +7 cabang |
| Kaus Rayo Vallecano 2026/27 | `Rayo Vallecano` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Rayo Vallecano')) | `bola/klub.js` | main +7 cabang |
| Kaus RB Leipzig 2026/27 | `RB Leipzig` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'RB Leipzig')) | `bola/klub.js` | main +7 cabang |
| Kaus Real Betis 2026/27 | `Real Betis` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Real Betis')) | `bola/klub.js` | main +7 cabang |
| Kaus Real Madrid 2026/27 | `Real Madrid` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Real Madrid')) | `bola/klub.js` | main +7 cabang |
| Kaus Real Sociedad 2026/27 | `Real Sociedad` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Real Sociedad')) | `bola/klub.js` | main +7 cabang |
| Kaus Red Star Belgrade 2026/27 | `Red Star Belgrade` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Red Star Belgrade')) | `bola/klub.js` | main +7 cabang |
| Kaus Rennes 2026/27 | `Rennes` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Rennes')) | `bola/klub.js` | main +7 cabang |
| Kaus River Plate 2026/27 | `River Plate` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'River Plate')) | `bola/klub.js` | main +7 cabang |
| Kaus Rizespor 2026/27 | `Rizespor` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Rizespor')) | `bola/klub.js` | main +7 cabang |
| Kaus Roma 2026/27 | `Roma` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Roma')) | `bola/klub.js` | main +7 cabang |
| Kaus Royal Antwerp 2026/27 | `Royal Antwerp` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Royal Antwerp')) | `bola/klub.js` | main +7 cabang |
| Kaus San Jose Earthquakes 2026/27 | `San Jose Earthquakes` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'San Jose Earthquakes')) | `bola/klub.js` | main +7 cabang |
| Kaus Sanfrecce Hiroshima 2026/27 | `Sanfrecce Hiroshima` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sanfrecce Hiroshima')) | `bola/klub.js` | main +7 cabang |
| Kaus Santos 2026/27 | `Santos` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Santos')) | `bola/klub.js` | main +7 cabang |
| Kaus Sassuolo 2026/27 | `Sassuolo` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sassuolo')) | `bola/klub.js` | main +7 cabang |
| Kaus Schalke 04 2026/27 | `Schalke 04` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Schalke 04')) | `bola/klub.js` | main +7 cabang |
| Kaus Semen Padang 2026/27 | `Semen Padang` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Semen Padang')) | `bola/klub.js` | main +7 cabang |
| Kaus Sevilla 2026/27 | `Sevilla` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sevilla')) | `bola/klub.js` | main +7 cabang |
| Kaus Shabab Al-Ahli 2026/27 | `Shabab Al-Ahli` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Shabab Al-Ahli')) | `bola/klub.js` | main +7 cabang |
| Kaus Sheffield United 2026/27 | `Sheffield United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sheffield United')) | `bola/klub.js` | main +7 cabang |
| Kaus Southampton 2026/27 | `Southampton` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Southampton')) | `bola/klub.js` | main +7 cabang |
| Kaus Sporting CP 2026/27 | `Sporting CP` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sporting CP')) | `bola/klub.js` | main +7 cabang |
| Kaus Strasbourg 2026/27 | `Strasbourg` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Strasbourg')) | `bola/klub.js` | main +7 cabang |
| Kaus Sturm Graz 2026/27 | `Sturm Graz` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sturm Graz')) | `bola/klub.js` | main +7 cabang |
| Kaus Sunderland 2026/27 | `Sunderland` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Sunderland')) | `bola/klub.js` | main +7 cabang |
| Kaus Swansea City 2026/27 | `Swansea City` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Swansea City')) | `bola/klub.js` | main +7 cabang |
| Kaus Tigres 2026/27 | `Tigres` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Tigres')) | `bola/klub.js` | main +7 cabang |
| Kaus Tijuana 2026/27 | `Tijuana` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Tijuana')) | `bola/klub.js` | main +7 cabang |
| Kaus Toluca 2026/27 | `Toluca` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Toluca')) | `bola/klub.js` | main +7 cabang |
| Kaus Torino 2026/27 | `Torino` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Torino')) | `bola/klub.js` | main +7 cabang |
| Kaus Tottenham Hotspur 2026/27 | `Tottenham Hotspur` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Tottenham Hotspur')) | `bola/klub.js` | main +7 cabang |
| Kaus Trabzonspor 2026/27 | `Trabzonspor` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Trabzonspor')) | `bola/klub.js` | main +7 cabang |
| Kaus Udinese 2026/27 | `Udinese` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Udinese')) | `bola/klub.js` | main +7 cabang |
| Kaus Ulsan HD 2026/27 | `Ulsan HD` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Ulsan HD')) | `bola/klub.js` | main +7 cabang |
| Kaus Valencia 2026/27 | `Valencia` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Valencia')) | `bola/klub.js` | main +7 cabang |
| Kaus VfB Stuttgart 2026/27 | `VfB Stuttgart` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'VfB Stuttgart')) | `bola/klub.js` | main +7 cabang |
| Kaus Villarreal 2026/27 | `Villarreal` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Villarreal')) | `bola/klub.js` | main +7 cabang |
| Kaus Washington Spirit 2026/27 | `Washington Spirit` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Washington Spirit')) | `bola/klub.js` | main +7 cabang |
| Kaus Werder Bremen 2026/27 | `Werder Bremen` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Werder Bremen')) | `bola/klub.js` | main +7 cabang |
| Kaus West Ham United 2026/27 | `West Ham United` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'West Ham United')) | `bola/klub.js` | main +7 cabang |
| Kaus Willem II 2026/27 | `Willem II` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Willem II')) | `bola/klub.js` | main +7 cabang |
| Kaus Wolfsburg 2026/27 | `Wolfsburg` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Wolfsburg')) | `bola/klub.js` | main +7 cabang |
| Kaus Wolverhampton Wanderers 2026/27 | `Wolverhampton Wanderers` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Wolverhampton Wanderers')) | `bola/klub.js` | main +7 cabang |
| Kaus Wrexham 2026/27 | `Wrexham` | YTKostum.pasang(THREE, tokoh, YTBola.resep(id, 'Wrexham')) | `bola/klub.js` | main +7 cabang |

## Kain dan benda ikut angin

Gambar: [bendera-dan-badan.jpg](../angin/pratinjau/bendera-dan-badan.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Bendera hakim garis ikut angin | `orang-bendera-garis` | YTAngin.benda(..., 'orang-bendera-garis') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Bendera penonton ikut angin | `penonton-bendera` | YTAngin.benda(..., 'penonton-bendera') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Bendera sudut lapangan ikut angin | `lapangan-bendera-sudut` | YTAngin.benda(..., 'lapangan-bendera-sudut') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Dagangan gantung warung ikut angin | `kampung-warung` | YTAngin.benda(..., 'kampung-warung') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Daun kelapa ikut angin | `kampung-pohon-kelapa` | YTAngin.benda(..., 'kampung-pohon-kelapa') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Daun pisang ikut angin | `kampung-pohon-pisang` | YTAngin.benda(..., 'kampung-pohon-pisang') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Jaring gawang bambu ikut angin | `kampung-gawang-bambu` | YTAngin.benda(..., 'kampung-gawang-bambu') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Jemuran ikut angin | `kampung-jemuran` | YTAngin.benda(..., 'kampung-jemuran') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Medali di leher ikut angin | `piala-medali-leher` | YTAngin.benda(..., 'piala-medali-leher') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Pita medali ikut angin | `piala-medali` | YTAngin.benda(..., 'piala-medali') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Rumput pagar bambu ikut angin | `kampung-pagar-bambu` | YTAngin.benda(..., 'kampung-pagar-bambu') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Rumput tembok gang ikut angin | `kampung-tembok-gang` | YTAngin.benda(..., 'kampung-tembok-gang') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Spanduk penonton ikut angin | `penonton-spanduk` | YTAngin.benda(..., 'penonton-spanduk') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Syal penonton ikut angin | `penonton-syal` | YTAngin.benda(..., 'penonton-syal') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Tali peluit ikut angin | `orang-peluit` | YTAngin.benda(..., 'orang-peluit') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Tanaman pot ikut angin | `ruang-tanaman` | YTAngin.benda(..., 'ruang-tanaman') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |

## Alat adegan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
|  | Aktor: tokoh yang berakting | `aktor.js` | Aktor: satu tokoh yang berakting. Pose dan gerak yang sudah ada dicampur halus, lalu ditambah hal kecil yang … | `adegan/aktor.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Alat adegan pertandingan | `alat-laga.js` | Alat bersama adegan lapangan (dipindah dari uji-endrick.js supaya dipakai beberapa cerita). Muat sesudah adeg… | `adegan/alat-laga.js` | cabang claude/aset-short |
|  | Alat duduk (pantat menempel di kursi) | `duduk.js` | Duduk sungguhan untuk tokoh berkaki pendek: pantat menempel di dudukan, paha rebah ke depan, lutut menekuk di… | `adegan/duduk.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Alat tangan dan jari | `tangan.js` | Tangan: menaruh telapak di titik tertentu, melipat jari, meluruskan jari. Dipakai semua adegan lewat YTAdegan… | `adegan/tangan.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Cetakan sudut kamera FDOR | `bingkai.js` | Cetakan sudut kamera, diukur dari gambar diam dua video FDOR (25 Des 2026). Isinya angka susunan bingkai saja… | `adegan/bingkai.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Halaman papan cerita yang bisa diputar | `papan-halaman.py` | Halaman papan cerita: gambar kasar + suara narator + teks per kata, bisa diputar; di bawahnya daftar bidikan.… | `adegan/papan-halaman.py` | cabang claude/film-short |
|  | Kelopak, daun, dan debu melayang | `udara.js` | Udara yang terlihat bergerak: kelopak bunga, daun kecil, dan debu yang terbawa angin melewati bingkai. Semuan… | `adegan/udara.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Kumpulan benda hotel Paris | `benda-paris.js` | Benda untuk bagian Paris 2001 short Pochettino (menambah YTBendaShort dari adegan/benda-short.js). Rancangan … | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
|  | Kumpulan benda kantor dan cerita | `benda-short.js` | Benda bergerak untuk short Haaland dan Pochettino. Rancangan sendiri, tanpa logo dan merek. Butuh stadion/ran… | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
|  | Kumpulan tanah becek dan air | `alam-short.js` | Tanah becek, jejak, genangan yang memantul, dan air mengalir. Alat baru untuk short (permintaan user), rancan… | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
|  | Kumpulan tempat Paris 2001 | `tempat-paris.js` | Tempat bagian Paris 2001 short Pochettino. Rancangan sendiri: hotelnya karangan (nama dan bentuk hotel asliny… | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
|  | Kumpulan tempat short Endrick | `tempat-endrick.js` | Dua ruang baru untuk short Endrick: 'lorong-pers' (mixed zone sesudah laga) dan 'ruang-pers' (jumpa pers). Pe… | `adegan/tempat-endrick.js` | cabang claude/aset-short |
|  | Kumpulan tempat short Haaland | `tempat-short.js` | Tempat untuk short Haaland dan Pochettino (gaya latar/). Rancangan sendiri: tanpa lambang, logo, dan merek. | `adegan/tempat-short.js` | cabang claude/aset-short, claude/film-short |
|  | Lensa film: fokus buram dan warna | `lensa.js` | Lensa film: fokus buram (depan dan belakang), celah menggelap, warna suasana, tepi gelap, bintik halus. Pengg… | `adegan/lensa.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Orkes: pemain alat musik | `orkes.py` | Orkes kecil: memainkan not buatan kita dengan rekaman alat sungguhan (SoundFont), lalu mengembalikan suaranya… | `adegan/orkes.py` | main +3 cabang · lihat catatan di berkasnya |
|  | Panggung adegan | `panggung.js` | Panggung adegan: tempat (YTTempat) + aktor + lensa + cahaya per bidikan. | `adegan/panggung.js` | main +3 cabang · lihat catatan di berkasnya |
|  | Pembuat musik dan bunyi adegan | `skor.py` | Musik dan bunyi adegan uji (aturan: adegan/CATATAN-USER.md bagian 9). Satu cerita satu lagu, lagunya buatan k… | `adegan/skor.py` | main +3 cabang · lihat catatan di berkasnya |
|  | Pembuat pratinjau yang bisa diputar | `pratinjau.py` | Pratinjau yang bisa diputar di browser (gambar kecil + suara + teks), tanpa membuat MP4. Hasilnya satu folder… | `adegan/pratinjau.py` | main +3 cabang · lihat catatan di berkasnya |
|  | Pembuat suara narator (Kokoro, gratis) | `suara-short.py` | Suara narator short (Kokoro, gratis): python3 adegan/suara-short.py haaland FOLDER_MODEL | `adegan/suara-short.py` | main +3 cabang · lihat catatan di berkasnya |
|  | Pemotret benda dari beberapa arah | `potret-benda.cjs` | Potret benda short (adegan/benda-short.js) dari beberapa arah. | `adegan/potret-benda.cjs` | cabang claude/aset-short, claude/film-short |
|  | Pengecek tembus sepanjang adegan | `cek-tabrak.js` | Ukur tembus di seluruh lama adegan tanpa menggambar: orang lawan orang, bola lawan orang, sol lawan tanah. | `adegan/cek-tabrak.js` | cabang claude/aset-short, claude/film-short |
|  | Pengecek waktu tiap kata narator | `cek-kata.py` | Memeriksa adegan/kata-<nama>.json dengan alat lain: python3 adegan/cek-kata.py haaland (pip install pocketsph… | `adegan/cek-kata.py` | cabang claude/film-short |
|  | Penggabung gambar dan suara jadi video | `gabung.py` | Gabung bingkai + teks kecil + suara menjadi video. | `adegan/gabung.py` | main +3 cabang · lihat catatan di berkasnya |
|  | Penggambar papan cerita | `papan.cjs` | Gambar kasar untuk papan cerita, tegak 9:16. Belum adegan jadi: hanya menata ulang kamera di cerita yang suda… | `adegan/papan.cjs` | cabang claude/film-short |
|  | Peracik pelatih berjas | `pelatih-jas.py` | Pelatih berjas dari resep saja (tanpa gambar muka): racik.py -> jas.py, warna rambutnya dipindah dulu ke pane… | `adegan/pelatih-jas.py` | main +3 cabang · lihat catatan di berkasnya |
|  | Peracik pemain Hull karangan | `racik-hull.cjs` | Meracik pemain Hull karangan (adegan/orang-hull.json) → dist/adegan/short/HULL-*.glb. Pakai: node adegan/raci… | `adegan/racik-hull.cjs` | cabang claude/aset-short, claude/film-short |
|  | Peracik tokoh Paris 2001 | `racik-paris.cjs` | Meracik tokoh tahun 2001 (adegan/orang-paris.json) → dist/adegan/short/PARIS-*.glb. Pakai: node adegan/racik-… | `adegan/racik-paris.cjs` | cabang claude/aset-short, claude/film-short |
|  | Peracik versi muda dari tokoh | `racik-dulu.py` | Versi masa muda dari tokoh yang mukanya sudah disetujui: kepala dari GLB aslinya (brewok dihapus, rambut bole… | `adegan/racik-dulu.py` | cabang claude/aset-short, claude/film-short |
|  | Perekam bidikan bergerak jadi lembar gambar | `film.cjs` | Bidikan yang sudah bergerak, tegak 9:16, disimpan sebagai lembar gambar untuk pratinjau HTML. Bukan MP4. | `adegan/film.cjs` | cabang claude/film-short |
|  | Perender adegan | `render.cjs` | Merender adegan uji. Gambar diam: node adegan/render.cjs lembar keluar.jpg his 0.5,2,4 [lebar=640] [KOLOM=3] | `adegan/render.cjs` | main +3 cabang · lihat catatan di berkasnya |
|  | Pintu besi yang membuka dan menutup | `pintu-endrick.js` | Pintu besi yang bisa menutup, terkunci, dan membuka, dengan cahaya di baliknya + lorongnya. Untuk short Endri… | `adegan/pintu-endrick.js` | cabang claude/aset-short |
|  | Resep pemain Hull karangan | `resep-hull.js` | Ciri muka orang karangan + seragam Hull dari bola/klub.js → satu resep lengkap (dipakai racik-hull.cjs dan uj… | `adegan/resep-hull.js` | cabang claude/aset-short, claude/film-short |
|  | Sketsa papan cerita Haaland | `papan-haaland.js` | Sketsa papan cerita Haaland untuk bidikan yang adegannya BELUM ada (terowongan, kursi ganti, meja, kalender, … | `adegan/papan-haaland.js` | cabang claude/film-short |
|  | Stadion lengkap untuk adegan | `stadion-adegan.js` | Stadion lengkap (lapangan, tribun, penonton bergerak, layar) sebagai tempat di mesin adegan. | `adegan/stadion-adegan.js` | main +3 cabang · lihat catatan di berkasnya |
| angin | Angin dan kain bergerak | `angin/angin.js` | Angin dan gerak kain: baju pemain, bendera, jemuran, spanduk, syal, jaring, daun, medali. Semua ikut angin DA… | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| angin/angin.js | Badan penghalang kain | `angin/angin.js:badan` | YTAngin.badan(THREE, gltf.scene) // tubuh yang tidak boleh ditembus kain benda: K.halang.push(...) | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| angin/angin.js | Baju pemain ikut angin | `angin/angin.js:baju` | const B = YTAngin.baju(THREE, gltf.scene, YTBola.resep(id, tim), { kerah, kapten, … }); // pengganti YTKostum… | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| angin/angin.js | Benda ikut angin | `angin/angin.js:benda` | const K = YTAngin.benda(THREE, gltf.scene, 'lapangan-bendera-sudut'); // null kalau bendanya tidak lentur; pa… | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| bola | Bola, gawang, dan pemutar gerak bola | `bola/bola.js` | Bola, gawang, dan pemutar gerak bola untuk tokoh pahatan. Tanpa logo atau merek. | `bola/bola.js` | main +7 cabang |
| bola | Jas pelatih ikut angin | `bola/jas-angin.js` | Ujung jas pelatih ikut angin dan ikut gerakan badannya (telat sedikit, lalu menyusul). Memakai angin yang sam… | `bola/jas-angin.js` | main +7 cabang |
| bola | Kaus 61 timnas | `bola/tim.js` | Jersey kandang 61 timnas + pembaca baris bola/pemain.js. Urutan muat: | `bola/tim.js` | main +7 cabang |
| bola | Muka tokoh yang bisa berubah | `bola/muka-pahat.js` | Muka hidup untuk tokoh pahatan Tripo yang alis, bola mata, dan mulutnya sudah dipisah dari kepala. | `bola/muka-pahat.js` | main +7 cabang |
| bola/bola.js | Bola hitam-putih | `bola/bola.js:bola` | const B = YTBola3D.bola(THREE, jari2); // bola klasik hitam-putih (32 panel), Mesh | `bola/bola.js` | main +7 cabang |
| bola/bola.js | Gawang dengan jaring bergerak | `bola/bola.js:gawang` | const G = YTBola3D.gawang(THREE, { lebar, tinggi, dalam }); // Group; G.userData.dorong(titik/null, kuat) = j… | `bola/bola.js` | main +7 cabang |
| bola/bola.js | Pemutar gerak bola | `bola/bola.js:pemutar` | const P = YTBola3D.pemutar(THREE, gltf.scene, data); // data = isi bola/gerak/<tokoh>.json | `bola/bola.js` | main +7 cabang |
| bola/jas-angin.js | Pemasang jas pelatih ikut angin | `bola/jas-angin.js:pasang` | const J = YTJasAngin.pasang(THREE, gltf.scene, { angin }); // null kalau tokohnya tidak berjas (bola/alat/pah… | `bola/jas-angin.js` | main +7 cabang |
| bola/muka-pahat.js | Pemasang raut muka | `bola/muka-pahat.js:pasang` | const F = YTMukaPahat.pasang(THREE, gltf.scene); F.pose(detik, { expr: 'grin', talk: 0..1, look: [x, y] }); | `bola/muka-pahat.js` | main +7 cabang |
| engine | Kostum Opa Jenderal (seri perang) | `engine/opa-tripo.js` | YT-Perang · kostum Opa Jenderal di atas cetakan infantri (tanpa model Tripo baru). Dipanggil engine/ragam-tri… | `engine/opa-tripo.js` | main +7 cabang |
| engine | Laci rambut, topi, dan kumis (seri perang) | `engine/orang-tripo.js` | YT-Perang · laci komponen tokoh (modular) di atas cetakan infantri: rambut, topi, janggut, kumis, kacamata, b… | `engine/orang-tripo.js` | main +7 cabang |
| engine | Mesin gerak berlapis untuk tokoh | `engine/gerak-lapis.js` | engine/gerak-lapis.js — gerak berlapis untuk tokoh ber-rig Mixamo (mis. hasil auto-rig Tripo). | `engine/gerak-lapis.js` | main +7 cabang |
| engine | Muka tokoh perang | `engine/muka-tripo.js` | YT-Perang · muka untuk tokoh ber-rig (infantri Tripo): menempel di tulang Head, 14 ekspresi seri (YTChars.MUK… | `engine/muka-tripo.js` | main +7 cabang |
| engine | Pustaka pembuka berkas 3D | `engine/three-gltf.iife.min.js` |  | `engine/three-gltf.iife.min.js` | main +7 cabang |
| engine | Pustaka Three.js | `engine/three.iife.min.js` |  | `engine/three.iife.min.js` | main +7 cabang |
| engine | Ragam pakaian tokoh perang | `engine/ragam-tripo.js` | YT-Perang · variasi tokoh dari satu cetakan (infantri Tripo): rangka, gerak & muka tetap, yang berubah pakaia… | `engine/ragam-tripo.js` | main +7 cabang |
| engine | Tokoh gambar 2D (seri perang) | `engine/chars.js` | ===================================================================== | `engine/chars.js` | main +7 cabang |
| engine/chars.js | Penggambar tokoh 2D (seri perang) | `engine/chars.js:drawChar` |  | `engine/chars.js` | main +7 cabang |
| engine/muka-tripo.js | Pemasang muka tokoh perang | `engine/muka-tripo.js:pasang` | const F = YTMukaTripo.pasang(THREE, R, peta); // R = YTGerakLapis.rig, peta = assets/tokoh/<tokoh>.muka.json | `engine/muka-tripo.js` | main +7 cabang |
| engine/muka-tripo.js | Pose muka tokoh perang | `engine/muka-tripo.js:pose` | pose() hanya bergantung pada t dan argumennya, jadi render per frame selalu sama. | `engine/muka-tripo.js` | main +7 cabang |
| engine/opa-tripo.js | Pemasang kostum Opa (seri perang) | `engine/opa-tripo.js:pasang` | const O = YTOpaTripo.pasang(THREE, R, resep, peta); // R = YTGerakLapis.rig, masih di pose istirahat | `engine/opa-tripo.js` | main +7 cabang |
| engine/ragam-tripo.js | Pengganti pakaian tokoh perang | `engine/ragam-tripo.js:tokoh` | const M = YTGerakLapis.tokoh(THREE, gltf.scene), V = YTRagamTripo.terap(THREE, M, 'pejuang'); // nama di RESE… | `engine/ragam-tripo.js` | main +7 cabang |
| engine/ragam-tripo.js | Rangka tokoh perang | `engine/ragam-tripo.js:rig` | const R = YTGerakLapis.rig(THREE, M, { tinggi: V.tinggi }); V.pasang(R, peta); // topi & kumis ikut tulang He… | `engine/ragam-tripo.js` | main +7 cabang |
| kostum | Baju di luar laga | `kostum/balut.js` | Baju di luar pertandingan: lapisan kain sungguhan di atas badan tokoh berbadan Ronaldo (bola/tokoh/*.glb dan … | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| kostum | Kostum rinci pemain | `kostum/kostum.js` | Kostum rinci pemain bola: jersey, celana, kaus kaki, sepatu (dan sarung tangan kiper) untuk semua tokoh berba… | `kostum/kostum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| kostum/balut.js | Pemakai baju di luar laga | `kostum/balut.js:pakai` | YTBalut.pakai(THREE, gltf.scene, resep, { jenis: 'jaket', warna, warna2, celana, … }) // sekali, sesudah GLB … | `kostum/balut.js` | main +7 cabang · disetujui user (25 Des 2026) |
| kostum/kostum.js | Pemasang kaus tim ke pemain | `kostum/kostum.js:pasang` | YTKostum.pasang(THREE, gltf.scene, resep, { kerah, kapten, nomorDada }) // sekali, sesudah GLB dimuat | `kostum/kostum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| latar | Alat penjelas: garis, taktik, peta, angka | `latar/penjelas.js` | Alat penjelas: garis arah (umpan, lari, tembakan), lingkaran penanda, daerah, papan taktik 3D, peta perjalana… | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Cuaca: hujan, salju, kabut | `latar/efek.js` | Cuaca dan efek: hujan, salju, kabut, lumpur, rumput, debu, keringat, konfeti, asap suar, kembang api. | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Garis pantai peta dunia | `latar/peta-dunia.js` | Garis pantai dunia, disederhanakan dari Natural Earth 1:50 juta (domain publik, lewat paket world-atlas). Tia… | `latar/peta-dunia.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Panggung untuk tempat cerita | `latar/panggung-latar.js` | Panggung untuk latar cerita: panggung tempat/ + langit berawan + sudut yang menggelap + tekstur di semua perm… | `latar/panggung-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/efek.js | Pembuat hujan, salju, dan kabut | `latar/efek.js:buat` | const E = YTEfek.buat(THREE, 'hujan', { … }); scene.add(E.grup); E.waktu(detik, kamera) // semua dihitung dar… | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/efek.js | Penutup salju atau basah di benda | `latar/efek.js:selimut` | YTEfek.selimut(THREE, grup, { salju: .8 } / { basah: .8 }) // salju menumpuk di atas benda, atau permukaan ba… | `latar/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/penjelas.js | Angka 3D yang menghitung naik | `latar/penjelas.js:angka` | YTPenjelas.angka(T, nilai, { tinggi, warna, awal, mulai, lama }) · YTPenjelas.tumpuan(B, x, z, nilai, { satua… | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/penjelas.js | Lingkaran penanda pemain dan daerah | `latar/penjelas.js:lingkar` | YTPenjelas.lingkar(T, { pusat, jari, warna, mulai }) · YTPenjelas.daerah(T, { petak: [x0, x1, z0, z1], y, war… | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/penjelas.js | Panah umpan, lari, dan tembakan | `latar/penjelas.js:panah` | const p = YTPenjelas.panah(THREE, { jenis: 'umpan' / 'lari' / 'tembak' / 'lambung', titik: [[x, y, z], …], wa… | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/penjelas.js | Papan taktik yang bergerak | `latar/penjelas.js:papan` | YTPenjelas.papan(T, { kita, lawan, bola, langkah: [{ siapa: 'kita:9' / 'lawan:4' / 'bola', ke: [x, z], jenis,… | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| latar/penjelas.js | Peta karier dengan garis perjalanan | `latar/penjelas.js:peta` | YTPenjelas.peta(T, { barat, timur, selatan, utara, lebar, singgah: [{ di: [bujur, lintang], jenis: 'rumah' / … | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| npc | Pengisi stadion dengan penonton | `npc/isi-stadion.js` | Mengisi stadion mana pun dengan penonton sesuai tim, negara, dan kursinya. | `npc/isi-stadion.js` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Penonton tribun yang bergerak | `npc/penonton.js` | Penonton tribun yang ringan dan hidup. Semua orang satu lembar data, digerakkan di kartu grafis, jadi puluhan… | `npc/penonton.js` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Tekstur kain, rambut, dan kulit orang | `npc/serat.js` | Tekstur prosedural orang: rajutan kaos, jeans, kanvas topi, beludru, wol, tenun, rambut, kulit, sepatu. Dihit… | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| npc/isi-stadion.js | Penyiap isi stadion | `npc/isi-stadion.js:siap` | const P = await YTPenonton.siap(THREE, penonton.json), I = YTIsiStadion(P, penontonStadion.json); | `npc/isi-stadion.js` | main +7 cabang · disetujui user (24 Des 2026) |
| npc/penonton.js | Kode isi tiap kursi penonton | `npc/penonton.js:kode` | kode(kursi, nomor) → 0 bebas, 1 kosongkan, 2 duduk saja, 4 tanpa bendera (dari penonton-stadion.json, lihat i… | `npc/penonton.js` | main +7 cabang · disetujui user (24 Des 2026) |
| npc/penonton.js | Penyiap penonton tribun | `npc/penonton.js:siap` | const P = await YTPenonton.siap(THREE, dataPenonton); // isi npc/penonton.json | `npc/penonton.js` | main +7 cabang · disetujui user (24 Des 2026) |
| npc/serat.js | Pemasang tekstur orang | `npc/serat.js:pasang` | YTSerat.pasang(THREE, tokoh) // tokoh = gltf.scene dari npc/alat/racik-npc.py; sebelum dirender | `npc/serat.js` | main +7 cabang · disetujui user (24 Des 2026) |
| resep | Bunyi latar tiap suasana | `resep/suasana.py` | Bunyi latar dari resep suasana (resep/suasana.js) untuk adegan/skor.py. | `resep/suasana.py` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Kumpulan gaya tulisan di layar | `resep/tulisan.js` | Gaya tulisan di layar untuk short tegak 9:16 gaya HIS: tanggal dan tempat, menit laga, papan skor, tenggat, r… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Kumpulan pose pegang benda | `resep/pegang.js` | Pose memegang benda: telepon di telinga, lihat HP, baca surat, motret, peluk bola, kepit bola, angkat piala, … | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Kumpulan resep kamera HIS | `resep/kamera.js` | Resep kamera HIS: gerak kamera yang dipakai berulang (dorong pelan, mundur, lewat bahu, dari bawah, dari atas… | `resep/kamera.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Kumpulan resep suasana | `resep/suasana.js` | Resep suasana: cahaya, cuaca, warna lensa, dan bunyi latar sekaligus, cukup dipanggil dengan satu nama. Pusta… | `resep/suasana.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Lembar gambar gaya tulisan | `resep/tulisan-pratinjau.cjs` | Lembar pratinjau gaya tulisan di layar (resep/tulisan.js): tiap jenis di atas potret suasana, saat masuk dan … | `resep/tulisan-pratinjau.cjs` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Lembar gambar resep suasana dan kamera | `resep/pratinjau.cjs` | Lembar pratinjau tegak 9:16 untuk resep suasana dan resep kamera (resep/uji-resep.js). Bukan MP4. | `resep/pratinjau.cjs` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Pembuat potongan musik per suasana | `resep/musik.py` | Potongan musik per suasana (tegang, menunggu hasil, menang, kalah, haru, kilas balik, misteri, harapan) dari … | `resep/musik.py` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Pengecek pose pegang benda | `resep/cek-pegang.cjs` | Cek angka pose pegang (resep/pegang.js): jarak telapak dan tiap jari ke benda, dalamnya tembus tangan ke bend… | `resep/cek-pegang.cjs` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Uji pose pegang benda | `resep/uji-pegang.js` | Uji pose pegang: tiap pose di resep/pegang.js dipasang di satu pemain, dipotret dari depan serong dan dari sa… | `resep/uji-pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep | Uji resep suasana dan kamera | `resep/uji-resep.js` | Uji resep: tiap resep suasana dan tiap resep kamera dipasang di satu stadion dengan dua pemain, untuk lembar … | `resep/uji-resep.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/pegang.js | Pemasang pose pegang benda | `resep/pegang.js:pasang` | const R = await YTResepPegang.pasang(P, aktor, 'hp', { duduk: false }); // membuat pose bernama 'hp' di aktor… | `resep/pegang.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/suasana.py | Pemasang bunyi latar suasana | `resep/suasana.py:latar` | latar(L, 'hujan-stadion', [(0, 0), (8, 0), (9, -90)], riuh=riuh) # L = Lapis di skor.py; kunci = [(detik, tam… | `resep/suasana.py` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/tim | Kaus 8 tim karangan | `resep/tim/tim.js` | Tim karangan: 8 tim lawan dengan nama Inggris netral dan kaus kandang/tandang, plus resep kostum untuk skuad … | `resep/tim/tim.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/tim | Lembar gambar tim karangan | `resep/tim/pratinjau.cjs` | Pratinjau tim karangan: skuad yang sama dalam tiga kaus (dua tim karangan dan satu klub sungguhan), tiap bari… | `resep/tim/pratinjau.cjs` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/tim | Peracik tim karangan | `resep/tim/racik.cjs` | Meracik skuad karangan (resep/tim/orang.json) → dist/resep/tim/<id>.glb dengan bola/alat/pahat/racik.py; pela… | `resep/tim/racik.cjs` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/tim | Uji barisan tim karangan | `resep/tim/uji-tim.js` | Uji tim karangan: skuad karangan (resep/tim/orang.json) berdiri dua baris di stadion memakai satu kaus, untuk… | `resep/tim/uji-tim.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/tim | Uji gerak tim karangan | `resep/tim/uji-gerak-tim.js` | Uji gerak tim karangan: pemain karangan (resep/tim/orang.json) lari, menggiring, menendang, mengoper, menyund… | `resep/tim/uji-gerak-tim.js` | main +1 cabang · disetujui user 27 Des 2026 |
| resep/tulisan.js | Penggambar tulisan di layar | `resep/tulisan.js:gambar` | YTTulisan.gambar(ctx, 'waktu', { tanggal: '27 DEC 2026', tempat: 'MADRID' }, { W, H, u }) u 0..1 sepanjang tu… | `resep/tulisan.js` | main +1 cabang · disetujui user 27 Des 2026 |
| stadion | Isi iklan di stadion | `stadion/sponsor.js` | Isi ruang iklan di semua stadion. Ganti di sini kalau sudah ada sponsor; papan.js yang menggambarnya. | `stadion/sponsor.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Kota 2 km di sekitar stadion | `stadion/lingkungan.js` | Lingkungan 2 km di sekeliling stadion dari data peta asli (stadion/kota/<id>.kota, dibuat tools/peta). | `stadion/lingkungan.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Langit berawan dan bayangan luar | `stadion/suasana.js` | Suasana luar: langit berawan, pantulan langit, dan kedalaman (celah dan sudut lebih gelap). Semua dibuat kode. | `stadion/suasana.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Lapangan dan arena di sekitar stadion | `stadion/kompleks.js` | Kompleks olahraga di sekitar stadion: stadion kecil bertribun undak, arena beratap lengkung, lapangan tiap ol… | `stadion/kompleks.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Muka gedung dan selasar stadion | `stadion/selasar.js` | Selasar: isi gedung stadion di balik muka luarnya, supaya bisa dilihat dan dimasuki dari luar. | `stadion/selasar.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Papan nama dan layar iklan stadion | `stadion/papan.js` | Papan nama, layar digital, dan ruang iklan stadion. Muat sesudah rangka.js, huruf.js, sponsor.js; sebelum sta… | `stadion/papan.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Pohon, mobil, dan orang di kota stadion | `stadion/hidup.js` | Isi kota yang rinci: pohon bercabang dan berdaun, mobil, motor, bus, dan orang (NPC dari npc/). Dipakai lingk… | `stadion/hidup.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Tebing batu stadion | `stadion/tebing.js` | Tebing batu untuk stadion yang berdiri di samping tebing (ciri 'tebing' di resep). Permukaan datar yang rapat… | `stadion/tebing.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion | Tekstur stadion dan rumput 3D | `stadion/tekstur.js` | Tekstur permukaan stadion, ruang, dan kotanya, plus helai rumput 3D di dekat kamera. Semua dibuat kode (tanpa… | `stadion/tekstur.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/hidup.js | Penyiap pohon dan mobil kota | `stadion/hidup.js:siap` | const H = YTHidup.siap(T, { KABUT, buangan }); | `stadion/hidup.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/lingkungan.js | Pembuka data kota stadion | `stadion/lingkungan.js:buka` | const D = await YTLingkungan.buka(arrayBuffer); | `stadion/lingkungan.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/lingkungan.js | Perakit kota stadion | `stadion/lingkungan.js:rakit` | const L = YTLingkungan.rakit(THREE, D, S); // S = hasil YTStadion.rakit(…, { sekitar: false }) yang sudah dil… | `stadion/lingkungan.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/papan.js | Pemasang papan dan layar stadion | `stadion/papan.js:siap` | const PP = YTPapan.siap(T, { R, ringan }); PP.pasang(grup) → mengisi semua bidang yang dibuat dengan B.gambar… | `stadion/papan.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/suasana.js | Bayangan sudut dan celah | `stadion/suasana.js:kedalaman` | const K = YTSuasana.kedalaman(T, renderer, { kuat: 1 }); K.gambar(scene, kamera) // pengganti renderer.render | `stadion/suasana.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/suasana.js | Langit berawan | `stadion/suasana.js:langit` | const A = YTSuasana.langit(T, renderer, { ufuk: '#b9ddf0' }); scene.add(A.mesh); A.perbarui(kamera, detik, ce… | `stadion/suasana.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/tebing.js | Pemasang tebing batu stadion | `stadion/tebing.js:pasang` | YTTebingStadion.pasang(T, kini) // sesudah YTStadion.rakit, sebelum YTTekstur.pasang: menggantikan batang bat… | `stadion/tebing.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/tekstur.js | Pemasang tekstur stadion | `stadion/tekstur.js:pasang` | YTTekstur.pasang(T, kini) // kini = hasil YTStadion.rakit yang sudah lengkap; bahan tiap bagian diganti salin… | `stadion/tekstur.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| stadion/tekstur.js | Rumput 3D lapangan | `stadion/tekstur.js:rumput` | const R = YTTekstur.rumput(T, renderer, kini, { helai: 1 }); R.perbarui(kamera, detik); R.buang() | `stadion/tekstur.js` | main +7 cabang · disetujui user (24-25 Des 2026) |
| tempat | Alat pembuat tempat cerita | `tempat/alat.js` | Alat bersama untuk tempat cerita (kampung, kamar, kelas, bandara …): tanah berbukit, rumah, jalan, tanaman, b… | `tempat/alat.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Daun, rumput, dan bunga tipis | `tempat/topeng.js` | Topeng alpha (alpha masking): kartu tipis bergambar daun, rumput, atau bunga; bagian kosongnya dilubangi, buk… | `tempat/topeng.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Pembuat pohon fraktal | `tempat/pohon.js` | Pohon fraktal: satu aturan bercabang diulang dari batang sampai ranting, lalu daun ditaruh satu-satu di ujung… | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Permukaan timbul: tanah, laut, batu | `tempat/timbul.js` | Permukaan yang benar-benar timbul (displacement) untuk tempat cerita: tanah lapangan, laut, dan tembok batu. | `tempat/timbul.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/alat.js | Perakit tempat cerita | `tempat/alat.js:rakit` | const S = await YTTempat.rakit(THREE, kunci, { glb: kunci => Object3D }); // { grup, pandangan, berdiri, caha… | `tempat/alat.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/pohon.js | Bentuk pohon untuk hutan banyak | `tempat/pohon.js:bentuk` | YTPohon.bentuk(THREE, jenis, { benih, rinci }) → { kayu, daun } geometri saja, untuk InstancedMesh; YTPohon.b… | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/pohon.js | Pohon fraktal satuan | `tempat/pohon.js:buat` | YTPohon.buat(THREE, 'rindang', { benih, rinci, tingkat, daun, tumbuh, angin }) → { grup, kayu, daun, tingkat,… | `tempat/pohon.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/timbul.js | Laut berombak | `tempat/timbul.js:laut` | laut(A, { y, H }) ombak; A.gerak(detik) menggerakkannya | `tempat/timbul.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/timbul.js | Tanah lapang bergelombang | `tempat/timbul.js:tanahLapang` | tanahLapang(A, { x0, x1, z0, z1, y, rapat, datar, cekung }) → { h(x, z), pita(warna, x0, z0, x1, z1, lebar) }… | `tempat/timbul.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/timbul.js | Tembok batu timbul | `tempat/timbul.js:petaBatu` | petaBatu(T) { map, normalMap, tinggi(u, v) } susunan batu basal, 2,4 m per ulangan, dipakai `batu` di alat.js | `tempat/timbul.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/topeng.js | Kartu daun lepas | `tempat/topeng.js:kartu` | YTTopeng.kartu(THREE) → { tambah(pusat, arah, sisi, normal, p, l, sel, warna), jadi() } kartu lepas (daun pot… | `tempat/topeng.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/topeng.js | Lembar gambar daun dan bunga | `tempat/topeng.js:lembar` | YTTopeng.lembar(THREE, ukuran) satu lembar 4 × 4 gambar, dilukis dari kode saat dibuka (tidak ada berkas gamb… | `tempat/topeng.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/topeng.js | Pemasang lubang daun dan bunga | `tempat/topeng.js:pasang` | YTTopeng.pasang(THREE, bahan, bayang?) memasang topeng ke bahan yang geometrinya punya uv (dipakai tempat/poh… | `tempat/topeng.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat/topeng.js | Rumput kartu | `tempat/topeng.js:rumput` | YTTopeng.rumput(THREE, [{ x, y, z, h, w, sel, ry }]) → { grup, waktu(detik), segitiga } | `tempat/topeng.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tools/forma | Pembuat foto berisi karakter kita | `tools/forma/foto-karakter.cjs` | Foto berisi karakter kita, untuk isi bingkai, layar HP, TV, kalender, dan poster. | `tools/forma/foto-karakter.cjs` | main +7 cabang |
| tools/forma | Tekstur benda | `tools/forma/serat-benda.js` | Tekstur prosedural benda di assets/forma: kain, rajutan, kulit, kayu, bambu, tali, cat, logam, emas, karet, t… | `tools/forma/serat-benda.js` | main +7 cabang |
| tools/forma/serat-benda.js | Pemasang tekstur benda | `tools/forma/serat-benda.js:pasang` | YTSeratBenda.pasang(THREE, benda, kunci) // benda = gltf.scene; kunci = nama GLB tanpa .glb; sebelum dirender | `tools/forma/serat-benda.js` | main +7 cabang |
| vfx | Dampak jurus ke lapangan | `vfx/dampak.js` | Dampak jurus ke sekitarnya: rumput 3D yang rebah, terbakar, atau membeku; bekas di tanah; cahaya, getaran, da… | `vfx/dampak.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx | Efek layar dan transisi | `vfx/layar.js` | Lapisan layar untuk VFX: pendar cahaya, garis kecepatan, kilat, buram, warna kenangan, transisi, dan tulisan … | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx | Keringat, air mata, dan napas di muka | `vfx/wajah.js` | Keringat, air mata, dan napas dingin yang tipis dan menempel di kulit. Muat setelah efek.js. | `vfx/wajah.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx | Makhluk raksasa untuk jurus | `vfx/makhluk.js` | Makhluk dan benda raksasa untuk jurus: naga, elang, harimau, sarung tangan raksasa, tembok bata, bambu, jarin… | `vfx/makhluk.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx | Mesin efek VFX | `vfx/inti.js` | Mesin efek (VFX) cerita bola: partikel, pita, selubung, petir, cincin, retakan. Tanpa gambar luar, semuanya d… | `vfx/inti.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx/dampak.js | Rumput 3D yang rebah kena jurus | `vfx/dampak.js:rumput` | const R = YTVfx.rumput(THREE); scene.add(R.grup); | `vfx/dampak.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx/layar.js | Pengolah efek layar | `vfx/layar.js:layar` | const L = YTVfx.layar(THREE, renderer); L.ukuran(lebar, tinggi); L.gambar(scene, kamera, { kilat: .5, garis: … | `vfx/layar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx/wajah.js | Pembuat efek di muka | `vfx/wajah.js:buat` | const e = YTVfx.buat(THREE, 'airMata', { wajah: w }); w.pasang(e); // ikut kepala; tiap frame setelah pose: e… | `vfx/wajah.js` | main +7 cabang · disetujui user (25 Des 2026) |
| vfx/wajah.js | Penyiap muka untuk efek | `vfx/wajah.js:wajah` | const w = YTVfx.wajah(THREE, scene); // scene hasil GLTFLoader; cukup sekali per tokoh | `vfx/wajah.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Adegan contoh (uji)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Contoh: benda hotel Paris | `uji-benda-paris.js` | Lembar periksa benda Paris: kunci (jatuh), payung, koper, tas, koran, sarapan. TAMBAH=adegan/benda-short.js,a… | `adegan/uji-benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Contoh: Endrick, bangku cadangan dan sundulan | `uji-endrick2.js` | Sisa adegan short Endrick (NASKAH-ENDRICK.md): bangku cadangan (U), umpan silang + sundulan (L 27), papan 170… | `adegan/uji-endrick2.js` | cabang claude/aset-short |
| Contoh: Endrick, pintu besi dan gocekan | `uji-endrick.js` | Aset baru short Endrick "Locked Door" (NASKAH-ENDRICK.md): pintu besi (P, L 41, S, E) dan gocekan tiga lawan … | `adegan/uji-endrick.js` | cabang claude/aset-short |
| Contoh: jejak, genangan, dan air | `uji-alam.js` | Contoh kecil: bekas pijakan, pantulan genangan, dan air mengalir (adegan/alam-short.js). Untuk persetujuan us… | `adegan/uji-alam.js` | cabang claude/aset-short, claude/film-short |
| Contoh: kontrak Haaland, luar lapangan | `uji-kontrak.js` | Adegan luar lapangan short Haaland (NASKAH-HAALAND.md versi 4): terowongan (L 13), layar HP dan kaus (L 38), … | `adegan/uji-kontrak.js` | cabang claude/aset-short, claude/film-short |
| Contoh: kursi Ronaldo, gaya FDOR | `uji-kursi.js` | 45 detik pertama "Who Took Ronaldo's Seat?" (usulan keempat di NASKAH-KURSI.md, naskahnya disetujui user 25 D… | `adegan/uji-kursi.js` | main +3 cabang · lihat catatan di berkasnya |
| Contoh: kursi Ronaldo, gaya HIS | `uji-kursi-his.js` | Cerita kursi gaya HIS: orang, tempat, dan kejadiannya dari uji-kursi.js; yang berbeda cara mengambil gambarny… | `adegan/uji-kursi-his.js` | main +3 cabang · lihat catatan di berkasnya |
| Contoh: laga Haaland lawan Hull | `uji-hull.js` | Adegan pertandingan short Haaland (NASKAH-HAALAND.md versi 4, baris P, L "two goals", dan L "four minutes lef… | `adegan/uji-hull.js` | cabang claude/aset-short, claude/film-short |
| Contoh: loker kosong, berkas, dan papan | `uji-sisa.js` | Tiga aset sisa short Haaland (PAPAN-HAALAND.md no. 5, 7, 21): loker kosong, tangan petugas merapikan berkas, … | `adegan/uji-sisa.js` | cabang claude/aset-short |
| Contoh: Pochettino di Paris 2001 | `uji-paris.js` | Paris 2001 untuk short Pochettino (NASKAH-POCHETTINO.md versi 4): kunci kamar (U 8), resepsionis (L 37), sara… | `adegan/uji-paris.js` | cabang claude/aset-short, claude/film-short |
| Contoh: Ronaldo di bangku cadangan, gaya FDOR | `uji-bangku.js` | Uji gaya FDOR ke-3, "bangku": konfliknya langsung di detik pertama dan tokohnya sudah terkenal, lalu mundur k… | `adegan/uji-bangku.js` | main +3 cabang · lihat catatan di berkasnya |
| Contoh: Ronaldo melambai, gaya HIS | `uji-his.js` | Uji gaya HIS, "melambai" (21 detik): narator, kamera yang terus bergerak, dan dunia yang hidup. | `adegan/uji-his.js` | main +3 cabang · lihat catatan di berkasnya |
| Contoh: Ronaldo terlalu kecil, gaya FDOR | `uji-kecil.js` | Uji gaya FDOR ke-2, "terlalu kecil": tanpa kata, sudut kamera dihitung dari cetakan terukur di adegan/bingkai… | `adegan/uji-kecil.js` | main +3 cabang · lihat catatan di berkasnya |
| Contoh: ruang sidang Haaland | `uji-sidang.js` | Contoh ruang sidang dengan orangnya (bidikan 2, 3, dan 7 di NASKAH-HAALAND.md). Untuk potret dan persetujuan … | `adegan/uji-sidang.js` | cabang claude/aset-short, claude/film-short |
