# Stadion

Satu mesin, banyak resep. Tiap stadion (3 fantasi + semua stadion asli yang dipakai klub dan timnas di `bola/`) dirakit saat dibuka dari resepnya, jadi tidak ada GLB raksasa di repo.

| Berkas | Isi |
|---|---|
| `rangka.js` | `YTRangka`: penumpuk bentuk `Tumpuk` (satu mesh per bahan) dan `denah` melengkung |
| `stadion.js` | `YTStadion.rakit(T, resep, opsi)`: lapangan, tribun, kursi, atap, muka gedung, lingkungan, ciri khas |
| `huruf.js`, `sponsor.js`, `papan.js` | Papan nama, layar digital, dan ruang iklan (lihat "Papan nama, layar, dan iklan"). Muat berurutan **setelah `rangka.js`, sebelum `selasar.js`** |
| `selasar.js` | `YTSelasar`: lorong penonton, gerbang putar, tangga ke tribun, lantai di balik kaca, aula masuk (lihat "Muka gedung" di bawah). Muat **setelah `rangka.js`, sebelum `stadion.js`** |
| `ruang.js` | `YTRuang.rakit(T, resep, letak, opsi)`: semua ruang di dalam gedung utama |
| `panggung-stadion.js` | `YTPanggungStadion`: langit, matahari, kamera untuk potret dan halaman pratinjau |
| `lingkungan.js` | `YTLingkungan`: kota di sekeliling stadion sampai 2 km (lihat bagian di bawah) |
| `tekstur.js` | `YTTekstur`: tekstur semua permukaan dan helai rumput 3D di dekat kamera |
| `suasana.js` | `YTSuasana`: langit berawan, pantulan langit, celah dan sudut yang menggelap, bayangan tajam di dekat kamera |
| `hidup.js` | `YTHidup`: pohon, mobil, motor, bus yang rinci di dekat kamera, dan orang dari `npc/` |
| `gerak-orang.json` | gerak jalan dan naik motor untuk orang di jalan (dari `alat/panggang-gerak.cjs`) |
| `pratinjau-hp.cjs` | halaman uji kelancaran di HP (GBK, Anfield, Braga) |
| `tebing.js` | `YTTebingStadion`: tebing batu retak untuk ciri `tebing` (Braga) |
| `kota/<id>.kota` | data peta 2 km tiap stadion, dibaca `lingkungan.js` |
| `data/*.json` | resep; arti isiannya di `SKEMA.md`. `khusus.json` = perbaikan tangan per stadion, menimpa hasil riset |

## Alat
```
KOLOM=3 node stadion/potret-stadion.cjs dist/stadion/cek.jpg gelora-bung-karno,anfield luar,udara,tribun,lapangan,gawang,mulut 420
for i in 1 2 3; do node stadion/cek-potong.cjs $i/3 & done; wait         # WAJIB setelah mengubah stadion.js atau ruang.js: tidak ada bagian stadion yang memotong ruang dalam
for i in 1 2 3; do node stadion/cek-ruang.cjs $i/3 & done; wait          # perabot bertabrakan, pintu terhalang, ruang menembus tribun
for i in 1 2 3; do node stadion/cek-pandang.cjs $i/3 & done; wait       # kamera ruang nyangkut di dinding atau pintu (±2,5 menit)
for i in 1 2 3 4; do node stadion/cek-kota.cjs $i/4 & done; wait         # lingkungan 2 km: benda di dalam bangunan atau stadion, melayang, kamera terhalang (±6 menit; FOTO=folder menyimpan foto kecil)
for i in 1 2 3 4; do node stadion/cek-papan.cjs $i/4 & done; wait        # papan nama ada, papan di plaza tidak menyentuh apa pun, spanduk tidak bertumpuk (±1 menit)
for i in 1 2 3 4; do node stadion/cek-selasar.cjs $i/4 & done; wait      # orang menembus gedung, aula masuk tertabrak, kamera gerbang tertutup (±1 menit)
node stadion/potret-kota.cjs dist/stadion/kota.jpg emirates-stadium,maracana kota,kotaJauh,cakrawala,jalan,peta 760   # RUANG=1 ikut merakit ruang dalam
node stadion/pratinjau-stadion.cjs dist/stadion/hal/index.html      # halaman putar untuk user (data kota digabung menjadi paket hal/kota/00.bin …)
```
Semua stadion (dibagi 24 per lembar, 3 proses bersamaan) selesai ±1,5 menit. Contoh hasil: `pratinjau.jpg` (luar) dan `pratinjau-ruang.jpg` (dalam). Pandangan ruang memakai kunci dari `ruang.js`: terowongan, lorong, ganti, tamu, medis, pers, lobi, lounge, serambi, dan seterusnya.

