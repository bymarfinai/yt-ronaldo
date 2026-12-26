# YT Bola: baca ini dulu

Repo cerita bola 3D, dipindah dari `YT-Perang/bola/` (24 Des 2026, permintaan user). Berlaku untuk semua asisten. Jawab user dalam bahasa Indonesia santai.

## Mulai dari mana
- Karakter: `bola/README.md` (data pemain, jersey, gerak) dan bagian "Racik karakter" di bawah.
- Folder `engine/`, `tools/tripo/`, `assets/` adalah salinan dari YT-Perang yang dibutuhkan alat bola. Perubahan di sini tidak kembali ke sana.
- **564 karakter siap pakai ada di `bola/tokoh/pemain/<id>.glb`**: 541 pemain dan 23 pelatih berjas (`PEL-…`). Disetujui user 24 dan 25 Des 2026. Pilih dari sini dulu; jangan ubah tampilannya tanpa izin user.
- Hasil kerja lain ada di `dist/` dan **tidak di-commit** (550 tokoh ±2 GB). Yang disimpan resepnya; tokohnya diracik ulang kapan saja.

## Racik karakter (tanpa Tripo)
```
pip install numpy scipy pillow scikit-image
node bola/alat/resep.cjs dist/bola/resep.json
python3 bola/alat/pahat/racik.py dist/bola/resep.json dist/bola/tokoh IDN-jay-idzes ARG-lionel-messi@anak      # atau: semua
node bola/lembar-tokoh.cjs dist/bola/cek.jpg muka dist/bola/tokoh/IDN-jay-idzes.glb                              # muka | badan | tim
node bola/putar360.cjs dist/bola/putar.jpg dist/bola/tokoh/IDN-jay-idzes.glb                                     # WAJIB: 8 arah + atas
node bola/galeri-tokoh.cjs dist/bola/resep.json dist/bola/tokoh dist/bola/galeri/index.html
```
- Umur: `@anak` (±9 th), `@remaja` (±15), `@muda` (±20), tanpa akhiran = sekarang. Tinggi badan ada di `extras.tokoh.skala` dalam GLB; adegan yang memasangnya. Rambut masa muda yang berbeda dari sekarang: tabel `DULU` di `racik.py` (perkiraan).
- Data ciri tiap pemain: `bola/pemain.js`. Muka yang disesuaikan dengan gambar kiriman user: `bola/alat/acuan.json` (menimpa data ciri). Gambar acuannya sendiri tidak disimpan di repo.
- **Muka 1:1 dari gambar user** (90 pemain: 24 timnas, 22 Chelsea dan Arsenal, 44 Spurs, Man Utd, Man City, Liverpool): `python3 bola/alat/pahat/ambil-acuan.py lembar.webp bola/alat/acuan id1 … id12` memotong lembar 2 × 6 muka menjadi satu PNG per pemain (folder `bola/alat/acuan/` tidak di-commit). Kalau PNG pemain ada, `racik.py` otomatis memakai `acuan.py`: kontur kepala, rambut, alis, mulut, dan warna muka diambil dari gambar itu. Kalau tidak ada, pemain dibuat dari resep biasa dan **hasilnya kurang mirip**, jadi minta gambarnya lagi ke user. Baru berlaku untuk umur sekarang.
- **Belakang kepala 1:1** (ke-90 pemain yang sama): `python3 bola/alat/pahat/ambil-belakang.py` memotong lembar "kepala belakang" menjadi `<id>.belakang.png` di folder yang sama, lalu `bola/alat/pahat/belakang.py` membacanya: batas cukur, bentuk helai, warna, gimbal, kuncir. Lembar periksanya: `python3 bola/alat/pahat/belakang.py bola/alat/acuan keluar.jpg id…`. Pilihan di `acuan.json`: `belakang.tonjol` (sanggul/kuncir), `belakang.batas` (garis rambut manual, kalau warna rambut sama dengan kulit), `belakang.botak`, `cermin` (kuncir yang mengintip di samping rahang dibuang).
- **Samping kepala 1:1 dan kulit satu warna** (ke-90 pemain, **disetujui user 24 Des 2026** dengan syarat cacatnya dibetulkan; GLB-nya di `bola/tokoh/pemain/`): `ambil-samping.py` memotong lembar "kepala samping" menjadi `<id>.samping0.png` + `<id>.samping.npy`, lalu `samping.py` memakainya untuk rambut, batok, rahang, dan cat samping; `mulus.py` menjaga kulit tetap halus dan satu warna seperti Ronaldo. Diuji gerak: Haaland, van Dijk, Calafiori, Eze, 60/60 lulus. Rinciannya di `bola/README.md`.
- Pilihan per pemain di `bola/alat/acuan.json` untuk muka 1:1:
  - `cara`: 2 dipakai hampir semua; 1 cara lama (jangan dipakai lagi, sampingnya cacat); 3 rambut pirang/cokelat muda di kulit terang.
  - `penuh`: belakang kepala tertutup rambut (tanpa ini: cukur tipis). `panjang`: tinggi ujung rambut panjang (satuan model, mis. 0,69). `lajur`: jumlah helai/gimbal di belakang.
  - `aksen`: rambut boleh berwarna campur (pirang, cincin). `alisLepas`: rambut menyentuh ujung alis. `belakangKuping`: gimbal jatuh di belakang kuping.
  - `nama` + `dasar`: pemain yang belum ada di `bola/pemain.js`; badannya disalin dari pemain `dasar` (tim yang sama).
