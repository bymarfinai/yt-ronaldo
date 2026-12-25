# Pemain bola kartun (titipan sementara)

549 pemain **aktif** dari 61 timnas, dibuat dari cetakan karakter yang sama dengan seri Opa Jenderal. Folder ini dititipkan di sini sampai repo cerita bola dibuat; tidak dipakai episode mana pun. Tokoh dari cetakan ini dinilai user **kurang mirip**; bintang sekarang dibuat lewat jalur pahatan di bawah.

## Isi

| Berkas | Isi |
|---|---|
| `pemain.js` | satu baris per pemain: nama, nomor timnas, kulit, rambut, brewok, ciri muka dan badan. Arti kodenya di atas berkas |
| `klub.js` | jersey kandang 192 klub musim 2026/27 |
| `pindah.js` | siapa main di klub mana, dan nomornya (dicek 23 Des 2026) |
| `tim.js` | jersey kandang 61 timnas, dan pembaca semua berkas di atas |
| `tokoh/ronaldo.glb` | Ronaldo pahatan Tripo, ber-rig, muka bisa berubah (disetujui disimpan 24 Des 2026); `ronaldo-ekspresi.jpg` = lembar mukanya, `ronaldo-gerak-bola.jpg`, `-2.jpg`, `-3.jpg` = lembar gerak bolanya |
| `tokoh/messi.glb` | Messi, diracik dari badan Ronaldo **tanpa Tripo** (24 Des 2026); `messi.jpg` = bentuknya, `messi-ekspresi.jpg` = lembar mukanya, `messi-selebrasi.jpg` = selebrasinya. Mukanya dinilai user "jauh lebih mirip" (24 Des 2026) |
| `alat/pahat/halus-leher.py` | meratakan pantulan cahaya yang belang di tengkuk; sudah dipasang di `ronaldo.glb` dan `messi.glb` (disetujui user 25 Des 2026). Hanya arah permukaannya yang berubah; bentuk, tekstur, dan gerak sama |
| `tokoh/pemain/<id>.glb` | **564 karakter** dari gambar kiriman user: 541 pemain dan 23 pelatih berjas (id berawalan `PEL-`). Muka depan, samping, dan belakang mengikuti gambarnya (±2 MB per karakter). 90 yang pertama disetujui user 24 Des 2026, 474 sisanya 25 Des 2026. Lembar mukanya: `tokoh/pemain.jpg` (90 pertama), `tokoh/pemain-2.jpg` (174 berikutnya), lalu `tokoh/pemain-3.jpg` dan `tokoh/pemain-4.jpg` (300 terakhir) |
| `muka-pahat.js` | mesin ekspresi tokoh pahatan: 17 ekspresi, kedip, lirik, mulut bicara |
| `bola.js` | bola klasik hitam-putih, gawang berjaring, dan pemutar gerak bola |
| `gerak/ronaldo.json` | 24 gerak siap putar. **Semua disetujui user 24 Des 2026** untuk dipakai sebagai stok gerak: umpan dan oper (`umpan` = tahan lalu oper, oper, terobosan, umpanJauh, umpanLambung, umpanSilang), tembak (tendangan, sundul, salto), kiper (terbang = tepis atas, terbangBawah, terbangTangkap, tepisMistar, tinju, tangkap, selamatkan), olah bola (giring, juggling, tekel), reaksi (selebrasi, kecewa, protes, kalah, tepuk). Jangan ubah tampilannya tanpa izin user |
| `gerak/messi.json` | 17 gerak Messi. 10 gerak kaki dicerminkan karena Messi kidal; selebrasinya sendiri `selebrasiLangit` (dua telunjuk ke langit). Gerak kiper dan selebrasi lompat putar (ciri Ronaldo) sengaja tidak dipasang. Belum disetujui user |
| `alat/lapis-bola.js`, `adegan-bola.js`, `panggang.cjs` | pembuat gerak bola + gerbang mutunya |
| `pratinjau-bola.cjs`, `lembar-bola.cjs` | halaman putar gerak bola, lembar kontak |
| `alat/`, `pratinjau-tokoh.cjs`, `lembar-muka.cjs` | pembuat tokoh pahatan, halaman putar, lembar ekspresi |
| `potret.mjs` | potret kecil semua pemain → `dist/bola/timnas.webp`, `klub.webp` |
| `pratinjau.mjs` | halaman pencarian + pemain 3D yang bisa diputar → `dist/bola/index.html` |

