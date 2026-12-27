# Resep bersama: suasana dan kamera

Supaya tiap film tidak menulis ulang cahaya, cuaca, warna, bunyi latar, dan gerak kamera. **Disetujui user** (27 Des 2026); lembar pratinjaunya `suasana.jpg` dan `kamera.jpg`.

| Berkas | Isi |
|---|---|
| `suasana.js` | 15 suasana: pagi, siang, sore, senja, malam, lampu stadion, hujan di stadion, kabut pagi, salju, dan 6 perasaan dari `adegan/GAYA-HIS.md` bagian 6 (keluarga, dibuang, ruang ganti, laga, kantor, kilas balik). Tiap suasana: cahaya panggung, warna lensa, cuaca (`latar/efek.js`), salju atau basah, bunyi latar |
| `suasana.py` | bunyi latar suasana untuk `adegan/skor.py`: `latar(L, 'hujan-stadion', kunci, riuh=riuh)` |
| `kamera.js` | 15 gerak kamera HIS (dorong, mundur, lewat bahu, dari bawah, dari atas, ikut dari belakang, satu bidikan dua isi, fokus pindah, dari mata tokoh, setinggi rumput, naik, sapuan, benda ke muka, dua muka dari samping, melayang) dan 6 pola adegan dari `adegan/GAYA-HIS.md` bagian 5 (ngobrol, serangan, haru, dimarahi, menunggu hasil, menang) |
| `uji-resep.js`, `pratinjau.cjs` | adegan uji dan pembuat lembar pratinjau tegak 9:16 |
| `pegang.js`, `cek-pegang.cjs`, `uji-pegang.js` | 11 pose memegang benda: telepon di telinga, lihat HP, baca surat, motret, pegang bola dua tangan, kepit bola, angkat piala, bawa piala, mikrofon, botol minum, rangkul bahu. `await YTResepPegang.pasang(P, aktor, 'hp')` membuat pose `hp` dan menempelkan bendanya di tangan. `node resep/cek-pegang.cjs` mengukur sentuhan telapak dan tiap jari serta tembusnya (wajib lulus; rangkul bahu tidak diukur, dilihat dari gambar); lembar `pegang.jpg` (`CERITA=pegang node resep/pratinjau.cjs …`, `DEKAT=1` = potret tangan). **Disetujui user** (27 Des 2026) |
| `tulisan.js`, `tulisan-pratinjau.cjs` | 10 gaya tulisan di layar (tanggal, menit laga, papan skor, tenggat, rumor, nama tokoh, sumber, kutipan bersumber, angka besar, judul bab), di dalam batas aman layar short: `YTTulisan.gambar(ctx, 'rumor', data, { W, H, u })`; lembar `tulisan.jpg`. **Disetujui user** (27 Des 2026) |
| `tim/` | Tim karangan: 14 pemain dan pelatih, 8 tim dengan kaus kandang dan tandang, bisa juga memakai kaus klub sungguhan; cara pakai di `tim/README.md`. **Disetujui user** (27 Des 2026) |
| `musik.py`, `musik/` | 8 potongan musik per suasana (tegang, menunggu, menang, kalah, haru, kilas balik, misteri, harapan) dari alat sungguhan, panjang bebas: `musik.potong('haru', 20)`, `musik.untuk_suasana('hujan-stadion', 15)`; pratinjau mp3 12 detik di `musik/`. **Disetujui user** (27 Des 2026) |

```
// di adegan (muat resep/suasana.js dan resep/kamera.js setelah adegan/panggung.js)
const k = YTResepKamera.buat('lewatBahu', { a: kepalaA, b: kepalaB, lama: 4 });
{ nama: 'ngobrol', a: 0, b: 4, tempat, ...YTResepSuasana.bidikan('hujan-stadion'), kamera: YTResepKamera.jalan(k), pusat: k.pusat, main }
// film-*.json: "kam": k.kam
YTResepKamera.rangkai('haru', { a, b, a2, benda, tutup, tangan })    // urutan bidikan lengkap
node resep/kamera.js uji                                             // cek angka
node resep/pratinjau.cjs keluar.jpg suasana|kamera 240               // lembar pratinjau
```
Jarak kamera sudah disetel untuk tokoh kita (kepala besar) di layar tegak. Kalau ada benda di antara kamera dan tokoh, geser dengan `serong` atau `sisi`.
