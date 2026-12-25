/* Isi ruang iklan di semua stadion. Ganti di sini kalau sudah ada sponsor; papan.js yang menggambarnya.
     teks   tulisan besar (nama sponsor)          kecil  tulisan kecil di bawahnya
     warna  latar      tinta  tulisan            gambar  alamat gambar logo (kosong = kotak putus-putus bertanda tambah)
     di     tempat yang boleh dipakai: pinggir (papan keliling lapangan), pita (layar tribun), layar (papan skor, videotron, TV),
            tiang (layar tegak di plaza), poster (lorong penonton), dinding (spanduk muka gedung), latar (latar wawancara); kosong = semua
   Bahasa Inggris karena ceritanya berbahasa Inggris. Sebelum ada sponsor, isinya ajakan memasang iklan. Jangan menulis merek sungguhan tanpa izin user. */
(typeof window !== 'undefined' ? window : globalThis).YTSponsor = [
  { teks: 'YOUR AD HERE', kecil: 'Sponsor info in the description', warna: '#ffd21f', tinta: '#14181c' },
  { teks: 'YOUR BRAND COULD BE HERE', kecil: 'Still empty, first come first served', warna: '#e0262d', tinta: '#ffffff' },
  { teks: 'BE THE FIRST SPONSOR', kecil: 'The whole stadium sees your brand', warna: '#0f2f6b', tinta: '#ffffff' },
  { teks: 'THIS SPACE IS FOR RENT', kecil: 'Your logo goes here', warna: '#0d8a4f', tinta: '#ffffff' },
];
