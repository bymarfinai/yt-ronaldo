/* Resep suasana: cahaya, cuaca, warna lensa, dan bunyi latar sekaligus, cukup dipanggil dengan satu nama. Pustaka bersama untuk semua adegan.
     const R = YTResepSuasana;  bidikan: { ...R.bidikan('hujan-stadion'), main, kamera }            // = { cahaya, warna } untuk adegan/panggung.js
     R.cahaya('sore', { arah: [10, 30, 40] })   R.warna('keluarga', { buka: .3 })                         // ambil satu bagian, boleh diubah
     const E = R.efek(THREE, 'hujan-stadion', { pusat: [0, 0, 0] }); E.forEach(e => scene.add(e.grup)); tiap gambar: E.forEach(e => e.waktu(detik, kamera))
     R.selimut(THREE, grupTempat, 'salju')      // salju menumpuk atau permukaan basah, kalau resepnya punya
     R.bunyi('hujan-stadion') → [[nama, dB, pan], …] bunyi latar untuk adegan/skor.py; dari Python: resep/suasana.py
     node resep/suasana.js json  → seluruh resep sebagai JSON
   Warna per perasaan mengikuti adegan/GAYA-HIS.md bagian 6. Angkanya diambil dari adegan yang sudah jadi (uji-kecil, uji-bangku, uji-kursi, uji-his, film-short). */
