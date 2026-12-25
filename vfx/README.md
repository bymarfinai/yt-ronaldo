# VFX dan jurus

79 efek dan 40 jurus untuk cerita bola. Semuanya bentuk 3D dan warna dari kode (tanpa berkas gambar), dan semuanya fungsi waktu: detik yang sama selalu menghasilkan gambar yang sama, jadi aman untuk render video. 1 satuan = 1 meter.

Tulisan di layar berbahasa Inggris (ceritanya berbahasa Inggris). Nama dan bentuk jurus rancangan sendiri.

| Berkas | Isi |
|---|---|
| `inti.js` | `YTVfx`: partikel, pita, selubung api, petir, bidang, `buat`, `buang`, `lambat` |
| `layar.js` | Pengolah gambar akhir: pendar, garis fokus, kilat, latar buram, abu-abu, kilas balik, pita bioskop, tulisan besar, 6 transisi |
| `makhluk.js` | Naga, elang, harimau, tangan raksasa, tembok, bambu, jaring laba-laba, ombak, es, jam, batu pijar |
| `dampak.js` | Rumput 3D yang rebah, terbakar, atau membeku mengikuti lintasan; bekas membara di tanah; ukuran dampak tiap unsur (`YTVfx.DAMPAK`) |
| `wajah.js` | Keringat, air mata, dan napas dingin yang menempel di kulit muka |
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

## Tipis atau tebal
Dua lapis (permintaan user, 25 Des 2026): yang alami (debu, asap, napas, keringat, air mata, angin) tipis dan tembus pandang seperti kabut, pakai bentuk partikel `kabut` dengan `tebal` 0,05–0,6; yang ajaib (api, petir, naga, tameng) tetap tebal bergaya kartun.
```js
const w = YTVfx.wajah(THREE, glbScene), e = YTVfx.buat(THREE, 'airMata', { wajah: w }); scene.add(e.grup); w.pasang(e);   // selesai: e.lepas()
```

## Dampak ke lapangan dan lawan
- Semua jurus: rumput di sekitar bola rebah, bekas lintasan gosong/membeku/membara, gawang dan papan bergetar, cahaya jurus menyinari sekitar, lampu berkedip untuk petir dan bayangan. Diatur `P.dampak({ t, dorong, garis, guncang, warna, nyala, di, lampu })`, dipanggil setelah `P.suasana` dan `P.kamera`.
- Gocek: dua lawan berlari mengadang. Reaksinya di data jurus, `lawan: [kanan, kiri]`: `terpental` (terlempar ke udara), `terlempar` (jatuh menyamping), `terputar` (berputar di tempat lalu terduduk), `tertipu` (meluncur di tempat kosong).
- Tekel: satu lawan menggiring bola ke arah penekel lalu terlempar (`lawan: ['terpental']`).

## Bidikan ala anime
Semua jurus punya potongan muka dan gerak lambat (disetujui user, 25 Des 2026):

| Jenis | Urutan |
|---|---|
| Tendangan | mata penendang → jurus → kiper kaget → gol → perayaan |
| Kiper | penendang dari belakang → tatapan kiper → jurus → bola ditahan (lambat) → penendang melongo |
| Adu jurus | mata penendang → tatapan kiper → bentrok → penendang melongo |
| Umpan | mata pengumpan → bola terbang → tatapan penerima → gol |
| Tekel | mata penekel → lawan kaget → kena (lambat) → lawan jatuh |
| Gocek | dari belakang dua lawan → mata → tenaga terkumpul → berpapasan → lawan duduk pusing |

Caranya: `c.segmen` di `jurus.js`, tiap isi `{ a, lama, laju, siapa, ek }` memperlambat waktu cerita mulai detik `a`, jadi gerak dan efek tidak perlu diubah. `X.waktu(s)` menerima detik layar; `c.dunia(s)` mengubahnya ke detik cerita dan `c.layar(w)` sebaliknya.
- Bidikan memakai tata bahasa umum anime olahraga dan siaran bola; jangan meniru adegan, jurus, atau nama dari kartun tertentu.

## Memakai jurus
```js
const P = await YTPanggungVfx(THREE, canvas, { gerak }), A = await P.pelaku(glbPenendang);
const J = YTJurus(P, A, { kiper, rekan, lawan, lawan2 }).siapkan('nagaApi');   // daftar: YTJurus.DAFTAR
P.gambar(J.waktu(t));                                                    // 0 … J.dur
```
Jurus memakai gerak yang sudah ada di `bola/gerak/ronaldo.json`. Tendangan selalu gol, jurus kiper selalu menahan. Di layar 9:16 kameranya menyesuaikan sendiri. Lapangannya lapangan uji; di episode, `P` diganti panggung stadion yang punya fungsi yang sama.

## Alat
```
node vfx/potret-vfx.cjs dist/vfx/cek.jpg efek konfeti,benturan 300 4        # atau: jurus, semua, 2/4; TEGAK=1 untuk 9:16
node vfx/potret-vfx.cjs dist/vfx/naga.mp4 jurus nagaApi 540 30              # video
for i in 1 2 3 4; do node vfx/cek-jurus.cjs $i/4 & done; wait                   # WAJIB setelah mengubah jurus: bola di dalam badan, badan di bawah tanah, pemain bertabrakan, kamera menembus
node vfx/pratinjau-vfx.cjs dist/vfx/hal                                     # halaman untuk user (perintah gambar sampulnya ada di kepala berkas)
```
Kiper, rekan, dan lawan diambil dari `dist/vfx/{kiper,rekan,lawan,lawan2}.glb` (salinan dari `bola/tokoh/pemain/`: IDN-maarten-paes, POR-bruno-fernandes, NED-virgil-van-dijk, NED-micky-van-de-ven). Tanpa berkas itu semua peran memakai Ronaldo.

Contoh hasil: `pratinjau-jurus.jpg`, `pratinjau-efek.jpg`.
