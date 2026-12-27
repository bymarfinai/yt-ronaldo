/* Pose memegang benda: telepon di telinga, lihat HP, baca surat, motret, peluk bola, kepit bola, angkat piala, pegang mikrofon, pegang botol minum, rangkul bahu. Pustaka bersama untuk semua adegan.
     const R = await YTResepPegang.pasang(P, aktor, 'hp', { duduk: false });   // membuat pose bernama 'hp' di aktor; R.benda = benda yang menempel di tangan (atau null)
     aktor.main(t, { …, dasar: [['hp', 1]] });  R.benda.visible = true/false    // benda menempel di tulang tangan, jadi sembunyikan di bidikan lain
     YTResepPegang.daftar[nama] = { nama, ket, benda }                           // nama pose: telepon, hp, baca, motret, pelukBola, kepitBola, angkatPiala, mikrofon, botol, rangkul
   o.duduk = true: pose dibuat dari pose 'duduk' aktor (buat dulu dengan YTAdegan.duduk). o.nama = nama pose lain kalau satu aktor butuh dua versi.
   Benda memakai ukuran asli GLB-nya (dibuat seukuran tangan tokoh kita), jangan dikecilkan. Tangan menutup sampai kulitnya menyentuh benda: gagang = U.pegang(r), benda tipis = U.jepit, bola = bulat().
   Setelah mengubah pose: `node resep/cek-pegang.cjs` harus lulus semua. Tokoh menghadap +z, kiri tokoh = +x; lengan tokoh pendek (±43 cm dari bahu), kepalanya besar. */