## Tokoh pahatan (jalur yang dipakai untuk pemain bintang)

Gambar acuan → Tripo → diringankan sendiri → rig → muka dipisah. Gayanya memang beda dari Opa dan infantri (kepala kotak besar, tangan kartun 4 jari); khusus cerita bola.

1. **Gambar acuan dulu**, gaya mainan kartun, badan utuh, pose A, tanpa logo. User yang memilih gambarnya. Jangan langsung text-to-3D: hasilnya jadi mirip anak kecil.
2. Tripo image-to-model sekali, unduh GLB.
3. Ringankan sendiri: `node bola/alat/ringankan.mjs hd.glb ringan.glb 0.032` (±40 ribu segitiga, 0 kredit). **Jangan pakai Smart Low Poly Tripo** (permintaan user, hemat kredit).
4. Impor yang ringan ke Tripo, rig Mixamo, unduh sebagai `rig.glb`.
5. Di folder kerja yang berisi `rig.glb`, jalankan berurutan `bola/alat/pahat/siapkan.py`, `bersih.py`, `halus.py`, `pisah.py` → `jadi.glb`. Perlu numpy, scipy, Pillow. Letak mata, pupil, alis, mulut, dan warna acuan di `bersih.py` dan `pisah.py` diukur untuk Ronaldo: **ukur ulang per orang** dari `depan.png` (satuan piksel 1000 × 1000).
6. Periksa: `cek-tokoh.mjs`, `uji-gerak.cjs` (`TOKOH=1`), `lembar-muka.cjs`, lalu tunjukkan ke user.

```js
const F = YTMukaPahat.pasang(THREE, gltf.scene);              // butuh mesh "muka" di GLB-nya
F.pose(detik, { expr: 'gol', talk: 0, look: [0, 0] });        // tiap frame; daftar ekspresi: YTMukaPahat.MUKA
```

Ronaldo diuji 24 Des 2026: 129/138 gerak lulus; 9 yang gagal semuanya gerak bersenapan. Yang belum ada: air mata; mulut bicara belum disambung ke suara. "Cemas" dan "takut" masih mirip, dan garis lingkar mata terlihat dari dekat saat terpejam. Di galeri, gerak `football_*` ikut menampilkan senapan; sembunyikan untuk pemain bola.

## Tokoh racikan, tanpa Tripo (keputusan user 24 Des 2026: jangan pakai Tripo lagi)

Pemain bintang berikutnya diracik dari `ronaldo.glb`: rangka, bobot, dan ukuran badan tetap, jadi mesin muka dan semua gerak langsung cocok. Contoh lengkapnya `alat/pahat/racik-messi.py`:

```
python3 bola/alat/pahat/racik-messi.py bola/tokoh/ronaldo.glb bola/tokoh/messi.glb     # numpy, scipy, Pillow, scikit-image; ±10 detik
```

- Yang diubah: warna kulit, bentuk rahang, dagu, hidung, dan kuping (`bentuk`), brewok (`brewok`: warna + tebal), rambut baru dari helai (`helai`, `busur`), alis, warna mata, dan baju. Jambul lama ditekan ke batok lalu tertutup rambut baru.
- Rambut harus tipis di samping dan tengkuk (batas `ye` di skrip). Kalau tidak, bentuknya mekar seperti jamur dan bola bisa menyerempet.
- Pemain kidal: `KIDAL=oper,tendangan,… node bola/alat/panggang.cjs …` (`alat/kidal.js`).
- Gerak tetap wajib dipanggang ulang per tokoh supaya gerbang mutunya jalan dengan bentuk kepala yang baru.

### 90 pemain dari gambar user (depan, belakang, samping)

