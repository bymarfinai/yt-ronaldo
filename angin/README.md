# Kain dan benda yang ikut angin dan gerakan

`angin/angin.js` membuat baju pemain dan 16 benda lentur bergerak karena dua hal sekaligus: **angin** (arah, kuat, dan embusannya bisa diatur) dan **gerakan pembawanya** (kain telat sedikit, lalu menyusul). GLB tidak diubah. **Belum disetujui user**, belum dipasang di `tempat/`, `stadion/`, atau episode.

## Pakai
Muat `npc/serat.js` dan `kostum/kostum.js` lebih dulu (untuk baju), lalu `angin/angin.js`.
```js
Object.assign(YTAngin.angin, { arah: 0, kuat: 5, gelora: .5 });           // radian (0 = ke +x, π/2 = ke +z), m/s, 0–1; boleh diubah di tengah adegan
const B = YTAngin.baju(THREE, gltf.scene, YTBola.resep(id, tim), pilihan); // PENGGANTI YTKostum.pasang, pilihannya sama
const K = YTAngin.benda(THREE, gltf.scene, 'penonton-bendera');            // null kalau bendanya memang kaku
K.halang.push(YTAngin.badan(THREE, pemain));                               // kain benda tidak menembus pemain itu
// tiap frame, SETELAH pose dan letak dipasang:
B.waktu(t); K.waktu(t);
K.dorong([x, y, z], [vx, vy, vz], .3);                                     // sekali, saat bola mengenai jaring
```
- `t` dalam detik. Urutan frame yang sama selalu menghasilkan gambar yang sama. Lompat lebih dari 0,3 detik atau mundur: kain mulai lagi dari keadaan tenang di pose itu. Jadi video yang dirender terpisah per potongan sebaiknya dipotong di pergantian adegan.
- Angin 1–2 hampir diam, 3–5 sedang, 8 kencang, 11 sangat kencang.
- Skala tokoh (anak, remaja) ikut dihitung.

## Yang bergerak
- **Baju**: badan jersey, dua lengan, dua kaki celana. Kiper: lengan panjangnya menggembung, ujungnya tetap di pergelangan. Kerah, ban kapten, kaus kaki, dan sepatu tidak bergerak.
- **Kain**: bendera sudut, bendera hakim garis, bendera dan spanduk penonton, syal, jemuran, jaring gawang bambu.
- **Daun dan yang bergantung**: kelapa (batangnya ikut melengkung), pisang, tanaman pot, rumput di gawang, tembok gang, dan pagar bambu, bungkusan di warung, medali, peluit.

Daftar dan pilihannya ada di `YTAngin.BENDA`.

## Batas
- Belum termasuk: rambut, baju NPC dan penonton, jaring gawang dan bendera milik stadion. Pohon fraktal punya angin sendiri di `tempat/pohon.js`, belum disatukan dengan yang ini.
- Siku yang menekuk penuh (tepuk tangan) masih memperlihatkan sudut kecil yang kurang rata di lipatannya kalau disorot sangat dekat.
- Beban hitung di mesin tanpa kartu grafis: satu pemain ±20 ms per frame (30 fps), pasang ±0,6 detik. Untuk video tidak masalah; di HP cukup untuk satu atau dua pemain di depan, sisanya pakai `YTKostum.pasang`. Belum diukur di HP.

## Periksa
```
ANGIN=0,8,.5 node angin/potret-angin.cjs dist/angin/cek.jpg 700x700 "pemain:bola/tokoh/ronaldo.glb=POR-cristiano-ronaldo@tendangan" "-1.3,.05,0,.82,0,1" "1-1.8@10" 4
```
Akhiran `.mp4` untuk video. Isi lengkapnya di kepala berkas itu. Sudah dilihat: diam, lari, tendangan, selebrasi, tekel, salto, tepuk tangan, kiper terbang; kapten, kerah V, Messi dewasa dan anak, kiper. Gambar: `angin/pratinjau/`.
