/* Pose memegang benda: telepon di telinga, lihat HP, baca surat, motret, peluk bola, kepit bola, angkat piala, pegang mikrofon, pegang botol minum, rangkul bahu. Pustaka bersama untuk semua adegan.
     const R = await YTResepPegang.pasang(P, aktor, 'hp', { duduk: false });   // membuat pose bernama 'hp' di aktor; R.benda = benda yang menempel di tangan (atau null)
     aktor.main(t, { …, dasar: [['hp', 1]] });  R.benda.visible = true/false    // benda menempel di tulang tangan, jadi sembunyikan di bidikan lain
     YTResepPegang.daftar[nama] = { nama, ket, benda }                           // nama pose: telepon, hp, baca, motret, pelukBola, kepitBola, angkatPiala, mikrofon, botol, rangkul
   o.duduk = true: pose dibuat dari pose 'duduk' aktor (buat dulu dengan YTAdegan.duduk). o.nama = nama pose lain kalau satu aktor butuh dua versi.
   Angka diambil dari adegan yang sudah jadi (uji-kontrak, uji-paris di cabang claude/film-short) lalu dibuat relatif ke tulang supaya cocok di semua tokoh kita (rangka sama dengan ronaldo.glb). Tokoh menghadap +z, kiri tokoh = +x. */
