/* Pose tetap untuk menguji aset bersama tokoh pahatan (bola/tokoh/*.glb): berdiri, duduk, memegang benda dua tangan atau satu tangan.
   Hanya untuk potret dan halaman pratinjau aset, bukan gerak episode. Ukuran meter, tokoh menghadap +z.
     const U = YTPoseUji(THREE, gltf.scene);          // tokoh diperbesar ke 1,75 m
     U.duduk({ x, y, z, putar });                     // y = tinggi muka dudukan
     U.pegang('Left', titik, poros, { siku, r })      // genggam gagang setebal r di `titik` yang memanjang ke arah `poros` (sisi telunjuk): gagang menempel di telapak,
                                                      // tiap ruas jari menutup sampai menyentuh, jempol mengunci dari depan. Tanpa r = kepalan longgar lama (tangan di paha)
     U.jepit('Right', titik, hadap, { jari, tebal })  // jepit benda tipis: jari rata di belakangnya, jempol di depannya; `hadap` = arah telapak = arah muka benda
     tirai: true untuk kain yang menggantung dari gagang ke arah telapak: jari di depan kain, jempol di belakangnya.
     U.hasil.titik = titik genggam yang benar-benar tercapai; letakkan benda di sana
     keduanya mengembalikan sisa jarak tangan ke titik; lebih dari ±3 mm = tangannya tidak sampai (dicatat di U.hasil.sisa) */
