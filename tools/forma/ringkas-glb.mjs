// Mengecilkan GLB hasil Sculta tanpa mengubah bentuk: catatan permukaan dibuang, bagian sebahan digabung, titik disimpan 16 bit dan arah permukaan 8 bit.
//   node tools/forma/ringkas-glb.mjs assets/forma/ruang-*.glb
import fs from 'node:fs';
const NK = { SCALAR: 1, VEC3: 3 }, JENIS = { 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const kali = (a, b) => { const o = Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const matriks = n => { if (n.matrix) return n.matrix; const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [a, b, c] = n.scale || [1, 1, 1], t = n.translation || [0, 0, 0];
  return [(1 - 2 * (y * y + z * z)) * a, 2 * (x * y + z * w) * a, 2 * (x * z - y * w) * a, 0, 2 * (x * y - z * w) * b, (1 - 2 * (x * x + z * z)) * b, 2 * (y * z + x * w) * b, 0, 2 * (x * z + y * w) * c, 2 * (y * z - x * w) * c, (1 - 2 * (x * x + y * y)) * c, 0, ...t, 1]; };
for (const f of process.argv.slice(2)) {
  const b = fs.readFileSync(f), nj = b.readUInt32LE(12), j = JSON.parse(b.toString('utf8', 20, 20 + nj)), bin = b.subarray(28 + nj);
  if (j.asset.generator === 'ringkas-glb') { console.log(f, 'sudah ringkas'); continue; }
  const baca = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], n = NK[a.type], C = JENIS[a.componentType], o = (v.byteOffset || 0) + (a.byteOffset || 0); if (v.byteStride && v.byteStride !== n * C.BYTES_PER_ELEMENT) throw Error('jarak data tidak didukung'); return new C(bin.buffer.slice(bin.byteOffset + o, bin.byteOffset + o + a.count * n * C.BYTES_PER_ELEMENT)); };
  const grup = new Map(), lihat = (i, M) => { const n = j.nodes[i], W = kali(M, matriks(n)); if (n.mesh !== undefined) for (const p of j.meshes[n.mesh].primitives) {
    const m = j.materials[p.material], k = JSON.stringify([m.pbrMetallicRoughness, m.alphaMode, m.emissiveFactor]); let g = grup.get(k); if (!g) grup.set(k, g = { m, p: [], n: [], i: [] });
    const P = baca(p.attributes.POSITION), N = baca(p.attributes.NORMAL), I = p.indices === undefined ? P.map((_, q) => q).slice(0, P.length / 3) : baca(p.indices), o = g.p.length / 3;
    for (let q = 0; q < P.length; q += 3) for (let r = 0; r < 3; r++) g.p.push(W[r] * P[q] + W[4 + r] * P[q + 1] + W[8 + r] * P[q + 2] + W[12 + r]);
    for (let q = 0; q < N.length; q += 3) { const v = [0, 1, 2].map(r => W[r] * N[q] + W[4 + r] * N[q + 1] + W[8 + r] * N[q + 2]), l = Math.hypot(...v) || 1; g.n.push(...v.map(x => x / l)); }
    for (const q of I) g.i.push(q + o); } for (const c of n.children || []) lihat(c, W); };
  for (const i of j.scenes[j.scene || 0].nodes) lihat(i, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; for (const g of grup.values()) g.p.forEach((v, q) => { lo[q % 3] = Math.min(lo[q % 3], v); hi[q % 3] = Math.max(hi[q % 3], v); });
  const tengah = lo.map((v, q) => (v + hi[q]) / 2), s = Math.max(...lo.map((v, q) => (hi[q] - v) / 2)), G = { asset: { version: '2.0', generator: 'ringkas-glb' }, extensionsUsed: ['KHR_mesh_quantization'], extensionsRequired: ['KHR_mesh_quantization'], scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, translation: tengah, scale: [s, s, s] }], meshes: [{ primitives: [] }], materials: [], accessors: [], bufferViews: [] };
  const isi = []; let pj = 0; const simpan = (d, stride, target) => { const u = Buffer.from(d.buffer, d.byteOffset, d.byteLength), pad = Buffer.alloc((4 - u.length % 4) % 4); G.bufferViews.push({ buffer: 0, byteOffset: pj, byteLength: u.length, target, ...(stride && { byteStride: stride }) }); isi.push(u, pad); pj += u.length + pad.length; return G.bufferViews.length - 1; };
  for (const g of grup.values()) { // titik kembar disatukan
    const peta = new Map(), P = [], N = [], I = g.i.map(q => { const v = [0, 1, 2].map(r => Math.round((g.p[q * 3 + r] - tengah[r]) / s * 32767)), n = [0, 1, 2].map(r => Math.round(g.n[q * 3 + r] * 127)), k = v + '/' + n; let i = peta.get(k); if (i === undefined) { peta.set(k, i = P.length / 4); P.push(...v, 0); N.push(...n, 0); } return i; }), T = []; for (let q = 0; q < I.length; q += 3) if (I[q] !== I[q + 1] && I[q + 1] !== I[q + 2] && I[q] !== I[q + 2]) T.push(I[q], I[q + 1], I[q + 2]);
    const n = P.length / 4, mn = [0, 1, 2].map(r => { let a = 32767; for (let q = r; q < P.length; q += 4) a = Math.min(a, P[q]); return a; }), mx = [0, 1, 2].map(r => { let a = -32767; for (let q = r; q < P.length; q += 4) a = Math.max(a, P[q]); return a; }), a = G.accessors.length;
    G.accessors.push({ bufferView: simpan(new Int16Array(P), 8, 34962), componentType: 5122, normalized: true, count: n, type: 'VEC3', min: mn, max: mx }, { bufferView: simpan(new Int8Array(N), 4, 34962), componentType: 5120, normalized: true, count: n, type: 'VEC3' }, { bufferView: simpan(n > 65535 ? new Uint32Array(T) : new Uint16Array(T), 0, 34963), componentType: n > 65535 ? 5125 : 5123, count: T.length, type: 'SCALAR' });
    const { extras, ...m } = g.m; G.materials.push(m); G.meshes[0].primitives.push({ attributes: { POSITION: a, NORMAL: a + 1 }, indices: a + 2, material: G.materials.length - 1 }); }
  G.buffers = [{ byteLength: pj }]; let t = Buffer.from(JSON.stringify(G)); t = Buffer.concat([t, Buffer.alloc((4 - t.length % 4) % 4, 32)]); const B = Buffer.concat(isi), h = Buffer.alloc(20), c = Buffer.alloc(8);
  h.write('glTF'); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + t.length + B.length, 8); h.writeUInt32LE(t.length, 12); h.write('JSON', 16); c.writeUInt32LE(B.length, 0); c.write('BIN\0', 4); fs.writeFileSync(f, Buffer.concat([h, t, c, B]));
  console.log(f.split('/').pop(), (b.length / 1024).toFixed(0), '→', (fs.statSync(f).size / 1024).toFixed(0), 'KB');
}
