/* YT-Perang · variasi tokoh dari satu cetakan (infantri Tripo): rangka, gerak & muka tetap, yang berubah pakaian, warna, topi, rambut, kumis, lebar badan.
     const M = YTGerakLapis.tokoh(THREE, gltf.scene), V = YTRagamTripo.terap(THREE, M, 'pejuang');        // nama di RESEP atau objek resep
     const R = YTGerakLapis.rig(THREE, M, { tinggi: V.tinggi });  V.pasang(R, peta);                       // topi & kumis ikut tulang Head
   Resep: { nama, kulit, rambut, baju, celana, sepatu, tangan: null|warna sarung, kaos, kulitnya: warna kulit sabuk/tas, kanvas, ransel, kantong, topi: helm|peci|piring|baret|null, warnaTopi, kumis, gemuk }
   Komponen tambahan (gaya rambut, topi lain, janggut, kacamata, bentuk kepala, wajah, potongan & pola baju): engine/orang-tripo.js.
   Warna yang tidak ditulis = warna asli cetakan. Tanpa lambang, pangkat, atau tulisan. */
(function (root) {
  const RESEP = {
    pejuang: { nama: 'Pejuang 1945', kulit: '#cf9b70', rambut: '#1c1715', baju: '#d3c094', celana: '#6f5f43', sepatu: '#4a3323', kaos: '#f1ead8', topi: 'peci', warnaTopi: '#1d1b1f', gemuk: -.05 },
    inggris: { nama: 'Tentara Inggris', kulit: '#f3cfb2', rambut: '#7a4322', baju: '#7d6643', celana: '#725d3c', sepatu: '#33241b', kaos: '#a89468', kanvas: '#b9a878', kulitnya: '#c4b182', ransel: true, kantong: true, topi: 'piring', warnaTopi: '#625c3d', kumis: '#7a4322', gemuk: .14 },
    baret: { nama: 'Tentara baret', kulit: '#eebf9b', rambut: '#2a1e18', baju: '#75836f', celana: '#66735f', sepatu: '#1e1c1c', tangan: '#2b2a2a', kaos: '#d8d2c0', kantong: true, topi: 'baret', warnaTopi: '#7c2430', gemuk: -.03 },
    opa: { nama: 'Opa Jenderal', kulit: '#f6eadb', rambut: '#e4dfd5', alis: '#efebe2', baju: '#34497a', celana: '#283a63', sepatu: '#2a2426', tangan: '#242124', kaos: '#f7f4ee', kanvas: '#1f1a1c', kulitnya: '#1f1a1c', topi: null, kantong: false, mantel: true, kostum: 'opa', gemuk: .1 },   // bentuknya di engine/opa-tripo.js
  };
  const jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), hl = x => { x = jepit(x); return x * x * (3 - 2 * x); }, nm = s => s.replace(/^.*mixamorig:?/i, '');
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

  function terap(THREE, model, resep) {
    const r = typeof resep === 'string' ? RESEP[resep] : resep; if (!r) throw new Error('ragam-tripo: resep tidak ada: ' + resep);
    if (r.skala && r.skala !== 1) for (const x of model.children) { x.scale.multiplyScalar(r.skala); x.position.multiplyScalar(r.skala); }   // tinggi badan: kerangka ikut, jadi semua ukuran tetap relatif ke tokohnya
    let sm = null; model.updateMatrixWorld(true); model.traverse(x => { if (x.isSkinnedMesh && !sm) sm = x; });
    const kotak = new THREE.Box3().setFromObject(model), tinggi = kotak.max.y - kotak.min.y, c = 175 / tinggi, g = sm.geometry = sm.geometry.clone(), ix = g.index, uv = g.attributes.uv, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, n = g.attributes.position.count;
    const TL = sm.skeleton.bones.map(b => nm(b.name)), ke = new THREE.Matrix4().copy(model.matrixWorld).invert().multiply(sm.matrixWorld), v = new THREE.Vector3(), P = new Float32Array(n * 3); sm.skeleton.update();
    for (let i = 0; i < n; i++) { sm.getVertexPosition(i, v); v.applyMatrix4(ke).multiplyScalar(c); v.toArray(P, i * 3); }   // cm, pose istirahat

    // ---------- pulau mesh → bagian ----------
    const id = new Map(), rep = new Int32Array(n), po = g.attributes.position; for (let i = 0; i < n; i++) { const k = po.getX(i).toFixed(4) + ',' + po.getY(i).toFixed(4) + ',' + po.getZ(i).toFixed(4); if (!id.has(k)) id.set(k, id.size); rep[i] = id.get(k); }
    const u = Int32Array.from({ length: id.size }, (_, i) => i), akar = x => { while (u[x] !== x) x = u[x] = u[u[x]]; return x; };
    for (let i = 0; i < ix.count; i += 3) { const a = akar(rep[ix.getX(i)]); u[akar(rep[ix.getX(i + 1)])] = a; u[akar(rep[ix.getX(i + 2)])] = a; }
    const pulau = {}; for (let i = 0; i < ix.count; i += 3) { const a = akar(rep[ix.getX(i)]), s = pulau[a] = pulau[a] || { lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9], n: 0 }; s.n++; for (let k = 0; k < 3; k++) { const q = ix.getX(i + k) * 3; for (let e = 0; e < 3; e++) { s.lo[e] = Math.min(s.lo[e], P[q + e]); s.hi[e] = Math.max(s.hi[e], P[q + e]); } } }
    const besar = Object.values(pulau).reduce((a, b) => b.n > a.n && b.hi[1] > 150 && b.lo[1] < 100 ? b : a, { n: 0 });
    for (const a in pulau) { const s = pulau[a], [x0, y0] = s.lo, [x1, y1, z1] = s.hi; s.b = s === besar ? 'badan' : y0 > 135 ? 'helm' : y0 < 5 ? 'kaki' : x0 > 25 || x1 < -25 ? 'tangan' : z1 < -8 ? 'ransel' : s.n > 300 && y1 > 120 ? 'ransel' : y0 > 99 ? 'ransel' : y1 - y0 > 11 && x1 - x0 < 12 ? 'kantong' : 'sabuk'; }

    // ---------- komponen (engine/orang-tripo.js): letak lengan & kaki di pose istirahat ----------
    const OR = root.YTOrangTripo, arm = new Float32Array(n), kpB = new Float32Array(n), jenis = Array(n); { const LG = /^(Left|Right)(Arm|ForeArm|Hand)/; for (let i = 0; i < n; i++) { for (let k = 0; k < 4; k++) if (LG.test(TL[si.getComponent(i, k)])) arm[i] += sw.getComponent(i, k); else if (/^Head/.test(TL[si.getComponent(i, k)])) kpB[i] += sw.getComponent(i, k); const a = pulau[akar(rep[i])]; jenis[i] = a ? a.b : ''; } }
    const sendi = b => { const j = sm.skeleton.bones[TL.indexOf(b)]; return j.getWorldPosition(new THREE.Vector3()).applyMatrix4(new THREE.Matrix4().copy(model.matrixWorld).invert()).multiplyScalar(c).toArray(); }, sisiS = { 1: 'Left', '-1': 'Right' }, bahu = {}, tk0 = {}; for (const s of [1, -1]) { bahu[s] = { A: sendi(sisiS[s] + 'Arm'), E: sendi(sisiS[s] + 'ForeArm'), W: sendi(sisiS[s] + 'Hand') }; tk0[s] = ['UpLeg', 'Leg', 'Foot'].map(q => sendi(sisiS[s] + q)); }
    const kaki = (s, y) => { const [a, b, e] = tk0[s], [p, q] = y > b[1] ? [a, b] : [b, e], u = (y - q[1]) / (p[1] - q[1]); return [q[0] + (p[0] - q[0]) * u, q[2] + (p[2] - q[2]) * u]; };
    const geo = { P, n, jenis, arm, bahu, kaki }, CAT = OR && OR.cat(r, geo), CR = OR && OR.catRambut(r), CK = OR && r.wajah && r.wajah.cukur; P.helm = Uint8Array.from(jenis, x => x === 'helm'); sm.userData.kepalaAsli = P;

    // ---------- cat ulang: tiap piksel tekstur tahu bagian & letaknya di badan ----------
    const m0 = sm.material, L = Math.min(2048, m0.map.image.width), D = 1024, bag = new Uint8Array(D * D), let3 = new Float32Array(D * D * 3), letL = new Float32Array(D * D), letK = new Float32Array(D * D), KODE = { badan: 1, kaki: 2, tangan: 3, helm: 4, ransel: 5, kantong: 6, sabuk: 7 };
    for (let f = 0; f < ix.count; f += 3) { const q = [0, 1, 2].map(k => ix.getX(f + k)), [a, b, e] = q.map(i => [uv.getX(i) * D - .5, uv.getY(i) * D - .5]), kd = KODE[pulau[akar(rep[q[0]])].b], det = (b[1] - e[1]) * (a[0] - e[0]) + (e[0] - b[0]) * (a[1] - e[1]); if (Math.abs(det) < 1e-9) continue;
      const X0 = Math.max(0, Math.floor(Math.min(a[0], b[0], e[0]))), X1 = Math.min(D - 1, Math.ceil(Math.max(a[0], b[0], e[0]))), Y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], e[1]))), Y1 = Math.min(D - 1, Math.ceil(Math.max(a[1], b[1], e[1]))), T = .8 / Math.sqrt(Math.abs(det));
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const s = ((b[1] - e[1]) * (x - e[0]) + (e[0] - b[0]) * (y - e[1])) / det, t = ((e[1] - a[1]) * (x - e[0]) + (a[0] - e[0]) * (y - e[1])) / det, w = 1 - s - t; if (s < -T || t < -T || w < -T) continue; const o = y * D + x, dlm = s >= 0 && t >= 0 && w >= 0; if (bag[o] && !dlm) continue;
        bag[o] = kd; letL[o] = s * arm[q[0]] + t * arm[q[1]] + w * arm[q[2]]; letK[o] = s * kpB[q[0]] + t * kpB[q[1]] + w * kpB[q[2]]; for (let k = 0; k < 3; k++) let3[o * 3 + k] = s * P[q[0] * 3 + k] + t * P[q[1] * 3 + k] + w * P[q[2] * 3 + k]; } }
    for (let u2 = 0; u2 < 4; u2++) { const l = bag.slice(); for (let y = 1; y < D - 1; y++) for (let x = 1; x < D - 1; x++) { const o = y * D + x; if (l[o]) continue; for (const d of [-1, 1, -D, D]) if (l[o + d]) { bag[o] = l[o + d]; letL[o] = letL[o + d]; letK[o] = letK[o + d]; let3.copyWithin(o * 3, (o + d) * 3, (o + d) * 3 + 3); break; } } }   // lebihan tepi supaya jahitan tidak bocor

    // letak piksel tekstur dihaluskan antar titik peta, supaya tepi dasi, garis & kerah tidak bergerigi
    const halusDi = (x, y, sk, out) => { const u = (x + .5) / sk - .5, v = (y + .5) / sk - .5, i = Math.max(0, Math.min(D - 2, Math.floor(u))), j = Math.max(0, Math.min(D - 2, Math.floor(v))), o = j * D + i, a = u - i, b = v - j; if (bag[o] !== bag[o + 1] || bag[o] !== bag[o + D] || bag[o] !== bag[o + D + 1]) return false;
      for (let e = 0; e < 3; e++) { const p = let3[o * 3 + e], q = let3[o * 3 + 3 + e], c2 = let3[(o + D) * 3 + e], d = let3[(o + D) * 3 + 3 + e]; if (Math.max(p, q, c2, d) - Math.min(p, q, c2, d) > 2.5) return false; out[e] = (p * (1 - a) + q * a) * (1 - b) + (c2 * (1 - a) + d * a) * b; } return true; }, hs = [0, 0, 0];
    let asli = null; const kanvasDi = (a, b) => { const i = (Math.min(L - 1, Math.floor(b * L)) * L + Math.min(L - 1, Math.floor(a * L))) * 4, R0 = asli[i], G0 = asli[i + 1], B0 = asli[i + 2]; return R0 > 95 && R0 >= G0 && R0 < G0 * 1.25 && B0 < G0 * .85 ? 1 : 0; };   // warna tali kanvas di tekstur cetakan
    const kanv = (im, N) => { const k = document.createElement('canvas'); k.width = k.height = N; const x = k.getContext('2d', { willReadFrequently: true }); if (im) x.drawImage(im, 0, 0, N, N); const d = x.getImageData(0, 0, N, N); return { k, x, d, a: d.data, simpan() { x.putImageData(d, 0, 0); return k; } }; };
    const W = kanv(m0.map.image, L), E = kanv(null, 512), RM = kanv((m0.roughnessMap || m0.metalnessMap || {}).image, D), NO = kanv((m0.normalMap || {}).image, D); asli = W.a.slice();
    const t = {}; for (const k of ['kulit', 'rambut', 'baju', 'celana', 'sepatu', 'tangan', 'kaos', 'kanvas', 'kulitnya']) if (r[k]) t[k] = hex(r[k]);
    const kulit = t.kulit || hex('#f4e9da'), rambut = t.rambut || kulit;
    // terang rata-rata tiap bahan di tekstur cetakan → bayangan & lipatan lama dipertahankan di atas warna baru
    const TERANG = { hijau: 84, kanvas: 146, coklat: 82, hitam: 27 };
    const garisRambut = (y, z) => { const depan = 4.5 + Math.max(0, y - 150) * .5 - z, bawah = y - (z > -2 ? 144.5 : 144.5 - 4.5 * hl((-2 - z) / 9)), d = depan - bawah; return Math.min(depan, bawah) - .8 * Math.exp(-d * d / 6); };   // cm, >0 = rambut: cambang di depan telinga, turun ke tengkuk
    const SABUK = t.kulitnya || [97, 58, 34], campur = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
    const skala = L / D; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) {
      const o = Math.min(D - 1, Math.floor(y / skala)) * D + Math.min(D - 1, Math.floor(x / skala)), b = bag[o]; if (!b) continue; const i = (y * L + x) * 4, a = W.a, R0 = a[i], G0 = a[i + 1], B0 = a[i + 2], hi = Math.max(R0, G0, B0), lo = Math.min(R0, G0, B0), lum = .3 * R0 + .59 * G0 + .11 * B0, px = let3[o * 3], py = let3[o * 3 + 1], pz = let3[o * 3 + 2];
      let w = null, kasar = 1, isKulit = 0, rata = 0; const cat = (c2, ref, kuat = 1) => { const f = 1 + (jepit(lum / ref, .45, 1.5) - 1) * kuat; w = [c2[0] * f, c2[1] * f, c2[2] * f]; };
      const putih = lo > 175 && hi - lo < 45, hijau = G0 > R0 + 4 && G0 > B0 + 14, hitam = hi < 62, coklat = !hijau && !hitam && !putih && R0 > G0 * 1.25, bahan = hitam ? 'hitam' : hijau ? 'hijau' : coklat ? 'coklat' : 'kanvas';
      const kpl = b === 1 && letK[o] > .5, kt = CAT && b < 3 && !kpl ? (halusDi(x, y, skala, hs) ? CAT(hs[0], hs[1], hs[2], b, letL[o], bahan) : CAT(px, py, pz, b, letL[o], bahan)) : null;
      if (kt && !(b === 1 && putih && py > 118 && Math.abs(px) < 8)) { rata = kt.rata || kt.kulit; if (kt.rata || kt.kulit) w = kt.c; else cat(kt.c, bahan === 'hijau' ? TERANG.hijau : Math.max(lum, 60), .85); isKulit = kt.kulit || 0; }
      else if (b === 1) {
        if (py > 131 || kpl || putih && py > 118) { const h = py > 131 || kpl ? CR ? CR(px, py, pz) : hl(garisRambut(py, pz) / .7 + .5) : 0; w = campur(kulit, rambut, h); isKulit = 1 - h; kasar = 2; const ck = CK && OR.cukur(px, py, pz) * CK * (1 - h); if (ck) { w = campur(w, [58, 47, 52], ck * .34); isKulit *= 1 - ck * .3; } const bw = r.brewok && OR && OR.brewok(px, py, pz, r.brewok.jenis || r.brewok) * (r.brewok.kuat || .8) * (1 - h); if (bw) { w = campur(w, hex(r.brewok.warna || r.rambut), bw); isKulit *= 1 - bw; } }
        else if (!r.ransel && py > 88.4 && py < 94.4 && pz < -4 && Math.abs(px) < 19.5) { w = SABUK.map(q => q * 1); }   // sabuk di punggung: di cetakan tertutup ransel, jadi mesh-nya bolong
        else if (py > 113 && Math.abs(px) < 9 && pz > 0 && bahan === 'kanvas') { if (t.kaos) cat(t.kaos, TERANG.kanvas, .6); }
        else if (t.baju && (bahan === 'hijau' || !r.ransel || bahan !== 'kanvas' || py < 97)) (!r.ransel && px > 8 && py > 97 && (bahan === 'kanvas' || bahan === 'coklat')) ? w = t.baju : cat(t.baju, bahan === 'kanvas' || bahan === 'coklat' || bahan === 'hitam' && !(py > 101 && py < 114 && pz > 8) || (!r.ransel && Math.abs(px) > 10.5 && py > 95 && lum < 74) ? Math.max(lum, 60) : TERANG.hijau, .85); else if (bahan === 'kanvas' && t.kanvas) cat(t.kanvas, TERANG.kanvas, .85); }
      else if (b === 2) { if (bahan === 'hitam' || py < 20) { if (t.sepatu) cat(t.sepatu, TERANG.hitam, .55); } else if (t.celana) cat(t.celana, bahan === 'hijau' ? TERANG.hijau : Math.max(lum, 60), .85); }
      else if (b === 3) { if (r.tangan) cat(t.tangan, TERANG.hitam, .5); else { cat(kulit, TERANG.hitam, .12); isKulit = 1; } }
      else if (b === 7 && (Math.abs(px) > 4.6 || pz < 0) || b >= 5 && hijau) w = (t.kanvas || SABUK).map(q => q * jepit(lum / 90, .85, 1.05)); else if (b >= 5) { if (hi - lo < 28 && lum > 90) { /* gesper logam: biarkan */ } else if (bahan === 'kanvas' && t.kanvas) cat(t.kanvas, TERANG.kanvas, .85); else if (bahan === 'coklat' && t.kulitnya) cat(t.kulitnya, TERANG.coklat, .85); }
      if (!w) continue; a[i] = w[0]; a[i + 1] = w[1]; a[i + 2] = w[2];
      if (x % skala === 0 && y % skala === 0) { const q = o * 4; RM.a[q + 1] = 235; RM.a[q + 2] = 0; if (kasar === 2 || rata || (!r.ransel && b === 1 && px > 4 && py > 97 && bahan !== 'hijau')) { NO.a[q] = NO.a[q + 1] = 128; NO.a[q + 2] = 255; } }
      if (isKulit) { const q = (Math.floor(y * 512 / L) * 512 + Math.floor(x * 512 / L)) * 4; for (let e = 0; e < 3; e++) E.a[q + e] = kulit[e] * isKulit; E.a[q + 3] = 255; } }
    for (let i = 3; i < E.a.length; i += 4) E.a[i] = 255;
    const tek = (k, asal, srgb) => { const x = new THREE.CanvasTexture(k.simpan()); if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.flipY = asal.flipY; x.wrapS = asal.wrapS; x.wrapT = asal.wrapT; x.anisotropy = 4; return x; }, mt = m0.clone(), CAHAYA = .3;
    mt.map = tek(W, m0.map, 1); mt.emissiveMap = tek(E, m0.map, 1); mt.emissive = new THREE.Color('#fff'); mt.emissiveIntensity = CAHAYA; if (m0.roughnessMap || m0.metalnessMap) mt.roughnessMap = mt.metalnessMap = tek(RM, m0.map); if (m0.normalMap) mt.normalMap = tek(NO, m0.map); sm.material = mt;
    const wk = new THREE.Color(r.kulit || '#f4e9da'); if (r.alis) sm.userData.alis = r.alis; sm.userData.kulit = { warna: wk.clone().multiply(m0.color), pijar: wk };   // dibaca engine/muka-tripo.js

    // ---------- bagian yang dilepas ----------
    const buang = new Set(); if (r.topi !== 'helm') buang.add('helm'); if (!r.ransel) buang.add('ransel'); if (r.kantong === false) buang.add('kantong'); if (r.mantel || r.sabuk === false) buang.add('sabuk');
    const ujungJaket = f => { if (!r.mantel || pulau[akar(rep[ix.getX(f)])] !== besar) return false; let y = 0, x = 0; for (let k = 0; k < 3; k++) { const i = ix.getX(f + k) * 3; y += P[i + 1] / 3; x = Math.max(x, Math.abs(P[i])); } return y < 95.5 && x < 23; };   // ujung jaket diganti mantel panjang
    const geser = new Uint8Array(n), ubahN = new Uint8Array(n), B = new Map();
    if (!r.ransel) {   // tali ransel kiri menyatu dengan jaket: titiknya dilebur ke permukaan jaket (rata-rata tetangga berulang), jadi tidak ada lubang
      const tali = f => { let x = 0, y = 0, z = 0, kh = 0; for (let k = 0; k < 3; k++) { const i = ix.getX(f + k); x += P[i * 3] / 3; y += P[i * 3 + 1] / 3; z += P[i * 3 + 2] / 3; kh += kanvasDi(uv.getX(i), uv.getY(i)); } { const [a, b, e] = [0, 1, 2].map(k => ix.getX(f + k)); kh += 2 * kanvasDi((uv.getX(a) + uv.getX(b) + uv.getX(e)) / 3, (uv.getY(a) + uv.getY(b) + uv.getY(e)) / 3); } return y < 131 && (kh >= 3 && x > 4.5 && !(y > 116 && z > 0 && x < 8) || z < -14.5); }
      const N = id.size, wakil = new Int32Array(N).fill(-1), bebas = new Uint8Array(N), tet = Array.from({ length: N }, () => new Set()); for (let i = 0; i < n; i++) if (wakil[rep[i]] < 0) wakil[rep[i]] = i;
      for (let f = 0; f < ix.count; f += 3) { if (pulau[akar(rep[ix.getX(f)])] !== besar) continue; const q = [0, 1, 2].map(k => rep[ix.getX(f + k)]); q.forEach((a, k) => { tet[a].add(q[(k + 1) % 3]); tet[a].add(q[(k + 2) % 3]); }); if (tali(f)) q.forEach(a => { bebas[a] = 1; }); }
      const X = new Float32Array(N * 3); for (let a = 0; a < N; a++) for (let e = 0; e < 3; e++) X[a * 3 + e] = P[wakil[a] * 3 + e]; const L2 = [...bebas.keys()].filter(a => bebas[a]);
      for (let u2 = 0; u2 < 300; u2++) for (const a of L2) { const s = [0, 0, 0]; for (const b of tet[a]) for (let e = 0; e < 3; e++) s[e] += X[b * 3 + e]; for (let e = 0; e < 3; e++) X[a * 3 + e] = s[e] / tet[a].size; }
      for (let u2 = 0; u2 < 3; u2++) { const tepi = []; for (let a = 0; a < N; a++) if (!bebas[a] && tet[a].size) for (const b of tet[a]) if (bebas[b]) { tepi.push(a); break; } for (const a of tepi) { const w = wakil[a] * 3; if (P[w + 1] > 104 && P[w] > 7) bebas[a] = 1; } }   // beberapa lingkar jaket di sekitarnya ikut dirapikan
      L2.length = 0; for (let a = 0; a < N; a++) if (bebas[a]) L2.push(a);
      // bahu kanan bersih (talinya pulau sendiri): titik bekas tali ditempel ke cermin bahu kanan, lalu sedikit dihaluskan
      const cer = [], T3 = new THREE.Triangle(), dk = new THREE.Vector3(), tk = new THREE.Vector3(); for (let f = 0; f < ix.count; f += 3) { if (pulau[akar(rep[ix.getX(f)])] !== besar) continue; const t = [0, 1, 2].map(k => { const i = ix.getX(f + k) * 3; return new THREE.Vector3(-P[i], P[i + 1], P[i + 2]); }); if (t.every(q => q.x > 0 && q.y > 95 && q.y < 131)) cer.push(t); }
      for (const a of L2) { let d0 = 1e9; tk.set(X[a * 3], X[a * 3 + 1], X[a * 3 + 2]); const w = tk.clone(); for (const t of cer) { T3.a = t[0]; T3.b = t[1]; T3.c = t[2]; T3.closestPointToPoint(tk, dk); const d = dk.distanceToSquared(tk); if (d < d0) { d0 = d; w.copy(dk); } } if (d0 < 49) w.toArray(X, a * 3); }
      for (let u2 = 0; u2 < 3; u2++) for (const a of L2) for (let e = 0; e < 3; e++) { let q = 0; for (const b of tet[a]) q += X[b * 3 + e]; X[a * 3 + e] += .5 * (q / tet[a].size - X[a * 3 + e]); }
      const tetap = []; for (let a = 0; a < N; a++) if (tet[a].size && !bebas[a]) tetap.push(a);
      for (const a of L2) { let d0 = 1e9, w = a; for (const b of tetap) { const d = (X[a * 3] - X[b * 3]) ** 2 + (X[a * 3 + 1] - X[b * 3 + 1]) ** 2 + (X[a * 3 + 2] - X[b * 3 + 2]) ** 2; if (d < d0) { d0 = d; w = b; } } B.set(a, wakil[w]); }   // bobot tulang ikut titik jaket terdekat
      for (let i = 0; i < n; i++) if (bebas[rep[i]]) { for (let e = 0; e < 3; e++) P[i * 3 + e] = X[rep[i] * 3 + e]; geser[i] = 1; }
      const s2 = g.attributes.skinIndex = si.clone(), w2 = g.attributes.skinWeight = sw.clone(); for (let i = 0; i < n; i++) if (geser[i]) { const q = B.get(rep[i]); for (let k = 0; k < 4; k++) { s2.setComponent(i, k, si.getComponent(q, k)); w2.setComponent(i, k, sw.getComponent(q, k)); } }
    }
    const isi = []; for (let f = 0; f < ix.count; f += 3) if (!buang.has(pulau[akar(rep[ix.getX(f)])].b) && !ujungJaket(f)) isi.push(ix.getX(f), ix.getX(f + 1), ix.getX(f + 2)); g.setIndex(isi);

    // ---------- lebar badan: hanya mesh yang bergeser, tulang tetap, jadi semua gerak & genggaman tetap cocok ----------
    { const pos = new Float32Array(n * 3), S = new THREE.Matrix4(), J = new THREE.Matrix4(), q = new THREE.Vector3(), PT = OR && OR.potong(r, geo), BK = OR && OR.bentuk(r), BADAN = /^(Hips|Spine\d?|Neck)$|UpLeg$/, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight;
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(po, i); const b = pulau[akar(rep[i])] ? pulau[akar(rep[i])].b : 'badan', x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; let w = 0; for (let k = 0; k < 4; k++) if (BADAN.test(TL[SI.getComponent(i, k)])) w += SW.getComponent(i, k);
        if (b === 'ransel' || b === 'kantong' || b === 'sabuk') w = 1; if (b === 'helm' || b === 'tangan') w = 0; const f = (r.gemuk || 0) * w * hl((y - 58) / 20) * (1 - hl((y - 98) / 24)), lbh = b === 'sabuk' && !r.ransel ? .03 : 0;
        const kpl = BK && (y > 127 && b === 'badan' || b === 'helm') && arm[i] < .1, ptg = PT && y < 131; if (f || lbh || geser[i] || kpl || ptg) { S.elements.fill(0); for (let k = 0; k < 4; k++) { const x2 = SW.getComponent(i, k); if (!x2) continue; const j = SI.getComponent(i, k); J.multiplyMatrices(sm.skeleton.bones[j].matrixWorld, sm.skeleton.boneInverses[j]); for (let e = 0; e < 16; e++) S.elements[e] += J.elements[e] * x2; }
          S.premultiply(sm.bindMatrixInverse).multiply(sm.bindMatrix).premultiply(ke); q.set(x * (1 + f + lbh), y, 1 + (z - 1) * (1 + f * (z > 1 ? 1.45 : .8) + lbh)); if (ptg) { const X0 = q.x, Z0 = q.z; PT(i, q); if (Math.abs(q.x - X0) + Math.abs(q.z - Z0) > .15 && y < 96) ubahN[i] = 1; } if (kpl) BK(q); q.multiplyScalar(1 / c); v.copy(q.applyMatrix4(S.invert())); }
        v.toArray(pos, i * 3); }
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.computeBoundingBox(); g.computeBoundingSphere(); sm.boundingBox = sm.boundingSphere = null;
      if (!r.ransel || PT) { const N = id.size, no = new Float32Array(N * 3), nr = g.attributes.normal.clone(), a = new THREE.Vector3(), b = new THREE.Vector3(), e = new THREE.Vector3(), NB = new Float32Array(n * 3);   // arah permukaan di bekas tali dihitung ulang
        for (let f = 0; f < isi.length; f += 3) { const [i, j, k] = [isi[f], isi[f + 1], isi[f + 2]]; a.fromArray(pos, i * 3); b.fromArray(pos, j * 3).sub(a); e.fromArray(pos, k * 3).sub(a); b.cross(e); for (const t of [i, j, k]) { no[rep[t] * 3] += b.x; no[rep[t] * 3 + 1] += b.y; no[rep[t] * 3 + 2] += b.z; } }
        for (let i = 0; i < n; i++) { if (geser[i] || ubahN[i]) a.fromArray(no, rep[i] * 3).normalize(); else a.fromBufferAttribute(nr, i); a.toArray(NB, i * 3); } g.setAttribute('normal', new THREE.BufferAttribute(NB, 3));
        // segitiga bekas tali yang jadi seutas garis atau terlipat ke dalam tidak digambar
        const sisa = []; for (let f = 0; f < isi.length; f += 3) { const t = [isi[f], isi[f + 1], isi[f + 2]]; if (t.every(i => geser[i])) { const p3 = t.map(i => new THREE.Vector3().fromArray(pos, i * 3)); a.copy(p3[1]).sub(p3[0]); b.copy(p3[2]).sub(p3[0]); a.cross(b); const pjg = Math.max(p3[0].distanceTo(p3[1]), p3[1].distanceTo(p3[2]), p3[2].distanceTo(p3[0])), hd = t.reduce((q, i) => q + a.x * NB[i * 3] + a.y * NB[i * 3 + 1] + a.z * NB[i * 3 + 2], 0); if (a.length() / pjg < .04 * pjg || hd < 0) continue; } sisa.push(...t); } g.setIndex(sisa); } }

    if (OR) { sm.userData.bentuk = OR.bentuk(r); sm.userData.wajah = r.wajah; if (r.wajah && r.wajah.alisWarna) sm.userData.alis = r.wajah.alisWarna; }
    return { resep: r, tinggi, skala: r.skala || 1, pasang: (R, peta) => r.kostum === 'opa' ? root.YTOpaTripo.pasang(THREE, R, r, peta) : (aksesori(THREE, R, r, peta), null) };   // kostum berkain mengembalikan { kain(o), ukur() }: panggil kain() tiap frame
  }

  // ---------- topi & kumis: benda kaku di tulang Head, dibuat dalam cm pose istirahat ----------
  function aksesori(THREE, R, r, peta) {
    const h = R.rest.Head, k = R.k * 100, qi = h.w.clone().invert(), G = new THREE.Group(); G.name = 'topi'; G.quaternion.copy(qi); const sT = R.B.Head.getWorldScale(new THREE.Vector3()).x / R.model.getWorldScale(new THREE.Vector3()).x; G.scale.setScalar(1 / k / sT); G.position.copy(h.pw).negate().applyQuaternion(qi).divideScalar(sT); R.B.Head.add(G);
    const mt = (w, ks = .9) => new THREE.MeshStandardMaterial({ color: w, roughness: ks, side: THREE.DoubleSide }), tambah = (geo, m) => { geo.computeVertexNormals(); { const a = geo.attributes.position, N = geo.attributes.normal; let y1 = -1e9; for (let i = 0; i < a.count; i++) y1 = Math.max(y1, a.getY(i)); if (geo.type === 'LatheGeometry') for (let i = 0; i < a.count; i++) if (Math.hypot(N.getX(i), N.getY(i), N.getZ(i)) < .5 || N.getY(i) < -.5 && a.getY(i) > y1 - 4) N.setXYZ(i, 0, 1, 0); }   // puncak topi: arah permukaannya selalu ke atas
      const x = new THREE.Mesh(geo, m); x.frustumCulled = false; G.add(x); return x; };
    // putaran lonjong mengikuti kepala: p = [[jari-jari, y], …]; bentuk(v) mengubah tiap titik
    const putar = (p, m, bentuk) => { const g = new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 56), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); v.z = v.z * 1.03 + 1; if (bentuk) bentuk(v); a.setXYZ(i, v.x, v.y, v.z); } return tambah(g, m); };
    if (r.topi === 'peci') putar([[18.7, 157], [19.1, 156.9], [19, 159], [18.4, 165], [17.6, 170], [16.8, 171.8], [15.6, 172.6], [10, 173], [0, 173.2]], mt(r.warnaTopi, .95), v => { v.y += (v.z - 1) * .1 * (v.y < 171 ? 1 : .6); if (v.y > 170.5) { v.x *= .93; v.y -= 1.3 * Math.exp(-(v.x * v.x) / 9); } });   // depan sedikit lebih tinggi, lipatan di puncak
    if (r.topi === 'piring') { const m = mt(r.warnaTopi, .7); putar([[18.6, 157.6], [23, 156.9], [27.4, 155.6], [27.9, 155.8], [27.6, 156.5], [23, 158.4], [20.2, 160.4], [18.9, 164], [16.8, 168.6], [12.6, 172.8], [6.8, 175.2], [0, 175.9]], m, v => { v.y += (v.z - 1) * .05 + 1.1 * (v.x * v.x) / 760; }); }
    if (r.topi === 'baret') { const m = mt(r.warnaTopi, .95); putar([[18.8, 154.8], [19.3, 154.6], [19.5, 156], [19.2, 157.6], [18.7, 157.8]], mt('#241f22', .6), v => { v.y += (v.z - 1) * .08; });   // pita kulit
      putar([[18.7, 157], [20.6, 158.6], [23.4, 161.2], [23.6, 163.6], [21.2, 166.6], [15, 169.6], [7, 171.4], [0, 172]], m, v => { v.y += (v.z - 1) * .08; const a = hl((v.y - 157) / 7); v.x -= 4.2 * a; v.y += a * (v.x * .3 + 4.6); }); }   // kain jatuh ke sisi kanan tokoh
    const OR = root.YTOrangTripo; if (OR && (r.gaya || r.topi || r.janggut || r.kacamata)) OR.kepala(THREE, R, r.gaya ? r : { ...r, kumis: null }, peta, { G, mt, putar });
    if (r.kumis && peta && !(OR && r.gaya)) { const z = (x, y) => { const i = Math.round((x + peta.lx) / (2 * peta.lx) * (peta.nx - 1)), j = Math.round((y - peta.y0) / (peta.y1 - peta.y0) * (peta.ny - 1)); return peta.z[j * peta.nx + i] ?? 17; }, m = mt(r.kumis, .95);
      for (const s of [-1, 1]) { const T = [[-.5, 136.8], [1.6, 137], [3.2, 136.5], [4.9, 135.9], [6.2, 136.5]].map(([x, y]) => new THREE.Vector3(s * x, y, z(s * x, y) + .35)), kv = new THREE.CatmullRomCurve3(T), g = new THREE.TubeGeometry(kv, 24, 1, 10), a = g.attributes.position; for (let i = 0; i <= 24; i++) { const c = kv.getPointAt(i / 24), q = 1.25 * Math.pow(1 - i / 24, .55) * (.8 + .2 * hl(i / 5)) + .1; for (let j = 0; j <= 10; j++) { const e = i * 11 + j; a.setXYZ(e, c.x + (a.getX(e) - c.x) * q, c.y + (a.getY(e) - c.y) * q, c.z + (a.getZ(e) - c.z) * q * .8); } } tambah(g, m); } }
    const bk = OR && OR.bentuk(r); if (bk) for (const m of G.children) { const a = m.geometry.attributes.position, v = new THREE.Vector3(), N = m.geometry.attributes.normal.clone(); for (let i = 0; i < a.count; i++) { bk(v.fromBufferAttribute(a, i)); a.setXYZ(i, v.x, v.y, v.z); } m.geometry.setAttribute('normal', N); }
    return G;
  }
  root.YTRagamTripo = { RESEP, terap };
})(typeof window !== 'undefined' ? window : globalThis);
