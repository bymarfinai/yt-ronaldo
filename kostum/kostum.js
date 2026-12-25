/* Kostum rinci pemain bola: jersey, celana, kaus kaki, sepatu (dan sarung tangan kiper) untuk semua tokoh berbadan Ronaldo (bola/tokoh/*.glb dan hasil racik.py).
   GLB tidak diubah. Warna kostum digambar ulang di kartu grafis dari letak titiknya, jadi pinggirannya tajam sedekat apa pun; kerah, manset, bibir kaus kaki, bibir sepatu, dan tali sepatu
   adalah bentuk 3D tambahan yang menempel di kulit badan dan ikut bergerak. Muat npc/serat.js lebih dulu.
     YTKostum.pasang(THREE, gltf.scene, resep, { kerah, kapten, nomorDada })        // sekali, sesudah GLB dimuat
       resep  = YTBola.resep(id[, tim[, nomor]]) atau objek { baju, celana, kausKaki, warnaKerah, lis, warnaNomor, nomor, pola, … }. Tim boleh beda dari yang ada di GLB.
       kerah  = 'bundar' (bawaan) | 'v' | 'polo';   kapten = true atau warna ban lengan;   nomorDada = true | false
   Tanpa lambang, sponsor, logo, atau garis khas merek. Motif dan warna mengikuti data bola/tim.js dan bola/klub.js; jahitan, sepatu, dan sarung tangan adalah rancangan umum. */