- Hasil gabungan tiga gambar tetap bisa cacat di sambungannya, jadi **selalu cek keliling dengan `bola/putar360.cjs`** sebelum menunjukkan hasil ke user. Cacat yang pernah lolos karena hanya dilihat dari depan: garis sambungan di samping, gumpalan rambut di atas kuping, belakang seperti topi, warna kulit gelap di atas kuping.
- Semua tokoh memakai rangka dan badan yang sama dengan `bola/tokoh/ronaldo.glb`, jadi gerak yang sudah ada langsung cocok. 15 gerak sudah diuji di badan anak (Messi) dan lolos gerbang `bola/alat/panggang.cjs`.
- `bola/tokoh/ronaldo.glb` dan `messi.glb` adalah pahatan khusus dan tetap dipakai sebagai versi utama kedua pemain itu.

## Status
- Gerak Ronaldo (24) disetujui user. Muka Messi dinilai mirip; geraknya belum disetujui.
- **90 pemain dari gambar user** (24 timnas, Arsenal, Chelsea, Spurs, Man Utd, Man City, Liverpool): disetujui user, cacatnya sudah dibetulkan, GLB-nya di `bola/tokoh/pemain/`. Diracik ulang 25 Des 2026 supaya dagu dan panjang mukanya sesuai gambar (diganti atas izin user). Ke-90 pemain lulus uji 15 gerak (1350/1350). Belum dipasang ke episode.
- **174 karakter berikutnya** (Real Madrid, Barcelona, Atletico Madrid, Inter, Milan, Juventus, serta cadangan dan pelatih): disetujui user 25 Des 2026, GLB-nya sudah di folder yang sama. Semua lulus uji 15 gerak. Belum dipasang ke episode.
- **300 karakter berikutnya** (Bayern, Dortmund, PSG inti, Newcastle, Aston Villa, Brighton, Everton, Crystal Palace, Fulham, Brentford, Bournemouth, Nottingham Forest, serta cadangan dan pelatih Inter, Milan, Juventus): disetujui user 25 Des 2026, GLB-nya sudah di folder yang sama. Semua lulus uji 15 gerak. Belum dipasang ke episode.
- **12 karakter belum dibuat**: cadangan dan pelatih PSG, menunggu gambar samping dari user.
- Pemain racikan lain (tanpa gambar user) dan versi umur (`@anak`, `@remaja`, `@muda`): **belum disetujui user**.
- Istilah: "umpan" untuk umpan jauh, silang, lambung, terobosan; bola pendek disebut "oper" (koreksi user).