(root => { const pi = Math.PI, kk = s => s === 'Left' ? 1 : -1, EMPAT = ['Index', 'Middle', 'Ring', 'Pinky'];
  const D = {
    telepon: { nama: 'Telepon di telinga', ket: 'HP di telinga kanan, tangan kiri bebas. Ditelepon agen, kabar transfer', benda: 'cerita-hp' },
    hp: { nama: 'Lihat HP', ket: 'HP di tangan kiri depan dada, mata ke layar. Membaca berita, pesan, media sosial', benda: 'cerita-hp' },
    baca: { nama: 'Baca surat', ket: 'Surat bersampul dipegang dua tangan di depan dada. Surat, kontrak, berita acara', benda: 'cerita-surat' },
    motret: { nama: 'Motret', ket: 'Kamera wartawan dipegang dua tangan di bawah mata, dibidik lewat layar belakang. Wartawan, penonton', benda: 'pers-kamera-wartawan' },
    pelukBola: { nama: 'Pegang bola dua tangan', ket: 'Bola diapit dua telapak di depan perut. Anak gawang, pemain sebelum penalti', benda: 'bola' },
    kepitBola: { nama: 'Kepit bola', ket: 'Bola dikepit lengan kanan di pinggang. Masuk lapangan, latihan, pulang', benda: 'bola' },
    angkatPiala: { nama: 'Angkat piala', ket: 'Piala diangkat tinggi dengan tangan kanan di samping kepala, tangan kiri mengepal. Juara', benda: 'piala-juara' },
    bawaPiala: { nama: 'Bawa piala', ket: 'Piala dipegang di kedua gagangnya di depan dada. Foto juara, serah terima piala', benda: 'piala-juara' },
    mikrofon: { nama: 'Pegang mikrofon', ket: 'Mikrofon di tangan kanan di depan mulut. Jumpa pers, wawancara, pidato', benda: 'pers-mikrofon' },
    botol: { nama: 'Pegang botol minum', ket: 'Botol minum tegak di tangan kanan depan dada. Jeda laga, latihan, sesudah minum', benda: 'orang-botol-minum' },
    rangkul: { nama: 'Rangkul bahu', ket: 'Lengan kiri merangkul bahu orang di kirinya (jarak 0,48 m). Pelatih dan pemain, teman', benda: null }
  };
  const siapkan = async (P, n) => { if (!n) return null; const G = new P.T.Group(); if (n === 'bola') { G.add(P.bola(.11)); return G; } const m = await P.benda(n); m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); G.add(m); return G; };
  // tempel benda: titik `lokal` pada benda jatuh di `titik` (ruang pose), putaran q, lalu ikut tulang
  const tempel = (T, U, A, g, tulang, titik, q, lokal = [0, 0, 0]) => { g.scale.setScalar(1); g.quaternion.copy(q); g.position.copy(titik).sub(new T.Vector3(...lokal).applyQuaternion(q)); U.G.add(g); U.segar(); A.B[tulang].attach(g); };
  const tegak = (T, y, z) => { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(); return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z), Y, Z)); };   // sumbu y benda ke y, mukanya (+z) ke z
  // telapak dan jari menempel di bola (atau tabung sepanjang `poros`, mis. botol dan mikrofon): telapak didorong ke arah n sampai menyentuh, lalu tiap ruas jari menutup sampai menyentuh
  const bulat = (T, U, A, s, b, R, n, f, siku, poros) => { const { tapak, lurus } = root.YTAdegan.tangan, N = new T.Vector3(...n).normalize(), F = new T.Vector3(...f); F.addScaledVector(N, -F.dot(N)).normalize(); lurus(A, s); U.segar();
    let w = b.clone().addScaledVector(N, -(R + .05)).addScaledVector(F, -.085); const jauh = re => Math.min(...U.titik(re).map(v => { const d = v.clone().sub(b); return (poros ? d.addScaledVector(poros, -d.dot(poros)) : d).length(); })) - R, telapak = new RegExp('^' + s + 'Hand$|^' + s + 'Hand(Index|Middle|Ring|Pinky)1$');
    for (let i = 0; i < 5; i++) { tapak(T, U, s, w.toArray(), F.toArray(), N.toArray(), siku); const d = jauh(telapak) + .003; if (Math.abs(d) < .001) break; w = w.addScaledVector(N, d); }
    const tutup = (nama, ax, maks) => { for (let k = 1; k <= 3; k++) { const t = U.B[s + 'Hand' + nama + k]; if (!t) continue; const re = new RegExp('^' + s + 'Hand' + nama + '[' + k + '-4]$'), q = a => new T.Quaternion().setFromAxisAngle(ax, a * pi / 180); if (jauh(re) < -.002) { for (let a = 0; a < 40 && jauh(re) < -.002; a += 3) U.putarW(t, q(-3)); continue; } for (let a = 0; a < maks; a += 3) { U.putarW(t, q(3)); if (jauh(re) < -.002) { U.putarW(t, q(-3)); break; } } } };
    const B = U.basis(s), ax = B.f.clone().cross(B.n).normalize(); for (const j of EMPAT) tutup(j, ax, poros ? 95 : 60); tutup('Thumb', B.l.clone().cross(B.n).normalize(), 45); U.segar(); };

  const X = root.YTResepPegang = { daftar: D,
    async pasang(P, A, jenis, o = {}) { const { T } = P, d = D[jenis]; if (!d) throw new Error('pose pegang tidak ada: ' + jenis + ' (ada: ' + Object.keys(D).join(', ') + ')');
      const { V, tapak, lipat, lurus } = root.YTAdegan.tangan, g = await siapkan(P, o.benda === undefined ? d.benda : o.benda), nama = o.nama || jenis, sk = A.sk, v = (...a) => V(T, a);
      const dasar = S => A.taruh(o.duduk ? S.duduk : S.diam);
      A.simpan(nama, (U, S) => { dasar(S); const pos = n => U.pos(n);
        const jepit = (s, titik, hadap, jari, tebal, siku) => { U.jepit(s, titik, hadap, { jari, tebal, siku }); U.segar(); return U.hasil.titik.clone(); };
        if (jenis === 'telepon') { A.B.Neck.rotateZ(-.05); U.segar(); const h = pos('Head'), y = v(.06, 1, -.38), z = v(1, -.06, .10), pipi = Math.min(...U.titik(/^Head/).filter(p => p.y > h.y + .02 && p.y < h.y + .22 && p.z > h.z - .06 && p.z < h.z + .10).map(p => p.x)), t = jepit('Right', v(pipi - .034, h.y + .02, h.z + .075), z, y, .022, v(-1, -.75, .1)); tempel(T, U, A, g, 'RightHand', t, tegak(T, y, z), [-.02, .03, 0]); }
        if (jenis === 'hp') { A.B.Neck.rotateX(.14); U.segar(); const q = pos('Spine2'), z = v(-.10, .50, -.86), y = v(-.12, .86, .50), t = jepit('Left', v(q.x + .07, q.y + .0, q.z + .32), z, y, .022, v(1, -.9, -.2)); tempel(T, U, A, g, 'LeftHand', t, tegak(T, y, z), [.02, .03, 0]); }
        if (jenis === 'baca') { A.B.Neck.rotateX(.12); U.segar(); const q = pos('Spine2'), c = v(0, q.y - .05, q.z + .27), z = v(0, .22, -.975), y = v(0, .975, .22), t = ['Left', 'Right'].map(s => jepit(s, c.clone().add(v(kk(s) * .135, 0, 0)), z, v(-kk(s) * .75, .65, .15), .014, v(kk(s), -.7, -.1))); tempel(T, U, A, g, 'Spine2', t[0].lerp(t[1], .5), tegak(T, y, z), [0, .165, .0025]); g.scale.set(1.35, 1.1, 1).multiplyScalar(g.scale.z); }
        if (jenis === 'motret') { A.B.Neck.rotateX(.16); U.segar(); const q = pos('Spine2'), c = v(0, q.y + .045, q.z + .335), t = ['Left', 'Right'].map(s => { const b = c.clone().add(v(kk(s) * .185, 0, -.03)); bulat(T, U, A, s, b, .013, [-kk(s), 0, -.25], [-kk(s) * .25, 0, 1], [kk(s), -.6, -.3], v(0, 1, 0)); return b; }); tempel(T, U, A, g, 'Spine2', t[0].lerp(t[1], .5), new T.Quaternion(), [0, .09, -.03]); }
        if (jenis === 'pelukBola') { const R = .11 , c = pos('Spine1'), b = v(0, c.y + .0, c.z + .30); for (const s of ['Left', 'Right']) bulat(T, U, A, s, b, R, [-kk(s) * .9, .42, .05], [-kk(s) * .1, .12, 1], [kk(s), -.5, -.6]); tempel(T, U, A, g, 'Spine1', b, tegak(T, v(.3, 1, .2), v(0, 0, 1))); }
        if (jenis === 'kepitBola') { const R = .11, y = pos('Spine1').y + .045, b = v(-.135, y, 0); b.z = Math.max(...U.titik(/^(Hips|Spine|Spine1|Spine2)$/).filter(p => Math.hypot(p.x - b.x, p.y - y) < .06).map(p => p.z)) + R + .002; bulat(T, U, A, 'Right', b, R, [.86, .45, -.25], [.25, .05, 1], [-1, -.1, -.7]); tempel(T, U, A, g, 'Spine1', b, tegak(T, v(.3, 1, .2), v(0, 0, 1))); }
        if (jenis === 'angkatPiala') { A.B.Neck.rotateX(-.10); for (const s of ['Left', 'Right']) U.putarW(A.B[s + 'Shoulder'], new T.Quaternion().setFromAxisAngle(v(0, 0, 1), kk(s) * .35)); U.segar(); const q = pos('RightArm'), y = v(-.12, 1, .04).normalize();
          const b = v(q.x - .17, q.y + .33, q.z + .12); bulat(T, U, A, 'Right', b, .013, [1, 0, .35], [-.35, 0, 1], [-1, -.3, -.3], y); tempel(T, U, A, g, 'RightHand', b, tegak(T, y, v(0, 0, 1)), [.211, .335, 0]);
          const l = pos('LeftArm'); tapak(T, U, 'Left', [l.x + .20, l.y + .20, l.z + .10], [.1, 1, .1], [-.3, 0, 1], [1, -.3, -.2]); U.kepal('Left', 1); }
        if (jenis === 'bawaPiala') { const q = pos('Spine2'), c = v(0, q.y - .06, q.z + .33); for (const s of ['Left', 'Right']) bulat(T, U, A, s, c.clone().add(v(kk(s) * .211, 0, 0)), .013, [-kk(s), 0, -.25], [-kk(s) * .25, 0, 1], [kk(s), -.5, -.3], v(0, 1, 0)); tempel(T, U, A, g, 'Spine2', c, new T.Quaternion(), [0, .335, 0]); }
        if (jenis === 'mikrofon') { const h = pos('Head'), y = v(.10, 1, -.20).normalize(), b = v(h.x, h.y + .045, h.z + .275).addScaledVector(y, -.24); bulat(T, U, A, 'Right', b, .017, [.75, .05, .65], [-.65, 0, .75], [-1, -.7, -.3], y); tempel(T, U, A, g, 'RightHand', b, tegak(T, y, v(0, 0, 1)), [0, .08, 0]); }
        if (jenis === 'botol') { const q = pos('Spine2'), y = v(.05, 1, .08).normalize(), b = v(q.x - .17, q.y - .06, q.z + .28); bulat(T, U, A, 'Right', b, .0425, [.90, 0, .30], [-.30, 0, .95], [-1, -.8, -.3], y); tempel(T, U, A, g, 'RightHand', b, tegak(T, y, v(.3, 0, 1)), [0, .108, 0]); }
        if (jenis === 'rangkul') { const RK = { x: .60, y: .115, z: -.28, f: [-.022, -.298, .693], n: [-1.342, -.401, .704], e: [-.07, -.366, -1.312], sh: .519, lk: .22, ...(o.rangkul || {}) }; lurus(A, 'Left'); U.putarW(A.B.LeftShoulder, new T.Quaternion().setFromAxisAngle(V(T, [0, 0, 1]), RK.sh)); U.segar(); const q = pos('LeftArm'); tapak(T, U, 'Left', [RK.x / sk, q.y + RK.y, RK.z / sk], RK.f, RK.n, RK.e); lipat(T, U, 'Left', EMPAT, RK.lk); }
      });
      return { nama, jenis, benda: g, pasangan: jenis === 'rangkul' ? [.476, 0, 0] : null }; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
