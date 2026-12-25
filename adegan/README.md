# Adegan: mesin adegan cerita dan uji dua gaya

Status: **uji coba, belum disetujui user, belum dipasang ke episode.** User minta pratinjau dulu, bukan MP4 (25 Des 2026).

Cerita ujinya satu kejadian nyata yang dituturkan dua cara (`uji-gaya.js`), ±21 detik:
- `his`: ada narator, kamera bergerak, teks Inggris 1 sampai 3 kata.
- `fdor`: tanpa kata, kamera tenang, sudut yang sama diulang tiga kali (sore, kelabu, keemasan).

Sumber cerita: [artikel Ronaldo di The Players' Tribune](https://www.theplayerstribune.com/articles/cristiano-ronaldo-madrid-english). Yang ada di sumber: umur 7, bapaknya selalu sendirian di pinggir lapangan, tiap malam bapaknya bercerita jumlah gol, ibu dan kakaknya akhirnya datang dan melambai saat pemanasan. **Tambahan kita**: hitungan jari, warna, dan tribun yang kosong. Tidak ada klaim dia mencetak gol atau menang hari itu.

| Berkas | Isi |
|---|---|
| `panggung.js` | tempat, cahaya, bola, urutan bidikan |
| `aktor.js` | badan dan muka: campuran pose, lirikan mata lalu kepala, kedipan, napas, gerak bibir |
| `lensa.js` | fokus buram, celah menggelap, warna suasana, bintik film |
| `uji-gaya.js` | dua cerita uji |
| `render.cjs` | lembar gambar diam atau bingkai |
| `suara.py` | musik dan efek suara buatan sendiri (numpy), dicampur dengan narator |
| `pratinjau.py` | satu folder halaman yang bisa diputar (gambar + suara + teks); terbitkan sebagai artifact, jangan dikirim sebagai kartu berkas |
| `gabung.py` | MP4; jalankan hanya kalau user minta |

```
node adegan/render.cjs lembar dist/adegan/cek.jpg his 0.5,6.3,15.3 640
node adegan/render.cjs bingkai dist/adegan/p-his his 0 255 640 12
python3 adegan/suara.py his dist/adegan/suara/his.wav dist/adegan/suara/narator.mp3
python3 adegan/pratinjau.py dist/adegan/halaman his=dist/adegan/p-his,dist/adegan/suara/his.wav fdor=dist/adegan/p-fdor,dist/adegan/suara/fdor.wav
```
- Orangnya diambil dari `dist/tempat/orang/` dan `dist/npc/tokoh/` (tidak di-commit, racik dulu; caranya di `tempat/README.md` dan `npc/README.md`).
- Waktu bunyi di `suara.py` ditulis mengikuti bidikan di `uji-gaya.js`. Kalau bidikan digeser, geser keduanya.
- Narator uji dari ElevenLabs paket gratis (izin user, 391 kredit). Cek izin pakainya sebelum ada yang tayang.
- Gawang di `madeira-lapangan` menghadap ke luar; di sini diputar saat adegan dimuat. Belum dibetulkan di `tempat/madeira.js` karena itu milik sesi lain.