## Aturan tetap
- **Sebelum menulis naskah atau membuat adegan cerita, WAJIB baca `adegan/CATATAN-USER.md`, `adegan/RESEP.md`, lalu panduan gayanya: `adegan/GAYA-FDOR.md` atau `adegan/GAYA-HIS.md`** (bidikan, kamera, narasi, tempo). Isinya seluruh catatan user soal pilihan gaya (FDOR untuk konflik pemain terkenal, HIS untuk adegan dramatis), suasana yang hidup, benda yang menjelaskan dirinya, gerakan terbaru, duduk, dan tembus. Koreksi baru dari user ditambahkan ke sana di hari yang sama.
- **Supaya produksi cepat** (permintaan user, 26 Des 2026, berlaku untuk semua sesi). Satu putaran yang diukur: 73% waktunya habis untuk menggambar dan mengecek, hanya 22% untuk membuat adegan.
  1. **Aset yang sudah ada dipakai, jangan dibuat ulang.** Cari dulu di `assets/forma/`, `stadion/`, `tempat/`, `latar/`, `kampung/`, `npc/`, `kostum/`, `vfx/`, `bola/`. Tokoh atau benda yang mirip cukup diganti warna atau kausnya.
  2. **Gerak diambil dari library**: `bola/gerak/`, `assets/gerak/v3/`, `assets/gerak/tripo/`. Bikin baru hanya kalau memang belum ada.
  3. **Cek dengan angka dulu** (uji tembus), baru dipotret. Potret cek kecil dan sedikit; gambar penuh sekali di akhir.
  4. **Gambar ulang hanya yang berubah**, dan bagian yang tidak saling bergantung dijalankan bersamaan.
  5. **Tunjukkan beberapa adegan sekaligus** ke user. Pengecekan tidak boleh dilewati demi cepat.
- **Tidak boleh datar** (permintaan user, berlaku untuk SEMUA aset baru sejak gambar pertama, jangan menunggu diminta):
  1. **Tekstur**: tiap permukaan punya bahan yang terbaca dari dekat (serat kayu, kain, plester, bata, rumput, aspal, kulit). Benda: `tools/forma/serat-benda.js`. Tempat: warna ditulis `'#warna|jenis'`, dipasang `latar/panggung-latar.js`. Orang: `npc/serat.js`, kostum: `kostum/`. Tidak ada bidang besar berwarna polos.
  2. **Kedalaman**: bentuknya sungguhan, bukan gambar tempel. Kusen menjorok, bantal empuk, kain berlipat, tanah bergelombang, daun berlapis; ditambah bayangan, sudut yang menggelap, dan langit berawan (`stadion/suasana.js`).
  3. **Karakter**: orang di dalam foto, poster, layar HP, TV, kalender, dan lukisan memakai karakter kita yang lengkap dengan muka, dan orangnya sesuai ceritanya (keluarga Ronaldo bukan keluarga kampung Indonesia) (`tools/forma/foto-karakter.cjs`), bukan bulatan tanpa wajah. Tempat cerita ditunjukkan bersama orangnya, bukan kosong.
  4. **Cek sebelum ditunjukkan**: potret dekat minimal dua arah. Kalau ada bagian yang masih polos, tipis, atau tanpa wajah, betulkan dulu.
- Tanpa Tripo untuk karakter baru (keputusan user). Tanya dulu sebelum memakai kredit ElevenLabs.
- Selalu tunjukkan gambar dan tunggu persetujuan sebelum dipasang ke episode.
- Tidak ada bagian tokoh yang menembus benda, badan, atau tanah.
- Tanpa logo, lambang, sponsor, atau merek. Tokoh adalah karikatur yang sopan; foto asli orang tidak diedit dan tidak disimpan di repo.
- Repo publik: tidak ada key, data pribadi, kode CozyClay/Baku, atau isi skill motion-format.

