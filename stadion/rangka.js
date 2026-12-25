/* Rangka stadion: penumpuk bentuk (satu mesh per bahan) dan denah melengkung. Dipakai stadion.js dan ruang.js.
   Meter, y ke atas. U = tribun utama (z negatif), T = kanan (+x), S = seberang (+z), B = kiri (-x). */
(function (root) {
  const V = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], kali: (a, s) => [a[0] * s, a[1] * s, a[2] * s], silang: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, antara: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] };
  const urut = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // bahan ditulis '#hex' atau '#hex|jenis': kaca (tembus), licin, logam, sinar (menyala), kain
  const JENIS = { kaca: { transparent: true, opacity: .34, roughness: .1, depthWrite: false }, susu: { transparent: true, opacity: .62, roughness: .5, depthWrite: false }, licin: { roughness: .22 }, cat: { roughness: .42 }, logam: { roughness: .42, metalness: .25 }, sinar: { sinar: 1 }, kain: { roughness: 1 }, bening: { transparent: true, opacity: .2, roughness: .06, depthWrite: false, kaca: 1 }, dalam: { roughness: .85, dalam: 1 } };
  const simpan = new Map();
  // kaca: tembus pandang dari depan, memantulkan langit dan awan kalau dilihat miring
  function bening(m) { m.customProgramCacheKey = () => 'bening'; m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKc;').replace('#include <project_vertex>', '#include <project_vertex>\nvKc = (modelMatrix * vec4(transformed, 1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vKc;').replace('#include <opaque_fragment>', `vec3 kv = normalize(vViewPosition), kn = normalize(cross(dFdx(vKc), dFdy(vKc))), kp = normalize(vKc - cameraPosition); float kc = abs(dot(kn, kp)), kf = pow(1. - kc, 2.6); vec3 kr = reflect(kp, kn);
 float ka = sin(kr.x * 5. + kr.y * 9. + vKc.x * .05) * sin(kr.z * 6. - kr.y * 7. + vKc.z * .05) + .5 * sin(kr.x * 13. + kr.z * 11.); vec3 kl = kr.y > 0. ? mix(vec3(.42, .68, .86), vec3(.08, .28, .58), smoothstep(0., .6, kr.y)) : vec3(.36, .37, .33); kl = mix(kl, vec3(.95), smoothstep(.25, .9, ka) * smoothstep(.02, .2, kr.y) * .75);
 outgoingLight = mix(diffuse * vec3(.12, .3, .46), kl * vec3(.8, .96, 1.06), clamp(.55 + kf, 0., 1.)); diffuseColor.a = clamp(opacity * 1.3 + .85 * kf + .4 * smoothstep(35., 130., length(vViewPosition)), 0., .93);
#include <opaque_fragment>`); }; }
  function bahan(T, k) { if (simpan.has(k)) return simpan.get(k); const [w, j] = k.split('|'), { sinar, kaca, dalam, ...o } = JENIS[j] || {}; const m = new T.MeshStandardMaterial({ color: new T.Color(w), roughness: .78, side: T.DoubleSide, ...o }); if (sinar) { m.emissive = new T.Color(w); m.emissiveIntensity = .75; } if (dalam) { m.emissive = new T.Color(w); m.emissiveIntensity = .24; } if (kaca) bening(m); m.name = k; simpan.set(k, m); return m; }

  class Tumpuk {
    constructor(T, nama) { this.T = T; this.nama = nama; this.m = new Map(); this.at = null; }
    e(k) { let b = this.m.get(k); if (!b) this.m.set(k, b = { p: [], n: [], i: [] }); return b; }
    // semua titik bisa dipindah: at = { x, y, z, ry }
    di(x, y, z, ry, isi) { const l = this.at; this.at = { x, y, z, c: Math.cos(ry), s: Math.sin(ry), l }; isi(this); this.at = l; return this; }
    w(p) { let a = this.at; while (a) { p = [a.x + p[0] * a.c + p[2] * a.s, a.y + p[1], a.z - p[0] * a.s + p[2] * a.c]; a = a.l; } return p; }
    poli(k, L) { if (this.at) L = L.map(p => this.w(p)); let n = [0, 0, 0]; for (let i = 1; i < L.length - 1; i++) n = V.add(n, V.silang(V.sub(L[i], L[0]), V.sub(L[i + 1], L[0]))); if (Math.hypot(...n) < 1e-7) return; n = V.norm(n); const b = this.e(k), o = b.p.length / 3; for (const p of L) { b.p.push(...p); b.n.push(...n); } for (let i = 1; i < L.length - 1; i++) b.i.push(o, o + i, o + i + 1); }
    q(k, a, b, c, d) { this.poli(k, [a, b, c, d]); }
    mesh(k, P, N, I) { const b = this.e(k), o = b.p.length / 3; for (const p of P) b.p.push(...this.w(p)); const nol = this.w([0, 0, 0]); for (const n of N) b.n.push(...V.sub(this.w(n), nol)); for (const i of I) b.i.push(o + i); }
    // balok: pusat alas (x, y0, z), lebar w (x), tinggi h, dalam d (z), putar ry
    kotak(k, x, y0, z, w, h, d, ry = 0) { const c = Math.cos(ry), s = Math.sin(ry), t = (a, b, e) => [x + a * c + e * s, y0 + b, z - a * s + e * c], X = w / 2, Z = d / 2; const A = [t(-X, 0, Z), t(X, 0, Z), t(X, h, Z), t(-X, h, Z), t(-X, 0, -Z), t(X, 0, -Z), t(X, h, -Z), t(-X, h, -Z)]; for (const [a, b, e, f] of [[0, 1, 2, 3], [5, 4, 7, 6], [1, 5, 6, 2], [4, 0, 3, 7], [3, 2, 6, 7], [4, 5, 1, 0]]) this.poli(k, [A[a], A[b], A[e], A[f]]); }
    pipa(k, L, r, n = 6, tutup = true) { const r0 = Array.isArray(r) ? r : L.map(() => r); let u = null; const G = L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], t = V.norm(V.sub(b, a)); if (!u) u = V.norm(V.silang(t, Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0])); else u = V.norm(V.sub(u, V.kali(t, u[0] * t[0] + u[1] * t[1] + u[2] * t[2]))); const v = V.silang(t, u); return urut(n, j => { const g = j / n * 2 * Math.PI; return V.add(V.kali(u, Math.cos(g)), V.kali(v, Math.sin(g))); }); });
      const P = [], N = [], I = []; L.forEach((p, i) => G[i].forEach(g => { P.push(V.add(p, V.kali(g, r0[i]))); N.push(g); })); for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; I.push(a, b, a + n, b, b + n, a + n); } this.mesh(k, P, N, I); if (tutup) for (const [i, bal] of [[0, 1], [L.length - 1, 0]]) { const c = G[i].map(g => V.add(L[i], V.kali(g, r0[i]))); this.poli(k, bal ? c.slice().reverse() : c); } }
    tabung(k, x, y0, z, r, h, n = 16, r1 = r) { this.pipa(k, [[x, y0, z], [x, y0 + h, z]], [r, r1], n); }
    bola(k, x, y, z, r, n = 10, ry = r) { const P = [], N = [], I = [], m = Math.max(4, n >> 1); for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const a = i / m * Math.PI, b = j / n * 2 * Math.PI, v = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)]; P.push([x + v[0] * r, y + v[1] * ry, z + v[2] * r]); N.push(v); } for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j; I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } this.mesh(k, P, N, I); }
    // bidang datar bebas: L = [[a, b], …], petakan(a, b) → titik
    bidang(k, L, petakan) { const T = this.T, I = T.ShapeUtils.triangulateShape(L.map(([a, b]) => new T.Vector2(a, b)), []); for (const t of I) this.poli(k, t.map(i => petakan(...L[i]))); }
    // sapuan profil P (daftar [d, y]) sepanjang petak S dari u0 ke u1
    pita(k, S, P, u0 = -1, u1 = 1, n = 0) { n = n || Math.max(1, Math.ceil((u1 - u0) / 2 * S.pecah)); for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n; for (let j = 0; j < P.length - 1; j++) this.poli(k, [S.t(a, ...P[j]), S.t(b, ...P[j]), S.t(b, ...P[j + 1]), S.t(a, ...P[j + 1])]); } }
    balok(k, S, d0, d1, y0, y1, u0 = -1, u1 = 1, ujung = true) { this.pita(k, S, [[d0, y0], [d0, y1], [d1, y1], [d1, y0], [d0, y0]], u0, u1); if (ujung) for (const u of [u0, u1]) this.poli(k, [S.t(u, d0, y0), S.t(u, d1, y0), S.t(u, d1, y1), S.t(u, d0, y1)]); }
    pasang(S, u, d, y, isi) { const [x, , z] = S.t(u, d, 0); return this.di(x, y, z, S.ry(u), isi); }   // isi digambar di titik asal, depan (+z) menghadap lapangan
    jadi() { const T = this.T, g = new T.Group(); g.name = this.nama; for (const [k, b] of this.m) { if (!b.i.length) continue; const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); G.setIndex(b.i); const h = new T.Mesh(G, bahan(T, k)); h.name = this.nama + ':' + k; h.castShadow = !/kaca|susu|sinar|bening/.test(k); h.receiveShadow = true; g.add(h); } return g; }
  }

  // denah: persegi bersudut bulat (jari r) yang sisinya boleh menggembung (sudut bx, bz dalam radian)
  function denah({ hx, hz, r, bx = 0, bz = 0, petak = 6.4, buka = false }) {
    bx = Math.max(bx, 4e-4); bz = Math.max(bz, 4e-4); const a = Math.tan(bz / 2), b = Math.tan(bx / 2), p = hx + r * (Math.sin(bx) - Math.cos(bz)), q = hz + r * (Math.sin(bz) - Math.cos(bx)); const Lt = (q - p * b) / (1 - a * b), Lu = p - Lt * a, Ru = Lu / Math.sin(bx), Rt = Lt / Math.sin(bz);
    const pi = Math.PI, busur = []; const cu = -hz + Ru, ct = hx - Rt; busur.push({ sisi: 'U', C: [0, cu], R: Ru, a: 0, h: bx }, { sisi: 'T', C: [ct, 0], R: Rt, a: pi / 2, h: bz }, { sisi: 'S', C: [0, -cu], R: Ru, a: pi, h: bx }, { sisi: 'B', C: [-ct, 0], R: Rt, a: -pi / 2, h: bz });
    const nU = [Math.sin(bx), -Math.cos(bx)], pU = [Ru * nU[0], cu + Ru * nU[1]], cx = pU[0] - r * nU[0], cz = pU[1] - r * nU[1], h = (pi / 2 - bx - bz) / 2, m = (bx + pi / 2 - bz) / 2;
    busur.push({ sisi: 'UT', C: [cx, cz], R: r, a: m, h }, { sisi: 'TS', C: [cx, -cz], R: r, a: pi - m, h }, { sisi: 'SB', C: [-cx, -cz], R: r, a: pi + m, h }, { sisi: 'BU', C: [-cx, cz], R: r, a: -m, h });
    const P = {}; for (const s of busur) { const sudut = s.sisi.length > 1; let n = sudut ? Math.max(2, Math.round((s.R + 10) * 2 * s.h / 7.5)) : Math.max(3, Math.round(s.R * 2 * s.h / petak)); if (!sudut && n % 2 === 0) n++; const al = s.h / n;
      P[s.sisi] = urut(n, i => { const f0 = s.a - s.h + al * (2 * i + 1), S = { sisi: s.sisi, sudut, i, n, f0, al, R: s.R, C: s.C, pecah: Math.max(1, Math.ceil(al * 2 / .11)), t: (u, d, y) => { const f = f0 + u * al; return [s.C[0] + (s.R + d) * Math.sin(f), y, s.C[1] - (s.R + d) * Math.cos(f)]; }, ry: u => -(f0 + u * al), L: d => (s.R + d) * al }; return S; }); }   // L(d) = setengah lebar petak di jarak d
    return { P, urutan: ['U', 'UT', 'T', 'TS', 'S', 'SB', 'B', 'BU'], hx, hz, Lu, Lt, turun: x => Ru - Math.sqrt(Math.max(0, Ru * Ru - x * x)) };
  }
  // pintu lobi di dinding belakang gedung utama: dipakai bersama oleh ruang.js (dari dalam) dan stadion.js (dari luar)
  const lobi = (id, tx) => { const b = [...(id || 'x')].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7), cermin = tx < -4 ? -1 : tx > 4 ? 1 : b & 1 ? 1 : -1; return { cermin, x: cermin * -2.55 }; };
  const acak = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const campur = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  root.YTRangka = { V, urut, bahan, Tumpuk, denah, acak, lobi, campur, gelap: (w, t = .25) => campur(w, '#14181c', t), terang: (w, t = .3) => campur(w, '#ffffff', t) };
})(typeof window !== 'undefined' ? window : globalThis);