Kunci tambahan di `khusus.json`: `sudutTinggi` (sudut ikut tribun yang tinggi), `galaTanah` (lereng rumput setinggi berapa bagian gedung), `atap.gelombang/punggung/bening/tutupPenuh`, `fasad.gembung/pola/renggang`, `kabelLintas`, `tambah` (ciri tambahan, mis. `derek`).

## Muka gedung (bisa dimasuki)
- Muka gedung hanya kulit luar; di baliknya ada isi sungguhan. Jalurnya: plaza → aula masuk (`aula`) → lobi asli dari `ruang.js` → lorong → lapangan. Penonton masuk lewat gerbang berpintu dan pagar putar (`dasar`), lalu naik tangga ke tribun (`tangga`) kalau di bawah tribun cukup dalam.
- Posisi pintu lobi dipakai bersama lewat `YTRangka.lobi(id, tx)`; jangan dihitung sendiri di satu berkas saja.
- Bahan khusus di `rangka.js` (ditulis di belakang warna): `|bening` kaca yang tembus dari depan dan memantulkan langit dari samping, `|dalam` permukaan di dalam gedung yang terang sendiri, `|cat` cat halus tanpa tekstur.
- `rakit()` mengembalikan `orang` (`diam`, `rute`): orang yang berdiri di dalam dan yang keluar masuk gerbang. `lingkungan.js` yang memasangnya. Orang yang akan menembus bagian gedung dibuang oleh `saring`.
- Pandangan baru: `masuk` (aula), `gerbang`, `selasar`. Kamera bebas untuk memeriksa: `BIDIK=x/y/z/xl/yl/zl/fov` dengan pandangan `bidik0`, `bidik1`, ….
- Muka `bantal` (kulit gembung) tetap tidak tembus pandang di atas, seperti aslinya. Stadion pendek tidak punya tangga di selasar karena ruang di bawah tribunnya tidak cukup.
- Contoh hasil: `pratinjau-selasar.jpg`.
- Tata letak selasar, gerbang, dan aula adalah **rancangan sendiri**, sama polanya di semua stadion, bukan denah asli.

## Papan nama, layar, dan iklan (`papan.js`)
- **Nama stadion**: huruf timbul di atas aula masuk dan papan besar di dua sisi gedung. Stadion yang namanya dibeli perusahaan ditulis dengan nama netral (tabel `NAMA` di `papan.js`, mis. Emirates → Arsenal Stadium, Allianz Arena → Arena München), supaya tidak ada merek sungguhan. Sebagian nama netral itu **karangan sendiri** (kota atau klubnya), bukan nama resmi. Tiga stadion kecil (al-shamal-sc, sultan-agung, centennial-stadium) hanya punya nama di atas pintu karena dindingnya terlalu pendek; 16 stadion yang plazanya sempit tidak punya videotron, hanya layar tegak.
- **Layar hidup** (`layar`): papan skor di dalam stadion (pandangan `skor`, ada di semua stadion), videotron di plaza, TV di lorong dan di ruang dalam. Isinya berganti tiap 6 detik: nama stadion, skor dan waktu, iklan, ajakan mendukung. Atur dari adegan: `S.kini().papan.atur({ tuan: { nama, warna: [a, b] }, tamu: {…}, skor: [2, 1] })`, `papan.layar('nama' | 'skor' | 'iklan' | 'sorak' | 'gol')` untuk mengunci satu isi, `papan.layar(null)` untuk bergiliran lagi. Waktu dan geraknya mengikuti `S.gambar(detik)`.
- **Ruang iklan**: papan keliling lapangan, pita layar di depan tribun atas, spanduk muka gedung, layar tegak di plaza, poster di lorong, latar wawancara. Isinya satu daftar di **`sponsor.js`**; sekarang ajakan memasang iklan. Kalau sudah ada sponsor, tambahkan satu baris (nama, warna, alamat gambar logo, tempatnya) dan semua stadion ikut berganti.
- Bidang bergambar dibuat dengan `B.gambar(jenis, [kiri bawah, kanan bawah, kanan atas, kiri atas], uv)`; `papan.pasang(grup)` memberi gambarnya. Huruf: Barlow Condensed (SIL Open Font License 1.1), garis luarnya disimpan di `huruf.js`.
- Contoh hasil: `pratinjau-papan.jpg`. Potret dengan penonton: `LAYAR=skor,nama node npc/potret-penonton.cjs …`.

