# VFX dan jurus

79 efek dan 40 jurus untuk cerita bola. Semuanya bentuk 3D dan warna dari kode (tanpa berkas gambar), dan semuanya fungsi waktu: detik yang sama selalu menghasilkan gambar yang sama, jadi aman untuk render video. 1 satuan = 1 meter.

Tulisan di layar berbahasa Inggris (ceritanya berbahasa Inggris). Nama dan bentuk jurus rancangan sendiri.

| Berkas | Isi |
|---|---|
| `inti.js` | `YTVfx`: partikel, pita, selubung api, petir, bidang, `buat`, `buang`, `lambat` |
| `layar.js` | Pengolah gambar akhir: pendar, garis fokus, kilat, latar buram, abu-abu, kilas balik, pita bioskop, tulisan besar, 6 transisi |
| `makhluk.js` | Naga, elang, harimau, tangan raksasa, tembok, bambu, jaring laba-laba, ombak, es, jam, batu pijar |
| `efek.js` | Daftar efek `YTVfx.efek` (kelompok, nama, contoh) |
| `jurus.js` | `YTJurus`: 40 jurus lengkap dengan kamera, tulisan, dan reaksi |
| `panggung-vfx.js`, `contoh.js` | Lapangan uji dan contoh tiap efek |

## Memakai satu efek di adegan
```js
const e = YTVfx.buat(THREE, 'jejakApi', { jalur: t => [0, .2, t * 8], mulai: 0, akhir: 1.5 });
scene.add(e.grup);
const L = YTVfx.layar(THREE, renderer); L.ukuran(1080, 1920);
// tiap frame:
e.waktu(t, kamera); L.gambar(scene, kamera, { garis: .6, vinyet: .3 });   // pengganti renderer.render
// selesai:
scene.remove(e.grup); YTVfx.buang(e);
```
- Isian umum: `p` letak, `jalur(t)` letak benda bergerak, `mulai`/`akhir` detik, `w0 w1 w2` warna inti, tengah, tepi, `besar`.
- Efek kelompok "Layar dan transisi" tidak punya benda; ambil isiannya dari `YTVfx.buat(THREE, 'kilasBalik').post(t)`. `tahunKemudian` dan `judul` menerima `{ teks: '10 years later' }`.
- Gerak lambat dan waktu berhenti: detik gerak pemain = `YTVfx.lambat(t, mulai, lama, laju)`.
- Pendar hanya muncul lewat `YTVfx.layar`; dengan `renderer.render` biasa api dan petir terlihat datar.

## Memakai jurus
```js
const P = await YTPanggungVfx(THREE, canvas, { gerak }), A = await P.pelaku(glbPenendang);
const J = YTJurus(P, A, { kiper, rekan, lawan }).siapkan('nagaApi');   // daftar: YTJurus.DAFTAR
P.gambar(J.waktu(t));                                                    // 0 … J.dur
```
Jurus memakai gerak yang sudah ada di `bola/gerak/ronaldo.json`. Tendangan selalu gol, jurus kiper selalu menahan. Di layar 9:16 kameranya menyesuaikan sendiri. Lapangannya lapangan uji; di episode, `P` diganti panggung stadion yang punya fungsi yang sama.

## Alat
```
node vfx/potret-vfx.cjs dist/vfx/cek.jpg efek konfeti,benturan 300 4        # atau: jurus, semua, 2/4; TEGAK=1 untuk 9:16
node vfx/potret-vfx.cjs dist/vfx/naga.mp4 jurus nagaApi 540 30              # video
for i in 1 2; do node vfx/cek-jurus.cjs $i/2 & done; wait                   # WAJIB setelah mengubah jurus: bola di dalam badan, badan di bawah tanah, pemain bertabrakan, kamera menembus
node vfx/pratinjau-vfx.cjs dist/vfx/hal                                     # halaman untuk user (perintah gambar sampulnya ada di kepala berkas)
```
Kiper, rekan, dan lawan diambil dari `dist/vfx/{kiper,rekan,lawan}.glb` (salinan dari `bola/tokoh/pemain/`: IDN-maarten-paes, POR-bruno-fernandes, NED-virgil-van-dijk). Tanpa berkas itu semua peran memakai Ronaldo.

Contoh hasil: `pratinjau-jurus.jpg`, `pratinjau-efek.jpg`.