Muka 90 pemain (2 lembar timnas Indonesia, Chelsea, Arsenal, Spurs, MU, City, Liverpool) dibentuk dari tiga gambar kiriman user. Gambarnya sendiri tidak disimpan di repo (`bola/alat/acuan/` tidak di-commit). Hasilnya ada di `tokoh/pemain/`: jangan ubah tampilannya tanpa izin user. Badan dan rangkanya sama dengan Ronaldo, jadi gerak dipanggang per pemain dengan `alat/panggang.cjs`.

1. Potong lembar: `ambil-acuan.py` (depan), `ambil-belakang.py`, `ambil-samping.py`, lalu `ambil-dagu.py` untuk lembar `desain-kepala/` (gambarnya menyertakan leher; tanpa langkah ini leher ikut dihitung muka dan mukanya kepanjangan). Rambut yang lebih tinggi dari bingkai dirapatkan otomatis di atas dahi (`rendahkan()` di `kepalaLembar.py`); log-nya menulis `PUNCAK DIRENDAHKAN`. Sebelum 25 Des 2026 puncaknya terpotong rata.
2. `node bola/alat/resep.cjs dist/bola/resep.json`, wajib diulang setiap `acuan.json` berubah.
3. `python3 bola/alat/pahat/racik.py dist/bola/resep.json <folder keluar> <id …>` (±60 detik per tokoh, 4 berjalan bersamaan).
4. `GLTF_MODULES=<folder>/node_modules node bola/alat/ringankan-pemain.mjs bola/tokoh/pemain <hasil racik.glb …>`: jala rambut disederhanakan, muka dan badan tidak disentuh. Hasil racik mentah (3–6 MB) jangan di-commit.

- `samping.py`: rambut dari gabungan tiga gambar, profil batok, tengkuk, rahang, dan cat samping. Garis cukur yang salah terbaca diberi `"belakang": {"batas": [[x, y], …]}` di `acuan.json`.
- `mulus.py`: kulit **satu warna dan halus seperti Ronaldo** (permintaan user 24 Des 2026); dari gambar hanya brewok, cukuran, dan tahi lalat yang diambil. `profil()` menyamakan hidung, bibir, dagu, dan dahi dengan siluet samping tanpa mengubah tampak depan.
- Pilihan tambahan di `acuan.json`: `bintik` (bintik muka), `anting` (warna cincin di kedua kuping), `antingBentuk` (`mutiara` = bola kecil), `ujung` (ujung untai pirang, dipasang sebagai butiran 3D oleh `ujung.py`), `garis` (garis cukur di pelipis dan tengkuk), `tengkukRapi` (untai sempit yang menggantung sendirian di tengkuk dibuang; hanya untuk yang butuh), `keriput` (sisa garis senyum tidak dianggap tahi lalat), `kupingLepas` (rambut panjang diselipkan ke belakang telinga).
- Pembetul cacat di `acuan.json` (semua bawaan mati, jadi pemain yang sudah disetujui tidak berubah):

