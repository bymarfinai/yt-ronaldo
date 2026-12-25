// Alat bantu, bahan, dan barang kecil bersama untuk semua generator aset bola (kit-bola, kit-stadion, kit-ruang).
import fs from 'node:fs';

/* ---------- alat bantu ---------- */
export const f = n => +(+n).toFixed(4);
export const P = (...a) => `(${a.map(f).join(',')})`;
export const titik = a => `[${a.map(p => P(...p)).join(',')}]`;
export const rgb = h => [1, 3, 5].map(i => f(parseInt(h.slice(i, i + 2), 16) / 255));
export const M = (nama, warna, kasar = .7, alfa = 1) => `mat("${nama}", color=${P(...rgb(warna))}, roughness=${kasar}${alfa < 1 ? `, alpha=${alfa}, double_sided=true` : ''})`;
export const pindah = (e, x, y, z) => `${e} | move${P(x, y, z)}`;
export const putar = (e, a, b, c) => `${e} | rot${P(a, b, c)}`;
export const kotak = (w, d, t, x = 0, y = 0, z = 0, b = .02, rot = null) => `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)},segs=3)` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
export const tabung = (r, t, x = 0, y = 0, z = 0, sumbu = 'z', b = 0, seg = 28) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu})${b ? ` | bevel(sharp,${f(b)},segs=3)` : ''} | move${P(x, y, z)}`;
export const bubut = (profil, seg = 40) => `revolve(${titik(profil)}, segs=${seg})`;
export const cincin = (R, r, x = 0, y = 0, z = 0, rot = null, seg = 32) => `torus(${f(R)},${f(r)},segs=${seg})${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
export const pipa = (a, r) => `tube(${titik(a)},r=${f(r)})`;
export const bulat = (a, b, c, x = 0, y = 0, z = 0, seg = 28, rot = null) => `sphere(1,segs=${seg}) | scale${P(a, b, c)}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
export const muka = (p, tebal, y = 0, b = .015) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)})${b ? ` | bevel(sharp,${f(b)},segs=3)` : ''} | rot(90,0,0) | move${P(0, y, 0)}`;   // profil muka (x, z), tebal di y
export const samping = (p, tebal, x = 0) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)}) | rot(90,0,90) | move${P(x, 0, 0)}`;                                                // profil samping (y, z), tebal di x
export const satu = a => a.reduce((x, y) => `${x} | add(${y})`);
export const urut = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
export const lingkar = (n, fn, a0 = 0) => urut(n, i => fn(a0 + i * 2 * Math.PI / n, i));
export const geser = (L, x, y, z) => L.map(([n, e, m]) => [n, pindah(e, x, y, z), m]);
// lengkung halus lewat titik kendali (Catmull-Rom)
export function halus(cp, n = 6, tutup = false) {
  const o = [], N = cp.length, g = i => tutup ? cp[(i + N) % N] : cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < (tutup ? N : N - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!tutup) o.push(cp[N - 1]);
  return o;
}

/* ---------- bahan ---------- */
export const PUTIH = M('paint', '#f4f1e8', .55), KREM = M('paint', '#efe2c2', .75), ABU = M('paint', '#aeb6bd', .55), ARANG = M('rubber', '#33373f', .8), HITAM = M('black', '#22242a', .6);
export const MERAH = M('paint', '#d8322f', .6), BIRU = M('paint', '#2467c9', .55), BIRU_TUA = M('paint', '#1d3a78', .65), TOSKA = M('paint', '#1fa79a', .6), KUNING = M('paint', '#f7bf2b', .55), HIJAU = M('paint', '#2f8f4a', .7), ORANYE = M('paint', '#f07c2a', .55);
export const KAYU = M('oak', '#d39a58', .75), KAYU_TUA = M('oak', '#9a6236', .75), BAMBU = M('wood', '#e0b95a', .7), BAMBU_TUA = M('wood', '#a87b32', .75), TALI = M('rope', '#8c5a34', .95), BATU = M('stone', '#9aa09f', .9);
export const EMAS = M('brass', '#f5b82e', .3), EMAS_TUA = M('brass', '#cf8a1a', .4), KACA = M('glass', '#bfe6f7', .15, .32), AIR = M('glass', '#6cc4ee', .15, .7), LAMPU = M('skyglass', '#fff6d8', .4), RUMPUT = M('paint', '#4fa03f', .9);

/* ---------- barang kecil yang dipakai berulang; kembalian = [[nama, bentuk, bahan], …] ---------- */
// botol minum pemain, tinggi ±.2, tapak di z = 0
export const botol = (n, w) => [
  [n + '_badan', bubut([[0, 0], [.034, 0], [.038, .006], [.038, .06], [.032, .078], [.038, .096], [.038, .135], [.022, .158], [0, .158]], 24), AIR],
  [n + '_tutup', bubut([[0, .155], [.024, .155], [.024, .178], [.011, .184], [.011, .2], [0, .204]], 20), w],
  [n + '_label', bubut([[0, .1], [.0395, .1], [.0395, .13], [0, .13]], 24), w]];
// sepatu bola, ujung di -y, tapak di z = 0
export const sepatu = (n, w) => [
  [n + '_badan', `${bulat(.052, .1, .045, 0, -.03, .052)} | smooth_add(${bulat(.048, .055, .06, 0, .055, .066)}, r=0.03) | cut(${bulat(.032, .04, .04, 0, .055, .13)})`, w],
  [n + '_sol', `${bulat(.054, .108, .02, 0, -.022, .026)}`, HITAM],
  [n + '_pul', satu([[-.026, -.09], [.026, -.09], [-.03, -.03], [.03, -.03], [-.024, .055], [.024, .055]].map(([x, y]) => tabung(.009, .024, x, y, .012, 'z', 0, 10))), HITAM],
  [n + '_tali', satu([-.062, -.04, -.018].map((y, i) => tabung(.006, .05, 0, y, .098 - Math.abs(i - 1) * .003 + i * .003, 'x', 0, 10))), PUTIH]];
// baju gantung polos menghadap -y; titik (0,0,0) = kait gantungan
export const kaus = (n, w, w2) => [
  [n + '_gantungan', `${pipa(halus([[0, 0, -.1], [0, 0, -.05], [.022, 0, -.025], [.016, 0, .006], [-.012, 0, .012], [-.02, 0, -.01]], 5), .007)}`, ABU],
  [n + '_badan', muka(halus([[-.07, -.09], [-.16, -.115], [-.275, -.25], [-.215, -.32], [-.165, -.27], [-.17, -.45], [-.18, -.61], [0, -.62], [.18, -.61], [.17, -.45], [.165, -.27], [.215, -.32], [.275, -.25], [.16, -.115], [.07, -.09], [0, -.125]], 5, true).reverse(), .1, 0, .03), w],
  [n + '_kerah', pipa(halus([[-.074, -.03, -.088], [0, -.052, -.135], [.074, -.03, -.088], [0, .035, -.098]], 6, true).concat([[-.074, -.03, -.088]]), .012), w2],
  [n + '_lis', satu([-1, 1].map(s => putar('box(0.09,0.108,0.022) | bevel(sharp,0.008,segs=2)', 0, s * -49, 0) + ` | move${P(s * .24, 0, -.288)}`)), w2]];

/* ---------- bentuk siap pakai ---------- */
// balok dan tabung dengan ALAS di z0 (bukan pusatnya)
export const K = (w, d, t, x = 0, y = 0, z0 = 0, b = .015, rot = null) => `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)},segs=2)` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z0 + t / 2)}`;
export const T = (r, t, x = 0, y = 0, z0 = 0, b = 0, seg = 18) => tabung(r, t, x, y, z0 + t / 2, 'z', b, seg);
export const bola = (n, x, y, z, r = .11, w = PUTIH, w2 = HITAM) => { const AU = (1 + Math.sqrt(5)) / 2, S = []; for (const a of [-1, 1]) for (const b of [-AU, AU]) S.push([0, a, b], [a, b, 0], [b, 0, a]);
  return [[n, bulat(r, r, r, x, y, z, 20), w], [n + '_panel', satu(S.map(v => { const l = Math.hypot(...v), q = v.map(c => c / l); return `cyl(${f(r * .36)},${f(r * .1)},segs=5) | rot${P(0, Math.acos(q[2]) * 57.2958, Math.atan2(q[1], q[0]) * 57.2958)} | move${P(x + q[0] * r * .915, y + q[1] * r * .915, z + q[2] * r * .915)}`; })), w2]]; };
