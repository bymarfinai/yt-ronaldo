/* Resep kamera HIS: gerak kamera yang dipakai berulang (dorong pelan, mundur, lewat bahu, dari bawah, dari atas, ikut dari belakang, buka-tutup, fokus pindah, dari mata tokoh, setinggi rumput, naik, sapuan, benda ke muka, dua muka dari samping, melayang). Pustaka bersama untuk semua adegan.
     const K = YTResepKamera;  const k = K.buat('lewatBahu', { a: kepalaA, b: kepalaB, lama: 4 })   // titik = [x, y, z] dalam meter; kepala = titik mata
     bidikan panggung: { ..., kamera: K.jalan(k), pusat: k.pusat }        bidikan film-*.json: { ..., kam: k.kam }   (bingkai kunci { t, mata, lihat, fov, fokus })
     K.rangkai('ngobrol', { a, b, benda }, 0) → [{ nama, resep, a, b, kam }]   urutan bidikan menurut pola adegan/GAYA-HIS.md bagian 4 dan 5
   Arah hadap tokoh: `ke` (titik yang dilihat) atau `putar` (radian, sama dengan putar di aktor; 0 = menghadap +z). Semua bilangan dalam meter dan derajat (fov).
   Hanya menghitung angka, jadi bisa diuji di Node: node resep/kamera.js uji */
