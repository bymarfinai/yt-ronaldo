# Kampung halaman pemain (rumah yang bisa dimasuki)

Sebelas tempat asal untuk cerita pemain. Tiap rumah tokoh dibangun utuh: tembok, kaca tembus pandang, pintu yang terbuka, dan ruangan berperabot di baliknya. Kamera bisa berjalan dari jalan sampai ruang keluarga tanpa pindah adegan. **Sudah disetujui user (25 Des 2026), belum dipasang ke episode.**

| Kunci | Tempat | Contoh keluarga | Berkas |
|---|---|---|---|
| `belanda-kanal` | Rumah deret tepi kanal, Belanda (juga cocok untuk Jerman, Swiss, Austria) | Frenkie de Jong | `belanda.js` |
| `desa-eropa-timur` | Desa Eropa timur dan Balkan | Robert Lewandowski | `timur.js` |
| `kota-latin` | Kota berwarna Amerika Latin | James Rodríguez | `latin.js` |
| `kota-tua-mediterania` | Gang kota tua Italia, Spanyol, Yunani | Nicolò Barella | `italia.js` |
| `kota-tua-maroko` | Kota tua Afrika Utara dan Timur Tengah | Nayef Aguerd | `maroko.js` |
| `kampung-kota-afrika-barat` | Rumah halaman bersama Afrika Barat dan Tengah | Mohammed Kudus | `ghana.js` |
| `pinggiran-kota-amerika` | Pinggiran kota Amerika, Kanada, Australia | Christian Pulisic | `amerika.js` |
| `rumah-susun-prancis` | Rumah susun Prancis dan Belgia, lapangan kurung | Kylian Mbappé | `prancis.js` |
| `perumahan-jepang` | Perumahan Jepang | Wataru Endo | `jepang.js` |
| `kota-korea` | Gang rumah bata Korea | Lee Kang-in | `korea.js` |
| `desa-nordik` | Desa bersalju Skandinavia | Erling Haaland | `nordik.js` |

Gambar tiap tempat: `kampung/pratinjau/<kunci>.jpg`.

## Cara pakai
```
node latar/potret-latar.cjs dist/kampung/cek.jpg desa-nordik                       # semua pandangan
node latar/potret-latar.cjs dist/kampung/cek.jpg desa-nordik keluarga,anak 900     # dipilih
JALUR='1/2/9/0/1.7/0/52,0/2/1/0/1.7/-4/56,…' VIDEO=x DUR=9 node latar/potret-latar.cjs dist/kampung/masuk.mp4 desa-nordik jalan 960   # kamera berjalan masuk
```
- **Cek tembus**: `node kampung/cek-tembus.cjs [kunci …]` (tanpa kunci = ke-11 tempat, ±25 detik per tempat). Yang diperiksa: pohon × rumah, perabot × perabot/dinding/jendela (rumah utama dan tetangga), orang × semua benda, dan kamera yang terlalu dekat ke benda. Semua tempat harus tertulis `bersih`; jalankan setiap kali ada yang dipindah. Orang yang menembus diberi saran geseran.
  - Pengecek tidak melihat semuanya: kamera yang tertutup pintu, bagian dalam satu perabot (bantal × ranjang), dan orang yang "bersih" karena berdiri di depan kursi. Jadi tetap potret dari dekat dengan `BIDIK`.
- Pose duduk untuk badan tokoh kita yang kakinya pendek: `{ duduk: .45, maju: .34, lantai: .24 }` (sofa .45, bangku .46, majlis .43). Tanpa `maju` dan `lantai` tokohnya tampak berdiri bersandar. Tokoh berjubah panjang jangan didudukkan: celananya menembus jubah.
- Hujan dan salju tidak turun di dalam rumah kampung (`latar/efek.js`, pilihan `rumah`, terisi otomatis).
- Urutan muat: `latar/potret-latar.cjs` (`skrip`): `kampung/rumah.js`, `perabot.js`, `kamar.js`, `jalan.js`, lalu berkas tempatnya.
- Tiap tempat punya pandangan `jalan`, `pintu`, `keluarga`, `dapur`, `anak`, `boneka` (rumah dibuka depannya), `udara`, dan beberapa pandangan khusus.
- Rumah tetangga di deret yang sama adalah cetakan rumah berperabot juga, jadi jendelanya tidak kosong. Hanya bangunan di kejauhan yang berupa kotak.

