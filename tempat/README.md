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

## Menambah tokoh lain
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
