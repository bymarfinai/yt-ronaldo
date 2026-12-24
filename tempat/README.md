# Tempat cerita

Latar untuk kisah hidup satu tokoh: kampung kelahiran, rumah, lapangan pertama, asrama, dan seterusnya. Dirakit dari kode saat dibuka, jadi tidak ada GLB tempat di repo. Lanjutannya (klub besar) memakai `stadion/`.

| Berkas | Isi |
|---|---|
| `cerita-ronaldo.json` | 8 adegan berurutan: tempat, orang, posisi, raut muka, mana yang dari sumber dan mana yang perkiraan. **Mulai dari sini untuk menulis naskah** |
| `orang-ronaldo.json` | Ronaldo kecil dan remaja (4 baju), ibu, bapak, dua kakak, guru, dokter |
| `madeira.js` | `madeira-kampung`, `madeira-rumah`, `madeira-lapangan`: satu lereng Funchal yang sama |
| `umum.js` | `asrama`, `kelas`, `gym-malam`, `bandara`, `rumah-sakit`: bisa dipakai cerita siapa saja |
| `alat.js` | tanah berbukit, teras batu, atap genteng, ruangan berdinding lepas, perabot |
| `panggung.js` | langit, matahari, suasana (`luar`, `sore`, `dalam`, `malam`), kamera |

## Alat
```
python3 npc/alat/racik-npc.py tempat/orang-ronaldo.json dist/tempat/orang semua
node tempat/potret-tempat.cjs dist/tempat/cek.jpg madeira-kampung semua 700          # ORANG=berkas.glb@x/z/putar,…  BIDIK=x/y/z/x/y/z/fov
node tempat/pratinjau-tempat.cjs tempat/cerita-ronaldo.json dist/tempat/hal dist/tempat/orang dist/npc/tokoh
```
Tokoh berdiri di `S.tinggi(x, z)`; titik yang aman ada di `S.berdiri`. Dinding yang menghalangi kamera ditulis di `sembunyi` tiap pandangan.

## Menambah tokoh lain
1. Cari sumber: kota dan rumah kelahiran, klub pertama, perpindahan, kejadian penting. Tulis mana yang pasti dan mana yang berbeda antar sumber.
2. Buat `tempat/<kota>.js` untuk kampungnya. Pakai lagi `umum.js` untuk kelas, bandara, rumah sakit, asrama.
3. Buat `orang-<tokoh>.json` dan `cerita-<tokoh>.json`.

## Batasan
- Keluarga, guru, dan dokter adalah orang karangan, bukan tiruan wajah aslinya. Tanpa nama jalan, lambang, atau tulisan.
- Rumah Ronaldo sudah dibongkar; bentuk di sini perkiraan. Faktanya baru dari ringkasan hasil pencarian, halaman aslinya belum dibaca. **Cek lagi sebelum masuk naskah**, terutama umur pindah ke Lisbon, kejadian di sekolah, dan operasi jantung.
- Semua orang masih berdiri diam. Duduk makan, menelepon, dan main bola belum dipasang.
