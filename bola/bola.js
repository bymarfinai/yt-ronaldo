/* Bola, gawang, dan pemutar gerak bola untuk tokoh pahatan. Tanpa logo atau merek.
     const B = YTBola3D.bola(THREE, jari2);                      // bola klasik hitam-putih (32 panel), Mesh
     const G = YTBola3D.gawang(THREE, { lebar, tinggi, dalam }); // Group; G.userData.dorong(titik|null, kuat) = jaring terdorong bola
     const P = YTBola3D.pemutar(THREE, gltf.scene, data);         // data = isi bola/gerak/<tokoh>.json
     P.pose('tendangan', detik, B)                               // tulang + bola; → { expr, bicara } untuk YTMukaPahat
   Semua ukuran dalam satuan model (tokoh setinggi 1). data.k = meter per satuan. */
(root => {
  const AU = (1 + Math.sqrt(5)) / 2;
  // 12 segi lima (titik ikosahedron) + 20 segi enam (pusat sisinya); angka kedua = jarak bidang panel dari pusat
  const panel = () => { const L = [], S = []; for (const a of [-1, 1]) for (const b of [-AU, AU]) L.push([0, a, b], [a, b, 0], [b, 0, a]);
    const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (d(L[i], L[j]) < 2.1 && d(L[j], L[k]) < 2.1 && d(L[i], L[k]) < 2.1) S.push([0, 1, 2].map(c => L[i][c] + L[j][c] + L[k][c]));
    const n = v => { const l = Math.hypot(...v); return v.map(x => x / l); }; return [...L.map(v => [...n(v), 2.32744, 1]), ...S.map(v => [...n(v), 2.26728, 0])]; };
  function gambarBola(W = 1024) { const H = W / 2, cv = document.createElement('canvas'), bv = document.createElement('canvas'); cv.width = bv.width = W; cv.height = bv.height = H; const g = cv.getContext('2d'), gb = bv.getContext('2d'), I = g.createImageData(W, H), J = gb.createImageData(W, H), P = panel();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = (x + .5) / W * 2 * Math.PI, v = (y + .5) / H * Math.PI, s = Math.sin(v), dx = -Math.cos(u) * s, dy = Math.cos(v), dz = Math.sin(u) * s; let a = -9, b = -9, hitam = 0;
      for (const p of P) { const q = (p[0] * dx + p[1] * dy + p[2] * dz) / p[3]; if (q > a) { b = a; a = q; hitam = p[4]; } else if (q > b) b = q; }
      const tepi = Math.min(1, (a - b) / .0085), e = tepi * tepi * (3 - 2 * tepi), c = hitam ? [30, 31, 36] : [246, 244, 238], j = [70, 68, 70], o = (y * W + x) * 4; for (let i = 0; i < 3; i++) { I.data[o + i] = j[i] + (c[i] - j[i]) * e; J.data[o + i] = 255 * Math.min(1, (a - b) / .02); } I.data[o + 3] = J.data[o + 3] = 255; }
    g.putImageData(I, 0, 0); gb.putImageData(J, 0, 0); return [cv, bv]; }
  function bola(T, r) { const [a, b] = gambarBola().map(c => { const t = new T.CanvasTexture(c); t.wrapS = T.RepeatWrapping; t.anisotropy = 4; return t; }); a.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(new T.SphereGeometry(r, 48, 32), new T.MeshStandardMaterial({ map: a, bumpMap: b, bumpScale: 1.2, roughness: .55, metalness: 0 })); m.name = 'bola'; m.frustumCulled = false; return m; }

  function gawang(T, { lebar, tinggi, dalam, tebal = lebar * .012, warna = 0xf7f7f4 }) { const G = new T.Group(), mt = new T.MeshStandardMaterial({ color: warna, roughness: .45 }), w = lebar / 2;
    const batang = (a, b, t) => { const A = new T.Vector3(...a), D = new T.Vector3(...b).sub(A), m = new T.Mesh(new T.CylinderGeometry(t, t, D.length() + t, 16), mt); m.position.copy(A).addScaledVector(D, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), D.normalize()); G.add(m); };
    batang([-w, 0, 0], [-w, tinggi, 0], tebal); batang([w, 0, 0], [w, tinggi, 0], tebal); batang([-w, tinggi, 0], [w, tinggi, 0], tebal);
    const at = dalam * .55, tt = tebal * .45; for (const s of [-w, w]) { batang([s, tinggi, 0], [s, tinggi, at], tt); batang([s, tinggi, at], [s, 0, dalam], tt); batang([s, 0, 0], [s, 0, dalam], tt); } batang([-w, 0, dalam], [w, 0, dalam], tt);
    // jaring: belakang (miring), atap, dua sisi; garis yang titiknya bisa didorong bola
    const P = [], sel = tinggi / 13, muka = (o, u, v) => { const L = x => Math.hypot(...x), nu = Math.round(L(u) / sel), nv = Math.round(L(v) / sel), p = (i, j) => o.map((c, k) => c + u[k] * i / nu + v[k] * j / nv); for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { if (i < nu) P.push(...p(i, j), ...p(i + 1, j)); if (j < nv) P.push(...p(i, j), ...p(i, j + 1)); } };
    muka([-w, tinggi, at], [lebar, 0, 0], [0, -tinggi, dalam - at]); muka([-w, tinggi, 0], [lebar, 0, 0], [0, 0, at]);
    for (const s of [-w, w]) { const nz = Math.round(dalam / sel); for (let i = 0; i <= nz; i++) { const z = dalam * i / nz, h = z <= at ? tinggi : tinggi * (dalam - z) / (dalam - at); P.push(s, 0, z, s, h, z); } const ny = 13; for (let j = 0; j < ny; j++) { const y = tinggi * j / ny, z = at + (dalam - at) * (1 - y / tinggi); P.push(s, y, 0, s, y, z); } }
    const A0 = Float32Array.from(P), ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(A0.slice(), 3)); const jr = new T.LineSegments(ge, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75 })); jr.frustumCulled = false; G.add(jr);
    let aktif = false; G.userData.dorong = (p, kuat) => { const a = ge.attributes.position; if (!p || !kuat) { if (aktif) { a.array.set(A0); a.needsUpdate = true; aktif = false; } return; } aktif = true; const R = tinggi * .42;
      for (let i = 0; i < A0.length; i += 3) { const x = A0[i], y = A0[i + 1], z = A0[i + 2], d = Math.hypot(x - p[0], y - p[1], (z - p[2]) * .5), f = z > at * .8 && Math.abs(x) < w - 1e-4 ? Math.exp(-((d / R) ** 2) * 2) * Math.min(1, y / (tinggi * .12)) * kuat : 0; a.array[i + 2] = z + f; a.array[i + 1] = y + f * .12; } a.needsUpdate = true; };
    return G; }

  function pemutar(T, scene, D) { const N = {}; scene.traverse(o => { if (o.isBone) N[o.name] = o; }); const TL = D.tulang.map(n => N[n]), hip = N[D.pinggul], diam = Object.entries(D.diam || {});
    const i16 = s => new Int16Array(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer), f32 = s => new Float32Array(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer), K = {}, a = new T.Quaternion(), b = new T.Quaternion(), v = new T.Vector3(), J = TL.length;
    for (const [n, x] of Object.entries(D.gerak)) K[n] = { ...x, q: i16(x.q), h: f32(x.h), b: x.b && f32(x.b) };
    const pilih = (L, t) => { let r = L[0][1]; for (const [m, e] of L) if (t >= m) r = e; return r; };
    const kepala = Object.values(N).find(o => /Head$/.test(o.name)), q0 = kepala.getWorldQuaternion(new T.Quaternion()).invert();
    // arah lirikan mata ke bola: [kanan-kiri, bawah-atas] untuk F.pose(…, { look })
    const lirik = B => { if (!B || !B.visible) return [0, 0]; kepala.updateWorldMatrix(true, false); const p = kepala.getWorldPosition(new T.Vector3()); p.y += .08; const d = B.position.clone().sub(p), j = d.length(); d.normalize().applyQuaternion(kepala.getWorldQuaternion(new T.Quaternion()).multiply(q0).invert()); if (d.z < .15 || j < .05) return [0, 0]; const e = x => Math.max(-1, Math.min(1, x)); return [e(d.x * 1.5), e(-d.y * 1.3)]; };
    const pose = (n, t, B) => { const x = K[n], f = Math.min(Math.max(t, 0) * D.fps, x.n - 1.001), i = Math.floor(f), u = f - i;
      for (const [m, q] of diam) N[m] && N[m].quaternion.fromArray(q);
      for (let j = 0; j < J; j++) { a.fromArray(x.q, (i * J + j) * 4).normalize(); b.fromArray(x.q, ((i + 1) * J + j) * 4).normalize(); TL[j].quaternion.copy(a.slerp(b, u)); }
      hip.position.fromArray(x.h, i * 3).lerp(v.fromArray(x.h, i * 3 + 3), u);
      if (B) { B.visible = !!x.b; if (x.b) { B.position.fromArray(x.b, i * 7).lerp(v.fromArray(x.b, i * 7 + 7), u); a.fromArray(x.b, i * 7 + 3); b.fromArray(x.b, i * 7 + 10); B.quaternion.copy(a.slerp(b, u)); } }
      return { expr: pilih(x.muka, t), bicara: x.bicara ? pilih(x.bicara, t) : 0 }; };
    return { pose, lirik, gerak: K }; }
  root.YTBola3D = { bola, gawang, pemutar };
})(typeof window !== 'undefined' ? window : globalThis);