| Gejala di potret | Opsi |
|---|---|
| Poni bolong, atau gumpal rambut di dahi dan alis | `tambal`: `{"depan": [["+", [x, y], [x, y], …], ["-", …]], "samping": […]}`, poligon yang menambah atau membuang masker rambut |
| Pipi kelebaran karena ikal di bawah atau belakang kuping ikut terbaca muka | `tambal` dengan sisi `siluet`: `{"siluet": [["-", [x, y], [x, y], …]]}` dalam titik gambar depan |
| Langit tembus di garis rambut | Cek dengan `node bola/alat/lubang.cjs a.glb …` (daftar sudut kamera yang bolong; celah antar-untai gimbal dan di bawah poni itu wajar) |
| Bekas gelap di pelipis (ujung alis atau sisa rambut di gambar samping ikut jadi kulit) | `tambal` dengan sisi `noda`: `{"noda": [["+", [x, y], [x, y], …]]}` dalam titik gambar samping |
| Kerutan bawah mata atau antar-alis jadi goresan gelap | `tambal` dengan sisi `nodaDepan`: poligon dalam titik gambar depan, disapu jadi warna kulit |
| Rambut terang atau uban di tepi kepala hilang karena terbaca latar | `tambal` sisi `siluet` dengan tanda "+" |
| Titik gelap di ujung senyum | Disapu sendiri untuk yang tidak berkumis. Kalau masih ada, `sudutMulut: 72` |
| Alis dobel, kepotong, atau nyatu dengan rambut | `alisLepas: true` (poni dipotong di atas alis); kalau belum cukup, `alisTitik` untuk bentuk alisnya |
| Rahang terpotong atau dagu kepanjangan | `daguDi: <baris dagu di gambar depan>`, lalu jalankan ulang `ambil-dagu.py` |
| Garis kuping tercetak di pelipis, atau muka samping bergeser naik | `sampingTitik`: `{"mata": <baris>, "telinga": [x, y]}` dalam titik `<id>.samping0.png`, lalu jalankan ulang `ambil-samping.py` dan `ambil-dagu.py` |
| Brewok tipis di garis rahang jadi blok tebal di pipi | `brewok.jenis: "garis"`; ujung kumis yang dobel ditandai `tambal` sisi `noda` |
| Telinga ketinggian, kulit di bawahnya melar | `telingaTitik`: `[baris, setengah lebar]`. Terjadi kalau rambut lebih lebar dari telinga, sehingga rambutnya yang terbaca sebagai telinga |
| Garis oranye atau cokelat kemerahan di pinggir rambut gelap | `paletRambut: true` |
| Bercak sewarna kulit di rambut pirang | `paletRambut: "pirang"` |
| Uban hilang jadi cokelat | `paletRambut: "uban"` |
| Rambut dua warna (puncak pirang, bawah gelap) berantakan | `paletRambut: "dua"`, dan `tambal` "+" kalau rambut gelapnya tidak terbaca |
| Brewok putih atau kelabu hilang | `brewokPutih: true` |
| Mulut terbaca separuh karena gigi terbelah garis | `gigiRapat: true` |
| Rahang selebar telinga | `rahangMulai: <baris>` (tepat di bawah telinga) |
| Ujung gimbal jadi pucat padahal gelap semua | `polos: true` |
| Cukuran samping bergaris, hilang, atau berjumbai di pelipis | `gradasi: true`: cukurannya melandai mengikuti gambar, habis di setinggi kuping |
| Rambut cepak seperti memakai topi, atau tepi bawahnya bergerigi | `gradasi: true` bersama `tebal` 0.6 ke bawah: rambutnya menipis halus sampai menyatu dengan cukuran |
| Rambut lebih tebal dari itu, tapi tepinya masih tegas di atas cukuran | `gradasi: true, tepiHalus: true` |
| Rambut setinggi afro dan ada garis tegak melingkar di dekat pucuknya | `rambutTinggi: true` |
| Orang berumur kelihatan kemudaan karena keriputnya ikut terhapus | `kerut: 1` (lipatan dahi, sudut mata, dan pipi dari gambar; jangan untuk yang brewoknya penuh, tepi brewok jadi tergores) |
| Belakang kepala menonjol karena siluet di gambar samping berlekuk | `tambal: {siluetSamping: [["+", [x,y], …]]}` |
| Poni menyiku di sudut dahi | `sudutDepan` lebih kecil dari 2.7 (makin kecil makin bulat; Evanilson 1.9) |
| Gimbal dua warna: untaian terangnya tidak muncul dari depan | `aksen: true` bersama `paletRambut: 'dua'` |
| Titik cokelat di sudut mulut | `sudutMulut: 72` |
| Ujung hidung ikut warna kumis | `hidungTurun: 24` (Tsimikas 42) |
| Alis terpotong (alis tipis atau beruban) | `alisTitik`: `[[x, atas, bawah], …]` untuk alis kiri; kanan cerminnya |
| Rambut belakang berhenti di kuping padahal di gambar turun sampai tengkuk | `belakang: {tengkuk: 0.55}` (makin kecil makin turun) bersama `tengkukRapi: true` |
| Serpihan di belakang kuping; samping dicukur tipis tapi belakangnya turun | `belakang: {cukur: true}` |
| Rambut panjang menutup seluruh leher, maskernya berantakan | `belakang: {leherTutup: true}`: warna kulit diambil dari muka |

