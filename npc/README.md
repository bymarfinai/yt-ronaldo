# NPC dan penonton

Semua orang di folder ini karangan sendiri (bukan orang sungguhan), dibuat tanpa Tripo. Status: ke-26 NPC, penonton bergerak, dan isi ke-235 stadion **disetujui user** 24 Des 2026.

## 26 NPC rinci
Lapangan: wasit, hakim-garis, wasit-cadangan, pelatih, asisten-pelatih, medis, medis-putri, anak-gawang, anak-gawang-putri. Pers dan keamanan: keamanan, keamanan-putri, wartawan, fotografer, juru-kamera, komentator, komentator-putri. Kampung: ibu, bapak, penjaga-warung, kakek, nenek, anak, anak-putri, anak-sepeda. Suporter: suporter, suporter-putri. Id-nya berawalan `NPC-`. Gambar: `npc/pratinjau/semua-npc.jpg`.
```
pip install numpy scipy pillow scikit-image meshoptimizer
python3 npc/alat/racik-npc.py npc/npc.json dist/npc/tokoh semua        # atau: NPC-wasit NPC-ibu …
node npc/lembar-npc.cjs dist/npc/cek.jpg dist/npc/tokoh/NPC-ibu.glb    # badan 6 arah, atas, muka; ARAH=muka = kepala 8 arah
node npc/foto-npc.cjs dist/npc/tokoh dist/npc/grup.jpg                 # foto bersama bendanya; TANGAN=1 = potret dekat genggaman; ID=… sebagian; PUTAR=folder BAGIAN=1/3 = 24 arah
node npc/uji-gerak.cjs dist/npc/gerak.jpg dist/npc/tokoh/NPC-kakek.glb  # jalan, lari, tepuk tangan di badan NPC
python3 npc/uji-semua-gerak.py hasil.json umum.json,bola.json tokoh.glb …  # semua gerak di tokoh apa pun: tanah, tangan, kepala, kain, bola (cm)
python3 npc/alat/banding-gerak.py hasil.json                            # bandingkan dengan Ronaldo, sebut yang lebih buruk
```
- Mesin kepala dan badan dipinjam dari `bola/alat/pahat/racik.py` (hanya dibaca). Rangkanya sama dengan pemain. Jalan, lari, dan tepuk tangan sudah dilihat di 10 NPC (semua yang bersarung, bergaun, bercelemek, berkerudung, dan sebagian yang berjas atau berompi); kain ikut kaki. Uji itu belum memakai lapisan tapak kaki, jadi sol sepatu bisa turun sampai 2 cm; di adegan ditangani `engine/gerak-lapis.js`. Gerak bola belum diuji.
- Resep `npc.json`: data ciri seperti `bola/pemain.js`, ditambah `wanita`, `perut`, `pipiMerah`, dan `busana`:
  `celana {warna, lebar, sampai}` · `atasan {warna | corak, tebal, hem, lengan, buka, kerah, kancing, saku, rok, lis, leher}` · `sabuk` · `kerah` · `kerahBulat` · `dasi` · `rompi {warna, saku}` · `kalung {tali, luar, y}` · `kerudung {warna, ciput}` · `rambut {jenis bob | kuncir | sanggul, belah, panjang, ikat, rapat}` · `topi {jenis bucket | pet | peci, warna, lis, pinggir (lebar pinggiran bucket dari kepala, bawaan .050), padat (tanpa rongga, untuk penonton)}`: bentuknya mengikuti kepala dan rambut di bawahnya, rambut di dalam topi tidak digambar · `sarung {warna, hem, pinggang, tebal, gulung}` (`gulung: false` kalau tertutup baju) · `celemek {warna, saku, tali, hem}` · `handuk {warna, garis}` · `headset {warna, bantal, tinggi, lebar}` · `atasan.resleting` · `rompi.garis` (pita pantul) · `kacamata` · `alas sepatu | sandal | bola`, `sol`, `warnaAlas`, `warnaTali`, `kakiPolos`.
- Tinggi badan ada di `extras.tokoh.skala`; adegan yang memasangnya.

