/* Gaya tulisan di layar untuk short tegak 9:16 gaya HIS: tanggal dan tempat, menit laga, papan skor, tenggat, rumor, nama tokoh, sumber, kutipan, angka besar, judul bab. Digambar di canvas 2D di atas gambar akhir.
     YTTulisan.gambar(ctx, 'waktu', { tanggal: '27 DEC 2026', tempat: 'MADRID' }, { W, H, u })   u 0..1 sepanjang tulisan tampil: masuk (0–.15), diam, keluar (.85–1)
     YTTulisan.daftar → { jenis: { nama, ket, contoh } }      YTTulisan.aman(W, H) → kotak batas aman { x0, y0, x1, y1 }
   Semua tulisan bahasa Inggris dan huruf besar seperti kartu keterangan laga yang sudah dipakai (adegan/pratinjau.py, kursi-his.json: "2 DEC 2022 · SOUTH KOREA 1-1 PORTUGAL · 65'").
   Batas aman layar short: tidak masuk 15% bawah dan 10% kanan (tombol YouTube), 5% kiri, 6% atas. Ukuran huruf mengikuti tinggi layar, jadi tetap terbaca di HP. Tanpa logo, lambang, atau merek: tim cukup nama dan warna. */
(root => {
  const SANS = '"Inter Display", Inter, Carlito, "Liberation Sans", Arial, sans-serif', SERIF = 'Caladea, "DejaVu Serif", Georgia, serif', MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
  const GELAP = 'rgba(10,14,24,.82)', PUTIH = '#f6f7f9', REDUP = 'rgba(246,247,249,.72)', KUNING = '#f2c230', MERAH = '#e0453a';
  const jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), halus = x => { x = jepit(x); return x * x * (3 - 2 * x); }, keluarCepat = x => 1 - Math.pow(1 - jepit(x), 3);
  // tahap tampil: m = masuk 0..1, k = keluar 0..1, a = gabungan (untuk tembus pandang)
  const tahap = u => { const m = keluarCepat(u / .15), k = halus((u - .85) / .15); return { m, k, a: m * (1 - k), t: jepit((u - .15) / .7) }; };
  const aman = (W, H) => ({ x0: W * .05, y0: H * .06, x1: W * .90, y1: H * .85 });
  const huruf = (g, uk, tebal = 800, kel = SANS, miring = '') => { g.font = `${miring} ${tebal} ${Math.round(uk)}px ${kel}`; };
  const kotak = (g, x, y, w, h, r, isi) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = isi; g.fill(); };
  const bayang = (g, H, kuat = 1) => { g.shadowColor = `rgba(0,0,0,${.75 * kuat})`; g.shadowBlur = H * .006; g.shadowOffsetY = H * .0015; };
  const tanpaBayang = g => { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; };
  const spasi = (g, s) => { if ('letterSpacing' in g) g.letterSpacing = s; };
  // bungkus kalimat ke beberapa baris selebar `lebar`
  const bungkus = (g, teks, lebar) => { const kata = String(teks).split(/\s+/), baris = []; let b = ''; for (const k of kata) { const c = b ? b + ' ' + k : k; if (g.measureText(c).width > lebar && b) { baris.push(b); b = k; } else b = c; } if (b) baris.push(b); return baris; };
  // pecah di ' · ' dulu supaya satu keterangan (tanggal, laga) tidak terbelah di tengah
  const bungkusTitik = (g, teks, lebar) => { const bag = String(teks).split(' · '), baris = []; let b = ''; for (const k of bag) { const c = b ? b + ' · ' + k : k; if (g.measureText(c).width > lebar && b) { baris.push(b); b = k; } else b = c; } if (b) baris.push(b); return baris.flatMap(x => g.measureText(x).width > lebar ? bungkus(g, x, lebar) : [x]); };
  // huruf diketik satu per satu
  const ketik = (teks, u) => teks.slice(0, Math.round(teks.length * jepit(u)));
  const jamak = (n, satuan) => n === 1 ? satuan.replace(/S$/, '') : satuan;

  const J = {
    waktu: { nama: 'Tanggal dan tempat', ket: 'Kartu kiri atas tiap ganti laga atau lompat waktu: tanggal, tempat, lawan, babak. Diketik', contoh: { tanggal: '27 DEC 2026', tempat: 'MADRID' },
      f(g, d, { W, H, u }) { const { m, a } = tahap(u), A = aman(W, H), uk = H * .028, teks = d.teks || [d.tanggal, d.tempat, d.laga].filter(Boolean).join(' · '); huruf(g, uk, 800); spasi(g, `${uk * .04}px`);
        const lebar = A.x1 - A.x0 - uk * 1.4, baris = bungkusTitik(g, teks, lebar), wMax = Math.max(...baris.map(b => g.measureText(b).width)), hB = uk * 1.3, n = teks.length, tampil = Math.round(n * jepit(u / .3));
        g.globalAlpha = a; const kw = (wMax + uk * 1.4) * (.35 + .65 * m); kotak(g, A.x0, A.y0, kw, hB * baris.length + uk * .6, uk * .18, GELAP); g.fillStyle = KUNING; g.fillRect(A.x0, A.y0, uk * .16, hB * baris.length + uk * .6);
        g.fillStyle = PUTIH; g.textBaseline = 'middle'; let sisa = tampil; baris.forEach((b, i) => { const s = b.slice(0, Math.max(0, sisa)); sisa -= b.length + 1; g.fillText(s, A.x0 + uk * .7, A.y0 + uk * .3 + hB * (i + .5)); }); } },
    jam: { nama: 'Menit laga', ket: "Menit besar dan skor kecil di kiri atas selama adegan main bola, mis. 89' MAN CITY 2-1 HULL. Menit berjalan kalau diberi sampai", contoh: { menit: 89, kiri: 'MAN CITY', kanan: 'HULL', skor: [2, 1] },
      f(g, d, { W, H, u }) { const { m, a, t } = tahap(u), A = aman(W, H), uk = H * .052, mn = d.sampai !== undefined ? Math.round(d.menit + (d.sampai - d.menit) * t) : d.menit, tambah = d.tambah ? '+' + d.tambah : '', teksM = mn + "'" + tambah, x = A.x0 - (1 - m) * W * .4;
        g.globalAlpha = a; huruf(g, uk, 900); const wm = g.measureText(teksM).width; huruf(g, uk * .42, 800); spasi(g, `${uk * .02}px`); const bawah = d.kiri ? `${d.kiri} ${d.skor[0]}-${d.skor[1]} ${d.kanan}` : '', wb = g.measureText(bawah).width, w = Math.max(wm, wb) + uk * .7;
        kotak(g, x, A.y0, w, uk * (bawah ? 1.85 : 1.25), uk * .12, GELAP); g.fillStyle = MERAH; g.fillRect(x, A.y0, w, uk * .07);
        g.textBaseline = 'middle'; huruf(g, uk, 900); spasi(g, '0px'); g.fillStyle = PUTIH; g.fillText(teksM, x + uk * .35, A.y0 + uk * .68); if (bawah) { huruf(g, uk * .42, 800); spasi(g, `${uk * .02}px`); g.fillStyle = REDUP; g.fillText(bawah, x + uk * .35, A.y0 + uk * 1.45); } } },
    skor: { nama: 'Papan skor', ket: 'Papan skor ringkas di tengah atas: nama tim, strip warna tim (tanpa lambang), skor, menit. Turun dari atas; skor yang berubah berdetak', contoh: { kiri: { nama: 'MCI', warna: '#8cc4ee' }, kanan: { nama: 'HUL', warna: '#f5a12d' }, skor: [2, 1], menit: "90+3'" },
      f(g, d, { W, H, u }) { const { m, a, t } = tahap(u), A = aman(W, H), uk = H * .034, cx = (A.x0 + A.x1) / 2, y = A.y0 - (1 - m) * uk * 3, s = d.skorAkhir && t > .45 ? d.skorAkhir : d.skor, detak = d.skorAkhir ? Math.max(0, 1 - Math.abs(t - .45) * 8) : 0;
        g.globalAlpha = a; huruf(g, uk, 900); spasi(g, `${uk * .05}px`); const wn = Math.max(g.measureText(d.kiri.nama).width, g.measureText(d.kanan.nama).width) + uk * 1.1, ws = uk * 2.6, w = wn * 2 + ws, x = cx - w / 2, h = uk * 1.6;
        kotak(g, x, y, w, h, uk * .2, GELAP); g.fillStyle = d.kiri.warna; g.fillRect(x, y + h - uk * .16, wn, uk * .16); g.fillStyle = d.kanan.warna; g.fillRect(x + wn + ws, y + h - uk * .16, wn, uk * .16); kotak(g, x + wn, y, ws, h, 0, 'rgba(246,247,249,.94)');
        g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = PUTIH; g.fillText(d.kiri.nama, x + wn / 2, y + h * .48); g.fillText(d.kanan.nama, x + wn * 1.5 + ws, y + h * .48);
        huruf(g, uk * (1.08 + detak * .25), 900, MONO); spasi(g, '0px'); g.fillStyle = '#10141c'; g.fillText(`${s[0]}-${s[1]}`, cx, y + h * .52);
        if (d.menit) { huruf(g, uk * .55, 800); g.fillStyle = PUTIH; kotak(g, cx - uk * 1.1, y + h, uk * 2.2, uk * .85, uk * .12, MERAH); g.fillStyle = PUTIH; g.fillText(d.menit, cx, y + h + uk * .44); } g.textAlign = 'left'; } },
    hitung: { nama: 'Tenggat mengecil', ket: 'Angka tenggat besar yang menghitung mundur, mis. 21 DAYS LEFT → 1 DAY LEFT. Untuk jam berdetak di cerita', contoh: { dari: 21, ke: 1, satuan: 'DAYS', teks: 'LEFT' },
      f(g, d, { W, H, u }) { const { m, a, t } = tahap(u), A = aman(W, H), cx = (A.x0 + A.x1) / 2, cy = H * .30, n = Math.round(d.dari + (d.ke - d.dari) * halus(t / .8)), uk = H * .13, akhir = n === d.ke && d.ke !== d.dari;
        g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; bayang(g, H); huruf(g, uk * (1.15 - .15 * m), 900, MONO); spasi(g, '0px'); g.fillStyle = akhir ? MERAH : PUTIH; g.fillText(String(n), cx, cy);
        huruf(g, uk * .26, 900); spasi(g, `${uk * .03}px`); g.fillStyle = PUTIH; g.fillText(`${jamak(n, d.satuan || 'DAYS')} ${d.teks || 'LEFT'}`, cx, cy + uk * .42); if (d.kecil) { huruf(g, uk * .15, 700); g.fillStyle = REDUP; g.fillText(d.kecil, cx, cy + uk * .68); }
        tanpaBayang(g); g.textAlign = 'left'; } },
    rumor: { nama: 'Rumor', ket: 'Cap kuning REPORT · NOT CONFIRMED dan sumbernya, tiap kali narator menyebut "reports say". Muncul seperti dicap', contoh: { sumber: 'Relevo (Spain)', tanggal: '9 DEC 2026' },
      f(g, d, { W, H, u }) { const { m, a } = tahap(u), A = aman(W, H), uk = H * .03, teks = d.teks || 'REPORT · NOT CONFIRMED', sk = 1 + (1 - m) * .35, x = A.x0, y = H * .17;
        g.save(); g.globalAlpha = a; huruf(g, uk, 900); spasi(g, `${uk * .06}px`); const w = g.measureText(teks).width + uk * 1.2, h = uk * 1.6, pas = Math.min(1, (A.x1 - A.x0 - uk * .4) / w); g.translate(x + w * pas / 2, y + h / 2); g.rotate(-.035); g.scale(sk * pas, sk * pas);
        kotak(g, -w / 2, -h / 2, w, h, uk * .15, KUNING); g.save(); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip(); g.strokeStyle = 'rgba(16,20,28,.12)'; g.lineWidth = uk * .3; for (let i = -w; i < w; i += uk * .9) { g.beginPath(); g.moveTo(i, h / 2); g.lineTo(i + h, -h / 2); g.stroke(); } g.restore();
        g.fillStyle = '#10141c'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(teks, 0, h * .04); g.restore();
        const s = [d.sumber, d.tanggal].filter(Boolean).join(' · '); if (s) { g.globalAlpha = a * halus((u - .1) / .12); huruf(g, uk * .72, 700); spasi(g, `${uk * .02}px`); const ws = g.measureText(s).width + uk * .9; kotak(g, x, y + uk * 1.95, ws, uk * 1.2, uk * .12, GELAP); g.fillStyle = PUTIH; g.textBaseline = 'middle'; g.fillText(s, x + uk * .45, y + uk * 2.56); } } },
    nama: { nama: 'Nama tokoh', ket: 'Nama dan peran di sepertiga bawah (di atas batas aman), garis warna tim lebih dulu lalu namanya terbuka. Supaya penonton tahu ini siapa', contoh: { nama: 'ERLING HAALAND', peran: 'Manchester City striker', warna: '#8cc4ee' },
      f(g, d, { W, H, u }) { const { m, a } = tahap(u), A = aman(W, H), uk = H * .042, x = A.x0, y = A.y1 - uk * 3.0, buka = halus((u - .04) / .14);
        g.globalAlpha = a; huruf(g, uk, 900); spasi(g, `${uk * .03}px`); const wn = Math.min(g.measureText(d.nama).width, A.x1 - x - uk), wl = wn * buka;
        g.fillStyle = d.warna || KUNING; g.fillRect(x, y, uk * .18, uk * (d.peran ? 2.15 : 1.25) * m);
        g.save(); g.beginPath(); g.rect(x + uk * .4, y - uk * .2, wl + uk, uk * 3); g.clip(); bayang(g, H); g.fillStyle = PUTIH; g.textBaseline = 'top'; g.fillText(d.nama, x + uk * .45, y + uk * .02, A.x1 - x - uk);
        if (d.peran) { huruf(g, uk * .5, 600); spasi(g, `${uk * .02}px`); g.fillStyle = REDUP; g.fillText(d.peran, x + uk * .47, y + uk * 1.25, A.x1 - x - uk); } tanpaBayang(g); g.restore(); } },
    sumber: { nama: 'Sumber', ket: 'Sumber kecil di bawah, tepat di atas batas aman, mis. Source: ESPN. Pudar masuk dan keluar', contoh: { teks: 'Source: ESPN, Sky Sports' },
      f(g, d, { W, H, u }) { const { a } = tahap(u), A = aman(W, H), uk = H * .021; g.globalAlpha = a * .95; huruf(g, uk, 600); spasi(g, `${uk * .02}px`); const teks = d.teks || 'Source: ' + d.sumber, w = Math.min(g.measureText(teks).width, A.x1 - A.x0 - uk);
        kotak(g, A.x0, A.y1 - uk * 1.9, w + uk, uk * 1.6, uk * .25, 'rgba(10,14,24,.6)'); g.fillStyle = REDUP; g.textBaseline = 'middle'; g.fillText(teks, A.x0 + uk * .5, A.y1 - uk * 1.1, A.x1 - A.x0 - uk * 2); } },
    kutipan: { nama: 'Kutipan', ket: 'Ucapan yang benar-benar ada sumbernya, kata demi kata muncul, nama pengucap dan sumber di bawah. Jangan untuk ucapan karangan', contoh: { teks: 'Sourced quote goes here.', oleh: 'Speaker Name', sumber: 'where and when it was said' },
      f(g, d, { W, H, u }) { const { a, m } = tahap(u), A = aman(W, H), uk = H * .036, lebar = A.x1 - A.x0 - uk, x = A.x0 + uk * .3; huruf(g, uk, 700, SERIF, 'italic'); const baris = bungkus(g, d.teks, lebar), y0 = H * .30 - baris.length * uk * .65;
        g.globalAlpha = a; bayang(g, H); huruf(g, uk * 3, 700, SERIF); g.fillStyle = KUNING; g.textBaseline = 'alphabetic'; g.fillText('\u201C', x - uk * .2, y0 + uk * 1.1);
        const semua = String(d.teks).split(/\s+/), nTampil = semua.length * jepit(m * .2 + (u - .05) / .45); let i = 0; huruf(g, uk, 700, SERIF, 'italic'); g.fillStyle = PUTIH; g.textBaseline = 'top';
        baris.forEach((b, k) => { const kata = b.split(' '); let xx = x; for (const w of kata) { g.globalAlpha = a * jepit(nTampil - i); g.fillText(w, xx, y0 + uk * 1.1 + k * uk * 1.3); xx += g.measureText(w + ' ').width; i++; } });
        g.globalAlpha = a * halus((u - .45) / .12); huruf(g, uk * .5, 800); spasi(g, `${uk * .02}px`); g.fillStyle = PUTIH; const yb = y0 + uk * 1.3 + baris.length * uk * 1.3; g.fillText('\u2014 ' + String(d.oleh).toUpperCase(), x, yb);
        if (d.sumber) { huruf(g, uk * .5, 600); g.fillStyle = REDUP; g.fillText(d.sumber, x, yb + uk * .7, lebar); } tanpaBayang(g); } },
    angka: { nama: 'Angka besar', ket: 'Statistik besar yang menghitung naik, label di bawahnya, mis. 37 GOALS IN 2026. Hanya angka yang ada sumbernya', contoh: { angka: 37, label: 'GOALS', kecil: 'IN 2026' },
      f(g, d, { W, H, u }) { const { a, m, t } = tahap(u), A = aman(W, H), cx = (A.x0 + A.x1) / 2, cy = H * .32, uk = H * .14, nilai = d.angka * halus(m * .3 + t / .6 * .7), desimal = String(d.angka).includes('.') ? String(d.angka).split('.')[1].length : 0;
        let s = nilai.toFixed(desimal); if (!desimal) s = Math.round(nilai).toLocaleString('en-US'); s = (d.depan || '') + s + (d.belakang || '');
        g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; bayang(g, H); huruf(g, uk, 900); spasi(g, `${-uk * .02}px`); g.fillStyle = d.warna || KUNING; g.fillText(s, cx, cy, A.x1 - A.x0);
        huruf(g, uk * .27, 900); spasi(g, `${uk * .04}px`); g.fillStyle = PUTIH; g.fillText(d.label, cx, cy + uk * .4, A.x1 - A.x0); if (d.kecil) { huruf(g, uk * .16, 700); g.fillStyle = REDUP; g.fillText(d.kecil, cx, cy + uk * .66, A.x1 - A.x0); } tanpaBayang(g); g.textAlign = 'left'; } },
    judul: { nama: 'Judul bab', ket: 'Judul bab pendek di tengah, garis tipis melebar lalu judulnya merenggang. Untuk ganti babak cerita atau lompat tahun', contoh: { kecil: 'PART 2', teks: 'THE VERDICT' },
      f(g, d, { W, H, u }) { const { a, m } = tahap(u), A = aman(W, H), cx = (A.x0 + A.x1) / 2, cy = H * .40, uk = H * .055, lebar = A.x1 - A.x0;
        g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; bayang(g, H); g.fillStyle = KUNING; const gl = lebar * .5 * m; g.fillRect(cx - gl / 2, cy - uk * .95, gl, Math.max(1, H * .0018));
        if (d.kecil) { huruf(g, uk * .34, 800); spasi(g, `${uk * .12}px`); g.fillStyle = KUNING; g.fillText(d.kecil, cx, cy - uk * .55); }
        huruf(g, uk, 900); spasi(g, `${uk * (.02 + .08 * m)}px`); g.fillStyle = PUTIH; g.fillText(d.teks, cx, cy + uk * .2, lebar); tanpaBayang(g); g.textAlign = 'left'; } }
  };
  const X = root.YTTulisan = {
    daftar: Object.fromEntries(Object.entries(J).map(([k, v]) => [k, { nama: v.nama, ket: v.ket, contoh: v.contoh }])), aman,
    gambar(g, jenis, data, o) { const j = J[jenis]; if (!j) throw new Error('jenis tulisan tidak ada: ' + jenis + ' (ada: ' + Object.keys(J).join(', ') + ')'); const u = o.u ?? .5; if (u <= 0 || u >= 1) return; g.save(); spasi(g, '0px'); j.f(g, data && Object.keys(data).length ? data : j.contoh, { W: o.W ?? g.canvas.width, H: o.H ?? g.canvas.height, u }); g.restore(); }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = X;
})(typeof window !== 'undefined' ? window : globalThis);
