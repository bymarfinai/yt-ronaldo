/* Aktor: satu tokoh yang berakting. Pose dan gerak yang sudah ada dicampur halus, lalu ditambah hal kecil yang membuatnya hidup:
   napas, badan yang tidak pernah benar-benar diam, mata yang bergerak lebih dulu lalu kepala menyusul, kedip tak teratur, dan raut yang dicampur (bukan diganti).
     const A = YTAktor(THREE, gltf.scene, gerakBola, { benih: 3 });   A.simpan('duduk', U => U.duduk({ y: .47 }));   scene.add(A.grup);
     A.main(t, { di: [x, y, z], putar, dasar: [['duduk', 1], …], raut: [[0, { neutral: 1 }], [1.2, { senyum: .6 }, .8]], mata: [[0, [x, y, z]], …], kepala: [[…]], ikut: 1, bicara, napas, bola })
   dasar: daftar [sumber, bobot]; sumber = nama pose tersimpan, ['gerak', nama, detik], atau fungsi. Tiap berikutnya menimpa yang sebelumnya sebesar bobotnya.
   Kunci waktu di mana saja: [mulai, nilai, lama perpindahan]. Semuanya fungsi waktu: detik yang sama selalu sama hasilnya. */
(root => {
  const halus = x => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); }, campur = (a, b, u) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * u) : typeof a === 'object' ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(k => [k, (a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * u])) : a + (b - a) * u;
  // nilai pada detik t dari daftar kunci [mulai, nilai, lama]
  const kunci = (L, t, bawaan = 0) => { if (L === undefined) return bawaan; if (!Array.isArray(L) || !Array.isArray(L[0])) return L; let v = L[0][1]; for (let i = 1; i < L.length; i++) { const [a, n, d = .5] = L[i]; if (t < a) break; v = campur(v, n, d ? halus((t - a) / d) : 1); } return v; };
  const acak = (n, b) => { const x = Math.sin(n * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }, derau = (t, b) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return (acak(i, b) * (1 - u) + acak(i + 1, b) * u) * 2 - 1; };
  function kedip(t, b, tambah = []) { let v = 0; const satu = a => { const d = t - a; if (d > 0 && d < .2) v = Math.max(v, d < .06 ? d / .06 : d < .09 ? 1 : 1 - (d - .09) / .11); }; let a = -acak(0, b) * 3; for (let i = 1; a < t + 1 && i < 40; i++) { a += 1.7 + acak(i, b) * 3.1; satu(a); if (acak(i, b + 9) > .8) satu(a + .27); } tambah.forEach(satu); return v; }
  // kedipan: detik kedip tambahan, atau false = tidak berkedip (bidikan mata sangat dekat)
  root.YTAktor = (T, m, gerak, { benih = 1, skala } = {}) => {
    let sk = skala || 1; if (!skala) m.traverse(n => { if (n.userData.tokoh && n.userData.tokoh.skala) sk = n.userData.tokoh.skala; }); m.updateMatrixWorld(true); if (root.YTSerat) root.YTSerat.pasang(T, m);
    const F = root.YTMukaPahat.pasang(T, m), P = root.YTBola3D.pemutar(T, m, gerak), nama = '_aktor' + benih + '_' + Math.random().toString(36).slice(2), B = {}; m.traverse(o => { if (o.isBone) B[o.name.replace(/^mixamorig:?/, '')] = o; }); const q0 = B.Head.getWorldQuaternion(new T.Quaternion()).invert();
    const U = root.YTPoseUji(T, m), O = new T.Group(), TL = Object.values(B), S = {}; m.traverse(n => { if (n.isMesh) { n.castShadow = n.name !== 'muka'; n.receiveShadow = true; n.frustumCulled = false; } });
    const ambil = () => ({ q: TL.map(b => b.quaternion.clone()), h: B.Hips.position.clone() }), taruh = p => { TL.forEach((b, i) => b.quaternion.copy(p.q[i])); B.Hips.position.copy(p.h); };
    U.berdiri(); const asli = ambil(); S.asli = asli;
    const simpan = (n, f) => { f(U, S); U.segar(); S[n] = ambil(); taruh(asli); U.G.position.set(0, 0, 0); U.G.rotation.set(0, 0, 0); U.segar(); return S[n]; }, dariGerak = (n, g, t, diam = true) => simpan(n, () => { taruh(asli); P.pose(g, t, null); if (diam) { B.Hips.position.x = asli.h.x; B.Hips.position.z = asli.h.z; } });
    O.add(U.G); O.scale.setScalar(sk); O.rotation.order = 'YXZ';
    const v = new T.Vector3(), a = new T.Quaternion(), b = new T.Quaternion(), e = new T.Euler(), RT = root.YTMukaPahat.MUKA, N0 = RT.neutral;
    const hasil = (src, t, bola) => { if (typeof src === 'string') return S[src]; if (typeof src === 'function') return src(t, S, api); taruh(asli); P.pose(src[1], src[2], bola || null); return ambil(); };
    const gabung = (x, y, w) => { if (w >= 1) return y; const o = { q: x.q.map((q, i) => q.clone().slerp(y.q[i], w)), h: x.h.clone().lerp(y.h, w) }; return o; };
    const tambahPutar = (n, x, y, z) => { if (B[n]) B[n].quaternion.multiply(a.setFromEuler(e.set(x, y, z))); };
    function main(t, o) { const { di = [0, 0, 0], putar = 0, miring = 0, dasar = [['asli', 1]], raut = { neutral: 1 }, mata, kepala, ikut = 1, bicara = 0, napas = 1, bola, kedipan, gelisah = 1, batas = 1.15, tunduk = 0, jam = t } = o;
      O.position.set(...di); O.rotation.set(miring, putar, 0); let p = null; for (const [s, w] of dasar) { if (w <= .0005) continue; const h = hasil(s, t, bola); p = p ? gabung(p, h, w) : h; } taruh(p);
      // napas dan ayunan kecil
      const n = Math.sin(t * 2 * Math.PI / (napas > 1.5 ? 1.15 : 3.1) + benih), g = gelisah; tambahPutar('Spine1', -.012 * napas * n + .010 * g * derau(t * .5, benih), .014 * g * derau(t * .42, benih + 3), .010 * g * derau(t * .36, benih + 5)); tambahPutar('Spine2', -.018 * napas * n, 0, 0); for (const s of ['Left', 'Right']) tambahPutar(s + 'Shoulder', 0, 0, (s === 'Left' ? 1 : -1) * .014 * napas * n);
      O.updateMatrixWorld(true);
      // kepala menyusul sasaran, sisanya dikejar mata
      const pusat = () => { B.Head.getWorldPosition(v); v.y += .14 * sk; return v.clone(); }, depan = () => new T.Vector3(0, 0, 1).applyQuaternion(B.Head.getWorldQuaternion(b).multiply(q0)); const wk = kunci(ikut, jam, 1), kt = kunci(kepala, jam, null) || kunci(mata, jam, null);
      if (kt && wk > 0) { const badan = new T.Vector3(0, 0, 1).applyQuaternion(O.getWorldQuaternion(new T.Quaternion())), d = new T.Vector3(...kt).sub(pusat()).normalize(), sd = badan.angleTo(d); if (sd > batas) d.copy(badan.clone().lerp(d, batas / sd).normalize()); d.y -= tunduk; d.normalize();
        for (const [n, w] of [['Neck', .4], ['Head', 1]]) { const f = depan(), q = new T.Quaternion().setFromUnitVectors(f, d); const w1 = w * wk; q.slerp(new T.Quaternion(), 1 - w1); const bo = B[n], qw = bo.getWorldQuaternion(new T.Quaternion()), ind = bo.parent.getWorldQuaternion(new T.Quaternion()).invert(); bo.quaternion.copy(ind.multiply(q.multiply(qw))); bo.updateMatrixWorld(true); } }
      tambahPutar('Head', .012 * g * derau(t * .7, benih + 11), .016 * g * derau(t * .55, benih + 13), .014 * g * derau(t * .47, benih + 17)); O.updateMatrixWorld(true);
      let look = [0, 0]; const mt = kunci(mata, jam, null); if (mt) { const d = new T.Vector3(...mt).sub(pusat()).normalize().applyQuaternion(B.Head.getWorldQuaternion(b).multiply(q0).invert()); if (d.z > .1) look = [Math.max(-1, Math.min(1, d.x * 1.5)), Math.max(-1, Math.min(1, -d.y * 1.3))]; } look[0] += .05 * derau(t * 1.9, benih + 21); look[1] += .035 * derau(t * 1.6, benih + 23);
      // raut: campuran beberapa raut; jam = detik untuk kunci waktu (bawaan t) + getar halus + kedip
      const R = kunci(raut, jam), r = {}; let jm = 0; for (const k in R) jm += R[k]; for (const k in N0) { let x = 0; for (const j in R) x += RT[j][k] * R[j]; r[k] = x + N0[k] * Math.max(0, 1 - jm); if (jm > 1) r[k] /= jm; } r.bi += 1.6 * derau(t * .9, benih + 31); r.bm += 1.4 * derau(t * .8, benih + 33); r.s += 1.6 * derau(t * .7, benih + 35); r.sk += 2 * derau(t * .5, benih + 37); const kd = kedipan === false ? 0 : kedip(t, benih, (kedipan || []).map(k => k + t - jam)); r.lid = Math.min(1, r.lid + .02 * derau(t * .6, benih + 39)); r.tutup = Math.max(r.tutup, kd); if (kd > .3) r.lk *= 1 - kd; r.lid += Math.max(0, look[1]) * .16;
      RT[nama] = r; F.pose(t, { expr: nama, langsung: true, look, talk: typeof bicara === 'function' ? bicara(jam) : kunci(bicara, jam) }); O.updateMatrixWorld(true); return api; }
    const api = { grup: O, B, U, S, P, sk, simpan, dariGerak, main, ambil, taruh, asli, gabung, pos: n => B[n].getWorldPosition(new T.Vector3()) }; return api; };
  // mulut orang bicara: suku kata tak teratur di antara detik a dan b
  root.YTAktor.ucap = (L, b = 1) => t => { for (const [x, y, k = 1] of L) if (t >= x && t < y) { const f = (t - x) * 7.4, q = acak(Math.floor(f), b); return k * Math.min(1, (y - t) * 9, (t - x) * 9) * (.25 + .75 * q) * Math.abs(Math.sin(f * Math.PI)); } return 0; };
  Object.assign(root.YTAktor, { kunci, halus, campur, derau, acak });
})(typeof window !== 'undefined' ? window : globalThis);
