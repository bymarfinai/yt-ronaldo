# Aset yang kurang untuk short Haaland dan Pochettino

**[user]** 26 Des 2026: naskah versi 4 kedua cerita **disetujui**. Asetnya dibuat di **sesi baru**; catatan tambahannya sudah masuk di bawah dan di `CATATAN-USER.md` bagian 3. Dicek ke isi repo pada tanggal yang sama.

## Status tahap 1 (26 Des 2026): **disetujui user** (26 Des 2026), dipakai di film Haaland
- Sudah ada: amplop, berkas, jam, klasemen, kalender, kaus, ruang sidang dengan delapan orang, dan contoh kecil alam (bekas pijakan, pantulan, air mengalir).
- Tahap 2, **disetujui user** (26 Des 2026), belum dipasang: enam pemain Hull karangan, sepatu kiper City di tanah aus, dan sepuluh bidikan pertandingan (`uji-hull.js`).
- Tahap 3, **disetujui user** (26 Des 2026), belum dipasang: tanda tangan kontrak, garis tanda tangan kosong, layar HP dengan kaus di gantungan, dan terowongan (`uji-kontrak.js`).
- Pochettino tahap 1, **menunggu pendapat user**, belum dipasang: Paris 2001 (kunci lama, lobi, tiga pagi sarapan, jalan basah; `uji-paris.js`). Tampilan hotel, nomor 17, baju, dan rambut 2001 adalah perkiraan kita.
- Belum: Pochettino selain Paris (laga Emirates, pembuka, ruang pemilik klub, ruang pers, pintu penutup); untuk Haaland tidak ada yang menahan film lagi: loker memakai ruang ganti stadion, sidang kosong memakai ruang yang sama tanpa orang (`kosong` di `film-haaland.json`). Kalau mau lebih kaya: satu loker yang benar-benar kosong, tangan petugas di berkas dan klasemen, pintu yang ditutup.
- Pertandingan 19 Des 2026 (Sky Sports lewat ringkasan, ESPN): kick-off 15.00; gol 42', 76' (Sky menulis 77'), 86'; kiper City Donnarumma. Keluar 78' Fernandez dan Ndiaye, 83' Dias, Anderson, Cherki; masuk O'Reilly, Semenyo, Nunes, Foden, Bouaddi. Cuaca tidak ditemukan. Matahari terbenam sekitar 15.50, jadi gol pertama senja dan babak kedua malam berlampu.
- Isi klasemen: keadaan 21 Des 2026 setelah 16 laga, dari Wikipedia lewat ringkasan; cek ulang sebelum tayang.
- Cacat kecil tahap 1 (bahu kaus, tangan di meja, sepatu di lantai, jejak bola) sudah dibetulkan.

## Dipakai dua cerita
| Aset | Untuk |
|---|---|
| Papan klasemen, barisnya bisa turun, angkanya bisa dicoret | pembuka Pochettino, kejutan Haaland |
| Kalender Desember dan Januari (`cerita-kalender` sudah ada, isinya disesuaikan), lembarnya bisa lepas | jam yang jalan |
| Ruang rapat: meja panjang, kursi, pintu setengah tertutup | sidang tiga orang; ruang pemilik klub |

## Haaland
| Aset | Catatan |
|---|---|
| Amplop bersegel | benda yang kembali, segelnya polos |
| Tumpukan berkas, jatuh satu per satu | rapi dan berantakan |
| Tiga orang sidang, dari belakang | NPC karangan, tidak menyerupai siapa pun |
| Jam meja | jarumnya jalan |
| Kaus belang merah biru polos di gantungan | tanpa lambang dan merek |
| Pemain lawan (Hull) | NPC berjersey warna lawan |
| Kiper City | cek dulu siapa yang main 19 Des; dibidik dari sepatu, mukanya tidak ditonjolkan |

## Pochettino
| Aset | Catatan |
|---|---|
| Pochettino muda (tahun 2001) | diracik dari tokoh yang ada, tanpa Tripo |
| Arteta remaja | sama |
| Kunci kamar hotel lama | benda yang kembali |
| Resepsionis hotel Paris 2001 | hujan di kaca |
| Meja sarapan hotel, cahaya pagi berganti | |
| Jalan Paris basah | |

## Sudah ada, tinggal dipakai
Haaland, Pochettino, Arteta, stadion City dan Arsenal, terowongan, lorong, ruang pers, ruang kontrak, kontrak, pulpen, HP, surat, hujan.

## Alam dan cuaca
| | Keadaan sekarang | Yang harus dibuat |
|---|---|---|
| Rumput 3D | ada di stadion (`stadion/tekstur.js`) | dipakai dan dicek dari jarak dekat setinggi sepatu |
| Tanah tidak rata, pohon fraktal | ada (`tempat/timbul.js`, `tempat/pohon.js`) | dipakai |
| Hujan, salju, kabut, permukaan basah | ada (`latar/efek.js`) | dipakai, pilih satu per adegan |
| Bekas sepatu, bola, ban | tidak ditemukan yang mengikuti orang lewat | **baru** |
| Pantulan sungguhan di genangan dan lantai basah | tidak ditemukan | **baru** |
| Air mengalir (selokan, kaca jendela) dan percik saat diinjak | tidak ditemukan yang siap pakai | **baru** |

## Orang per adegan (usulan, boleh diubah asal tetap bercerita)
| Adegan | Orang dan kerjaannya |
|---|---|
| Gol Haaland | kawan berlari memeluk; bek lawan jatuh dan memukul rumput; kiper lawan memungut bola dari jaring; wasit menunjuk tengah; penonton belakang gawang melompat tidak serempak |
| Bola salah oper, menit 86 | bek City mengangkat tangan, pelatih berbalik ke bangku, pemain cadangan berdiri, penonton memegang kepala |
| Ruang sidang | tiga orang dari belakang: satu membalik berkas, satu mencatat, satu menatap jam; pengacara dua pihak berbisik; petugas menambah tumpukan |
| Haaland tanda tangan | staf menggeser kertas, fotografer membidik, pengacara membaca, satu orang di pintu menelepon |
| Emirates, kalah 3-2 | pemain United membungkuk memegang lutut; asisten menunjuk jam; ofisial keempat memegang papan; penonton tuan rumah berpelukan, pendukung tamu mulai pulang |
| Ruang pemilik klub | siluet: satu berdiri di jendela, satu menelepon, satu menarik kursi kosong, satu diam menatap HP |
| Hotel Paris 2001 | resepsionis mencari kunci, tamu lain mengibaskan payung, porter mengangkat koper, pemain baru lain menunggu di sofa |
| Meja sarapan | pelayan menuang kopi, tamu membaca koran, pemain lain bercanda di meja sebelah |
| Arteta di ruang pers | wartawan mengacungkan tangan, mengetik, memegang perekam; juru kamera menggeser fokus |
| Pochettino menunggu di pintu (penutup) | sengaja sepi; satu orang lewat di ujung lorong dan membuang muka |

## Cuaca (usulan)
Paris: hujan, jalan basah, lampu memantul. Lorong dan ruang rapat: hujan di kaca. Laga City dan Emirates: cek cuaca aslinya dulu. Salju hanya kalau tempat dan tanggalnya cocok.

## Urutan
Haaland dulu (naskahnya lebih awet sampai sekitar 20 Januari), lalu Pochettino (hasil laga 27 dan 30 Desember harus diperbarui dulu).