## Penonton tribun (ringan, bergerak)
```js
const P = await YTPenonton.siap(THREE, dataPenonton);                                   // npc/penonton.json
const O = P.isi(S.kursi, { warna: ['#2467c9', '#f5c21b'], kulit: 'nusantara', pilih: k => k[8] === 'S' });   // S = YTStadion.rakit(…, { kursi: true })
scene.add(O.grup); O.suasana('gol', detik); O.kamera(camera.position); O.pose(detik);   // tenang | dukung | gol | kecewa
```
- **Tekstur prosedural orang** (`npc/serat.js`, dihitung di kartu grafis, tanpa berkas gambar): rajutan kaos, rib kerah, jeans dengan jahitan dan bagian pudar, wol jas, tenun sarung, kanvas dan jahitan topi, beludru peci, kerudung, handuk, rambut, kulit, sepatu, sandal. NPC utama: muat berkasnya lalu `YTSerat.pasang(THREE, gltf.scene)`. Penonton, pejalan kaki, dan pengendara: cukup dimuat sebelum `penonton.js`. Jenis bahan per bagian ditentukan `B.j` di `racik-npc.py` (disimpan di kanal alfa warna titik busana), jadi GLB lama perlu diracik ulang. Hilang sendiri di kejauhan. `YTSerat.kuat` 0..1. Bandingkan: `POLOS=1` pada `foto-npc.cjs` dan `potret-penonton.cjs`; potret dekat: `DEKAT='.45,1.5,.72 .5,.62,1.1' ID=… node npc/foto-npc.cjs …`. Contoh: `npc/pratinjau/serat.jpg` (kiri polos, kanan bertekstur). Belum dipakai di halaman HP, `tempat/`, dan pemain `bola/`.
- 12 bentuk orang × 3 tingkat rincian (±2.200, ±360, dan ±170 segitiga). Campuran warna kulit per kawasan: `KAWASAN` di `npc/penonton.js`. Warna kulit, rambut, baju, celana, topi, dan tinggi badan diacak per orang; pendukung memakai warna tim. Pilihan lain: komentar kepala `npc/penonton.js`. 10 gerak dan 7 ekspresi muka.
- Seluruh orang digerakkan di kartu grafis. Satu orang mendapat jatah .58 × .75 m; siku, topi, dan kain dirapatkan ke jatah itu supaya tidak menembus tetangga, kursi, atau pagar depan. Orang yang tepat di belakang orang duduk ikut duduk.
- Membuat ulang datanya: `python3 npc/alat/pahat-penonton.py dist/npc/penonton && node npc/alat/panggang-penonton.cjs dist/npc/penonton npc/penonton.json`, lalu **wajib** `python3 npc/alat/cek-penonton.py` (semua gerak × semua bentuk; pasangan > 2 cm harus 0. Kain di sandaran kursi paling dalam 1,7 cm).
- Potret di stadion: `KULIT=nusantara SISI=S,TS,SB node npc/potret-penonton.cjs keluar.jpg gelora-bung-karno "gol;.4;0,4,8;0,6.4,40;50"`. Halaman pratinjau: `npc/pratinjau-npc.cjs`.
- Bendera penonton sengaja polos dengan lajur di sisi tiang, supaya tidak menyerupai bendera negara.

## Semua stadion terisi
```js
const I = YTIsiStadion(P, resepPenonton);                                               // npc/isi-stadion.js, npc/penonton-stadion.json
const O = I.isi(S.kini().kursi, 'gelora-bung-karno', { tim: 0, lawan: 'MAS' });        // lawan kosong = dipilihkan; false = tanpa tamu
```
- `penonton-stadion.json` menyimpan tim kandang dan warnanya (dari data jersey `bola/`), campuran warna kulit dan kerudung (perkiraan per negara), serta kode tiap kursi: 0 bebas, 1 kosong (terhalang tiang atau dinding), 2 atap rendah (duduk saja), 4 tanpa bendera.
- Pendukung tamu duduk di satu sudut, dipisah lorong kosong. Lawan otomatis berasal dari liga atau kawasan yang sama kalau ada yang warnanya beda jelas (klub putri bertemu klub putri, stadion fantasi bertemu tim karangan); untuk adegan, sebut lawannya sendiri.
- **Kalau `stadion/stadion.js` atau `stadion/data/` berubah**, ulangi:
```
for i in 1 2 3; do node npc/alat/cek-kursi.cjs $i/3 dist/npc/k$i.json & done; wait
node npc/alat/resep-penonton.cjs
for i in 1 2 3; do node npc/lembar-penonton.cjs dist/npc/semua $i/3 & done; wait       # "salah" harus 0
```
- Hasil periksa 24 Des 2026: 235 stadion, 1,64 juta orang, tidak ada yang duduk di kursi terhalang, jarak kursi terkecil 0,58 m. Belum dicoba di HP sungguhan.
- Contoh: `npc/pratinjau/stadion-penuh.jpg`. Halaman: `node stadion/pratinjau-stadion.cjs dist/stadion/hal/index.html`.