## Sambungan stadion ↔ ruang
Meter untuk tokoh 1,75 m, y ke atas, lapangan 72 × 48 m di titik asal, tribun utama di z negatif dan menghadap +z.
`letak` dikirim `stadion.js`:
- `z0` = z bibir depan tribun utama (±-28). Jarak `d` dihitung ke belakang dari situ: `z = z0 - d`.
- `y0` = tinggi lantai ruang (0, atau .72 kalau pemain turun tangga ke lapangan).
- `tx` = x tengah terowongan pemain; lebar bersihnya 3,6, tinggi 2,7. `stadion.js` membuat dinding terowongan d -0,1 … 5,2 (bagian yang membelah tribun); `ruang.js` mulai dari d 5,2.
- Kotak ruang: x -27 … 27, d 5,3 … 21,2, tinggi plafon paling banyak 3,2 dari `y0`. Tidak boleh keluar dari kotak ini. Di luar terowongan, bagian d 5,3 … 11 hanya setinggi 1 + d × .33.
- `lounge` = null atau `{ d, y, lebar, dalam, tinggi }`: ruang VIP di atas, sisi depannya kaca menghadap lapangan (kacanya dibuat `stadion.js`).
- `turun(x)` = seberapa jauh tribun utama melengkung mundur di x; ruang di ujung ikut mundur. Tanpa ini ruang menembus tribun yang melengkung.
- `serambi` = null atau `{ z, lebar, dalam, tinggi }`: lorong penonton di bawah tribun seberang, terbuka ke +z.
Kalau tribun utama lebih tipis dari ruangnya, `gedungUtama` menutup sisanya dan lantai dasar muka gedung di jalur ruang (|x| < 28) dikosongkan.
Setelah `rakit`, WAJIB panggil sekali `YTRuang.kosongkan(T, grupStadion, hasil)` sebelum ruang ditambahkan ke grup: bagian stadion yang masih masuk ruang dipotong. `panggung-stadion.js` sudah melakukannya.
Hasil `ruang.js`: `{ grup, pandangan: [{ kunci, nama, mata: [x,y,z], lihat: [x,y,z], fov }], berdiri: { kunci: [x,y,z,putar] } }`. Bagian yang boleh disembunyikan kamera bernama awalan `lepas_`.

Tanpa kota, pohon di sekitar stadion memakai `tempat/pohon.js` (muat sebelum `stadion.js`). Di dalam kota dipakai pohon `hidup.js`, supaya tekstur dan cahayanya sama dengan sekelilingnya.

## Lingkungan 2 km
`panggung.tampil(resep, { kota: bufferKota, kompleks })` (atau cukup `bufferKota`) memasang kota di sekeliling stadion; tanpa `bufferKota` lingkungan lama (rumah dan pohon di dekat stadion) tetap dipakai. Muat `stadion/kompleks.js` dan `stadion/lingkungan.js` sebelum `panggung-stadion.js`, dan ambil hanya `kota/<id>.kota` (30–700 KB) dan `kompleks/<id>.json` (paling besar ±50 KB) stadion yang dibuka.
Pandangan tambahan: `kota`, `kompleks` (hanya kalau ada stadion kecil, arena, atau lapangan besar di dekatnya), `kotaJauh`, `cakrawala`, `jalan`, `peta`. Opsi `tekstur` (bawaan 4096; HP: 2048).

