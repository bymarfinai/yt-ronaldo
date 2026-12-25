/* Muka hidup untuk tokoh pahatan Tripo yang alis, bola mata, dan mulutnya sudah dipisah dari kepala.
   GLB-nya punya mesh "muka" (lapisan transparan mengikuti bentuk wajah) dengan data ukuran di extras.muka.
     const F = YTMukaPahat.pasang(THREE, gltf.scene);  F.pose(detik, { expr: 'grin', talk: 0..1, look: [x, y] });
   Satuan angka: piksel peta muka 1000 × 1000 (0,0 = kiri atas dari depan). Tiap ekspresi kumpulan angka, jadi perpindahannya halus. */
(root => {
  // bi, bm, bo alis naik (+) di ujung dalam, tengah, luar · ka alis kanan ikut naik · lid kelopak atas 0..1 · miring kelopak (+ ujung dalam turun)
  // lb kelopak bawah · tutup mata terpejam 0..1 · lk lengkung mata terpejam (+1 ∩ tertawa) · ps besar bola mata
  // w setengah lebar mulut · s sudut mulut · a, b tengah bibir atas & bawah (y) · g tinggi gigi atas 0..1 · k gigi terkatup · l lidah · sk miring ke kanan
  const N = { bi: 24, bm: 5, bo: -2, ka: 0, lid: .1, miring: 0, lb: 0, tutup: 0, lk: 0, ps: 1, w: 112, s: 690, a: 703, b: 704, g: 0, k: 0, l: 0, sk: 0 };
  const MUKA = {
    neutral: {}, senyum: { bi: 26, bm: 9, lb: .06, w: 142, s: 672, a: 712, b: 713 },
    grin: { bi: 24, bm: 12, bo: 4, lb: .1, w: 188, s: 645, a: 664, b: 766, g: 1 },
    smirk: { bi: 8, bm: 4, ka: 26, lid: .22, w: 132, s: 684, a: 706, b: 707, sk: 24 },
    stern: { bi: 0, bm: 0, bo: 2, lid: .2, miring: 16, w: 100, s: 706, a: 695, b: 696 },
    tegang: { bi: -10, bm: -4, bo: 6, lid: .22, miring: 22, lb: .14, w: 138, s: 694, a: 668, b: 734, g: 1, k: 1 },
    teriak: { bi: -12, bm: -2, bo: 10, lid: .14, miring: 20, lb: .1, w: 128, s: 686, a: 640, b: 818, g: .2, l: 1 },
    gol: { bi: 26, bm: 26, bo: 14, lid: 0, w: 168, s: 654, a: 646, b: 826, g: .24, l: 1 },
    tawa: { bi: 30, bm: 22, bo: 8, tutup: 1, lk: 1, w: 186, s: 644, a: 656, b: 812, g: .3, l: 1 },
    shock: { bi: 46, bm: 44, bo: 34, lid: -.05, ps: .8, w: 58, s: 716, a: 652, b: 790, g: 0, l: .4 },
    worried: { bi: 66, bm: 22, bo: -18, lid: .06, miring: -12, ps: .92, w: 96, s: 716, a: 692, b: 712, g: 1, k: 1 },
    sad: { bi: 64, bm: 14, bo: -26, lid: .3, miring: -22, w: 96, s: 726, a: 699, b: 700 },
    tangis: { bi: 68, bm: 14, bo: -28, tutup: 1, lk: -1, w: 128, s: 742, a: 672, b: 768, g: .24, l: .8 },
    sakit: { bi: -14, bm: -8, bo: 2, tutup: 1, lk: .25, w: 148, s: 702, a: 672, b: 734, g: 1, k: 1 },
    deadpan: { bi: 10, bm: -4, bo: -4, lid: .46, w: 96, s: 699, a: 699, b: 700 },
  };
  MUKA.takut = { ...MUKA.worried, ps: .8, bm: 26, w: 108, b: 724 }; MUKA.mikir = { ...MUKA.smirk, sk: 8, ka: 34, bi: 2 };
  for (const k in MUKA) MUKA[k] = { ...N, ...MUKA[k] };
  const TINTA = '#2b1a16', ALIS = 0x2a2321;

  function pasang(T, scene) {
    let M; scene.traverse(o => { if (o.name === 'muka' && o.isSkinnedMesh) M = o; });
    const D = M.userData.muka, [x0, x1, y0, y1] = D.kotak, SK = 1.024, cv = document.createElement('canvas'); cv.width = cv.height = 1024;
    const g = cv.getContext('2d'), tx = new T.CanvasTexture(cv); tx.flipY = false; tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
    M.material = new T.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, roughness: .8, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); M.renderOrder = 2; M.frustumCulled = false;
    const kulit = `rgb(${D.kulit})`, lipat = `rgb(${D.kulit.map(v => Math.round(v * .72))})`, lipatB = D.lipat ? `rgb(${D.lipat})` : lipat;

    // alis: dua benda 3D yang menempel di permukaan dahi, bentuknya dihitung ulang saat ekspresi berubah
    const iK = M.skeleton.bones.findIndex(b => /Head$/.test(b.name)), kepala = M.skeleton.bones[iK], ikat = M.skeleton.boneInverses[iK].clone().multiply(M.bindMatrix), BR = 9;
    const Z = (x, y) => { const [lx, ly, oy] = D.langkah, X = Math.min(Math.max(x / lx, 0), D.z[0].length - 1.001), Y = Math.min(Math.max((y - oy) / ly, 0), D.z.length - 1.001), i = X | 0, j = Y | 0, u = X - i, v = Y - j; return (D.z[j][i] * (1 - u) + D.z[j][i + 1] * u) * (1 - v) + (D.z[j + 1][i] * (1 - u) + D.z[j + 1][i + 1] * u) * v; };
    const alis = D.alis.map(kol => { const n = kol.length, ge = new T.BufferGeometry(), ix = []; ge.setAttribute('position', new T.BufferAttribute(new Float32Array(n * BR * 3), 3));
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < BR - 1; j++) { const a = i * BR + j, b = a + 1, c = a + BR, d = c + 1; ix.push(a, b, c, b, d, c); } ge.setIndex(ix);
      const m = new T.Mesh(ge, new T.MeshStandardMaterial({ color: D.warnaAlis ?? ALIS, roughness: .85, metalness: 0, side: T.DoubleSide })); m.matrixAutoUpdate = false; m.matrix.copy(ikat); m.frustumCulled = false; kepala.add(m); return { kol, ge, m }; });
    const bentukAlis = p => alis.forEach(({ kol, ge }, s) => { const n = kol.length, P = ge.attributes.position, xa = kol[0][0], xb = kol[n - 1][0], ek = s ? p.ka : 0, i_ = p.bi + ek * .6, m_ = p.bm + ek, o_ = p.bo + ek * .8;
      kol.forEach(([x, ta, ba], i) => { const e = (x - xa) / (xb - xa), u = s ? e : 1 - e, q = i_ * (1 - u) * (1 - 2 * u) + m_ * 4 * u * (1 - u) + o_ * u * (2 * u - 1), ujung = Math.sqrt(Math.max(0, 1 - (2 * e - 1) ** 8));
        for (let j = 0; j < BR; j++) { const v = (1 - Math.cos(Math.PI * j / (BR - 1))) / 2, y = ta + (ba - ta) * v - q, t = Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 2)) * ujung; const X = x + (s ? -1 : 1) * Math.max(0, q) * .75 * u ** 3; P.setXYZ(i * BR + j, x0 + X / 1000 * (x1 - x0), y1 - y / 1000 * (y1 - y0), Z(X, y) + .0004 + .0025 * u ** 6 + .0085 * t); } });
      P.needsUpdate = true; ge.computeVertexNormals(); });

    const mata = (p, i, lx, ly, kedip) => { const [cx, cy, R] = D.mata[i], [px, py, pr] = D.pupil[i], d = i ? -1 : 1; g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); const pt = g.createRadialGradient(cx, cy - 10, R * .4, cx, cy, R); pt.addColorStop(0, '#f3f0ec'); pt.addColorStop(1, '#dcd5cf'); g.fillStyle = pt; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const X = px + lx * 26, Y = py + ly * 20, r = pr * p.ps; g.fillStyle = '#241c1b'; g.beginPath(); g.ellipse(X, Y, r, r * 1.04, 0, 0, 7); g.fill(); g.strokeStyle = '#4a2f22'; g.lineWidth = 9; g.beginPath(); g.ellipse(X, Y, r - 9, r * 1.04 - 9, 0, 0, 7); g.stroke();
      if (D.iris) { g.fillStyle = D.iris; g.beginPath(); g.ellipse(X, Y, r - 9, r * 1.04 - 9, 0, 0, 7); g.fill(); g.fillStyle = '#241c1b'; g.beginPath(); g.arc(X, Y, r * .56, 0, 7); g.fill(); }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X + 15, Y - 30, 19 * p.ps, 0, 7); g.fill(); g.restore(); g.strokeStyle = TINTA; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      const tutup = Math.max(p.tutup, kedip), L = p.lid + (1 - p.lid) * tutup, m = p.miring * (1 - tutup) * d, lk = p.tutup * p.lk, kaki = R + 6;
      const garis = (yy, len, ta) => { g.moveTo(cx - kaki, yy - m + ta); g.quadraticCurveTo(cx, yy + len, cx + kaki, yy + m + ta); };
      if (L > .02) { const yy = cy - R + 2 * R * (L * .94 - .02) - tutup * R * .5, len = 26 - 26 * tutup + tutup * (lk > 0 ? -95 * lk : lk < 0 ? 60 * -lk : 34), ta = -10 + tutup * 14 * lk; g.save(); g.beginPath(); g.arc(cx, cy, R + 7, 0, 7); g.clip();
        g.fillStyle = kulit; g.beginPath(); if (tutup > .6) g.rect(cx - 200, cy - 200, 400, 400); else { garis(yy, len, ta); g.lineTo(cx + 200, cy - 200); g.lineTo(cx - 200, cy - 200); } g.fill();
        g.lineCap = 'round'; g.strokeStyle = TINTA; g.lineWidth = 12 + 3 * tutup; g.beginPath(); garis(yy, len, ta); g.stroke(); g.restore();
        if (tutup < .5 && !D.grin) { g.strokeStyle = lipat; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R + 6, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); } }
      if (p.lb > .02 && tutup < .5) { const yy = cy + R - 2 * R * p.lb; g.save(); g.beginPath(); g.arc(cx, cy, R + 6, 0, 7); g.clip(); g.fillStyle = kulit; g.beginPath(); g.moveTo(cx - 200, yy + 24); g.quadraticCurveTo(cx, yy - 22, cx + 200, yy + 24); g.lineTo(cx + 200, cy + 200); g.lineTo(cx - 200, cy + 200); g.fill(); g.strokeStyle = TINTA; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 200, yy + 24); g.quadraticCurveTo(cx, yy - 22, cx + 200, yy + 24); g.stroke(); g.restore(); } };

    const mulut = (p, talk) => { const cx = (D.tengah || 500) + p.sk * .5, a = p.a - talk * 10 * (1 - p.g), b = Math.max(a, p.b + talk * 74 * (p.b - p.a > 40 ? .45 : 1)), w = p.w * (1 - talk * .16), xl = cx - w, xr = cx + w, sl = p.s + p.sk * .45, sr = p.s - p.sk, tm = (sl + sr) / 2, buka = b - a;
      const atas = () => g.bezierCurveTo(xl + w * .5, a + (a - tm) / 3, xr - w * .5, a + (a - tm) / 3, xr, sr), bawah = q => g.bezierCurveTo(xr - w * .28, q + (q - tm) / 3, xl + w * .28, q + (q - tm) / 3, xl, sl); g.lineJoin = g.lineCap = 'round';
      if (D.bibir && D.bibir.tebal > .05) { const q = D.bibir.tebal, ww = w * .16; g.save(); g.strokeStyle = g.fillStyle = D.bibir.warna; g.beginPath();   // bibir berwarna di belakang garis mulut, ikut gerak mulut
        if (buka > 6) { g.lineWidth = 8 + 44 * q; g.moveTo(xl, sl); atas(); bawah(b); g.closePath(); g.stroke(); }
        else { const t1 = 34 * q, t2 = 50 * q; g.moveTo(xl + ww, sl); g.bezierCurveTo(xl + w * .55, a - t1 * 1.5, cx - w * .12, a - t1 * 1.4, cx, a - t1); g.bezierCurveTo(cx + w * .12, a - t1 * 1.4, xr - w * .55, a - t1 * 1.5, xr - ww, sr); g.bezierCurveTo(xr - w * .5, a + t2 * 1.25, xl + w * .5, a + t2 * 1.25, xl + ww, sl); g.fill(); } g.restore(); }
      if (buka > 6) { g.save(); g.beginPath(); g.moveTo(xl, sl); atas(); bawah(b); g.closePath(); g.fillStyle = '#4b1512'; g.fill(); g.clip();
        if (p.l > .05) { g.fillStyle = '#d4645a'; g.beginPath(); g.ellipse(cx, b + 8, w * .62, buka * .36 * p.l, 0, 0, 7); g.fill(); }
        const gg = Math.max(p.g, Math.min(.28, talk * .5)); if (gg > .03) { g.fillStyle = '#f4f1ec'; g.beginPath(); if (gg > .92) g.rect(cx - 300, a - 120, 600, 400); else { const q = buka * gg; g.moveTo(xl, sl - 60); g.lineTo(xl, sl + q * .5); g.bezierCurveTo(xl + w * .5, a + (a - tm) / 3 + q, xr - w * .5, a + (a - tm) / 3 + q, xr, sr + q * .5); g.lineTo(xr, sr - 60); } g.fill();
          g.fillStyle = 'rgba(90,60,50,.16)'; g.beginPath(); g.moveTo(xl, sl); atas(); g.lineTo(xr, sr + 9); g.bezierCurveTo(xr - w * .5, a + (a - tm) / 3 + 13, xl + w * .5, a + (a - tm) / 3 + 13, xl, sl + 9); g.fill(); }
        if (D.grin && p.g > .9 && p.k < .1) for (const d of [-1, 1]) { const X = d < 0 ? xl : xr, Y = d < 0 ? sl : sr; g.fillStyle = '#3d1a17'; g.beginPath(); g.moveTo(X + d * 9, Y - 30); g.lineTo(X - d * w * .10, a - 20); g.quadraticCurveTo(X - d * w * .13, a + buka * .3, X - d * w * .32, b + 12); g.lineTo(X + d * 9, b + 20); g.fill(); }   // sudut mulut gelap
        if (p.k > .4) { g.strokeStyle = 'rgba(80,45,38,.6)'; g.lineWidth = 4; const q = (a + b) / 2; g.beginPath(); g.moveTo(xl, (sl + q) / 2); g.quadraticCurveTo(cx, q + (q - tm) * .4, xr, (sr + q) / 2); g.stroke(); g.lineWidth = 3; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * w * .25, a - 30); g.lineTo(cx + i * w * .25, b + 30); g.stroke(); } }
        g.restore(); g.strokeStyle = TINTA; g.lineWidth = 8; g.beginPath(); g.moveTo(xl, sl); atas(); bawah(b); g.closePath(); g.stroke(); }
      else { g.strokeStyle = TINTA; g.lineWidth = 11; g.beginPath(); g.moveTo(xl, sl); atas(); g.stroke(); }
      g.strokeStyle = lipatB; g.lineWidth = 6; if (buka < 90 && !D.grin) { g.beginPath(); g.moveTo(cx - 40, b + 40); g.quadraticCurveTo(cx, b + 48, cx + 40, b + 40); g.stroke(); } };   // bayang di bawah bibir

    const RAUT = !D.grin ? MUKA : Object.fromEntries(Object.entries(MUKA).map(([k, v]) => [k, k === 'grin' ? { ...v, ...D.grin } : { ...v, s: v.s + D.geser, a: v.a + D.geser, b: v.b + D.geser }]));   // muka dari gambar acuan: letak mulut sendiri
    let kini = { ...RAUT.neutral }, lalu = null, sidik = '';
    const pose = (t, o = {}) => { const tj = RAUT[o.expr] || RAUT.neutral, dt = lalu === null || o.langsung ? 9 : Math.min(.1, Math.max(0, t - lalu)), k = 1 - Math.exp(-dt * 11); lalu = t; for (const q in kini) kini[q] += (tj[q] - kini[q]) * k;
      const f = t % 3.7, kd = o.langsung ? 0 : Math.max(0, 1 - Math.abs(f - 3.2) / .09), talk = o.talk || 0, [lx, ly] = o.look || [0, 0], s = JSON.stringify([Object.values(kini).map(v => +v.toFixed(2)), +kd.toFixed(2), +talk.toFixed(2), +lx.toFixed(2), +ly.toFixed(2)]); if (s === sidik) return; sidik = s;
      g.setTransform(SK, 0, 0, SK, 0, 0); g.clearRect(0, 0, 1000, 1000); mata(kini, 0, lx, ly, kd); mata(kini, 1, lx, ly, kd); mulut(kini, talk); tx.needsUpdate = true; bentukAlis(kini); };
    pose(0, { langsung: true }); return { pose, mesh: M, alis };
  }
  root.YTMukaPahat = { MUKA, pasang };
})(typeof window !== 'undefined' ? window : globalThis);
