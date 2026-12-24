# Panduan aset cerita bola

Disarikan dari panduan aset YT-Perang, disesuaikan untuk gaya mainan kartun.

## Alur
```
# Sculta dipasang di luar repo (npm i sculta-3d), JANGAN di-commit. FORMA = skrip pembungkus: exec node …/sculta-3d/bin/sculta.mjs "$@"
node tools/forma/kit-bola.mjs [kunci]                              # → assets/forma/src/<kunci>.forma
FORMA=/lokasi/sculta.sh node tools/forma/forma-build.mjs [kunci]   # → assets/forma/<kunci>.glb (mode ketat)
node tools/forma/potret-aset.cjs dist/forma/cek.jpg [kunci] 330    # 6 arah per pose + ukuran + cek tembus
DEKAT="piala-juara;0;0,.93,.3,.6;0,.1|1.2,.1|0,.75" node tools/forma/potret-aset.cjs dist/forma/dekat.jpg   # kunci;pose;pusat+lebar;arah|arah
node tools/forma/pratinjau-aset.cjs dist/forma/pratinjau.html      # halaman putar untuk user
```
Aset baru: tambah satu fungsi di `kit-bola.mjs` dan satu baris pose di `aset-bola.js`.

## Kontrak
- Meter; x = lebar, y = kedalaman, depan di -y, z = atas, tapak di z = 0. Di Three.js depan menjadi +z. Tokoh diperbesar ke 1,75 m (`data.k` di `bola/bola.js`).
- Bola dan gawang tetap dari `bola/bola.js`.
- Kunci diawali kelompoknya: `stadion-`, `ruangganti-`, `latihan-`, `kampung-`, `piala-`, `pers-`, dan seterusnya.

## Gaya
- Mainan kartun: bentuk tebal, sudut membulat, warna cerah dan polos, sedikit bagian besar yang jelas. Bukan abu-abu realistis.
- Ukuran mengikuti badan kartun: lutut .44, pinggul .74, bahu 1.04, lengan .33. Dudukan .36 dari lantai dan dalamnya ±.4 (paha pendek, kalau lebih dalam betis menembus kursi); muka meja .6.
- Gagang untuk tangannya: tebal r ±.013, bagian lurus minimal .2, jarak bebas ke badan benda ±.1.
- Semua sisi berisi, juga belakang dan bawah. Tanpa logo, lambang, merek, tulisan, atau angka.

## Cek sebelum ditunjukkan
- `dasar aset` ±0, tidak melayang. `titik kulit di dalam` kosong; pengecualian: beberapa mm bantalan yang diduduki dan gagang di dalam kepalan.
- Lihat 6 arah dan beberapa potret dekat, terutama sambungan, bagian dalam benda berongga, dan tangan.
- Tunjukkan gambar, lalu tunggu persetujuan user.
