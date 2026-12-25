# Panduan aset cerita bola

Disarikan dari panduan aset YT-Perang, disesuaikan untuk gaya mainan kartun.

## Alur
```
# Sculta dipasang di luar repo (npm i sculta-3d), JANGAN di-commit. FORMA = skrip pembungkus: exec node …/sculta-3d/bin/sculta.mjs "$@"
node tools/forma/kit-bola.mjs [kunci]                              # → assets/forma/src/<kunci>.forma
FORMA=/lokasi/sculta.sh node tools/forma/forma-build.mjs [kunci]   # → assets/forma/<kunci>.glb (mode ketat)
node tools/forma/potret-aset.cjs dist/forma/cek.jpg [kunci] 330    # 6 arah per pose + ukuran + cek tembus
DEKAT="piala-juara;0;0,.93,.3,.6;0,.1|1.2,.1|0,.75" node tools/forma/potret-aset.cjs dist/forma/dekat.jpg   # kunci;pose;pusat+lebar;arah|arah
HERO=6 node tools/forma/potret-aset.cjs assets/forma/semua-aset.jpg '' 330                                # satu gambar per aset, 6 kolom
node tools/forma/ringkas-glb.mjs assets/forma/<kunci>.glb          # TERAKHIR, setelah cek tembus: file mengecil ±3×, nama bagian hilang
node tools/forma/pratinjau-aset.cjs dist/forma/pratinjau.html      # halaman putar untuk user
```
Generatornya dibagi per kelompok, semua memakai alat di `alat-forma.mjs`: `kit-bola.mjs` (6 contoh pertama), `kit-tempat.mjs` (lapangan, latihan, kampung), `kit-orang.mjs` (piala, perlengkapan, pers, penonton), `kit-kendaraan.mjs`, `kit-ruang.mjs` (perabot stadion).

Aset baru: tambah satu fungsi di kit yang cocok dan satu baris di `aset-bola.js`. Pose siap pakai di sana: `samping` (berdiri di sebelah), `satu` (pegang satu tangan), `dua` (dua tangan), `kartu`. Titik genggam paling jauh ±.4 dari bahu; tangan tidak bisa melewati atas kepala. Jangan memakai kepalan tetap: `U.pegang(…, { r })` menutup jari sampai menyentuh gagang setebal `r`, `U.jepit` untuk benda tipis (kartu, papan) dengan telapak menghadap ke arah muka benda.

## Tekstur prosedural
`serat-benda.js` menghitung kain, rajutan, kulit, kayu, bambu, tali, cat, logam, emas, plastik, karet, ban, tembok, bata, genteng, daun, kertas, bodi mobil, panel pesawat, seng, marmer, dan seterusnya langsung di kartu grafis. Warna di GLB tetap polos.
- Pakai: muat `npc/serat.js`, lalu `serat-benda.js`, lalu `YTSeratBenda.pasang(THREE, gltf.scene, kunci)` sekali sebelum dirender. `panggung-aset.js` dan `foto-npc.cjs` sudah memakainya. `POLOS=1` pada `potret-aset.cjs` = tanpa tekstur, untuk membandingkan.
- Bahan dipilih dari nama bahan GLB (`UMUM`), lalu ditimpa per benda menurut warnanya (`BAHAN`). Benda baru: tambah satu baris di `BAHAN`, lalu potret dekat dari dua arah.
- Potongan yang tidak tersambung punya sumbu sendiri (serat mengikuti panjangnya). Papan yang digabung menjadi satu bentuk dibaca sebagai satu bilah.
- Pola halus hilang sendiri di kejauhan. Beratnya saat benda memenuhi layar: ±1,6–2 kali tanpa tekstur (diukur di mesin tanpa kartu grafis). Pantulan pada emas, logam, dan cat mobil adalah langit tiruan, bukan pantulan adegan.

## Kontrak
- Meter; x = lebar, y = kedalaman, depan di -y, z = atas, tapak di z = 0. Di Three.js depan menjadi +z. Tokoh diperbesar ke 1,75 m (`data.k` di `bola/bola.js`).
- Bola dan gawang tetap dari `bola/bola.js`.
- Kunci diawali kelompoknya: `stadion-`, `ruangganti-`, `latihan-`, `kampung-`, `piala-`, `pers-`, dan seterusnya.

## Gaya
- **Tidak boleh datar**: ikuti empat butir di `AGENTS.md` bagian Aturan tetap (tekstur, kedalaman, karakter berwajah, cek dekat). "Warna polos" di bawah hanya soal warna dasar; tekstur tetap wajib.
- Mainan kartun: bentuk tebal, sudut membulat, warna cerah dan polos, sedikit bagian besar yang jelas. Bukan abu-abu realistis.
- Ukuran mengikuti badan kartun: lutut .44, pinggul .74, bahu 1.04, lengan .33. Dudukan .36 dari lantai dan dalamnya ±.4 (paha pendek, kalau lebih dalam betis menembus kursi); muka meja .6.
- Gagang untuk tangannya: tebal r ±.013, bagian lurus minimal .2, jarak bebas ke badan benda ±.1.
- Semua sisi berisi, juga belakang dan bawah. Tanpa logo, lambang, merek, tulisan, atau angka.

## Cek sebelum ditunjukkan
- `dasar aset` ±0, tidak melayang. `titik kulit di dalam` kosong; pengecualian: beberapa mm bantalan yang diduduki dan gagang di dalam kepalan.
- `sisa genggam` harus 0–3 mm untuk benda yang letaknya tetap (setir, tuas, gagang dua tangan); benda satu tangan ikut ke titik yang tercapai.
- Untuk SETIAP benda yang dipegang, potret dekat tangannya dari 4 arah: telapak menghadap benar, jari melingkar menyentuh, jempol menempel. Dari lembar 6 arah, genggaman yang melayang tidak kelihatan (pernah lolos, ditemukan user).
- Lihat 6 arah dan beberapa potret dekat, terutama sambungan, bagian dalam benda berongga, dan tangan.
- Tunjukkan gambar, lalu tunggu persetujuan user.
