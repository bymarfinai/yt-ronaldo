/* Tim karangan: 8 tim lawan dengan nama Inggris netral dan kaus kandang/tandang, plus resep kostum untuk skuad karangan (resep/tim/orang.json), tinggal ganti kaus.
     YTTimKarangan.isi(orangJson)                                    // di browser: isi daftar orangnya dulu (di Node otomatis dibaca dari orang.json)
     YTKostum.pasang(THREE, gltf.scene, YTTimKarangan.resep('KARANGAN-bek-a', 'Norhaven FC', 4))            // tim karangan, kaus kandang
     YTTimKarangan.resep('KARANGAN-bek-a', 'Port Alvar', 4, { tandang: true })                               // kaus tandang
     YTTimKarangan.resep('KARANGAN-kiper', 'Hull City', 1)  ·  resep(id, 'BRA', 9)                            // klub (bola/klub.js) atau timnas sungguhan lewat YTBola.baju
     YTTimKarangan.lengkap(id, tim, nomor) → resep badan lengkap untuk bola/alat/pahat/racik.py (dipakai resep/tim/racik.cjs)
   Nama tim karangan sengaja tidak sama dengan klub sungguhan. Tanpa lambang, sponsor, atau logo; warna dan pola dari pilihan kostum/kostum.js. */
