# Tempat cerita

Latar untuk kisah hidup satu tokoh: kampung kelahiran, rumah, lapangan pertama, asrama, dan seterusnya. Dirakit dari kode saat dibuka, jadi tidak ada GLB tempat di repo. Lanjutannya (klub besar) memakai `stadion/`.

| Berkas | Isi |
|---|---|
| `cerita-ronaldo.json` | 8 adegan berurutan: tempat, orang, posisi, raut muka, mana yang dari sumber dan mana yang perkiraan. **Mulai dari sini untuk menulis naskah** |
| `orang-ronaldo.json` | Ronaldo kecil dan remaja (4 baju), ibu, bapak, dua kakak, guru, dokter |
| `madeira.js` | `madeira-kampung`, `madeira-rumah`, `madeira-lapangan`: satu lereng Funchal yang sama |
| `umum.js` | `asrama`, `kelas`, `gym-malam`, `bandara`, `rumah-sakit`: bisa dipakai cerita siapa saja |
| `orang.js`, `pose.json` | menaruh orang: berdiri, duduk, melambai, atau satu kedip dari gerak bola yang sudah disetujui (`ambil-pose.cjs`) |
| `tebing.js` | tebing datar yang pecah jadi batu retak (displacement mapping), merambat dari titik benturan. Contoh, belum dipasang di tempat mana pun |
| `timbul.js` | permukaan yang benar-benar timbul (displacement): tanah lapangan bergundukan dengan cetakan sepatu dan genangan, laut berombak, tembok batu yang menonjol. Gambar dulu/sekarang: `pratinjau/timbul.jpg` |
| `pohon.js` | pohon fraktal: 8 jenis (rindang, jakaranda, naga, payung, cemara, sipres, gantung, pakis) yang tumbuh dari aturan cabang berulang. Gambar: `pratinjau/pohon.jpg` |
| `topeng.js` | alpha masking: kartu tipis bergambar daun, rumput, dan bunga yang bagian kosongnya dilubangi. Dipakai `pohon.js`, rumput, pot bunga, dan pagar kawat. Dulu/sekarang: `pratinjau/topeng.jpg` |
| `alat.js` | tanah berbukit, teras batu, atap genteng, ruangan berdinding lepas, perabot |
| `panggung.js` | langit, matahari, suasana (`luar`, `sore`, `dalam`, `malam`), kamera |

## Alat
```
python3 npc/alat/racik-npc.py tempat/orang-ronaldo.json dist/tempat/orang semua
node tempat/potret-tempat.cjs dist/tempat/cek.jpg madeira-kampung semua 700          # ORANG=berkas.glb@x/z/putar,…  BIDIK=x/y/z/x/y/z/fov
node tempat/pratinjau-tempat.cjs tempat/cerita-ronaldo.json dist/tempat/hal dist/tempat/orang dist/npc/tokoh
```
`node tempat/pratinjau-tebing.cjs dist/tebing dist/tempat/orang` membuat halaman contoh tebing. Tebingnya ±800 ribu segitiga (±400 ribu di HP), jadi pakai hanya untuk adegan dekat; tembok dan bukit jauh cukup gambar.

Permukaan timbul hanya dipasang di bagian dekat kamera: `A.batuDekat(x, y, z, n)` memilih muka tembok mana yang digeser titiknya. Ombak bergerak lewat `S.gambar(detik)` (dari jam video, jadi hasil render selalu sama). `rakit(…, { hemat: true })` memakai petak lebih kasar untuk HP. Tanah lapangan tidak rata, jadi tinggi tokoh dan benda **selalu** dari `S.tinggi(x, z)`.

Tokoh berdiri di `S.tinggi(x, z)`; titik yang aman ada di `S.berdiri`. Dinding yang menghalangi kamera ditulis di `sembunyi` tiap pandangan.

## Topeng alpha
- Muat `tempat/topeng.js` **sebelum** `tempat/pohon.js`. Tanpa berkas itu pohon memakai daun segitiga yang lama (`TOPENG=0` di alat potret).
- Enam belas gambar (daun, jarum, tandan bunga, rumput, …) dilukis dari kode ke satu lembar 2048 (`YTTopeng.ukuran = 1024` untuk HP, ditulis sebelum tempat dirakit). Tidak ada berkas gambar.
- Tepi halus butuh renderer `antialias: true`. Versi kecil tiap gambar dijaga luas isinya supaya tajuk tidak menipis dari jauh.
- Rumput baru: `semai(A, { x, y, z, h, w, sel, ry })` di `alat.js`. Benda GLB bertopeng: `A.taruh` sudah memanggil `YTTopeng.halus`.
- Pagar kawat: sesudah membangun `stadion-pagar-kawat` dari `kit-stadion.mjs`, jalankan `node tools/forma/topeng-kawat.mjs`.

