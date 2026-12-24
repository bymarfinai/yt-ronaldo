# NPC dan penonton

Semua orang di folder ini karangan sendiri (bukan orang sungguhan), dibuat tanpa Tripo. Status: **contoh, belum disetujui user**. Jangan dipasang ke episode dan jangan mengisi semua stadion sebelum disetujui.

## NPC rinci (wasit, pelatih, wartawan, ibu, anak, suporter)
```
pip install numpy scipy pillow scikit-image meshoptimizer
python3 npc/alat/racik-npc.py npc/npc.json dist/npc/tokoh semua        # atau: NPC-wasit NPC-ibu …
node npc/lembar-npc.cjs dist/npc/cek.jpg dist/npc/tokoh/NPC-ibu.glb    # badan 6 arah, atas, muka; ARAH=muka = kepala 8 arah
node npc/foto-npc.cjs dist/npc/tokoh dist/npc/grup.jpg                 # foto bersama bendanya; TANGAN=1 = potret dekat genggaman
```
- Mesin kepala dan badan dipinjam dari `bola/alat/pahat/racik.py` (hanya dibaca). Rangkanya sama dengan pemain, jadi gerak yang ada seharusnya cocok; **gerak jalan dan lari belum diuji di NPC**.
- Resep `npc.json`: data ciri seperti `bola/pemain.js`, ditambah `wanita`, `perut`, `pipiMerah`, dan `busana`:
  `celana {warna, lebar, sampai}` · `atasan {warna | corak, tebal, hem, lengan, buka, kerah, kancing, saku, rok, lis, leher}` · `sabuk` · `kerah` · `kerahBulat` · `dasi` · `rompi {warna, saku}` · `kalung {tali, luar, y}` · `kerudung {warna, ciput}` · `rambut {jenis bob | kuncir | sanggul, belah, panjang, ikat, rapat}` · `topi {jenis bucket | pet, warna, lis, pinggir}` · `kacamata` · `alas sepatu | sandal | bola`, `sol`, `warnaAlas`, `warnaTali`, `kakiPolos`.
- Tinggi badan ada di `extras.tokoh.skala`; adegan yang memasangnya.

## Penonton tribun (ringan, bergerak)
```js
const P = await YTPenonton.siap(THREE, dataPenonton);                                   // npc/penonton.json
const O = P.isi(S.kursi, { warna: ['#2467c9', '#f5c21b'], kulit: 'nusantara', pilih: k => k[8] === 'S' });   // S = YTStadion.rakit(…, { kursi: true })
scene.add(O.grup); O.suasana('gol', detik); O.kamera(camera.position); O.pose(detik);   // tenang | dukung | gol | kecewa
```
- 12 bentuk orang × 2 tingkat rincian (±2.200 dan ±360 segitiga). Warna kulit, rambut, baju, celana, topi, dan tinggi badan diacak per orang; pendukung memakai warna tim. Pilihan lain: komentar kepala `npc/penonton.js`. 10 gerak dan 7 ekspresi muka.
- Seluruh orang digerakkan di kartu grafis. Satu orang mendapat jatah .58 × .75 m; siku, topi, dan kain dirapatkan ke jatah itu supaya tidak menembus tetangga, kursi, atau pagar depan. Orang yang tepat di belakang orang duduk ikut duduk.
- Membuat ulang datanya: `python3 npc/alat/pahat-penonton.py dist/npc/penonton && node npc/alat/panggang-penonton.cjs dist/npc/penonton npc/penonton.json`, lalu **wajib** `python3 npc/alat/cek-penonton.py` (semua gerak × semua bentuk; pasangan > 2 cm harus 0. Kain di sandaran kursi paling dalam 1,7 cm).
- Potret di stadion: `KULIT=nusantara SISI=S,TS,SB node npc/potret-penonton.cjs keluar.jpg gelora-bung-karno "gol;.4;0,4,8;0,6.4,40;50"`. Halaman pratinjau: `npc/pratinjau-npc.cjs`.
- Bendera penonton sengaja polos dengan lajur di sisi tiang, supaya tidak menyerupai bendera negara.
