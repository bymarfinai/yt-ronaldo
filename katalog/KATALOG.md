# Daftar pusat aset

Dibuat otomatis oleh `katalog/katalog.cjs` (isi sampai 2026-12-26), dari 8 cabang: `main` 8bd5b5f, `claude/aset-short` 975ce7f, `claude/beautiful-franklin-lxpdif` 8bd5b5f, `claude/bola-aset` 18543ad, `claude/bola-interior` c154cb8, `claude/bola-karakter` 4e65f9e, `claude/film-short` fc050c0, `claude/gerak-harian` efb4156. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.

**Cari dulu sebelum membuat apa pun** (Indonesia atau Inggris, ikut mencari di semua cabang):
```
node katalog/katalog.cjs cari ruang pers
node katalog/katalog.cjs cari pegang hp
node katalog/katalog.cjs cek          # usul perapihan
```

| Jenis | Di main | Hanya di cabang |
|---|---|---|
| [Tempat](#tempat) | 41 | 11 |
| [Ruang di dalam stadion](#ruang-di-dalam-stadion) | 20 | 0 |
| [Benda 3D (GLB)](#benda-3d-glb) | 129 | 0 |
| [Benda bergerak buatan adegan](#benda-bergerak-buatan-adegan) | 0 | 16 |
| [Gerak](#gerak) | 114 | 46 |
| [Tokoh](#tokoh) | 566 | 0 |
| [Orang karangan (NPC, keluarga, warga, pemain karangan)](#orang-karangan-npc-keluarga-warga-pemain-karangan) | 54 | 39 |
| [Stadion](#stadion) | 235 | 0 |
| [Efek (VFX)](#efek-vfx) | 51 | 0 |
| [Jurus](#jurus) | 40 | 0 |
| [Baju di luar laga](#baju-di-luar-laga) | 7 | 0 |
| [Kain dan benda ikut angin](#kain-dan-benda-ikut-angin) | 15 | 0 |
| [Alat adegan](#alat-adegan) | 0 | 34 |
| [Adegan contoh (uji)](#adegan-contoh-uji) | 0 | 14 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung, jadi sesi yang mulai dari main tidak melihatnya. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
| alat | Aktor: satu tokoh yang berakting. Pose dan gerak yang sudah ada dicampur halus,… | `aktor.js` | `adegan/aktor.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Alat bersama adegan lapangan (dipindah dari uji-endrick.js supaya dipakai beber… | `alat-laga.js` | `adegan/alat-laga.js` | claude/aset-short |
| alat | Benda bergerak untuk short Haaland dan Pochettino. Rancangan sendiri, tanpa log… | `benda-short.js` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| alat | Benda untuk bagian Paris 2001 short Pochettino (menambah YTBendaShort dari adeg… | `benda-paris.js` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| alat | Bidikan yang sudah bergerak, tegak 9:16, disimpan sebagai lembar gambar untuk p… | `film.cjs` | `adegan/film.cjs` | claude/film-short |
| alat | Cek Kata PY | `cek-kata.py` | `adegan/cek-kata.py` | claude/film-short |
| alat | Cetakan sudut kamera, diukur dari gambar diam dua video FDOR (25 Des 2026). Isi… | `bingkai.js` | `adegan/bingkai.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Ciri muka orang karangan + seragam Hull dari bola/klub.js → satu resep lengkap … | `resep-hull.js` | `adegan/resep-hull.js` | claude/aset-short, claude/film-short |
| alat | Dua ruang baru untuk short Endrick: 'lorong-pers' (mixed zone sesudah laga) dan… | `tempat-endrick.js` | `adegan/tempat-endrick.js` | claude/aset-short |
| alat | Duduk sungguhan untuk tokoh berkaki pendek: pantat menempel di dudukan, paha re… | `duduk.js` | `adegan/duduk.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Gabung PY | `gabung.py` | `adegan/gabung.py` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Gambar kasar untuk papan cerita, tegak 9:16. Belum adegan jadi: hanya menata ul… | `papan.cjs` | `adegan/papan.cjs` | claude/film-short |
| alat | Lensa film: fokus buram (depan dan belakang), celah menggelap, warna suasana, t… | `lensa.js` | `adegan/lensa.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Meracik pemain Hull karangan (adegan/orang-hull.json) → dist/adegan/short/HULL-… | `racik-hull.cjs` | `adegan/racik-hull.cjs` | claude/aset-short, claude/film-short |
| alat | Meracik tokoh tahun 2001 (adegan/orang-paris.json) → dist/adegan/short/PARIS-*.… | `racik-paris.cjs` | `adegan/racik-paris.cjs` | claude/aset-short, claude/film-short |
| alat | Merender adegan uji. Gambar diam: node adegan/render.cjs lembar keluar.jpg his … | `render.cjs` | `adegan/render.cjs` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Orkes PY | `orkes.py` | `adegan/orkes.py` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Panggung adegan: tempat (YTTempat) + aktor + lensa + cahaya per bidikan. | `panggung.js` | `adegan/panggung.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Papan Halaman PY | `papan-halaman.py` | `adegan/papan-halaman.py` | claude/film-short |
| alat | Pelatih Jas PY | `pelatih-jas.py` | `adegan/pelatih-jas.py` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Pintu besi yang bisa menutup, terkunci, dan membuka, dengan cahaya di baliknya … | `pintu-endrick.js` | `adegan/pintu-endrick.js` | claude/aset-short |
| alat | Potret benda short (adegan/benda-short.js) dari beberapa arah. | `potret-benda.cjs` | `adegan/potret-benda.cjs` | claude/aset-short, claude/film-short |
| alat | Pratinjau PY | `pratinjau.py` | `adegan/pratinjau.py` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Racik Dulu PY | `racik-dulu.py` | `adegan/racik-dulu.py` | claude/aset-short, claude/film-short |
| alat | Sketsa papan cerita Haaland untuk bidikan yang adegannya BELUM ada (terowongan,… | `papan-haaland.js` | `adegan/papan-haaland.js` | claude/film-short |
| alat | Skor PY | `skor.py` | `adegan/skor.py` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Stadion lengkap (lapangan, tribun, penonton bergerak, layar) sebagai tempat di … | `stadion-adegan.js` | `adegan/stadion-adegan.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Suara Short PY | `suara-short.py` | `adegan/suara-short.py` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Tanah becek, jejak, genangan yang memantul, dan air mengalir. Alat baru untuk s… | `alam-short.js` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| alat | Tangan: menaruh telapak di titik tertentu, melipat jari, meluruskan jari. Dipak… | `tangan.js` | `adegan/tangan.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Tempat bagian Paris 2001 short Pochettino. Rancangan sendiri: hotelnya karangan… | `tempat-paris.js` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| alat | Tempat untuk short Haaland dan Pochettino (gaya latar/). Rancangan sendiri: tan… | `tempat-short.js` | `adegan/tempat-short.js` | claude/aset-short, claude/film-short |
| alat | Udara yang terlihat bergerak: kelopak bunga, daun kecil, dan debu yang terbawa … | `udara.js` | `adegan/udara.js` | claude/aset-short, claude/bola-interior, claude/film-short |
| alat | Ukur tembus di seluruh lama adegan tanpa menggambar: orang lawan orang, bola la… | `cek-tabrak.js` | `adegan/cek-tabrak.js` | claude/aset-short, claude/film-short |
| benda bergerak | air diam yang memantulkan seluruh pemandangan (pantulan cermin datar). G.waktu(… | `alam-short.js:genangan` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | air mengalir berbuih, percik di batu dan di undakan. S.waktu(t) | `alam-short.js:kali` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | membaca kapan dan di mana telapak tokoh menapak → daftar untuk M.jejak | `alam-short.js:langkah` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | tanah yang bentuknya sungguhan berubah | `alam-short.js:medan` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | telapak sepatu: tertekan pada detik t, tepinya terangkat M.alur([{ t0, t1, L: [… | `alam-short.js:jejak` | `adegan/alam-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | berdiri di y = 0; pegangan di .pegang [x, y, z] | `benda-paris.js:koper` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | gagang di titik nol, naik ke +y. buka(u) 0 kuncup … 1 terbuka | `benda-paris.js:payung` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | koran terbuka dibaca, dipegang di kiri dan kanan bawah; muka tulisan ke -z | `benda-paris.js:koran` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | kunci kamar hotel: batang kuningan, cincin, buah gantungan kayu bernomor, rumba… | `benda-paris.js:kunci` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | perlengkapan sarapan | `benda-paris.js:cangkir` | `adegan/benda-paris.js` | claude/aset-short, claude/film-short |
| benda bergerak | amplop bersegel lilin polos; rebah dengan segel ke atas. `tegak: true` = berdiri | `benda-short.js:amplop` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | enam map berpita, 114 aturan (6 × 19). atur(u) u 0…6 = map jatuh satu per satu;… | `benda-short.js:berkas` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | jam meja. atur(jam desimal), mis. 15.55; jarum detik ikut | `benda-short.js:jam` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | kalender sobek. atur(n) n desimal = lembar ke-n sedang lepas. B.hari(tahun, bul… | `benda-short.js:kalender` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | kaus belang polos di gantungan. waktu(t, angin) | `benda-short.js:kaus` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| benda bergerak | papan klasemen 20 baris. coret(i, u) angka poin dicoret; turun(i, u) baris melu… | `benda-short.js:klasemen` | `adegan/benda-short.js` | claude/aset-short, claude/film-short |
| gerak | Aduk Kopi Duduk | `aduk_kopi_duduk` | `assets/gerak/harian/aduk_kopi_duduk.json` | claude/gerak-harian |
| gerak | Angkat Bahu | `angkat_bahu` | `assets/gerak/harian/angkat_bahu.json` | claude/gerak-harian |
| gerak | Buka Tas Periksa | `buka_tas_periksa` | `assets/gerak/harian/buka_tas_periksa.json` | claude/gerak-harian |
| gerak | Cerita Gantung | `cerita_gantung` | `assets/gerak/harian/cerita_gantung.json` | claude/gerak-harian |
| gerak | Duduk Angkat Tangan | `duduk_angkat_tangan` | `assets/gerak/harian/duduk_angkat_tangan.json` | claude/gerak-harian |
| gerak | Duduk Bercerita | `duduk_bercerita` | `assets/gerak/harian/duduk_bercerita.json` | claude/gerak-harian |
| gerak | Duduk Dejavu | `duduk_dejavu` | `assets/gerak/harian/duduk_dejavu.json` | claude/gerak-harian |
| gerak | Duduk Gugup | `duduk_gugup` | `assets/gerak/harian/duduk_gugup.json` | claude/gerak-harian |
| gerak | Duduk Menoleh | `duduk_menoleh` | `assets/gerak/harian/duduk_menoleh.json` | claude/gerak-harian |
| gerak | Duduk Tepi HP | `duduk_tepi_hp` | `assets/gerak/harian/duduk_tepi_hp.json` | claude/gerak-harian |
| gerak | Duduk Tepi Mikir | `duduk_tepi_mikir` | `assets/gerak/harian/duduk_tepi_mikir.json` | claude/gerak-harian |
| gerak | Duduk Terangguk | `duduk_terangguk` | `assets/gerak/harian/duduk_terangguk.json` | claude/gerak-harian |
| gerak | Duduk Tertawa | `duduk_tertawa` | `assets/gerak/harian/duduk_tertawa.json` | claude/gerak-harian |
| gerak | Duduk Topang Dagu | `duduk_topang_dagu` | `assets/gerak/harian/duduk_topang_dagu.json` | claude/gerak-harian |
| gerak | Jabat Tangan | `jabat_tangan` | `assets/gerak/harian/jabat_tangan.json` | claude/gerak-harian |
| gerak | Jalan Lihat HP | `jalan_lihat_hp` | `assets/gerak/harian/jalan_lihat_hp.json` | claude/gerak-harian |
| gerak | Kaget Tegak | `kaget_tegak` | `assets/gerak/harian/kaget_tegak.json` | claude/gerak-harian |
| gerak | Ketik Hidup Duduk | `ketik_hidup_duduk` | `assets/gerak/harian/ketik_hidup_duduk.json` | claude/gerak-harian |
| gerak | Letakkan Cangkir | `letakkan_cangkir` | `assets/gerak/harian/letakkan_cangkir.json` | claude/gerak-harian |
| gerak | Menulis Pena | `menulis_pena` | `assets/gerak/harian/menulis_pena.json` | claude/gerak-harian |
| gerak | Minum Duduk | `minum_duduk` | `assets/gerak/harian/minum_duduk.json` | claude/gerak-harian |
| gerak | Rogoh Saku Duduk | `rogoh_saku_duduk` | `assets/gerak/harian/rogoh_saku_duduk.json` | claude/gerak-harian |
| gerak | Rogoh Saku HP | `rogoh_saku_hp` | `assets/gerak/harian/rogoh_saku_hp.json` | claude/gerak-harian |
| gerak | Selonjor Main HP | `selonjor_main_hp` | `assets/gerak/harian/selonjor_main_hp.json` | claude/gerak-harian |
| gerak | Sodorkan Kartu | `sodorkan_kartu` | `assets/gerak/harian/sodorkan_kartu.json` | claude/gerak-harian |
| gerak | Tarik Koper | `tarik_koper` | `assets/gerak/harian/tarik_koper.json` | claude/gerak-harian |
| gerak | Terima Kartu | `terima_kartu` | `assets/gerak/harian/terima_kartu.json` | claude/gerak-harian |
| gerak | Tidur Bersandar | `tidur_bersandar` | `assets/gerak/harian/tidur_bersandar.json` | claude/gerak-harian |
| gerak | Agree | `agree` | `assets/gerak/tripo/agree.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Cheer | `cheer` | `assets/gerak/tripo/cheer.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Depressed | `depressed` | `assets/gerak/tripo/depressed.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Fold Arms | `fold_arms` | `assets/gerak/tripo/fold_arms.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Greet 01 | `greet_01` | `assets/gerak/tripo/greet_01.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Greet 02 | `greet_02` | `assets/gerak/tripo/greet_02.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Hug | `hug` | `assets/gerak/tripo/hug.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Laugh 01 | `laugh_01` | `assets/gerak/tripo/laugh_01.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Laugh 02 | `laugh_02` | `assets/gerak/tripo/laugh_02.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Look Around | `look_around` | `assets/gerak/tripo/look_around.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Sit | `sit` | `assets/gerak/tripo/sit.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Standing Relax | `standing_relax` | `assets/gerak/tripo/standing_relax.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Turn | `turn` | `assets/gerak/tripo/turn.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Victory Celebration | `victory_celebration` | `assets/gerak/tripo/victory_celebration.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Wait | `wait` | `assets/gerak/tripo/wait.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Warm UP | `warm_up` | `assets/gerak/tripo/warm_up.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Wave Goodbye 01 | `wave_goodbye_01` | `assets/gerak/tripo/wave_goodbye_01.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| gerak | Wave Goodbye 02 | `wave_goodbye_02` | `assets/gerak/tripo/wave_goodbye_02.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Anggota sidang kanan | `SIDANG-kanan` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Anggota sidang kiri | `SIDANG-kiri` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Fotografer a | `KURSI-foto-a` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Fotografer b | `KURSI-foto-b` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Fotografer c | `KURSI-foto-c` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Fotografer d | `KURSI-foto-d` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Hull Bek A | `HULL-bek-a` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Hull Bek B | `HULL-bek-b` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Hull Depan | `HULL-depan` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Hull Kiper | `HULL-kiper` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Hull Sayap | `HULL-sayap` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Hull Tengah | `HULL-tengah` | `adegan/orang-hull.json` | claude/aset-short, claude/film-short |
| orang | Ketua sidang | `SIDANG-ketua` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Orang di pintu | `KANTOR-telepon` | `adegan/orang-kontrak.json` | claude/aset-short, claude/film-short |
| orang | Paris Baru A | `PARIS-baru-a` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Paris Baru B | `PARIS-baru-b` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Paris Baru C | `PARIS-baru-c` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Paris Mauricio | `PARIS-mauricio` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Paris Mikel@remaja | `PARIS-mikel@remaja` | `adegan/orang-paris.json` | claude/aset-short, claude/film-short |
| orang | Pelatih (karikatur Fernando Santos) | `KURSI-pelatih` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Pelayan sarapan | `HOTEL-pelayan` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Pendukung berkumis | `KURSI-dukung-c` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Pendukung bertopi | `KURSI-dukung-a` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Pendukung putri | `KURSI-dukung-b` | `adegan/orang-kursi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Pengacara klub a | `SIDANG-bela-a` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pengacara klub b | `SIDANG-bela-b` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pengacara kontrak | `KANTOR-pengacara` | `adegan/orang-kontrak.json` | claude/aset-short, claude/film-short |
| orang | Pengacara liga a | `SIDANG-liga-a` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Pengacara liga b | `SIDANG-liga-b` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Petugas sidang | `SIDANG-petugas` | `adegan/orang-short.json` | claude/aset-short, claude/film-short |
| orang | Porter | `HOTEL-porter` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Resepsionis | `HOTEL-resepsionis` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Ronaldo sesudah tumbuh | `AKADEMI-ronaldo-besar` | `adegan/orang-akademi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Ronaldo umur 11 di akademi | `AKADEMI-ronaldo-kecil` | `adegan/orang-akademi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Staf klub | `KANTOR-staf` | `adegan/orang-kontrak.json` | claude/aset-short, claude/film-short |
| orang | Tamu berpayung | `HOTEL-payung` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Tamu membaca koran | `HOTEL-koran` | `adegan/orang-hotel.json` | claude/aset-short, claude/film-short |
| orang | Teman berambut keriting | `AKADEMI-teman-b` | `adegan/orang-akademi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| orang | Teman berambut pirang | `AKADEMI-teman-a` | `adegan/orang-akademi.json` | claude/aset-short, claude/bola-interior, claude/film-short |
| tempat | Breakfast room | `sarapan-paris` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Dark board room | `papan-gelap` | `adegan/uji-sisa.js` | claude/aset-short |
| tempat | Dark table | `meja-gelap` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | Dressing room | `ruang-ganti-kosong` | `adegan/uji-sisa.js` | claude/aset-short |
| tempat | Hearing room | `ruang-sidang` | `adegan/tempat-short.js` | claude/aset-short, claude/film-short |
| tempat | Hotel lobby | `hotel-paris` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |
| tempat | meja | `meja-periksa` | `adegan/uji-benda-paris.js` | claude/aset-short, claude/film-short |
| tempat | Mixed zone | `lorong-pers` | `adegan/tempat-endrick.js` | claude/aset-short |
| tempat | Press room | `ruang-pers` | `adegan/tempat-endrick.js` | claude/aset-short |
| tempat | Service corridor | `lorong-besi` | `adegan/pintu-endrick.js` | claude/aset-short |
| tempat | Wet street, Paris | `jalan-paris` | `adegan/tempat-paris.js` | claude/aset-short, claude/film-short |

## Tempat

Gambar: [tempat-karier.jpg](../latar/pratinjau/tempat-karier.jpg) · [kampung.jpg](../latar/pratinjau/kampung.jpg) · [semua-luar.jpg](../kampung/pratinjau/semua-luar.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Asrama akademi di Lisbon | `asrama` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Bandara tepi laut | `bandara` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Breakfast room | `sarapan-paris` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Dalam bus tim | `dalam-bus` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dalam pesawat | `dalam-pesawat` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dark board room | `papan-gelap` |  | `adegan/uji-sisa.js` | cabang claude/aset-short |
| Dark table | `meja-gelap` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Desa bersalju di Skandinavia | `desa-nordik` |  | `kampung/nordik.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Desa di Eropa timur | `desa-eropa-timur` |  | `kampung/timur.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dressing room | `ruang-ganti-kosong` |  | `adegan/uji-sisa.js` | cabang claude/aset-short |
| Foto di halaman rumah | `foto-halaman` |  | `latar/foto-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Foto laga | `foto-laga` |  | `latar/foto-latar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang kampung di Indonesia | `gang-indonesia` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang kota tua di Afrika Utara | `kota-tua-maroko` |  | `kampung/maroko.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang kota tua di Laut Tengah | `kota-tua-mediterania` |  | `kampung/italia.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Gang rumah bata di Korea | `kota-korea` |  | `kampung/korea.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Garis arah umpan | `garis-umpan` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Hearing room | `ruang-sidang` |  | `adegan/tempat-short.js` | cabang claude/aset-short, claude/film-short |
| Hotel lobby | `hotel-paris` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Isi rumah masa kecil | `madeira-rumah` |  | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Jalan masa kecil Messi di Rosario | `rosario-jalan` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jalan rumah bata di tepi kanal, Belanda | `belanda-kanal` |  | `kampung/belanda.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jalan rumah bata, Inggris utara | `inggris-bata` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar hotel | `kamar-hotel` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kamar rumah sakit | `rumah-sakit` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kampung di bukit, Brasil | `brasil-bukit` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kampung di lereng Funchal | `madeira-kampung` |  | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kampung kota di Afrika Barat | `kampung-kota-afrika-barat` |  | `kampung/ghana.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kampung pantai, Senegal | `senegal-pantai` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kelas | `kelas` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kota kecil berwarna di Amerika Latin | `kota-latin` |  | `kampung/latin.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lapangan futsal | `futsal` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lapangan klub pertama | `madeira-lapangan` |  | `tempat/madeira.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Lapangan klub pertama Messi | `rosario-lapangan` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Latar mural | `foto-mural` |  | `latar/tempat-kampung.js` | main +7 cabang · disetujui user (25 Des 2026) |
| meja | `meja-periksa` |  | `adegan/uji-benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Mixed zone | `lorong-pers` |  | `adegan/tempat-endrick.js` | cabang claude/aset-short |
| Nobar di warung | `nobar-warung` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Papan taktik 3D | `papan-taktik` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pawai juara | `pawai-juara` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Perbandingan angka | `banding-angka` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Perumahan di Jepang | `perumahan-jepang` |  | `kampung/jepang.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Peta perjalanan karier | `peta-karier` |  | `latar/penjelas.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pinggiran kota di Amerika Utara | `pinggiran-kota-amerika` |  | `kampung/amerika.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Press room | `ruang-pers` |  | `adegan/tempat-endrick.js` | cabang claude/aset-short |
| Pusat latihan | `pusat-latihan` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ruang latihan malam hari | `gym-malam` |  | `tempat/umum.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Ruang tanda tangan kontrak | `ruang-kontrak` |  | `latar/tempat-dalam.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumah mewah | `rumah-mewah` |  | `latar/tempat-luar.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumah susun pinggiran kota Prancis | `rumah-susun-prancis` |  | `kampung/prancis.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Service corridor | `lorong-besi` |  | `adegan/pintu-endrick.js` | cabang claude/aset-short |
| Wet street, Paris | `jalan-paris` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |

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
| Alat latihan | Bangku Beban | `latihan-bangku-beban` |  | `assets/forma/latihan-bangku-beban.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Jaring Bola | `latihan-jaring-bola` |  | `assets/forma/latihan-jaring-bola.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Pagar Orangan | `latihan-pagar-orangan` |  | `assets/forma/latihan-pagar-orangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Piringan | `latihan-piringan` |  | `assets/forma/latihan-piringan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Rintangan | `latihan-rintangan` |  | `assets/forma/latihan-rintangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Tangga | `latihan-tangga` |  | `assets/forma/latihan-tangga.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Alat latihan | Treadmill | `latihan-treadmill` |  | `assets/forma/latihan-treadmill.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Bangku Cadangan | `stadion-bangku-cadangan` |  | `assets/forma/stadion-bangku-cadangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Gerbang Putar | `stadion-gerbang-putar` |  | `assets/forma/stadion-gerbang-putar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Kanopi Lorong | `stadion-kanopi-lorong` |  | `assets/forma/stadion-kanopi-lorong.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Lampu Taman | `stadion-lampu-taman` |  | `assets/forma/stadion-lampu-taman.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Layar Besar | `stadion-layar-besar` |  | `assets/forma/stadion-layar-besar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Loket | `stadion-loket` |  | `assets/forma/stadion-loket.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Menara Lampu | `stadion-menara-lampu` |  | `assets/forma/stadion-menara-lampu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Pagar Kawat | `stadion-pagar-kawat` |  | `assets/forma/stadion-pagar-kawat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Papan Pinggir | `stadion-papan-pinggir` |  | `assets/forma/stadion-papan-pinggir.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Pohon | `stadion-pohon` |  | `assets/forma/stadion-pohon.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Bagian stadion | Tangga Rumput | `stadion-tangga-rumput` |  | `assets/forma/stadion-tangga-rumput.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Dus Sepatu | `cerita-dus-sepatu` |  | `assets/forma/cerita-dus-sepatu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Foto Keluarga | `cerita-foto-keluarga` |  | `assets/forma/cerita-foto-keluarga.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Foto Keluarga Ronaldo | `cerita-foto-keluarga-ronaldo` |  | `assets/forma/cerita-foto-keluarga-ronaldo.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | HP | `cerita-hp` |  | `assets/forma/cerita-hp.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kalender | `cerita-kalender` |  | `assets/forma/cerita-kalender.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kontrak | `cerita-kontrak` |  | `assets/forma/cerita-kontrak.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Kruk | `cerita-kruk` |  | `assets/forma/cerita-kruk.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Perban | `cerita-perban` |  | `assets/forma/cerita-perban.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Pulpen | `cerita-pulpen` |  | `assets/forma/cerita-pulpen.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Ransel | `cerita-ransel` |  | `assets/forma/cerita-ransel.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Ransel Pakai | `cerita-ransel-pakai` |  | `assets/forma/cerita-ransel-pakai.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Surat | `cerita-surat` |  | `assets/forma/cerita-surat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda cerita | Uang | `cerita-uang` |  | `assets/forma/cerita-uang.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Bola Plastik | `kampung-bola-plastik` |  | `assets/forma/kampung-bola-plastik.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Bola Tambalan | `kampung-bola-tambalan` |  | `assets/forma/kampung-bola-tambalan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Gawang Bambu | `kampung-gawang-bambu` |  | `assets/forma/kampung-gawang-bambu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Jemuran | `kampung-jemuran` |  | `assets/forma/kampung-jemuran.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Pagar Bambu | `kampung-pagar-bambu` |  | `assets/forma/kampung-pagar-bambu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Pohon Kelapa | `kampung-pohon-kelapa` |  | `assets/forma/kampung-pohon-kelapa.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Pohon Pisang | `kampung-pohon-pisang` |  | `assets/forma/kampung-pohon-pisang.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Rumah | `kampung-rumah` |  | `assets/forma/kampung-rumah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Sepeda | `kampung-sepeda` |  | `assets/forma/kampung-sepeda.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Tembok Gang | `kampung-tembok-gang` |  | `assets/forma/kampung-tembok-gang.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | TV Tabung | `kampung-tv-tabung` |  | `assets/forma/kampung-tv-tabung.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Benda kampung | Warung | `kampung-warung` |  | `assets/forma/kampung-warung.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Cetakan tokoh | Tripo | `infantri-tripo` |  | `assets/tokoh/infantri-tripo.glb` | main +7 cabang · cetakan tokoh seri perang |
| Jumpa pers dan kamera | Kamera TV | `pers-kamera-tv` |  | `assets/forma/pers-kamera-tv.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Kamera Wartawan | `pers-kamera-wartawan` |  | `assets/forma/pers-kamera-wartawan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Meja Komentator | `pers-meja-komentator` |  | `assets/forma/pers-meja-komentator.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Meja Latar | `pers-meja-latar` |  | `assets/forma/pers-meja-latar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Jumpa pers dan kamera | Mikrofon | `pers-mikrofon` |  | `assets/forma/pers-mikrofon.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Ambulans | `kendaraan-ambulans` |  | `assets/forma/kendaraan-ambulans.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Bus | `kendaraan-bus` |  | `assets/forma/kendaraan-bus.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Mobil | `kendaraan-mobil` |  | `assets/forma/kendaraan-mobil.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Mobil Golf | `kendaraan-mobil-golf` |  | `assets/forma/kendaraan-mobil-golf.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Pesawat | `kendaraan-pesawat` |  | `assets/forma/kendaraan-pesawat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Kendaraan | Tangga Pesawat | `kendaraan-tangga-pesawat` |  | `assets/forma/kendaraan-tangga-pesawat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Lapangan | Bendera Sudut | `lapangan-bendera-sudut` |  | `assets/forma/lapangan-bendera-sudut.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Bola Emas | `piala-bola-emas` |  | `assets/forma/piala-bola-emas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Juara | `piala-juara` |  | `assets/forma/piala-juara.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Medali | `piala-medali` |  | `assets/forma/piala-medali.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Medali Leher | `piala-medali-leher` |  | `assets/forma/piala-medali-leher.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Meriam Kertas | `piala-meriam-kertas` |  | `assets/forma/piala-meriam-kertas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Panggung Juara | `piala-panggung-juara` |  | `assets/forma/piala-panggung-juara.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Penghargaan | Sepatu Emas | `piala-sepatu-emas` |  | `assets/forma/piala-sepatu-emas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bak ES | `ruang-bak-es` |  | `assets/forma/ruang-bak-es.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bangku | `ruang-bangku` |  | `assets/forma/ruang-bangku.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bangku Bar | `ruang-bangku-bar` |  | `assets/forma/ruang-bangku-bar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Bola Latihan | `ruang-bola-latihan` |  | `assets/forma/ruang-bola-latihan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Etalase Piala | `ruang-etalase-piala` |  | `assets/forma/ruang-etalase-piala.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Gawang Kecil | `ruang-gawang-kecil` |  | `assets/forma/ruang-gawang-kecil.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Keranjang Handuk | `ruang-keranjang-handuk` |  | `assets/forma/ruang-keranjang-handuk.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kerucut | `ruang-kerucut` |  | `assets/forma/ruang-kerucut.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kios | `ruang-kios` |  | `assets/forma/ruang-kios.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kulkas | `ruang-kulkas` |  | `assets/forma/ruang-kulkas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kursi Kantor | `ruang-kursi-kantor` |  | `assets/forma/ruang-kursi-kantor.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kursi Tamu | `ruang-kursi-tamu` |  | `assets/forma/ruang-kursi-tamu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Kursi Tribun | `ruang-kursi-tribun` |  | `assets/forma/ruang-kursi-tribun.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Lampu Studio | `ruang-lampu-studio` |  | `assets/forma/ruang-lampu-studio.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Latar Polos | `ruang-latar-polos` |  | `assets/forma/ruang-latar-polos.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Lemari Obat | `ruang-lemari-obat` |  | `assets/forma/ruang-lemari-obat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Loker Klasik | `ruang-loker-klasik` |  | `assets/forma/ruang-loker-klasik.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Loker Modern | `ruang-loker-modern` |  | `assets/forma/ruang-loker-modern.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Loker Sederhana | `ruang-loker-sederhana` |  | `assets/forma/ruang-loker-sederhana.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Matras | `ruang-matras` |  | `assets/forma/ruang-matras.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Bar | `ruang-meja-bar` |  | `assets/forma/ruang-meja-bar.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Berdiri | `ruang-meja-berdiri` |  | `assets/forma/ruang-meja-berdiri.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Kerja | `ruang-meja-kerja` |  | `assets/forma/ruang-meja-kerja.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Monitor | `ruang-meja-monitor` |  | `assets/forma/ruang-meja-monitor.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Pers | `ruang-meja-pers` |  | `assets/forma/ruang-meja-pers.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Pijat | `ruang-meja-pijat` |  | `assets/forma/ruang-meja-pijat.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Meja Rendah | `ruang-meja-rendah` |  | `assets/forma/ruang-meja-rendah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Pancuran | `ruang-pancuran` |  | `assets/forma/ruang-pancuran.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Papan Menu | `ruang-papan-menu` |  | `assets/forma/ruang-papan-menu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Papan Taktik | `ruang-papan-taktik` |  | `assets/forma/ruang-papan-taktik.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Rak Beban | `ruang-rak-beban` |  | `assets/forma/ruang-rak-beban.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Rak Bola | `ruang-rak-bola` |  | `assets/forma/ruang-rak-bola.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Rak Perlengkapan | `ruang-rak-perlengkapan` |  | `assets/forma/ruang-rak-perlengkapan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Resepsionis | `ruang-resepsionis` |  | `assets/forma/ruang-resepsionis.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Sepeda | `ruang-sepeda` |  | `assets/forma/ruang-sepeda.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Sofa | `ruang-sofa` |  | `assets/forma/ruang-sofa.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Sofa Satu | `ruang-sofa-satu` |  | `assets/forma/ruang-sofa-satu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tanaman | `ruang-tanaman` |  | `assets/forma/ruang-tanaman.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tandu | `ruang-tandu` |  | `assets/forma/ruang-tandu.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tempat Sampah | `ruang-tempat-sampah` |  | `assets/forma/ruang-tempat-sampah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tiang Antrean | `ruang-tiang-antrean` |  | `assets/forma/ruang-tiang-antrean.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Toilet | `ruang-toilet` |  | `assets/forma/ruang-toilet.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Tripod Kamera | `ruang-tripod-kamera` |  | `assets/forma/ruang-tripod-kamera.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Trolley Botol | `ruang-trolley-botol` |  | `assets/forma/ruang-trolley-botol.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | TV | `ruang-tv` |  | `assets/forma/ruang-tv.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perabot ruang dalam stadion | Wastafel | `ruang-wastafel` |  | `assets/forma/ruang-wastafel.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Ban Kapten | `orang-ban-kapten` |  | `assets/forma/orang-ban-kapten.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Bendera Garis | `orang-bendera-garis` |  | `assets/forma/orang-bendera-garis.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Botol Minum | `orang-botol-minum` |  | `assets/forma/orang-botol-minum.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Kartu Kuning | `orang-kartu-kuning` |  | `assets/forma/orang-kartu-kuning.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Kartu Merah | `orang-kartu-merah` |  | `assets/forma/orang-kartu-merah.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Papan Jepit | `orang-papan-jepit` |  | `assets/forma/orang-papan-jepit.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Papan Pergantian | `orang-papan-pergantian` |  | `assets/forma/orang-papan-pergantian.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Peluit | `orang-peluit` |  | `assets/forma/orang-peluit.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Sarung Tangan | `orang-sarung-tangan` |  | `assets/forma/orang-sarung-tangan.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Sepatu Bola | `orang-sepatu-bola` |  | `assets/forma/orang-sepatu-bola.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan orang | Tas Medis | `orang-tas-medis` |  | `assets/forma/orang-tas-medis.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Bendera | `penonton-bendera` |  | `assets/forma/penonton-bendera.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Drum | `penonton-drum` |  | `assets/forma/penonton-drum.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Pagar Pembatas | `penonton-pagar-pembatas` |  | `assets/forma/penonton-pagar-pembatas.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Spanduk | `penonton-spanduk` |  | `assets/forma/penonton-spanduk.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Syal | `penonton-syal` |  | `assets/forma/penonton-syal.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Perlengkapan penonton | Terompet | `penonton-terompet` |  | `assets/forma/penonton-terompet.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang ganti | Keranjang Baju | `ruangganti-keranjang-baju` |  | `assets/forma/ruangganti-keranjang-baju.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Ruang ganti | Loker Tim | `ruangganti-loker-tim` |  | `assets/forma/ruangganti-loker-tim.glb` | main +7 cabang · disetujui user (24-25 Des 2026) |
| Senjata (seri perang) | Tripo | `senapan-tripo` |  | `assets/tokoh/senapan-tripo.glb` | main +7 cabang · cetakan tokoh seri perang |

## Benda bergerak buatan adegan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam-short.js | air diam yang memantulkan seluruh pemandangan (pantulan cermin datar). G.waktu(t, [{ t, x… | `alam-short.js:genangan` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| alam-short.js | air mengalir berbuih, percik di batu dan di undakan. S.waktu(t) | `alam-short.js:kali` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| alam-short.js | membaca kapan dan di mana telapak tokoh menapak → daftar untuk M.jejak | `alam-short.js:langkah` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| alam-short.js | tanah yang bentuknya sungguhan berubah | `alam-short.js:medan` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| alam-short.js | telapak sepatu: tertekan pada detik t, tepinya terangkat M.alur([{ t0, t1, L: [[x, z], …]… | `alam-short.js:jejak` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| benda-paris.js | berdiri di y = 0; pegangan di .pegang [x, y, z] | `benda-paris.js:koper` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| benda-paris.js | gagang di titik nol, naik ke +y. buka(u) 0 kuncup … 1 terbuka | `benda-paris.js:payung` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| benda-paris.js | koran terbuka dibaca, dipegang di kiri dan kanan bawah; muka tulisan ke -z | `benda-paris.js:koran` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| benda-paris.js | kunci kamar hotel: batang kuningan, cincin, buah gantungan kayu bernomor, rumbai merah. R… | `benda-paris.js:kunci` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| benda-paris.js | perlengkapan sarapan | `benda-paris.js:cangkir` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| benda-short.js | amplop bersegel lilin polos; rebah dengan segel ke atas. `tegak: true` = berdiri | `benda-short.js:amplop` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| benda-short.js | enam map berpita, 114 aturan (6 × 19). atur(u) u 0…6 = map jatuh satu per satu; rapi 0 = … | `benda-short.js:berkas` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| benda-short.js | jam meja. atur(jam desimal), mis. 15.55; jarum detik ikut | `benda-short.js:jam` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| benda-short.js | kalender sobek. atur(n) n desimal = lembar ke-n sedang lepas. B.hari(tahun, bulan, tgl) m… | `benda-short.js:kalender` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| benda-short.js | kaus belang polos di gantungan. waktu(t, angin) | `benda-short.js:kaus` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| benda-short.js | papan klasemen 20 baris. coret(i, u) angka poin dicoret; turun(i, u) baris meluncur turun… | `benda-short.js:klasemen` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |

## Gerak

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| bola messi | Giring | `giring` | Menggiring bola (membawa bola sendiri) | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Juggling | `juggling` | Menimang bola | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Kalah | `kalah` | Kalah, jongkok lemas | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Kecewa | `kecewa` | Kecewa | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Oper | `oper` | Oper pendek | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Protes | `protes` | Protes ke wasit | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Salto | `salto` | Tendangan salto | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Selebrasi Langit | `selebrasiLangit` | Selebrasi menunjuk langit | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Sundul | `sundul` | Menyundul bola | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Tekel | `tekel` | Tekel meluncur | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Tendangan | `tendangan` | Menendang ke gawang | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Tepuk | `tepuk` | Bertepuk tangan | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Terobosan | `terobosan` | Umpan terobosan | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Umpan | `umpan` | Umpan | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Umpan Jauh | `umpanJauh` | Umpan jauh | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Umpan Lambung | `umpanLambung` | Umpan lambung | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola messi | Umpan Silang | `umpanSilang` | Umpan silang | `bola/gerak/messi.json` | main +7 cabang · belum disetujui |
| bola ronaldo | Giring | `giring` | Menggiring bola (membawa bola sendiri) | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Juggling | `juggling` | Menimang bola | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Kalah | `kalah` | Kalah, jongkok lemas | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Kecewa | `kecewa` | Kecewa | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Oper | `oper` | Oper pendek | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Protes | `protes` | Protes ke wasit | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Salto | `salto` | Tendangan salto | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Selamatkan | `selamatkan` | Kiper menyelamatkan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Selebrasi | `selebrasi` | Selebrasi gol | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Sundul | `sundul` | Menyundul bola | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Tangkap | `tangkap` | Kiper menangkap | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Tekel | `tekel` | Tekel meluncur | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Tendangan | `tendangan` | Menendang ke gawang | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Tepis Mistar | `tepisMistar` | Kiper menepis ke atas mistar | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Tepuk | `tepuk` | Bertepuk tangan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Terbang | `terbang` | Kiper terbang ke samping | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Terbang Bawah | `terbangBawah` | Kiper terbang rendah | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Terbang Tangkap | `terbangTangkap` | Kiper terbang lalu menangkap | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Terobosan | `terobosan` | Umpan terobosan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Tinju | `tinju` | Kiper meninju bola | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Umpan | `umpan` | Umpan | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Umpan Jauh | `umpanJauh` | Umpan jauh | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Umpan Lambung | `umpanLambung` | Umpan lambung | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| bola ronaldo | Umpan Silang | `umpanSilang` | Umpan silang | `bola/gerak/ronaldo.json` | main +7 cabang · disetujui user |
| harian | Aduk Kopi Duduk | `aduk_kopi_duduk` | Duduk di meja mengaduk kopi dengan sendok di tangan kanan (berulang 2 dtk) | `assets/gerak/harian/aduk_kopi_duduk.json` | cabang claude/gerak-harian |
| harian | Angkat Bahu | `angkat_bahu` | Berdiri: angkat bahu, telapak terbuka ke atas, kepala miring "ya begitulah" (2 dtk) | `assets/gerak/harian/angkat_bahu.json` | cabang claude/gerak-harian |
| harian | Buka Tas Periksa | `buka_tas_periksa` | Berdiri di meja: membuka tutup tas (f8–24), merogoh (f34–50), mengangkat isinya untuk diperiksa (f56–84) (5 d… | `assets/gerak/harian/buka_tas_periksa.json` | cabang claude/gerak-harian |
| harian | Cerita Gantung | `cerita_gantung` | Duduk bercerita dua tangan, condong berbisik, MENDADAK berhenti: telunjuk di bibir (f80–122) (6 dtk) | `assets/gerak/harian/cerita_gantung.json` | cabang claude/gerak-harian |
| harian | Duduk Angkat Tangan | `duduk_angkat_tangan` | Duduk: mengangkat tangan kanan tinggi ("angkat tangan di komentar"), sedikit melambai, lalu turun ke paha (4 … | `assets/gerak/harian/duduk_angkat_tangan.json` | cabang claude/gerak-harian |
| harian | Duduk Bercerita | `duduk_bercerita` | Teman duduk bercerita, kedua tangan bergerak bergantian (berulang 5 dtk) | `assets/gerak/harian/duduk_bercerita.json` | cabang claude/gerak-harian |
| harian | Duduk Dejavu | `duduk_dejavu` | Duduk terpaku menatap cangkir, lalu perlahan menengok ke sekeliling dengan heran (6 dtk) | `assets/gerak/harian/duduk_dejavu.json` | cabang claude/gerak-harian |
| harian | Duduk Gugup | `duduk_gugup` | Duduk di meja kafe: dua tangan memutar cangkir, melirik ke depan lalu menunduk, kaki bergoyang (berulang 4 dt… | `assets/gerak/harian/duduk_gugup.json` | cabang claude/gerak-harian |
| harian | Duduk Menoleh | `duduk_menoleh` | Duduk di kursi: tenang lalu menoleh tajam ke KIRI-nya (+X) seperti mendengar suara, ditahan (2,5 dtk) | `assets/gerak/harian/duduk_menoleh.json` | cabang claude/gerak-harian |
| harian | Duduk Tepi HP | `duduk_tepi_hp` | Duduk di tepi kasur/kursi rendah, HP di pangkuan, mengangguk mendengarkan (berulang 3 dtk) | `assets/gerak/harian/duduk_tepi_hp.json` | cabang claude/gerak-harian |
| harian | Duduk Tepi Mikir | `duduk_tepi_mikir` | Duduk di tepi kasur, tangan kanan ke dagu berpikir/menebak, HP di tangan kiri (4 dtk) | `assets/gerak/harian/duduk_tepi_mikir.json` | cabang claude/gerak-harian |
| harian | Duduk Terangguk | `duduk_terangguk` | Duduk di kursi (dudukan .48), lengan terlipat, kepala tertunduk tertidur lalu tersentak (loop 4 dtk) | `assets/gerak/harian/duduk_terangguk.json` | cabang claude/gerak-harian |
| harian | Duduk Tertawa | `duduk_tertawa` | Duduk: tertawa terbahak, badan berguncang, tangan kiri di perut, kanan menepuk paha (berulang 2 dtk) | `assets/gerak/harian/duduk_tertawa.json` | cabang claude/gerak-harian |
| harian | Duduk Topang Dagu | `duduk_topang_dagu` | Duduk di meja: bertopang dagu bosan membaca, kepala merosot pelan (berulang 5 dtk) | `assets/gerak/harian/duduk_topang_dagu.json` | cabang claude/gerak-harian |
| harian | Jabat Tangan | `jabat_tangan` | Jabat tangan: dipakai DUA tokoh berhadapan 1,05 m, telapak bertemu di garis tengah f15–54, dua ayunan (3 dtk) | `assets/gerak/harian/jabat_tangan.json` | cabang claude/gerak-harian |
| harian | Jalan Lihat HP | `jalan_lihat_hp` | Jalan santai sambil melihat HP di tangan kanan (siklus berulang) | `assets/gerak/harian/jalan_lihat_hp.json` | cabang claude/gerak-harian |
| harian | Kaget Tegak | `kaget_tegak` | Dari selonjor tersentak tegak, HP didekatkan ke wajah, menahan | `assets/gerak/harian/kaget_tegak.json` | cabang claude/gerak-harian |
| harian | Ketik Hidup Duduk | `ketik_hidup_duduk` | Duduk di meja: mengetik sambil membaca, berhenti menggulir touchpad, condong mengetik cepat, bersandar sediki… | `assets/gerak/harian/ketik_hidup_duduk.json` | cabang claude/gerak-harian |
| harian | Letakkan Cangkir | `letakkan_cangkir` | Pelayan membungkuk meletakkan cangkir di meja (turun f14–32, lepas f36), lalu tegak (3 dtk) | `assets/gerak/harian/letakkan_cangkir.json` | cabang claude/gerak-harian |
| harian | Menulis Pena | `menulis_pena` | Duduk di meja: menulis dengan pena bulu, sekali mencelup tinta (berulang 4 dtk) | `assets/gerak/harian/menulis_pena.json` | cabang claude/gerak-harian |
| harian | Minum Duduk | `minum_duduk` | Duduk di meja: tangan kanan meraih gelas di kanan, menyeruput, menaruh, kembali mengetik (3 dtk; gelas di tan… | `assets/gerak/harian/minum_duduk.json` | cabang claude/gerak-harian |
| harian | Rogoh Saku Duduk | `rogoh_saku_duduk` | Duduk di kursi: tersentak, merogoh saku kanan, melihat HP, menaruhnya di meja (5 dtk) | `assets/gerak/harian/rogoh_saku_duduk.json` | cabang claude/gerak-harian |
| harian | Rogoh Saku HP | `rogoh_saku_hp` | Berdiri: merogoh saku kanan, HP diangkat & dilihat (kosong), bahu turun, HP dimasukkan lagi (5 dtk) | `assets/gerak/harian/rogoh_saku_hp.json` | cabang claude/gerak-harian |
| harian | Selonjor Main HP | `selonjor_main_hp` | Duduk selonjor bersandar bantal di kasur, HP dua tangan, jempol menggulir (berulang 4 dtk) | `assets/gerak/harian/selonjor_main_hp.json` | cabang claude/gerak-harian |
| harian | Sodorkan Kartu | `sodorkan_kartu` | Menyodorkan kartu nama dengan dua tangan (f8–26), dilepas f50 (3 dtk) | `assets/gerak/harian/sodorkan_kartu.json` | cabang claude/gerak-harian |
| harian | Tarik Koper | `tarik_koper` | Jalan menarik koper beroda di belakang, tangan kanan di gagang (siklus berulang) | `assets/gerak/harian/tarik_koper.json` | cabang claude/gerak-harian |
| harian | Terima Kartu | `terima_kartu` | Menerima kartu dengan dua tangan (jepit f16), menatapnya (f34–70), mengangguk (f80–94) (4 dtk) | `assets/gerak/harian/terima_kartu.json` | cabang claude/gerak-harian |
| harian | Tidur Bersandar | `tidur_bersandar` | Tertidur bersandar bantal di kasur, napas pelan, kepala miring (loop 4 dtk) | `assets/gerak/harian/tidur_bersandar.json` | cabang claude/gerak-harian |
| orang di jalan | Jalan | `jalan` | Orang berjalan di jalan | `stadion/gerak-orang.json` | main +7 cabang · disetujui user (24-25 Des 2026) |
| orang di jalan | Naik Motor | `naikMotor` | Naik motor | `stadion/gerak-orang.json` | main +7 cabang · disetujui user (24-25 Des 2026) |
| penonton tribun | Bendera | `bendera` | Penonton mengibarkan bendera | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Berdiri Diam | `berdiriDiam` | Penonton berdiri diam | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Berdiri Tepuk | `berdiriTepuk` | Penonton berdiri bertepuk | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Duduk Diam | `dudukDiam` | Penonton duduk diam | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Duduk Kecewa | `dudukKecewa` | Penonton duduk kecewa | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Duduk Tepuk | `dudukTepuk` | Penonton duduk bertepuk | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Kecewa | `kecewa` | Kecewa | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Loncat | `loncat` | Penonton meloncat | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Sorak | `sorak` | Penonton bersorak | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| penonton tribun | Syal | `syal` | Penonton membentangkan syal | `npc/penonton.json` | main +7 cabang · disetujui user (24 Des 2026) |
| senjata (seri perang) | Angkat Bidik Tembak | `angkat-bidik-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Awas Sekeliling | `awas-sekeliling` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Baris Sandang | `baris-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Berdiri Bidik | `berdiri-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Berdiri Sandang | `berdiri-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Berdiri Siaga | `berdiri-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Berdiri Tembak | `berdiri-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Geser Bidik | `geser-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Jalan Sandang | `jalan-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Jongkok Bidik | `jongkok-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Jongkok Tembak | `jongkok-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Kuda Kuda Bidik | `kuda-kuda-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Kuda Kuda Tembak | `kuda-kuda-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Lari Berhenti Bidik | `lari-berhenti-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Lari Sandang | `lari-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Lari Siaga | `lari-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Lompat Rintangan Sandang | `lompat-rintangan-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Maju Tembak | `maju-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Mengendap Bidik | `mengendap-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Mengendap Siaga | `mengendap-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Merunduk Bidik | `merunduk-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Merunduk Siaga | `merunduk-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Mulai Lari Sandang | `mulai-lari-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Mundur Tembak | `mundur-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Patroli | `patroli` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Patroli Bidik | `patroli-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Pincang Siaga | `pincang-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Serbu Tembak Pinggul | `serbu-tembak-pinggul` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Sprint Sandang | `sprint-sandang` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Takut Siaga | `takut-siaga` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Tembak Cepat | `tembak-cepat` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Tembak Pinggul | `tembak-pinggul` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Tiarap Bidik | `tiarap-bidik` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| senjata (seri perang) | Tiarap Tembak | `tiarap-tembak` |  | `assets/gerak/senjata.json` | main +7 cabang · seri perang |
| tripo | Agree | `agree` | Mengangguk setuju | `assets/gerak/tripo/agree.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Cheer | `cheer` | Bersorak, tangan terangkat | `assets/gerak/tripo/cheer.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Clap | `clap` | Bertepuk tangan berdiri | `assets/gerak/tripo/clap.json` | main +7 cabang · dari library Tripo |
| tripo | Complain 01 | `complain_01` | Protes atau mengeluh, tangan terbuka | `assets/gerak/tripo/complain_01.json` | main +7 cabang · dari library Tripo |
| tripo | Defeat 02 | `defeat_02` | Kalah, badan lunglai | `assets/gerak/tripo/defeat_02.json` | main +7 cabang · dari library Tripo |
| tripo | Depressed | `depressed` | Tertunduk sedih | `assets/gerak/tripo/depressed.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Fold Arms | `fold_arms` | Berdiri melipat tangan di dada | `assets/gerak/tripo/fold_arms.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Football Catch | `football_catch` | Kiper menangkap bola | `assets/gerak/tripo/football_catch.json` | main +7 cabang · dari library Tripo |
| tripo | Football Pass | `football_pass` | Mengoper bola | `assets/gerak/tripo/football_pass.json` | main +7 cabang · dari library Tripo |
| tripo | Football Save | `football_save` | Kiper menyelamatkan bola | `assets/gerak/tripo/football_save.json` | main +7 cabang · dari library Tripo |
| tripo | Frustrated 01 | `frustrated_01` | Kesal, tangan ke kepala | `assets/gerak/tripo/frustrated_01.json` | main +7 cabang · dari library Tripo |
| tripo | Greet 01 | `greet_01` | Menyapa, melambai | `assets/gerak/tripo/greet_01.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Greet 02 | `greet_02` | Menyapa, mengangguk dan mengangkat tangan | `assets/gerak/tripo/greet_02.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Hug | `hug` | Memeluk | `assets/gerak/tripo/hug.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Idle | `idle` | Berdiri diam bernapas | `assets/gerak/tripo/idle.json` | main +7 cabang · dari library Tripo |
| tripo | Laugh 01 | `laugh_01` | Tertawa | `assets/gerak/tripo/laugh_01.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Laugh 02 | `laugh_02` | Tertawa terbahak | `assets/gerak/tripo/laugh_02.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Look Around | `look_around` | Melihat sekeliling | `assets/gerak/tripo/look_around.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Run | `run` | Berlari | `assets/gerak/tripo/run.json` | main +7 cabang · dari library Tripo |
| tripo | Sit | `sit` | Duduk | `assets/gerak/tripo/sit.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Standing Relax | `standing_relax` | Berdiri santai | `assets/gerak/tripo/standing_relax.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Turn | `turn` | Berbalik badan | `assets/gerak/tripo/turn.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Victory Celebration | `victory_celebration` | Merayakan kemenangan | `assets/gerak/tripo/victory_celebration.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Wait | `wait` | Menunggu, berdiri gelisah | `assets/gerak/tripo/wait.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Walk | `walk` | Berjalan | `assets/gerak/tripo/walk.json` | main +7 cabang · dari library Tripo |
| tripo | Warm UP | `warm_up` | Pemanasan | `assets/gerak/tripo/warm_up.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Wave Goodbye 01 | `wave_goodbye_01` | Melambai pamit | `assets/gerak/tripo/wave_goodbye_01.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| tripo | Wave Goodbye 02 | `wave_goodbye_02` | Melambai pamit, dua tangan | `assets/gerak/tripo/wave_goodbye_02.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| v3 | Baris | `baris` | Berdiri dalam barisan, tegap | `assets/gerak/v3/baris.json` | main +7 cabang · dari library seri perang |
| v3 | Jalan Gagah | `jalan-gagah` | Berjalan gagah | `assets/gerak/v3/jalan-gagah.json` | main +7 cabang · dari library seri perang |
| v3 | Jalan Mundur | `jalan-mundur` | Berjalan mundur | `assets/gerak/v3/jalan-mundur.json` | main +7 cabang · dari library seri perang |
| v3 | Jalan Samping | `jalan-samping` | Berjalan menyamping | `assets/gerak/v3/jalan-samping.json` | main +7 cabang · dari library seri perang |
| v3 | Jalan Takut | `jalan-takut` | Berjalan takut-takut | `assets/gerak/v3/jalan-takut.json` | main +7 cabang · dari library seri perang |
| v3 | Jalan Waspada | `jalan-waspada` | Berjalan waspada, badan merendah | `assets/gerak/v3/jalan-waspada.json` | main +7 cabang · dari library seri perang |
| v3 | Joging | `joging` | Joging pelan | `assets/gerak/v3/joging.json` | main +7 cabang · dari library seri perang |
| v3 | Kuda Kuda | `kuda-kuda` | Kuda-kuda, siap bergerak | `assets/gerak/v3/kuda-kuda.json` | main +7 cabang · dari library seri perang |
| v3 | Lari Berhenti | `lari-berhenti` | Berlari lalu berhenti mendadak | `assets/gerak/v3/lari-berhenti.json` | main +7 cabang · dari library seri perang |
| v3 | Lihat Sekeliling | `lihat-sekeliling` | Menoleh ke sekeliling | `assets/gerak/v3/lihat-sekeliling.json` | main +7 cabang · dari library seri perang |
| v3 | Lompat Rintangan | `lompat-rintangan` | Melompati rintangan | `assets/gerak/v3/lompat-rintangan.json` | main +7 cabang · dari library seri perang |
| v3 | Mengendap | `mengendap` | Berjalan mengendap | `assets/gerak/v3/mengendap.json` | main +7 cabang · dari library seri perang |
| v3 | Menunggu | `menunggu` | Menunggu | `assets/gerak/v3/menunggu.json` | main +7 cabang · dari library seri perang |
| v3 | Merunduk | `merunduk` | Merunduk | `assets/gerak/v3/merunduk.json` | main +7 cabang · dari library seri perang |
| v3 | Mulai Lari | `mulai-lari` | Mulai berlari dari diam | `assets/gerak/v3/mulai-lari.json` | main +7 cabang · dari library seri perang |
| v3 | Pincang | `pincang` | Berjalan pincang, cedera | `assets/gerak/v3/pincang.json` | main +7 cabang · dari library seri perang |
| v3 | Sprint | `sprint` | Lari cepat | `assets/gerak/v3/sprint.json` | main +7 cabang · dari library seri perang |

## Tokoh

Gambar: [pemain.jpg](../bola/tokoh/pemain.jpg)

566 tokoh, letak `bola/tokoh/pemain/<kunci>.glb`. Klub dari `bola/pindah.js`.

- **AC Milan** (8): Adrien Rabiot, Christian Pulisic, Goncalo Ramos, Luka Modric, Mike Maignan, Pervis Estupinan, Strahinja Pavlovic, Yunus Musah
- **Ajax** (1): Maarten Paes
- **Arsenal** (17): Bruno Guimaraes, Bukayo Saka, David Raya, Declan Rice, Eberechi Eze, Ezri Konsa, Gabriel Magalhaes, Jurrien Timber, Kai Havertz, Martin Odegaard, Martin Zubimendi, Mikel Merino, Noni Madueke, Piero Hincapie, Riccardo Calafiori, Viktor Gyokeres, William Saliba
- **Aston Villa** (10): Aaron Wan Bissaka, Alejandro Garnacho, Amadou Onana, Johan Manzambi, John Mcginn, Leon Goretzka, Matty Cash, Nicolas Jackson, Victor Lindelof, Zion Suzuki
- **Atletico Madrid** (11): Ademola Lookman, Alejandro Grimaldo, Alexander Sorloth, Cristian Romero, David Hancko, Jan Oblak, Jonathan David, Julian Alvarez, Lee Kang IN, Morten Hjulmand, Robin LE Normand
- **Barcelona** (15): Andreas Christensen, Anthony Gordon, Dani Olmo, Fermin Lopez, Frenkie DE Jong, Gavi, Joan Garcia, Joao Cancelo, Jules Kounde, Karim Adeyemi, Lamine Yamal, Pau Cubarsi, Pedri, Raphinha, Rodri
- **Bayern Munich** (13): Aleksandar Pavlovic, Alphonso Davies, Dayot Upamecano, Harry Kane, Hiroki Ito, Jamal Musiala, Jonathan Tah, Joshua Kimmich, Kim Min Jae, Konrad Laimer, Luis Diaz, Michael Olise, Serge Gnabry
- **Borussia Dortmund** (6): Gregor Kobel, Marcel Sabitzer, Nico Schlotterbeck, Ramy Bensebaini, Serhou Guirassy, Waldemar Anton
- **Borussia Monchengladbach** (1): Kevin Diks
- **Bournemouth** (3): Antonio Silva, Justin Kluivert, Tyler Adams
- **Brentford** (4): Caoimhin Kelleher, Kristoffer Ajer, Mikkel Damsgaard, Nathan Collins
- **Brighton** (6): Bart Verbruggen, Evan Ferguson, Ferdi Kadioglu, Kaoru Mitoma, Luka Vuskovic, Yasin Ayari
- **Buriram United** (1): Sandy Walsh
- **Chelsea** (8): Cole Palmer, Emiliano Martinez, Estevao, Joao Pedro, Moises Caicedo, Morgan Rogers, Pedro Neto, Reece James
- **Crystal Palace** (7): Chris Richards, Daichi Kamada, Dario Osorio, Dean Henderson, Ismaila Sarr, Jefferson Lerma, Takehiro Tomiyasu
- **Dewa United** (3): Egy Maulana Vikri, Ivar Jenner, Rafael Struick
- **Everton** (3): Brennan Johnson, Jack Grealish, Jordan Pickford
- **Fortuna Sittard** (2): Justin Hubner, Ole Romeny
- **Fulham** (7): Alex Iwobi, Antonee Robinson, Calvin Bassey, Joachim Andersen, Oscar Bobb, Sander Berge, Timothy Castagne
- **Go Ahead Eagles** (1): Dean James
- **Heerenveen** (1): Mees Hilgers
- **Inter Milan** (10): Alessandro Bastoni, Federico Dimarco, Hakan Calhanoglu, John Stones, Lautaro Martinez, Manuel Akanji, Marcus Thuram, Nicolo Barella, Petar Sucic, Piotr Zielinski
- **Java United** (2): Yakob Sayuri, Yance Sayuri
- **Juventus** (8): Francisco Conceicao, Kenan Yildiz, Manuel Locatelli, Nick Woltemade, Pape Matar Sarr, Randal Kolo Muani, Teun Koopmeiners, Weston Mckennie
- **Lain-lain (timnas / tanpa klub)** (287): Aaron Hickey, Abdukodir Khusanov, Adam Smith, Adam Wharton, Adrien Truffert, Ainsley Maitland Niles, Aladji Bamba, Alejandro Balde, Aleksandar Stankovic, Alex Baena, Alex Scott, Alexander Meyer, Alexis Saelemaekers, Alphadjo Cisse, Alvaro Carreras, Amar Dedic, Amine Adli, Anan Khalaili, Andrea Cambiaso, Ange Yoan Bonny, Antoni Milambo, Antonin Kinsky, Archie Gray, Ardon Jashari, Arnaud Kalimuendo, Axel Disasi, Ayyoub Bouaddi, Bafode Diakite, Bara Sapoko Ndiaye, Bazoumana Toure, Ben Chilwell, Ben Gannon Doak, Ben White, Benjamin Lecomte, Benjamin Pavard, Bernd Leno, Boubacar Kamara, Braiden Graham, Callum Hudson Odoi, Callum Wilson, Carlos Augusto, Carney Chukwuemeka, Chadi Riad, Charalampos Kostoulas, Charly Alcaraz, Cheick Doucoure, Chema Andres, Chris Wood, Christian Norgaard, Claudio Echeverri, Conor Bradley, Conor Gallagher, Costinha, Cristhian Mosquera, Curtis Jones, Dan Burn, Dango Ouattara, Dani Martinez, Daniel Svensson, Danny Welbeck, David Affengruber, David Brooks, Davide Bartesaghi, Destiny Udogie, Diego Gomez, Diego Moreira, Djed Spence, Djordje Petrovic, Dominic Solanke, Douglas Luiz, Eddie Nketiah, Edon Zhegrova, EL Hadji Malick Diouf, Emile Smith Rowe, Emiliano Buendia, Emmanuel Emegha, Emre Can, Eric Garcia, Ethan Nwaneri, Evanilson, Fabian Ruiz, Fabian Schar, Fabio Carvalho, Fabio Silva, Federico Gatti, Felix Nmecha, Fikayo Tomori, Filippo Mane, Filippo Terracciano, Francesco Camarda, Gabriel Jesus, Georginio Rutter, Geovany Quenda, Gerard Martin, Geronimo Rulli, Giannis Konstantelias, Giovanni Leoni, Giuliano Simeone, Gleison Bremer, Gonzalo Garcia, Guglielmo Vicario, Hakon Valdimarsson, Harrison Armstrong, Harrison Reed, Harry Maguire, Harvey Barnes, Hayden Hackney, Henrikh Mkhitaryan, Hugo Larsson, Ian Maatsen, Ibrahim Mbaye, Ibrahim Sangare, Igor Jesus, Igor Thiago, Ismael Saibari, Ivan Provedel, Jack Hinshelwood, Jacob Murphy, Jacob Ramsey, Jaidon Anthony, Jair Cunha, Jake Obrien, James Garner, James Hill, James Maddison, James Mcatee, James Tarkowski, Jamie Gittens, Jan Paul Van Hecke, Jaouen Hadjam, Jarrad Branthwaite, Jason Steele, Jaydee Canvot, Jean Philippe Mateta, Jeremy Jacquet, Jhon Lucumi, Joane Gadou, Joao Gomes, Jobe Bellingham, Joe Gomez, Joe Willock, Joelinton, Joey Veerman, John Victor, Johnny Cardoso, Jonas Urbig, Jordan Henderson, Jordi Amat, Jorge Cuenca, Jorgen Strand Larsen, Jorrel Hato, Josep Martinez, Josh King, Joshua Zirkzee, Josip Stanisic, Juan David Cabal, Juan Musso, Juanlu Sanchez, Julian Araujo, Julian Ryerson, Julio Soler, Junior Kroupi, Kamil Grabara, Karl Darlow, Keane Lewis Potter, Kenny Tete, Kepa Arrizabalaga, Kevin, Kevin Schade, Khephren Thuram, Kiernan Dewsbury Hall, Koke, Koni DE Winter, Konstantinos Karetsas, Lennart Karl, Leny Yoro, Levi Colwill, Lewis Cook, Lewis Dunk, Lewis Hall, Lewis Miley, Liam Delap, Lloyd Kelly, Luca Netz, Luca Reggiani, Luis Henrique, Lukas Hornicek, Luke Shaw, Malick Thiaw, Malo Gusto, Mamadou Sangare, Manuel Neuer, Marc Bernal, Marc Pubill, Marco Bizot, Marco Palestra, Marcos Llorente, Marcos Senesi, Marcus Tavernier, Mario Gila, Mark Travers, Martin Dubravka, Mason Mount, Mateus Fernandes, Mathias Jensen, Mathis Albert, Matias Fernandez Pardo, Mats Wieffer, Matt Oriley, Matteo Gabbia, Matteo Ruggeri, Matz Sels, Maxence Lacroix, Maxim DE Cuyper, Maximilian Beier, Merlin Rohl, Michael Kayode, Michael Keane, Michele Di Gregorio, Mike Penders, Morgan Gibbs White, Murillo, Myles Lewis Skelly, Nathaniel Brown, Neco Williams, Nick Pope, Nico Gonzalez, Nicolas Dominguez, Nicolas Gonzalez, Obed Vargas, Ola Aina, Olivier Boscagli, Omari Hutchinson, Oscar Mingueza, Pablo Barrios, Pascal Gross, Pascal Struijk, Patrick Dorgu, Pau Torres, Pierre Kalulu, Pietro Terracciano, Pio Esposito, Quinten Timber, Rayan, Rico Henry, Rico Lewis, Rodrigo Mendoza, Rodrigo Muniz, Romeo Lavia, Ross Barkley, Ruben Loftus Cheek, Ryan Christie, Ryan Sessegnon, Ryan Yates, Sacha Boey, Senne Lammens, Sepp Van Den Berg, Shea Charles, Sven Botman, Tammy Abraham, Taylor Harwood Bellis, Thierno Barry, Tom Bischof, Tom Cairney, Tom King, Tosin Adarabioyo, Tyler Dibling, Tyrick Mitchell, Tyrique George, Tyrone Mings, Valentin Barco, Victor Munoz, Vitalii Mykolenko, Vitaly Janelt, Vitor Reis, Walter Benitez, Wesley Fofana, William Osula, Wojciech Szczesny, Xaver Schlager, Xavi Espart, Yan Diomande, Yankuba Minteh, Yann Bisseck, Yehor Yarmoliuk, Yeremy Pino, Zeki Celik
- **Lille** (1): Calvin Verdonk
- **Liverpool** (17): Alexander Isak, Alexis Mac Allister, Alisson Becker, Bradley Barcola, Cody Gakpo, Dominik Szoboszlai, Federico Chiesa, Florian Wirtz, Giorgi Mamardashvili, Hugo Ekitike, Jeremie Frimpong, Kostas Tsimikas, Milos Kerkez, Ronald Araujo, Ryan Gravenberch, Virgil Van Dijk, Wataru Endo
- **Manchester City** (16): Antoine Semenyo, Elliot Anderson, Enzo Fernandez, Erling Haaland, Gianluigi Donnarumma, Iliman Ndiaye, Jeremy Doku, Josko Gvardiol, Marc Guehi, Mateo Kovacic, Matheus Nunes, Nico O Reilly, Phil Foden, Rayan Ait Nouri, Rayan Cherki, Ruben Dias
- **Manchester United** (14): Amad Diallo, Benjamin Sesko, Bruno Fernandes, Bryan Mbeumo, Carlos Baleba, Diogo Dalot, Kobbie Mainoo, Lisandro Martinez, Manuel Ugarte, Marcus Rashford, Matheus Cunha, Matthijs DE Ligt, Noussair Mazraoui, Youri Tielemans
- **Newcastle United** (3): Anthony Elanga, Tino Livramento, Yoane Wissa
- **Nottingham Forest** (4): Dan Ndoye, Daniel Munoz, Nikola Milenkovic, Ousmane Diomande
- **Pahatan khusus** (2): Messi (pahatan khusus), Ronaldo (pahatan khusus)
- **Paris Saint-Germain** (10): Achraf Hakimi, Desire Doue, Joao Neves, Khvicha Kvaratskhelia, Lucas Chevalier, Marquinhos, Nuno Mendes, Ousmane Dembele, Vitinha, Willian Pacho
- **Pelatih** (23): Alvaro Arbeloa, Andoni Iraola, Cristian Chivu, David Moyes, Diego Simeone, Enzo Maresca, Fabian Hurzeler, Hansi Flick, Jose Mourinho, Keith Andrews, Luciano Spalletti, Marco Rose, Matthias Jaissle, Mauricio Pochettino, Mikel Arteta, Niko Kovac, Oliver Glasner, Roberto DE Zerbi, Ruben Amorim, Thomas Frank, Unai Emery, Vincent Kompany, Xabi Alonso
- **Persib Bandung** (2): Ragnar Oratmangoen, Thom Haye
- **Persija Jakarta** (4): Marselino Ferdinan, Pratama Arhan, Rizky Ridho, Witan Sulaeman
- **Port FC** (1): Asnawi Mangkualam
- **Rayo Vallecano** (1): Emil Audero
- **Real Madrid** (20): Andriy Lunin, Antonio Rudiger, Arda Guler, Aurelien Tchouameni, Bernardo Silva, Brahim Diaz, Dean Huijsen, Denzel Dumfries, Eder Militao, Eduardo Camavinga, Endrick, Federico Valverde, Ibrahima Konate, Jude Bellingham, Kylian Mbappe, Marc Cucurella, Rodrygo, Thibaut Courtois, Trent Alexander Arnold, Vinicius Junior
- **Sassuolo** (1): Jay Idzes
- **Tottenham Hotspur** (11): Andy Robertson, Dejan Kulusevski, Lucas Bergvall, Micky Van DE Ven, Mohammed Kudus, Omar Marmoush, Pedro Porro, Rodrigo Bentancur, Sandro Tonali, Savinho, Xavi Simons
- **Willem II** (1): Nathan Tjoe A ON

## Orang karangan (NPC, keluarga, warga, pemain karangan)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| adegan | Anggota sidang kanan | `SIDANG-kanan` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Anggota sidang kiri | `SIDANG-kiri` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Fotografer a | `KURSI-foto-a` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Fotografer b | `KURSI-foto-b` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Fotografer c | `KURSI-foto-c` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Fotografer d | `KURSI-foto-d` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Hull Bek A | `HULL-bek-a` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| adegan | Hull Bek B | `HULL-bek-b` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| adegan | Hull Depan | `HULL-depan` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| adegan | Hull Kiper | `HULL-kiper` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| adegan | Hull Sayap | `HULL-sayap` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| adegan | Hull Tengah | `HULL-tengah` |  | `adegan/orang-hull.json` | cabang claude/aset-short, claude/film-short |
| adegan | Ketua sidang | `SIDANG-ketua` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Orang di pintu | `KANTOR-telepon` |  | `adegan/orang-kontrak.json` | cabang claude/aset-short, claude/film-short |
| adegan | Paris Baru A | `PARIS-baru-a` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| adegan | Paris Baru B | `PARIS-baru-b` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| adegan | Paris Baru C | `PARIS-baru-c` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| adegan | Paris Mauricio | `PARIS-mauricio` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| adegan | Paris Mikel@remaja | `PARIS-mikel@remaja` |  | `adegan/orang-paris.json` | cabang claude/aset-short, claude/film-short |
| adegan | Pelatih (karikatur Fernando Santos) | `KURSI-pelatih` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Pelayan sarapan | `HOTEL-pelayan` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| adegan | Pendukung berkumis | `KURSI-dukung-c` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Pendukung bertopi | `KURSI-dukung-a` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Pendukung putri | `KURSI-dukung-b` |  | `adegan/orang-kursi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Pengacara klub a | `SIDANG-bela-a` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Pengacara klub b | `SIDANG-bela-b` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Pengacara kontrak | `KANTOR-pengacara` |  | `adegan/orang-kontrak.json` | cabang claude/aset-short, claude/film-short |
| adegan | Pengacara liga a | `SIDANG-liga-a` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Pengacara liga b | `SIDANG-liga-b` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Petugas sidang | `SIDANG-petugas` |  | `adegan/orang-short.json` | cabang claude/aset-short, claude/film-short |
| adegan | Porter | `HOTEL-porter` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| adegan | Resepsionis | `HOTEL-resepsionis` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| adegan | Ronaldo sesudah tumbuh | `AKADEMI-ronaldo-besar` |  | `adegan/orang-akademi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Ronaldo umur 11 di akademi | `AKADEMI-ronaldo-kecil` |  | `adegan/orang-akademi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Staf klub | `KANTOR-staf` |  | `adegan/orang-kontrak.json` | cabang claude/aset-short, claude/film-short |
| adegan | Tamu berpayung | `HOTEL-payung` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| adegan | Tamu membaca koran | `HOTEL-koran` |  | `adegan/orang-hotel.json` | cabang claude/aset-short, claude/film-short |
| adegan | Teman berambut keriting | `AKADEMI-teman-b` |  | `adegan/orang-akademi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| adegan | Teman berambut pirang | `AKADEMI-teman-a` |  | `adegan/orang-akademi.json` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| latar | Anak di bukit | `BRASIL-anak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak di bukit 2 | `BRASIL-anak2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak di gang bata | `INGGRIS-anak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak di gang bata 2 | `INGGRIS-anak2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak di pantai | `SENEGAL-anak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak di pantai 2 | `SENEGAL-anak2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak di pantai 3 | `SENEGAL-anak3` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak putri di bukit | `BRASIL-putri` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Anak putri di gang bata | `INGGRIS-putri` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Bapak di gang bata | `INGGRIS-bapak` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Ibu di bukit | `BRASIL-ibu` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Ibu di pantai | `SENEGAL-ibu` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Kakek di pantai | `SENEGAL-kakek` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Messi kecil | `MESSI-kampung` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Messi kecil di klub pertama | `MESSI-klub` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Nenek | `ROSARIO-nenek` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Teman di Rosario | `ROSARIO-teman` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| latar | Teman di Rosario 2 | `ROSARIO-teman2` |  | `latar/orang-kampung.json` | main +7 cabang · disetujui user (25 Des 2026) |
| npc | Anak bersepeda | `NPC-anak-sepeda` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Anak gawang | `NPC-anak-gawang` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Anak gawang putri | `NPC-anak-gawang-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Anak kampung | `NPC-anak` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Anak kampung putri | `NPC-anak-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Asisten pelatih | `NPC-asisten-pelatih` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Bapak kampung | `NPC-bapak` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Fotografer | `NPC-fotografer` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Hakim garis | `NPC-hakim-garis` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Ibu kampung | `NPC-ibu` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Juru kamera | `NPC-juru-kamera` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Kakek | `NPC-kakek` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Komentator | `NPC-komentator` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Komentator putri | `NPC-komentator-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Nenek | `NPC-nenek` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Pelatih | `NPC-pelatih` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Penjaga warung | `NPC-penjaga-warung` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Petugas keamanan | `NPC-keamanan` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Petugas keamanan putri | `NPC-keamanan-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Suporter | `NPC-suporter` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Suporter putri | `NPC-suporter-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Tim medis | `NPC-medis` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Tim medis putri | `NPC-medis-putri` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Wartawan | `NPC-wartawan` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Wasit | `NPC-wasit` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| npc | Wasit cadangan | `NPC-wasit-cadangan` |  | `npc/npc.json` | main +7 cabang · disetujui user (24 Des 2026) |
| tempat | Bapak | `KELUARGA-bapak` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Dokter | `DOKTER` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Guru | `GURU` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Ibu | `KELUARGA-ibu` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Kakak laki-laki | `KELUARGA-kakak-putra` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Kakak perempuan | `KELUARGA-kakak-putri` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Ronaldo kecil di kampung | `RONALDO-kampung` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Ronaldo kecil di klub pertama | `RONALDO-klub` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Ronaldo remaja di akademi | `RONALDO-asrama` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |
| tempat | Ronaldo remaja sehari-hari | `RONALDO-sekolah` |  | `tempat/orang-ronaldo.json` | main +7 cabang · disetujui sementara (25 Des 2026) |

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

## Efek (VFX)

Gambar: [pratinjau-efek.jpg](../vfx/pratinjau-efek.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Angin puting beliung | `beliung` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Asap suar | `asapSuar` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Aura semangat | `aura` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Awan murung | `awanMurung` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bayangan tertinggal | `bayangan` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Benturan | `benturan` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola air | `jejakAir` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola api | `jejakApi` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola bayangan | `jejakGelap` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola bor | `spiralBor` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola es | `jejakEs` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola kembar | `bolaHantu` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Bola petir | `jejakPetir` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cahaya di belakang tokoh | `sinarPenting` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Cipratan air | `cipratanAir` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dapat ide | `lampuIde` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Debu lari | `debuLari` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Debu tanah | `debuTanah` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Detak jantung | `detak` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Garis kecepatan | `garisLari` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Hati | `hati` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Hentakan mendarat | `cincinDarat` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Hujan bintang emas | `bintangTurun` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jaring bergetar | `jaringMeledak` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jejak angin | `jejakAngin` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jejak daun | `jejakDaun` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Jejak pelangi | `jejakPelangi` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kaget | `seru` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kembang api | `kembangApi` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kilat kamera penonton | `kilatKamera` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kilau kece | `kilau` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Konfeti | `konfeti` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kristal es | `kristalEs` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Kubah pelindung | `perisai` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ledakan | `ledakan` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lingkaran tenaga | `lingkaranTenaga` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lubang hitam | `lubangHitam` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Marah berasap | `marah` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meriam kertas | `meriamKertas` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ombak besar | `ombak` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Percikan seluncur | `seretan` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pita kertas | `pitaKertas` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Pusing | `pusing` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rumput muncrat | `rumputMuncrat` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sambaran petir | `petirSambar` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Semburan api | `semburApi` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sorot lampu | `sorotLampu` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tanah retak | `retakTanah` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tatapan berapi | `mataMenyala` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tebasan bulan sabit | `bulanSabit` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tebasan kaki | `jejakKaki` |  | `vfx/efek.js` | main +7 cabang · disetujui user (25 Des 2026) |

## Jurus

Gambar: [pratinjau-jurus.jpg](../vfx/pratinjau-jurus.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Bamboo Wall | `rumpunBambu` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Banana Tornado | `pisangTopan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Black Hole | `lubangHitam` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Blazing Comet | `komet` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Brick Fortress | `bentengBata` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Burning Spirit | `semangatMembara` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Champion Aura | `auraJuara` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Crescent Kick | `bulanSabit` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Diving Eagle | `elangMenyambar` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Dragon vs Fortress | `nagaLawanBenteng` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Eagle Pass | `umpanElang` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Earthquake | `gempaBumi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Falling Leaf | `daunGugur` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Fire Dragon | `nagaApi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Fire Tackle | `tekelApi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ghost Ball | `bolaKembar` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Giant Palm | `telapakRaksasa` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Golden Drill | `borEmas` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Ice Spear | `tombakEs` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Instant Freeze | `bekuSeketika` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lightning Dribble | `gocekKilat` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Lightning Keeper | `kilatPenjaga` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meteor Header | `sundulanMeteor` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Meteor Punch | `tinjuMeteor` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Monster Wave | `ombakSelatan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Quake Tackle | `tekelGempa` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Rainbow Pass | `umpanPelangi` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Shadow Dribble | `gocekBayangan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Shield Dome | `kubahPelindung` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Spider Web | `jaringLaba` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Star Juggle | `jugglingBintang` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Sunset Rainbow | `pelangiSore` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Thousand Hands | `seribuTangan` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Thunder vs Palm | `petirLawanTelapak` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Thunderbolt | `halilintar` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tidal Barrier | `ombakPenghalang` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Tiger Bite | `terkamanHarimau` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Time Stop | `waktuBerhenti` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Vortex Pull | `pusaranPenyedot` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |
| Whirlwind Dribble | `gocekAngin` |  | `vfx/jurus.js` | main +7 cabang · disetujui user (25 Des 2026) |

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

## Kain dan benda ikut angin

Gambar: [bendera-dan-badan.jpg](../angin/pratinjau/bendera-dan-badan.jpg)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Kain ikut angin: Kampung Gawang Bambu | `kampung-gawang-bambu` | YTAngin.benda(..., 'kampung-gawang-bambu') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Kampung Jemuran | `kampung-jemuran` | YTAngin.benda(..., 'kampung-jemuran') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Kampung Pohon Kelapa | `kampung-pohon-kelapa` | YTAngin.benda(..., 'kampung-pohon-kelapa') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Kampung Pohon Pisang | `kampung-pohon-pisang` | YTAngin.benda(..., 'kampung-pohon-pisang') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Kampung Tembok Gang | `kampung-tembok-gang` | YTAngin.benda(..., 'kampung-tembok-gang') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Kampung Warung | `kampung-warung` | YTAngin.benda(..., 'kampung-warung') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Lapangan Bendera Sudut | `lapangan-bendera-sudut` | YTAngin.benda(..., 'lapangan-bendera-sudut') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Orang Bendera Garis | `orang-bendera-garis` | YTAngin.benda(..., 'orang-bendera-garis') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Orang Peluit | `orang-peluit` | YTAngin.benda(..., 'orang-peluit') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Penonton Bendera | `penonton-bendera` | YTAngin.benda(..., 'penonton-bendera') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Penonton Spanduk | `penonton-spanduk` | YTAngin.benda(..., 'penonton-spanduk') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Penonton Syal | `penonton-syal` | YTAngin.benda(..., 'penonton-syal') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Piala Medali | `piala-medali` | YTAngin.benda(..., 'piala-medali') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Piala Medali Leher | `piala-medali-leher` | YTAngin.benda(..., 'piala-medali-leher') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |
| Kain ikut angin: Ruang Tanaman | `ruang-tanaman` | YTAngin.benda(..., 'ruang-tanaman') | `angin/angin.js` | main +7 cabang · disetujui sementara (25 Des 2026) |

## Alat adegan

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Aktor: satu tokoh yang berakting. Pose dan gerak yang sudah ada dicampur halus, lalu dita… | `aktor.js` |  | `adegan/aktor.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Alat bersama adegan lapangan (dipindah dari uji-endrick.js supaya dipakai beberapa cerita… | `alat-laga.js` |  | `adegan/alat-laga.js` | cabang claude/aset-short |
| Benda bergerak untuk short Haaland dan Pochettino. Rancangan sendiri, tanpa logo dan mere… | `benda-short.js` |  | `adegan/benda-short.js` | cabang claude/aset-short, claude/film-short |
| Benda untuk bagian Paris 2001 short Pochettino (menambah YTBendaShort dari adegan/benda-s… | `benda-paris.js` |  | `adegan/benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Bidikan yang sudah bergerak, tegak 9:16, disimpan sebagai lembar gambar untuk pratinjau H… | `film.cjs` |  | `adegan/film.cjs` | cabang claude/film-short |
| Cek Kata PY | `cek-kata.py` |  | `adegan/cek-kata.py` | cabang claude/film-short |
| Cetakan sudut kamera, diukur dari gambar diam dua video FDOR (25 Des 2026). Isinya angka … | `bingkai.js` |  | `adegan/bingkai.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Ciri muka orang karangan + seragam Hull dari bola/klub.js → satu resep lengkap (dipakai r… | `resep-hull.js` |  | `adegan/resep-hull.js` | cabang claude/aset-short, claude/film-short |
| Dua ruang baru untuk short Endrick: 'lorong-pers' (mixed zone sesudah laga) dan 'ruang-pe… | `tempat-endrick.js` |  | `adegan/tempat-endrick.js` | cabang claude/aset-short |
| Duduk sungguhan untuk tokoh berkaki pendek: pantat menempel di dudukan, paha rebah ke dep… | `duduk.js` |  | `adegan/duduk.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Gabung PY | `gabung.py` |  | `adegan/gabung.py` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Gambar kasar untuk papan cerita, tegak 9:16. Belum adegan jadi: hanya menata ulang kamera… | `papan.cjs` |  | `adegan/papan.cjs` | cabang claude/film-short |
| Lensa film: fokus buram (depan dan belakang), celah menggelap, warna suasana, tepi gelap,… | `lensa.js` |  | `adegan/lensa.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Meracik pemain Hull karangan (adegan/orang-hull.json) → dist/adegan/short/HULL-*.glb. Pak… | `racik-hull.cjs` |  | `adegan/racik-hull.cjs` | cabang claude/aset-short, claude/film-short |
| Meracik tokoh tahun 2001 (adegan/orang-paris.json) → dist/adegan/short/PARIS-*.glb. Pakai… | `racik-paris.cjs` |  | `adegan/racik-paris.cjs` | cabang claude/aset-short, claude/film-short |
| Merender adegan uji. Gambar diam: node adegan/render.cjs lembar keluar.jpg his 0.5,2,4 [l… | `render.cjs` |  | `adegan/render.cjs` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Orkes PY | `orkes.py` |  | `adegan/orkes.py` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Panggung adegan: tempat (YTTempat) + aktor + lensa + cahaya per bidikan. | `panggung.js` |  | `adegan/panggung.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Papan Halaman PY | `papan-halaman.py` |  | `adegan/papan-halaman.py` | cabang claude/film-short |
| Pelatih Jas PY | `pelatih-jas.py` |  | `adegan/pelatih-jas.py` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Pintu besi yang bisa menutup, terkunci, dan membuka, dengan cahaya di baliknya + lorongny… | `pintu-endrick.js` |  | `adegan/pintu-endrick.js` | cabang claude/aset-short |
| Potret benda short (adegan/benda-short.js) dari beberapa arah. | `potret-benda.cjs` |  | `adegan/potret-benda.cjs` | cabang claude/aset-short, claude/film-short |
| Pratinjau PY | `pratinjau.py` |  | `adegan/pratinjau.py` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Racik Dulu PY | `racik-dulu.py` |  | `adegan/racik-dulu.py` | cabang claude/aset-short, claude/film-short |
| Sketsa papan cerita Haaland untuk bidikan yang adegannya BELUM ada (terowongan, kursi gan… | `papan-haaland.js` |  | `adegan/papan-haaland.js` | cabang claude/film-short |
| Skor PY | `skor.py` |  | `adegan/skor.py` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Stadion lengkap (lapangan, tribun, penonton bergerak, layar) sebagai tempat di mesin adeg… | `stadion-adegan.js` |  | `adegan/stadion-adegan.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Suara Short PY | `suara-short.py` |  | `adegan/suara-short.py` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Tanah becek, jejak, genangan yang memantul, dan air mengalir. Alat baru untuk short (perm… | `alam-short.js` |  | `adegan/alam-short.js` | cabang claude/aset-short, claude/film-short |
| Tangan: menaruh telapak di titik tertentu, melipat jari, meluruskan jari. Dipakai semua a… | `tangan.js` |  | `adegan/tangan.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Tempat bagian Paris 2001 short Pochettino. Rancangan sendiri: hotelnya karangan (nama dan… | `tempat-paris.js` |  | `adegan/tempat-paris.js` | cabang claude/aset-short, claude/film-short |
| Tempat untuk short Haaland dan Pochettino (gaya latar/). Rancangan sendiri: tanpa lambang… | `tempat-short.js` |  | `adegan/tempat-short.js` | cabang claude/aset-short, claude/film-short |
| Udara yang terlihat bergerak: kelopak bunga, daun kecil, dan debu yang terbawa angin mele… | `udara.js` |  | `adegan/udara.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Ukur tembus di seluruh lama adegan tanpa menggambar: orang lawan orang, bola lawan orang,… | `cek-tabrak.js` |  | `adegan/cek-tabrak.js` | cabang claude/aset-short, claude/film-short |

## Adegan contoh (uji)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| 45 detik pertama "Who Took Ronaldo's Seat?" (usulan keempat di NASKAH-KURSI.md, naskahnya… | `uji-kursi.js` |  | `adegan/uji-kursi.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Adegan luar lapangan short Haaland (NASKAH-HAALAND.md versi 4): terowongan (L 13), layar … | `uji-kontrak.js` |  | `adegan/uji-kontrak.js` | cabang claude/aset-short, claude/film-short |
| Adegan pertandingan short Haaland (NASKAH-HAALAND.md versi 4, baris P, L "two goals", dan… | `uji-hull.js` |  | `adegan/uji-hull.js` | cabang claude/aset-short, claude/film-short |
| Aset baru short Endrick "Locked Door" (NASKAH-ENDRICK.md): pintu besi (P, L 41, S, E) dan… | `uji-endrick.js` |  | `adegan/uji-endrick.js` | cabang claude/aset-short |
| Cerita kursi gaya HIS: orang, tempat, dan kejadiannya dari uji-kursi.js; yang berbeda car… | `uji-kursi-his.js` |  | `adegan/uji-kursi-his.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Contoh kecil: bekas pijakan, pantulan genangan, dan air mengalir (adegan/alam-short.js). … | `uji-alam.js` |  | `adegan/uji-alam.js` | cabang claude/aset-short, claude/film-short |
| Contoh ruang sidang dengan orangnya (bidikan 2, 3, dan 7 di NASKAH-HAALAND.md). Untuk pot… | `uji-sidang.js` |  | `adegan/uji-sidang.js` | cabang claude/aset-short, claude/film-short |
| Lembar periksa benda Paris: kunci (jatuh), payung, koper, tas, koran, sarapan. TAMBAH=ade… | `uji-benda-paris.js` |  | `adegan/uji-benda-paris.js` | cabang claude/aset-short, claude/film-short |
| Paris 2001 untuk short Pochettino (NASKAH-POCHETTINO.md versi 4): kunci kamar (U 8), rese… | `uji-paris.js` |  | `adegan/uji-paris.js` | cabang claude/aset-short, claude/film-short |
| Sisa adegan short Endrick (NASKAH-ENDRICK.md): bangku cadangan (U), umpan silang + sundul… | `uji-endrick2.js` |  | `adegan/uji-endrick2.js` | cabang claude/aset-short |
| Tiga aset sisa short Haaland (PAPAN-HAALAND.md no. 5, 7, 21): loker kosong, tangan petuga… | `uji-sisa.js` |  | `adegan/uji-sisa.js` | cabang claude/aset-short |
| Uji gaya FDOR ke-2, "terlalu kecil": tanpa kata, sudut kamera dihitung dari cetakan teruk… | `uji-kecil.js` |  | `adegan/uji-kecil.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Uji gaya FDOR ke-3, "bangku": konfliknya langsung di detik pertama dan tokohnya sudah ter… | `uji-bangku.js` |  | `adegan/uji-bangku.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
| Uji gaya HIS, "melambai" (21 detik): narator, kamera yang terus bergerak, dan dunia yang … | `uji-his.js` |  | `adegan/uji-his.js` | cabang claude/aset-short, claude/bola-interior, claude/film-short |
