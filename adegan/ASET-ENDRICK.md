# Aset untuk short Endrick, "Locked Door"

**[user]** 26 Des 2026: naskah **disetujui**, urutannya **sesudah Haaland**. Gaya HIS. Semua aturan di `CATATAN-USER.md` berlaku: adegan tidak sepi, tidak ada yang tembus, tidak datar, tanpa logo dan merek. Tunjukkan gambar ke user dulu.

## Aturan membuat (user, 26 Des 2026)
**[user]** "asset yg udh ada kan gausah lu bikin lagi kan? trus gerak ambil dari library aja itu kan udh banyak ya kecuali gerak yg belum ada." Jadi: cari dulu, pakai yang ada, bikin baru hanya yang tidak ditemukan.

## Status (sesi aset, 26 Des 2026)
- **Disetujui user (26 Des 2026)**: pintu besi (menutup, palang masuk sendiri, terbuka, tangan di gagang) dan gocekan tiga lawan; `pintu-endrick.js`, `uji-endrick.js`.
- Dari sumber: gol Espi menit 63 = **sundulan** dari umpan silang Endrick di sisi **kiri** ([Real Madrid](https://www.realmadrid.com/es-ES/noticias/futbol/primer-equipo/cronicas/cronica-avila-real-madrid-dieciseisavos-de-final-copa-del-rey-17-12-2026), [Al Jazeera](https://www.aljazeera.com/sports/2026/12/18/real-madrid-copa-del-rey-avila-vinicius-dumfries-espi-football)). Bidikan umpannya mengikuti ini.
- Perkiraan: kaus Avila merah, celana biru, kaus kaki hitam (warna klub menurut [Wikipedia](https://en.wikipedia.org/wiki/Real_%C3%81vila_CF); kaus malam itu tidak ketemu), Madrid putih, stadionnya `hayes-lane` (6.000 kursi, sama dengan kapasitas Adolfo Suarez) dengan papan netral.
- **Dibuat, menunggu pendapat user** (`uji-endrick2.js`, `tempat-endrick.js`): bangku cadangan (dua cadangan dipanggil, Endrick tinggal di ujung bersama medis), umpan silang + sundulan Espi dari belakang (nomor 19), papan 170 menit, lorong wartawan, ruang pers, kaus belang merah hitam + kalender di depan pintu yang sama, gol di Lille, tiga gol di Metz.
- Lille 1-2 Lyon, 11 Jan 2026: menit 42 atau 43 (sumber berbeda), menyambar umpan silang dari kiri ([beIN](https://www.beinsports.com/en-us/soccer/coupe-de-france/articles/endrick-makes-instant-impact-with-first-goal-for-lyon-2026-01-11), [AP](https://wtop.com/news/2026/01/brazil-forward-endrick-scores-in-lyon-debut-in-french-cup-win-at-lille)). Metz 2-5 Lyon, 25 Jan 2026: 11' dari umpan tarik, akhir babak pertama lewat sela kaki kiper, 87' penalti rendah ke kanan kiper ([Flashscore](https://www.flashscore.com/news/metz-lyon-ligue-1-report-2026-01-25/SxLWSZk3), [Goal](https://www.goal.com/en/lists/endrick-hat-trick-lyon-metz-real-madrid-loanee-france/blt25f8fc8ad6595051)).
- Perkiraan: kaus Lyon memakai yang ada di `bola/klub.js` (kaus kedua laga itu tidak ketemu), Lille merah-biru tua, Metz merah tua, kiper dan letak orang karangan; gawang Metz memakai stadion Lille dan hanya dibidik dekat. Muka Endrick saat papan 170 menit: berdiri di belakang wasit cadangan, bukan kejadian yang tercatat.
- Belum: kerumunan pembuka di Avila (napas berasap, lampu menyala).

## Pakai yang ada
| Butuh | Ambil dari |
|---|---|
| Endrick, Mourinho berjas, pemain Madrid | `bola/tokoh/pemain/` |
| Pemain Real Ávila dan kipernya | enam pemain karangan Hull (`adegan/orang-hull.json` di `claude/aset-short`), **ganti kaus saja** |
| Stadion Ávila | stadion terkecil yang cocok dari `stadion/data/` atau stadion kecil di `stadion/kompleks/`; bidik satu tribun dan pagar, tulis "perkiraan" |
| Stadion Lyon dan Lille | `stadion/data/` |
| Ruang pers, lorong, bangku cadangan, terowongan | `stadion/ruang.js` |
| Wartawan, fotografer, petugas | `npc/` |
| Mikrofon, kamera TV, meja pers | `assets/forma/` |
| Kalender, jam, kaus gantung (ganti warna jadi merah hitam) | `benda-short.js` di `claude/aset-short` |
| Kabut napas, keringat | `vfx/` dan `latar/efek.js` |

| Gerak | Ambil dari library |
|---|---|
| Menggiring, mengoper, menendang, menyundul, selebrasi | `bola/gerak/ronaldo.json` |
| Lari, mulai lari, berhenti, jalan samping dan mundur, joging | `assets/gerak/v3/` |
| Duduk, menunggu, melihat sekeliling, tepuk tangan, bersorak, kesal, tertunduk, pemanasan, berbalik | `assets/gerak/tripo/` |

## Bikin baru (hanya ini)
| Yang baru | Kenapa |
|---|---|
| **Pintu besi yang bisa menutup, terkunci, dan membuka**, cahaya di baliknya | pintu di `ruang.js` diam di tempat; ini benda yang kembali di empat bagian |
| **Tiga lawan yang terlewati**: salah langkah, terpeleset, telat | belum ketemu di library; giringan Endrick sendiri memakai yang ada. Bukan versi jurus `vfx/` |

Penerima umpan (Carlos Espí) belum punya tokoh: pakai pemain Madrid lain dari belakang, mukanya tidak terlihat. Warna kaus Ávila, kaus Madrid malam itu, dan kaus tandang Lyon dicek dulu; belum ketemu. Tiga gol di Metz dibidik dekat karena stadionnya belum ada.

## Supaya cepat
Diukur dari putaran Paris sesi aset (26 Des 2026): 21,6 menit, **73% menggambar dan mengecek**, 22% menulis adegan, sisanya menunggu.
1. Cek pakai gambar kecil dan sedikit; gambar penuh sekali di akhir.
2. Yang digambar ulang hanya bidikan yang berubah (sesi film sedang memasangnya di `film.cjs`).
3. Uji tembus dengan angka dulu, baru dipotret.
4. Tunjukkan beberapa adegan sekaligus ke user, tidak satu per satu.

## Orang per adegan
| Adegan | Orang dan kerjaannya |
|---|---|
| Bangku cadangan | cadangan lain dipanggil pemanasan, asisten menunjuk papan, dokter menutup tas; hanya Endrick yang tetap duduk |
| Stadion Ávila | penonton dekat sekali di balik pagar, berjaket, napas berasap; anak menunjuk ke lapangan; petugas menyalakan lampu |
| Lorong wartawan | wartawan berdesakan, petugas pers melirik jam, rekan setim lewat sambil menahan senyum |
| Ruang pers | Mourinho tenang dan sopan; wartawan mengetik, mengangkat tangan |

## Batas
- Mourinho tidak digambarkan jahat, menghukum, atau menyeringai. Pintu itu kiasan; **bukan Mourinho yang memegang kuncinya di gambar**.
- Cuaca Ávila malam itu belum ditemukan. Napas berasap masuk akal untuk Desember, tetapi salju jangan ditampilkan sebagai fakta.
- Ucapan Endrick disampaikan narator; bibirnya boleh bergerak, teks kutipannya tidak ditulis seolah kata per kata.
- Laga: https://www.fotmob.com/matches/real-madrid-vs-real-avila/918ktmc (umpan Endrick, gol Espí menit 63) dan https://avilared.com/art/96417/real-avila-real-madrid-copa-del-rey (ringkasan pencarian).

## Urutan
1. Pintu. 2. Gocekan tiga lawan. 3. Susun adegan dari yang sudah ada.
