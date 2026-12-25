# Daftar aset cerita bola

Tanda: **contoh** = sudah dibuat, menunggu persetujuan user · **siap** = disetujui atau sudah ada dan cocok. Terakhir diperbarui 25 Des 2026.

| Kelompok | Aset |
|---|---|
| Stadion | 235 stadion dirakit dari resep di `stadion/`: 232 asli dan 3 fantasi, lengkap dengan ruang dalamnya (**siap**); papan pinggir lapangan, layar besar, menara lampu, pagar kawat, loket, gerbang putar, kanopi lorong, lampu taman, pohon (**siap**) |
| Ruang dalam stadion | 46 perabot `ruang-*`: ruang ganti, medis, pemanasan, jumpa pers, lobi, ruang wasit video, lounge, lorong penonton (**siap**). Termasuk kerucut, gawang kecil, rak bola, rak beban, lemari piala, tandu, lampu studio, tripod, kursi tribun, troli botol |
| Lapangan | Bola hitam-putih dan gawang berjaring (**siap**, di `bola/bola.js`); bangku cadangan (**siap**); bendera sudut (**siap**) |
| Ruang ganti | Loker tim (**siap**); keranjang baju kotor (**siap**) |
| Latihan | Pagar betis (**siap**); piringan (**siap**); tangga kelincahan (**siap**); rintangan lompat (**siap**); jaring bola (**siap**); bangku angkat beban (**siap**); treadmill (**siap**) |
| Masa kecil di kampung | Gawang bambu (**siap**); bola plastik (**siap**); bola tambalan (**siap**); rumah (**siap**); warung (**siap**); tembok gang (**siap**); jemuran (**siap**); sepeda anak (**siap**); pohon kelapa (**siap**); pohon pisang (**siap**); pagar bambu (**siap**); TV tabung (**siap**) |
| Penghargaan | Piala juara (**siap**); bola emas (**siap**); sepatu emas (**siap**); medali di leher (**siap**); medali di gantungan (**siap**); panggung juara (**siap**); meriam kertas (**siap**) |
| Perlengkapan orang | Sepatu bola (**siap**); sarung tangan kiper (**siap**); ban kapten (**siap**); peluit (**siap**); kartu kuning (**siap**); kartu merah (**siap**); bendera hakim garis (**siap**); papan pergantian (**siap**); papan jepit pelatih (**siap**); tas medis (**siap**); botol minum (**siap**) |
| Jumpa pers dan kamera | Meja dan papan latar (**siap**); kamera TV (**siap**); kamera wartawan (**siap**); mikrofon genggam (**siap**); meja komentator (**siap**) |
| Penonton | Bendera polos (**siap**); syal (**siap**); terompet (**siap**); drum (**siap**); spanduk kosong (**siap**); pagar pembatas (**siap**) |
| Benda cerita | 13 benda `cerita-*` (`kit-cerita.mjs`, gambar `benda-cerita.jpg`): HP, kontrak, pulpen, foto keluarga Ronaldo, foto keluarga Indonesia, surat, uang, kalender, kruk, gulungan perban, dus sepatu, ransel, ransel dipakai (**contoh**, belum disetujui user). Isi foto dan layar: `tools/forma/foto-karakter.cjs` + `tempel-foto.mjs` |
| Kendaraan | Mobil pemain (**siap**); bus tim (**siap**); ambulans tanpa palang (**siap**); mobil golf cedera (**siap**); pesawat (**siap**); tangga pesawat (**siap**) |
| Orang | 26 NPC dan penonton bergerak untuk ke-235 stadion di `npc/`. Semuanya **siap** (disetujui 24 Des 2026) |
| Tempat cerita | 8 tempat untuk kisah Ronaldo di `tempat/` (**contoh**): kampung di lereng Funchal, isi rumah, lapangan klub pertama, bandara, asrama, kelas, ruang latihan malam, kamar rumah sakit; keluarga, guru, dokter, dan Ronaldo kecil sampai remaja |
| Tempat umum | 9 tempat karier dan 6 kampung halaman di `latar/` (**contoh**) |
| Cuaca dan efek | 10 jenis di `latar/efek.js` (**contoh**) |
| Alat penjelas | Garis arah umpan, papan taktik 3D, peta karier, perbandingan angka di `latar/penjelas.js` (**contoh**) |
| Baju lain | 7 jenis di `kostum/balut.js` (**contoh**) |

## Batasan
- `piala-medali-leher` dan `orang-ban-kapten` dibentuk mengikuti badan standar saat berdiri. Kalau tokohnya bergerak, tempelkan ke tulang dada dan lengan atas, lalu cek lagi tembusnya.
- Sepatu bola dan sarung tangan kiper adalah benda lepas, bukan untuk dipakai di kaki atau tangan.
- Roda, pintu, dan baling-baling belum terpisah: file GLB sudah digabung per bahan. Kalau perlu bergerak, bangun ulang dari `.forma` dan lewati langkah ringkas.
