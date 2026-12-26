# Adegan: mesin adegan cerita dan uji dua gaya

**Baca dulu `CATATAN-USER.md`**, lalu `GAYA-FDOR.md` atau `GAYA-HIS.md`: aturan cerita, suasana, gerakan, dan daftar cek dari user. Membuat film: `TAHAP-FILM.md` (7 tahap, gaya HIS).

Status: **uji coba, belum disetujui user, belum dipasang ke episode.** User minta pratinjau dulu, bukan MP4 (25 Des 2026).

Uji yang berlaku sekarang:
- `kursi` (`uji-kursi.js`), 45 detik, gaya FDOR tanpa kata: pembuka "Who Took Ronaldo's Seat?" dari `NASKAH-KURSI.md` (naskahnya disetujui user, **adegannya belum dinilai**). 20 bidikan, kamera diam, dua stadion: papan 7 merah lawan Korea, dikepung lensa di bangku, tiga gol nomor 26 sementara lensa pergi, penonton memanggil, papan 7 hijau, pelukan dan lorong, lalu kalah 0-1 dan pelatih menoleh ke bangku.
- `his` (`uji-his.js`), 21,2 detik: narator, kamera bergerak, teks Inggris 1 sampai 3 kata, lapangan yang hidup (kawan, lawan, wasit, warga, angin).
- `bangku` (`uji-bangku.js`), 54,1 detik, gaya FDOR tanpa kata: dibuka dengan Ronaldo yang dicadangkan, lalu masuk ke masa kecil (`kecil`), lalu kembali ke stadion. **Ceritanya ditolak user** (25 Des 2026: FDOR jangan diubah ke masa kecil). Bangku, stadion, dan kameranya tetap dipakai; cerita penggantinya `NASKAH-KURSI.md`.