- **Dari peta asli:** letak dan bentuk bangunan, jalan, rel, jembatan, sungai, laut, taman, lapangan, tempat parkir, pohon dan lampu yang tercatat, tiang listrik, dan tinggi tanah.
- **Perkiraan:** tinggi bangunan yang tidak tercatat (`tinggiAsli` di kepala berkas = bagian yang tinggi aslinya diketahui; di Indonesia hampir 0), warna dan jendela bangunan, mobil, orang, kereta, perahu, pohon di hutan dan taman, serta sisi mana yang jadi tribun utama (dianggap barat; ganti di tabel `UTAMA` di `padat.py`). Kelengkapan peta berbeda per kota.
- **Di luar 2 km:** bentuk gunung dan laut asli sampai 14 km, tetapi pola kotanya cerminan dari dalam lingkaran, bukan kota sungguhan.
- 3 stadion fantasi meminjam kota Melbourne, Sheffield, dan Garut.
- Lapangan model 72 m, aslinya 105 m, jadi kota dikecilkan 72/105 supaya sebanding dengan stadion.

Membuat ulang datanya (±10 menit, butuh ±4 GB sementara):
```
pip install pyarrow numpy scipy pillow shapely
python3 tools/peta/ambil.py <folder kerja> [id,…]                  # RILIS=… kalau rilis Overture yang tertulis sudah ditarik
python3 -I tools/peta/padat.py <folder kerja> stadion/kota [id,…]
python3 -I tools/peta/kompleks.py <folder kerja> stadion/kota stadion/kompleks [id,…]
```
Stadion baru: tambahkan `id lintang bujur` titik tengah lapangannya ke `tools/peta/titik.txt`.

### Tekstur dan rumput (`tekstur.js`)
Muat `stadion/tekstur.js` sebelum `panggung-stadion.js`; tanpa berkas itu tampilannya polos seperti dulu. 16 tekstur (rumput, beton, aspal, paving, bata, genteng, plester, logam, kayu, kain, karet, daun, pasir, plastik, ubin, kulit kayu) dibuat kode saat pertama dipakai, jadi tidak ada berkas gambar. Bahan dipilih dari nama bagian dan warnanya (`pilih` di `tekstur.js`; tanah dan gedung kota di shader `lingkungan.js`; jalan dan lapangan di `kompleks.js`).
- Helai rumput 3D tumbuh di rumput sekitar kamera saja (tinggi kamera di bawah 16), bergoyang, dan mengambil warna serta tinggi dari tanah di bawahnya. `panggung.gambar(detik)` menggerakkannya; tanpa `detik` rumputnya diam.
- Pilihan panggung: `{ helai: 1 }` kepadatan helai (0 = tanpa helai, ±1 juta segitiga pada 1; coba 0,35 di HP), `{ polos: true }` tanpa tekstur stadion dan helai.
- Di luar panggung: `YTTekstur.pasang(T, kini)` setelah stadion lengkap, lalu `R = YTTekstur.rumput(T, renderer, kini, { helai })`, `R.perbarui(kamera, detik)` tiap gambar, `R.buang()`.
- Semua tekstur perkiraan, bukan dari foto stadionnya. `POLOS=1` pada alat potret = tanpa tekstur, untuk membandingkan. Contoh: `pratinjau-tekstur.jpg`.

### Kompleks olahraga dan jalan di dekat stadion (`kompleks.js`)
Stadion kecil bertribun undak, arena beratap, lapangan per olahraga (garis, gawang, net, ring, pagar jaring), kolam renang, jalan dengan kerb, trotoar, marka dan zebra (dalam ±386 satuan), gerbang, palang, pos jaga, lampu taman, bangku, gerobak, sepeda motor (Asia Tenggara).
- **Dari peta asli:** letak dan bentuk luar stadion kecil, arena, lapangan, kolam, jalan, gerbang; jenis olahraga tiap lapangan kalau tercatat.
- **Perkiraan:** tinggi dan jumlah undakan, sisi yang beratap, bentuk atap arena, warna kursi (warna stadion utama), warna lapangan, jumlah lajur jalan, jenis olahraga yang tidak tercatat (ditebak dari ukuran), letak lampu taman, bangku, dan gerobak. Tanah di bawah lapangan diratakan.
- Tanpa `kompleks/<id>.json` jalannya tetap rinci, tetapi stadion kecil dan arena kembali menjadi gedung biasa.
- Lihat dari dekat: `node stadion/potret-kota.cjs keluar.jpg gelora-bung-karno kompleks,118/5/-30/140/2/-120/60`

