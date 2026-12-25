/* Daftar aset cerita bola + cara mengujinya bersama tokoh. Dipakai pratinjau-aset.cjs (halaman putar) dan potret-aset.cjs (lembar cek).
   pose: [label, fungsi(U, V, benda) → letak benda atau kosong]; U = YTPoseUji; fokus = [x, y, z, lebar pandang] dalam meter. */
(root => {
  // benda berdiri di samping tokoh; tokoh digeser ke x, z
  const samping = (x, z = 0, putar = 0) => ['Berdiri di samping', U => U.berdiri({ x, z, putar })],
    // satu tangan: gagang tegak setinggi g dari dasar benda, digenggam di titik x, y, z; poros miring = [x, y, z]
    satu = (nama, g, x = -.36, y = .86, z = .2, poros = [0, 1, 0], o = {}) => [nama, (U, V) => { U.berdiri(); const t = V(x, y, z), a = V(...poros).normalize(); U.pegang(x < 0 ? 'Right' : 'Left', t, a, { jari: V(x < 0 ? .25 : -.25, 0, 1), siku: V(x < 0 ? -1 : 1, -.6, -.4), r: .014, ...o }); if (o.balik) a.negate(); return { p: U.hasil.titik.clone().addScaledVector(a, -g), q: new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), a) }; }],
    // dua tangan di setir (jari-jari .15, pusat cx, cy, cz, condong 65°), sedikit di atas jam 9 dan jam 3
    setir = (U, V, cx, cy, cz) => { const c = Math.cos(.45), n = Math.sin(.45); for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; U.pegang(s, V(cx + t * .15 * c, cy + .136 * n, cz - .063 * n), V(-t * n, .906 * c, -.423 * c), { jari: V(-t * .3, 0, 1), siku: V(t, -.8, -.2), r: .014 }); } },
    // dua tangan: gagang tegak di x ±a setinggi g dari dasar benda; benda diletakkan di y, z
    dua = (nama, a, g, y, z, o = {}, by = 0) => [nama, (U, V) => { U.berdiri(); for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; U.pegang(s, V(t * a, y + g, z + by), V(0, 1, 0), { jari: V(-t * .25, 0, 1), siku: V(t, -.5, -.3), r: .013, ...o }); } return V(0, y, z); }],
    // menunjukkan benda tipis ke depan: telapak menghadap depan, jari di belakang benda, jempol di mukanya. x, y, z = titik jempol; benda berdiri di bawahnya sejauh g
    kartu = (nama, x, y, z, tebal = .009, g = .032, dx = 0, dz = 0) => [nama, (U, V) => { U.berdiri(); const t = V(x, y, z); U.jepit('Right', t, V(0, 0, 1), { tebal, siku: V(-1, -.7, -.2) }); return V(x + dx, y - g, z + dz); }];
