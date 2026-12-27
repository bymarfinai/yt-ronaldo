/* Uji pose pegang: tiap pose di resep/pegang.js dipasang di satu pemain, dipotret dari depan serong dan dari samping, untuk lembar pratinjau resep/pratinjau.cjs (CERITA=pegang). Bukan adegan cerita. */
(root => { const X = root.YTAdegan, RS = root.YTResepSuasana, RP = root.YTResepPegang, pi = Math.PI, ID = 'puskas-arena', TP = 'stadion:' + ID, MUKA = 'bola/tokoh/pemain/';
  X.cerita.pegang = async P => { const { T } = P; await X.stadion(P, ID, { nama: 'National Stadium', iklan: false, lawan: ['#e9e9ea', '#c23a34'] });
    const ORANG = ['ENG-bukayo-saka', 'NOR-erling-haaland', 'BRA-vinicius-junior', 'ENG-jude-bellingham'], hanya = (root.PEGANG || '').split(',').filter(Boolean), out = [], lembar = []; let t = 0, i = 0;
    for (const n in RP.daftar) { if (hanya.length && !hanya.includes(n)) continue; const id = ORANG[i++ % ORANG.length], A = await P.aktor(MUKA + id + '.glb', { benih: 3 + i, id }); A.dariGerak('diam', 'protes', 0);
      const R = await RP.pasang(P, A, n), di = [0, .012, 0]; let B2 = null; if (R.pasangan) { B2 = await P.aktor(MUKA + 'ENG-jobe-bellingham.glb', { benih: 40, id: 'ENG-jobe-bellingham' }); B2.dariGerak('diam', 'protes', 0); }
      A.main(0, { di, putar: 0, dasar: [[R.nama, 1]], gelisah: 0, napas: 0 }); A.grup.updateMatrixWorld(true); const box = new T.Box3().setFromObject(A.grup), tinggi = box.max.y, fokus = R.jenis === 'kepitBola' ? [0, tinggi * .55, 0] : R.jenis === 'bawaPiala' ? [0, tinggi * .66, .1] : R.jenis === 'angkatPiala' ? [-.18, tinggi * .72, 0] : [0, tinggi * .78, 0];
      let jauh = R.jenis === 'angkatPiala' || R.jenis === 'kepitBola' || R.jenis === 'rangkul' || R.jenis === 'bawaPiala' ? 2.7 : 2.0, kam = [[Math.sin(.5) * jauh, fokus[1] + .05, Math.cos(.5) * jauh], [-jauh * .95, fokus[1] + .1, .25]];
      if (R.pasangan) fokus[0] = .24;
      if (root.DEKAT) { const s = ['hp', 'rangkul'].includes(R.jenis) ? 'LeftHand' : 'RightHand', h = A.B[s].getWorldPosition(new T.Vector3()); fokus.splice(0, 3, ...h.toArray()); const j = .55; kam[0] = [h.x + Math.sin(.6) * j, h.y + .12, h.z + Math.cos(.6) * j]; kam[1] = [h.x + (s === 'LeftHand' ? j : -j), h.y + .1, h.z + .12]; kam.forEach(k => { k[0] -= fokus[0]; }); }
      out.push({ nama: 'pegang ' + n, a: t, b: t + 1, tempat: TP, ...RS.bidikan('siang'), warna: { ...RS.warna('siang'), buka: .2 }, goyang: 0, pusat: fokus, bayang: 4,
        main(d, tt, ada) { ada(A.grup); A.main(tt, { jam: 0, di, putar: 0, dasar: [[R.nama, 1]], gelisah: 0, napas: 0, raut: { neutral: 1 } }); if (B2) { ada(B2.grup); B2.main(tt, { jam: 0, di: R.pasangan.map((v, k) => v + di[k]), putar: 0, dasar: [['diam', 1]], gelisah: 0, napas: 0 }); } },
        kamera: d => ({ mata: kam[d < .5 ? 0 : 1].map((v, k) => v + (k === 0 ? fokus[0] : 0)), lihat: fokus, fov: 40 }) });
      lembar.push([t + .25, RP.daftar[n].nama + ' · depan'], [t + .75, RP.daftar[n].nama + ' · samping']); t += 1; }
    return { dur: t, bidikan: out, lembar }; };
})(typeof window !== 'undefined' ? window : globalThis);