(root => {
  const P = '#f5f3ec', H = '#17171a';
  // [baju, celana, kaus kaki, kerah, lis, nomor, tambahan, kiper]   tambahan: pola, warnaPola, lebarPola, warnaLengan, warnaSisi, dasarNomor (sama dengan bola/klub.js)
  const TIM = {
    'Norhaven FC': { kota: 'kota pelabuhan di utara Inggris (karangan)', kandang: ['#1f4e8c', P, '#1f4e8c', P, P, P, {}, '#e0c23a'], tandang: [P, '#1f4e8c', P, '#1f4e8c', '#1f4e8c', '#1f4e8c', {}] },
    'Port Alvar': { kota: 'kota pantai di selatan Eropa (karangan)', kandang: ['#c9332c', H, '#c9332c', H, H, P, { pola: 'belang', warnaPola: H, lebarPola: 7.8, dasarNomor: '#c9332c' }, '#2f9c5a'], tandang: ['#e9e4d4', '#c9332c', '#e9e4d4', '#c9332c', '#c9332c', '#c9332c', {}] },
    'Kingsmere United': { kota: 'kota industri (karangan)', kandang: ['#f2b630', H, H, H, H, H, {}, '#5b3a9c'], tandang: [H, H, '#f2b630', '#f2b630', '#f2b630', '#f2b630', {}] },
    'Redhaven Town': { kota: 'kota kecil di lembah (karangan)', kandang: [P, H, P, '#b0202a', '#b0202a', '#b0202a', { pola: 'separuh', warnaPola: '#b0202a' }, '#1d6fb8'], tandang: ['#b0202a', '#b0202a', '#b0202a', P, P, P, {}] },
    'Eastvale Athletic': { kota: 'pinggiran kota besar (karangan)', kandang: ['#2c8a4e', P, '#2c8a4e', P, P, P, { pola: 'jarum', warnaPola: '#247540', lebarPola: 3.35 }, '#e86f2a'], tandang: ['#f0e6c8', '#2c8a4e', '#f0e6c8', '#2c8a4e', '#2c8a4e', '#2c8a4e', {}] },
    'Silverford City': { kota: 'kota universitas (karangan)', kandang: ['#8fb6d8', '#1d2a44', '#1d2a44', '#1d2a44', '#1d2a44', '#1d2a44', { pola: 'samar', warnaPola: '#9cc2e2' }, '#d23c6a'], tandang: ['#1d2a44', '#1d2a44', '#8fb6d8', '#8fb6d8', '#8fb6d8', P, {}] },
    'Marrowby Rovers': { kota: 'kota tambang tua (karangan)', kandang: ['#6e1f3c', '#6e1f3c', '#6e1f3c', '#e2b23a', '#e2b23a', '#e2b23a', { pola: 'selempang', warnaPola: '#e2b23a' }, '#2a9d8f'], tandang: ['#e2b23a', H, '#e2b23a', H, H, H, {}] },
    'Halden Albion': { kota: 'kota benteng di pesisir (karangan)', kandang: ['#ef7d22', H, '#ef7d22', H, H, H, { pola: 'tengah', warnaPola: H }, '#2b6cb0'], tandang: ['#2e3138', '#2e3138', '#2e3138', '#ef7d22', '#ef7d22', '#ef7d22', {}] }
  };
  const X = root.YTTimKarangan = { TIM, ORANG: {} };
  X.isi = o => { const { _, ...r } = o; X.ORANG = r; return X; };
  const terang = w => [1, 3, 5].reduce((s, i) => s + parseInt(w.slice(i, i + 2), 16), 0) > 420;
  const DASAR = { pola: null, warnaPola: null, warnaPola2: null, warnaPola3: null, warnaSisi: null, warnaLengan: null, dasarNomor: null, lebarPola: null, lenganSilang: false, atasan: 'jersey', celanaPendek: true, sabuk: false, kantong: false, lengan: 'pendek' };
  // kaus saja (untuk YTKostum.pasang): tim karangan atau tim sungguhan
  X.kaus = (tim, kiper, nomor, o = {}) => { const t = TIM[tim];
    if (!t) { const b = root.YTBola && root.YTBola.baju(tim, kiper, nomor); if (!b) throw new Error('tim tidak ada: ' + tim + ' (karangan: ' + Object.keys(TIM).join(', ') + '; atau klub di bola/klub.js, atau kode timnas)'); return b; }
    const [b, c, k, kr, l, n, x = {}] = o.tandang ? t.tandang : t.kandang, gk = (o.tandang && t.tandang[7]) || t.kandang[7] || '#2f9c5a';
    if (kiper) { const tt = terang(gk) ? H : P; return { ...DASAR, nomor, baju: gk, celana: gk, kausKaki: gk, warnaKerah: tt, lis: tt, warnaNomor: tt }; }
    return { ...DASAR, nomor, baju: b, celana: c, kausKaki: k, warnaKerah: kr, lis: l, warnaNomor: n, ...x }; };
  const orang = id => { const o = X.ORANG[id]; if (!o) throw new Error('orang karangan tidak ada: ' + id + ' (ada: ' + Object.keys(X.ORANG).join(', ') + ')'); return o; };
  X.resep = (id, tim, nomor, o = {}) => { const q = orang(id); return { ...X.kaus(tim, !!q.kiper, nomor ?? q.nomor, o), sepatu: q.sepatu }; };
  // resep badan lengkap untuk racik.py: ciri muka orangnya + kaus tim
  X.lengkap = (id, tim = 'Norhaven FC', nomor, o = {}) => { const q = orang(id), { kiper, pelatih, jas, posisi, nomor: no, nama, ...ciri } = q;
    return { nama: id, tim, negara: '', posisi: kiper ? 'kiper' : 'pemain', volume: 1, telinga: 1, tangan: null, ...X.kaus(tim, !!kiper, nomor ?? no, o), ...ciri, wajah: { hidung: [1, 1, 1.2], ...ciri.wajah }, kepala: { lebar: 1, tinggi: 1, rahang: 0, lancip: 0, dagu: 0, tirus: 0, pipi: 0, ...ciri.kepala } }; };
  X.skuad = () => Object.keys(X.ORANG).filter(k => !X.ORANG[k].pelatih);
  if (typeof module !== 'undefined' && module.exports) { const fs = require('fs'), path = require('path'), f = path.join(__dirname, 'orang.json'); if (fs.existsSync(f)) X.isi(JSON.parse(fs.readFileSync(f, 'utf8'))); module.exports = X; }
})(typeof window !== 'undefined' ? window : globalThis);
