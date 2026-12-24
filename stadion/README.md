# Stadion

Satu mesin, banyak resep. Tiap stadion (3 fantasi + semua stadion asli yang dipakai klub dan timnas di `bola/`) dirakit saat dibuka dari resepnya, jadi tidak ada GLB raksasa di repo.

| Berkas | Isi |
|---|---|
| `rangka.js` | `YTRangka`: penumpuk bentuk `Tumpuk` (satu mesh per bahan) dan `denah` melengkung |
| `stadion.js` | `YTStadion.rakit(T, resep, opsi)`: lapangan, tribun, kursi, atap, muka gedung, lingkungan, ciri khas |
| `ruang.js` | `YTRuang.rakit(T, resep, letak, opsi)`: semua ruang di dalam gedung utama |
| `panggung-stadion.js` | `YTPanggungStadion`: langit, matahari, kamera untuk potret dan halaman pratinjau |
| `data/*.json` | resep; arti isiannya di `SKEMA.md`. `khusus.json` = perbaikan tangan per stadion, menimpa hasil riset |

## Alat
```
KOLOM=3 node stadion/potret-stadion.cjs dist/stadion/cek.jpg gelora-bung-karno,anfield luar,udara,tribun,lapangan,gawang,mulut 420
for i in 1 2 3; do node stadion/cek-potong.cjs $i/3 & done; wait         # WAJIB setelah mengubah stadion.js atau ruang.js: tidak ada bagian stadion yang memotong ruang dalam
for i in 1 2 3; do node stadion/cek-ruang.cjs $i/3 & done; wait          # perabot bertabrakan, pintu terhalang, ruang menembus tribun
for i in 1 2 3; do node stadion/cek-pandang.cjs $i/3 & done; wait       # kamera ruang nyangkut di dinding atau pintu (±2,5 menit)
node stadion/pratinjau-stadion.cjs dist/stadion/hal/index.html      # halaman putar untuk user
```
Semua stadion (dibagi 24 per lembar, 3 proses bersamaan) selesai ±1,5 menit. Contoh hasil: `pratinjau.jpg` (luar) dan `pratinjau-ruang.jpg` (dalam). Pandangan ruang memakai kunci dari `ruang.js`: terowongan, lorong, ganti, tamu, medis, pers, lobi, lounge, serambi, dan seterusnya.

Kunci tambahan di `khusus.json`: `sudutTinggi` (sudut ikut tribun yang tinggi), `galaTanah` (lereng rumput setinggi berapa bagian gedung), `atap.gelombang/punggung/bening/tutupPenuh`, `fasad.gembung/pola/renggang`, `kabelLintas`, `tambah` (ciri tambahan, mis. `derek`).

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

Pohon di sekitar stadion memakai `tempat/pohon.js` (muat sebelum `stadion.js`); letak kursi tidak berubah, sudah dicek di 235 stadion.
