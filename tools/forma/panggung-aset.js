/* Panggung uji aset: langit, rumput, matahari berbayangan, tokoh pembanding, dan satu aset. Dipakai halaman pratinjau dan lembar cek.
     const S = await YTPanggungAset(THREE, canvas, { glb: kunci => ArrayBuffer, tokoh: ArrayBuffer });
     await S.tampil(kunci, nomorPose | null);  S.kamera(azimut, elevasi, zoom);  S.gambar(lebar, tinggi) */
(root => { root.YTPanggungAset = async (T, canvas, { glb, tokoh }) => {
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }), s = new T.Scene(), k = new T.PerspectiveCamera(26, 1, .1, 200);
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; s.background = new T.Color('#a9d8ef'); s.fog = new T.Fog('#a9d8ef', 30, 70);
  s.add(new T.HemisphereLight(0xffffff, 0xc9d6bd, 2.3)); const l = new T.DirectionalLight(0xfff6e6, 2.1); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0004; l.shadow.normalBias = .015; s.add(l, l.target);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const g = cv.getContext('2d'); g.fillStyle = '#5fae4b'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#56a344'; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 9000; i++) { g.fillStyle = i % 2 ? '#ffffff0c' : '#0000000d'; g.fillRect(i * 97.31 % 512, i * 41.77 % 512, 2, 4); }
  const tx = new T.CanvasTexture(cv); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(40, 40); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  const tanah = new T.Mesh(new T.PlaneGeometry(160, 160), new T.MeshStandardMaterial({ map: tx, roughness: 1 })); tanah.rotation.x = -Math.PI / 2; tanah.receiveShadow = true; s.add(tanah);
  const L = b => new Promise((o, n) => new T.GLTFLoader().parse(b, '', o, n)), tk = (await L(tokoh)).scene; tk.updateMatrixWorld(true); const wajah = root.YTMukaPahat && root.YTMukaPahat.pasang(T, tk), U = root.YTPoseUji(T, tk); if (wajah) wajah.pose(0, { expr: 'senyum', langsung: true }); s.add(U.G);
  const simpan = {}; let kini = null, D = null;
  async function tampil(kunci, pose) { D = root.YTAsetBola.find(a => a.kunci === kunci); if (!simpan[kunci]) { const m = (await L(await glb(kunci))).scene; m.traverse(o => { if (o.isMesh) { const t = o.material.transparent; o.castShadow = !t; o.receiveShadow = !t; if (t) o.material.depthWrite = false; } }); if (root.YTTopeng) root.YTTopeng.halus(T, m); if (root.YTSeratBenda) root.YTSeratBenda.pasang(T, m, kunci); simpan[kunci] = m; }
    if (kini) s.remove(kini); kini = simpan[kunci]; kini.position.set(0, 0, 0); kini.quaternion.identity(); s.add(kini); U.G.visible = pose !== null; if (pose !== null) { const p = D.pose[pose][1](U, V, kini); if (p) { kini.position.copy(p.p || p); if (p.q) kini.quaternion.copy(p.q); } } s.updateMatrixWorld(true);
    l.target.position.set(D.fokus[0], .5, D.fokus[2]); const b = Math.max(4, D.fokus[3] * .75); l.position.copy(l.target.position).add(V(4, 7, 5).multiplyScalar(b / 4)); const c = l.shadow.camera; c.left = c.bottom = -b; c.right = c.top = b; c.far = 6.5 * b; s.fog.near = 30 + D.fokus[3] * 3; s.fog.far = 70 + D.fokus[3] * 5; c.updateProjectionMatrix(); return { U, benda: kini, D }; }
  function kamera(az, el, zoom = 1, f = D.fokus) { const lebar = f[3] / zoom, tn = Math.tan(k.fov * Math.PI / 360), d = lebar / 2 / tn / Math.min(1, k.aspect) * (k.aspect > 1.25 ? .8 : 1); k.position.set(f[0] + Math.sin(az) * Math.cos(el) * d, Math.max(.12, f[1] + Math.sin(el) * d), f[2] + Math.cos(az) * Math.cos(el) * d); k.lookAt(f[0], f[1], f[2]); }
  function ukuran(w, h, dpr = 1) { r.setPixelRatio(dpr); r.setSize(w, h, false); k.aspect = w / h; k.updateProjectionMatrix(); }
  return { tampil, kamera, ukuran, gambar: () => r.render(s, k), U, s, k, r }; };
})(typeof window !== 'undefined' ? window : globalThis);
