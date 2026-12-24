// Kit aset cerita bola (Sculta): gaya mainan kartun, serasi dengan bola/tokoh/ronaldo.glb.
// Meter ukuran asli untuk tokoh 1,75 m; x = lebar, y = kedalaman, DEPAN di -y, z = atas, tapak di z = 0.
// Proporsi mengikuti badan kartun, bukan orang sungguhan: lutut .44, pinggul .74, bahu 1.04, lengan .33 (jadi dudukan .36 dalam ±.4, meja .6).
// Rancangan sendiri: tanpa logo, lambang, merek, tulisan, atau angka.
// Pakai: node tools/forma/kit-bola.mjs → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma/forma-build.mjs <kunci>
import fs from 'node:fs';
const OUT = 'assets/forma/src';

/* ---------- alat bantu ---------- */
const f = n => +(+n).toFixed(4);
const P = (...a) => `(${a.map(f).join(',')})`;
const titik = a => `[${a.map(p => P(...p)).join(',')}]`;
const rgb = h => [1, 3, 5].map(i => f(parseInt(h.slice(i, i + 2), 16) / 255));
const M = (nama, warna, kasar = .7, alfa = 1) => `mat("${nama}", color=${P(...rgb(warna))}, roughness=${kasar}${alfa < 1 ? `, alpha=${alfa}, double_sided=true` : ''})`;
const pindah = (e, x, y, z) => `${e} | move${P(x, y, z)}`;
const putar = (e, a, b, c) => `${e} | rot${P(a, b, c)}`;
const kotak = (w, d, t, x = 0, y = 0, z = 0, b = .02, rot = null) => `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)},segs=3)` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const tabung = (r, t, x = 0, y = 0, z = 0, sumbu = 'z', b = 0, seg = 28) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu})${b ? ` | bevel(sharp,${f(b)},segs=3)` : ''} | move${P(x, y, z)}`;
const bubut = (profil, seg = 40) => `revolve(${titik(profil)}, segs=${seg})`;
const cincin = (R, r, x = 0, y = 0, z = 0, rot = null, seg = 32) => `torus(${f(R)},${f(r)},segs=${seg})${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const pipa = (a, r) => `tube(${titik(a)},r=${f(r)})`;
const bulat = (a, b, c, x = 0, y = 0, z = 0, seg = 28, rot = null) => `sphere(1,segs=${seg}) | scale${P(a, b, c)}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const muka = (p, tebal, y = 0, b = .015) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)})${b ? ` | bevel(sharp,${f(b)},segs=3)` : ''} | rot(90,0,0) | move${P(0, y, 0)}`;   // profil muka (x, z), tebal di y
const samping = (p, tebal, x = 0) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)}) | rot(90,0,90) | move${P(x, 0, 0)}`;                                                // profil samping (y, z), tebal di x
const satu = a => a.reduce((x, y) => `${x} | add(${y})`);
const urut = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const lingkar = (n, fn, a0 = 0) => urut(n, i => fn(a0 + i * 2 * Math.PI / n, i));
const geser = (L, x, y, z) => L.map(([n, e, m]) => [n, pindah(e, x, y, z), m]);
// lengkung halus lewat titik kendali (Catmull-Rom)
function halus(cp, n = 6, tutup = false) {
  const o = [], N = cp.length, g = i => tutup ? cp[(i + N) % N] : cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < (tutup ? N : N - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!tutup) o.push(cp[N - 1]);
  return o;
}

/* ---------- bahan ---------- */
const PUTIH = M('paint', '#f4f1e8', .55), KREM = M('paint', '#efe2c2', .75), ABU = M('paint', '#aeb6bd', .55), ARANG = M('rubber', '#33373f', .8), HITAM = M('black', '#22242a', .6);
const MERAH = M('paint', '#d8322f', .6), BIRU = M('paint', '#2467c9', .55), BIRU_TUA = M('paint', '#1d3a78', .65), TOSKA = M('paint', '#1fa79a', .6), KUNING = M('paint', '#f7bf2b', .55), HIJAU = M('paint', '#2f8f4a', .7), ORANYE = M('paint', '#f07c2a', .55);
const KAYU = M('oak', '#d39a58', .75), KAYU_TUA = M('oak', '#9a6236', .75), BAMBU = M('wood', '#e0b95a', .7), BAMBU_TUA = M('wood', '#a87b32', .75), TALI = M('rope', '#8c5a34', .95), BATU = M('stone', '#9aa09f', .9);
const EMAS = M('brass', '#f5b82e', .3), EMAS_TUA = M('brass', '#cf8a1a', .4), KACA = M('glass', '#bfe6f7', .15, .32), AIR = M('glass', '#6cc4ee', .15, .7), LAMPU = M('skyglass', '#fff6d8', .4), RUMPUT = M('paint', '#4fa03f', .9);

/* ---------- barang kecil yang dipakai berulang; kembalian = [[nama, bentuk, bahan], …] ---------- */
// botol minum pemain, tinggi ±.2, tapak di z = 0
const botol = (n, w) => [
  [n + '_badan', bubut([[0, 0], [.034, 0], [.038, .006], [.038, .06], [.032, .078], [.038, .096], [.038, .135], [.022, .158], [0, .158]], 24), AIR],
  [n + '_tutup', bubut([[0, .155], [.024, .155], [.024, .178], [.011, .184], [.011, .2], [0, .204]], 20), w],
  [n + '_label', bubut([[0, .1], [.0395, .1], [.0395, .13], [0, .13]], 24), w]];
// sepatu bola, ujung di -y, tapak di z = 0
const sepatu = (n, w) => [
  [n + '_badan', `${bulat(.052, .1, .045, 0, -.03, .052)} | smooth_add(${bulat(.048, .055, .06, 0, .055, .066)}, r=0.03) | cut(${bulat(.032, .04, .04, 0, .055, .13)})`, w],
  [n + '_sol', `${bulat(.054, .108, .02, 0, -.022, .026)}`, HITAM],
  [n + '_pul', satu([[-.026, -.09], [.026, -.09], [-.03, -.03], [.03, -.03], [-.024, .055], [.024, .055]].map(([x, y]) => tabung(.009, .024, x, y, .012, 'z', 0, 10))), HITAM],
  [n + '_tali', satu([-.062, -.04, -.018].map((y, i) => tabung(.006, .05, 0, y, .098 - Math.abs(i - 1) * .003 + i * .003, 'x', 0, 10))), PUTIH]];
// baju gantung polos menghadap -y; titik (0,0,0) = kait gantungan
const kaus = (n, w, w2) => [
  [n + '_gantungan', `${pipa(halus([[0, 0, -.1], [0, 0, -.05], [.022, 0, -.025], [.016, 0, .006], [-.012, 0, .012], [-.02, 0, -.01]], 5), .007)}`, ABU],
  [n + '_badan', muka(halus([[-.07, -.09], [-.16, -.115], [-.275, -.25], [-.215, -.32], [-.165, -.27], [-.17, -.45], [-.18, -.61], [0, -.62], [.18, -.61], [.17, -.45], [.165, -.27], [.215, -.32], [.275, -.25], [.16, -.115], [.07, -.09], [0, -.125]], 5, true).reverse(), .1, 0, .03), w],
  [n + '_kerah', pipa(halus([[-.074, -.03, -.088], [0, -.052, -.135], [.074, -.03, -.088], [0, .035, -.098]], 6, true).concat([[-.074, -.03, -.088]]), .012), w2],
  [n + '_lis', satu([-1, 1].map(s => putar('box(0.09,0.108,0.022) | bevel(sharp,0.008,segs=2)', 0, s * -49, 0) + ` | move${P(s * .24, 0, -.288)}`)), w2]];

/* ---------- aset ---------- */
const ASET = {
  // STADION. Bangku cadangan 5 kursi beratap lengkung bening. Dudukan di z = .5, lantai pijak z = .14.
  'stadion-bangku-cadangan': () => {
    const W = 4.3, X = urut(6, i => -W / 2 + i * W / 5), L = halus([[.78, .1], [.8, .6], [.78, 1.2], [.62, 1.75], [.2, 2.12], [-.35, 2.24], [-.95, 2.16]], 6), belah = L.findIndex(p => p[1] > 1.02);
    const lembar = (a, x0, x1, t) => `sheet([[${a.map(([y, z]) => P(x0, y, z)).join(',')}],[${a.map(([y, z]) => P(x1, y, z)).join(',')}]], t=${t})`;
    const sisi = [...L.slice(belah), [-.55, 1.02]], k = [];
    k.push(['lantai', kotak(W + .34, 1.95, .14, 0, -.02, .07, .04), ARANG], ['bibir_lantai', kotak(W + .2, .09, .05, 0, -.93, .15, .02), KUNING]);
    X.forEach((x, i) => k.push(['rusuk' + i, pipa(L.slice(belah - 1).map(([y, z]) => [x, y, z]), .045), PUTIH], ['ujung' + i, bulat(.056, .056, .056, x, -.95, 2.16), PUTIH]));
    k.push(['palang_depan', tabung(.05, W, 0, -.95, 2.16, 'x'), PUTIH], ['palang_belakang', tabung(.04, W, 0, .79, 1.04, 'x'), PUTIH], ['palang_atas', tabung(.035, W, 0, .2, 2.12, 'x'), PUTIH]);
    k.push(['kaca_atap', lembar(L.slice(belah), -W / 2, W / 2, .018), KACA], ['dinding_belakang', kotak(W, .06, .92, 0, .8, .58, .02), BIRU]);
    k.push(['alur_belakang', satu([.36, .58, .8].map(z => kotak(W - .1, .04, .05, 0, .835, z, .015))), BIRU_TUA]);
    for (const s of [-1, 1]) {
      k.push(['kaca_sisi' + s, samping(sisi, .018, s * W / 2), KACA]);
      k.push(['dinding_sisi' + s, samping([[.76, .12], [.76, 1.02], [-.55, 1.02], [-.72, .8], [-.72, .12]], .07, s * W / 2) + ' | bevel(sharp,0.02,segs=2)', BIRU]);
      k.push(['tiang_sisi' + s, pipa([[s * W / 2, .78, 1.03], [s * W / 2, -.55, 1.03], [s * W / 2, -.74, .8], [s * W / 2, -.74, .14]], .04), PUTIH]);
      k.push(['alur_sisi' + s, kotak(.04, 1.1, .05, s * (W / 2 + .035), .05, .58, .015), BIRU_TUA]);
    }
    urut(5, i => -W / 2 + W / 10 + i * W / 5).forEach((x, i) => k.push(...geser([
      ['kaki' + i, `${tabung(.07, .24, 0, .22, .25)} | add(${tabung(.16, .04, 0, .22, .155, 'z', .012)})`, ABU],
      ['dudukan' + i, kotak(.56, .4, .12, 0, .2, .42, .05), MERAH],
      ['sandaran' + i, kotak(.56, .14, .78, 0, .5, .8, .055, [-9, 0, 0]), MERAH],
      ['sayap' + i, satu([-1, 1].flatMap(s => [kotak(.08, .2, .5, s * .275, .42, .74, .035, [-9, 0, 0]), kotak(.08, .34, .12, s * .275, .22, .46, .035)])), MERAH],
      ['bantal' + i, `${kotak(.38, .33, .05, 0, .2, .475, .02)} | add(${kotak(.36, .05, .5, 0, .432, .79, .02, [-9, 0, 0])})`, PUTIH]], x, 0, 0)));
    // keranjang botol di ujung kanan depan lantai
    k.push(['krat', `${kotak(.42, .22, .14, 0, 0, .21, .02)} | cut(${kotak(.36, .16, .14, 0, 0, .25, .01)}) | move(1.55,-0.66,0)`, KUNING]);
    k.push(['gagang_krat', pindah(pipa(halus([[-.2, 0, .27], [-.19, 0, .43], [0, 0, .47], [.19, 0, .43], [.2, 0, .27]], 6), .014), 1.55, -.66, 0), HITAM]);
    [-.12, 0, .12].forEach((x, i) => k.push(...geser(botol('botol' + i, [MERAH, PUTIH, BIRU][i]), 1.55 + x, -.66, .18)));
    return k;
  },

  // RUANG GANTI. Loker tim tiga petak: lemari atas, baju gantung, bangku empuk, laci sepatu, handuk, tas. Dudukan z = .345.
  'ruangganti-loker-tim': () => {
    const n = 3, B = 1.02, W = n * B, k = [];
    k.push(['kaki', kotak(W + .02, .7, .06, 0, .1, .03, .015), ARANG], ['punggung', kotak(W, .07, 2.13, 0, .42, 1.105, .02), BIRU_TUA], ['atap', kotak(W + .16, .68, .1, 0, .13, 2.2, .035), KAYU]);
    k.push(['bangku', kotak(W + .06, .78, .07, 0, .02, .235, .025), KAYU]);
    k.push(['alas_atas', kotak(W, .52, .05, 0, .17, 1.8, .015), KAYU], ['strip_lampu', kotak(W - .3, .05, .035, 0, -.03, 1.765, .012), LAMPU]);
    urut(n + 1, i => -W / 2 + i * B).forEach((x, i) => k.push(['sekat' + i, `${kotak(.075, .56, 1.95, x, .15, 1.195, .025)} | add(${kotak(.075, .68, .18, x, .1, .14, .02)})`, KAYU]));
    k.push(['rangka_belakang', satu([...[-W / 2 + .05, -B / 2, B / 2, W / 2 - .05].map(x => kotak(.09, .05, 2.04, x, .47, 1.12, .015)), ...[.25, 1.12, 2].map(z => kotak(W - .02, .04, .09, 0, .465, z, .012))]), KAYU_TUA]);
    urut(n, i => (i - 1) * B).forEach((x, i) => {
      const w = [MERAH, MERAH, MERAH][i];
      k.push(['bantal' + i, kotak(B - .12, .68, .09, x, -.02, .3, .035), TOSKA]);
      k.push(['pintu' + i, kotak(B - .11, .05, .3, x, -.08, 1.985, .02), PUTIH], ['gagang' + i, kotak(.2, .04, .03, x, -.115, 1.93, .012), HITAM]);
      k.push(['batang' + i, tabung(.016, B - .06, x, .27, 1.68, 'x'), ABU]);
      k.push(...geser(kaus('baju' + i, w, HIJAU), x, .27, 1.685));
    });
    k.push(['laci', satu([-1, 0, 1].map(i => kotak(B - .13, .05, .13, i * B, -.2, .132, .015)).filter((_, i) => i !== 1)), PUTIH], ['gagang_laci', satu([-1, 1].map(i => kotak(.2, .04, .03, i * B, -.235, .145, .012))), HITAM]);
    // petak tengah terbuka: sepasang sepatu di kolong
    k.push(...geser(sepatu('sepatu_ka', KUNING), .1, -.05, .06), ...geser(sepatu('sepatu_ki', KUNING), -.1, -.05, .06));
    // handuk terlipat dan botol di bangku kiri, tas selempang di bangku kanan
    k.push(['handuk', `${kotak(.34, .3, .05, -B - .16, .06, .37, .022)} | add(${kotak(.33, .29, .05, -B - .155, .06, .418, .022)})`, PUTIH], ['handuk_lis', kotak(.345, .05, .056, -B - .16, -.03, .37, .02), BIRU]);
    k.push(...geser(botol('botol', MERAH), -B + .25, .05, .343));
    k.push(['tas', `cyl(0.14,0.52,segs=32,axis=x) | bevel(sharp,0.05,segs=3) | scale(1,1,0.92) | move${P(B, .04, .472)}`, BIRU], ['tas_lis', satu([-.14, .14].map(d => `cyl(0.146,0.05,segs=32,axis=x) | bevel(sharp,0.01,segs=2) | scale(1,1,0.92) | move${P(B + d, .04, .473)}`)), PUTIH]);
    k.push(['tas_gagang', pipa(halus([[B - .14, .0, .594], [B - .1, -.02, .674], [B, -.03, .699], [B + .1, -.02, .674], [B + .14, 0, .594]], 6), .015), HITAM]);
    return k;
  },

  // LATIHAN. Pagar betis tiruan: empat boneka empuk bertangan di depan badan, di atas rangka beroda. Tinggi 1,75.
  'latihan-pagar-orangan': () => {
    const k = [], X = [-.87, -.29, .29, .87], el = (a, b, n = 28) => lingkar(n, t => [a * Math.cos(t), b * Math.sin(t)]);
    k.push(['rel', satu([-.2, .2].map(y => kotak(2.36, .08, .08, 0, y, .2, .025))), ARANG], ['palang_kaki', satu([-1.1, 0, 1.1].map(x => kotak(.09, .74, .07, x, 0, .2, .022))), ARANG]);
    k.push(['garpu', satu([-1.1, 1.1].flatMap(x => [-.32, .32].flatMap(y => [-.04, .04].map(d => kotak(.016, .07, .14, x + d, y, .135, .006))))), ABU]);
    k.push(['roda', satu([-1.1, 1.1].flatMap(x => [-.32, .32].map(y => tabung(.075, .055, x, y, .075, 'x', .018)))), HITAM], ['as', satu([-1.1, 1.1].flatMap(x => [-.32, .32].map(y => tabung(.026, .1, x, y, .075, 'x', .005)))), KUNING]);
    k.push(['gagang_dorong', satu([-1, 1].map(s => pipa(halus([[s * 1.19, .2, .2], [s * 1.27, .2, .5], [s * 1.28, .2, .82], [s * 1.28, .06, .92], [s * 1.28, -.08, .82], [s * 1.27, -.1, .5], [s * 1.19, -.2, .2]], 6), .024))), ABU]);
    X.forEach((x, i) => {
      const a = i % 2 ? KUNING : BIRU, b = i % 2 ? BIRU : KUNING;
      k.push(...geser([
        ['pegas' + i, `${tabung(.075, .16, 0, 0, .29)} | add(${tabung(.15, .05, 0, 0, .245, 'z', .015)})`, ABU],
        ['badan' + i, `loft([${[[.36, .1, .08], [.4, .15, .115], [.62, .18, .135], [.86, .2, .14], [1.0, .225, .14], [1.1, .2, .125], [1.16, .12, .09], [1.18, .07, .06]].map(([z, p, q]) => `(${z},${titik(el(p, q))})`).join(',')}])`, a],
        ['sabuk' + i, `loft([${[[.58, .183, .139], [.6, .19, .146], [.68, .194, .148], [.7, .191, .142]].map(([z, p, q]) => `(${z},${titik(el(p, q))})`).join(',')}])`, b],
        ['leher' + i, tabung(.075, .12, 0, 0, 1.2), ARANG],
        ['kepala' + i, `box(0.36,0.32,0.5) | bevel(all,0.12,segs=5) | move(0,0,1.5)`, a],
        ['ikat_kepala' + i, `box(0.376,0.336,0.075) | bevel(vertical,0.12,segs=5) | bevel(sharp,0.01,segs=2) | move(0,0,1.6)`, b],
        ['lengan' + i, satu([-1, 1].map(s => `${pipa(halus([[s * .2, .0, 1.05], [s * .25, -.05, .92], [s * .22, -.15, .79], [s * .08, -.205, .74]], 6), .05)} | add(${bulat(.055, .055, .055, s * .2, 0, 1.05)})`)), a],
        ['tangan' + i, `${bulat(.07, .058, .062, .05, -.215, .735)} | add(${bulat(.07, .058, .062, -.05, -.215, .735)})`, PUTIH]], x, 0, 0));
    });
    return k;
  },

  // MASA KECIL. Gawang kampung dari bambu, jaring ikan bekas bertambal, batu penahan, sandal jepit di samping tiang. 3 × 1,65 m.
  'kampung-gawang-bambu': () => {
    const w = 1.5, H = 1.65, D = 1.05, k = [];
    const bambu = (n, a, b, r, ruas) => {   // batang + ruas (cincin mengikuti arah batang)
      const d = b.map((v, i) => v - a[i]), j = Math.hypot(...d), kem = Math.acos(d[2] / j) * 180 / Math.PI, az = Math.atan2(d[1], d[0]) * 180 / Math.PI;
      k.push([n, pipa([a, b], r), BAMBU]);
      k.push([n + '_ruas', satu(urut(ruas, i => { const u = (i + .6) / ruas; return `${bubut([[0, -.017], [r * 1.02, -.017], [r * 1.18, 0], [r * 1.02, .017], [0, .017]], 20)} | rot${P(0, kem, az)} | move${P(...a.map((v, c) => v + d[c] * u))}`; })), BAMBU_TUA]);
    };
    bambu('tiang_ki', [-w, 0, 0], [-w + .03, 0, H + .13], .055, 5);
    bambu('tiang_ka', [w, 0, 0], [w - .02, 0, H + .08], .055, 5);
    bambu('mistar', [-w - .16, -.03, H + .01], [w + .18, -.03, H - .03], .05, 8);
    bambu('sokong_ki', [-w + .02, .05, H - .1], [-w, D, .075], .036, 4);
    bambu('sokong_ka', [w - .02, .05, H - .13], [w, D, .075], .036, 4);
    bambu('palang_bawah', [-w - .1, D + .02, .075], [w + .1, D + .02, .075], .036, 7);
    const lilit = (x, y, z, R, rot) => satu([-.036, -.012, .012, .036].map(d => cincin(R, .013, 0, 0, d, null, 20))) + ` | rot${P(...rot)} | move${P(x, y, z)}`;
    k.push(['lilit_mistar', satu([[-w + .03, H], [w - .02, H - .03]].flatMap(([x, z]) => [lilit(x, -.015, z, .073, [0, 45, 0]), lilit(x, -.015, z, .073, [0, -45, 0])])), TALI]);
    k.push(['lilit_bawah', satu([-w, w].map(x => lilit(x, D + .01, .078, .06, [0, 90, 0]))), TALI]);
    // jaring ikan: garis tegak melengkung ke dalam, garis datar mengikuti kendurnya
    const N = 15, J = 8, kendur = (u, v) => [-w + .06 + u * (2 * w - .12), v * D - .16 * Math.sin(Math.PI * v) * (.6 + .4 * Math.sin(Math.PI * u)), (H - .02) * (1 - v) + .08 * v - .1 * Math.sin(Math.PI * v) * Math.sin(Math.PI * u)];
    k.push(['jaring_tegak', satu(urut(N + 1, i => pipa(urut(13, q => kendur(i / N, q / 12)), .0085))), TOSKA]);
    k.push(['jaring_datar', satu(urut(J, j => pipa(urut(25, q => { const p = kendur(q / 24, (j + .5) / J); return [p[0], p[1] + .012, p[2] + .006]; }), .0085))), TOSKA]);
    for (const s of [-1, 1]) k.push(['jaring_sisi' + s, satu(urut(6, i => { const u = (i + .7) / 6.6, z = (H - .12) * (1 - u); return pipa([[s * (w - .01), .04, z], [s * (w - .05), .04 + u * D * .5, z - .03 * u], [s * (w - .01), .05 + u * (D - .08), z]], .0085); })), TOSKA]);
    // tambalan kain di jaring
    const tambal = (u, v, a, w1) => { const g = [-1, 0, 1].map(q => `[${[-1, 0, 1].map(r => { const p = kendur(u + q * .055, v + r * .1); return P(p[0], p[1] - .012, p[2] - .006); }).join(',')}]`); return ['tambal' + a, `sheet([${g.join(',')}], t=0.02)`, w1]; };
    k.push(['jahitan', satu([[.24, .42], [.68, .6]].flatMap(([u, v]) => [-1, 1].flatMap(a => [-1, 1].map(b => { const p = kendur(u + a * .05, v + b * .085), q = kendur(u + a * .064, v + b * .125); return pipa([[p[0], p[1] - .03, p[2] - .015], [q[0], q[1] - .022, q[2] - .008]], .008); })))), HITAM]);
    k.push(tambal(.24, .42, 1, ORANYE), tambal(.68, .6, 2, KREM));
    // batu penahan, rumput, sandal jepit
    const batu = (x, y, r, a) => `icosphere(1,subdiv=3) | deform("noise", amount=0.12, scale=1.1, octaves=2, seed=${a}) | scale${P(r * 1.2, r, r * .75)} | rot(0,0,${a * 37}) | cut(box(2,2,1), at=(0,0,-0.5)) | move${P(x, y, 0)}`;
    k.push(['batu', satu([batu(-w - .15, .05, .12, 1), batu(-w + .02, -.17, .09, 2), batu(w + .16, .04, .13, 3), batu(w - .04, -.17, .08, 4), batu(-w - .13, D + .1, .11, 5), batu(w + .14, D + .1, .12, 6)]), BATU]);
    const rumput = (x, y, a) => satu(urut(6, i => { const t = a + i * 1.05, r = .05 + .02 * (i % 3), h = .13 + .035 * (i % 3); return `cone(0.016,0.002,${f(h)},segs=8) | rot${P(0, 22 + 6 * (i % 2), t * 57.3)} | move${P(x + r * Math.cos(t), y + r * Math.sin(t), h * .45 + .008)}`; }));
    k.push(['rumput', satu([rumput(-w - .32, -.06, .3), rumput(w + .02, D + .2, 1), rumput(w + .36, .14, 2)]), RUMPUT]);
    const sandal = (n, x, y, a) => [[n, `extrude2d(${titik(halus([[-.04, .1], [-.045, 0], [-.055, -.08], [-.02, -.135], [.035, -.125], [.055, -.06], [.043, .03], [.04, .1], [0, .125]], 5, true))}, z0=0, z1=0.03) | bevel(sharp,0.007,segs=2) | rot(0,0,${a}) | move${P(x, y, 0)}`, BIRU],
      [n + '_tali', `${pipa(halus([[-.04, .035, .026], [-.034, -.01, .055], [0, -.075, .03]], 5), .009)} | add(${pipa(halus([[.04, .035, .026], [.034, -.01, .055], [0, -.075, .03]], 5), .009)}) | rot(0,0,${a}) | move${P(x, y, 0)}`, KUNING]];
    k.push(...sandal('sandal_ki', w + .32, -.28, 14), ...sandal('sandal_ka', w + .47, -.24, -9));
    return k;
  },

  // PENGHARGAAN. Piala rancangan sendiri: cawan tulip berkelopak, simpul bola kecil, dua gagang sayap, alas batu hijau. Tinggi ±.46.
  // Pegang dua tangan di gagang: titik (±.21, 0, .33), arah gagang tegak, tebal r = .013.
  'piala-juara': () => {
    const k = [];
    k.push(['alas', bubut([[0, 0], [.092, 0], [.098, .008], [.098, .04], [.088, .05], [.078, .052], [.074, .082], [0, .082]]), M('stone', '#12664a', .35)]);
    k.push(['alas_lis', `${cincin(.0965, .007, 0, 0, .044)} | add(${cincin(.076, .006, 0, 0, .082)})`, EMAS]);
    k.push(['kaki', bubut([[0, .08], [.07, .08], [.062, .092], [.03, .108], [.02, .128], [.02, .15], [0, .15]]), EMAS]);
    k.push(['simpul', bulat(.036, .036, .036, 0, 0, .165), PUTIH]);
    const AU = (1 + Math.sqrt(5)) / 2, S = []; for (const a of [-1, 1]) for (const b of [-AU, AU]) S.push([0, a, b], [a, b, 0], [b, 0, a]);
    k.push(['simpul_panel', satu(S.map(v => { const l = Math.hypot(...v), n = v.map(x => x / l); return `cyl(0.0125,0.006,segs=5) | rot${P(0, Math.acos(n[2]) * 57.2958, Math.atan2(n[1], n[0]) * 57.2958)} | move${P(n[0] * .0345, n[1] * .0345, .165 + n[2] * .0345)}`; })), HITAM]);
    k.push(['cawan', bubut([[0, .192], [.022, .192], [.03, .204], [.062, .222], [.094, .262], [.106, .31], [.108, .36], [.12, .412], [.138, .446], [.138, .456], [.128, .456], [.11, .412], [.098, .36], [.095, .31], [.082, .268], [.05, .236], [0, .23]], 48), EMAS]);
    k.push(['bibir', cincin(.134, .0085, 0, 0, .454, null, 48), EMAS_TUA], ['leher', cincin(.026, .008, 0, 0, .197), EMAS_TUA]);
    k.push(['kelopak', satu(lingkar(8, t => `${pipa(halus([[.03, 0, .206], [.066, 0, .221], [.099, 0, .264], [.109, 0, .305], [.1105, 0, .34]], 4), .011)} | add(${bulat(.013, .013, .02, .11, 0, .343, 16)}) | rot(0,0,${f(t * 57.2958)})`, Math.PI / 8)), EMAS_TUA]);
    k.push(['gagang', satu([-1, 1].map(s => pipa(halus([[s * .117, 0, .412], [s * .168, 0, .447], [s * .204, 0, .43], [s * .213, 0, .33], [s * .204, 0, .232], [s * .165, 0, .2], [s * .072, 0, .226]], 7), .013))) + ` | cut(${bubut([[0, .3], [.096, .3], [.1, .36], [.112, .412], [.13, .456], [0, .456]], 48)})`, EMAS]);
    return k;
  },

  // JUMPA PERS. Meja dua kursi, mikrofon berkubus polos, botol, papan latar kotak-kotak kosong. Dudukan z = .365, muka meja z = .6.
  'pers-meja-latar': () => {
    const k = [], W = 2.7;
    k.push(['muka_meja', kotak(W, .72, .07, 0, 0, .565, .025), PUTIH], ['depan_meja', kotak(W - .12, .06, .48, 0, -.27, .295, .02), BIRU], ['lis_meja', kotak(W - .11, .075, .06, 0, -.27, .43, .015), KUNING]);
    k.push(['tapak_meja', kotak(W - .06, .1, .06, 0, -.27, .03, .015), BIRU_TUA], ['sisi_meja', satu([-1, 1].map(s => kotak(.07, .56, .53, s * (W / 2 - .1), .0, .27, .02))), BIRU_TUA]);
    // mikrofon meja: tapak, leher lentur, kepala busa, kubus polos
    const mik = (n, x, y, a, w, t = 1) => { const q = a * Math.PI / 180, X = d => x + d * Math.sin(q), Yy = d => y + d * Math.cos(q); return [
      [n + '_tapak', tabung(.06, .028, x, y, .69, 'z', .01), HITAM],
      [n + '_leher', pipa(halus([[x, y, .7], [X(.01), Yy(.01), .7 + .1 * t], [X(.05), Yy(.05), .7 + .17 * t], [X(.1), Yy(.1), .7 + .2 * t]], 6), .011), ABU],
      [n + '_kepala', `${bulat(.036, .05, .036)} | rot(12,0,${f(-a)}) | move${P(X(.135), Yy(.135), .706 + .2 * t)}`, ARANG],
      [n + '_kubus', `box(0.06,0.05,0.06) | bevel(sharp,0.012,segs=2) | rot(20,0,${f(-a)}) | move${P(X(.075), Yy(.075), .7 + .19 * t)}`, w]]; };
    k.push(...geser([...mik('mik1', -.8, -.12, 22, MERAH), ...mik('mik2', -.6, -.15, 0, KUNING, .8), ...mik('mik3', -.4, -.12, -22, TOSKA), ...mik('mik4', .5, -.12, 14, BIRU), ...mik('mik5', .72, -.12, -14, ORANYE)], 0, 0, -.08));
    k.push(...geser(botol('botol1', BIRU), -1.08, .05, .6), ...geser(botol('botol2', BIRU), 1.08, .05, .6));
    k.push(['papan_nama', satu([-.6, .6].map(x => `extrude2d([(-0.05,0),(0.05,0),(0.012,0.09),(-0.012,0.09)], z0=-0.15, z1=0.15) | rot(90,0,90) | move${P(x, -.29, .6)}`)), KUNING]);
    for (const [i, x] of [-.6, .6].entries()) k.push(...geser([
      ['kursi_kaki' + i, satu([[-.2, -.13], [.2, -.13], [-.2, .14], [.2, .14]].map(([a, b]) => pipa([[a, b, .3], [a * 1.15, b * 1.15, .012]], .024))), ABU],
      ['kursi_dudukan' + i, kotak(.56, .4, .1, 0, 0, .315, .04), MERAH],
      ['kursi_sandaran' + i, kotak(.56, .1, .5, 0, .25, .68, .045, [-8, 0, 0]), MERAH],
      ['kursi_tiang' + i, satu([-.17, .17].map(a => pipa(halus([[a, .1, .285], [a, .24, .3], [a, .285, .46], [a, .315, .7]], 5), .02))), ABU]], x, .72, 0));
    // papan latar: rangka, panel, kotak selang-seling (kosong), penyangga belakang
    const y0 = 1.42, LW = 3.4, LH = 2.3;
    k.push(['latar_panel', kotak(LW, .07, LH - .12, 0, y0, .12 + (LH - .12) / 2, .02), BIRU_TUA]);
    k.push(['latar_kotak', satu(urut(7, i => urut(4, j => [i, j])).flat().filter(([i, j]) => (i + j) % 2 === 0).map(([i, j]) => kotak(.38, .03, .4, (i - 3) * .46, y0 - .035, .5 + j * .49, .012))), BIRU]);
    k.push(['latar_rangka', satu([...[-1, 1].map(s => tabung(.05, LH, s * LW / 2, y0, LH / 2 + .03)), tabung(.05, LW, 0, y0, LH, 'x'), tabung(.04, LW, 0, y0, .12, 'x'), ...[-1, 1].map(s => bulat(.062, .062, .062, s * LW / 2, y0, LH + .02))]), PUTIH]);
    k.push(['latar_kaki', satu([-1, 1].map(s => kotak(.12, .9, .06, s * LW / 2, y0 + .1, .03, .02))), ARANG]);
    k.push(['latar_sokong', satu([-1, 1].flatMap(s => [pipa([[s * LW / 2, y0 + .02, 1.5], [s * LW / 2, y0 + .5, .05]], .028), tabung(.028, LH - .15, s * .56, y0 + .055, LH / 2 + .04)]).concat([.75, 1.55].map(z => tabung(.028, LW, 0, y0 + .055, z, 'x')))), ABU]);
    return k;
  }
};

fs.mkdirSync(OUT, { recursive: true });
const pilih = process.argv.slice(2);
for (const [kunci, buat] of Object.entries(ASET)) {
  if (pilih.length && !pilih.some(p => kunci.includes(p))) continue;
  const baris = buat().map(([n, e, m]) => `${n.replace(/-/g, 'm')} = ${e} | ${m}`);
  fs.writeFileSync(`${OUT}/${kunci}.forma`, `# ${kunci} (dibuat oleh tools/forma/kit-bola.mjs; edit generatornya, bukan file ini)\n# Meter; depan -Y; rancangan sendiri, tanpa logo atau tulisan.\n${baris.join('\n')}\n`);
  console.log(kunci, baris.length, 'bagian');
}