(root => {
  const R = {
    // ---------- waktu dan cuaca (luar) ----------
    pagi: { nama: 'Pagi cerah', ket: 'Matahari rendah dan hangat, langit biru muda. Awal hari, harapan', perasaan: 'harapan',
      cahaya: { langit: ['#6fb3e0', '#e6f1f4'], atas: '#eaf2ff', bawah: '#b9a98c', h: 1.15, l: 3.1, w: '#ffe6b8', arah: [-26, 24, 40], kabut: [300, 2600] },
      warna: { buka: .45, tepi: .4, jenuh: 1.05, sorot: [1.04, 1, .94] }, bunyi: [['bird-1', -24, -.3], ['wind-4', -32, .2]] },
    siang: { nama: 'Siang terang', ket: 'Matahari tinggi, bayangan pendek. Latihan, laga sore hari', perasaan: 'biasa',
      cahaya: { langit: ['#8fb0cf', '#dfe6ea'], atas: '#f3f1ea', bawah: '#9a7a58', h: 1.45, l: 2.4, w: '#fff0d8', arah: [-26, 30, 22], kabut: [120, 900] },
      warna: { buka: .45, tepi: .45, jenuh: 1.08 }, bunyi: [['wind-4', -30, 0]] },
    sore: { dari: 'pagi', nama: 'Sore keemasan', ket: 'Cahaya jingga dari samping, bayangan panjang. Kenangan, pulang', perasaan: 'hangat',
      cahaya: { w: '#ffc98a', l: 3.3, h: 1.05, bawah: '#c79f74', arah: [-28, 21, 40] },
      warna: { buka: .6, jenuh: 1.05, bayang: [.9, .92, 1.08], sorot: [1.05, .99, .88], tepi: .6, terang: 1.08 }, bunyi: [['bird-1', -28, .3]] },
    senja: { nama: 'Senja', ket: 'Langit ungu kemerahan, matahari hampir hilang, kabut tipis. Akhir sesuatu', perasaan: 'sendu',
      cahaya: { langit: ['#2c3e60', '#c08f7a'], atas: '#8ea3cc', bawah: '#6a5446', h: .92, l: .25, w: '#ffc9a0', arah: [6, 16, 40], kabut: [22, 120], kabutWarna: '#8d8792' },
      warna: { buka: .55, tepi: .6, jenuh: .95, bayang: [.92, .94, 1.1], sorot: [1.06, .98, .88] }, bunyi: [['crickets-2', -32, -.4], ['wind-4', -28, .3]] },
    malam: { nama: 'Malam sepi', ket: 'Cahaya bulan kebiruan, tanpa lampu stadion. Menyelinap latihan, sendirian', perasaan: 'sepi',
      cahaya: { langit: ['#0b1430', '#1d2c50'], atas: '#7f92c4', bawah: '#3c4256', h: .95, l: 1.9, w: '#a9c0ff', arah: [-22, 26, 34], kabut: [60, 900] },
      warna: { buka: .55, tepi: .65, jenuh: .92, bayang: [.88, .93, 1.12] }, bunyi: [['crickets-2', -24, 0], ['wind-4', -34, .4]] },
    'lampu-stadion': { nama: 'Malam lampu stadion', ket: 'Lampu sorot putih dari atas, langit hitam. Laga malam', perasaan: 'tegang',
      cahaya: { langit: ['#050914', '#141d33'], atas: '#dfe8ff', bawah: '#6d7f66', h: 1.15, l: 2.35, w: '#f4f7ff', arah: [14, 42, 52], kabut: [120, 900] },
      warna: { buka: .55, tepi: .55, jenuh: 1.08, bayang: [.9, .96, 1.1], sorot: [1.03, 1, .96] }, bunyi: [['riuh', -22, 0]] },
    'hujan-stadion': { dari: 'lampu-stadion', nama: 'Hujan malam di stadion', ket: 'Hujan miring kena lampu sorot, rumput basah berkilap. Laga berat, pemain kalah', perasaan: 'berat',
      cahaya: { h: 1.0, l: 1.9, kabut: [40, 420], kabutWarna: '#3a4456' },
      warna: { buka: .55, tepi: .6, jenuh: .9, bayang: [.88, .95, 1.12], sorot: [.98, 1, 1.04] },
      efek: [['hujan', { n: 1100, luas: [14, 9, 18], angin: [.7, -.4], laju: 11, tanah: 0, percik: 90, warna: '#dfe9f4' }]], selimut: { basah: .8 },
      bunyi: [['rain-1', -14, 0], ['riuh', -32, 0]] },
    'kabut-pagi': { dari: 'pagi', nama: 'Kabut pagi', ket: 'Kabut tebal dekat tanah, cahaya lembut tanpa bayangan tajam. Latihan subuh, ragu', perasaan: 'ragu',
      cahaya: { h: 1.25, l: 1.5, kabut: [6, 80], kabutWarna: '#dfe6ea', langit: ['#c9d6df', '#e9eef1'] },
      warna: { buka: .5, tepi: .35, jenuh: .85, bayang: [.95, .98, 1.04] },
      efek: [['kabut', { n: 44, luas: [26, 26], tinggi: .9, besar: 3.4 }]], bunyi: [['wind-4', -26, 0], ['bird-1', -34, .5]] },
    salju: { nama: 'Salju', ket: 'Langit putih kelabu, salju turun dan menumpuk. Musim dingin Eropa, laga tandang jauh', perasaan: 'dingin',
      cahaya: { langit: ['#b8c4d0', '#e8edf2'], atas: '#f2f6ff', bawah: '#cfd6de', h: 1.3, l: 1.4, w: '#eef3ff', arah: [-20, 30, 30], kabut: [30, 260], kabutWarna: '#dfe5ec' },
      warna: { buka: .45, tepi: .45, jenuh: .85, bayang: [.95, .98, 1.08] },
      efek: [['salju', { n: 1600, luas: [18, 9, 18], laju: .95, angin: [.5, .2] }]], selimut: { salju: .8 }, bunyi: [['wind-4', -22, 0]] },
    // ---------- perasaan (GAYA-HIS bagian 6; dipakai di dalam ruangan maupun luar) ----------
    keluarga: { dari: 'sore', nama: 'Hangat keluarga', ket: 'Jingga hangat, lampu rumah. Rumah, ibu, foto lama', perasaan: 'keluarga',
      cahaya: { atas: '#ffe2c0', bawah: '#8a6a4a', h: 1.1, l: 2.0, w: '#ffc890' },
      warna: { buka: .6, jenuh: 1.05, bayang: [.9, .92, 1.08], sorot: [1.07, .99, .86], tepi: .6, terang: 1.06 }, bunyi: [] },
    dibuang: { dari: 'siang', nama: 'Dibuang', ket: 'Hijau kebiruan dan pucat. Dicadangkan, dijual, tidak dipanggil', perasaan: 'dibuang',
      cahaya: { atas: '#cfe3dc', bawah: '#56645e', h: .95, l: 1.6, w: '#e0f0ea' },
      warna: { buka: .6, tepi: .6, jenuh: .82, bayang: [.86, 1.0, 1.02], sorot: [.95, 1.02, 1.0] }, bunyi: [['wind-4', -34, 0]] },
    'ruang-ganti': { dari: 'lampu-stadion', nama: 'Ruang ganti biru', ket: 'Biru gelap, lampu neon. Sebelum laga, sesudah kalah', perasaan: 'ruang ganti',
      cahaya: { atas: '#b9c8ec', bawah: '#2c3446', h: .8, l: 1.5, w: '#dfe8ff' },
      warna: { buka: .55, terang: .9, jenuh: .9, bayang: [.82, .9, 1.15], sorot: [.96, 1, 1.06], tepi: .7 }, bunyi: [['riuh', -40, 0]] },
    laga: { dari: 'lampu-stadion', nama: 'Laga putih dingin', ket: 'Putih dingin dan tajam. Di lapangan, saat main', perasaan: 'laga',
      cahaya: { h: 1.2, l: 2.5 },
      warna: { buka: .45, tepi: .45, jenuh: 1.0, terang: 1.05, bayang: [.95, .98, 1.05], sorot: [1, 1, 1.03] }, bunyi: [['riuh', -18, 0]] },
    kantor: { dari: 'siang', nama: 'Kantor dan ruang sidang', ket: 'Neon datar dan sedikit dingin. Kontrak, rapat, sidang, ruang pers', perasaan: 'tegang',
      cahaya: { atas: '#eef4ff', bawah: '#9aa3ad', h: 1.3, l: 1.2, w: '#f2f7ff' },
      warna: { buka: .5, tepi: .55, jenuh: .92, bayang: [.92, .97, 1.06] }, bunyi: [] },
    'kilas-balik': { dari: 'sore', nama: 'Kilas balik', ket: 'Pudar dan hangat, tepi gelap. Masa kecil, kenangan', perasaan: 'kenangan',
      warna: { buka: .65, tepi: .75, jenuh: .7, sorot: [1.06, 1, .9], bayang: [.96, .94, 1.0], terang: 1.04 }, bunyi: [['wind-4', -36, 0]] }
  };
  const gabung = (a, b) => { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] ? { ...a[k], ...b[k] } : b[k]; return o; };
  const ambil = k => { const r = R[k]; if (!r) throw new Error('resep suasana tidak ada: ' + k + ' (ada: ' + Object.keys(R).join(', ') + ')'); return r.dari ? gabung(ambil(r.dari), { efek: undefined, selimut: undefined, bunyi: undefined, ...r }) : r; };
  const X = root.YTResepSuasana = {
    daftar: R, ambil,
    cahaya: (k, ubah = {}) => ({ ...ambil(k).cahaya, ...ubah }),
    warna: (k, ubah = {}) => ({ ...ambil(k).warna, ...ubah }),
    bidikan: (k, ubah = {}) => ({ cahaya: X.cahaya(k, ubah.cahaya), warna: X.warna(k, ubah.warna) }),
    bunyi: k => (ambil(k).bunyi || []).slice(),
    efek: (T, k, o = {}) => (ambil(k).efek || []).map(([j, p]) => { const E = root.YTEfek.buat(T, j, { ...p, ...o }); E.jenis = j; return E; }),
    selimut: (T, grup, k) => { const s = ambil(k).selimut; if (s) root.YTEfek.selimut(T, grup, s); return !!s; }
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = X; if (require.main === module && process.argv[2] === 'json') console.log(JSON.stringify(Object.fromEntries(Object.keys(R).map(k => [k, ambil(k)])), null, 1)); }
})(typeof window !== 'undefined' ? window : globalThis);