// lembar kain, daun, atau pita: fn(u, v) → [x, y, z] untuk u, v 0 … 1
export const kain = (fn, nu = 10, nv = 4, t = .012) => `sheet([${urut(nv + 1, j => `[${urut(nu + 1, i => P(...fn(i / nu, j / nv))).join(',')}]`).join(',')}], t=${t})`;
export const denah = (p, z0, z1, b = .02) => `extrude2d(${titik(p)}, z0=${f(z0)}, z1=${f(z1)})${b ? ` | bevel(sharp,${f(b)},segs=2)` : ''}`;   // profil denah (x, y) berlawanan jarum jam

/* ---------- penulis berkas ----------
   Bagian = [nama, bentuk, bahan] atau [nama, bentuk, bahan, letak] dengan letak = [[x, y, z, putar°], …] (dicetak sekali, dipasang berkali-kali). */
export const jajar = (L, letak) => L.map(([n, e, m]) => [n, e, m, letak]);
export function tulis(kunci, bagian, dari) {
  const baris = [];
  bagian.forEach(([n, e, m, letak], i) => {
    const id = `${n.replace(/-/g, 'm')}_${i}`;
    if (!letak) { baris.push(`${id} = ${e} | ${m}`); return; }
    if (!letak.length) return;
    baris.push(`_p${i} = ${e} | ${m}`);
    for (let a = 0; a < letak.length; a += 500) { const l = letak.slice(a, a + 500); baris.push(`inst(_p${i}, at=[${l.map(p => P(p[0], p[1], p[2])).join(',')}], rot=[${l.map(p => P(0, 0, p[3] || 0)).join(',')}], name="${id}_${a}_")`); }
  });
  fs.mkdirSync('assets/forma/src', { recursive: true });
  fs.writeFileSync(`assets/forma/src/${kunci}.forma`, `# ${kunci} (dibuat oleh tools/forma/${dari}; edit generatornya, bukan file ini)\n# Meter; depan -Y; rancangan sendiri, tanpa logo atau tulisan.\n${baris.join('\n')}\n`);
  console.log(kunci, baris.length, 'baris');
}