(root => { root.YTPoseUji = (T, scene) => {
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion(), B = {}, awal = {}, G = new T.Group();
  scene.scale.setScalar(1.75); G.add(scene);
  scene.traverse(o => { if (o.isBone) { B[o.name.replace(/^mixamorig:?/, '')] = o; awal[o.name] = [o.position.clone(), o.quaternion.clone()]; } if (o.isMesh) { o.frustumCulled = false; o.material.metalness = 0; o.material.roughness = .8; o.castShadow = o.receiveShadow = true; } });
  const segar = () => G.updateMatrixWorld(true), pos = n => B[n].getWorldPosition(V()), wq = b => b.getWorldQuaternion(Q());
  const putarW = (b, q) => { b.quaternion.copy(wq(b.parent).invert().multiply(q.multiply(wq(b)))); b.updateMatrixWorld(true); };
  const arah = (n, anak, ke) => putarW(B[n], Q().setFromUnitVectors(pos(anak).sub(pos(n)).normalize(), ke.clone().sub(pos(n)).normalize()));
  const hasil = { sisa: [] };
  const berdiri = ({ x = 0, z = 0, putar = 0 } = {}) => { hasil.sisa = []; for (const n in B) { const [p, q] = awal[B[n].name]; B[n].position.copy(p); B[n].quaternion.copy(q); } G.position.set(x, 0, z); G.rotation.y = putar; segar(); };
  // dua ruas: pangkal → tengah → ujung sampai di `ke`, sendi tengah condong ke `kutub`
  const ruas = (a, b, c, ke, kutub) => { const A = pos(a), l1 = pos(b).distanceTo(A), l2 = pos(c).distanceTo(pos(b)), d = ke.clone().sub(A), j = Math.min(d.length(), (l1 + l2) * .999); d.normalize();
    const co = Math.max(-1, Math.min(1, (l1 * l1 + j * j - l2 * l2) / (2 * l1 * j))), p = kutub.clone().addScaledVector(d, -kutub.dot(d)).normalize();
    arah(a, b, A.clone().addScaledVector(d, co * l1).addScaledVector(p, Math.sqrt(1 - co * co) * l1)); arah(b, c, A.clone().addScaledVector(d, j)); return ke.distanceTo(pos(c)); };
  const ruangG = v => v.clone().applyQuaternion(wq(G));
  const basis = s => { const f = pos(s + 'HandMiddle1').sub(pos(s + 'Hand')).normalize(), l = pos(s + 'HandIndex1').sub(pos(s + 'HandPinky1')), n = f.clone().cross(l).multiplyScalar(s === 'Left' ? 1 : -1).normalize(); return { f, n, l: l.addScaledVector(f, -l.dot(f)).normalize() }; };   // n = arah hadap telapak, l = ke sisi telunjuk
  const kepal = (s, w) => { const { f, n } = basis(s), ax = f.clone().cross(n).normalize(); for (const j of ['Index', 'Middle', 'Ring', 'Pinky']) [62, 70, 40].forEach((a, i) => B[s + 'Hand' + j + (i + 1)] && putarW(B[s + 'Hand' + j + (i + 1)], Q().setFromAxisAngle(ax, a * w * Math.PI / 180))); };
  /* genggaman sesungguhnya. Semua dihitung di ruang tangan: f = ke ujung jari, n = arah hadap telapak, l = ke sisi telunjuk, dari pergelangan */
  const RATA = .05, JARI = ['Index', 'Middle', 'Ring', 'Pinky'], kulitJari = {}, diTangan = s => { const b = basis(s), h = pos(s + 'Hand'); return v => { const d = v.clone().sub(h); return [d.dot(b.f), d.dot(b.n), d.dot(b.l)]; }; };
  const daftarKulit = (s, re) => kulitJari[s + re] = kulitJari[s + re] || utama.filter(u => u[2].startsWith(s + 'Hand') && re.test(u[2]));
  const letak = L => { for (const m of new Set(L.map(u => u[0]))) m.skeleton.update(); return L.map(([m, i]) => m.getVertexPosition(i, V()).applyMatrix4(m.matrixWorld)); };
  const luruskan = s => { for (const n in B) if (n.startsWith(s + 'Hand') && n !== s + 'Hand') B[n].quaternion.copy(awal[B[n].name][1]); B[s + 'Hand'].updateMatrixWorld(true); };
  const tekuk = (s, j, ax, a) => putarW(B[s + 'Hand' + j], Q().setFromAxisAngle(ax, a));
  function genggam(s, r, maju, jauh, tirai) { luruskan(s); const b = basis(s), L = diTangan(s), ax = b.f.clone().cross(b.n).normalize(), D = Math.PI / 180;
    for (const j of JARI) { const K = daftarKulit(s, new RegExp(j + '[23]$')), kena = () => letak(K).some(v => { const [f, n] = L(v); return Math.hypot(f - maju, n - jauh) < r - (n > jauh ? .002 : .012) || (f < maju - r - .03 && n < jauh) || (tirai && n > jauh + r * .5 && f < maju + .008); });
      [[1, 88], [2, 100], [3, 75]].forEach(([k, maks]) => { if (!B[s + 'Hand' + j + k]) return; for (let a = 0; a < maks; a += 4) { tekuk(s, j + k, ax, 4 * D); if (kena()) { tekuk(s, j + k, ax, -4 * D); break; } } }); }
    // jempol: ujungnya ke sisi depan gagang, menindih jari telunjuk
    const ar = .15 + r * 16, pj = (r + .022) / Math.hypot(ar, 1); jempol(s, tirai ? [maju - .034, jauh + .03, .03] : [maju - ar * pj, jauh + pj, .045], { gagang: [maju, jauh, r], tirai }); }
  function rapatkan(s, tebal) { luruskan(s); const b = basis(s), L = diTangan(s), ax = b.f.clone().cross(b.n).normalize(), D = Math.PI / 180;
    for (const j of JARI) { const K = daftarKulit(s, new RegExp(j + '[123]$')); for (let a = 0; a < 12; a++) { if (letak(K).every(v => { const [f, n] = L(v); return f < .135 || n <= RATA + .002; })) break; [1, 2, 3].forEach(k => B[s + 'Hand' + j + k] && tekuk(s, j + k, ax, -[1.2, 2.6, 2.6][k - 1] * D)); } }
    jempol(s, [.138, RATA + tebal + .021, .03], { muka: RATA + tebal }); }
  const jarakRuas = (p, q, a, b) => { let m = 9; for (let i = 0; i <= 4; i++) for (let k = 0; k <= 4; k++) { const u = p.map((x, z) => x + (q[z] - x) * i / 4), v = a.map((x, z) => x + (b[z] - x) * k / 4); m = Math.min(m, Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2])); } return m; };
  function jempol(s, tuju, { gagang, muka, tirai }) { const N = [1, 2, 3].map(k => 'Thumb' + k); if (!B[s + 'HandThumb4']) return; const L = diTangan(s), b = basis(s), t = s => L(pos(s)), jr = JARI.slice(0, 2).map(j => [1, 2, 3, 4].map(k => B[s + 'Hand' + j + k] && t(s + 'Hand' + j + k)).filter(Boolean));
    const P = [0, 0, 0, 0, 0, 0, 0], batas = [[-55, 55], [-55, 60], [-45, 45], [-15, 65], [-15, 70], [-40, 40], [-40, 40]];
    const g = (s === 'Left' ? -1 : 1) * Math.PI / 180, pasang = () => { N.forEach(n => B[s + 'Hand' + n].quaternion.copy(awal[B[s + 'Hand' + n].name][1])); B[s + 'HandThumb1'].updateMatrixWorld(true); [b.f, b.l, b.n].forEach((x, i) => tekuk(s, 'Thumb1', x, P[i] * g)); tekuk(s, 'Thumb2', b.f, -P[3] * g); tekuk(s, 'Thumb3', b.f, -P[4] * g); tekuk(s, 'Thumb2', b.l, P[5] * g); tekuk(s, 'Thumb3', b.l, P[6] * g); };
    const nilai = () => { pasang(); const T = [1, 2, 3, 4].map(k => t(s + 'HandThumb' + k)); let c = Math.hypot(...T[3].map((x, i) => x - tuju[i])) + P.reduce((a, x) => a + x * x, 0) * 1.5e-6;
      for (let i = 1; i < 3; i++) { for (const J of jr) for (let k = 0; k < J.length - 1; k++) c += 6 * Math.max(0, .043 - jarakRuas(T[i], T[i + 1], J[k], J[k + 1])); if (gagang) for (const q of [0, .5, 1]) { const f = T[i][0] + (T[i + 1][0] - T[i][0]) * q, n = T[i][1] + (T[i + 1][1] - T[i][1]) * q; c += 6 * Math.max(0, gagang[2] + .023 - Math.hypot(f - gagang[0], n - gagang[1])); } if (tirai) for (const x of [T[i], T[i + 1]]) c += 6 * Math.max(0, x[0] + .032 - gagang[0]); if (muka !== undefined) for (const x of [T[i], T[i + 1]]) if (x[0] > .085) c += 6 * Math.max(0, muka + .021 - x[1]); }
      return c; };
    let baik = nilai(); for (const lk of [24, 12, 6, 3, 1.5]) for (let u = 0; u < 8; u++) { let maju = false; for (let i = 0; i < P.length; i++) for (const d of [lk, -lk]) { const x = P[i]; P[i] = Math.max(batas[i][0], Math.min(batas[i][1], x + d)); const c = nilai(); if (c < baik - 1e-6) { baik = c; maju = true; break; } P[i] = x; } if (!maju) break; } pasang(); }
  // telapak: jari ke `jari`, sisi telunjuk ke `poros`; titik genggam (di depan telapak, sejauh `jauh`) jatuh tepat di `titik`
  const pegang = (s, titik, poros, { jari = V(0, 0, 1), siku = V(s === 'Left' ? 1 : -1, -.6, -.4), kuat = .8, r = 0, tipis = 0, tirai = false, jauh = .035, maju = .085 } = {}) => { let sisa = 0; if (r) { maju = .112; jauh = .027 + r * .8; } if (tipis) { maju = .13; jauh = RATA + tipis / 2; } const l = poros.clone().normalize(), f = jari.clone().addScaledVector(l, -jari.dot(l)).normalize();
    for (let i = 0; i < 14; i++) { const b = basis(s), m0 = new T.Matrix4().makeBasis(b.l, b.f, b.l.clone().cross(b.f)), m1 = new T.Matrix4().makeBasis(l, f, l.clone().cross(f)); putarW(B[s + 'Hand'], Q().setFromRotationMatrix(m1).multiply(Q().setFromRotationMatrix(m0).invert()));
      const c = basis(s), g = pos(s + 'Hand').addScaledVector(c.f, maju).addScaledVector(c.n, jauh); sisa = g.distanceTo(titik); ruas(s + 'Arm', s + 'ForeArm', s + 'Hand', pos(s + 'Hand').add(titik).sub(g), ruangG(siku)); }
    if (r) genggam(s, r, maju, jauh, tirai); else if (tipis) rapatkan(s, tipis); else kepal(s, kuat); { const c = basis(s); hasil.titik = pos(s + 'Hand').addScaledVector(c.f, maju).addScaledVector(c.n, jauh); } if (r || tipis) hasil.sisa.push(+sisa.toFixed(4)); return sisa; };
  const jepit = (s, titik, hadap, { jari = V(0, 1, 0), tebal = .01, siku } = {}) => pegang(s, titik, jari.clone().cross(hadap).multiplyScalar(s === 'Left' ? -1 : 1), { jari, tipis: tebal, siku });
  // titik kulit yang bobot utamanya di tulang tertentu
  const utama = []; scene.traverse(m => { if (!m.isSkinnedMesh) return; const { skinIndex: I, skinWeight: W } = m.geometry.attributes, N = m.skeleton.bones.map(b => b.name.replace(/^mixamorig:?/, '')); for (let i = 0; i < I.count; i++) { let c = 0; for (let j = 1; j < 4; j++) if (W.getComponent(i, j) > W.getComponent(i, c)) c = j; utama.push([m, i, N[I.getComponent(i, c)]]); } });
  const titik = re => { scene.traverse(m => m.isSkinnedMesh && m.skeleton.update()); return utama.filter(u => re.test(u[2])).map(([m, i]) => m.getVertexPosition(i, V()).applyMatrix4(m.matrixWorld)); };
  const rendah = re => titik(re).reduce((a, v) => Math.min(a, v.y), 9);
  // duduk: pantat dan paha menempel di atas dudukan `y`, kaki menapak lantai (atau menggantung kalau tidak sampai), tangan di atas paha
  const duduk = ({ x = 0, y = .45, z = 0, putar = 0, maju = 0, lantai = 0, tangan = true }) => { berdiri({ x, z, putar }); const h = B.Hips; let tinggi = y + .1, kaki = lantai + .16;
    const naik = d => { h.position.copy(h.parent.worldToLocal(pos('Hips').add(V(0, d, 0)))); segar(); }; naik(tinggi - pos('Hips').y);
    for (let i = 0; i < 6; i++) { for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1, P = G.localToWorld(V(t * .15, 0, .235 + maju)); P.y = kaki; ruas(s + 'UpLeg', s + 'Leg', s + 'Foot', P, ruangG(V(t * .1, .55, 1)));
        const d = pos(s + 'ToeBase').sub(pos(s + 'Foot')), mau = ruangG(V(t * .2, 0, 1)).normalize().multiplyScalar(Math.hypot(d.x, d.z)).setY(-.115); putarW(B[s + 'Foot'], Q().setFromUnitVectors(d.normalize(), mau.normalize())); }
      naik(y - .004 - rendah(/^(Hips|(Left|Right)UpLeg)$/)); kaki += lantai - rendah(/Foot|Toe/); }
    if (tangan) for (const s of ['Left', 'Right']) { const t = s === 'Left' ? 1 : -1, K = pos(s + 'Leg').lerp(pos(s + 'UpLeg'), .3).add(V(0, .105, 0)); pegang(s, K, ruangG(V(-t, 0, .25)), { jari: ruangG(V(-t * .25, -.25, 1)), siku: V(t, -.1, -.6), kuat: .25, jauh: .03, maju: .06 }); }
  };
  // titik kulit terendah dan bagian kulit di dalam kotak dunia: untuk cek tembus
  const kulit = () => { const o = []; scene.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count; for (let i = 0; i < n; i++) o.push(m.getVertexPosition(i, V()).applyMatrix4(m.matrixWorld)); }); return o; };
  berdiri(); return { G, B, berdiri, duduk, pegang, jepit, hasil, titik, rendah, ruas, pos, putarW, kepal, basis, kulit, segar }; };
})(typeof window !== 'undefined' ? window : globalThis);