Koordinatnya piksel gambar acuan yang sudah diluruskan (depan dan belakang selebar 800, samping 1120). Sesudah diubah, ulangi langkah 2 dan 3.
- `kepalaLembar.py`: mencari tiap kepala di lembar layar hijau, juga kalau dua kepala bersentuhan. Rambut yang lebih lebar dari bidang gambar dirapatkan di luar telinga (`rapat`), supaya siluetnya utuh.
- Rambut panjang: tinggi ujungnya (`panjang`) diukur dari gambar belakang, dipendekkan kalau menyentuh bahu. Di samping leher lekuk ikalnya diratakan, karena lekuk sedalam itu memotong rambut jadi sirip.
- Batas yang diketahui: mata tampak lebih tipis dari samping daripada di gambar (gambarnya sedikit serong), ikal dan kepang tidak setajam gambar, rambut panjang dipendekkan supaya tidak menembus bahu.

### Kepala baru dari `desain-kepala/`

`desain-kepala/index.json` memuat 552 karakter klub (tiap lembar: depan, samping, belakang), ditambah 24 pemain timnas Indonesia. **564 sudah jadi dan disetujui user**, semuanya lulus uji 15 gerak. 20 stok lama yang ada celah atau benjolan kecil di rambutnya diganti versi rapi 25 Des 2026 (disetujui user); `pemain.jpg` dan `pemain-2.jpg` masih memotret versi lamanya. Cadangan + pelatih PSG (12 orang) belum punya gambar samping, dan tanpa gambar itu rambut sampingnya rusak, jadi ditahan. 90 pemain lama sudah diracik ulang dengan dagu dari `ambil-dagu.py` dan GLB-nya di `tokoh/pemain/` sudah diganti (disetujui user 25 Des 2026); semua lulus uji 15 gerak (1350/1350). Id pelatih berawalan `PEL-`.

Jas untuk pelatih: `python3 bola/alat/pahat/jas.py <masuk.glb> <keluar.glb> '{"jas":"#2b3244","dasi":"#8a2f35"}'` memasang jas, kerah, kemeja, dasi, celana panjang, dan sepatu sebagai potongan sendiri yang ikut tulang; badan yang tertutup dibuang. Dijalankan pada hasil racik mentah, sebelum diringankan. Disetujui user 25 Des 2026 dan sudah dipasang di 23 pelatih di `tokoh/pemain/` (semua lulus uji 15 gerak).

**Baju ikut angin dan gerakan** (25 Des 2026):
- Pemain: `YTAngin.baju` dari `angin/README.md`. Sudah dicoba di pemain stok dan pemain baru; GLB tidak perlu diracik ulang.
- Pelatih berjas: `bola/jas-angin.js` (muat sesudah `angin/angin.js`), `const J = YTJasAngin.pasang(THREE, gltf.scene)` lalu `J.waktu(t)` tiap frame. Memakai `YTAngin.angin` yang sama, jadi satu setelan angin berlaku untuk semua. Ujung jas dan tutup sakunya bergerak; dasi (terjepit jas) dan celana panjang tidak. Lengan direnggangkan sedikit kalau tangannya turun di samping jas; tanpa ini tangan masuk ke jas sampai 4,9 cm di gerak `kalah`, jadi **selalu pakai modul ini untuk tokoh berjas**, juga tanpa angin (`kuat: 0`). Diuji 14 gerak × 4 arah angin: 0 cm masuk tangan. Disetujui user 25 Des 2026.
- `YTBola.TAMBAHAN` (di `tim.js`): 294 karakter dari gambar user yang belum ada di `pemain.js` (156 di antaranya dari 21 lembar yang mukanya masih diracik). `YTBola.resep(id)` mengenali mereka, jadi kostum dan angin langsung jalan. Nomor klub 2026/27 sudah terisi untuk 292 di antaranya (dicek 25 Des 2026 lewat ringkasan pencarian, ditulis `id:nomor` di `tim.js`, muncul di `resep(id, 'klub')`). Yang kosong: Jordi Amat (tanpa klub) dan Echeverri (di Manchester City, tapi sedang dipinjamkan ke Benfica). Semua nomor timnas masih kosong karena belum dicek; isi lewat `YTBola.resep(id, tim, nomor)`.
- Belum bergerak: rambut.

