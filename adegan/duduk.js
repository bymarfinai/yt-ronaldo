/* Duduk sungguhan untuk tokoh berkaki pendek: pantat menempel di dudukan, paha rebah ke depan, lutut menekuk di tepi dudukan, betis turun, punggung tegak.
     const k = YTAdegan.duduk(THREE, A, 'kursi', { dudukan: .47, pijak: 0, tepi: .21 })     // semua meter, badan menghadap +z
       tepi  = jarak tepi depan dudukan dari titik nol yang dipakai di `di` (kursi: setengah dalamnya)
       pijak = tinggi lantai di depan kaki; kalau kakinya tidak sampai, telapaknya menggantung wajar
       rok   = true untuk gaun (kain di bawah paha tertekan ke dudukan); mundur = meter lebih ke belakang (betis condongkan lewat majuKaki)
       pangku: false → tangan dibiarkan (nanti dipasang sendiri); buka = lebar paha (rad); majuKaki = betis condong ke depan (rad)
     k.pinggul = celah kulit pantat ke dudukan, k.telapak = celah sol ke pijakan (meter). Menggantikan U.duduk({ …, maju: .34 }) yang membuat orangnya seperti bersandar miring. */
(root => { const X = root.YTAdegan;
  X.duduk = (T, A, nama, { dudukan, pijak = 0, tepi = .21, buka = .16, majuKaki = .12, pangku = true, condong = 0, silang = 0, rok = false, mundur = 0 }) => { const k = A.sk, V = (x, y, z) => new T.Vector3(x, y, z), lap = {};
    A.simpan(nama, U => { U.berdiri(); const Y = dudukan / k, L = pijak / k, h = U.B.Hips, geser = (dy, dz) => { h.position.copy(h.parent.worldToLocal(U.pos('Hips').add(V(0, dy, dz)))); U.segar(); };
      const arahkan = (n, anak, d) => U.putarW(U.B[n], new T.Quaternion().setFromUnitVectors(U.pos(anak).sub(U.pos(n)).normalize(), d.clone().normalize()));
      const kaki = (paha, betis) => { for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1; arahkan(s + 'UpLeg', s + 'Leg', V(t * Math.sin(buka), -Math.sin(paha), Math.cos(paha))); arahkan(s + 'Leg', s + 'Foot', V(t * .04, -Math.cos(betis), Math.sin(betis) * (1 + t * silang)));
        const d = U.pos(s + 'ToeBase').sub(U.pos(s + 'Foot')), dat = Math.hypot(d.x, d.z); U.putarW(U.B[s + 'Foot'], new T.Quaternion().setFromUnitVectors(d.normalize(), V(t * .16 * dat, U.gantung ? -.075 : A.asliKaki, dat).normalize())); } U.segar(); };
      if (A.asliKaki === undefined) A.asliKaki = U.pos('LeftToeBase').y - U.pos('LeftFoot').y;
      U.gantung = false; let betis = majuKaki; kaki(.06, betis); geser(Y - U.rendah(/^Hips$/), 0); let sol = U.rendah(/Foot|Toe/);
      if (sol > L + .02) { U.gantung = true; kaki(.10, betis); } else for (let i = 0; i < 14 && U.rendah(/Foot|Toe/) < L; i++) { betis += .07; kaki(.06, betis); }
      // paha tidak masuk ke dudukan: naikkan pahanya sedikit, bukan pinggulnya
      const bawahPaha = () => { const z = U.pos('LeftLeg').z, z0 = U.pos('LeftUpLeg').z; return Math.min(...U.titik(/UpLeg$/).filter(q => q.z < z && q.z > z0 + (z - z0) * .45).map(q => q.y)); };
      let p = rok ? .04 : U.gantung ? .30 : .12; kaki(p, betis); for (let i = 0; i < 16 && !rok && bawahPaha() < Y - .014; i++) { p -= .04; kaki(p, betis); }
      geser(Y - .006 - U.rendah(/^(Hips)$/), 0);
      // lipatan lutut tepat di tepi dudukan
      const belakang = Math.min(...U.titik(/^(Left|Right)Leg$/).filter(q => q.y < Y - .02).map(q => q.z)); geser(0, tepi / k - belakang + .012 - mundur / k);
      if (condong) { U.B.Spine.rotateX(condong); U.segar(); }
      if (pangku) for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1, K = U.pos(s + 'Leg').lerp(U.pos(s + 'UpLeg'), .35 + .12 * t); X.tangan.tapak(T, U, s, [K.x * .9, K.y + .075, K.z], [-t * .35, -.12, .9], [0, -1, 0], [t, -.2, -.6]); X.tangan.lipat(T, U, s, ['Index', 'Middle', 'Ring', 'Pinky'], .22); U.segar(); }
      lap.pinggul = (U.rendah(/^Hips$/) - Y) * k; lap.telapak = (U.rendah(/Foot|Toe/) - L) * k; lap.paha = p; lap.lutut = U.pos('LeftLeg').y * k; lap.punggung = Math.min(...U.titik(/^(Hips|Spine)/).map(q => q.z)) * k; lap.bahu = U.pos('LeftArm').y * k; });
    return lap; };
})(typeof window !== 'undefined' ? window : globalThis);
