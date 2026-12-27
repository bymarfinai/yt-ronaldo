/* Lembar pratinjau gaya tulisan di layar (resep/tulisan.js): tiap jenis di atas potret suasana, saat masuk dan saat diam, garis putus batas aman.
     node resep/tulisan-pratinjau.cjs [keluar.jpg=resep/tulisan.jpg] [lebar=240]      latar dari resep/suasana.jpg kalau ada */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), A = path.join(__dirname, '..'), [, , keluar = path.join(__dirname, 'tulisan.jpg'), lebar = '240'] = process.argv;
const L = +lebar, H = Math.round(L * 16 / 9 / 2) * 2, KOL = 5, latar = fs.existsSync(__dirname + '/suasana.jpg') ? 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/suasana.jpg').toString('base64') : null;
const CONTOH = [
  ['waktu', { tanggal: '19 DEC 2026', laga: 'MAN CITY 2-1 HULL' }, 5],
  ['jam', { menit: 87, sampai: 89, kiri: 'MAN CITY', kanan: 'HULL', skor: [1, 1] }, 6],
  ['skor', { kiri: { nama: 'MCI', warna: '#8cc4ee' }, kanan: { nama: 'HUL', warna: '#f5a12d' }, skor: [1, 1], skorAkhir: [2, 1], menit: "90+3'" }, 5],
  ['hitung', { dari: 21, ke: 1, satuan: 'DAYS', teks: 'LEFT', kecil: 'UNTIL THE VERDICT' }, 9],
  ['rumor', {}, 4],
  ['nama', {}, 0],
  ['sumber', {}, 1],
  ['kutipan', {}, 10],
  ['angka', {}, 12],
  ['judul', {}, 14]
];
(async () => { const br = await chromium.launch(), p = await br.newPage({ deviceScaleFactor: 2 }); await p.setContent('<body style="margin:0;background:#111"><canvas id=c></canvas></body>'); await p.addScriptTag({ path: path.join(__dirname, 'tulisan.js') });
  const u = await p.evaluate(async ({ L, H, KOL, CONTOH, latar }) => { const c = document.getElementById('c'), g = c.getContext('2d'), TL = 30, N = CONTOH.length * 2, B = Math.ceil(N / KOL), s = 2; c.width = L * KOL * s; c.height = (H + TL) * B * s; g.scale(s, s); g.fillStyle = '#111'; g.fillRect(0, 0, L * KOL, (H + TL) * B);
    let img = null; if (latar) { img = new Image(); img.src = latar; await img.decode(); } await document.fonts.load('900 20px "Inter Display"'); await document.fonts.load('italic 700 20px Caladea'); await document.fonts.load('900 20px "JetBrains Mono"');
    const W0 = 240, H0 = 426;   // ukuran potret di suasana.jpg
    CONTOH.forEach(([j, d, bg], i) => [[.09, 'masuk'], [.5, 'diam']].forEach(([uu, kt], k) => { const n = i * 2 + k, x = (n % KOL) * L, y = Math.floor(n / KOL) * (H + TL); g.save(); g.translate(x, y + TL); g.beginPath(); g.rect(0, 0, L, H); g.clip();
      if (img) { g.drawImage(img, (bg % 5) * W0, Math.floor(bg / 5) * (H0 + 30) + 30, W0, H0, 0, 0, L, H); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, L, H); } else { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#26324a'); gr.addColorStop(1, '#0c1018'); g.fillStyle = gr; g.fillRect(0, 0, L, H); }
      YTTulisan.gambar(g, j, d, { W: L, H, u: uu }); const A = YTTulisan.aman(L, H); g.setLineDash([3, 3]); g.strokeStyle = 'rgba(255,80,80,.55)'; g.lineWidth = 1; g.strokeRect(A.x0, A.y0, A.x1 - A.x0, A.y1 - A.y0); g.restore();
      g.fillStyle = '#eee'; g.font = '600 13px Arial'; g.fillText(YTTulisan.daftar[j].nama + ' · ' + j + ' · ' + kt, x + 6, y + 19, L - 12); }));
    return c.toDataURL('image/jpeg', .74); }, { L, H, KOL, CONTOH, latar });
  fs.writeFileSync(keluar, Buffer.from(u.split(',')[1], 'base64')); console.log('ditulis', keluar, (fs.statSync(keluar).size / 1024).toFixed(0) + ' KB'); await br.close(); })();
