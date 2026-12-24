/* Pose tetap untuk menguji aset bersama tokoh pahatan (bola/tokoh/*.glb): berdiri, duduk, memegang benda dua tangan atau satu tangan.
   Hanya untuk potret dan halaman pratinjau aset, bukan gerak episode. Ukuran meter, tokoh menghadap +z.
     const U = YTPoseUji(THREE, gltf.scene);          // tokoh diperbesar ke 1,75 m
     U.duduk({ x, y, z, putar });                     // y = tinggi muka dudukan
     U.pegang('Left', titik, poros, { siku, kepal })  // telapak membungkus gagang di `titik` yang memanjang ke arah `poros` */
(root => { root.YTPoseUji = (T, scene) => {
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion(), B = {}, awal = {}, G = new T.Group();
  scene.scale.setScalar(1.75); G.add(scene);
  scene.traverse(o => { if (o.isBone) { B[o.name.replace(/^mixamorig:?/, '')] = o; awal[o.name] = [o.position.clone(), o.quaternion.clone()]; } if (o.isMesh) { o.frustumCulled = false; o.material.metalness = 0; o.material.roughness = .8; o.castShadow = o.receiveShadow = true; } });
  const segar = () => G.updateMatrixWorld(true), pos = n => B[n].getWorldPosition(V()), wq = b => b.getWorldQuaternion(Q());
  const putarW = (b, q) => { b.quaternion.copy(wq(b.parent).invert().multiply(q.multiply(wq(b)))); b.updateMatrixWorld(true); };
  const arah = (n, anak, ke) => putarW(B[n], Q().setFromUnitVectors(pos(anak).sub(pos(n)).normalize(), ke.clone().sub(pos(n)).normalize()));
  const berdiri = ({ x = 0, z = 0, putar = 0 } = {}) => { for (const n in B) { const [p, q] = awal[B[n].name]; B[n].position.copy(p); B[n].quaternion.copy(q); } G.position.set(x, 0, z); G.rotation.y = putar; segar(); };
  // dua ruas: pangkal → tengah → ujung sampai di `ke`, sendi tengah condong ke `kutub`
  const ruas = (a, b, c, ke, kutub) => { const A = pos(a), l1 = pos(b).distanceTo(A), l2 = pos(c).distanceTo(pos(b)), d = ke.clone().sub(A), j = Math.min(d.length(), (l1 + l2) * .999); d.normalize();
    const co = Math.max(-1, Math.min(1, (l1 * l1 + j * j - l2 * l2) / (2 * l1 * j))), p = kutub.clone().addScaledVector(d, -kutub.dot(d)).normalize();
    arah(a, b, A.clone().addScaledVector(d, co * l1).addScaledVector(p, Math.sqrt(1 - co * co) * l1)); arah(b, c, A.clone().addScaledVector(d, j)); return ke.distanceTo(pos(c)); };
  const ruangG = v => v.clone().applyQuaternion(wq(G));
  const basis = s => { const f = pos(s + 'HandMiddle1').sub(pos(s + 'Hand')).normalize(), l = pos(s + 'HandIndex1').sub(pos(s + 'HandPinky1')), n = f.clone().cross(l).multiplyScalar(s === 'Left' ? 1 : -1).normalize(); return { f, n, l: l.addScaledVector(f, -l.dot(f)).normalize() }; };   // n = arah hadap telapak, l = ke sisi telunjuk
  const kepal = (s, w) => { const { f, n } = basis(s), ax = f.clone().cross(n).normalize(); for (const j of ['Index', 'Middle', 'Ring', 'Pinky']) [62, 70, 40].forEach((a, i) => B[s + 'Hand' + j + (i + 1)] && putarW(B[s + 'Hand' + j + (i + 1)], Q().setFromAxisAngle(ax, a * w * Math.PI / 180))); };
  // telapak: jari ke `jari`, sisi telunjuk ke `poros`; titik genggam (di depan telapak, sejauh `jauh`) jatuh tepat di `titik`
  const pegang = (s, titik, poros, { jari = V(0, 0, 1), siku = V(s === 'Left' ? 1 : -1, -.6, -.4), kuat = .8, jauh = .035, maju = .085 } = {}) => { let sisa = 0; const l = poros.clone().normalize(), f = jari.clone().addScaledVector(l, -jari.dot(l)).normalize();
    for (let i = 0; i < 6; i++) { const b = basis(s), m0 = new T.Matrix4().makeBasis(b.l, b.f, b.l.clone().cross(b.f)), m1 = new T.Matrix4().makeBasis(l, f, l.clone().cross(f)); putarW(B[s + 'Hand'], Q().setFromRotationMatrix(m1).multiply(Q().setFromRotationMatrix(m0).invert()));
      const c = basis(s), g = pos(s + 'Hand').addScaledVector(c.f, maju).addScaledVector(c.n, jauh); sisa = g.distanceTo(titik); ruas(s + 'Arm', s + 'ForeArm', s + 'Hand', pos(s + 'Hand').add(titik).sub(g), ruangG(siku)); }
    kepal(s, kuat); return sisa; };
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
  berdiri(); return { G, B, berdiri, duduk, pegang, titik, rendah, ruas, pos, putarW, kepal, basis, kulit, segar }; };
})(typeof window !== 'undefined' ? window : globalThis);