## Aset 3D (benda, tempat, perlengkapan)
- Panduan lengkap: `tools/forma/PANDUAN-ASET.md`. Daftar rencana dan statusnya: `assets/forma/DAFTAR-ASET.md`.
- Generator `tools/forma/kit-*.mjs` (satu fungsi per aset) → `assets/forma/src/*.forma` → `assets/forma/*.glb`. Edit generatornya, bukan hasilnya.
- **Stadion** (`stadion/README.md`): satu mesin `stadion/stadion.js` merakit 235 stadion dari resep `stadion/data/*.json` (3 fantasi, 232 asli milik klub dan timnas di `bola/`). Ruang dalamnya dari `stadion/ruang.js`. Ubah resepnya atau `khusus.json`, bukan membuat GLB stadion. Bentuk umum mengikuti hasil riset; detail (warna kursi, muka gedung, lingkungan) banyak yang perkiraan, tingkat yakinnya ada di `yakin`. Kota 2 km di sekelilingnya: `stadion/lingkungan.js` + `stadion/kota/`; stadion kecil, arena, lapangan, dan jalan rinci di kompleksnya: `stadion/kompleks.js` + `stadion/kompleks/` (lihat `stadion/README.md`). Tekstur dan rumput 3D: `stadion/tekstur.js`. Langit berawan, bayangan, dan kedalaman: `stadion/suasana.js`; pohon, mobil, motor, bus: `stadion/hidup.js`; orang di jalan memakai NPC dari `npc/` (permintaan user) dan sebagian berjalan (gerak di `stadion/gerak-orang.json`, WAJIB digabung dengan `YTHidup.gabungGerak`); versi ringan untuk HP: `mutu: 'ringan'` di panggung; tebing Braga: `stadion/tebing.js`. Lingkungan, tekstur, dan suasana ini **disetujui sementara oleh user** (25 Des 2026, masih bisa berubah).
- **Muka gedung dan selasar** (`stadion/selasar.js`): kaca tembus pandang, gerbang, lorong penonton, dan aula masuk yang menyambung ke lobi asli, di ke-235 stadion. Dibuat ulang karena user menilai bagian luar yang lama jelek dan datar. **disetujui sementara oleh user** (25 Des 2026, masih bisa berubah).
- **Papan nama, layar digital, dan ruang iklan** (`stadion/papan.js`, isi iklan di `stadion/sponsor.js`): di ke-235 stadion. Isinya ajakan jadi sponsor (permintaan user); stadion yang namanya merek ditulis dengan nama netral. Jangan pasang merek sungguhan tanpa izin user. **Sudah disetujui user** (25 Des 2026).
- **Stadion dan ruang dalamnya sudah disetujui user** (24 Des 2026). 58 benda lain (lapangan, latihan, kampung, piala, perlengkapan, pers, penonton, kendaraan; gambar `assets/forma/semua-aset.jpg`) juga sudah disetujui.
- **Tekstur prosedural benda** (`tools/forma/serat-benda.js`, muat setelah `npc/serat.js`): `YTSeratBenda.pasang(THREE, gltf.scene, kunci)` untuk ke-58 benda; GLB-nya tidak berubah. Contoh kiri polos, kanan bertekstur: `assets/forma/serat-benda.jpg`. **Sudah disetujui user** (25 Des 2026), belum dipasang di `tempat/` dan episode.
- **Kostum rinci pemain** (`kostum/README.md`): `YTKostum.pasang(THREE, gltf.scene, YTBola.resep(id, tim))` untuk jersey, celana, kaus kaki, sepatu, dan sarung tangan kiper; jersey tim lain bisa dipasang tanpa meracik ulang GLB. **disetujui sementara oleh user** (25 Des 2026, masih bisa berubah), belum dipasang di `tempat/` dan episode.
- **Jas pelatih** (`bola/alat/pahat/jas.py`) dan **jas ikut angin** (`bola/jas-angin.js`, wajib untuk tokoh berjas supaya tangan tidak masuk ke jas): cara pakai di `bola/README.md`. Disetujui user 25 Des 2026, sudah dipasang di 23 pelatih.
- **Kain dan benda yang ikut angin dan gerakan** (`angin/README.md`): `YTAngin.baju(...)` menggantikan `YTKostum.pasang` kalau jersey dan celana harus berkibar; `YTAngin.benda(...)` untuk bendera, jemuran, jaring, daun, medali (16 benda). Panggil `.waktu(t)` tiap frame setelah pose. **disetujui sementara oleh user** (25 Des 2026, masih bisa berubah), belum dipasang di `tempat/` dan episode.
- **NPC dan penonton tribun** (`npc/README.md`): 26 NPC, penonton bergerak, dan isi ke-235 stadion menurut warna tim (`npc/isi-stadion.js`). **Semuanya sudah disetujui user** (24 Des 2026). Kalau `stadion/` berubah, kursi penonton dihitung ulang (caranya di README itu). Topi (pet, bucket, peci) dibentuk ulang setelahnya karena user menilainya aneh; topi baru **sudah disetujui user** (25 Des 2026). Tekstur prosedural kain, rambut, dan kulit (`npc/serat.js`) **sudah disetujui user** (25 Des 2026).
- **Tempat cerita** (`tempat/README.md`): kota kelahiran, rumah, lapangan klub pertama, asrama, kelas, dan seterusnya untuk naskah satu tokoh. Pertama: Ronaldo, 8 adegan (`tempat/cerita-ronaldo.json`), **disetujui sementara oleh user** (25 Des 2026, masih bisa berubah).
- **Pohon fraktal** (`tempat/pohon.js`, 8 jenis) dan **permukaan timbul** (tanah, laut, tembok batu, tembok gang, gunung, selimut): sudah terpasang di tempat cerita, sekitar stadion, dan `kampung-tembok-gang`. **Sudah disetujui user** (24 Des 2026).
- **Alpha masking** (`tempat/topeng.js`): daun kedelapan pohon fraktal, rumput, pot bunga, dan pagar kawat (`tools/forma/topeng-kawat.mjs`). Pohon di kota sekitar stadion punya cara sendiri di `stadion/hidup.js`. **disetujui sementara oleh user** (25 Des 2026, masih bisa berubah).
- **Bahasa tulisan di layar: Inggris** (user, 25 Des 2026: ceritanya nanti berbahasa Inggris). Berlaku untuk nama jurus, judul, papan dan layar stadion, dan ajakan sponsor. Obrolan dengan user, README, dan nama berkas tetap bahasa Indonesia.
- **VFX dan jurus** (`vfx/README.md`): 79 efek (bola, gerak pemain, perayaan, perasaan, tenaga alam, makhluk, layar dan transisi) dan 40 jurus (tendangan, kiper, gocek, tekel, umpan, aksi lain, adu jurus). Nama dan bentuknya rancangan sendiri; jangan meniru jurus anime atau gim. Semua jurus berdampak ke lapangan dan lawan, dengan bidikan ala anime olahraga; gaya ini **sudah disetujui user** (25 Des 2026), belum dipasang di episode. Efek yang juga ada di sesi lain (rumput, debu, keringat, konfeti, asap suar, kembang api) memakai versi `vfx/` (keputusan user). Hujan, salju, dan kabut: `latar/efek.js`.
- **Benda cerita** (`tools/forma/kit-cerita.mjs`, 13 benda `cerita-*`): HP, kontrak, foto keluarga, kruk, ransel, dan lain-lain. Urutan membangun: `kit-cerita.mjs` → `forma-build.mjs` → `ringkas-glb.mjs` → `tempel-foto.mjs`. Foto keluarga mengikuti ceritanya: `cerita-foto-keluarga-ronaldo` (Madeira) dan `cerita-foto-keluarga` (kampung Indonesia, jangan dipakai untuk Ronaldo). **Sudah disetujui user** (25 Des 2026).
- **Latar cerita umum** (`latar/README.md`): 9 tempat karier, 6 kampung halaman (Indonesia, Rosario ×2, Brasil, Senegal, Inggris utara), 10 cuaca dan efek, 4 alat penjelas (garis umpan, papan taktik, peta karier, perbandingan angka). Gambar di `latar/pratinjau/`. **Sudah disetujui user** (25 Des 2026). Efek rumput, debu, keringat, konfeti, asap suar, dan kembang api memakai `vfx/`, bukan `latar/efek.js` (keputusan user).
- **Kampung halaman pemain** (`kampung/README.md`): 11 tempat (Belanda, Eropa timur, Amerika Latin, Mediterania, Maroko, Afrika Barat, Amerika, Prancis, Jepang, Korea, Skandinavia) dengan rumah yang bisa dimasuki, kaca tembus pandang, isi rumah lengkap, dan keluarga karangan yang mirip pemainnya. Gambar di `kampung/pratinjau/`. **Sudah disetujui user** (25 Des 2026), belum dipasang ke episode.
- **Baju di luar pertandingan** (`kostum/balut.js`, 7 jenis): jaket tim, atasan latihan, hoodie, jaket tebal, rompi, kaus santai, perban lutut. **Sudah disetujui user** (25 Des 2026).
