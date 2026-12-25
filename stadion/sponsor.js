/* Isi ruang iklan di semua stadion. Ganti di sini kalau sudah ada sponsor; papan.js yang menggambarnya.
     teks   tulisan besar (nama sponsor)          kecil  tulisan kecil di bawahnya
     warna  latar      tinta  tulisan            gambar  alamat gambar logo (kosong = kotak putus-putus bertanda tambah)
     di     tempat yang boleh dipakai: pinggir (papan keliling lapangan), pita (layar tribun), layar (papan skor, videotron, TV),
            tiang (layar tegak di plaza), poster (lorong penonton), dinding (spanduk muka gedung), latar (latar wawancara); kosong = semua
   Sebelum ada sponsor, isinya ajakan memasang iklan. Jangan menulis merek sungguhan tanpa izin user. */
(typeof window !== 'undefined' ? window : globalThis).YTSponsor = [
  { teks: 'PASANG IKLAN DI SINI', kecil: 'Info sponsor ada di deskripsi', warna: '#ffd21f', tinta: '#14181c' },
  { teks: 'MEREK KAMU BISA DI SINI', kecil: 'Masih kosong, siapa cepat dia dapat', warna: '#e0262d', tinta: '#ffffff' },
  { teks: 'JADI SPONSOR PERTAMA', kecil: 'Satu stadion lihat merek kamu', warna: '#0f2f6b', tinta: '#ffffff' },
  { teks: 'RUANG INI DISEWAKAN', kecil: 'Logo kamu tampil di sini', warna: '#0d8a4f', tinta: '#ffffff' },
];