## Mesin rumah
- `rumah.js`: `YTRumah.bangun(A, { id, w, d, naik, lantai, luar, buka, atap, tambah })`. `buka` = daftar pintu, jendela, dan lubang; tembok dilubangi sungguhan. `YTRumah.cetak` = salinan ringan untuk tetangga. `R.lepas('depan', 'atap', …)` = bagian yang disembunyikan.
- `kamar.js`: denah siap pakai `YTRumah.denah` (`tengah1`, `tengah2`, `deret`, `susun`) dan isi kamar `YTRumah.kamar` (keluarga, dapur, anak, tidur, mandi, lorong).
- `perabot.js`: ±60 perabot. `jalan.js`: tiang, kabel, pagar, sepeda, jemuran, mobil, pohon jalan, bukit, tanah bergelombang.
- `R.orang(id, x, z, putar, raut, pose, lantai)` = orang di dalam rumah, tingginya mengikuti lantai.

## Keluarga
```
node kampung/keluarga.cjs dist/kampung/keluarga.json NOR-erling-haaland
python3 npc/alat/racik-npc.py dist/kampung/keluarga.json dist/kampung/orang        # atau sebutkan <id>+ibu …
```
Anggotanya `ibu`, `bapak`, `nenek`, `kakek`, `kakak`, `adik`, `kecil` (pemain waktu kecil); ditulis `<id pemain>+ibu`. Warna kulit, rambut, dan mata mengikuti data pemainnya, bajunya mengikuti daerahnya. **Semua wajah, umur, jumlah, dan pekerjaan keluarga ini karangan, bukan rupa keluarga aslinya.** GLB-nya di `dist/` (tidak di-commit).

Foto keluarga di dinding: `assets/foto/keluarga-<wilayah>.jpg`, dibuat dengan `node tools/forma/foto-karakter.cjs keluarga-nordik`.

## Yang bersumber dan yang perkiraan
Tempat-tempat ini suasana umum daerahnya, **bukan rumah atau alamat asli pemain**. Tidak ada tulisan, nomor rumah, bendera, atau lambang.

| Tempat | Dari sumber | Perkiraan |
|---|---|---|
| Maroko | rumah menghadap halaman dalam, luar polos, pintu berat, air mancur, ubin zellige, ukiran plester, kayu ([Wikipedia](https://en.wikipedia.org/wiki/Historic_house_architecture_in_Morocco)) | jendela kecil, letak kamar |
| Afrika Barat | rumah halaman bersama di Accra ([Bloomberg](https://www.bloomberg.com/news/features/2021-05-06/the-design-history-of-ghana-s-compound-houses), [Kuukuwa Manful](https://kuukuwa.com/blog/34ys6tmnpnkdpmedifv5c5aj45ziv4)) | warna, isi rumah |
| Jepang | genkan, ruang keluarga menyatu dapur, tatami, fusuma ([e-housing](https://e-housing.jp/post/typical-japanese-home), [Wikipedia](https://en.wikipedia.org/wiki/Housing_in_Japan)) | tembok balok, tiang listrik |
| Korea | rumah bata merah 3–4 lantai, kamar atap, tangga luar, lantai hangat ([Korea Herald](https://www.koreaherald.com/article/3107313)) | meja rendah, letak kamar |
| Prancis | rumah susun panel beton, menara, taman bermain ([Connexion France](https://connexionfrance.com/practical/how-frances-high-rise-housing-solution-to-post-war-boom-became-an-urban-nightmare/682206), [Places Journal](https://placesjournal.org/?p=2882)) | denah rumah, warna panel |
| Skandinavia | kayu dicat merah, putih, kuning; atap curam; papan tegak; kosen putih; tungku kayu ([Life in Norway](https://www.lifeinnorway.net/norwegian-houses-painted-red-yellow-white/)) | denah, gudang |
| Eropa timur | tungku ubin, rumah kayu, hiasan bunga ([studi](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-f8f3ca80-5056-42e4-9d00-cf847480a7ba/c/daniszewska_wyniki_3_2016.pdf), [Niecew](https://visitmalopolska.pl/en_GB/-/chalupa-z-niecwi)) | serambi, pagar |
| Amerika Latin | zócalo bergambar, balkon kayu dicat, halaman dalam ([ArchDaily](https://www.archdaily.com/892522/), [Atlas Obscura](https://www.atlasobscura.com/places/guatape)) | denah |
| Amerika | garasi menempel, papan luar, muka simetris, dapur makan, halaman belakang ([Wikipedia](https://en.wikipedia.org/wiki/Ranch-style_house)) | ring basket, taman |
| Italia | rumah tua 4–5 lantai, gang berwarna, jemuran, jalan granit ([Sardegna Turismo](https://sardegnaturismo.it/en/node/14117?page=1), [Lonely Planet](https://www.lonelyplanet.com/articles/top-things-to-do-in-cagliari-sardinia)) | tiga lantai saja, warna daun jendela |
| Belanda | – | rumah bata deret, kanal, jalur sepeda: pengetahuan umum, tidak dicek ke sumber |
