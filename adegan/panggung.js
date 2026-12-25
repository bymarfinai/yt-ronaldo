/* Panggung adegan: tempat (YTTempat) + aktor + lensa + cahaya per bidikan.
     const P = await YTAdegan.buka(THREE, canvas, { baca, gerak, L, H });  const C = await YTAdegan.cerita.his(P);  P.gambar(C, detik) */
(root => { const X = root.YTAdegan = { cerita: {} }, { kunci, derau } = root.YTAktor;
  X.buka = async (T, canvas, { baca, gerak, L, H }) => {
    const muat = async f => { const b = Uint8Array.from(atob(await baca(f)), c => c.charCodeAt(0)).buffer; return new Promise((o, n) => new T.GLTFLoader().parse(b, '', g => o(g.scene), n)); }, simpan = {}, S = root.YTPanggungTempat(T, canvas); S.ukuran(L, H); const lensa = root.YTLensa(T, S.r), TP = {};
    const hemi = S.s.children.find(o => o.isHemisphereLight), sun = S.s.children.find(o => o.isDirectionalLight), langit = S.s.children.find(o => o.isMesh && o.geometry.type === 'SphereGeometry');
    const tempat = async k => TP[k] = TP[k] || await root.YTTempat.rakit(T, k, { glb: n => simpan[n] = simpan[n] || muat('assets/forma/' + n + '.glb') });
    const aktor = async (f, o) => root.YTAktor(T, await muat(f), gerak, o);
    const cahaya = c => { const u = langit.material.uniforms; u.a.value.set(c.langit[0]).convertLinearToSRGB(); u.b.value.set(c.langit[1]).convertLinearToSRGB(); S.s.fog = new T.Fog(c.kabutWarna || c.langit[1], ...(c.kabut || [220, 2600])); hemi.color.set(c.atas || '#f4f8ff'); hemi.groundColor.set(c.bawah || '#c9bfa6'); hemi.intensity = c.h; sun.color.set(c.w || '#fff0d6'); sun.intensity = c.l; sun.userData.arah = c.arah; };
    const bola = r => { const b = root.YTBola3D.bola(T, r); b.castShadow = b.receiveShadow = true; return b; };
    let kini = null, terakhir = null; const isi = new Set();
    function gambar(C, t) { const b = C.bidikan.find(x => t < x.b) || C.bidikan[C.bidikan.length - 1], d = t - b.a, q = TP[b.tempat]; if (kini !== q) { if (kini) S.s.remove(kini.grup); S.s.add(q.grup); kini = q; } for (const n in q.sisi || {}) q.sisi[n].visible = !(b.sembunyi || []).includes(n);
      for (const g of isi) { S.s.remove(g); } isi.clear(); const ada = g => { S.s.add(g); isi.add(g); }; if (q.gerak) q.gerak(t); const c = typeof b.cahaya === 'function' ? b.cahaya(d) : b.cahaya; cahaya(c);
      b.main(d, t, ada); const kam = b.kamera(d, t), g = b.goyang === undefined ? .006 : b.goyang, [mx, my, mz] = kam.mata, [lx, ly, lz] = kam.lihat, jr = Math.hypot(mx - lx, my - ly, mz - lz), n = i => derau(t * .55, 70 + i) * .7 + derau(t * 1.3, 80 + i) * .3;
      const lihat = [lx + n(1) * g * jr, ly + n(2) * g * jr, lz + n(3) * g * jr]; S.pasang({ mata: [mx + n(4) * g * .6, my + n(5) * g * .6, mz + n(6) * g * .6], lihat, fov: kam.fov, fokus: b.pusat || lihat, bayang: b.bayang || 9, dekat: .04 }); if (kam.miring) { S.k.rotateZ(kam.miring); } S.k.far = 6500; S.k.updateProjectionMatrix(); S.k.updateMatrixWorld();
      const f = kam.fokus ? Array.isArray(kam.fokus) ? -new T.Vector3(...kam.fokus).applyMatrix4(S.k.matrixWorldInverse).z : kam.fokus : jr; lensa.gambar(S.s, S.k, { fokus: f, detik: t, ...b.warna, ...(kam.lensa || {}) }); }
    return { T, S, s: S.s, k: S.k, tempat, aktor, cahaya, bola, muat, gambar, gerak, kunci, canvas };
  }; })(typeof window !== 'undefined' ? window : globalThis);