## Anti tembus (`npc/jaga.js`)
Lapisan yang dipasang sesudah gerak apa pun, untuk semua tokoh. GLB dan data geraknya tidak berubah. Pakai di setiap adegan baru.
```js
const J = YTJaga.pasang(THREE, gltf.scene);                                    // sekali per tokoh, sebelum ada pose
J.siapkan('giring', durasi, t => P.pose('giring', t, bola), { bola, jari2 });  // sekali per gerak (±1-10 detik); bola boleh kosong
// tiap frame:
P.pose('giring', t, bola); J.terap('giring', t, bola);
```
Yang dijaga: badan dan rambut tidak masuk tanah, tangan tidak masuk badan/baju/gaun/rambut, muka tidak masuk pangkuan, bola tidak masuk kepala atau baju, kulit tidak menyembul dari baju, celana tidak menyembul dari jubah. Koreksinya dibuat sekecil mungkin, jadi gerakannya tetap sama.

Yang **tidak** dijaga: dua tokoh yang bersentuhan, benda selain bola, dan kain yang digerakkan angin (`angin/`, `bola/jas-angin.js`).

## Ekspresi (`npc/ekspresi.js`)
Muka yang ikut kejadian di geraknya, di atas `bola/muka-pahat.js` (tidak diubah). Garis waktunya sudah ada untuk 101 gerak umum; gerak bola memakai garis waktu di data geraknya.
```js
const E = YTEkspresi.pasang(THREE, gltf.scene, { benih: 'NPC-ibu' });   // pengganti YTMukaPahat.pasang
E.pose('laugh_01', t, { dur });                                         // gerak umum, tiap frame sesudah pose badan
E.pose('bola:sundul', t, { muka: gerak.muka, dunia: posisiBola });      // gerak bola, mata ikut bola
E.pose(null, t, { raut: 'haru', kuat: 2 });                             // satu raut, kuat 1-3
```
Gambar periksa: `npc/alat/lembar-ekspresi.cjs` (ekspresi) dan `npc/alat/potret-jaga.cjs` (sebelum dan sesudah anti tembus). Contoh: `npc/pratinjau-ekspresi.jpg`, `npc/pratinjau-jaga.jpg`. **Belum disetujui user.**

## Hasil uji semua gerak (25 Des 2026)
418 tokoh × 126 gerak (101 gerak umum dari YT-Perang tanpa senapan, 25 gerak bola), dibandingkan dengan Ronaldo. Pose diperiksa tiap ±0,25 detik, tanpa angin (`angin/`, `bola/jas-angin.js`), dan tanpa menilai apakah geraknya enak dilihat.

Tabel ini **sebelum** `npc/jaga.js` dipasang:

| Kelompok | Lulus | Yang bermasalah |
|---|---|---|
| 255 pemain | 98,7% | hampir semuanya `dive` dan `flip`: rambut tebal masuk tanah (213 pemain) |
| 9 pelatih | 86,8% | tangan menekan jas |
| 72 warga dan keluarga dewasa | 90,0% | `dive`, `flip`, gerak kiper, lipat tangan |
| 46 anak | 88,8% | kepala lebih besar: gerak kiper dan sundul (bola masuk kepala), berguling |
| 34 ibu dan nenek | 71,8% | tangan dan bola masuk gaun, duduk, meringkuk |

**Sesudah `npc/jaga.js`**: dari 3.942 gerak yang tidak lulus, tinggal 34 yang masih ditandai alat ukur.
- 30 di antaranya kain dengan kain, terutama jubah dua nenek waktu kaki bergerak cepat; 4 sisanya kepala mendongak atau tangan di pangkuan. Contoh yang paling parah sudah dilihat di gambar dan tidak kelihatan tembus.
- 794 gerak yang tadinya sudah lulus (8 tokoh contoh) dijalankan lewat `jaga.js` juga: semuanya tetap lulus. Gerak lain yang sudah lulus tidak diulang.
- Alat ukurnya dibuat lebih teliti setelah tabel di atas: kain yang jaringnya renggang dirapatkan, lapisan baju yang tertutup tidak dihitung. Pilihan lain: `LILIT` (ambang, bawaan 0,5) dan `PANDANG=1` (titik yang kelihatan dari luar tidak dihitung).
- Batasnya: pose berubah sedikit (lengan rata-rata sekitar 10 derajat); pelatih berjas yang melipat tangan jadi tangan di depan perut; betis bisa muncul dari ujung jubah waktu berlari. Yang belum dijaga: dua tokoh yang bersentuhan, benda selain bola, dan kain yang tertiup angin.

Data gerak umumnya tidak ada di repo ini; ambil dari YT-Perang lewat `tools/tripo/galeri-tripo.mjs`, lalu `npc/alat/panggang-gerak-umum.cjs`.