(root => {
  const POLA = ['polos', 'belang', 'jarum', 'catur', 'garisDada', 'dada', 'salib', 'zigzag', 'ombak', 'ombakSamar', 'cakrawala', 'loreng', 'anyam', 'samar', 'separuh', 'selempang', 'ring', 'bahu', 'bunga', 'miring', 'tengah', 'serong', 'gradasi'];
  // garis batas diukur dari ronaldo.glb (dist: tepi.py): deret Fourier menurut sudut keliling. a = sudut dari depan, sisi kiri dan kanan bercermin
  const F = { kerah: [.64623, -.01579, 0, -.00362, 0, .00098, 0], lengan: [.08133, .00205, .00106, .00005, -.00034, .00007, .00006], kaki: [.2371, -.00634, .00539, .00014, -.00016, -.00035, -.00014], celana: [.29236, -.00442, .00499, -.00019, .00051, -.00024, .00017], sepatu: [.08786, .00024, .00246, .0065, .00487, -.00114, .00036, .00064, -.00009] };
  const fur = (k, a) => { let s = k[0]; for (let i = 1; i * 2 <= k.length - 1; i++) s += k[i * 2 - 1] * Math.cos(i * a) + k[i * 2] * Math.sin(i * a); return s; };
  const f5 = v => { const s = v.toFixed(5); return v < 0 ? `(${s})` : s; }, gl = k => { let s = f5(k[0]); for (let i = 1; i * 2 <= k.length - 1; i++) s += ` + ${f5(k[i * 2 - 1])} * cos(${i}. * a) + ${f5(k[i * 2])} * sin(${i}. * a)`; return s; };
  const VKERAH = .034, VLEBAR = .62;                                                    // dalam dan lebar kerah V (rad)

  const GLSL = `
uniform vec3 ksB, ksC, ksK, ksR, ksL, ksN, ksGn, ksW1, ksW2, ksW3, ksLg, ksSs, ksSp, ksSa, ksSo, ksSt, ksKl, ksGa, ksGb, ksPt, ksKs, ksNc, ksGc; uniform vec4 ksO, ksQ; uniform vec2 ksLb; uniform sampler2D ksT;
// ksO: motif, ada nomor, nomor dada, kerah (0 bundar 1 v 2 polo) · ksQ: kiper, ada warna lengan, ada warna sisi
int kzn = 0; float kzd = 1., kzi = 0., kzh = 0., kzx = 0., kzy = 0., kzr = .9, kzl = 0.;
float kzE; float kS(float d) { return smoothstep(-kzE, kzE, d); }                       // tepi tajam yang tetap halus di layar: d > 0 = di dalam
float kG(float d, float l) { return srG(d, l); }
float kB(float x, float per, float isi) { float f = abs(fract(x / per) - .5) * per; float w = isi * per * .5; return mix(isi, smoothstep(-kzE, kzE, w - f), 1. - smoothstep(.25, .6, kzE / per)); }      // belang ber-periode
float yKr0(vec3 p) { float a = atan(p.x, p.z + .012); return ${gl(F.kerah)}; }
float yKr(vec3 p) { float y = yKr0(p), a = atan(p.x, p.z + .012); if (ksO.w > .5) { float v = max(0., 1. - abs(a) / ${VLEBAR.toFixed(2)}); y -= (ksO.w > 1.5 ? .020 * v : ${VKERAH.toFixed(3)} * v); } return y; }
float sLg(float a) { return ${gl(F.lengan)}; }
float yKk(vec3 p) { float a = atan(abs(p.x) - .073, p.z + .03); return ${gl(F.kaki)}; }
float yCl(vec3 p) { float a = atan(abs(p.x) - .064, p.z + .022); return ${gl(F.celana)}; }
float ySp(vec3 p) { float a = atan(abs(p.x) - .088, p.z + .042); return ${gl(F.sepatu)}; }
vec2 kLg(vec3 p) { float q = abs(p.x); return vec2((q - .0918) * .6027 - (p.y - .5918) * .798, -(q - .0918) * .798 - (p.y - .5918) * .6027); }      // sepanjang lengan, melintang lengan
bool kLengan(vec3 p) { return abs(p.x) > .0875 && kLg(p).y < .066 && p.y > .30; }
float yHm(vec3 p) { return mix(.4168, .4105, smoothstep(-.03, .03, p.z)); }
vec2 kKaki(vec3 p) { vec2 d = vec2(abs(p.x) - .0918, p.z + .0449); return vec2(dot(d, vec2(.2870, .9579)), dot(d, vec2(.9579, -.2870))); }              // sepanjang dan melintang telapak
float ySol(vec3 p) { float al = kKaki(p).x; return .0212 + .0030 * smoothstep(.0, -.04, al) + .0022 * smoothstep(.095, .14, al); }
// 0 kulit · 1 jersey · 2 celana · 3 kaus kaki · 4 sepatu · 5 sol · 6 pul · 7 kerah · 8 manset · 9 lipatan kaus kaki · 10 sarung tangan;  kzd = jarak ke tepi kain (kulit saja)
int kZona(vec3 p, vec3 n) { float q = abs(p.x); kzd = 1.;
  if (p.y > .664) return 0;                                                           // rahang mulai di .67
  if (q < .10 && p.y > .57 && length(vec2(q, p.z + .012)) < .078) { float d = yKr(p) - p.y; if (d < 0.) { kzd = -d; kzi = smoothstep(-.0095, -.0045, yKr0(p) - p.y); return 0; } if (d / max(.35, sqrt(max(0., 1. - n.y * n.y))) < .0085) return 7; }
  if (p.y > .655 && q < .06) return 0;
  if (q > .13 && p.y > .28 || kLengan(p)) { vec2 l = kLg(p); float a = atan(l.y, p.z + .022), e = sLg(a); if (ksQ.x > .5) { if (l.x > .1765) return 10; return l.x > .1640 ? 8 : 1; } if (l.x > e) { kzd = l.x - e; return 0; } return l.x > e - .0165 ? 8 : 1; }
  if (p.y > yHm(p)) return 1;
  float c = yCl(p), k = yKk(p);
  if (p.y > c) return 2;
  if (p.y > k) { kzd = min(c - p.y, p.y - k); return 0; }
  float s = ySp(p) + .0070 * smoothstep(.1, .8, cos(atan(q - .088, p.z + .042)));                  // lidah sepatu
  if (p.y < s) { return p.y < .0098 ? 6 : p.y < ySol(p) ? 5 : 4; }
  return p.y > k - .0425 ? 9 : 3; }
float kSam(float y, float t) { return y / t; }
float kAngka(vec2 u, int ch) { if (abs(u.x) > .5 || abs(u.y) > .5) return 0.; vec4 t = texture2D(ksT, u + .5); return ch == 0 ? t.r : t.g; }
vec3 kNomor(vec3 c, vec2 u, vec3 isi, vec3 tepi) { float f = kAngka(u, 0), g = kAngka(u, 1); return mix(mix(c, tepi, smoothstep(.4, .6, g)), isi, smoothstep(.4, .6, f)); }
vec3 kMotif(vec3 p, bool lg, vec2 u) { vec3 c = ksB; float x = clamp(p.x, -.0800, .0800), y = p.y, lb = ksLb.x; int o = int(ksO.x + .5); bool dpn = !lg;
  float al = lg ? u.x : x;                                                             // di lengan motif berjalan mengelilingi lengan
  if (o == 1) c = mix(c, ksW1, kB(al + .0135 * lb, .054 * lb, .5));
  else if (o == 2) { if (dpn) c = mix(c, ksW1, kB(x, .016 * lb, .16)); }
  else if (o == 3) { float a = kB(al, .042, .5), b = kB(y, .042, .5); c = mix(c, ksW1, a * b + (1. - a) * (1. - b)); }
  else if (o == 4) { if (dpn) c = mix(c, ksW1, kS(.0105 - abs(y - .552))); }
  else if (o == 5) { if (dpn) c = mix(c, ksW1, kS(.024 - abs(y - .545))); }
  else if (o == 6) { if (dpn) c = mix(c, ksW1, max(kS(.016 - abs(y - .55)), kS(.013 - abs(p.x - .022)))); }
  else if (o == 7) { if (dpn) { float z = .012 * abs(mod(x / .026 + 8., 2.) - 1.); c = mix(c, ksW1, kS(.0075 - abs(y - .553 - z))); c = mix(c, ksW2, kS(.0042 - abs(y - .5375 - z))); c = mix(c, ksW3, kS(.0042 - abs(y - .5255 - z))); } }
  else if (o == 8 || o == 9 || o == 10) { float w = kB(y + .006 * sin(p.x * 70.) + (lg ? u.x * .3 : 0.), .036, .42); c = mix(c, ksW1, w * (o == 8 ? .9 : .6)); }
  else if (o == 11) { float n = srN(vec3(p.x * 46., p.y * 74., p.z * 46.)) + .35 * srN(p * 130.); c = mix(c, ksW1, kS((n - .72) * .016) * .85); }
  else if (o == 12) { if (dpn && abs(y - .55) < .03) c = mix(c, ksW1, max(kB(y + x, .024, .22), kB(y - x, .024, .22))); }
  else if (o == 13) { float w = kB(al + y * .5, .024, .5); c = mix(c, ksW1, w * .55); }
  else if (o == 14) { c = mix(c, ksW1, kS(p.x)); }
  else if (o == 15) { if (dpn) { float d = (p.x + (y - .53) * .80) * .78; c = mix(c, ksW1, kS(.0165 - abs(d))); } }
  else if (o == 16) c = mix(c, ksW1, kB((lg ? u.y * 1.15 : y) + .006, .044, .5));
  else if (o == 17) { float d = lg ? .034 - u.y : y - .600; c = mix(c, ksW1, kS(d)); }
  else if (o == 18) { vec2 g = vec2(u.x, y) / .030, i = floor(g), f = fract(g) - .5 - (vec2(srH(vec3(i, 1.)), srH(vec3(i, 2.))) - .5) * .35; float t = atan(f.y, f.x) + srH(vec3(i, 3.)) * 6., r = length(f); c = mix(c, ksW1, kS((.26 + .10 * cos(5. * t) - r) * .030) * .75 * (1. - kS((.07 - r) * .030))); }
  else if (o == 19) c = mix(c, ksW1, kB((al + y) * .7071, .034 * lb, .45));
  else if (o == 20) { if (dpn) c = mix(c, ksW1, kS(.021 * lb - abs(p.x))); }
  else if (o == 21) c = mix(c, ksW1, kB((al + y) * .7071, .030, .5));
  else if (o == 22) { float g = smoothstep(.60, .43, y); c = mix(c, ksW1, lg ? smoothstep(.0, .08, u.y) * .8 : g); }
  if (lg && ksQ.y > .5) c = ksLg;
  if (dpn && ksQ.z > .5) c = mix(c, ksSs, kS(.0165 - abs(p.z + .019)) * step(.05, abs(p.x)) * kS(.56 - y));
  return c; }
float kJh(float al, float me) { return srG(me, .0010) * mix(1., smoothstep(.10, .24, abs(fract(al / .0062) - .5)), srL(.0062)); }                 // jahitan putus-putus
// tinggi permukaan: kerut, anyaman, rib, jahitan
float kT(int z, vec3 p, vec3 n) { float h = 0., q = abs(p.x);
  if (z == 1) { bool lg = kLengan(p); vec2 l = kLg(p); vec2 u = lg ? vec2(atan(l.y, p.z + .022) * .042, l.x) : vec2(atan(p.x, p.z + .02) * .11, p.y);
    float ke = exp(-(pow((q - .080) / .050, 2.) + pow((p.y - .520) / .050, 2.))), pg = smoothstep(.49, .43, p.y) * (lg ? 0. : 1.);
    vec2 r = vec2(q * .62 + p.y * .78, p.y * .62 - q * .78); float k1 = srN(vec3(r.x * 14., r.y * 78., p.z * 16.)), k2 = srN(vec3(p.x * 26., p.y * 60. + p.x * 20., p.z * 24.)), k3 = srN(p * 21.);
    if (lg) k1 = srN(vec3(u.x * 18., l.x * 62. + u.x * 16., 2.));
    h += (1. - abs(2. * k1 - 1.)) * .0040 * (lg ? .55 : ke) + (1. - abs(2. * k2 - 1.)) * .0026 * pg + k3 * .0030;
    vec2 a = u / vec2(.0040, .0035); a.x += .5 * mod(floor(a.y), 2.); h -= (1. - smoothstep(.10, .34, length(fract(a) - .5))) * .00042 * srL(.0040);
    if (!lg) h -= srG(p.y - yHm(p) - .0085, .0012) * .0009; h -= srG(q - .0875, .0016) * step(.512, p.y) * .0015 * smoothstep(.92, .75, abs(n.x)); }
  else if (z == 2) { float a = atan(q - .056, p.z + .022), kr = exp(-pow((q - .0) / .045, 2.)) * smoothstep(.30, .36, p.y); vec2 r = vec2(q * .8 + p.y * .6, p.y * .8 - q * .6);
    h += (1. - abs(2. * srN(vec3(r.x * 16., r.y * 80., p.z * 12.)) - 1.)) * .0040 * kr + (1. - abs(2. * srN(vec3(sin(a) * 5., p.y * 13., cos(a) * 5.)) - 1.)) * .0038 * smoothstep(.40, .33, p.y) + srN(p * 24.) * .0024;
    h += sin((a * .055 + p.y) / .0034 * 6.2832) * .00016 * srL(.0034); h -= srG(p.y - yCl(p) - .0085, .0012) * .0010; h -= srG((a - 1.5708) * .055, .0014) * .0010; }
  else if (z == 3 || z == 9) { float a = atan(q - .078, p.z + .036), u = a * .042; bool lp = z == 9; float pr = lp ? .0056 : .0040; h += (.5 + .5 * cos(u / pr * 6.2832)) * (lp ? .0009 : .0004) * srL(pr); h += (.5 + .5 * cos(p.y / .0030 * 6.2832)) * .00016 * srL(.0030);
    if (!lp) { float c = 1. - abs(2. * srN(vec3(sin(a) * 2.2, p.y * 74., cos(a) * 2.2)) - 1.); h += c * .0034 * (smoothstep(.135, .105, p.y) * .9 + .06); float sg = smoothstep(.88, .72, abs(a)) * smoothstep(.112, .121, p.y) * smoothstep(.190, .181, p.y); h += sg * .0030; } else h += srN(p * 30.) * .0020; }
  else if (z == 4) { vec2 k = kKaki(p); float uj = smoothstep(.062, .085, k.x); h += srN(p * 420.) * .00016 * srL(.0036); float r = length(vec2((k.x - .062) * .9, k.y * 1.15)); h -= uj * srG(abs(fract(r / .0085) - .5) * .0085, .0014) * .0010 * smoothstep(.030, .042, p.y); h -= srG(k.x + .010 - (p.y - .03) * .35, .0014) * .0010 * step(.022, p.y); }
  else if (z == 5) h += srN(p * 90.) * .0008;
  else if (z == 7 || z == 8) h += (.5 + .5 * cos((z == 7 ? atan(p.x, p.z + .012) * .055 : atan(kLg(p).y, p.z + .022) * .040) / .0040 * 6.2832)) * .0007 * srL(.0040);
  else if (z == 10) { vec2 l = kLg(p); h += srN(p * 380.) * .00022 * srL(.004); if (l.x > .196) h += (.5 + .5 * cos(l.x / .0070 * 6.2832)) * .0012 * srL(.0070) * smoothstep(-.2, .3, dot(n, vec3(.62, .30, .0))); }
  return h; }
vec3 kWarna(int z, vec3 p, vec3 n, vec3 asal) { float q = abs(p.x); vec3 c = asal; kzr = .88;
  if (z == 0) { float t = max(kzi, smoothstep(.0095, .0045, kzd)); c = mix(asal, ksKl, t); c *= 1. - .30 * smoothstep(.0085, .0, kzd); return c; }
  if (z == 1) { bool lg = kLengan(p); vec2 l = kLg(p); vec2 u = lg ? vec2(atan(l.y, p.z + .022) * .042, l.x) : vec2(atan(p.x, p.z + .02) * .11, p.y); c = kMotif(p, lg, u); bool blk = p.z < -.018;
    if (!lg && ksO.y > .5) { if (blk) { vec2 v = vec2(-p.x, p.y - .528); c = kNomor(c, v / vec2(.176, .088), ksN, ksGn); } else if (ksO.z > .5) c = kNomor(c, vec2(p.x, p.y - .516) / vec2(.080, .040), ksN, ksGn); }
    float lm = dot(c, vec3(.3, .6, .1)); vec3 jh = lm > .25 ? c * .60 : c * 1.5 + .03; vec2 a = u / vec2(.0040, .0035); a.x += .5 * mod(floor(a.y), 2.); float lb = 1. - smoothstep(.10, .34, length(fract(a) - .5));
    float sp = lg ? smoothstep(.030, .046, l.y) : smoothstep(.016, .011, abs(p.z + .019)) * step(.05, q) * smoothstep(.555, .535, p.y); c *= 1. - lb * (.10 + .30 * sp) * srL(.0040);                                    // lubang angin, lebih besar di sisi dan ketiak
    if (!lg) { float hm = p.y - yHm(p); c = mix(c, jh, .75 * kJh(p.x + p.z, hm - .0070)); c = mix(c, jh, .75 * kJh(p.x + p.z, hm - .0100)); c *= 1. - .22 * srG(hm - .0085, .0010); c = mix(c, jh, .45 * srG(p.z + .019, .0010) * step(.05, q) * step(p.y, .51)); }
    float s1 = q - .0875; c = mix(c, jh, step(.512, p.y) * smoothstep(.92, .75, abs(n.x)) * (.55 * srG(s1, .0013) + .55 * kJh(p.y + p.z, s1 - (lg ? .0042 : -.0042))));
    float sh = p.z + .040; if (p.y > .60 && q < .0875 && q > .045) c = mix(c, jh, .45 * srG(sh, .0011) + .4 * kJh(q, sh - .0036));
    if (lg) c *= 1. - .25 * smoothstep(.0045, .0, sLg(atan(l.y, p.z + .022)) - .0165 - l.x) * (1. - ksQ.x);
    if (!lg && ksO.w > 1.5 && p.z > 0. && p.y > .568) { float b = kS(.0065 - q); c = mix(c, ksR, b); c = mix(c, jh, .7 * kJh(p.y, q - .0053)); float k = min(length(p.xy - vec2(0., .578)), length(p.xy - vec2(0., .592))); c = mix(c, vec3(.92), kS(.0024 - k)); c *= 1. - .6 * srG(k - .0024, .0006); }
    kzl = .10; }
  else if (z == 7) { c = ksR;  }
  else if (z == 8) { c = ksL; }
  else if (z == 2) { c = ksC; float a = atan(q - .056, p.z + .022), lm = dot(c, vec3(.3, .6, .1)), hm = p.y - yCl(p), sd = (a - 1.5708) * .055; vec3 jh = lm > .25 ? c * .60 : c * 1.5 + .03;
    c = mix(c, ksPt, kS(.0034 - abs(sd)) * step(.055, q)); c = mix(c, jh, .7 * (kJh(p.y, abs(sd) - .0056)) * step(.055, q)); c = mix(c, jh, .75 * (kJh(a * .055, hm - .0070) + kJh(a * .055, hm - .0100))); c *= 1. - .22 * srG(hm - .0085, .0010); c = mix(c, jh, .5 * srG(p.x, .0012) * step(.335, p.y));
    if (ksO.y > .5 && p.z > 0. && p.x > .02) c = kNomor(c, vec2(p.x - .062, p.y - .334) / vec2(.060, .030), ksNc, ksGc); c *= mix(.62, 1., smoothstep(.0, .014, yHm(p) - p.y)); kzr = .74; kzl = .22; }
  else if (z == 3 || z == 9) { c = ksK; float d = yKk(p) - p.y; if (z == 9) { c = mix(c, ksKs, kS(.0032 - abs(d - .0150)) + kS(.0032 - abs(d - .0265))); c *= 1. - .30 * smoothstep(.0385, .0425, d); } else { c *= 1. - .34 * smoothstep(.0500, .0425, d); float a = atan(q - .078, p.z + .036); c = mix(c, c * .82, .5 * smoothstep(1.9, 2.4, abs(a)) * smoothstep(.150, .130, p.y)); }
    { float pr = z == 9 ? .0056 : .0040, a = atan(q - .078, p.z + .036); c *= 1. - .16 * (.5 - .5 * cos(a * .042 / pr * 6.2832)) * srL(pr); } c *= mix(.68, 1., smoothstep(.0, .012, p.y - ySp(p))); }
  else if (z == 4) { vec2 k = kKaki(p); float d = ySp(p) - p.y, tm = smoothstep(.002, -.002, k.x + .010 - (p.y - .03) * .35); c = mix(ksSp, ksSa, tm * step(.009, d)); if (d < .009) { c = ksSa; c *= .86 + .14 * cos(atan(q - .088, p.z + .042) * 88.) * srL(.002); }
    float g = smoothstep(.020, .115, k.x) * smoothstep(.060, .022, p.y); vec2 f = vec2(k.x * .8 + p.y, k.x * .8 - p.y) / .0062; float ttk = 1. - smoothstep(g * .42 - .08, g * .42 + .02, length(fract(f) - .5)); c = mix(c, ksSa, ttk * srL(.0062) * step(.05, g) * .85);
    float lid = kS(.0098 - abs(k.y + .001)) * smoothstep(.046, .049, k.x) * smoothstep(.094, .091, k.x) * step(.045, p.y); c = mix(c, ksSp * .55, lid); float jr = srG(abs(k.y + .001) - .0118, .0010) * step(.046, k.x) * step(k.x, .094) * step(.045, p.y); c *= 1. - .35 * jr;
    for (float i = 0.; i < 5.; i++) { float e = length(vec2(k.x - .053 - i * .0088, abs(k.y + .001) - .0112)); if (p.y > .045) c = mix(c, vec3(.03), kS(.0013 - e)); }
    float hl = k.x + .010 - (p.y - .03) * .35; c *= 1. - .30 * srG(hl, .0010); c *= 1. - .35 * smoothstep(.0035, .0, p.y - ySol(p)); kzr = .42; kzl = .0; }
  else if (z == 5) { c = ksSo; float d = ySol(p) - p.y; c = mix(c, ksSa, kS(.0011 - abs(d - .0040))); kzr = .38; }
  else if (z == 6) { c = ksSt; kzr = .40; }
  else if (z == 10) { vec2 l = kLg(p); bool pg = dot(n, vec3(.62 * sign(p.x), .30, .0)) > .05; c = pg ? ksGa : ksGb; if (l.x < .1915) { c = ksGb; c = mix(c, ksGa, kS(.0032 - abs(l.x - .184))); } else if (pg) { c = mix(c, ksGb, kS(.0022 - abs(l.x - .2060 - .25 * abs(p.z + .012))) ); } c *= 1. - .3 * srG(l.x - .1915, .0010); kzr = .66; }
  return c; }
`;

  const kon = (a, b) => { const l = c => .3 * c.r + .6 * c.g + .1 * c.b; return Math.abs(l(a) - l(b)) + .35 * (Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b)); };
  const pilih = (T, dasar, ...c) => { for (const w of c) if (w && kon(dasar, w) > .16) return w; const l = .3 * dasar.r + .6 * dasar.g + .1 * dasar.b; return l > .35 ? dasar.clone().multiplyScalar(.45) : dasar.clone().lerp(new T.Color('#ffffff'), .72); };

  // warna angka yang terbaca di atas dasarnya (perbandingan terang)
  const baca = (dasar, ...c) => { const L = w => .2126 * w.r + .7152 * w.g + .0722 * w.b + .05, k = w => Math.max(L(w), L(dasar)) / Math.min(L(w), L(dasar)); return c.find(w => k(w) > 2.6) || c.sort((a, b) => k(b) - k(a))[0]; };

  // angka jersey: digambar sendiri dari garis tebal, jadi sama di semua komputer. Merah = isi, hijau = isi + pinggiran
  const ANGKA = ['M3 1A2 2 0 0 1 5 3V7A2 2 0 0 1 1 7V3A2 2 0 0 1 3 1Z', 'M1.2 2.7L3 1V9', 'M1 3.1A2 2.1 0 0 1 5 3.1C5 5.3 1 6.4 1 9H5.1', 'M1 2.6A2 1.85 0 1 1 3 4.7A2.1 2.15 0 1 1 .9 7.1', 'M4.1 9V1L.7 6.9H5.6', 'M4.8 1H1.6L1.25 4.7A2.15 2.25 0 1 1 1 7.4', 'M4.7 1.7C2.4 .3 1 3 1 6.7A2 2.3 0 1 0 5 6.7A2 2.3 0 0 0 1 6.7', 'M.9 1H5L2.5 9', 'M3 4.75A1.85 1.88 0 1 1 3.01 4.75ZM3 9A2.1 2.13 0 1 1 3.01 9Z', 'M1.3 8.3C3.6 9.7 5 7 5 3.3A2 2.3 0 1 0 1 3.3A2 2.3 0 0 0 5 3.3'];
  function angka(T, no) { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'), L = d => d === '1' ? 4.6 : 6.9; g.fillStyle = '#000'; g.fillRect(0, 0, 512, 256); let w = 0; for (const d of no) w += L(d); const s = 22, sx = s * 1.12; g.translate(256 - w * sx / 2, 128 - 5 * s); g.scale(sx, s); g.lineJoin = 'round'; g.lineCap = 'butt';
    g.globalCompositeOperation = 'lighten'; for (let k = 0; k <= 20; k++) { const a = k / 20 * Math.PI * 2; g.save(); g.lineWidth = 1.62; g.strokeStyle = k < 20 ? '#00ff00' : '#ffff00'; if (k < 20) g.translate(Math.cos(a) * .70 / 1.12, Math.sin(a) * .70); for (const d of no) { g.save(); g.translate(.45, 0); g.stroke(new Path2D(ANGKA[+d])); g.restore(); g.translate(L(d), 0); } g.restore(); }
    const t = new T.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = T.NoColorSpace || ''; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t; }

  // ------- bentuk tambahan: pita yang mengikuti permukaan badan -------
  function permukaan(o) { const g = o.geometry, P = g.attributes.position, J = g.attributes.skinIndex, W = g.attributes.skinWeight, I = g.index, n = (I ? I.count : P.count) / 3, X = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { X[i * 3] = P.getX(i); X[i * 3 + 1] = P.getY(i); X[i * 3 + 2] = P.getZ(i); }
    const ix = i => I ? I.getX(i) : i;
    const daerah = f => { const L = []; for (let t = 0; t < n; t++) { const a = ix(t * 3), b = ix(t * 3 + 1), c = ix(t * 3 + 2); if (f((X[a * 3] + X[b * 3] + X[c * 3]) / 3, (X[a * 3 + 1] + X[b * 3 + 1] + X[c * 3 + 1]) / 3, (X[a * 3 + 2] + X[b * 3 + 2] + X[c * 3 + 2]) / 3)) L.push(a, b, c); } return L; };
    // sinar dari O ke arah D: kena pertama; hasil titik + bobot tulang
    const sinar = (L, O, D) => { let best = 1e9, bi = -1, bu = 0, bv = 0; for (let t = 0; t < L.length; t += 3) { const a = L[t] * 3, b = L[t + 1] * 3, c = L[t + 2] * 3, e1x = X[b] - X[a], e1y = X[b + 1] - X[a + 1], e1z = X[b + 2] - X[a + 2], e2x = X[c] - X[a], e2y = X[c + 1] - X[a + 1], e2z = X[c + 2] - X[a + 2], px = D[1] * e2z - D[2] * e2y, py = D[2] * e2x - D[0] * e2z, pz = D[0] * e2y - D[1] * e2x, dt = e1x * px + e1y * py + e1z * pz; if (Math.abs(dt) < 1e-14) continue; const tx = O[0] - X[a], ty = O[1] - X[a + 1], tz = O[2] - X[a + 2], u = (tx * px + ty * py + tz * pz) / dt; if (u < -1e-4 || u > 1.0001) continue; const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (D[0] * qx + D[1] * qy + D[2] * qz) / dt; if (v < -1e-4 || u + v > 1.0001) continue; const r = (e2x * qx + e2y * qy + e2z * qz) / dt; if (r > 1e-4 && r < best) { best = r; bi = t; bu = u; bv = v; } }
      if (bi < 0) return null; const m = new Map(); [[L[bi], 1 - bu - bv], [L[bi + 1], bu], [L[bi + 2], bv]].forEach(([i, w]) => { for (let k = 0; k < 4; k++) { const j = J.getComponent(i, k), b = W.getComponent(i, k) * w; if (b > 0) m.set(j, (m.get(j) || 0) + b); } }); const s = [...m].sort((a, b) => b[1] - a[1]).slice(0, 4), jm = s.reduce((a, b) => a + b[1], 0) || 1; while (s.length < 4) s.push([0, 0]);
      return { p: [O[0] + D[0] * best, O[1] + D[1] * best, O[2] + D[2] * best], j: s.map(a => a[0]), w: s.map(a => a[1] / jm) }; };
    return { daerah, sinar }; }

  function bentuk(T, o, R) { const S = permukaan(o), A = { p: [], j: [], w: [], c: [], u: [], i: [], s: [] }, V = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], U = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
    /* pita(kena, N, tutup, M, tebal, warna, jenis): kena(i / N, t) = titik di permukaan (t 0..1 dari bawah ke atas pita), ditebalkan keluar dengan penampang membulat */
    const pita = (kena, N, tutup, M, tebal, luar, warna, jenis, kel) => { const G = []; for (let i = 0; i < (tutup ? N : N + 1); i++) { const B = []; for (let k = 0; k <= M; k++) { const h = kena(i / N, k / M); if (!h) return false; B.push(h); } G.push(B); }
      if (tutup) for (let u = 0; u < 3; u++) { const L = G.map(B => B.map(h => h.p)); G.forEach((B, i) => B.forEach((h, k) => { const a = L[(i + N - 1) % N][k], b = L[(i + 1) % N][k]; h.p = h.p.map((v, q) => v * .5 + (a[q] + b[q]) * .25); })); } if (tutup) G.push(G[0]);      // baris terakhir = baris pertama, supaya rajutannya menyambung
      const n0 = A.p.length / 3, W = M + 1; G.forEach((B, i) => { const tb = typeof tebal === 'function' ? tebal(i / N) : tebal; for (let k = 0; k <= M; k++) { const a = B[Math.max(0, k - 1)].p, b = B[Math.min(M, k + 1)].p, d = U(V(b, a)); let r = luar(B[k].p, i / N); const dt = r[0] * d[0] + r[1] * d[1] + r[2] * d[2]; r = U(r.map((v, q) => v - d[q] * dt)); const f = Math.pow(Math.max(0, Math.sin(Math.PI * k / M)), .45), t = tb * f - .0009; A.p.push(...B[k].p.map((v, q) => v + r[q] * t)); A.j.push(...B[k].j); A.w.push(...B[k].w); const w = typeof warna === 'function' ? warna(i / N, k / M) : warna; A.c.push(w.r, w.g, w.b); A.u.push(i / N * kel, k / M, jenis); } });
      if (tutup) A.s.push([n0, n0 + N * W, W]); for (let i = 0; i < N; i++) { const a = n0 + i * W, b = a + W; for (let k = 0; k < M; k++) A.i.push([a + k, b + k, b + k + 1], [a + k, b + k + 1, a + k + 1]); } return true; };
    const TAU = Math.PI * 2, W = R.w, hasil = {};
    // kerah
    { const L = S.daerah((x, y, z) => y > .54 && y < .70 && Math.hypot(x, z + .012) < .10), vK = R.kerah === 'v' ? VKERAH : R.kerah === 'polo' ? .020 : 0, yk = a => fur(F.kerah, a) - vK * Math.max(0, 1 - Math.abs(a) / VLEBAR), ray = (a, y) => S.sinar(L, [0, y, -.012], [Math.sin(a), 0, Math.cos(a)]), luar = p => U([p[0], .045, p[2] + .012]);
      /* lebar kerah diukur di permukaan, bukan ke bawah: bahu hampir datar, jadi pita yang diukur ke bawah akan melebar di samping */
      const jalur = new Map(), susur = (a, y0, w, t) => { const kn = a.toFixed(5); let Q = jalur.get(kn); if (!Q) { Q = []; let l = 0; for (let y = y0; l < w + .002 && Q.length < 60; y -= .0009) { const h = ray(a, y); if (!h) break; if (Q.length) l += Math.hypot(...V(h.p, Q[Q.length - 1].p)); h.l = l; Q.push(h); } jalur.set(kn, Q); } const c = w * (1 - t); for (let i = 1; i < Q.length; i++) if (Q[i].l >= c) { const A = Q[i - 1], B = Q[i], f = (c - A.l) / Math.max(1e-9, B.l - A.l); return { ...(f < .5 ? A : B), p: A.p.map((v, q) => v + (B.p[q] - v) * f) }; } return Q[Q.length - 1]; };
      const wrp = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
      if (R.kerah === 'polo') { const cel = .055, ang = f => cel + f * (TAU - 2 * cel); hasil.kerah = pita((f, t) => { const a = wrp(ang(f)), d = Math.abs(a), l = .017 + .013 * Math.exp(-Math.pow((d - .42) / .34, 2)); return susur(a, yk(a) + .0035, l, t); }, 72, false, 6, f => .0052 * Math.min(1, Math.min(f, 1 - f) * 40 + .25), luar, W.kerah, 2, .36); }
      else hasil.kerah = pita((f, t) => { const a = wrp(f * TAU); return susur(a, yk(a) + .0012, .0128, t); }, 72, true, 5, .0040, luar, W.kerah, 1, .36); }
    for (const sg of [1, -1]) { const nm = sg > 0 ? 'Ki' : 'Ka';
      // lengan: sumbu k, arah melintang m, dan z
      const k = [.6027 * sg, -.798, 0], m = [-.798 * sg, -.6027, 0], ax = s => [(.0918 + .6027 * s) * sg, .5918 - .798 * s, -.022], La = S.daerah((x, y, z) => { const q = x * sg, s = (q - .0918) * .6027 - (y - .5918) * .798; return q > .07 && s > -.01 && s < .215 && y > .36; }), rl = (a, s) => { const D = [m[0] * Math.sin(a), m[1] * Math.sin(a), Math.cos(a)]; return S.sinar(La, ax(s), D); }, luarL = p => { const q = (p[0] * sg - .0918) * .6027 - (p[1] - .5918) * .798, c = ax(q); return U(V(p, c)); };
      const ujung = R.kiper ? () => .1765 : a => fur(F.lengan, a); if (!R.lepas || R.kiper) hasil['manset' + nm] = pita((f, t) => { const a = f * TAU - Math.PI; return rl(a, ujung(a) + .0010 - (R.kiper ? .0125 : .0165) * t); }, 48, true, 5, R.kiper ? .0034 : .0032, luarL, W.lis, 1, .25);
      if (R.kiper) hasil['tali' + nm] = pita((f, t) => rl(f * TAU - Math.PI, .1900 - .0110 * t), 48, true, 4, .0030, luarL, W.sarungB, 3, .2);
      if (R.kapten && sg > 0) hasil.kapten = pita((f, t) => { const a = f * TAU - Math.PI, b = .5 + .5 * Math.sin(a); return rl(a, .0500 + .0160 * b + (.0095 - .0060 * b) * (1 - 2 * t)); }, 48, true, 5, .0028, luarL, (f, t) => t < .22 || t > .78 ? W.kaptenB : W.kapten, 1, .27);
      // bibir kaus kaki dan bibir sepatu
      const Lk = S.daerah((x, y) => x * sg > .0 && y > .17 && y < .28), Ls = S.daerah((x, y, z) => x * sg > .03 && y < .16);
      hasil['kausKaki' + nm] = pita((f, t) => { const a = f * TAU - Math.PI; return S.sinar(Lk, [.073 * sg, fur(F.kaki, a) + .0012 - .0075 * (1 - t), -.03], [Math.sin(a) * sg, 0, Math.cos(a)]); }, 44, true, 4, .0026, p => U([p[0] - .073 * sg, .02, p[2] + .03]), W.kausKaki, 1, .25);
      hasil['bibir' + nm] = pita((f, t) => { const a = f * TAU - Math.PI; return S.sinar(Ls, [.088 * sg, fur(F.sepatu, a) + .0012 - .0085 * (1 - t), -.042], [Math.sin(a) * sg, 0, Math.cos(a)]); }, 44, true, 5, .0032, p => U([p[0] - .088 * sg, .03, p[2] + .042]), W.sepatuA, 1, .22);
      // tali sepatu: silang di punggung kaki, simpul dua kuping
      const atas = (al, ac) => S.sinar(Ls, [(.0918 + .2870 * al + .9579 * ac) * sg, .15, -.0449 + .9579 * al - .2870 * ac], [0, -1, 0]);
      const tali = (Q, r, naik) => { const H = Q.map(([al, ac, n = 0]) => { const h = atas(al, ac - .001); return h && { ...h, p: [h.p[0], h.p[1] + naik + n, h.p[2]] }; }); if (H.some(h => !h)) return false; const n0 = A.p.length / 3, K = 6; H.forEach((h, i) => { const d = U(V(H[Math.min(H.length - 1, i + 1)].p, H[Math.max(0, i - 1)].p)), s = U(X([0, 1, 0], d)), u = X(d, s); for (let q = 0; q < K; q++) { const a = q / K * TAU, c = Math.cos(a) * r * 1.35, e = Math.sin(a) * r; A.p.push(...h.p.map((v, z) => v + s[z] * c + u[z] * e)); A.j.push(...h.j); A.w.push(...h.w); A.c.push(W.tali.r, W.tali.g, W.tali.b); A.u.push(i / H.length * .03, q / K, 4); } }); for (let i = 0; i < H.length - 1; i++) for (let q = 0; q < K; q++) { const a = n0 + i * K + q, b = n0 + i * K + (q + 1) % K; A.i.push([a, a + K, b + K], [a, b + K, b]); } for (const [e, bl] of [[0, 1], [H.length - 1, 0]]) for (let q = 1; q < K - 1; q++) { const a = n0 + e * K; A.i.push(bl ? [a, a + q, a + q + 1] : [a, a + q + 1, a + q]); } return true; };
      let ok = true; const g0 = .053, dg = .0088, w = .0112; for (let i = 0; i < 4; i++) for (const s of [1, -1]) { const Q = []; for (let t = 0; t <= 8; t++) { const f = t / 8; Q.push([g0 + dg * (i + f), s * w * (1 - 2 * f), s > 0 ? .0011 * Math.sin(Math.PI * f) : 0]); } ok = tali(Q, .00125, .0008) && ok; }
      { const Q = []; for (let t = 0; t <= 8; t++) Q.push([g0 + dg * 4, w * (1 - t / 4)]); ok = tali(Q, .00125, .0008) && ok; }
      for (const s of [1, -1]) { const Q = []; for (let t = 0; t <= 14; t++) { const a = t / 14 * Math.PI * 1.9 + .15; Q.push([g0 + .0035 + .0055 * Math.sin(a) + .004 * (1 - Math.cos(a)) * .5, s * (.0105 * (1 - Math.cos(a)) * .85 + .001), .0020 + .0016 * Math.sin(a * .5)]); } ok = tali(Q, .00120, .0010) && ok; ok = tali([[g0 + .002, s * .001, .0024], [g0 + .007, s * .004, .0026], [g0 + .013, s * .0075, .0022], [g0 + .019, s * .0095, .0016]], .00115, .0010) && ok; } hasil['tali sepatu' + nm] = ok; }
    // arah muka segitiga: keluar
    const P = A.p, idx = [], g = new T.BufferGeometry(); for (const t of A.i) idx.push(...t); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(A.c, 3)); g.setAttribute('kU', new T.Float32BufferAttribute(A.u, 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(A.j, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(A.w, 4)); g.setIndex(idx); g.computeVertexNormals(); { const N = g.attributes.normal; for (const [a, b, n] of A.s) for (let k = 0; k < n; k++) { const v = U([N.getX(a + k) + N.getX(b + k), N.getY(a + k) + N.getY(b + k), N.getZ(a + k) + N.getZ(b + k)]); N.setXYZ(a + k, ...v); N.setXYZ(b + k, ...v); } } g.computeBoundingSphere(); hasil.segitiga = idx.length / 3; return { g, hasil }; }

  const RINCI = `
varying vec3 vKu; varying vec3 vKp; float kph = 0., kpx = 0., kpy = 0., kpk = 0.;
float kpT(vec3 u, vec3 p) { if (u.z < 1.5) return (.5 + .5 * cos(u.x / .0040 * 6.2832)) * .0008 * srL(.0040); if (u.z < 2.5) return srN(p * 300.) * .0002 * srL(.004) - (srG(u.y - .16, .05) + srG(u.y - .10, .02)) * .0004; if (u.z < 3.5) return srN(p * 500.) * .0004 * srL(.003); return sin((u.x * 40. + u.y) * 6.2832 * 2.) * .0003 * srL(.0020); }
`;

  function pasang(T, tokoh, resep, op = {}) { let o = null; tokoh.traverse(m => { if (m.isSkinnedMesh && m.name !== 'muka' && m.material.name !== 'muka' && m.material.map && (!o || m.geometry.attributes.position.count > o.geometry.attributes.position.count)) o = m; }); if (!o) throw new Error('YTKostum: badan ber-tekstur tidak ditemukan'); if (!root.YTSerat) throw new Error('YTKostum: muat npc/serat.js dulu');
    const r = { baju: '#c4141c', celana: '#c4141c', kausKaki: '#c4141c', warnaKerah: '#1d6b3c', sepatu: '#f2f2f0', ...resep }, C = (a, b) => new T.Color(a || b || '#ffffff'), B = C(r.baju), putih = C('#f5f3ec'), hitam = C('#1b1c21'), terang = c => .3 * c.r + .6 * c.g + .1 * c.b;
    const kerah = C(r.warnaKerah, r.baju), lis = C(r.lis, r.warnaLengan || r.baju), cel = C(r.celana), kk = C(r.kausKaki), sp = C(r.sepatu), kiper = r.posisi === 'kiper', no = String(r.nomor || ''), adaNo = /^\d{1,2}$/.test(no), wn = C(r.warnaNomor, '#f5f3ec');
    const JT = root.YTBola ? root.YTBola.JERSEY : {}, timnas = op.nomorDada ?? (kiper ? !!JT[r.tim] && r.baju === JT[r.tim][7] : Object.values(JT).some(j => j[1] === r.baju && j[2] === r.celana && j[3] === r.kausKaki && j[6] === r.warnaNomor && (j[8].pola || null) === (r.pola || null))), alas = r.dasarNomor ? C(r.dasarNomor) : null, spA = terang(sp) > .22 ? hitam : putih, tl = terang(sp) > .55 ? C('#33363f') : putih;
    const W = { kerah, lis, kausKaki: kk, sepatuA: spA, tali: tl, sarungB: kon(B, hitam) > .16 ? hitam : C('#565b68'), kapten: op.kapten && op.kapten !== true ? C(op.kapten) : pilih(T, r.warnaLengan ? C(r.warnaLengan) : B, C('#f3c21b'), putih), kaptenB: hitam };
    const u = { ksB: B, ksC: cel, ksK: kk, ksR: kerah, ksL: lis, ksN: wn, ksGn: alas || (kon(wn, B) > .10 ? B.clone().multiplyScalar(terang(B) > .03 ? .82 : 1) : pilih(T, wn, hitam, putih)), ksW1: C(r.warnaPola, r.baju), ksW2: C(r.warnaPola2 || r.warnaPola, r.baju), ksW3: C(r.warnaPola3 || r.baju), ksLg: C(r.warnaLengan, r.baju), ksSs: C(r.warnaSisi, r.baju), ksSp: sp, ksSa: spA, ksSo: terang(sp) > .30 ? C('#2a2c34') : C('#eeece6'), ksSt: terang(sp) > .30 ? C('#8b8f99') : C('#50535d'), ksGa: kon(B, putih) > .16 || terang(B) > .5 ? putih : hitam, ksGb: W.sarungB, ksNc: baca(cel, wn, C(r.warnaKerah), B, putih, hitam), ksGc: cel.clone().multiplyScalar(.82), ksPt: pilih(T, cel, C(r.lis), C(r.warnaKerah), B, putih), ksKs: pilih(T, kk, C(r.lis), C(r.warnaKerah), cel, putih) };
    if (op.sneaker) { u.ksSa = sp.clone().multiplyScalar(.80); u.ksSo = u.ksSt = C('#f3f0e8'); }                       // sepatu santai: tumit senada, sol putih tebal
    const kl = kulit(T, o), U = {}; for (const k in u) U[k] = { value: u[k] }; const pl = Math.max(0, POLA.indexOf(r.pola || 'polos')); if (r.pola && !POLA.includes(r.pola)) console.warn('YTKostum: motif belum dikenal', r.pola); const jk = op.kerah || r.jenisKerah || 'bundar';
    U.ksKl = { value: kl }; U.ksO = { value: new T.Vector4(pl, adaNo ? 1 : 0, timnas ? 1 : 0, jk === 'v' ? 1 : jk === 'polo' ? 2 : 0) }; U.ksQ = { value: new T.Vector4(kiper ? 1 : 0, r.warnaLengan ? 1 : 0, r.warnaSisi ? 1 : 0, 0) }; U.ksLb = { value: new T.Vector2((r.lebarPola || 13) / 13, op.kapten ? .076 : 0) }; U.ksT = { value: angka(T, adaNo ? no : '0') };
    if (kiper) { const g = o.geometry = o.geometry.clone(), P = g.attributes.position, N = g.attributes.normal, A = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = Math.abs(x), s = (q - .0918) * .6027 - (y - .5918) * .798, a = q > .10 && s > .078 && y > .28 ? Math.min(1, (s - .078) / .006) * (s > .1765 ? .0030 : .0040) : 0; A[i * 3] = x + N.getX(i) * a; A[i * 3 + 1] = y + N.getY(i) * a; A[i * 3 + 2] = z + N.getZ(i) * a; } g.setAttribute('position', new T.BufferAttribute(A, 3)); }
    const { g, hasil } = bentuk(T, o, { kerah: jk, kiper, kapten: op.kapten, lepas: op.lepas, w: W }), D = root.YTSerat.DASAR;
    const m = o.material.clone(); m.roughness = .85; m.metalness = 0; m.customProgramCacheKey = () => op.lepas ? 'kostum-badan' : 'kostum'; if (op.lepas) m.defines = { ...m.defines, KAIN_LEPAS: 1 }; m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKs, vKn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvKs = position; vKn = normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vKs, vKn;\n' + D + GLSL).replace('#include <color_fragment>', `#include <color_fragment>
 { vec3 dx = dFdx(vKs), dy = dFdy(vKs); srP = max(length(dx), length(dy)); kzE = max(.00012, srP * .7); vec3 n = normalize(vKn); kzn = kZona(vKs, n);
#ifdef KAIN_LEPAS
 if (ksQ.x < .5 && (kzn == 8 || kzn == 1) && kLengan(vKs) && kLg(vKs).x > max(vKs.x > 0. ? ksLb.y : 0., max(sLg(atan(kLg(vKs).y, vKs.z + .022)) - .026, .028 + .042 * smoothstep(.1, .8, .5 + .5 * sin(atan(kLg(vKs).y, vKs.z + .022))))) || kzn == 2 && vKs.y < yCl(vKs) + .013) { kzn = 0; kzd = 1.; kzi = 1.; } else if (kzn == 1 && !kLengan(vKs) && vKs.y < yHm(vKs) + .016) kzn = 2;
#endif
 diffuseColor.rgb = kWarna(kzn, vKs, n, diffuseColor.rgb); if (kzn > 0) { kzh = kT(kzn, vKs, n); kzx = kT(kzn, vKs + dx, n); kzy = kT(kzn, vKs + dy, n); } }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (kzn > 0) roughnessFactor = kzr;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (kzn > 0) normal = srB(-vViewPosition, normal, kzh, kzx, kzy, 1.5 * (1. - smoothstep(.010, .020, srP)), faceDirection);')
        .replace('#include <opaque_fragment>', 'if (kzl > 0.) { float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); outgoingLight += (diffuseColor.rgb + .03) * fr * kzl; }\n#include <opaque_fragment>'); }; o.material = m;
    const mp = new T.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0, side: T.DoubleSide, name: 'kostum' }); mp.customProgramCacheKey = () => 'kostum-pita'; mp.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 kU; varying vec3 vKu, vKp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvKu = kU; vKp = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + D + RINCI).replace('#include <color_fragment>', `#include <color_fragment>
 { vec3 dx = dFdx(vKp), dy = dFdy(vKp); srP = max(length(dx), length(dy)); kph = kpT(vKu, vKp); kpx = kpT(vKu + dFdx(vKu), vKp + dx); kpy = kpT(vKu + dFdy(vKu), vKp + dy); if (vKu.z < 1.5) diffuseColor.rgb *= 1. - .22 * (.5 - .5 * cos(vKu.x / .0040 * 6.2832)) * srL(.0040); }`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = srB(-vViewPosition, normal, kph, kpx, kpy, 1.5, faceDirection);'); };
    const k = new T.SkinnedMesh(g, mp); k.name = 'kostum'; k.position.copy(o.position); k.quaternion.copy(o.quaternion); k.scale.copy(o.scale); k.frustumCulled = o.frustumCulled; k.castShadow = o.castShadow; k.receiveShadow = o.receiveShadow; (o.parent || tokoh).add(k); k.bind(o.skeleton, o.bindMatrix); hasil.badan = o; return hasil; }

  // bahan yang sama untuk kain lepas (angin/angin.js): letak titik asalnya dibaca dari atribut kR dan kN
  const bahanLepas = (T, o) => { const a = o.material, m = a.clone(); m.map = null; m.defines = { ...m.defines }; delete m.defines.KAIN_LEPAS; m.side = T.DoubleSide; m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -1; m.name = 'kain'; m.customProgramCacheKey = () => 'kostum-lepas'; m.onBeforeCompile = s => { a.onBeforeCompile(s); s.vertexShader = s.vertexShader.replace('varying vec3 vKs, vKn;', 'attribute vec3 kR, kN; varying vec3 vKs, vKn;').replace('vKs = position; vKn = normal;', 'vKs = kR; vKn = kN;'); }; return m; };

  function kulit(T, o) { const im = o.material.map.image, P = o.geometry.attributes.position, Q = o.geometry.attributes.uv, c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 512, 512); const D = g.getImageData(0, 0, 512, 512).data, L = [[], [], []]; for (let i = 0; i < P.count; i++) { const q = Math.abs(P.getX(i)), y = P.getY(i), s = (q - .0918) * .6027 - (y - .5918) * .798; if (q < .13 || s < .10 || s > .16 || y < .3) continue; const v = o.material.map.flipY ? 1 - Q.getY(i) : Q.getY(i), k = (Math.min(511, Math.max(0, v * 512 | 0)) * 512 + Math.min(511, Math.max(0, Q.getX(i) * 512 | 0))) * 4; for (let j = 0; j < 3; j++) L[j].push(D[k + j]); } const m = L.map(a => a.sort((x, y) => x - y)[a.length >> 1] / 255); return new T.Color().setRGB(m[0], m[1], m[2], T.SRGBColorSpace || undefined); }

  root.YTKostum = { pasang, permukaan, bahanLepas, fur, POLA, KERAH: ['bundar', 'v', 'polo'], batas: F };
})(typeof window !== 'undefined' ? window : globalThis);
