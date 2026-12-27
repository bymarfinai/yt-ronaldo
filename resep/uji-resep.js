/* Uji resep: tiap resep suasana dan tiap resep kamera dipasang di satu stadion dengan dua pemain, untuk lembar pratinjau resep/pratinjau.cjs.
   Bukan adegan cerita dan tidak dipasang ke episode. */
(root => { const X = root.YTAdegan, RS = root.YTResepSuasana, RK = root.YTResepKamera, pi = Math.PI, ID = 'puskas-arena', TP = 'stadion:' + ID, MUKA = 'bola/tokoh/pemain/';
  X.cerita.resep = async P => { const { T } = P; await X.stadion(P, ID, { nama: 'National Stadium', iklan: false, lawan: ['#e9e9ea', '#c23a34'] });
    const [A, B] = await Promise.all([['ENG-bukayo-saka', 4], ['NOR-erling-haaland', 9]].map(([n, b]) => P.aktor(MUKA + n + '.glb', { benih: b, id: n })));
    for (const Q of [A, B]) Q.dariGerak('diam', 'protes', 0); await P.klip(A, ['walk']); const LJ = A.laju('walk');
    const dA = [0, .012, 0], dB = [.15, .012, 1.55], tA = Math.atan2(dB[0] - dA[0], dB[2] - dA[2]), tB = tA + pi;
    const pos = (Q, di, putar, n) => { Q.main(0, { di, putar, dasar: [['diam', 1]], gelisah: 0, napas: 0 }); Q.grup.updateMatrixWorld(true); return Q.pos(n).toArray(); };
    const kA = pos(A, dA, tA, 'Head'), tangan = pos(A, dA, tA, 'RightHand'), kB = pos(B, dB, tB, 'Head'), bahuB = pos(B, dB, tB, 'LeftShoulder'); kA[1] += .08; kB[1] += .08; const ob = [bahuB[0] - kB[0], 0, bahuB[2] - kB[2]], ol = Math.hypot(ob[0], ob[2]) || 1, tepiB = [bahuB[0] + ob[0] / ol * .16, bahuB[1] - .05, bahuB[2] + ob[2] / ol * .16];
    const bola = P.bola(.11), berdua = (d, t, ada, o = {}) => { ada(A.grup); ada(B.grup); A.main(t, { jam: d, di: dA, putar: tA, dasar: [['diam', 1]], raut: o.rA || { neutral: .6, stern: .4 }, mata: kB, ...o.A }); B.main(t, { jam: d, di: dB, putar: tB, dasar: [['diam', 1]], raut: { neutral: 1 }, mata: kA }); };
    const out = [], lembar = []; let t = 0;
    /* ---------- resep suasana: lewat bahu ke muka B, agak dari bawah supaya langit dan tribun kelihatan ---------- */
    const KS = RK.buat('lewatBahu', { a: kA, b: kB, fov: 50, mundur: .8, geser: .34, lama: 1 }); KS.kam.forEach(k => { k.mata[1] -= .25; k.lihat[1] += .32; });
    for (const k in RS.daftar) { const E = RS.efek(T, k, { pusat: [0, 0, .8] }), r = RS.ambil(k);
      out.push({ nama: 'suasana ' + k, a: t, b: t + 1, tempat: TP, ...RS.bidikan(k), goyang: 0, pusat: kB, bayang: 5,
        main(d, tt, ada) { berdua(d, tt, ada); for (const e of E) { ada(e.grup); e.waktu(tt, P.k); } }, kamera: RK.jalan(KS) });
      lembar.push([t + .5, r.nama + ' · ' + k]); t += 1; }
    /* ---------- resep kamera: awal dan akhir tiap resep, cahaya malam lampu stadion ---------- */
    const pakai = { dorong: { kepala: kA, ke: kB }, mundur: { kepala: kA, ke: kB, serong: -40 }, lewatBahu: { a: kB, b: kA }, dariBawah: { kepala: kB, ke: kA }, dariAtas: { kepala: kA, ke: kB }, bukaTutup: { tutup: bahuB, kepala: kA }, fokusPindah: { dekat: tepiB, jauh: kA, sisi: -1, geser: .14 },
      mata: { kepala: kB, ke: kA }, bendaKeMuka: { benda: tangan, kepala: kA, ke: kB }, duaSamping: { a: kA, b: kB }, melayang: { kepala: kA, ke: kB }, naik: { kepala: kA, ke: kB }, sapuan: { mata: [3.5, 1.6, 4], dari: kB, ke: [-14, 6, -30] },
      ikutBelakang: { jalur: [[-1.2, 1.55, -3], [-1.2, 1.55, -3 + 3 * LJ]] }, setinggiRumput: { jalur: [[.9, .11, -2], [.9, .11, 1]] } };
    for (const n in RK.daftar) { const lama = 3, k = RK.buat(n, { ...pakai[n], lama }), jalan = n === 'ikutBelakang', gulir = n === 'setinggiRumput';
      out.push({ nama: 'kamera ' + n, a: t, b: t + lama, tempat: TP, ...RS.bidikan('lampu-stadion'), warna: { ...RS.warna('lampu-stadion'), buka: .65 }, goyang: 0, pusat: k.pusat, bayang: 5,
        main(d, tt, ada) { if (jalan) { ada(A.grup); A.main(tt, { jam: d, di: [-1.2, .012, -3 + d * LJ], putar: 0, dasar: [[['klip', 'walk', d], 1]], raut: { stern: .7 }, ikut: 0 }); ada(B.grup); B.main(tt, { jam: d, di: dB, putar: tB, dasar: [['diam', 1]], raut: { neutral: 1 } }); return; }
          berdua(d, tt, ada); if (gulir) { ada(bola); bola.position.set(.9, .11, -2 + d); bola.rotation.x = d / .11; } }, kamera: RK.jalan(k) });
      lembar.push([t + .02, RK.daftar[n].nama + ' · awal'], [t + lama - .02, RK.daftar[n].nama + ' · akhir']); t += lama; }
    return { dur: t, bidikan: out, lembar }; };
})(typeof window !== 'undefined' ? window : globalThis);