(root => {
  const pi = Math.PI, halus = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const tb = (a, b) => a.map((v, i) => v + b[i]), kr = (a, b) => a.map((v, i) => v - b[i]), kl = (a, s) => a.map(v => v * s), cp = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  const pj = a => Math.hypot(...a), sat = a => { const l = pj(a) || 1; return kl(a, 1 / l); }, datar = a => sat([a[0], 0, a[2]]), samping = d => [d[2], 0, -d[0]], ATAS = [0, 1, 0];
  // arah hadap tokoh (mendatar)
  const hadap = (o, kepala) => o.ke ? datar(kr(o.ke, kepala)) : o.putar !== undefined ? [Math.sin(o.putar), 0, Math.cos(o.putar)] : [0, 0, 1];
  // arah dari tokoh ke kamera: di depan mukanya, serong `serong` derajat (+ = ke kanan tokoh)
  const depan = (o, kepala, serong = 25) => { const d = hadap(o, kepala), s = (o.serong ?? serong) * pi / 180, r = samping(d); return sat(tb(kl(d, Math.cos(s)), kl(r, -Math.sin(s)))); };
  const kunci = (t, mata, lihat, fov, fokus) => ({ t, mata, lihat, fov, fokus: fokus || lihat });

  const C = {
    dorong: { nama: 'Dorong pelan', ket: 'Mendekat terus ke muka. Untuk tegang dan saat tokoh sadar sesuatu', f: o => { const K = o.kepala, d = depan(o, K), j0 = o.dari ?? 2.3, j1 = o.sampai ?? 1.6, y = o.tinggi ?? -.04;
      return [kunci(0, tb(tb(K, kl(d, j0)), [0, y, 0]), tb(K, [0, -.14, 0]), o.fov ?? 38, K), kunci(o.lama, tb(tb(K, kl(d, j1)), [0, y, 0]), tb(K, [0, -.1, 0]), (o.fov ?? 38) - 3, K)]; } },
    mundur: { nama: 'Mundur pelan', ket: 'Menjauh pelan dari muka sampai ruangnya terlihat. Untuk haru, sampai 14 detik', f: o => { const K = o.kepala, d = depan(o, K), j0 = o.dari ?? 1.4, j1 = o.sampai ?? 3.4;
      return [kunci(0, tb(K, kl(d, j0)), tb(K, [0, -.12, 0]), o.fov ?? 36, K), kunci(o.lama, tb(tb(K, kl(d, j1)), [0, .25, 0]), tb(K, [0, -.15, 0]), (o.fov ?? 36) + 6, K)]; } },
    lewatBahu: { nama: 'Lewat bahu', ket: 'Dari belakang bahu A ke muka B. Bahu A buram menutup 1/4 sampai 1/2 layar. Untuk ngobrol berdua', f: o => { const A = o.a, B = o.b, d = datar(kr(B, A)), r = kl(samping(d), o.sisi ?? 1), m = tb(tb(tb(A, kl(d, -(o.mundur ?? .55))), kl(r, o.geser ?? .3)), [0, o.tinggi ?? -.06, 0]);
      return [kunci(0, m, tb(B, kl(r, -.04)), o.fov ?? 36, B), kunci(o.lama, tb(m, tb(kl(r, -.05), kl(d, .06))), tb(B, kl(r, -.02)), (o.fov ?? 36) - 1.5, B)]; } },
    dariBawah: { nama: 'Dari bawah', ket: 'Kamera setinggi pinggang menatap ke atas. Untuk yang berkuasa: pelatih, presiden klub, wasit', f: o => { const K = o.kepala, d = depan(o, K, 15), m = tb(tb(K, kl(d, o.jarak ?? 1.4)), [0, -(o.turun ?? 1.0), 0]);
      return [kunci(0, m, tb(K, [0, .06, 0]), o.fov ?? 42), kunci(o.lama, tb(m, kl(d, -.12)), tb(K, [0, .04, 0]), (o.fov ?? 42) - 2, K)]; } },
    dariAtas: { nama: 'Dari atas', ket: 'Kamera di atas kepala menatap ke bawah. Untuk yang tertekan, dimarahi, kalah', f: o => { const K = o.kepala, d = depan(o, K, 15), m = tb(tb(K, kl(d, o.jarak ?? 1.1)), [0, o.naik ?? .85, 0]);
      return [kunci(0, m, tb(K, [0, -.12, 0]), o.fov ?? 44), kunci(o.lama, tb(m, [0, .08, 0]), tb(K, [0, -.14, 0]), (o.fov ?? 44) + 1, K)]; } },
    ikutBelakang: { nama: 'Ikut dari belakang', ket: 'Mengikuti punggung tokoh yang berjalan, lewat bahunya. Masuk lorong, ke lapangan, pergi', f: o => { const [p0, p1] = o.jalur, d = datar(kr(p1, p0)), r = kl(samping(d), o.sisi ?? 1), bel = (o.jarak ?? 1.6), m = p => tb(tb(tb(p, kl(d, -bel)), kl(r, .35)), [0, .18, 0]), l = p => tb(tb(p, kl(d, 3)), [0, -.1, 0]);
      return [kunci(0, m(p0), l(p0), o.fov ?? 50, p0), kunci(o.lama, m(p1), l(p1), o.fov ?? 50, p1)]; } },
    bukaTutup: { nama: 'Satu bidikan, dua isi', ket: 'Mulai tertutup benda atau punggung di depan, kamera bergeser, lalu terbuka ke muka atau informasi', f: o => { const O = o.tutup, K = o.kepala, d = datar(kr(O, K)), r = kl(samping(d), o.sisi ?? 1), m0 = tb(tb(O, kl(d, o.jarak ?? .55)), kl(r, -.12)), m1 = tb(tb(O, kl(d, (o.jarak ?? .55) + .1)), kl(r, o.geser ?? .55));
      return [kunci(0, m0, cp(O, K, .5), o.fov ?? 40, O), kunci(o.lama * .35, m0, cp(O, K, .55), o.fov ?? 40, O), kunci(o.lama, m1, K, (o.fov ?? 40) - 2, K)]; } },
    fokusPindah: { nama: 'Fokus pindah', ket: 'Kamera hampir diam; yang tajam pindah dari benda di depan ke muka di belakang (atau sebaliknya)', f: o => { const D = o.dekat, K = o.jauh, d = datar(kr(D, K)), r = samping(d), m = tb(tb(tb(D, kl(d, o.jarak ?? .8)), kl(r, (o.sisi ?? 1) * (o.geser ?? .32))), [0, o.naik ?? .05, 0]), l = cp(D, K, .75), a = o.balik ? K : D, b = o.balik ? D : K;
      return [kunci(0, m, l, o.fov ?? 34, a), kunci(o.lama * .4, m, l, o.fov ?? 34, a), kunci(o.lama * .7, tb(m, kl(d, -.02)), l, o.fov ?? 34, b), kunci(o.lama, tb(m, kl(d, -.04)), l, o.fov ?? 34, b)]; } },
    mata: { nama: 'Dari mata tokoh', ket: 'Kamera di mata tokoh, tangannya sendiri boleh masuk layar. Untuk pembuka', f: o => { const E = o.kepala, G = o.ke, d = sat(kr(G, E)), r = samping(datar(d));
      return [kunci(0, tb(E, kl(d, .08)), G, o.fov ?? 64), kunci(o.lama * .5, tb(tb(E, kl(d, .14)), [0, -.025, 0]), tb(G, kl(r, .1)), o.fov ?? 64), kunci(o.lama, tb(E, kl(d, .2)), G, (o.fov ?? 64) - 2)]; } },
    setinggiRumput: { nama: 'Setinggi rumput', ket: 'Kamera 12 cm di atas rumput mengikuti bola dan sepatu dari samping', f: o => { const [p0, p1] = o.jalur, d = datar(kr(p1, p0)), r = kl(samping(d), o.sisi ?? 1), m = p => [p[0] + r[0] * (o.jarak ?? .7) - d[0] * .25, o.tinggi ?? .12, p[2] + r[2] * (o.jarak ?? .7) - d[2] * .25], l = p => [p[0] + d[0] * .12, .13, p[2] + d[2] * .12];
      return [kunci(0, m(p0), l(p0), o.fov ?? 50, p0), kunci(o.lama, m(p1), l(p1), o.fov ?? 50, p1)]; } },
    naik: { nama: 'Kamera naik', ket: 'Dari muka naik tinggi sampai tokoh kecil di tengah tempatnya. Untuk menang, atau sendirian di akhir', f: o => { const K = o.kepala, d = depan(o, K, 10);
      return [kunci(0, tb(K, kl(d, 1.6)), tb(K, [0, -.12, 0]), o.fov ?? 40, K), kunci(o.lama, tb(tb(K, kl(d, o.jarak ?? 3.2)), [0, o.tinggi ?? 4.5, 0]), tb(K, [0, -.4, 0]), (o.fov ?? 40) + 14, K)]; } },
    sapuan: { nama: 'Sapuan cepat', ket: 'Kamera berputar cepat dari satu titik ke titik lain. Hanya untuk kejutan; pasang garis gerak (vfx/layar.js) di tengahnya', f: o => { const m = o.mata, l0 = o.dari, l1 = o.ke, s = o.lama;
      return [kunci(0, m, l0, o.fov ?? 44), kunci(Math.min(.25 * s, .3), m, l0, o.fov ?? 44), kunci(Math.min(.25 * s, .3) + (o.cepat ?? .28), m, l1, o.fov ?? 44), kunci(s, m, l1, o.fov ?? 44)]; } },
    bendaKeMuka: { nama: 'Benda ke muka', ket: 'Mulai dari benda di tangan (HP, surat, kontrak, foto), naik ke muka yang memegangnya', f: o => { const Bd = o.benda, K = o.kepala, d = depan(o, K, 20), m = tb(tb(K, kl(d, o.jarak ?? 1.45)), [0, -.22, 0]);
      return [kunci(0, m, Bd, o.fov ?? 34, Bd), kunci(o.lama * .3, m, Bd, o.fov ?? 34, Bd), kunci(o.lama, tb(m, [0, .08, 0]), tb(K, [0, -.1, 0]), (o.fov ?? 34) + 2, K)]; } },
    duaSamping: { nama: 'Dua muka dari samping', ket: 'Dua orang dari samping dalam satu bidikan, kamera bergeser pelan. Untuk momen jujur. Di layar tegak kamera serong supaya keduanya muat', f: o => { const A = o.a, B = o.b, t = cp(A, B, .5), d = datar(kr(B, A)), s = (o.serong ?? 38) * pi / 180, r0 = kl(samping(d), o.sisi ?? 1), r = sat(tb(kl(r0, Math.cos(s)), kl(d, -Math.sin(s)))), fov = o.fov ?? 38, lebar = Math.atan(Math.tan(fov * pi / 360) * (o.aspek ?? 9 / 16)), sebar = Math.abs(pj(kr(B, A)) / 2 * Math.cos(s)) + .3, j = Math.max(o.jarak ?? 1.7, sebar / Math.tan(lebar)), m = tb(tb(t, kl(r, j)), [0, -.03, 0]), g = kl(d, .06 * j);
      return [kunci(0, kr(m, g), t, fov, t), kunci(o.lama, tb(m, g), t, fov, t)]; } },
    melayang: { nama: 'Melayang', ket: 'Hampir diam, bergeser beberapa senti. Pengganti kamera diam (diam total hanya untuk lelucon atau haru)', f: o => { const K = o.kepala, d = depan(o, K), m = tb(K, kl(d, o.jarak ?? 1.8)), r = samping(d);
      return [kunci(0, tb(m, kl(r, -.03)), tb(K, [0, -.12, 0]), o.fov ?? 38, K), kunci(o.lama, tb(tb(m, kl(r, .03)), [0, .015, 0]), tb(K, [0, -.12, 0]), o.fov ?? 38, K)]; } }
  };

  // pola adegan HIS (adegan/GAYA-HIS.md bagian 5): [resep, detik, peran]; peran = nama opsi resep → nama dalam peta peran
  const POLA = {
    ngobrol: { nama: 'Ngobrol berdua', detik: '20-25', isi: [['bendaKeMuka', 3, { benda: 'benda', kepala: 'a', ke: 'b' }], ['lewatBahu', 4, { a: 'b', b: 'a' }], ['lewatBahu', 4, { a: 'a', b: 'b', sisi: -1 }], ['dorong', 4, { kepala: 'a', ke: 'b', dari: 1.2, sampai: .8 }], ['melayang', 2, { kepala: 'b', ke: 'a' }], ['duaSamping', 6, { a: 'a', b: 'b' }]] },
    serangan: { nama: 'Serangan', detik: '15-20', isi: [['melayang', 2, { kepala: 'papan', ke: 'a', jarak: 2.5 }], ['dariAtas', 1.5, { kepala: 'a', ke: 'gawang', jarak: 2.5, naik: 6 }], ['setinggiRumput', 1.5, { jalur: ['bola', 'bola2'] }], ['lewatBahu', 2, { a: 'b', b: 'a' }], ['mata', 2, { kepala: 'a', ke: 'gawang' }], ['setinggiRumput', 1, { jalur: ['bola', 'bola2'], jarak: .5 }], ['setinggiRumput', 1.5, { jalur: ['bola2', 'gawang'] }], ['melayang', 2, { kepala: 'a', ke: 'gawang' }]] },
    haru: { nama: 'Haru', detik: '25-30', isi: [['ikutBelakang', 5, { jalur: ['a', 'a2'] }], ['fokusPindah', 3, { dekat: 'benda', jauh: 'a' }], ['bukaTutup', 4, { tutup: 'tutup', kepala: 'a' }], ['melayang', 3, { kepala: 'b', ke: 'a' }], ['mundur', 10, { kepala: 'a', ke: 'b', serong: 0 }], ['melayang', 3, { kepala: 'tangan', ke: 'a', jarak: .7 }]] },
    dimarahi: { nama: 'Dimarahi', detik: '15-20', isi: [['setinggiRumput', 2, { jalur: ['b0', 'b'] }], ['dariAtas', 3, { kepala: 'a', ke: 'b' }], ['dariBawah', 5, { kepala: 'b', ke: 'a' }], ['dorong', 1.5, { kepala: 'a', ke: 'b', dari: 1, sampai: .85 }], ['duaSamping', 4, { a: 'a', b: 'b' }], ['mundur', 3, { kepala: 'a', ke: 'b' }]] },
    menunggu: { nama: 'Menunggu hasil', detik: '20-25', isi: [['bukaTutup', 1.5, { tutup: 'tutup', kepala: 'a' }], ['dorong', 5, { kepala: 'a', ke: 'gawang' }], ['dariBawah', 4, { kepala: 'b', ke: 'a' }], ['sapuan', 4, { mata: 'tribun', dari: 'bangku', ke: 'bangku2', cepat: 2.5 }], ['melayang', 2, { kepala: 'c', ke: 'a' }], ['dorong', 2, { kepala: 'a', ke: 'gawang', dari: 1.1, sampai: .7 }], ['dariBawah', 2, { kepala: 'b', ke: 'a' }], ['setinggiRumput', 3, { jalur: ['bola', 'bola2'] }]] },
    menang: { nama: 'Menang', detik: '20', isi: [['dorong', 2, { kepala: 'a', ke: 'b', dari: 1, sampai: .8 }], ['duaSamping', 3, { a: 'a', b: 'b' }], ['melayang', 3, { kepala: 'c', ke: 'a' }], ['melayang', 2, { kepala: 'd', ke: 'a' }], ['ikutBelakang', 3, { jalur: ['a', 'a2'] }], ['fokusPindah', 3, { dekat: 'benda', jauh: 'a' }], ['naik', 4, { kepala: 'a', ke: 'b' }]] }
  };

  const X = root.YTResepKamera = {
    daftar: C, pola: POLA,
    buat(nama, o) { const r = C[nama]; if (!r) throw new Error('resep kamera tidak ada: ' + nama + ' (ada: ' + Object.keys(C).join(', ') + ')'); const lama = o.lama ?? 4, kam = r.f({ ...o, lama }); return { nama, lama, kam, pusat: kam[kam.length - 1].fokus }; },
    // bingkai kunci → fungsi kamera(d) untuk adegan/panggung.js; di antara dua kunci dihaluskan (pelan di awal dan akhir)
    jalan(k) { const K = k.kam || k; return d => { let i = 0; while (i < K.length - 2 && d > K[i + 1].t) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)], u = b.t > a.t ? halus((d - a.t) / (b.t - a.t)) : 1;
      return { mata: cp(a.mata, b.mata, u), lihat: cp(a.lihat, b.lihat, u), fov: a.fov + (b.fov - a.fov) * u, fokus: cp(a.fokus, b.fokus, u) }; }; },
    // urutan bidikan untuk satu pola; peran = { a: kepala, b: kepala, benda: titik, … }; peran yang tidak ada → bidikan itu dilewati
    rangkai(pola, peran, mulai = 0) { const P = POLA[pola]; if (!P) throw new Error('pola tidak ada: ' + pola + ' (ada: ' + Object.keys(POLA).join(', ') + ')'); let t = mulai; const out = [];
      for (const [nama, lama, peta] of P.isi) { const o = { lama }; let ok = true; for (const k in peta) { const v = peta[k]; if (typeof v !== 'string') { o[k] = v; continue; } if (k === 'jalur') continue; if (!(v in peran)) { ok = false; break; } o[k] = peran[v]; }
        if (peta.jalur) { const j = peta.jalur.map(v => peran[v]); ok = j.every(Boolean); o.jalur = j; }
        if (!ok) continue; const k = X.buat(nama, o); out.push({ nama: C[nama].nama, resep: nama, a: t, b: t + lama, kam: k.kam, pusat: k.pusat }); t += lama; }
      return out; }
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = X;
    if (require.main === module && process.argv[2] === 'uji') { const a = [0, 1.62, 0], b = [0, 1.58, 1.6], salah = [];
      for (const n in C) { const o = { kepala: a, ke: b, a, b, tutup: [.3, 1.4, 1.0], dekat: [.2, 1.1, 1.1], jauh: a, benda: [.1, 1.15, .35], jalur: [[0, .11, 0], [0, .11, 4]], mata: [3, 1.6, 3], dari: a, lama: 4 }; if (n === 'sapuan') o.dari = a; if (n === 'dorong' || n === 'mundur') { o.dari = undefined; }
        const k = X.buat(n, o), f = X.jalan(k); for (const d of [0, 1, 2, 3, 4]) { const q = f(d); if (![...q.mata, ...q.lihat, ...q.fokus, q.fov].every(Number.isFinite)) salah.push(n + ' bukan angka di ' + d); if (pj(kr(q.mata, q.lihat)) < .15) salah.push(n + ' mata terlalu dekat ke titik lihat'); if (q.mata[1] < .05) salah.push(n + ' kamera di bawah tanah'); } }
      for (const p in POLA) { const r = X.rangkai(p, { a, b, a2: [0, 1.62, 3], b0: [0, .1, 1], benda: [.1, 1.15, .35], tutup: [.3, 1.4, 1.0], gawang: [0, 1, 30], papan: [0, 6, 20], bola: [0, .11, 0], bola2: [0, .11, 4], tangan: [.2, 1.3, .1], c: [2, 1.6, 2], d: [-2, 1.6, 2], tribun: [3, 4, 3], bangku: [6, 1, 0], bangku2: [-6, 1, 0] }); if (!r.length) salah.push('pola ' + p + ' kosong'); console.log(p.padEnd(9), r.length + ' bidikan, ' + (r[r.length - 1].b).toFixed(1) + ' detik: ' + r.map(x => x.resep).join(', ')); }
      console.log(salah.length ? 'GAGAL\n' + salah.join('\n') : 'lulus: ' + Object.keys(C).length + ' resep, ' + Object.keys(POLA).length + ' pola'); process.exit(salah.length ? 1 : 0); } }
})(typeof window !== 'undefined' ? window : globalThis);
