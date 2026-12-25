/* Jersey kandang 61 timnas + pembaca baris bola/pemain.js. Urutan muat:
     engine/ragam-tripo.js, engine/orang-tripo.js, bola/pemain.js, bola/klub.js, bola/pindah.js, bola/tim.js
   Hasil: YTBola.PEMAIN = { 'IDN-jay-idzes': { nama, tim, negara, nomor, … resep untuk YTRagamTripo.terap } }; semuanya juga masuk YTRagamTripo.RESEP.
   Tidak ada lambang federasi, logo merek, sponsor, atau garis bahu khas merek: hanya warna, motif, kerah, dan nomor.
   Warna, motif, kerah, celana, kaus kaki dari ringkasan pencarian Des 2026; kode warna & warna nomor perkiraan (lihat bola/README.md). */
(function (root) {
  const P = '#f5f3ec', H = '#17171a';
  // [negara, baju, celana, kaus kaki, kerah, lis, nomor, baju kiper, tambahan]
  const JERSEY = {
    IDN: ['Indonesia', '#d3141e', '#d3141e', '#d3141e', P, P, P, '#a6e04a', { pola: 'garisDada', warnaPola: P }],
    ARG: ['Argentina', P, '#1b2440', '#1b2440', H, H, H, '#1b1b20', { pola: 'belang', lebarPola: 15.7, warnaPola: '#74acdf', dasarNomor: P }],
    BRA: ['Brasil', '#ffdc02', '#1e4fb4', P, '#0a7e7a', '#0a7e7a', '#1f7a4d', '#7fb2e5', { pola: 'samar', warnaPola: '#f0c400' }],
    FRA: ['Prancis', '#1f3fa8', P, '#c4242f', P, null, P, '#e2c23a', { pola: 'samar', warnaPola: '#1a3590' }],
    ENG: ['Inggris', P, P, P, '#1b2540', '#d5202f', '#1b2540', '#2fa36b', {}],
    ESP: ['Spanyol', '#c8102e', '#14213d', '#14213d', '#14213d', '#14213d', '#f6c445', '#3fae7a', { pola: 'jarum', warnaPola: '#f0b93c', warnaLengan: '#14213d' }],
    POR: ['Portugal', '#c8102e', '#c8102e', '#0b5d3b', '#0b5d3b', '#0b5d3b', P, '#efc93a', { pola: 'ombakSamar', warnaPola: '#a90f27' }],
    GER: ['Jerman', P, H, P, H, H, H, '#35a77d', { pola: 'zigzag', warnaPola: H, warnaPola2: '#dd1a1a', warnaPola3: '#f6c514' }],
    NED: ['Belanda', '#f2571e', H, H, H, H, H, '#3f8fd0', { warnaSisi: H }],
    BEL: ['Belgia', '#c8102e', H, H, '#f6c400', '#f6c400', '#f6c400', '#5fb7d6', { pola: 'samar', warnaPola: '#a80d25' }],
    ITA: ['Italia', '#1450b8', P, '#1450b8', '#c9a24b', '#c9a24b', P, '#8a9099', { pola: 'samar', warnaPola: '#0f44a0' }],
    CRO: ['Kroasia', P, P, '#1f3c9c', '#c9a24b', '#c9a24b', '#1f3c9c', '#35a77d', { pola: 'catur', lebarPola: 5.2, warnaPola: '#d2122e', dasarNomor: P }],
    URU: ['Uruguay', '#7db9e8', H, H, P, '#16213e', P, '#e8743a', { warnaSisi: '#16213e' }],
    COL: ['Kolombia', '#fcd116', '#1b3a8c', '#ce1126', '#1b3a8c', '#1b3a8c', '#1b3a8c', '#35a77d', { pola: 'samar', warnaPola: '#efbd00' }],
    MEX: ['Meksiko', '#006847', P, '#ce1126', P, '#ce1126', P, '#e87c2e', { pola: 'samar', warnaPola: '#00533a' }],
    USA: ['Amerika Serikat', '#f6f3ec', '#1b2447', P, '#1b2447', '#1b2447', '#1b2447', '#35a77d', { pola: 'ombak', warnaPola: '#c8202f', dasarNomor: '#f6f3ec' }],
    CAN: ['Kanada', '#d80621', '#d80621', '#d80621', '#a80519', H, P, '#5b6470', { pola: 'samar', warnaPola: '#b8051d' }],
    JPN: ['Jepang', '#14379b', P, '#14379b', '#14379b', P, P, '#e6d23a', { pola: 'cakrawala', warnaPola: '#8fa6c9' }],
    KOR: ['Korea Selatan', '#d5202b', H, '#d5202b', '#d5202b', H, P, '#b7d83a', { pola: 'loreng', warnaPola: '#ab1420' }],
    AUS: ['Australia', '#ffcd00', '#00573f', P, '#00573f', '#00573f', '#00573f', '#7b4aa0', {}],
    MAR: ['Maroko', '#c1272d', '#006233', '#c1272d', '#006233', '#006233', P, '#e8b92e', { warnaSisi: '#006233' }],
    SEN: ['Senegal', P, P, P, '#00853f', '#00853f', '#00853f', '#e8b92e', { pola: 'samar', warnaPola: '#dfeede', warnaSisi: '#00853f' }],
    NGA: ['Nigeria', '#5bd75b', '#0e5a3a', '#5bd75b', '#0e5a3a', '#0e5a3a', P, '#e87c2e', { pola: 'samar', warnaPola: '#43c04a', warnaSisi: '#0e5a3a' }],
    EGY: ['Mesir', '#ce1126', '#ce1126', '#ce1126', H, H, P, '#4bb0c8', { pola: 'samar', warnaPola: '#ae0d20', warnaSisi: H }],
    GHA: ['Ghana', P, P, P, P, H, H, '#e87c2e', { pola: 'anyam', warnaPola: '#ce1126', warnaPola2: '#fcd116', warnaPola3: '#006b3f' }],
    CMR: ['Kamerun', '#007a5e', '#ce1126', '#fcd116', '#fcd116', '#fcd116', '#fcd116', '#4bb0c8', { pola: 'samar', warnaPola: '#00664e' }],
    CIV: ['Pantai Gading', '#f77f00', '#f77f00', '#f77f00', '#009a44', '#009a44', P, '#4bb0c8', { pola: 'samar', warnaPola: '#e57100' }],
    ALG: ['Aljazair', '#f5f0e1', '#f5f0e1', '#f5f0e1', '#d21034', '#006233', '#006233', '#e8b92e', { pola: 'jarum', warnaPola: '#d9c08a' }],
    NOR: ['Norwegia', '#c8102e', P, '#14234b', '#14234b', P, P, '#35a77d', { pola: 'salib', warnaPola: '#14234b', warnaPola2: P }],
    SWE: ['Swedia', '#ffcd00', '#005293', '#005293', '#005293', '#005293', '#005293', '#35a77d', { pola: 'samar', warnaPola: '#f2be00' }],
    DEN: ['Denmark', '#c8102e', P, '#c8102e', P, P, P, '#35a77d', {}],
    POL: ['Polandia', P, '#dc143c', P, '#dc143c', '#dc143c', '#dc143c', '#35a77d', { pola: 'samar', warnaPola: '#e6e5e8' }],
    AUT: ['Austria', '#d5202b', '#15151a', '#d5202b', '#d5202b', P, P, '#4bb0c8', { warnaLengan: '#15151a' }],
    SUI: ['Swiss', '#d8232a', '#d8232a', '#d8232a', '#b51c22', P, P, '#f5d90a', { pola: 'garisDada', warnaPola: P }],
    SCO: ['Skotlandia', '#14213d', '#14213d', '#14213d', P, P, P, '#e8b92e', { pola: 'samar', warnaPola: '#1f2f55' }],
    WAL: ['Wales', '#c8102e', '#c8102e', '#c8102e', P, P, P, '#e8b92e', { pola: 'samar', warnaPola: '#ab0e27' }],
    TUR: ['Turki', '#d8232a', '#d8232a', '#d8232a', P, P, P, '#35a77d', { pola: 'dada', warnaPola: '#b0141f' }],
    SRB: ['Serbia', '#1e3f94', '#1e3f94', '#1e3f94', '#18347c', P, P, '#e8b92e', { pola: 'samar', warnaPola: '#18347c' }],
    UKR: ['Ukraina', '#ffd500', '#0057b7', '#ffd500', '#0057b7', '#0057b7', '#0057b7', '#35a77d', { pola: 'samar', warnaPola: '#f0c400' }],
    HUN: ['Hungaria', '#ce2939', P, '#2f7a4d', '#2f7a4d', '#2f7a4d', P, '#5b6470', { pola: 'samar', warnaPola: '#b9222f' }],
    CZE: ['Ceko', '#d7141a', P, '#1b2a5c', '#1b2a5c', '#1b2a5c', P, '#e8b92e', {}],
    SVK: ['Slowakia', '#1d4fa3', '#14295c', '#14295c', '#e03c31', '#e03c31', P, '#e8b92e', { pola: 'samar', warnaPola: '#163b7d' }],
    SVN: ['Slovenia', P, P, P, '#2a56b8', '#2a56b8', '#2a56b8', '#e87c2e', { pola: 'dada', warnaPola: '#2a56b8', dasarNomor: P }],
    GEO: ['Georgia', P, P, P, H, '#c8102e', H, '#35a77d', { pola: 'dada', warnaPola: '#c8102e', dasarNomor: P }],
    GRE: ['Yunani', P, '#0d5eaf', '#0d5eaf', '#0d5eaf', '#0d5eaf', '#0d5eaf', '#e8b92e', {}],
    ECU: ['Ekuador', '#ffd100', '#14213d', '#ffd100', '#14213d', '#d8232a', '#14213d', '#35a77d', { warnaSisi: '#f2b800' }],
    CHI: ['Cile', '#d52b1e', '#0039a6', P, P, '#0039a6', P, '#35a77d', { pola: 'samar', warnaPola: '#b9241a' }],
    PAR: ['Paraguay', P, '#1b3a8c', '#1b3a8c', '#1b3a8c', '#1b3a8c', '#1b3a8c', '#35a77d', { pola: 'belang', lebarPola: 11.7, warnaPola: '#d52b1e', dasarNomor: P }],
    IRL: ['Irlandia', '#0b6b3a', '#0b6b3a', '#0b6b3a', '#ff883e', '#ff883e', P, '#e8b92e', { pola: 'jarum', warnaPola: '#0d7d45' }],
    KSA: ['Arab Saudi', '#006c35', '#006c35', '#006c35', '#c9a24b', '#5b3a8c', P, '#e87c2e', { pola: 'samar', warnaPola: '#00582c' }],
    IRN: ['Iran', P, P, P, P, '#239f40', '#da0000', '#f5d90a', { pola: 'samar', warnaPola: '#e2e3e6' }],
    THA: ['Thailand', '#1f3fa8', '#1f3fa8', '#1f3fa8', '#c9a24b', '#c9a24b', P, '#e8b92e', { pola: 'samar', warnaPola: '#1a368f' }],
    VIE: ['Vietnam', '#da251d', '#da251d', '#da251d', '#ffdd00', '#ffdd00', '#ffdd00', '#35a77d', { pola: 'samar', warnaPola: '#be1f18' }],
    MAS: ['Malaysia', '#ffcc00', H, '#ffcc00', H, H, H, '#35a77d', { pola: 'jarum', lebarPola: 5.2, warnaPola: H, dasarNomor: '#ffcc00' }],
    GAB: ['Gabon', '#fcd116', '#3a75c4', '#fcd116', '#009e60', '#3a75c4', '#3a75c4', '#35a77d', { pola: 'samar', warnaPola: '#e8bd05' }],
    GUI: ['Guinea', '#d5202b', '#f7d417', '#1f8a4f', '#f7d417', '#1f8a4f', '#f7d417', '#4bb0c8', {}],
    MLI: ['Mali', P, P, P, '#14b53a', '#14b53a', '#14b53a', '#4bb0c8', { pola: 'garisDada', warnaPola: '#14b53a' }],
    COD: ['RD Kongo', '#5ab4e8', '#5ab4e8', '#5ab4e8', '#ce1021', '#ce1021', P, '#e8b92e', { pola: 'loreng', warnaPola: '#3f9ad6' }],
    BFA: ['Burkina Faso', '#009e49', '#009e49', '#009e49', '#ef2b2d', '#ef2b2d', P, '#e8b92e', { pola: 'samar', warnaPola: '#008a3f' }],
    ZAM: ['Zambia', '#ef7d00', '#ef7d00', '#ef7d00', '#198a00', '#198a00', P, '#35a77d', {}],
    MWI: ['Malawi', '#ce1126', '#ce1126', '#ce1126', H, '#339e35', P, '#35a77d', { pola: 'jarum', warnaPola: '#b00e20' }],
  };
  // negara yang jersey terbarunya tidak ketemu sumbernya: warnanya cuma warna yang biasa dipakai
  const BELUM = ['GUI'];

  const KIPER = ['#35a77d', '#e8b92e', '#e87c2e'];   // klub yang warna kipernya tidak ketemu
  const KULIT = ['#f4d0b6', '#ecc09c', '#dca47a', '#c88d5f', '#a86f48', '#8a5738', '#6d432c', '#513122'], WARNA = { h: '#1b1613', c: '#3d291c', k: '#64432a', m: '#93683c', p: '#d6ae66', q: '#ead9ae', r: '#b5562b', a: '#8f8a82' };
  const RAMBUT = { bz: 'botak', ck: 'cepak', rp: 'rapi', jb: 'jambul', kr: 'keriting', af: 'afro', ac: 'acak', pg: 'pinggir', fd: 'fade', fk: 'fadeKeriting', fa: 'fadeAcak', ss: 'sisir', bt: 'belahTengah', mh: 'mohawk', cr: 'cornrow', gb: 'gimbal', gp: 'gimbalPanjang', cp: 'cepol', gd: 'gondrong', kc: 'kuncir', bb: 'bob', sg: 'sanggul', kp: 'kepang' };
  const SEPATU = ['#f04f3a', '#f3f1ea', '#e8d23a', '#3ab6d9', '#e85a9a', '#1d1d22', '#8be04a', '#f58a2c'], IRIS = { ib: '#5f8fb8', ih: '#6f8f5a', iz: '#8a6a3a' }, GARIS = { Gl: 'lurus', Gm: 'mundur', Gt: 'tinggi', Gp: 'poni' };
  const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/ı/g, 'i').replace(/[Øø]/g, 'o').replace(/[æ]/g, 'ae').replace(/đ/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // baju tim = kode negara ('IDN') atau nama klub di bola/klub.js ('Arsenal'); null kalau jersey klubnya belum ada
  const KOSONG = { pola: null, warnaPola: null, warnaPola2: null, warnaPola3: null, warnaSisi: null, warnaLengan: null, dasarNomor: null, lebarPola: null, lenganSilang: false };
  function baju(tim, kiper, nomor) {
    const N = JERSEY[tim], K = !N && root.YTKlubBola[tim]; if (!N && !K) return null; const [b, c, k, kr, l, n] = N ? N.slice(1) : K, x = N ? N[8] : K[6], gk = N ? N[7] : x.kiper || KIPER[b === '#1f8a4c' ? 1 : [...tim].reduce((q, h) => q + h.charCodeAt(0), 0) % 3], j = { ...KOSONG, atasan: 'jersey', celanaPendek: true, sabuk: false, kantong: false, lengan: 'pendek', nomor };
    if (kiper) { const terang = [1, 3, 5].reduce((s, i) => s + parseInt(gk.slice(i, i + 2), 16), 0) > 420, t = terang ? H : P; return { ...j, baju: gk, celana: gk, kausKaki: gk, warnaKerah: t, lis: t, warnaNomor: t }; }
    const { kiper: _, ...sisa } = x; return { ...j, baju: b, celana: c, kausKaki: k, warnaKerah: kr, lis: l, warnaNomor: n, ...sisa };
  }
  function baca(baris, tim) {
    const [nama, no, kl, rb, wr, bj, ciri] = baris.split('|'), F = ciri.split(/\s+/), kiper = F.includes('X'), W = F.includes('W'), rambut = WARNA[wr];
    const w = { hidung: [1, 1, 1.2] }, k = { lebar: 1, tinggi: 1, rahang: 0 }, r = { nama, tim, negara: JERSEY[tim][0], posisi: kiper ? 'kiper' : 'pemain', kulit: KULIT[kl - 1], rambut, gaya: RAMBUT[rb], wajah: w, kepala: k, tangan: null, ...baju(tim, kiper, no) };
    let alis = wr === 'q' ? 'k' : wr;
    for (const f of F) {
      const v = parseFloat(f.slice(1));
      if (GARIS[f]) r.garisRambut = GARIS[f]; else if (IRIS[f]) w.iris = IRIS[f]; else if (f.startsWith('aw:')) alis = f[3]; else if (f.startsWith('e:')) r.raut = f.slice(2);
      else if (f[0] === 'Z') { r.topi = 'bando'; r.warnaTopi = f.slice(1); } else if (f[0] === 'n') r.sepatu = f.slice(1);
      else if (f === 'I') r.ikal = true; else if (f === 'X' || f === 'W') { /* sudah dibaca */ } else if (f === 'C') w.kerut = .7; else if (f === 'L') w.luka = 1;
      else if (f[0] === 't') r.skala = Math.max(.9, Math.min(1.07, 1 + (v - 180) / 180 * .8)); else if (f[0] === 'b') r.gemuk = v > 0 ? v * .062 : v * .055;
      else if (f[0] === 'h') { const [a, b, c] = f.slice(1).split(',').map(Number); w.hidung = [.95 + (a - 1) * 1.35, 1.1 * b, 1.15 * c]; w.batang = w.batang || Math.max(0, .55 + (c - 1.1) * 1.3 - Math.max(0, a - 1.2) * 1.2); } else if (f[0] === 'k') { k.tinggi += .06 * v; k.lebar -= .02 * v; } else if (f[0] === 'w') k.lebar += .05 * v; else if (f[0] === 'r') k.rahang = .2 * v; else if (f[0] === 'l') { k.lancip = .13 * v; k.rahang -= .03 * v; } else if (f[0] === 'd') k.dagu = .12 * v;
      else if (f[0] === 'B') w.batang = v; else if (f[0] === 'a') w.alis = v; else if (f[0] === 'A') w.alisMiring = v; else if (f[0] === 'q') w.alisTinggi = v; else if (f[0] === 'm') w.mata = v; else if (f[0] === 'y') w.mataY = v; else if (f[0] === 'j') w.jarak = v * .35; else if (f[0] === 'p') w.pelupuk = .24 * v; else if (f[0] === 's') { w.miring = .1 * v; w.sudutMata = .4 + v; } else if (f[0] === 'x') w.naik = v; else if (f[0] === 'z') w.mulutTurun = v;
      else if (f[0] === 'c') w.cuping = v; else if (f[0] === 'u') w.ujung = v; else if (f[0] === 'v') w.bengkok = v; else if (f[0] === 'o') w.bibirTebal = v; else if (f[0] === 'E') w.lipatMata = v; else if (f[0] === 'O') w.soket = v; else if (f[0] === 'U') w.kantung = v; else if (f[0] === 'N') w.lipatan = v; else if (f[0] === 'D') w.belahDagu = v;
      else if (f[0] === 'H') { w.cekung = v; k.tirus = .05 * v; } else if (f[0] === 'g') k.pipi = .07 * v; else if (f[0] === 'f') k.dahi = .06 * v; else if (f[0] === 'J') w.alisLengkung = v; else if (f[0] === 'Q') w.alisPanjang = v;
      else if (f[0] === 'M') w.mulut = v; else if (f[0] === 'S') w.senyum = v; else if (f[0] === 'T') r.telinga = v; else if (f[0] === 'G') r.panjangRambut = v; else if (f[0] === 'P') w.pipi = v; else if (f[0] === 'F') w.bintik = v; else if (f[0] === 'C') w.kerut = v; else if (f[0] === 'V') r.volume = v; else throw new Error(nama + ': ciri tak dikenal ' + f);
    }
    if (r.gaya === 'keriting' || r.gaya === 'afro') r.ikal = true;
    if (!r.gaya) throw new Error(nama + ': rambut tak dikenal ' + rb);
    const gelap = +kl >= 6 && 'qpm'.includes(wr) ? 'h' : alis, wj = WARNA[gelap === 'q' ? 'k' : gelap]; w.alisWarna = wj; if (r.gaya === 'botak') r.telinga = r.telinga || 1.05;
    if ('sbt'.includes(bj)) r.brewok = { jenis: 'penuh', kuat: { s: .24, b: .5, t: .85 }[bj] * (+kl >= 7 ? 1 : .95), warna: wj }; else if (bj === 'd') r.brewok = { jenis: 'dagu', kuat: .7, warna: wj };
    else if (bj === 'f') { r.brewok = { jenis: 'penuh', kuat: .95, warna: wj }; r.janggut = 'penuh'; r.kumis = wj; r.bentukKumis = 'tebal'; } else if (bj === 'k') { r.kumis = wj; r.bentukKumis = 'tipis'; } else if (bj === 'K') { r.kumis = wj; r.bentukKumis = 'tebal'; }
    if (W) { w.bulu = 1; w.bibir = +kl > 5 ? '#8f463c' : '#c0605a'; r.pinggang = -.1; r.wanita = true; k.rahang -= .04; w.alis = (w.alis || 1) * .85; }
    w.hidungRinci = w.mulutRinci = true; if (!w.bibir) { const c = [1, 3, 5].map(i => parseInt(KULIT[kl - 1].slice(i, i + 2), 16)), kr = +kl > 5 ? [.9, .76, .78] : [.93, .78, .74]; w.bibir = '#' + c.map((x, i) => Math.round(x * kr[i]).toString(16).padStart(2, '0')).join(''); }
    if (+kl > 5) w.bayang = '22,8,4';
    let q = 7; for (const c of nama) q = q * 31 + c.charCodeAt(0) >>> 0; r.sepatu = r.sepatu || SEPATU[q % 8];
    // yang tidak ditulis di ciri dibedakan sedikit dari namanya (tetap sama tiap kali), supaya satu tim tidak kembar
    const acak = (n, a, b) => +(a + ((q >>> n) % 97) / 96 * (b - a)).toFixed(3);
    w.jarak ??= acak(3, -.22, .22); w.mata ??= acak(5, .93, 1.03); w.mataY ??= acak(7, .92, 1.03); w.mulut ??= acak(9, .88, 1.12); w.alisTinggi ??= acak(11, -.35, .35);
    if (k.lebar === 1) k.lebar = acak(13, .98, 1.03); if (k.tinggi === 1) k.tinggi = acak(15, .975, 1.025);
    if (/^fade/.test(r.gaya)) { r.volume ??= acak(17, .75, 1.4); if (!r.garisRambut && (q >>> 6) % 5 < 2) r.garisRambut = 'lurus'; }
    return r;
  }
  const PEMAIN = {}, TIM = {};
  for (const [tim, teks] of Object.entries(root.YTPemainBola)) for (const b of teks.split('\n')) { const r = baca(b, tim), id = tim + '-' + slug(r.nama); PEMAIN[id] = r; (TIM[tim] = TIM[tim] || []).push(id); }
  // klub & nomor klub
  const KLUB = {};
  for (const [klub, isi] of Object.entries(root.YTPindahBola)) for (const q of isi.split(', ')) { const [id, no] = q.split(' '), r = PEMAIN[id]; if (!r) throw new Error('bola/pindah.js: id tak dikenal ' + id); r.klub = klub; if (no) { r.nomorKlub = no.replace('~', ''); r.nomorKlubRagu = no.endsWith('~'); } if (klub) (KLUB[klub] = KLUB[klub] || []).push(id); }
  for (const id of root.YTPensiunTimnas) PEMAIN[id].pensiunTimnas = true;
  // Punya karakter sendiri (bola/alat/acuan.json) tapi belum ada di bola/pemain.js: klub menurut lembar desain-kepala, * = kiper, :9 = nomor klub musim 2026/27 (dicek 25 Des 2026 lewat ringkasan pencarian; tanpa itu = belum dicek). Nomor timnas belum dicek, jadi kosong. Tidak masuk PEMAIN supaya mesin racik tidak berubah.
  const TAMBAHAN = {}, NAMA_BEDA = {'CZE-antonin-kinsky': 'Antonín Kinský', 'NED-jan-paul-van-hecke': 'Jan Paul van Hecke', 'ENG-myles-lewis-skelly': 'Myles Lewis-Skelly',
    'FRA-ange-yoan-bonny': "Ange-Yoan Bonny", 'ENG-ruben-loftus-cheek': "Ruben Loftus-Cheek", 'ENG-taylor-harwood-bellis': "Taylor Harwood-Bellis", 'BEL-matias-fernandez-pardo': "Matias Fernandez-Pardo", 'DEN-matt-oriley': "Matt O'Riley", 'IRL-jake-obrien': "Jake O'Brien", 'ENG-kiernan-dewsbury-hall': "Kiernan Dewsbury-Hall", 'FRA-jean-philippe-mateta': "Jean-Philippe Mateta", 'ENG-ainsley-maitland-niles': "Ainsley Maitland-Niles", 'NED-sepp-van-den-berg': "Sepp van den Berg", 'ENG-keane-lewis-potter': "Keane Lewis-Potter", 'SCO-ben-gannon-doak': "Ben Gannon-Doak",
    'ENG-morgan-gibbs-white': "Morgan Gibbs-White", 'ENG-james-mcatee': "James McAtee", 'ENG-callum-hudson-odoi': "Callum Hudson-Odoi"};
  for (const [klub, isi] of Object.entries({
    '': 'IDN-jordi-amat',
    'Chelsea': 'FRA-maxence-lacroix ENG-levi-colwill NED-jorrel-hato BEL-romeo-lavia BEL-mike-penders* FRA-wesley-fofana FRA-malo-gusto ARG-valentin-barco ITA-marco-palestra ENG-jordan-henderson ENG-jamie-gittens NED-emmanuel-emegha POR-geovany-quenda ENG-danny-welbeck',
    'Tottenham Hotspur': 'CZE-antonin-kinsky* NED-jan-paul-van-hecke POR-mateus-fernandes ENG-james-maddison ENG-dominic-solanke SVK-martin-dubravka* ARG-marcos-senesi ENG-tosin-adarabioyo ITA-destiny-udogie ENG-archie-gray ENG-conor-gallagher',
    'Manchester United': 'BEL-senne-lammens* ENG-luke-shaw ENG-karl-darlow* ENG-harry-maguire FRA-leny-yoro DEN-patrick-dorgu ENG-mason-mount NED-joshua-zirkzee',
    'Real Madrid': 'CIV-yan-diomande ESP-alvaro-carreras',
    'Arsenal': 'ESP-kepa-arrizabalaga* ENG-ben-white ESP-cristhian-mosquera ENG-myles-lewis-skelly ENG-ethan-nwaneri',
    'Liverpool': 'ENG-joe-gomez NIR-conor-bradley FRA-jeremy-jacquet ITA-giovanni-leoni ESP-victor-munoz',
    'Manchester City': 'ARG-geronimo-rulli* UZB-abdukodir-khusanov BRA-vitor-reis ENG-rico-lewis ARG-claudio-echeverri MAR-ayyoub-bouaddi',
    'Barcelona': 'ESP-eric-garcia ESP-alejandro-balde BRA-gabriel-jesus POL-wojciech-szczesny* ESP-gerard-martin ESP-xavi-espart ESP-marc-bernal',
    'Atletico Madrid': 'ESP-marcos-llorente ESP-pablo-barrios ESP-alex-baena ARG-juan-musso* ESP-marc-pubill ESP-dani-martinez MEX-obed-vargas ESP-rodrigo-mendoza USA-johnny-cardoso ESP-koke ARG-giuliano-simeone',
    'Inter Milan': 'ITA-ivan-provedel* FRA-benjamin-pavard ENG-djed-spence ESP-josep-martinez* BRA-carlos-augusto GER-yann-bisseck SRB-aleksandar-stankovic BRA-luis-henrique ENG-curtis-jones ARM-henrikh-mkhitaryan FRA-ange-yoan-bonny ITA-pio-esposito',
    'AC Milan': 'ESP-mario-gila BEL-koni-de-winter BEL-diego-moreira ITA-davide-bartesaghi ITA-pietro-terracciano* ENG-fikayo-tomori ITA-matteo-gabbia ITA-filippo-terracciano ITA-alphadjo-cisse ENG-omari-hutchinson SUI-ardon-jashari ENG-ruben-loftus-cheek BEL-alexis-saelemaekers ITA-francesco-camarda',
    'Juventus': 'ITA-guglielmo-vicario* FRA-pierre-kalulu BRA-gleison-bremer COL-jhon-lucumi TUR-zeki-celik ITA-andrea-cambiaso POL-kamil-grabara* ITA-federico-gatti ENG-lloyd-kelly COL-juan-david-cabal BRA-douglas-luiz FRA-khephren-thuram ARG-nicolas-gonzalez KOS-edon-zhegrova',
    'Bayern Munich': 'GER-manuel-neuer* GER-jonas-urbig* CRO-josip-stanisic GER-nathaniel-brown FRA-sacha-boey GER-tom-bischof MAR-ismael-saibari GER-lennart-karl SEN-bara-sapoko-ndiaye',
    'Borussia Dortmund': 'FRA-joane-gadou NOR-julian-ryerson NED-joey-veerman GER-maximilian-beier ENG-jobe-bellingham GER-felix-nmecha POR-fabio-silva GER-alexander-meyer* SWE-daniel-svensson ITA-filippo-mane ITA-luca-reggiani GER-emre-can ENG-carney-chukwuemeka GRE-konstantinos-karetsas GRE-giannis-konstantelias USA-mathis-albert',
    'Paris Saint-Germain': 'ESP-fabian-ruiz RUS-matvey-safonov* BRA-lucas-beraldo FRA-lucas-hernandez FRA-senny-mayulu ESP-dro-fernandez FRA-maghnes-akliouche BEL-mika-godts',
    'Newcastle United': 'CZE-lukas-hornicek* GER-malick-thiaw NED-sven-botman ENG-lewis-hall ESP-nico-gonzalez BRA-joelinton ENG-lewis-miley ENG-harvey-barnes ENG-nick-pope* SUI-fabian-schar ENG-dan-burn BIH-amar-dedic FRA-aladji-bamba ENG-joe-willock ENG-jacob-ramsey ENG-jacob-murphy CIV-bazoumana-toure BEL-matias-fernandez-pardo DEN-william-osula',
    'Aston Villa': 'ENG-taylor-harwood-bellis ESP-pau-torres NED-ian-maatsen FRA-boubacar-kamara BRA-joao-gomes SEN-ibrahim-mbaye NED-marco-bizot* ENG-tyrone-mings ITA-matteo-ruggeri ENG-ross-barkley ARG-emiliano-buendia ENG-tammy-abraham',
    'Brighton': 'NED-pascal-struijk FRA-olivier-boscagli ESP-chema-andres GER-pascal-gross PAR-diego-gomez ENG-jack-hinshelwood BEL-maxim-de-cuyper GRE-charalampos-kostoulas ENG-jason-steele* ENG-lewis-dunk ALG-jaouen-hadjam POR-costinha NED-mats-wieffer DEN-matt-oriley FRA-georginio-rutter GAM-yankuba-minteh',
    'Everton': 'IRL-jake-obrien ENG-james-tarkowski ENG-jarrad-branthwaite UKR-vitalii-mykolenko ENG-james-garner ENG-hayden-hackney ENG-kiernan-dewsbury-hall FRA-thierno-barry IRL-mark-travers* WAL-tom-king* ENG-michael-keane ENG-ainsley-maitland-niles DEN-christian-norgaard ARG-charly-alcaraz GER-merlin-rohl ENG-harrison-armstrong ENG-tyrique-george ENG-tyler-dibling NIR-braiden-graham',
    'Crystal Palace': 'FRA-axel-disasi FRA-jaydee-canvot ISR-anan-khalaili ENG-tyrick-mitchell ENG-adam-wharton NED-quinten-timber ESP-yeremy-pino FRA-jean-philippe-mateta ARG-walter-benitez* MAR-chadi-riad ESP-oscar-mingueza ENG-ben-chilwell MLI-cheick-doucoure ENG-eddie-nketiah NOR-jorgen-strand-larsen',
    'Fulham': 'GER-bernd-leno* NED-kenny-tete NIR-shea-charles ENG-emile-smith-rowe ESP-gonzalo-garcia FRA-benjamin-lecomte* ESP-jorge-cuenca AUT-david-affengruber ENG-harrison-reed SWE-hugo-larsson SCO-tom-cairney ENG-josh-king ENG-ryan-sessegnon BRA-rodrigo-muniz BRA-kevin',
    'Bournemouth': 'SRB-djordje-petrovic*:1 ENG-adam-smith:15 ENG-james-hill:5 FRA-adrien-truffert:3 ENG-alex-scott:8 BRA-rayan:37 ENG-marcus-tavernier:16 BRA-evanilson:9 ITA-michele-di-gregorio*:20 MEX-julian-araujo:2 FRA-bafode-diakite:18 ARG-julio-soler:6 ESP-juanlu-sanchez:24 ENG-lewis-cook:4 SCO-ryan-christie:10 WAL-david-brooks:7 MAR-amine-adli:21 SCO-ben-gannon-doak:11 FRA-junior-kroupi:22',
    'Brentford': 'ITA-michael-kayode:33 NED-sepp-van-den-berg:4 ENG-keane-lewis-potter:23 GER-vitaly-janelt:27 MLI-mamadou-sangare:18 BFA-dango-ouattara:11 ENG-jaidon-anthony:19 BRA-igor-thiago:9 ISL-hakon-valdimarsson*:12 SCO-aaron-hickey:2 ENG-rico-henry:3 SEN-el-hadji-malick-diouf:25 UKR-yehor-yarmoliuk:6 DEN-mathias-jensen:8 POR-fabio-carvalho:14 NED-antoni-milambo:17 GER-kevin-schade:7 ENG-callum-wilson:13',
    'Nottingham Forest': 'BEL-matz-sels*:26 BRA-jair-cunha:23 BRA-murillo:5 WAL-neco-williams:3 AUT-xaver-schlager:21 CIV-ibrahim-sangare:6 ENG-morgan-gibbs-white:10 ENG-liam-delap:19 BRA-john-victor*:12 NGA-ola-aina:34 GER-luca-netz:25 ARG-nicolas-dominguez:8 ENG-ryan-yates:22 ENG-james-mcatee:24 ENG-callum-hudson-odoi:7 NZL-chris-wood:9 BRA-igor-jesus:11 FRA-arnaud-kalimuendo:15',
  })) for (const q of isi.split(' ')) { const [kode, no] = q.split(':'), id = kode.replace('*', ''), tim = id.slice(0, 3); let n = 7; for (const c of id) n = n * 31 + c.charCodeAt(0) >>> 0;
    TAMBAHAN[id] = { nama: NAMA_BEDA[id] || id.slice(4).split('-').map(a => a[0].toUpperCase() + a.slice(1)).join(' '), tim: JERSEY[tim] ? tim : klub, negara: JERSEY[tim] ? JERSEY[tim][0] : '', klub, posisi: kode.endsWith('*') ? 'kiper' : 'pemain', nomor: '', ...(no && { nomorKlub: no }), sepatu: SEPATU[n % 8] }; }
  /* resep(id)            = jersey timnas
     resep(id, 'klub')    = jersey klubnya sekarang
     resep(id, 'Arsenal') atau resep(id, 'BRA', 9) = jersey tim mana pun, nomor boleh diganti */
  const resep = (id, tim, nomor) => { const r = PEMAIN[id] || TAMBAHAN[id]; if (!r) throw new Error('tidak ada di bola/pemain.js atau TAMBAHAN: ' + id); const t = tim === 'klub' ? r.klub : tim || r.tim, b = baju(t, r.posisi === 'kiper', nomor || (t === r.klub && r.nomorKlub) || r.nomor); if (!b) throw new Error('jersey belum ada: ' + (t || r.nama + ' sedang tanpa klub')); return { ...r, ...b }; };
  root.YTBola = { PEMAIN, TAMBAHAN, TIM, KLUB, JERSEY, JERSEY_KLUB: root.YTKlubBola, resep, baju, asal: t => BELUM.includes(t) || root.YTKlubBolaBelum.includes(t) ? 'B' : 'S' };
  if (root.YTRagamTripo) Object.assign(root.YTRagamTripo.RESEP, PEMAIN);
})(typeof window !== 'undefined' ? window : globalThis);
