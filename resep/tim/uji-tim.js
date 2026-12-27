/* Uji tim karangan: skuad karangan (resep/tim/orang.json) berdiri dua baris di stadion memakai satu kaus, untuk pratinjau resep/tim/pratinjau.cjs.
   Bukan adegan cerita dan tidak dipasang ke episode. window.TIM_KAUS = { tim, tandang } dipasang sebelum YTAdegan.cerita.timKarangan(P). */
(root => { const X = root.YTAdegan, K = root.YTTimKarangan, RS = root.YTResepSuasana, ID = 'puskas-arena', TP = 'stadion:' + ID, D = 'dist/resep/tim/';
  // baris depan dan belakang (belakang bergeser setengah jarak supaya mukanya terlihat di sela kepala depan), pelatih di ujung kanan
  const DEPAN = ['KARANGAN-kiper', 'KARANGAN-sayap-b', 'KARANGAN-tengah', 'KARANGAN-sayap', 'KARANGAN-tengah-b', 'KARANGAN-depan-b', 'KARANGAN-bek-c'],
    BELAKANG = ['KARANGAN-bek-e', 'KARANGAN-bek-d', 'KARANGAN-tengah-c', 'KARANGAN-kiper-b', 'KARANGAN-bek-a', 'KARANGAN-depan', 'KARANGAN-bek-b'], JARAK = .74, MUNDUR = .82;
  X.cerita.timKarangan = async P => { const { T } = P, kaus = root.TIM_KAUS || { tim: 'Norhaven FC' };
    await X.stadion(P, ID, { nama: 'National Stadium', iklan: false, lawan: ['#e9e9ea', '#c23a34'] });
    const tempat = [...DEPAN.map((id, i) => [id, [(i - (DEPAN.length - 1) / 2) * JARAK, .012, 0]]), ...BELAKANG.map((id, i) => [id, [(i + .5 - (BELAKANG.length - 1) / 2) * JARAK, .012, -MUNDUR]])];
    const O = await Promise.all(tempat.map(([id], i) => P.aktor(D + id + '.glb', { benih: 11 + i, resep: K.resep(id, kaus.tim, undefined, { tandang: !!kaus.tandang }) })));
    const C = await P.aktor(D + 'KARANGAN-pelatih.glb', { benih: 9 });
    // jas = wol, kemeja = katun (sama dengan adegan/uji-kursi.js), lalu jas ikut gerak supaya tangan tidak masuk ke jas
    C.U.G.traverse(o => { const m = o.isMesh && o.material, l = m && m.onBeforeCompile; if (m && /serat/.test(m.customProgramCacheKey())) { m.customProgramCacheKey = () => 'serat-jas'; m.onBeforeCompile = (q, r) => { l.call(m, q, r); q.fragmentShader = q.fragmentShader.replace(/else if \(vSr\.y < \.245\) srj0 = 2; else srj0 = [^;]*;/, 'else srj0 = mx > .7 ? 4 : 8;'); }; m.needsUpdate = true; } });
    C.kain = root.YTJasAngin.pasang(T, C.U.G);
    const semua = [...O, C], letak = [...tempat.map(x => x[1]), [(BELAKANG.length + .9 - (BELAKANG.length - 1) / 2) * JARAK, .012, -MUNDUR * .5]];
    for (const A of semua) A.dariGerak('diam', 'protes', 0);
    const pasang = (d, t, ada) => semua.forEach((A, i) => { ada(A.grup); A.main(t, { jam: d, di: letak[i], putar: i === semua.length - 1 ? -.35 : 0, dasar: [['diam', 1]], raut: { neutral: .45, senyum: .55 }, gelisah: 0, napas: 0 }); if (A.kain) A.kain.waktu(t); });
    // uji tembus dengan angka: jarak antar-tulang orang yang berbeda, dan kaki di atas rumput
    const TL = ['Head', 'Neck', 'Spine2', 'Hips', 'LeftShoulder', 'RightShoulder', 'LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm', 'LeftHand', 'RightHand', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase'];
    pasang(0, 0, () => {}); const tl = semua.map(A => { A.grup.updateMatrixWorld(true); return TL.map(n => A.pos(n).toArray()); }); let dekat = 9, kaki = 9, pasangan = '';
    for (let i = 0; i < tl.length; i++) { for (const q of tl[i].slice(16)) kaki = Math.min(kaki, q[1] - .012); for (let j = i + 1; j < tl.length; j++) for (const a of tl[i]) for (const b of tl[j]) { const r = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (r < dekat) { dekat = r; pasangan = (semua[i].berkas + ' · ' + semua[j].berkas).replace(/dist\/resep\/tim\/|\.glb/g, ''); } } }
    const uji = { dekat: +dekat.toFixed(3), pasangan, kaki: +kaki.toFixed(3), lulus: dekat > .2 && kaki > -.02 };
    const sinar = RS.bidikan('siang'), kam = (mata, lihat, fov) => () => ({ mata, lihat, fov, fokus: lihat }), tengah = [0, 1.05, -MUNDUR / 2];
    const bid = [['jajar', kam([.55, 2.7, 6.1], [.55, .98, -.45], 34)], ['depan', kam([-.2, 1.45, 2.2], [-.2, 1.2, 0], 34)], ['belakang', kam([.35, 1.5, -3.5], [.35, 1.15, -MUNDUR], 34)]];
    const bidikan = bid.map(([nama, kamera], i) => ({ nama, a: i, b: i + 1, tempat: TP, ...sinar, goyang: 0, pusat: tengah, bayang: 5, main: pasang, kamera }));
    return { dur: bid.length, bidikan, lembar: bid.map(([n], i) => [i + .5, n]), uji }; };
})(typeof window !== 'undefined' ? window : globalThis);