Sumber cerita: [artikel Ronaldo di The Players' Tribune](https://www.theplayerstribune.com/articles/cristiano-ronaldo-madrid-english). Yang ada di sumber: umur 7, bapaknya selalu sendirian di pinggir lapangan, tiap malam bapaknya bercerita jumlah gol, ibu dan kakaknya akhirnya datang dan melambai saat pemanasan. **Tambahan kita**: hitungan jari, warna seragam, kawan, lawan, wasit, dan warga di undakan (orang karangan). Tidak ada klaim dia mencetak gol atau menang hari itu.

## Pembuka `bangku`
- **Ada di sumber**: 16 besar Piala Dunia, 6 Desember 2022, Portugal 6-1 Swiss. Ronaldo dicadangkan, penggantinya Gonçalo Ramos mencetak tiga gol, Ronaldo masuk sekitar menit 72-73. Sumber: [ESPN](https://global.espn.com/football/story/_/id/37634630/portugal-ramos-replaces-ronaldo-scores-world-cup-hat-trick), [SCMP](https://www.scmp.com/sport/football/article/3202323/fifa-world-cup-2022-ronaldo-less-portugal-beats-switzerland-6-1), [Sky Sports](https://www.skysports.com/football/news/12098/12761464/world-cup-2022-portugal-6-1-switzerland-goncalo-ramos-nets-hat-trick-as-dropped-cristiano-ronaldo-watches-on).
- **Tambahan kita**: raut dan sikap semua orang, siapa duduk di sebelahnya, layar SUBSTITUTES, papan pergantian yang jadi kembaran papan ukur, dan bahwa ia teringat masa kecilnya. Stadionnya umum, bukan Lusail. Nomor 15 (Leão) dan 16 (Vitinha) belum dicek ke sumber.

## Orang dan alat `kursi`
- Fotografer (4 orang karangan), tiga pendukung berkarton (karangan) dan pelatih (karikatur Fernando Santos dari ciri umum, **kemiripannya belum dinilai**): resep dan perintahnya di `orang-kursi.json`. Pelatihnya lewat `pelatih-jas.py` supaya jasnya jas terpisah yang sudah disetujui, bukan jas NPC (kemejanya menembus di depan). Kamar hotelnya dari `latar/tempat-dalam.js`. `window.KURSI_BIDIK` = daftar potongan nama bidikan kalau hanya sebagian yang mau dirender.
- Kamera fotografer menempel di badannya; ada dua pose, memotret dan diturunkan ke dada (`foto(...)`, pilihan `w`).
- Tayangan ulang di layar stadion digambar langsung dari adegan 3D kecil (`ulang`).
- Kilatan kamera paling banyak dua kali per detik, supaya aman untuk mata.

## `kecil` ("Too Small"), 33,6 detik, tanpa kata
Permintaan user: sudut dan bingkai persis FDOR, gaya bertuturnya sama, tetapi orang dan asetnya 3D milik kita. Tanggapan user (25 Des 2026): sudut dan gayanya sudah pas, tetapi ceritanya diganti ke konflik pemain terkenal. Alur, tokoh, dan tempatnya milik kita sendiri; tidak ada bidikan atau cerita FDOR yang disalin.
- Sumber: artikel yang sama. **Ada di sumber**: umur 11 di akademi, disebut hebat tetapi terlalu kecil, menyelinap malam-malam untuk berlatih, lalu jadi lebih besar dan cepat dan yang dulu berbisik terdiam. **Tambahan kita**: papan ukur, isyarat tangan, tawa, bentuk ruangan, dan tahun yang dipadatkan.
- `bingkai.js` berisi cetakan bingkai hasil ukur (posisi kepala, atas rambut, dagu, dalam pecahan layar). Kamera dihitung dari situ: setinggi dada, lurus ke dinding, diam total. `YTBingkai.jatuh` mengukur hasilnya; selisih kepala umumnya di bawah 1% lebar/tinggi layar. Pengecualian: Ronaldo kecil di bidikan pertama sengaja lebih pendek, dan dagu teman pirang naik sampai 6% karena wajahnya lebih pendek.
- Tokohnya: `python3 npc/alat/racik-npc.py adegan/orang-akademi.json dist/adegan/orang semua`.

| Berkas | Isi |
|---|---|
| `panggung.js` | tempat, cahaya, bola, urutan bidikan |
| `aktor.js` | badan dan muka: campuran pose, lirikan mata lalu kepala, kedipan, napas, gerak bibir |
| `lensa.js` | fokus buram, celah menggelap, warna suasana, bintik film |
| `bingkai.js` | cetakan sudut kamera dan pengukurnya |
| `duduk.js` | duduk sungguhan: pantat menempel, lutut menekuk di tepi dudukan |
| `tangan.js` | telapak ke titik tertentu, melipat dan meluruskan jari |
| `udara.js` | kelopak, daun, dan debu yang terbawa angin |
| `stadion-adegan.js` | stadion berisi penonton sebagai tempat adegan |
| `uji-his.js` | cerita uji `his` |
| `uji-kursi.js` | cerita uji `kursi` |
| `uji-kursi-his.js` | cerita yang sama diambil ulang dengan kamera HIS (`kursihis`); naskah `NARASI-KURSI-HIS.md` (disetujui user), waktunya `kursi-his.json`, **adegannya belum dinilai user** |
| `uji-bangku.js` | cerita uji `bangku` |
| `pelatih-jas.py` | tokoh berjas dari resep saja |
| `uji-kecil.js` | cerita uji `kecil` |
| `benda-short.js`, `potret-benda.cjs` | benda short Haaland (amplop, berkas, jam, klasemen, kalender, kaus) dan alat potretnya; **belum dinilai user** |
| `tempat-short.js`, `orang-short.json`, `uji-sidang.js` | ruang sidang, delapan orang karangannya, cerita uji `sidang`; **belum dinilai user** |
| `uji-sisa.js` + bidikan `kosong` dan `kaca basah` di `uji-sidang.js` | tiga aset sisa Haaland (PAPAN-HAALAND no. 5, 7, 19, 21): loker kosong, tangan merapikan berkas, spidol mencoret klasemen, ruang sidang kosong dengan pintu yang menutup; cerita uji `sisa` dan `sidang` (bidikan baru di detik 32–40, yang lama tidak bergeser); `CEKSISA`, `UKURBERKAS`, `UKURPINTU=[[.06,.36,.48,-.14]]` mengukur tembus. `YTSidang.raih` = tangan ke titik dunia. **Belum dinilai user** |
| `pintu-endrick.js`, `uji-endrick.js` | short Endrick: `YTPintuBesi` (pintu besi: `buka`, `kunci`, `tuas`, berkas cahaya) + tempat `lorong-besi`, dan gocekan tiga lawan (salah langkah, terpeleset, telat) di atas gerak `giring` dari library; cerita uji `endrick`; `CEKENDRICK` mengukur tembus. **Disetujui user** (26 Des 2026) |
| `uji-endrick2.js`, `tempat-endrick.js` | sisa adegan Endrick: bangku cadangan, umpan + sundulan, papan 170 menit, lorong wartawan (`lorong-pers`), ruang pers (`ruang-pers`), kaus + kalender, Lille dan Metz; cerita uji `endrick2`; `UKURBOLA` mengukur jarak bola ke kiper. **Belum dinilai user** |
| `alat-laga.js` | alat bersama adegan lapangan: `X.kuda` (telapak di titik tertentu), `X.laga` (aktor tidak masuk tanah, lari menurut jarak), `X.karangan` (pemain karangan dengan kaus polos) |
| `alam-short.js`, `uji-alam.js` | contoh kecil bekas pijakan, pantulan genangan, air mengalir, cerita uji `alam`; **belum dinilai user** |
| `orang-hull.json`, `resep-hull.js`, `racik-hull.cjs`, `uji-hull.js` | enam pemain Hull karangan dan adegan City 2-1 Hull, cerita uji `hull`; **disetujui user** (26 Des 2026), belum dipasang ke episode |
| `orang-kontrak.json`, `foto-haaland.jpg`, `uji-kontrak.js` | tanda tangan kontrak, garis tanda tangan kosong, layar HP, terowongan; tiga orang kantor karangan (cara racik di baris `_`), foto dinding dari adegan 3D kita; cerita uji `kontrak`; `CEKKONTRAK` mengukur tembus, `INTIP` memotret dari arah lain; **disetujui user** (26 Des 2026), belum dipasang ke episode |
| `tempat-paris.js`, `benda-paris.js`, `uji-paris.js`, `uji-benda-paris.js` | Paris 2001: lobi hotel, ruang sarapan (tiga pagi), jalan basah, kunci kamar 17; cerita uji `paris`; `CEKPARIS` mengukur tembus, `TULANG` menunjukkan bagian yang masuk, `INTIP` memotret dari arah lain; **belum dinilai user** |
| `orang-paris.json`, `racik-paris.cjs`, `racik-dulu.py`, `orang-hotel.json` | Pochettino muda dan Arteta remaja (diracik dari tokoh yang ada: `node adegan/racik-paris.cjs && python3 adegan/racik-dulu.py adegan/orang-paris.json dist/adegan/short`), tiga pemain baru dan lima orang hotel karangan (`npc/alat/racik-npc.py`); **belum dinilai user** |
| `cek-tabrak.js` | ukur tembus sepanjang adegan: orang lawan orang, bola, dan tanah (`YTAdegan.cekTabrak`) |
| `render.cjs` | lembar gambar diam atau bingkai |
| `orkes.py` | memainkan not kita dengan rekaman alat musik sungguhan |
| `skor.py` | lagu, bunyi, dan campuran suara untuk `his`, `kursi`, dan `bangku` |
| `pratinjau.py` | satu folder halaman yang bisa diputar (gambar + suara + teks); terbitkan sebagai artifact, jangan dikirim sebagai kartu berkas |
| `gabung.py` | MP4; jalankan hanya kalau user minta |

```
node adegan/render.cjs lembar dist/adegan/cek.jpg his 0.5,6.3,15.3 640
node adegan/render.cjs bingkai dist/adegan/p-his his 0 255 640 12
node adegan/render.cjs bingkai dist/adegan/p-bangku bangku 0 649 640 12
python3 adegan/skor.py his dist/adegan/suara/his.wav dist/adegan/suara/narator.mp3
python3 adegan/skor.py bangku dist/adegan/suara/bangku.wav
node adegan/render.cjs bingkai dist/adegan/b-kursi kursi 0 540 640 12
python3 adegan/skor.py kursi dist/adegan/suara/kursi.wav
python3 adegan/pratinjau.py dist/adegan/halaman kursi=dist/adegan/b-kursi,dist/adegan/suara/kursi.wav his=dist/adegan/p-his,dist/adegan/suara/his.wav
```
- Orangnya diambil dari `dist/tempat/orang/` dan `dist/npc/tokoh/` (tidak di-commit, racik dulu; caranya di `tempat/README.md` dan `npc/README.md`).
- Warga di undakan: `node kampung/keluarga.cjs dist/adegan/warga.json POR-diogo-dalot POR-bernardo-silva`, lalu `python3 npc/alat/racik-npc.py dist/adegan/warga.json dist/adegan/warga POR-diogo-dalot+kakek POR-bernardo-silva+nenek POR-bernardo-silva+bapak POR-diogo-dalot+ibu`. Orang karangan, bukan keluarga pemainnya.
- Bunyi: `npm pack game-sound-effects` (CC0 1.0; asalnya Kenney, OpenGameArt, dan sebagian Freesound), salin yang disebut di `skor.py` dari `public/sounds/` ke `dist/adegan/bunyi/`. Jangan jalankan skrip paketnya.
- Alat musik: `apt-get install fluidsynth musescore-general-soundfont-lossless` (MuseScore General, lisensi MIT). Lagunya buatan sendiri.
- Waktu bunyi di `skor.py` ditulis mengikuti bidikan di `uji-his.js`, `uji-bangku.js`, dan `uji-kecil.js`. Kalau bidikan digeser, geser keduanya.
- Narator dari ElevenLabs paket gratis (izin user: `his` 391 kredit, `kursihis` 1.461 kredit). Menyusun suaranya: `python3 adegan/skor.py kursihis keluar.wav narator.mp3`; waktu tiap kata dari `pocketsphinx` (`set_align_text`). Cek izin pakainya sebelum ada yang tayang.
- Gawang di `madeira-lapangan` menghadap ke luar; di sini diputar saat adegan dimuat. Sudah dibetulkan di branch `claude/bola-aset`; kalau branch itu masuk ke `main`, hapus pembaliknya di `uji-his.js`. Kursi makan `madeira-rumah` juga digeser rapat ke meja di adegan ini saja.

- `DUA-JALUR.md`: asal topik cerita (topik terbukti dari kanal Indonesia, dan ide sendiri), syarat, dan calon topiknya.