Yang modular dan yang tidak:

| Bagian | Dibuat terpisah per orang | Bisa ditukar sesudah jadi |
|---|---|---|
| Bentuk muka, rambut, brewok, telinga, anting, kulit | ya, dari 3 gambar | tidak, menyatu dalam satu jala |
| Baju, celana, kaus kaki | ya (warna dan pola di resep) | lewat racik ulang |
| Mata, alis, mulut (17 ekspresi) | mesin bersama, disetel per muka | ya, bergerak sendiri |
| Badan, rangka, gerak | bersama untuk semua | ya, satu gerak untuk semua pemain |

## Gerak bola

Umpan, tangkap, dan selamatkan memakai preset Tripo `football_*`; tendangan dan selebrasi dikarang sendiri, disambung dari preset `run`. Bola punya jalur sendiri, lalu kaki dan tangan yang dicocokkan ke bola. Tanpa kredit Tripo.

```bash
node tools/tripo/galeri-tripo.mjs --model assets/tokoh/infantri-tripo.glb,bola/tokoh/ronaldo.glb --klip tripo:idle,tripo:walk,tripo:run,tripo:football_pass,tripo:football_catch,tripo:football_save,tripo:frustrated_01,tripo:complain_01,tripo:defeat_02,tripo:clap --out dist/bola/galeri.html
node bola/alat/panggang.cjs dist/bola/galeri.html bola/gerak/ronaldo.json            # tambah "umpan,tangkap" untuk sebagian saja
node bola/pratinjau-bola.cjs bola/tokoh/ronaldo.glb bola/gerak/ronaldo.json dist/bola/gerak-bola.html
node bola/lembar-bola.cjs dist/bola/gerak-bola.html lembar.jpg umpan -1.4 1.5 1.95 18 # gerak, arah kamera, dari, sampai, jumlah
```

```js
const B = YTBola3D.bola(THREE, data.jari2), P = YTBola3D.pemutar(THREE, gltf.scene, data);   // sesudah bola/bola.js
const e = P.pose('tendangan', detik, B); F.pose(detik, { expr: e.expr, talk: e.bicara, look: P.lirik(B) });   // mata mengikuti bola
```

- Batas lulus (24 Des 2026, 5/5 lulus): bola masuk badan 0,5 cm; celah saat menyentuh 0,5 cm; sol tembus tanah 0,5 cm; telapak meluncur 2 cm (dihitung hanya saat sol kurang dari 1 cm dari tanah, sejak 25 Des 2026; sebelumnya kaki yang masih mau mendarat ikut terhitung). Kolom `melayang` dan `sentak` hanya catatan, jadi tetap lihat gambarnya.
- Field tambahan per gerak: `ulang` (juggling: berputar mulus tanpa jeda), `gawang` (letak; `balik` = gawang di belakang kiper), `gol` (detik bola masuk), `luas` (seberapa jauh kamera boleh ikut bola umpan). `kecewa`, `protes`, `kalah`, `tepuk` berasal dari preset Tripo; giring sampai terbang dikarang sendiri, tanpa kredit Tripo.
- Lengan tokoh ini lebih pendek dari kepalanya: dua tangan rapat di atas kepala pasti menutupi muka, jadi kiper terbang menepis dengan satu tangan di samping kepala.
- Menambah umpan: `tendang({ v, ubah, akhir })` (dengan lari) atau `langkahUmpan({ ayun, kena, lanjut, v })` (dari berdiri). Menambah aksi kiper: `kiperTerbang({ … kanan })` atau `kiperLompat()` + `tepis()`. Sesudah mendarat kiper terseret (`seret`, meter) sambil melambat lalu mengangkat kepala; jangan ada gerak yang berhenti beku. Kaki badan yang rebah ditulis dari pinggul di ruang badan (angka ke-8 pada `LF`/`RF` = 1), supaya lutut dan telapak tidak terpuntir.
- Lengan preset `defeat_02` macet menekuk, jadi di `kalah` diganti lengan karangan.
- File gerak berlaku untuk **satu rangka**. Pemain lain dipanggang ulang dari GLB-nya sendiri; `panggang.cjs` memakai tokoh kedua di galeri.
- Preset `football_*` aslinya melayang 2–7 cm di tokoh ini; `tapakkan` menurunkannya ke tanah.
- Bola dan gawang dikecilkan supaya pas dengan proporsi kartun: jari-jari bola 11,5 cm untuk tokoh 1,75 m, gawang 5 × 2,05 m berjarak 7 m.

