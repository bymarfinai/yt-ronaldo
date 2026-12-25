/* Menaruh orang di tempat cerita, dipakai halaman pratinjau dan potret.
     YTTempat.orang(THREE, gltf.scene, S, [id, x, z, putar, raut, pose], data) → { grup, muka }
   S = hasil YTTempat.rakit; data = isi tempat/pose.json. Tinggi badan dari extras.tokoh.skala.
   pose (boleh kosong = berdiri): { duduk: tinggi dudukan dari lantai (m), lantai: tinggi pijakan dari lantai, maju, lambai: true }
                                | { gerak: 'giring' | 'kejar' | 'oper' | 'timang' | 'tepuk' | 'tepuk2' | 'tunduk' | 'protes', miring: sudut jalan menurun (rad) } */
(root => { root.YTTempat.orang = (T, m, S, [id, x, z, putar = 0, raut = 'senyum', pose = {}], data) => {
  let sk = 1; m.traverse(n => { if (n.userData.tokoh && n.userData.tokoh.skala) sk = n.userData.tokoh.skala; }); m.updateMatrixWorld(true); const muka = root.YTMukaPahat.pasang(T, m), G = new T.Group(); let isi = m;
  if (pose.duduk !== undefined) { const U = root.YTPoseUji(T, m); isi = U.G; U.duduk({ y: pose.duduk / sk, lantai: (pose.lantai || 0) / sk, maju: pose.maju || 0 });
    if (pose.lambai) { const V = (a, b, c) => new T.Vector3(a, b, c), q = (a, b) => new T.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()), s = 'Right', bahu = U.pos('RightArm'); U.ruas('RightArm', 'RightForeArm', 'RightHand', bahu.clone().add(V(-.3, .2, .16)), V(-.7, -1, .1)); U.putarW(U.B.RightHand, q(U.basis(s).f, V(-.12, 1, .05))); U.putarW(U.B.RightHand, q(U.basis(s).n, V(0, .05, 1))); U.segar(); } }
  else { m.scale.setScalar(1.75); if (pose.gerak) { const D = data.gerak[pose.gerak], B = root.YTBola3D.bola(T, data.jari2); root.YTBola3D.pemutar(T, m, data).pose(pose.gerak, 0, B); m.position.set(-D.asal[0] * 1.75, 0, -D.asal[1] * 1.75); if (B.visible) { B.castShadow = true; const W = new T.Group(); W.add(m); B.position.multiplyScalar(1.75).add(m.position); B.scale.multiplyScalar(1.75); W.add(B); isi = W; } } }
  G.add(isi); G.scale.setScalar(sk); G.rotation.order = 'YXZ'; G.rotation.y = putar; if (pose.miring) G.rotation.x = pose.miring; G.position.set(x, S.tinggi(x, z), z); G.traverse(n => { if (n.isMesh) { n.castShadow = n.receiveShadow = true; n.frustumCulled = false; } }); muka.pose(0, { expr: raut, langsung: true });
  G.updateMatrixWorld(true); return { grup: G, muka }; }; })(typeof window !== 'undefined' ? window : globalThis);
