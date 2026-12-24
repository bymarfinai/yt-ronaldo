/* Daftar aset cerita bola + cara mengujinya bersama tokoh. Dipakai pratinjau-aset.cjs (halaman putar) dan potret-aset.cjs (lembar cek).
   pose: [label, fungsi(U, V, benda) → letak benda atau kosong]; U = YTPoseUji; fokus = [x, y, z, lebar pandang] dalam meter. */
(root => { root.YTAsetBola = [
  { kunci: 'stadion-bangku-cadangan', nama: 'Bangku cadangan', kelompok: 'Stadion', fokus: [.1, 1.05, 0, 5.4],
    pose: [['Duduk', U => U.duduk({ x: -.86, y: .5, z: -.12, lantai: .14 })], ['Berdiri di depan', U => U.berdiri({ x: .43, z: 1.45 })]] },
  { kunci: 'ruangganti-loker-tim', nama: 'Loker ruang ganti', kelompok: 'Ruang ganti', fokus: [.4, 1.1, .1, 4.6],
    pose: [['Duduk', U => U.duduk({ x: 0, y: .345, z: .25 })], ['Berdiri di samping', U => U.berdiri({ x: 2.1, z: .3 })]] },
  { kunci: 'latihan-pagar-orangan', nama: 'Pagar betis latihan', kelompok: 'Latihan', fokus: [.35, .9, 0, 3.9],
    pose: [['Berdiri di samping', U => U.berdiri({ x: 1.85, z: .1 })]] },
  { kunci: 'kampung-gawang-bambu', nama: 'Gawang bambu kampung', kelompok: 'Masa kecil', fokus: [.1, .85, -.2, 4.6],
    pose: [['Berdiri di depan', U => U.berdiri({ x: -.5, z: .6 })]] },
  { kunci: 'piala-juara', nama: 'Piala juara', kelompok: 'Penghargaan', fokus: [0, .95, .05, 2.1],
    pose: [['Pegang dua tangan', (U, V) => { U.berdiri(); const p = V(0, .6, .3); for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; U.pegang(s, p.clone().add(V(t * .211, .335, 0)), V(0, 1, 0), { jari: V(-t * .25, 0, 1), siku: V(t, -.5, -.3), kuat: .7, jauh: .045 }); } return p; }],
      ['Berdiri di samping', (U, V) => { U.berdiri({ x: -.25 }); return V(.45, 0, .1); }]] },
  { kunci: 'pers-meja-latar', nama: 'Meja jumpa pers', kelompok: 'Jumpa pers', fokus: [.2, 1.1, -.5, 4.8],
    pose: [['Duduk', U => U.duduk({ x: -.6, y: .365, z: -.63 })], ['Berdiri di samping', U => U.berdiri({ x: 2.0, z: .2 })]] }
]; })(typeof window !== 'undefined' ? window : globalThis);