(root => { const pi = Math.PI, kk = s => s === 'Left' ? 1 : -1, EMPAT = ['Index', 'Middle', 'Ring', 'Pinky'];
  const D = {
    telepon: { nama: 'Telepon di telinga', ket: 'HP di telinga kanan, tangan kiri bebas. Ditelepon agen, kabar transfer', benda: 'cerita-hp' },
    hp: { nama: 'Lihat HP', ket: 'HP di tangan kiri depan dada, mata ke layar. Membaca berita, pesan, media sosial', benda: 'cerita-hp' },
    baca: { nama: 'Baca surat', ket: 'Selembar kertas dipegang dua tangan di depan dada. Surat, kontrak, berita acara', benda: 'cerita-surat' },
    motret: { nama: 'Motret', ket: 'Kamera wartawan di depan mata, dua tangan. Wartawan, penonton', benda: 'pers-kamera-wartawan' },
    pelukBola: { nama: 'Peluk bola', ket: 'Bola dipeluk dua tangan di depan dada. Anak gawang, pemain sebelum penalti', benda: 'bola' },
    kepitBola: { nama: 'Kepit bola', ket: 'Bola dikepit lengan kanan di pinggang. Masuk lapangan, latihan, pulang', benda: 'bola' },
    angkatPiala: { nama: 'Angkat piala', ket: 'Piala diangkat dua tangan di samping kepala (lengan tokoh kita terlalu pendek untuk di atas kepala). Juara', benda: 'piala-juara' },
    mikrofon: { nama: 'Pegang mikrofon', ket: 'Mikrofon di tangan kanan di depan mulut. Jumpa pers, wawancara, pidato', benda: 'pers-mikrofon' },
    botol: { nama: 'Pegang botol minum', ket: 'Botol minum tegak di tangan kanan depan dada. Jeda laga, latihan, sesudah minum', benda: 'orang-botol-minum' },
    rangkul: { nama: 'Rangkul bahu', ket: 'Lengan kiri merangkul bahu orang di kirinya (jarak 0,48 m). Pelatih dan pemain, teman', benda: null }
  };
  // benda dibuat seukuran sebenarnya (meter), lalu diskalakan ke ruang pose aktor (dibagi A.sk)
  const UKUR = { 'cerita-hp': .17, 'cerita-surat': .34, 'pers-kamera-wartawan': .16, 'piala-juara': .55, 'pers-mikrofon': .23, 'orang-botol-minum': .30 };
  const siapkan = async (P, n) => { if (!n) return null; const { T } = P, G = new T.Group(); if (n === 'bola') { const b = P.bola(.11); G.add(b); G.userData.r = .11; return G; }
    const m = await P.benda(n), b = new T.Box3().setFromObject(m), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3()), k = UKUR[n] / Math.max(s.x, s.y, s.z); m.position.sub(c).multiplyScalar(k); m.scale.multiplyScalar(k); m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); G.add(m); G.userData.ukuran = s.multiplyScalar(k).toArray(); return G; };
  // tempel benda: posisi (ruang pose), putaran euler, lalu ikut tulang
  const tempel = (T, U, A, g, tulang, pos, rot) => { g.scale.setScalar(1 / A.sk); g.position.copy(pos); g.rotation.set(...(rot || [0, 0, 0])); U.G.add(g); U.segar(); A.B[tulang].attach(g); };

  const X = root.YTResepPegang = { daftar: D,
    async pasang(P, A, jenis, o = {}) { const { T } = P, d = D[jenis]; if (!d) throw new Error('pose pegang tidak ada: ' + jenis + ' (ada: ' + Object.keys(D).join(', ') + ')');
      const { V, tapak, lipat, lurus } = root.YTAdegan.tangan, g = await siapkan(P, o.benda === undefined ? d.benda : o.benda), nama = o.nama || jenis, sk = A.sk, M = v => V(T, v).divideScalar(sk);
      const dasar = S => A.taruh(o.duduk ? S.duduk : S.diam);
      A.simpan(nama, (U, S) => { dasar(S); const pos = n => U.pos(n);
        if (jenis === 'telepon') { lurus(A, 'Right'); A.B.Neck.rotateZ(.05); U.segar(); const h = pos('Head'); tapak(T, U, 'Right', [h.x - .325, h.y + .015, h.z + .055], [.25, .95, .10], [1, -.2, 0], [-1, -.7, .1]); lipat(T, U, 'Right', EMPAT, .55); U.segar();
          tempel(T, U, A, g, 'RightHand', V(T, [h.x - .272, h.y + .025, h.z + .06]), [0, pi / 2, .10]); }
        if (jenis === 'hp') { lurus(A, 'Left'); A.B.Neck.rotateX(.12); U.segar(); const q = pos('Spine2'), c = V(T, [q.x + .06 / sk, q.y + .03 / sk, q.z + .27 / sk]);
          tapak(T, U, 'Left', [c.x + .01 / sk, c.y - .035 / sk, c.z - .01 / sk], [-.35, .45, .82], [.1, .9, -.45], [1, -.8, -.4]); lipat(T, U, 'Left', EMPAT, .28); U.segar(); g.scale.setScalar(1.25 / sk); g.rotation.set(-2.5, 0, pi); tempel(T, U, A, g, 'LeftHand', c, [-2.5, 0, pi]); g.scale.setScalar(1.25 / sk); }
        if (jenis === 'baca') { A.B.Neck.rotateX(.10); U.segar(); const c = pos('Spine2'), y = c.y - .06 / sk, z = c.z + .36 / sk;
          const w = g.userData.ukuran[0] / 2; for (const s of ['Left', 'Right']) { lurus(A, s); U.pegang(s, V(T, [kk(s) * (w - .01) / sk, y, z]), V(T, [0, 1, -.25]), { jari: V(T, [-kk(s) * .7, .1, .4]), siku: V(T, [kk(s), -.7, -.1]), r: .006 }); } U.segar();
          tempel(T, U, A, g, 'Spine2', V(T, [0, y + .05 / sk, z + .01 / sk]), [.28, pi, 0]); }
        if (jenis === 'motret') { lurus(A, 'Left'); lurus(A, 'Right'); A.B.Spine1.rotateX(.05); A.B.Neck.rotateX(.16); U.segar(); const h = pos('Head'), y = h.y - .135 / sk, z = h.z + .30 / sk;
          for (const s of ['Left', 'Right']) U.pegang(s, V(T, [kk(s) * .09 / sk, y - .01 / sk, z - .005 / sk]), V(T, [0, 1, 0]), { jari: V(T, [-kk(s) * .25, 0, 1]), siku: V(T, [kk(s), -.8, -.3]), r: .013 });
          tempel(T, U, A, g, 'Spine2', V(T, [0, y + .02 / sk, z]), [0, 0, 0]); }
        if (jenis === 'pelukBola') { U.segar(); const c = pos('Spine1'), b = V(T, [0, c.y - .01 / sk, c.z + .215 / sk]); for (const s of ['Left', 'Right']) { lurus(A, s); tapak(T, U, s, [kk(s) * .118 / sk, b.y, b.z], [-kk(s) * .25, .05, 1], [-kk(s), 0, 0], [kk(s), -.6, -.5]); lipat(T, U, s, EMPAT, .25); } U.segar(); tempel(T, U, A, g, 'Spine1', b); }
        if (jenis === 'kepitBola') { lurus(A, 'Right'); U.segar(); const p = pos('RightUpLeg'), b = V(T, [p.x - .19 / sk, p.y + .13 / sk, p.z + .07 / sk]); tapak(T, U, 'Right', [b.x - .01 / sk, b.y - .075 / sk, b.z + .085 / sk], [.55, .1, .8], [-.2, 1, -.2], [-1, -.3, -.5]); lipat(T, U, 'Right', EMPAT, .35); U.segar(); tempel(T, U, A, g, 'RightUpLeg', b); }
        if (jenis === 'angkatPiala') { A.B.Neck.rotateX(-.25); A.B.Spine2.rotateX(-.05); U.segar(); const h = pos('Head'), b = V(T, [h.x - .36 / sk, h.y + .06 / sk, h.z + .22 / sk]), w = g.userData.ukuran[0] / 2 + .012;
          for (const s of ['Left', 'Right']) { lurus(A, s); U.pegang(s, V(T, [b.x + kk(s) * w / sk, b.y - .04 / sk + (s === 'Left' ? .05 / sk : -.03 / sk), b.z]), V(T, [0, 1, 0]), { jari: V(T, [-kk(s), .2, .1]), siku: V(T, [kk(s), -.6, -.4]), r: .02 }); } tempel(T, U, A, g, 'Spine2', b, [0, 0, .25]); }
        if (jenis === 'mikrofon') { lurus(A, 'Right'); U.segar(); const h = pos('Head'), m = V(T, [h.x - .03 / sk, h.y - .07 / sk, h.z + .25 / sk]), ar = V(T, [.05, -.95, -.3]).normalize();
          U.pegang('Right', m.clone().addScaledVector(ar, .10 / sk), ar.clone().negate(), { jari: V(T, [.9, .1, .3]), siku: V(T, [-1, -.7, -.3]), r: .016 }); U.segar(); g.quaternion.setFromUnitVectors(V(T, [0, 1, 0]), ar.clone().negate()); tempel(T, U, A, g, 'RightHand', m.clone().addScaledVector(ar, .045 / sk), new T.Euler().setFromQuaternion(g.quaternion).toArray().slice(0, 3)); }
        if (jenis === 'botol') { lurus(A, 'Right'); U.segar(); const q = pos('Spine2'), c = V(T, [q.x - .13 / sk, q.y - .07 / sk, q.z + .22 / sk]);
          U.pegang('Right', c, V(T, [0, 1, 0]), { jari: V(T, [.85, 0, .5]), siku: V(T, [-1, -.8, -.2]), r: .034 }); U.segar(); tempel(T, U, A, g, 'RightHand', V(T, [c.x, c.y + .085 / sk, c.z]), [0, .4, 0]); }
        if (jenis === 'rangkul') { const RK = { x: .60, y: .115, z: -.28, f: [-.022, -.298, .693], n: [-1.342, -.401, .704], e: [-.07, -.366, -1.312], sh: .519, lk: .22, ...(o.rangkul || {}) }; lurus(A, 'Left'); U.putarW(A.B.LeftShoulder, new T.Quaternion().setFromAxisAngle(V(T, [0, 0, 1]), RK.sh)); U.segar(); const q = pos('LeftArm'); tapak(T, U, 'Left', [RK.x / sk, q.y + RK.y, RK.z / sk], RK.f, RK.n, RK.e); lipat(T, U, 'Left', EMPAT, RK.lk); }
      });
      if (g) g.visible = true; return { nama, jenis, benda: g, pasangan: jenis === 'rangkul' ? [.476, 0, 0] : null }; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
