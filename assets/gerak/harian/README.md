# Gerak harian: duduk, meja, kasur, menggenggam

28 gerak sehari-hari untuk semua tokoh ber-rangka cetakan (`infantri-tripo`). Lembar foto: [lembar.jpg](lembar.jpg).

**Status:** menunggu persetujuan user, belum dipasang ke episode mana pun.

## Melihat

```
python -m http.server 8000
```

Buka `http://localhost:8000/bola/pratinjau-harian.html`. Ganti tokoh dengan `?tokoh=bola/tokoh/pemain/<id>.glb`, pilih gerak dengan `?g=minum_duduk`.

## Memakai

Muat `engine/gerak-lapis.js`, lalu `bola/gerak-harian.js`.

```js
const R = YTGerakLapis.rig(THREE, model, {});
const H = YTGerakHarian.pasang(THREE, YTGerakLapis, R, rangkaTripo);   // assets/gerak/rangka-tripo.json
const K = await H.muat(klip);                                          // assets/gerak/harian/<id>.json
K.pose(t);                                                             // tiap frame, murni fungsi t
const { p, q, dipegang } = K.benda(0, t);                              // letak benda di dunia
```

- **Pakai `H.muat`, jangan memutar klipnya langsung.** Koreksi tangan, telapak, dan tinggi perabot dihitung untuk badan yang dipakai. Klip mentah di badan lain bisa tembus.
- `K.dudukan` dan `K.meja` = tinggi perabot untuk badan itu, dalam meter (tokoh 1,75 m). Buat kursi dan mejanya setinggi itu. Tepi meja `K.mejaDari` meter di depan pinggul; punggung `K.sandaran` meter di belakangnya.
- Benda: sumbu y ke arah ibu jari, z keluar dari telapak. Cangkir dihitung 14 cm, jari-jari 3,6 cm.
- `minum_duduk` mengantar cangkir ke mulut memakai data mesh `muka`. Tokoh tanpa mesh itu hanya mengangkat cangkir sampai dagu.
- `jabat_tangan` untuk dua tokoh berhadapan, jarak 1,05 m.

## Daftar

| Klip | Gerak | Perabot | Benda | Lama |
|---|---|---|---|---|
| `duduk_bercerita` | Teman duduk bercerita, kedua tangan bergerak bergantian | kursi | – | 5.0 dtk, berulang |
| `duduk_tertawa` | Duduk: tertawa terbahak, badan berguncang, tangan kiri di perut, kanan menepuk paha | kursi | – | 2.0 dtk, berulang |
| `duduk_menoleh` | Duduk di kursi: tenang lalu menoleh tajam ke KIRI-nya | kursi | – | 2.5 dtk |
| `duduk_angkat_tangan` | Duduk: mengangkat tangan kanan tinggi | kursi | – | 4.0 dtk |
| `duduk_terangguk` | Duduk di kursi | kursi | – | 4.0 dtk, berulang |
| `cerita_gantung` | Duduk bercerita dua tangan, condong berbisik, MENDADAK berhenti: telunjuk di bibir | kursi | – | 6.0 dtk |
| `rogoh_saku_duduk` | Duduk di kursi: tersentak, merogoh saku kanan, melihat HP, menaruhnya di meja | kursi | hp (frame 34–96) | 5.0 dtk |
| `duduk_gugup` | Duduk di meja kafe: dua tangan memutar cangkir, melirik ke depan lalu menunduk, kaki bergoyang | kursi + meja | cangkir | 4.0 dtk, berulang |
| `duduk_topang_dagu` | Duduk di meja: bertopang dagu bosan membaca, kepala merosot pelan | kursi + meja | – | 5.0 dtk, berulang |
| `duduk_dejavu` | Duduk terpaku menatap cangkir, lalu perlahan menengok ke sekeliling dengan heran | kursi + meja | – | 6.0 dtk |
| `ketik_hidup_duduk` | Duduk di meja: mengetik sambil membaca, berhenti menggulir touchpad, condong mengetik cepat, bersandar sedikit | kursi + meja | – | 6.0 dtk, berulang |
| `minum_duduk` | Duduk di meja: tangan kanan meraih gelas di kanan, menyeruput, menaruh, kembali mengetik | kursi + meja | cangkir (frame 18–54) | 3.0 dtk |
| `aduk_kopi_duduk` | Duduk di meja mengaduk kopi dengan sendok di tangan kanan | kursi + meja | sendok | 2.0 dtk, berulang |
| `menulis_pena` | Duduk di meja: menulis dengan pena bulu, sekali mencelup tinta | kursi + meja | pena | 4.0 dtk, berulang |
| `duduk_tepi_hp` | Duduk di tepi kasur/kursi rendah, HP di pangkuan, mengangguk mendengarkan | tepi kasur | hp | 3.0 dtk, berulang |
| `duduk_tepi_mikir` | Duduk di tepi kasur, tangan kanan ke dagu berpikir/menebak, HP di tangan kiri | tepi kasur | hp kiri | 4.0 dtk |
| `selonjor_main_hp` | Duduk selonjor bersandar bantal di kasur, HP dua tangan, jempol menggulir | di atas kasur | hp | 4.0 dtk, berulang |
| `tidur_bersandar` | Tertidur bersandar bantal di kasur, napas pelan, kepala miring | di atas kasur | – | 4.0 dtk, berulang |
| `kaget_tegak` | Dari selonjor tersentak tegak, HP didekatkan ke wajah, menahan | di atas kasur | hp | 2.0 dtk |
| `letakkan_cangkir` | Pelayan membungkuk meletakkan cangkir di meja | – | cangkir (frame 0–36) | 3.0 dtk |
| `rogoh_saku_hp` | Berdiri: merogoh saku kanan, HP diangkat & dilihat | – | hp (frame 26–98) | 5.0 dtk |
| `jalan_lihat_hp` | Jalan santai sambil melihat HP di tangan kanan | – | hp | 1.5 dtk, berulang |
| `jabat_tangan` | Jabat tangan: dipakai DUA tokoh berhadapan 1,05 m, telapak bertemu di garis tengah f15–54, dua ayunan | – | tangan lawan (frame 4–47) | 2.6 dtk |
| `sodorkan_kartu` | Menyodorkan kartu nama dengan dua tangan | – | kartu (frame 0–50) | 3.0 dtk |
| `terima_kartu` | Menerima kartu dengan dua tangan | – | kartu | 4.0 dtk |
| `tarik_koper` | Jalan menarik koper beroda di belakang, tangan kanan di gagang | – | gagang | 2.0 dtk, berulang |
| `buka_tas_periksa` | Berdiri di meja: membuka tutup tas | – | – | 5.0 dtk |
| `angkat_bahu` | Berdiri: angkat bahu, telapak terbuka ke atas, kepala miring "ya begitulah" | – | – | 2.0 dtk |

## Hasil uji

Tiap frame diukur. Batas: lengan ke badan, tangan ke kepala, tangan ke paha 1,5 cm; telapak ke lantai dan tangan ke meja 1 cm; sentakan 12.

| Tokoh | Lulus |
|---|---|
| Ronaldo | 28/28 |
| Jeremy Doku | 28/28 |
| Diego Simeone (jas) | 27/28: `duduk_terangguk`, lengan masuk jas 2,1 cm (diuji tanpa `bola/jas-angin.js`) |

Belum diuji: tokoh lain, NPC, anak, rok atau gaun; tangan kiri menembus tangan kanan; jari menembus benda. `jabat_tangan` belum dicoba dengan dua tokoh.

## Asal

Semua klip buatan sendiri. Tidak ada mocap pihak lain di folder ini.
