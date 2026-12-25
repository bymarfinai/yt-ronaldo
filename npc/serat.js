/* Tekstur prosedural orang: rajutan kaos, jeans, kanvas topi, beludru, wol, tenun, rambut, kulit, sepatu. Dihitung langsung di kartu grafis dari letak titiknya
   (rumus, tanpa berkas gambar), jadi tetap tajam sedekat apa pun dan menempel di badan saat bergerak. Makin jauh makin halus lalu hilang sendiri supaya tidak berkedip.
     YTSerat.pasang(THREE, tokoh)        // tokoh = gltf.scene dari npc/alat/racik-npc.py; sebelum dirender
     penonton.js memakainya sendiri kalau berkas ini dimuat lebih dulu.   YTSerat.kuat = 0..1 (bawaan 1)
   Jenis bahan busana disimpan racik-npc.py di kanal alfa warna titik (JENIS di bawah); badan dibedakan dari letak dan warnanya. */
(root => {
  const JENIS = { polos: 0, kaos: 1, rib: 2, celana: 3, katun: 4, wol: 5, pet: 6, bucket: 7, beludru: 8, kerudung: 9, rambut: 10, kulit: 11, sepatu: 12, karet: 13, rompi: 14, tenun: 15, handuk: 16 };
  // alat dasar: acak, derau, ukuran titik layar, garis, dan miring permukaan (dipakai juga oleh tools/forma/serat-benda.js)
  const DASAR = `
float srH(vec3 p) { p = fract(p * vec3(.1031, .1130, .1370)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float srN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(srH(i), srH(i + vec3(1, 0, 0)), f.x), mix(srH(i + vec3(0, 1, 0)), srH(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(srH(i + vec3(0, 0, 1)), srH(i + vec3(1, 0, 1)), f.x), mix(srH(i + vec3(0, 1, 1)), srH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float srP;                                                  // besar satu titik layar di badan (satuan model, tinggi badan = 1)
float srL(float d) { return 1. - smoothstep(.22, .55, srP / d); }          // 1 = pola selebar d masih terbaca, 0 = terlalu jauh
float srG(float x, float l) { float w = max(l, srP * .7); return (1. - smoothstep(w * .5, w * 1.1, abs(x))) * min(1., l / w); }      // garis selebar l
vec3 srB(vec3 vp, vec3 N, float h, float hx, float hy, float sk, float fd) { vec3 sx = dFdx(vp), sy = dFdy(vp), r1 = cross(sy, N), r2 = cross(N, sx); float det = dot(sx, r1) * fd; vec3 g = sign(det) * (clamp((hx - h) * sk, -.02, .02) * r1 + clamp((hy - h) * sk, -.02, .02) * r2); return normalize(max(abs(det), 1e-12) * N - g); }
`, GLSL = DASAR + `
// koordinat kain: x keliling, y memanjang; lengan, kaki, kepala, dan badan punya tabungnya sendiri
vec2 srU(int j, vec3 p) { float q = abs(p.x), s = (q - .0918) * .6027 - (p.y - .5918) * .798, t = -(q - .0918) * .798 - (p.y - .5918) * .6027;
  if (p.y > .67) { vec2 a = p.xz + vec2(0., .012); bool datar = j == 6 || j == 7 ? p.y > .968 || length(a) > .152 : false; return datar ? p.xz : vec2(atan(a.x, a.y) * .13, p.y); }
  if (s > .022 && q > .098 && abs(t) < .075 && p.y > .25) return vec2(atan(t, p.z + .022) * .042, s);
  if (j == 3 && p.y < .39) { float k = (.40 - p.y) / .30; return vec2(atan(q - .050 - .038 * k, p.z + .022 + .02 * k) * .055, p.y); }
  return vec2(atan(p.x, p.z + .02) * .11, p.y); }
float srJ(float along, float across) { return srG(across, .0012) * smoothstep(.12, .3, abs(fract(along / .0092) - .5)); }              // jahitan putus-putus
// kerut kain lembut
float srK(vec3 p) { return srN(vec3(p.x * 16., p.y * 34. + p.x * 12., p.z * 16.)) * .65 + srN(p * 58.) * .35 - .5; }
// x = terang-gelap (-1..1), y = tinggi permukaan (satuan model)
vec2 srX(int j, vec3 p) { vec2 u = srU(j, p); float w = 0., h = 0.;
  if (j == 1) { vec2 a = u / vec2(.0068, .0054); a.x += .5 * mod(floor(a.y), 2.); vec2 f = fract(a) - .5; float l = srL(.0054), v = 1. - smoothstep(.12, .42, abs(f.y - abs(f.x) * .75 + .16)); w = (v - .55) * .34 * l; h = v * .0011 * l; }
  else if (j == 2) { float l = srL(.0072), c = .5 + .5 * cos(u.x / .0072 * 6.2832); w = (c - .55) * .42 * l; h = c * .0016 * l; }
  else if (j == 3) { float l = srL(.0056), d = .5 + .5 * sin((u.x * 1.1 + u.y) / .0056 * 6.2832), sl = srN(vec3(u.x * 420., u.y * 26., 3.)); w = (d - .5) * .30 * l + (sl - .5) * .34 * srL(.004); h = d * .0008 * l; }
  else if (j == 4) { vec2 a = u / .0046; float l = srL(.0046), c = sin(a.x * 6.2832) * sin(a.y * 6.2832); w = c * .10 * l + (srN(vec3(u * vec2(300., 40.), 1.)) - .5) * .16 * srL(.005); h = c * .0004 * l; }
  else if (j == 5) { float n = u.x / .013, z = abs(fract(n) - .5) * 2., l = srL(.0048), d = .5 + .5 * sin((u.y / .0048 + z * 2.2) * 6.2832); w = (d - .5) * .42 * l + (srN(p * 520.) - .5) * .25 * srL(.003); h = d * .0006 * l; }
  else if (j == 6 || j == 7) { vec2 a = u / .0052, f = abs(fract(a) - .5); float l = srL(.0052), c = mod(floor(a.x) + floor(a.y), 2.) > .5 ? 1. - f.y * 1.6 : 1. - f.x * 1.6; w = (c - .6) * .34 * l; h = c * .0008 * l; }
  else if (j == 8) { float n = srN(p * 700.); w = (n - .5) * .5 * srL(.0026) + (srN(p * 60.) - .5) * .5; h = n * .0004 * srL(.0026); }
  else if (j == 9) { float n = srN(p * 460.); w = (n - .5) * .16 * srL(.004); float a = mix(srN(vec3(atan(p.x, p.z + .02) * 5., p.y * 7., 1.)), srN(vec3(p.x * 9., p.y * 26. - abs(p.x) * 40., p.z * 9.)), smoothstep(.64, .76, p.y)); w += (a - .5) * .30; h = n * .0004 * srL(.004) + a * .009; }
  else if (j == 10) { vec2 a = p.xz + vec2(0., .022); float s = atan(a.x, a.y), g = srN(vec3(sin(s) * 5., p.y * 11., cos(s) * 5.)) * 1.6, r = length(a), b = srN(vec3(sin(s) * 26. + g, p.y * 9., cos(s) * 26.)), c = srN(vec3(sin(s) * 74. + g * 3., p.y * 16., cos(s) * 74.)); float l1 = srL(.007), l2 = srL(.003); w = (b - .5) * .80 * l1 + (c - .5) * .60 * l2; h = b * .0032 * l1 + c * .0012 * l2; }
  else if (j == 11) { float n = srN(p * 430.), m = srN(p * 34.); w = (n - .5) * .10 * srL(.0036) + (m - .5) * .11; h = n * .00032 * srL(.0036); }
  else if (j == 12) { vec3 q = p * 330.; float a = srN(q), b = srN(q * 2.1 + 7.), l = srL(.0036), c = smoothstep(.0, .3, abs(a - .5) + abs(b - .5) * .5); w = (c - .6) * .16 * l + (srN(p * 26.) - .5) * .30; h = c * .00035 * l; if (p.y < .021) { float r = .5 + .5 * cos(p.y / .0056 * 6.2832); w += (r - .6) * .5 * srL(.0056); h += r * .0012 * srL(.0056); } }
  else if (j == 13) { vec2 f = fract(p.xz / .0085) - .5; float c = 1. - smoothstep(.2, .34, length(f)), l = srL(.0085); w = (c - .3) * .22 * l; h = c * .0009 * l; }
  else if (j == 14) { vec2 a = u / .0074; a.x += .5 * mod(floor(a.y), 2.); float l = srL(.0074), c = smoothstep(.16, .34, length(fract(a) - .5)); w = (c - .8) * .55 * l; h = c * .0009 * l; }
  else if (j == 15) { float l = srL(.0052), a = .5 + .5 * sin(u.y / .0052 * 6.2832), b = srN(vec3(u.x * 60., floor(u.y / .0052), 5.)); w = (a - .5) * .26 * l + (b - .5) * .26 * srL(.006); h = a * .0008 * l; }
  else if (j == 16) { float n = srN(p * 330.); w = (n - .5) * .5 * srL(.005); h = n * .0026 * srL(.005); }
  if (j <= 7 && j > 0 || j == 14 || j == 15) { float k = srK(p); w += k * .13; h += k * .0042; }
  return vec2(w, h); }
// hal yang terlihat dari jauh: pudar jeans, sambungan kain, jahitan, lubang angin topi. Mengubah warna dan menambah tinggi
vec3 srM(int j, vec3 p, vec3 c, inout float h) { vec2 u = srU(j, p); float lm = dot(c, vec3(.3, .6, .1)); vec3 bg = lm > .30 ? c * .55 : c * 1.7 + .05;
  if (j == 3) { bool biru = c.b > c.r * 1.25 && c.b > c.g * 1.15 && lm > .035; float dp = smoothstep(-.02, .05, p.z), n = srN(p * 24.) * .6 + srN(p * 80.) * .4;
    if (biru) { float pd = dp * (exp(-pow((p.y - .325) / .055, 2.)) + .85 * exp(-pow((p.y - .225) / .030, 2.))) + .5 * (1. - dp) * exp(-pow((p.y - .36) / .04, 2.)); c = mix(c, c * 1.35 + vec3(.05, .07, .10), clamp(pd * (.35 + n * .8), 0., 1.) * .75); c *= .88 + .24 * n; float ks = abs(p.y - .235 - .010 * sin(p.x * 90.)); c *= 1. - .10 * srG(ks, .003) - .08 * srG(abs(p.y - .250), .0025); }
    if (p.y < .39) { float t = u.x - .0864 * step(0., u.x) + .0864 * (1. - step(0., u.x)); float r = u.x > 0. ? u.x - .0864 : u.x + .0864, s = u.x - .0864; float g = srG(s, .0022); c *= 1. - .45 * g; h -= g * .0014; vec3 b = biru ? vec3(.62, .30, .075) : bg; c = mix(c, b, .8 * srJ(p.y, s - .0046)); if (biru) c = mix(c, b, .8 * srJ(p.y, s - .0082)); c = mix(c, b, .8 * srJ(u.x, p.y - .0745)); } }
  if (j == 1 && p.y < .67) { float s = abs(p.x) - 9.; if (p.y > .30) { vec3 q = p; float a = (abs(p.x) - .0918) * .6027 - (p.y - .5918) * .798, g = srG(a - .014, .0016) * step(.095, abs(p.x)) * step(.42, p.y); c *= 1. - .30 * g; h -= g * .0010; c = mix(c, bg, .35 * srJ(p.z, a - .0185) * step(.095, abs(p.x)) * step(.42, p.y)); } }
  if (j == 6 || j == 7) { vec2 a = p.xz + vec2(0., .012); float r = length(a), s = atan(a.x, a.y);
    if (j == 6) { float e = sqrt(pow(p.x / .101, 2.) + pow((p.z - .080) / .125, 2.)); bool ld = p.y < .8935 - 1.9 * p.x * p.x - .25 * max(0., p.z - .095) + .0065 && r > .126 && p.z > .05;
      if (ld) { for (float i = 0.; i < 4.; i++) c = mix(c, bg, .55 * srJ(p.x, (e - .93 + i * .085) * .115)); } else { float k = 1.0472, q = (fract(s / k + .5) - .5) * k * r, m = (fract(s / k) - .5) * k * r; float at = smoothstep(.89, .90, p.y) * step(p.y, .994), g = srG(q, .0018) * at; c *= 1. - .42 * g; h -= g * .0016; c = mix(c, bg, .55 * at * srJ(p.y * 1.3 + r, abs(q) - .0042)); float lb = length(vec2(m, p.y - .952)); c = mix(c, bg, .8 * srG(lb - .0052, .0018)); c *= 1. - .75 * (1. - smoothstep(.0026, .0042, lb)); c = mix(c, bg, .5 * srJ(s * .13, p.y - (.897 + .010 * cos(s)))); } }
    else { if (p.y < .893 && r > .135) for (float i = 0.; i < 5.; i++) c = mix(c, bg, .55 * srJ(s * .16, r - .147 - i * .0085)); float g = srG(p.y - .9835, .0018) * step(.09, r); c *= 1. - .40 * g; h -= g * .0014; c = mix(c, bg, .55 * srJ(s * .12, p.y - .9785)); float m = (abs(abs(s) - 1.5708)) * r; for (float i = -1.; i < 2.; i += 2.) { float lb = length(vec2(m - .009 * i * 0. - (i > 0. ? .016 : 0.), p.y - .946)); c = mix(c, bg, .8 * srG(lb - .0052, .0018)); c *= 1. - .75 * (1. - smoothstep(.0026, .0042, lb)); } } }
  return c; }
float srR(int j) { return j == 10 ? .52 : j == 11 ? .62 : j == 12 ? .42 : j == 13 ? .6 : j == 0 ? .55 : j == 14 ? .72 : .93; }           // kasar
float srF(int j) { return j == 8 ? .55 : j == 5 || j == 16 ? .30 : j == 1 || j == 9 ? .16 : j == 11 ? .10 : j == 10 ? .0 : j > 0 && j < 12 ? .08 : 0.; }   // bulu halus di tepi
`;
  // potongan yang dipasang sesudah warna dasar diketahui: j = jenis, p = letak titik di pose dasar
  const warna = (j, p, k = '1.') => `
 srP = max(length(dFdx(${p})), length(dFdy(${p}))); srj = ${j}; srh = 0.; srhx = 0.; srhy = 0.; srk = ${k} * (1. - smoothstep(.008, .016, srP));
 if (srj > 0 && srk > 0.) { float m0 = 0.; vec3 dx = dFdx(${p}), dy = dFdy(${p}); vec2 a = srX(srj, ${p}); diffuseColor.rgb = mix(diffuseColor.rgb, srM(srj, ${p}, diffuseColor.rgb, m0), srk); diffuseColor.rgb *= max(.15, 1. + a.x * srk * (srj == 10 ? 1.25 : 1.)); if (srj == 10) diffuseColor.rgb += max(0., a.x) * .022 * srk; srh = (a.y + m0) * srk; srhx = (srX(srj, ${p} + dx).y + m0) * srk; srhy = (srX(srj, ${p} + dy).y + m0) * srk; }
`, GLOBAL = 'int srj = 0; float srh = 0., srhx = 0., srhy = 0., srk = 0.;\n';
  // miring permukaan, kilap, dan bulu halus di tepi
  const sisa = (s, skala = '1.75') => s.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (srj > 0) roughnessFactor = mix(roughnessFactor, srR(srj), srk);').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nif (srk > 0. && srj > 0) normal = srB(-vViewPosition, normal, srh, srhx, srhy, ${skala}, faceDirection);`)
    .replace('#include <opaque_fragment>', 'if (srj > 0) { float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.5); outgoingLight += (diffuseColor.rgb + .02) * fr * srF(srj) * srk * (dot(reflectedLight.indirectDiffuse + reflectedLight.directDiffuse, vec3(.33)) / max(.02, dot(diffuseColor.rgb, vec3(.33)))); }\n#include <opaque_fragment>');

  // warna kulit dan rambut dibaca dari gambar badannya sendiri: tangan dan ubun-ubun
  function bacaWarna(T, o) { const im = o.material.map && o.material.map.image, P = o.geometry.attributes.position, U = o.geometry.attributes.uv; if (!im || !U) return null; const c = document.createElement('canvas'), L = Math.min(1024, im.width), H = Math.round(L * im.height / im.width); c.width = L; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, L, H); const D = g.getImageData(0, 0, L, H).data, flip = o.material.map.flipY;
    const rata = f => { const a = [[], [], []]; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (!f(x, y, z)) continue; const v = U.getY(i), k = (Math.min(H - 1, Math.max(0, (flip ? 1 - v : v) * H | 0)) * L + Math.min(L - 1, Math.max(0, U.getX(i) * L | 0))) * 4; for (let q = 0; q < 3; q++) a[q].push(D[k + q]); } if (!a[0].length) return null; return a.map(q => q.sort((x, y) => x - y)[q.length >> 1] / 255); };
    return { kulit: rata((x, y) => Math.abs(x) > .215 && y < .47) || [.8, .6, .45], rambut: rata((x, y, z) => Math.abs(x) < .07 && y > .955) || [.1, .1, .1] }; }

  function pasang(T, tokoh) { const L = []; tokoh.traverse(o => { if (o.isMesh && (o.name === 'badan' || o.name === 'busana' || /^(badan|busana)/.test(o.material.name))) L.push(o); }); for (const o of L) { const busana = o.name === 'busana' || o.material.name === 'busana', m = o.material.clone(), lama = o.material.onBeforeCompile, W = busana ? null : bacaWarna(T, o); if (!busana && !W) continue;
    m.customProgramCacheKey = () => 'serat' + busana; m.onBeforeCompile = (s, r) => { lama && lama.call(m, s, r); s.uniforms.srZ = { value: root.YTSerat.kuat }; if (W) { s.uniforms.srKl = { value: new T.Vector3(...W.kulit) }; s.uniforms.srRb = { value: new T.Vector3(...W.rambut) }; }
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSr;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSr = position;');
      s.fragmentShader = sisa(s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSr; uniform float srZ; uniform vec3 srKl, srRb;\n' + GLSL + GLOBAL).replace('#include <color_fragment>', '#include <color_fragment>\n' + (busana ? 'diffuseColor.a = opacity;\nint srj0 = int(vColor.a * 255. + .5); if (srj0 > 16) srj0 = 0;' : `int srj0 = 0; { vec3 c = pow(max(diffuseColor.rgb, 0.), vec3(1. / 2.2)), kl = srKl, d = srRb - kl; float mx = max(c.r, max(c.g, c.b)), mk = max(kl.r, max(kl.g, kl.b)); bool klt = distance(c / max(mx, .02), kl / mk) < (vSr.y < .110 ? .09 : .17) && mx > mk * (vSr.y < .110 ? .72 : .45) && mx < mk * 1.14; float t = dot(d, d) > .03 ? dot(c - kl, d) / dot(d, d) : 0.;
  if (vSr.y > .668 && abs(vSr.x) < .2) srj0 = t > .5 ? 10 : 11; else if (klt) srj0 = 11; else if (vSr.y < .110) srj0 = 12; else if (vSr.y < .245) srj0 = 2; else srj0 = vSr.y < .40 && abs(vSr.x) < .16 ? 4 : 1; }`) + warna('srj0', 'vSr', 'srZ'))); }; o.material = m; }
    return L.length; }
  root.YTSerat = { JENIS, DASAR, GLSL, GLOBAL, warna, sisa, pasang, kuat: 1 };
})(typeof window !== 'undefined' ? window : globalThis);
