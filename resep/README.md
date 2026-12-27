# Resep bersama: suasana dan kamera

Supaya tiap film tidak menulis ulang cahaya, cuaca, warna, bunyi latar, dan gerak kamera. **Belum disetujui user** (27 Des 2026); lembar pratinjaunya `suasana.jpg` dan `kamera.jpg`.

| Berkas | Isi |
|---|---|
| `suasana.js` | 15 suasana: pagi, siang, sore, senja, malam, lampu stadion, hujan di stadion, kabut pagi, salju, dan 6 perasaan dari `adegan/GAYA-HIS.md` bagian 6 (keluarga, dibuang, ruang ganti, laga, kantor, kilas balik). Tiap suasana: cahaya panggung, warna lensa, cuaca (`latar/efek.js`), salju atau basah, bunyi latar |
| `suasana.py` | bunyi latar suasana untuk `adegan/skor.py`: `latar(L, 'hujan-stadion', kunci, riuh=riuh)` |
| `kamera.js` | 15 gerak kamera HIS (dorong, mundur, lewat bahu, dari bawah, dari atas, ikut dari belakang, satu bidikan dua isi, fokus pindah, dari mata tokoh, setinggi rumput, naik, sapuan, benda ke muka, dua muka dari samping, melayang) dan 6 pola adegan dari `adegan/GAYA-HIS.md` bagian 5 (ngobrol, serangan, haru, dimarahi, menunggu hasil, menang) |
| `uji-resep.js`, `pratinjau.cjs` | adegan uji dan pembuat lembar pratinjau tegak 9:16 |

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