## Pakai (pemain dari cetakan)

Muat berurutan: `engine/three.iife.min.js`, `three-gltf.iife.min.js`, `gerak-lapis.js`, `chars.js`, `muka-tripo.js`, `ragam-tripo.js`, `orang-tripo.js`, lalu `bola/pemain.js`, `klub.js`, `pindah.js`, `tim.js`.

```js
YTBola.TIM.IDN                                 // daftar id pemain Indonesia
YTBola.KLUB['Real Madrid']                     // daftar id pemain di klub itu
YTBola.resep('IDN-jay-idzes')                  // baju timnas
YTBola.resep('IDN-jay-idzes', 'klub')          // baju klubnya sekarang
YTBola.resep('IDN-jay-idzes', 'Arsenal', 9)    // baju tim mana pun, nomor bebas
const V = YTRagamTripo.terap(THREE, M, resep), R = YTGerakLapis.rig(THREE, M, { tinggi: V.tinggi }); V.pasang(R, peta);
```

- Pemain pindah klub: pindahkan id-nya di `pindah.js`. Pemain baru: tambah satu baris di `pemain.js` dan id-nya di `pindah.js`.
- Gerak bola yang sudah ada: `football_pass`, `football_save`, `football_catch` (+ lari, lompat, selebrasi). Untuk tokoh cetakan ini bolanya belum dipasang.

## Yang harus diketahui

- **Mirip = karikatur**, dari rambut, brewok, alis, hidung, dan postur. Ditulis dari ingatan, bukan dari foto, jadi tingkat miripnya tidak sama. Rambut pemain sering berganti. Ciri yang tidak ditulis diberi beda kecil dari namanya supaya satu tim tidak kembar.
- **Jersey**: warna, motif, kerah, celana, dan kaus kaki dari ringkasan pencarian, bukan dari foto resminya. Kode warna, warna nomor, dan jumlah garis adalah perkiraan. Kerahnya selalu bentuk kemeja kecil walau aslinya bundar.
  - Tanpa desain musim ini (pakai warna khas): Guinea dan 28 klub di `YTKlubBolaBelum`.
  - Warna baju kiper sebagian besar perkiraan.
- **Nomor**: nomor timnas ditulis dari ingatan. Nomor klub dicek; tanda `~` di `pindah.js` = sumbernya lama, bentrok, atau cuma satu.
- `ronaldo.glb` dibuat dengan [Tripo AI](https://www.tripo3d.ai) dari gambar acuan pilihan user.
- Tanpa lambang federasi/klub, sponsor, logo merek, dan garis bahu khas merek. Jangan ditambah.
- Memakai rupa dan nama orang sungguhan untuk video komersial ada risikonya (hak atas citra diri), dan aturannya beda tiap negara. Putuskan dulu sebelum tayang; jangan membuat adegan yang menjatuhkan atau mengarang kelakuan orangnya.

## Memindahkan ke repo sendiri

Salin folder ini, tujuh berkas mesin di atas, `assets/tokoh/infantri-tripo.glb` + `infantri-tripo.muka.json`, dan `assets/gerak/tripo/`. Untuk halaman pratinjau perlu juga `tools/tripo/` dan `assets/gerak/v3/`.