**WAJIB mencantumkan sumber** di deskripsi video dan halaman yang memakai kota ini: "Data peta © kontributor OpenStreetMap, Overture Maps Foundation" (lisensi ODbL, berlaku juga untuk isi folder `kota/` dan `kompleks/`). Ketinggian: Terrain Tiles (Mapzen/AWS Open Data).

## Langit, kedalaman, pohon, kendaraan, dan orang
Muat berurutan: `tekstur.js`, `suasana.js`, `hidup.js`, `tebing.js`, `npc/penonton.js`, baru `panggung-stadion.js`. Kalau salah satunya tidak dimuat, bagian itu kembali ke bentuk lama. Contoh: `pratinjau-suasana.jpg`. `stadion/tebing.js` = `YTTebingStadion`; `tempat/tebing.js` = `YTTebing` (contoh yang pecah), jadi keduanya boleh dimuat bersama.
```js
const P = await YTPenonton.siap(THREE, YTHidup.gabungGerak(penontonJson, gerakOrangJson));       // stadion/gerak-orang.json
const S = await YTPanggungStadion(THREE, canvas, glb, { npc: { P, resep: penontonStadionJson } });   // resep boleh kosong
await S.tampil(resep, { kota, kompleks }); S.lihat('jalan'); S.gambar(detik);                       // detik menggerakkan awan, daun, dan orang
```
- **Relief** (`tkR` di `tekstur.js`): dinding, paving, genteng, dan beton di dekat kamera (sampai ±50 m) tampak menonjol dan bercelah serta saling membayangi walau permukaannya datar. Tepi bentuknya sendiri tetap lurus. Jendela gedung kota dihitung masuk ke dalam dinding. Tebing Braga titiknya benar-benar digeser.
- **Kedalaman**: `YTSuasana.kedalaman` menggambar ke layar perantara lalu menggelapkan celah. HP yang berat: `{ kedalaman: false }`, `{ halus: 0 }` (tanpa penghalusan tepi), `{ bayanganDekat: 1024 }`, `{ langit: 1024 }`.
- **Bayangan dekat** hanya hidup kalau kamera di bawah ±60 m dari tanah; bayangan gedung kota tetap dari gambar tanah.
- **Benda dekat dan jauh**: yang dekat kamera memakai bentuk rinci (`JR` di `hidup.js` = jarak dan jumlah terbanyak), sisanya ringan.
- **Orang**: 12 bentuk NPC penonton, kulit dan kerudung mengikuti resep penonton stadion itu. Sebagian berdiri, sampai ±620 orang berjalan bolak-balik di halaman stadion, trotoar, dan jalan setapak lewat jalur yang bebas halangan. Letaknya hanya bergantung pada `detik`, jadi video yang digambar ulang hasilnya sama. Pengendara motor memakai helm dan memegang setang. Orang yang terlalu dekat dengan tiang, bangku, pohon, atau kendaraan dibuang. Mobil, motor, dan bus masih diam.
- **Gerak jalan dan naik motor** ada di `gerak-orang.json` (dibuat `LEMBAR=dist/gerak.jpg node stadion/alat/panggang-gerak.cjs stadion/gerak-orang.json`). WAJIB digabung sebelum `siap` seperti contoh di atas; tanpa itu semua orang diam.
- **Benda kecil**: kios jajan, gerobak, halte, dan patung punya bentuk rinci sendiri (`BENDA` di `hidup.js`); lampu, bangku, tong sampah, gerbang, dan alat olahraga mendapat bahan menurut warnanya (`kelas`: besi bercat, kayu, batu, papan, genteng). Patungnya bola perunggu di atas tiang, bukan orang.
- **Tebing Braga**: tinggi puncaknya mengikuti lereng bukit asli (data ketinggian ±30 m, jadi hanya garis besarnya); retakan dan bentuk batunya karangan. Kotanya diputar 180° dengan `tools/peta/balik.py` supaya tebingnya ada di sisi bukit.
- **Mode ringan (HP)**: `{ mutu: 'ringan' }`, atau `'otomatis'` (ringan di layar sentuh). Tanpa helai rumput, relief, dan kedalaman; benda per jenis dibatasi (`JATAH` di `lingkungan.js`). Segitiga GBK turun dari ±7,4 menjadi ±2,6 juta (`jalan`). Belum diukur di HP sungguhan. Halaman ujinya: `node stadion/pratinjau-hp.cjs dist/hp`.