## Pohon fraktal
```
node tempat/potret-pohon.cjs dist/pohon/cek.jpg semua 1 2 400       # jenis, bibit, rinci (2 dekat, 1 sedang, 0 jauh), lebar; TINGKAT= DAUN=0 TUMBUH= DEKAT=1
node tempat/pratinjau-pohon.cjs dist/pohon/hal                      # halaman untuk user: tumbuhkan, tingkat cabang, bibit baru
```
- Satu pohon: `YTPohon.buat(T, 'jakaranda', { benih, rinci, tumbuh: true })`, lalu `tumbuh(0…1)` dan `waktu(detik)` (angin). Banyak pohon: `YTPohon.tanam(T, [{ jenis, benih, rinci, x, y, z, ry, s }])`. Di tempat cerita cukup `tanam(A, jenis, x, y, z, { s, benih })`; rincinya dipilih menurut jarak.
- Berat rinci 2: 14 sampai 196 ribu segitiga (cemara dan sipres paling berat, pakai rinci 1), rinci 1: 6 sampai 32 ribu, rinci 0: ±100.
- Terpasang di Madeira (kampung, rumah, lapangan), kota di luar jendela, dan sekitar stadion. Letak jakaranda dan pohon naga di dekat lapangan dan rumah adalah perkiraan.
- `pohon.js` dimuat sebelum `madeira.js`, `umum.js`, dan `stadion/stadion.js`. Tanpa berkas ini stadion kembali memakai pohon bulat yang lama.

## Menambah tokoh lain
- Cek tembus tiap adegan: `node kampung/cek-tembus.cjs ronaldo:<bab>` (bab dari `tempat/cerita-ronaldo.json`; berkas cerita lain lewat `CERITA=`). Orang duduk memakai `{ "duduk": 0.5, "maju": 0.34, "lantai": 0.24 }`.
1. Cari sumber: kota dan rumah kelahiran, klub pertama, perpindahan, kejadian penting. Tulis mana yang pasti dan mana yang berbeda antar sumber.
2. Buat `tempat/<kota>.js` untuk kampungnya. Pakai lagi `umum.js` untuk kelas, bandara, rumah sakit, asrama.
3. Buat `orang-<tokoh>.json` dan `cerita-<tokoh>.json`.

## Batasan
- Keluarga, guru, dan dokter adalah orang karangan, bukan tiruan wajah aslinya. Tanpa nama jalan, lambang, atau tulisan.
- Rumah Ronaldo sudah dibongkar; bentuk di sini perkiraan. 
- Orang di halaman pratinjau diam. Geraknya dipasang saat adegan dibuat.

## Fakta Ronaldo dan sumbernya (dibaca 24 Des 2026)
| Fakta | Sumber |
|---|---|
| Main di jalan tanpa gawang, berhenti kalau ada mobil; bapak pengurus perlengkapan Andorinha, berjenggot tebal; makan malam “Cristiano cetak gol!”; ibu dan kakak melambai dari undakan; sepatu bekas; pindah umur 11, hampir tiap hari menangis, keluarga datang tiap ±4 bulan; menyelinap latihan malam; umur 15 bilang akan jadi yang terbaik | Tulisan Ronaldo, [The Players' Tribune](https://www.theplayerstribune.com/articles/cristiano-ronaldo-madrid-english) |
| Julukan “abelhinha” (lebah kecil), menangis kalau kalah; lapangan berlumpur di gunung; Nacional umur 10; pindah umur 12; logatnya ditertawakan; pernah dipulangkan ke Madeira di tahun kedua | [Goal](https://www.goal.com/en-us/news/the-little-bee-who-always-cried-the-story-of-young-ronaldos-path-/k927thno26e41b42er1z9zhqo) |
| Lahir di São Pedro, besar di Santo António; ibu juru masak dan tukang bersih, bapak tukang kebun; sekamar dengan semua saudara; uji coba tiga hari di Sporting, £1.500; dikeluarkan dari sekolah karena melempar kursi; operasi jantung, pulang hari itu juga; tim utama 14 Agu 2002; menang 3-1 lawan Man United 6 Agu 2003 | [Wikipedia](https://en.wikipedia.org/wiki/Cristiano_Ronaldo) |
| Akademi Alcochete baru diresmikan 2002, jadi asrama masa kecilnya **bukan** di sana | [Wikipedia](https://en.wikipedia.org/wiki/Academia_Cristiano_Ronaldo) |

Masih beda antar sumber: umur mulai di Andorinha (7 atau 8), umur pindah (11 atau 12), umur dikeluarkan (12 atau 14), tempat lahir (Goal menulis Santo António). Musim 2002-03 dia main di stadion Sporting yang lama; `estadio-jose-alvalade` di sini yang baru.
