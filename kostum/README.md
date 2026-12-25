# Kostum rinci pemain

`kostum.js` menggambar ulang jersey, celana, kaus kaki, dan sepatu untuk semua tokoh berbadan Ronaldo (`bola/tokoh/*.glb` dan hasil `racik.py`, termasuk versi umur). GLB tidak berubah; muka, rambut, dan kulit tidak disentuh, kecuali kulit tipis di tepi kain yang dulu bergerigi.

Urutan muat: `npc/serat.js`, `engine/ragam-tripo.js`, `engine/orang-tripo.js`, `bola/pemain.js`, `bola/klub.js`, `bola/pindah.js`, `bola/tim.js`, `kostum/kostum.js`.

```js
YTKostum.pasang(THREE, gltf.scene, YTBola.resep('IDN-jay-idzes'));                       // jersey timnas
YTKostum.pasang(THREE, gltf.scene, YTBola.resep('IDN-jay-idzes', 'Arsenal', 9), { kerah: 'v', kapten: true });   // tim lain, tanpa meracik ulang GLB
```

- Panggil sekali per tokoh, sesudah GLB dimuat dan sebelum dirender. Hasilnya daftar bagian; nilai `false` = bagian itu gagal dibuat.
- Pilihan: `kerah` `'bundar'` (bawaan), `'v'`, `'polo'`; `kapten` `true` atau warna; `nomorDada` `true`/`false` (bawaan: hanya baju timnas).
- Bentuk 3D tambahan (±6 ribu segitiga, menempel ke tulang yang sama): kerah, manset, bibir kaus kaki, bibir sepatu, tali sepatu, ban kapten, tali sarung tangan. Selebihnya dihitung di kartu grafis dari letak titik.
- Kiper otomatis berlengan panjang dan bersarung tangan.
- 22 motif dari `bola/tim.js` dan `bola/klub.js` dikenali. Motif baru: tambah di `POLA` dan `kMotif`.
- Garis batas kain (`F`) diukur dari `ronaldo.glb`. Kalau badan dasarnya diganti, ukur ulang.

Potret: `node kostum/potret-kostum.cjs` (cara pakai di atas berkasnya; bisa juga pose gerak dan `POLOS=1`). Gambar: `pratinjau/sebelum-sesudah.jpg`, `pratinjau/kostum.jpg`.

## Yang harus diketahui
- **Perkiraan**: warna dan motif mengikuti data di `bola/`, yang sebagian perkiraan. Kerah, jahitan, garis samping celana, garis kaus kaki, model sepatu, letak nomor dada/celana, dan sarung tangan adalah rancangan umum, bukan tiruan jersey asli.
- Warna sepatu dan kaus kaki Ronaldo dan Messi ikut data pemain, jadi berbeda dari warna di GLB utamanya.
- Berat (mesin tanpa kartu grafis, 720 × 720): badan penuh 37 → 65 ms, baju memenuhi layar 36 → 97 ms. Pemasangan ±0,2 detik per pemain.
- Diuji: 314 kostum (61 timnas, 192 klub, 61 kiper) terpasang tanpa galat; 12 potongan gerak dilihat satu per satu.

## Baju yang berkibar
Pakai `YTAngin.baju` (`angin/README.md`) sebagai pengganti `YTKostum.pasang`; pilihannya sama. Tanpa itu kostum tetap seperti di atas.

## Baju di luar pertandingan (`balut.js`)
`YTBalut.pakai(THREE, gltf.scene, resep, { jenis: 'jaket' })` menggantikan `YTKostum.pasang`. Jenis: `jaket`, `latihan`, `hoodie`, `tebal`, `rompi`, `santai`, `cedera`; pilihan warnanya ada di atas berkas. Gambar: `pratinjau/baju-lain.jpg`. **Sudah disetujui user** (25 Des 2026).
- Kainnya lapisan sungguhan yang ikut tulang, jadi ikut semua gerak; belum ikut angin (`angin/`).
- Perkiraan: potongan dan warnanya rancangan umum, bukan tiruan baju tim mana pun.