root.YTAsetBola = [
  { kunci: 'stadion-bangku-cadangan', nama: 'Bangku cadangan', kelompok: 'Lapangan', fokus: [.1, 1.05, 0, 5.4],
    pose: [['Duduk', U => U.duduk({ x: -.86, y: .5, z: -.12, lantai: .14 })], ['Berdiri di depan', U => U.berdiri({ x: .43, z: 1.45 })]] },
  { kunci: 'ruangganti-loker-tim', nama: 'Loker ruang ganti', kelompok: 'Ruang ganti', fokus: [.4, 1.1, .1, 4.6],
    pose: [['Duduk', U => U.duduk({ x: 0, y: .345, z: .25 })], ['Berdiri di samping', U => U.berdiri({ x: 2.1, z: .3 })]] },
  { kunci: 'latihan-pagar-orangan', nama: 'Pagar betis latihan', kelompok: 'Latihan', fokus: [.35, .9, 0, 3.9],
    pose: [['Berdiri di samping', U => U.berdiri({ x: 1.85, z: .1 })]] },
  { kunci: 'kampung-gawang-bambu', nama: 'Gawang bambu kampung', kelompok: 'Masa kecil', fokus: [.1, .85, -.2, 4.6],
    pose: [['Berdiri di depan', U => U.berdiri({ x: -.5, z: .6 })]] },
  { kunci: 'piala-juara', nama: 'Piala juara', kelompok: 'Penghargaan', fokus: [0, .95, .05, 2.1],
    pose: [['Pegang dua tangan', (U, V) => { U.berdiri(); const p = V(0, .6, .3); for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; U.pegang(s, p.clone().add(V(t * .211, .335, 0)), V(0, 1, 0), { jari: V(-t * .25, 0, 1), siku: V(t, -.5, -.3), r: .013 }); } return p; }],
      ['Berdiri di samping', (U, V) => { U.berdiri({ x: -.25 }); return V(.45, 0, .1); }]] },
  { kunci: 'pers-meja-latar', nama: 'Meja jumpa pers', kelompok: 'Jumpa pers', fokus: [.2, 1.1, -.5, 4.8],
    pose: [['Duduk', U => U.duduk({ x: -.6, y: .365, z: -.63 })], ['Berdiri di samping', U => U.berdiri({ x: 2.0, z: .2 })]] },
  /* lapangan dan latihan */
  { kunci: 'lapangan-bendera-sudut', nama: 'Bendera sudut', kelompok: 'Lapangan', fokus: [.35, .85, 0, 2.8], pose: [samping(-.6)] },
  { kunci: 'latihan-piringan', nama: 'Piringan latihan', kelompok: 'Latihan', fokus: [.4, .75, 0, 3], pose: [samping(1.05)] },
  { kunci: 'latihan-tangga', nama: 'Tangga kelincahan', kelompok: 'Latihan', fokus: [.2, .7, 0, 4.2], pose: [['Berdiri di petak', U => U.berdiri({ z: -1.32 })], samping(.9, .3)] },
  { kunci: 'latihan-rintangan', nama: 'Rintangan lompat', kelompok: 'Latihan', fokus: [.4, .75, 0, 3.4], pose: [samping(1.05)] },
  { kunci: 'latihan-jaring-bola', nama: 'Jaring bola', kelompok: 'Latihan', fokus: [.4, .85, 0, 2.6], pose: [samping(.85)] },
  { kunci: 'latihan-bangku-beban', nama: 'Bangku angkat beban', kelompok: 'Latihan', fokus: [.4, .85, 0, 3.4], pose: [['Duduk', U => U.duduk({ y: .378, z: .46 })], samping(1.4)] },
  { kunci: 'latihan-treadmill', nama: 'Treadmill', kelompok: 'Latihan', fokus: [.2, 1, 0, 3], pose: [['Berdiri di atasnya', U => { U.berdiri({ z: -.12 }); U.G.position.y = .168; U.segar(); }], samping(1.05)] },
  { kunci: 'ruangganti-keranjang-baju', nama: 'Keranjang baju kotor', kelompok: 'Ruang ganti', fokus: [.4, .85, 0, 2.6], pose: [samping(.95)] },
  /* kampung */
  { kunci: 'kampung-bola-plastik', nama: 'Bola plastik', kelompok: 'Masa kecil', fokus: [.2, .85, 0, 2.4], pose: [samping(.55)] },
  { kunci: 'kampung-bola-tambalan', nama: 'Bola tambalan', kelompok: 'Masa kecil', fokus: [.2, .85, 0, 2.4], pose: [samping(.55)] },
  { kunci: 'kampung-rumah', nama: 'Rumah kampung', kelompok: 'Masa kecil', fokus: [0, 1.6, .3, 8], pose: [['Berdiri di halaman', U => U.berdiri({ x: 1.2, z: 3.6 })], ['Berdiri di teras', U => { U.berdiri({ x: -.6, z: 2.1 }); U.G.position.y = .18; U.segar(); }]] },
  { kunci: 'kampung-warung', nama: 'Warung', kelompok: 'Masa kecil', fokus: [.2, 1.25, .2, 4.8], pose: [['Jaga warung', U => { U.berdiri({ x: .1, z: -.05 }); U.G.position.y = .08; U.segar(); }], ['Duduk di bangku', U => U.duduk({ x: -.2, y: .36, z: 1.27 })], samping(1.95, .6)] },
  { kunci: 'kampung-tembok-gang', nama: 'Tembok gang bergambar gawang', kelompok: 'Masa kecil', fokus: [0, 1.1, .2, 5], pose: [['Berdiri di depan', U => U.berdiri({ x: .1, z: .8 })]] },
  { kunci: 'kampung-jemuran', nama: 'Jemuran', kelompok: 'Masa kecil', fokus: [.2, .95, 0, 4.4], pose: [['Berdiri di samping', U => U.berdiri({ x: 1.95, z: .5 })]] },
  { kunci: 'kampung-sepeda', nama: 'Sepeda anak', kelompok: 'Masa kecil', fokus: [.4, .85, 0, 2.6], pose: [samping(.85)] },
  { kunci: 'kampung-pohon-kelapa', nama: 'Pohon kelapa', kelompok: 'Masa kecil', fokus: [.6, 2.3, 0, 6.5], pose: [samping(-.9, .3)] },
  { kunci: 'kampung-pohon-pisang', nama: 'Pohon pisang', kelompok: 'Masa kecil', fokus: [.3, 1.3, 0, 4.2], pose: [samping(1.1, .6)] },
  { kunci: 'kampung-pagar-bambu', nama: 'Pagar bambu', kelompok: 'Masa kecil', fokus: [.3, .85, 0, 4], pose: [samping(1.85), ['Berdiri di belakang', U => U.berdiri({ x: 0, z: -.5 })]] },
  { kunci: 'kampung-tv-tabung', nama: 'TV tabung', kelompok: 'Masa kecil', fokus: [.4, .9, 0, 2.9], pose: [samping(1.1)] },
  /* piala dan penghargaan */
  { kunci: 'piala-bola-emas', nama: 'Bola emas', kelompok: 'Penghargaan', fokus: [0, .95, .05, 2.1], pose: [satu('Pegang', .14, -.36, .86, .16, [0, 1, 0], { r: .016 }), samping(.45)] },
  { kunci: 'piala-sepatu-emas', nama: 'Sepatu emas', kelompok: 'Penghargaan', fokus: [0, .95, .05, 2.1], pose: [satu('Pegang', .14, -.36, .86, .16, [0, 1, 0], { r: .016 }), samping(.45)] },
  { kunci: 'piala-medali-leher', nama: 'Medali di leher', kelompok: 'Penghargaan', fokus: [0, .95, .05, 2.1], pose: [['Dipakai', U => U.berdiri()]] },
  { kunci: 'piala-medali', nama: 'Medali di gantungan', kelompok: 'Penghargaan', fokus: [.2, .8, 0, 2.3], pose: [samping(.6)] },
  { kunci: 'piala-panggung-juara', nama: 'Panggung juara', kelompok: 'Penghargaan', fokus: [0, 1.05, 0, 4.6], pose: [['Juara satu', U => { U.berdiri(); U.G.position.y = .568; U.segar(); }], ['Juara dua', U => { U.berdiri({ x: -1.02 }); U.G.position.y = .428; U.segar(); }]] },
  { kunci: 'piala-meriam-kertas', nama: 'Meriam kertas warna-warni', kelompok: 'Penghargaan', fokus: [.2, .75, 0, 3.6], pose: [samping(1, -.3)] },
  /* perlengkapan orang */
  { kunci: 'orang-sepatu-bola', nama: 'Sepatu bola', kelompok: 'Perlengkapan', fokus: [.15, .8, 0, 2.3], pose: [samping(.6)] },
  { kunci: 'orang-sarung-tangan', nama: 'Sarung tangan kiper', kelompok: 'Perlengkapan', fokus: [.15, .8, 0, 2.3], pose: [samping(.7)] },
  { kunci: 'orang-ban-kapten', nama: 'Ban kapten', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [['Dipakai', (U, V) => { U.berdiri(); const a = U.pos('LeftArm'), b = U.pos('LeftForeArm'), d = a.clone().sub(b).normalize(), t = a.clone().lerp(b, .56).add(V(.008, .004, 0)); return { p: t.addScaledVector(d, -.038), q: new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d) }; }]] },
  { kunci: 'orang-peluit', nama: 'Peluit', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [satu('Pegang talinya', .36, -.36, .86, .16, [0, 1, 0], { r: .012 })] },
  { kunci: 'orang-kartu-kuning', nama: 'Kartu kuning', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [kartu('Angkat kartu', -.42, 1.33, .06)] },
  { kunci: 'orang-kartu-merah', nama: 'Kartu merah', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [kartu('Angkat kartu', -.42, 1.33, .06)] },
  { kunci: 'orang-bendera-garis', nama: 'Bendera hakim garis', kelompok: 'Perlengkapan', fokus: [0, 1, .05, 2.4], pose: [satu('Angkat', .085, .4, 1.2, .1, [.15, 1, 0], { r: .017 })] },
  { kunci: 'orang-papan-pergantian', nama: 'Papan pergantian', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [dua('Pegang dua tangan', .292, .22, .72, .22), samping(.75)] },
  { kunci: 'orang-papan-jepit', nama: 'Papan jepit pelatih', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [kartu('Tunjukkan', -.27, .98, .2, .016, .032, .03)] },
  { kunci: 'orang-tas-medis', nama: 'Tas medis', kelompok: 'Perlengkapan', fokus: [.1, .85, 0, 2.4], pose: [['Bawa', (U, V) => { U.berdiri(); const t = V(-.375, .69, .02); U.pegang('Right', t, V(0, 0, 1), { jari: V(-.35, -1, .05), siku: V(-1, 0, -.6), r: .014 }); return { p: t.clone().add(V(0, -.415, 0)), q: new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -Math.PI / 2) }; }], samping(.75)] },
  { kunci: 'orang-botol-minum', nama: 'Botol minum', kelompok: 'Perlengkapan', fokus: [0, .95, .05, 2.1], pose: [satu('Pegang', .108, -.36, .92, .2, [0, 1, 0], { r: .035 }), samping(.45)] },
  /* pers */
  { kunci: 'pers-kamera-tv', nama: 'Kamera TV', kelompok: 'Jumpa pers', fokus: [.1, .9, -.2, 3.2], pose: [['Operator', (U, V) => { U.berdiri({ z: -.82 }); for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; U.pegang(s, V(t * .23, .93, -.5), V(0, 1, 0), { jari: V(-t * .25, 0, 1), siku: V(t, -.5, -.3), r: .016 }); } }], samping(.95)] },
  { kunci: 'pers-kamera-wartawan', nama: 'Kamera wartawan', kelompok: 'Jumpa pers', fokus: [0, .95, .1, 2.1], pose: [dua('Memotret', .185, .09, .98, .3, {}, -.03), samping(.6)] },
  { kunci: 'pers-mikrofon', nama: 'Mikrofon genggam', kelompok: 'Jumpa pers', fokus: [0, .95, .05, 2.1], pose: [satu('Pegang', .08, -.24, 1, .22, [.12, 1, -.12], { r: .017 })] },
  { kunci: 'pers-meja-komentator', nama: 'Meja komentator', kelompok: 'Jumpa pers', fokus: [.2, .95, -.2, 4], pose: [['Duduk', U => U.duduk({ x: -.55, y: .365, z: -.69 })], samping(1.75)] },
  /* penonton */
  { kunci: 'penonton-bendera', nama: 'Bendera penonton', kelompok: 'Penonton', fokus: [.4, 1.25, 0, 3.6], pose: [satu('Kibarkan', .72, .38, .88, .19)] },
  { kunci: 'penonton-syal', nama: 'Syal', kelompok: 'Penonton', fokus: [0, .95, .05, 2.1], pose: [['Bentangkan', (U, V) => { U.berdiri(); const y = 1.1, z = .24; for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; U.pegang(s, V(t * .32, y, z), V(-t, 0, 0), { jari: V(0, .15, 1), siku: V(t, -.8, -.2), r: .014, tirai: true }); } return V(0, y - .22, z); }]] },
  { kunci: 'penonton-terompet', nama: 'Terompet', kelompok: 'Penonton', fokus: [0, .95, .05, 2.2], pose: [satu('Pegang', .47, -.36, .95, .18, [-.1, .8, .5], { r: .018, balik: 1 }), samping(.55)] },
  { kunci: 'penonton-drum', nama: 'Drum', kelompok: 'Penonton', fokus: [.1, .85, 0, 2.7], pose: [['Berdiri di belakang', U => U.berdiri({ z: -.62 })], samping(.9)] },
  { kunci: 'penonton-spanduk', nama: 'Spanduk kosong', kelompok: 'Penonton', fokus: [.1, .95, 0, 4], pose: [['Pegang satu ujung', (U, V) => { U.berdiri(); const t = V(-.36, .88, .2); U.pegang('Right', t, V(0, 1, 0), { jari: V(.25, 0, 1), siku: V(-1, -.6, -.4), r: .014 }); const h = U.hasil.titik; return V(h.x - 1.35, 0, h.z); }]] },
  { kunci: 'penonton-pagar-pembatas', nama: 'Pagar pembatas', kelompok: 'Penonton', fokus: [.2, .85, 0, 3.6], pose: [['Berdiri di belakang', U => U.berdiri({ z: -.55 })], samping(1.6)] },
  /* benda cerita */
  { kunci: 'cerita-hp', nama: 'HP', kelompok: 'Benda cerita', fokus: [0, .95, .05, 2.1], pose: [kartu('Tunjukkan', -.4, 1.1, .16, .022, .03, .02)] },
  { kunci: 'cerita-kontrak', nama: 'Kontrak dan pulpen', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.3], pose: [samping(.75)] },
  { kunci: 'cerita-pulpen', nama: 'Pulpen', kelompok: 'Benda cerita', fokus: [0, .95, .05, 2.1], pose: [satu('Pegang', .06, -.34, .92, .22, [0, 1, 0], { r: .012 })] },
  { kunci: 'cerita-foto-keluarga-ronaldo', nama: 'Foto keluarga Ronaldo', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.3], pose: [samping(.65)] },
  { kunci: 'cerita-foto-keluarga', nama: 'Foto keluarga (Indonesia)', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.3], pose: [samping(.65)] },
  { kunci: 'cerita-surat', nama: 'Surat', kelompok: 'Benda cerita', fokus: [0, .95, .05, 2.1], pose: [kartu('Tunjukkan', -.4, 1.02, .16, .014, .03, .06, -.0025)] },
  { kunci: 'cerita-uang', nama: 'Uang', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.3], pose: [samping(.7)] },
  { kunci: 'cerita-kalender', nama: 'Kalender dinding', kelompok: 'Benda cerita', fokus: [0, .95, .05, 2.1], pose: [kartu('Tunjukkan', -.34, 1.0, .15, .024, .06, .06, -.0105)] },
  { kunci: 'cerita-kruk', nama: 'Kruk', kelompok: 'Benda cerita', fokus: [0, .85, .05, 2.3], pose: [['Dipakai', (U, V) => { U.berdiri(); const t = V(-.3, .64, .03); U.pegang('Right', t, V(0, 0, 1), { jari: V(-.08, -1, 0), siku: V(-1, 0, -.35), r: .0145 }); const g = U.hasil.titik, e = U.pos('RightForeArm').lerp(U.pos('RightHand'), .55), d = V(e.x, e.y, e.z).sub(g).setZ(-.012).normalize(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d); return { p: g.clone().addScaledVector(d, -.645), q }; }]] },
  { kunci: 'cerita-perban', nama: 'Gulungan perban', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.3], pose: [samping(.55)] },
  { kunci: 'cerita-dus-sepatu', nama: 'Dus sepatu', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.4], pose: [samping(-.6)] },
  { kunci: 'cerita-ransel', nama: 'Ransel', kelompok: 'Benda cerita', fokus: [.25, .8, 0, 2.3], pose: [samping(.65)] },
  { kunci: 'cerita-ransel-pakai', nama: 'Ransel dipakai', kelompok: 'Benda cerita', fokus: [0, .95, .05, 2.1], pose: [['Dipakai', U => U.berdiri()]] },
  /* kendaraan */
  { kunci: 'kendaraan-mobil', nama: 'Mobil pemain', kelompok: 'Kendaraan', fokus: [.2, .85, 0, 5.4], pose: [['Menyetir', (U, V) => { U.duduk({ x: -.36, y: .56, z: -.46, lantai: .3, tangan: false }); setir(U, V, -.36, .93, -.1); }], samping(1.45, .5)] },
  { kunci: 'kendaraan-bus', nama: 'Bus tim', kelompok: 'Kendaraan', fokus: [.4, 1.5, 0, 10.5], pose: [['Berdiri di pintu', U => U.berdiri({ x: 2, z: 3.5, putar: .5 })], ['Duduk di dalam', U => U.duduk({ x: .86, y: 1.065, z: .72, lantai: .715 })]] },
  { kunci: 'kendaraan-ambulans', nama: 'Ambulans', kelompok: 'Kendaraan', fokus: [.3, 1.2, 0, 6.6], pose: [samping(1.6, 1.4)] },
  { kunci: 'kendaraan-mobil-golf', nama: 'Mobil golf cedera', kelompok: 'Kendaraan', fokus: [.2, 1.05, -.3, 5.2], pose: [['Menyetir', (U, V) => { U.duduk({ x: -.3, y: .61, z: 0, lantai: .35, tangan: false }); setir(U, V, -.3, .97, .37); }], samping(1.35, .9)] },
  { kunci: 'kendaraan-pesawat', nama: 'Pesawat', kelompok: 'Kendaraan', fokus: [0, 2.3, 0, 16], pose: [samping(2.6, 5)] },
  { kunci: 'kendaraan-tangga-pesawat', nama: 'Tangga pesawat', kelompok: 'Kendaraan', fokus: [.2, 1.6, 0, 5.4], pose: [['Di atas', U => { U.berdiri({ z: -1.15 }); U.G.position.y = 1.612; U.segar(); }], samping(1.3, 1.2)] }
]; })(typeof window !== 'undefined' ? window : globalThis);
