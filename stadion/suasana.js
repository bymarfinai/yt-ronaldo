/* Suasana luar: langit berawan, pantulan langit, dan kedalaman (celah dan sudut lebih gelap). Semua dibuat kode.
     const A = YTSuasana.langit(T, renderer, { ufuk: '#b9ddf0' });   scene.add(A.mesh);  A.perbarui(kamera, detik, cermin)
     const K = YTSuasana.kedalaman(T, renderer, { kuat: 1 });         K.gambar(scene, kamera)      // pengganti renderer.render
     YTSuasana.GLSL + YTSuasana.seragam(shader)                       // vec3 lgP(vec3 arah, float buram): pantulan langit di bahan lain
   Langit dilukis sekali ke tekstur (awan bervolume), jadi murah saat dipakai. cermin = -1 kalau arah z matahari dibalik. */
(function (root) {
  const MH = [-90, 150, -80], pj = Math.hypot(...MH), ARAH = MH.map(a => a / pj);   // arah ke matahari untuk pandangan luar
  const VS = 'varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const U = { lgT: { value: null }, lgZ: { value: 1 }, lgU: { value: null } };
  // arah → letak di tekstur: x = arah mata angin, y = akar tinggi (ufuk mendapat titik lebih banyak)
  const GLSL = `
uniform sampler2D lgT; uniform float lgZ; uniform vec3 lgU;
vec2 lgV(vec3 d) { return vec2(atan(d.z * lgZ, d.x) / 6.2831853 + .5, sqrt(clamp(asin(clamp(d.y, 0., 1.)) / 1.5707963, 0., 1.))); }
vec3 lgP(vec3 d, float b) { vec3 l = textureLod(lgT, lgV(d), b * 7.).rgb; return mix(vec3(.16, .19, .15), l, smoothstep(-.12, .04, d.y)); }
`;
  const LUKIS = `
varying vec2 vU; uniform vec3 ufuk, mh; uniform float bibit;
float hs(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973) + bibit * .013); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hs(i), hs(i + vec3(1, 0, 0)), f.x), mix(hs(i + vec3(0, 1, 0)), hs(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hs(i + vec3(0, 0, 1)), hs(i + vec3(1, 0, 1)), f.x), mix(hs(i + vec3(0, 1, 1)), hs(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fb(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * n3(p); p = p * 2.13 + 7.1; a *= .5; } return s / .9375; }
float tutup(vec2 p) { return smoothstep(.54, .74, n3(vec3(p * .75, 3.)) * .68 + n3(vec3(p * 2.1, 9.)) * .32); }
// awan kumulus: alas rata, puncak bergumpal. p dalam km, y 0..1 = alas..puncak
float awan(vec3 p, bool halus) { float t = tutup(p.xz); if (t < .02) return 0.; float H = 1.02 * sqrt(t), bentuk = smoothstep(0., .1, p.y) * (1. - smoothstep(.35 * H, H, p.y)) * smoothstep(0., .25, t); if (bentuk < .02) return 0.; float d = fb(p * vec3(3.4, 3., 3.4)); float e = halus ? n3(p * 17.) * .14 + n3(p * 37.) * .07 : .1; return clamp((bentuk * 1.1 - (1. - d) * .95 - e) * 3.2, 0., 1.); }
void main() {
  float az = (vU.x - .5) * 6.2831853, el = vU.y * vU.y * 1.5707963; vec3 d = vec3(cos(az) * cos(el), sin(el), sin(az) * cos(el));
  float h = d.y, s = max(dot(d, mh), 0.); vec3 atas = vec3(.055, .235, .62), tengah = vec3(.19, .5, .86);
  vec3 c = mix(ufuk, tengah, smoothstep(0., .3, h)); c = mix(c, atas, smoothstep(.18, .95, h));
  c += vec3(1., .82, .55) * (pow(s, 8.) * .1 + pow(s, 60.) * .25); c = mix(c, vec3(3.2, 3., 2.6), smoothstep(.9993, .9997, s));
  // awan tipis tinggi
  { vec2 q = d.xz / (h + .12) * 1.3; float t = fb(vec3(q.x * .9 + q.y * .3, q.y * 1.7, 1.)); c = mix(c, vec3(.94, .97, 1.), smoothstep(.52, .9, t) * .3 * smoothstep(.06, .3, h)); }
  if (h > .012) {
    const int L = 48; float a = 1.5 / (h + .035), b = 2.45 / (h + .035), dt = (b - a) / float(L), T = 1., g = hs(vec3(gl_FragCoord.xy, 5.)); vec3 I = vec3(0.); float jauh = 0., bobot = 0.;
    for (int i = 0; i < L; i++) { float t = a + (float(i) + g * .6) * dt; vec3 p = vec3(d.x * t, (t * (h + .035) - 1.5) / .95, d.z * t); p.xz += vec2(11.3, 4.7); float q = awan(p, true); if (q > .01) {
      float o = 0.; for (int j = 1; j < 4; j++) o += awan(p + mh * vec3(.16, .13, .16) * float(j), false); float terang = exp(-o * .62), bubuk = 1. - exp(-q * 3.) * .35, fase = .82 + .5 * pow(s, 6.);
      vec3 w = mix(vec3(.43, .53, .68), vec3(1.16, 1.1, 1.), terang * bubuk) * fase; w *= mix(.74, 1.04, smoothstep(0., .55, p.y)); float al = 1. - exp(-q * dt * 9.); I += T * al * w; jauh += T * al * t; bobot += T * al; T *= 1. - al; if (T < .02) break; } }
    float al = 1. - T; if (al > .003) { float kb = 1. - exp(-(jauh / bobot) * .035); vec3 w = mix(I / al, ufuk * 1.03, kb * .85); c = mix(c, w, al * smoothstep(.012, .07, h) * (1. - smoothstep(.5, .72, h))); }
  }
  gl_FragColor = vec4(c, 1.);
}`;
  let kv = null; const layar = T => kv || (kv = { g: new T.PlaneGeometry(2, 2), k: new T.OrthographicCamera(-1, 1, 1, -1, 0, 1) });
  const sapu = (T, r, m, ke) => { const { g, k } = layar(T), s = new T.Scene(), q = new T.Mesh(g, m); q.frustumCulled = false; s.add(q); const l = r.getRenderTarget(), a = r.shadowMap.autoUpdate, u = r.shadowMap.needsUpdate; r.shadowMap.needsUpdate = false; r.setRenderTarget(ke); r.render(s, k); r.setRenderTarget(l); r.shadowMap.autoUpdate = a; r.shadowMap.needsUpdate = u; };
  function langit(T, r, o = {}) {
    const ufuk = new T.Color(o.ufuk || '#b9ddf0'), L = o.lebar || 2048, t = new T.WebGLRenderTarget(L, L >> 1, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, depthBuffer: false }); t.texture.wrapS = T.RepeatWrapping; t.texture.wrapT = T.ClampToEdgeWrapping;
    const m = new T.ShaderMaterial({ uniforms: { ufuk: { value: ufuk }, mh: { value: new T.Vector3(...ARAH) }, bibit: { value: o.bibit || 4 } }, vertexShader: VS, fragmentShader: LUKIS, depthTest: false, depthWrite: false, toneMapped: false }); let bb = o.bibit || 4; sapu(T, r, m, t);
    U.lgT.value = t.texture; U.lgU.value = new T.Vector3(ufuk.r, ufuk.g, ufuk.b); const putar = { value: 0 };
    const mt = new T.ShaderMaterial({ uniforms: { ...U, putar }, side: T.BackSide, depthTest: false, depthWrite: false, fog: false, toneMapped: false, vertexShader: 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position * 10., 1.); gl_Position = p; }', fragmentShader: `varying vec3 vD; uniform float putar; ${GLSL} void main() { vec3 d = normalize(vD); vec3 c = d.y <= 0. ? lgU : textureLod(lgT, lgV(d) + vec2(putar, 0.), 0.).rgb; gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}` });
    const x = new T.Mesh(new T.SphereGeometry(1, 32, 24), mt); x.name = 'langit'; x.frustumCulled = false; x.renderOrder = -1000;
    return { mesh: x, ufuk, arah: ARAH, perbarui(k, d = 0, cermin = 1) { U.lgZ.value = cermin; putar.value = d * .00012; }, bibit(b) { if (b === bb) return; bb = b; m.uniforms.bibit.value = b; sapu(T, r, m, t); }, buang() { t.dispose(); m.dispose(); mt.dispose(); x.geometry.dispose(); } };
  }
  const seragam = s => { Object.assign(s.uniforms, U); };

  /* ================= kedalaman: celah, sudut, dan kaki benda menggelap ================= */
  function kedalaman(T, r, o = {}) {
    let A = null, B = null, C = null, w = 0, h = 0; const kuat = o.kuat === undefined ? 1 : o.kuat, ukur = new T.Vector2();
    const u = { dl: { value: null }, wr: { value: null }, ao: { value: null }, px: { value: new T.Vector2() }, pi_: { value: new T.Matrix4() }, pr: { value: new T.Matrix4() }, nf: { value: new T.Vector2() }, kuat: { value: kuat } };
    const DLM = `varying vec2 vU; uniform sampler2D dl, wr, ao; uniform vec2 px, nf; uniform mat4 pi_, pr; uniform float kuat;
float zD(vec2 v) { float d = textureLod(dl, v, 0.).r; return nf.x * nf.y / ((nf.y - nf.x) * d - nf.y); }   // z pandangan (negatif)
vec3 pD(vec2 v) { float z = zD(v); vec4 p = pi_ * vec4(v * 2. - 1., 0., 1.); vec3 a = p.xyz / p.w; return a * (z / a.z); }`;
    const mA = new T.ShaderMaterial({ uniforms: u, vertexShader: VS, depthTest: false, depthWrite: false, toneMapped: false, fragmentShader: DLM + `
void main() { vec3 p = pD(vU); float jr = -p.z; if (jr > nf.y * .9 || jr > 1400.) { gl_FragColor = vec4(1., 1., 0., 1.); return; }
  vec3 x1 = pD(vU + vec2(px.x, 0.)) - p, x0 = p - pD(vU - vec2(px.x, 0.)), y1 = pD(vU + vec2(0., px.y)) - p, y0 = p - pD(vU - vec2(0., px.y)); vec3 n = normalize(cross(abs(x1.z) < abs(x0.z) ? x1 : x0, abs(y1.z) < abs(y0.z) ? y1 : y0));
  float acak = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))), gl = 0., gb = 0.;
  for (int s = 0; s < 2; s++) { float R = s == 0 ? clamp(jr * .022, .16, 2.6) : clamp(jr * .11, .9, 13.), rl = R * pr[1][1] * .5 / jr; rl = min(rl, .16); float g = 0.;
    for (int i = 0; i < 10; i++) { float f = (float(i) + .5 + acak * .9) / 10., a = (float(i) + acak) * 2.399963 + float(s) * 1.3; vec2 v = vU + vec2(cos(a) * px.x / px.y, sin(a)) * rl * f; if (v.x < 0. || v.y < 0. || v.x > 1. || v.y > 1.) continue; vec3 q = pD(v) - p; float l = length(q), c = dot(q, n) / max(l, 1e-4); g += max(0., c - .12 - jr * .00012) * (1. - smoothstep(R * .55, R * 1.5, l)); }
    if (s == 0) gl = g / 10.; else gb = g / 10.; }
  float a = clamp(1. - gl * 2.3, 0., 1.) * clamp(1. - gb * 2.1, 0., 1.); gl_FragColor = vec4(mix(a, 1., smoothstep(500., 1400., jr)), jr / 1400., 0., 1.); }` });
    const mB = new T.ShaderMaterial({ uniforms: u, vertexShader: VS, depthTest: false, depthWrite: false, toneMapped: false, fragmentShader: DLM + `
void main() { vec4 c = textureLod(wr, vU, 0.); float z0 = zD(vU), s = 0., b = 0.; for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) { vec2 v = vU + vec2(float(i), float(j)) * px * 1.25; vec2 a = textureLod(ao, v, 0.).rg; float k = exp(-abs(a.g * 1400. + z0) / (.05 - z0 * .02)) + 1e-4; s += a.r * k; b += k; }
  float a = -z0 > nf.y * .9 ? 1. : mix(1., s / b, kuat); vec3 w = c.rgb * mix(vec3(a), vec3(1.), .0); w = mix(w, w * vec3(.96, .98, 1.05), (1. - a) * .6);
  w = max(w, 0.); float l = dot(w, vec3(.2126, .7152, .0722)); w = mix(vec3(l), w, .93); w = max(w, 0.); w = mix(w, w * w * (3. - 2. * min(w, 1.)), .0); vec3 e = w / (1. + max(w - .8, 0.) * .6); gl_FragColor = vec4(e, 1.);
#include <colorspace_fragment>
}` });
    const siap = () => { r.getDrawingBufferSize(ukur); if (A && ukur.x === w && ukur.y === h) return; if (A) { A.dispose(); B.dispose(); } w = ukur.x; h = ukur.y; A = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: o.halus === undefined ? 4 : o.halus, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); A.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType); B = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false }); };
    return { gambar(s, k) { siap(); const l = r.getRenderTarget(); r.setRenderTarget(A); r.render(s, k); r.setRenderTarget(l); u.dl.value = A.depthTexture; u.wr.value = A.texture; u.ao.value = B.texture; u.px.value.set(1 / w, 1 / h); u.pr.value.copy(k.projectionMatrix); u.pi_.value.copy(k.projectionMatrixInverse); u.nf.value.set(k.near, k.far); u.ao.value = null; sapu(T, r, mA, B); u.ao.value = B.texture; sapu(T, r, mB, l); }, buang() { if (A) { A.dispose(); B.dispose(); } mA.dispose(); mB.dispose(); }, set kuat(v) { u.kuat.value = v; } };
  }
  /* ================= bayangan tajam di sekitar kamera ================= */
  // matahari kedua tanpa cahaya, hanya peta bayangannya yang dipakai: bayangan stadion tetap dari matahari utama, yang dekat kamera dari sini
  function bayangDekat(T, s, l, peta = 2048) {
    const c = T.ShaderChunk, a = 'getShadow( directionalShadowMap[ i ]'; if (!c.lights_fragment_begin.includes('YT_DEKAT')) { const i = c.lights_fragment_begin.indexOf(a), j = c.lights_fragment_begin.indexOf(';', i) + 1; c.lights_fragment_begin = c.lights_fragment_begin.slice(0, j) + `
	// YT_DEKAT
	#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
	directLight.color *= receiveShadow ? getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ) : 1.0;
	#endif` + c.lights_fragment_begin.slice(j); }
    const d = new T.DirectionalLight(0xffffff, 0), k = d.shadow.camera; d.castShadow = true; d.shadow.mapSize.set(peta, peta); d.shadow.bias = -.0005; d.shadow.normalBias = .03; s.add(d, d.target); let f = null, R0 = 0; const v = new T.Vector3(), arah = new T.Vector3(), p = new T.Vector3();
    return { reset() { f = null; }, ikut(kam, tanah, mati) { const h = Math.max(1, kam.position.y - tanah), jauh = mati || h > 60, R = jauh ? 1 : Math.min(75, 22 + h * 2.2); kam.getWorldDirection(v); const n = Math.hypot(v.x, v.z) || 1, turun = Math.min(R * .82, v.y < -.05 ? h / -v.y * n : 1e9); if (jauh) p.set(0, 900, 0); else p.set(kam.position.x + v.x / n * turun, tanah, kam.position.z + v.z / n * turun); if (f && f.distanceTo(p) < R * .12 && Math.abs(R - R0) < R * .1) return false; f = p.clone(); R0 = R; k.left = k.bottom = -R; k.right = k.top = R; k.near = 1; k.far = 260; k.updateProjectionMatrix(); arah.copy(l.position).normalize(); d.target.position.copy(p); d.position.copy(p).addScaledVector(arah, 130); d.updateMatrixWorld(); d.target.updateMatrixWorld(); return true; } };
  }
  root.YTSuasana = { langit, kedalaman, bayangDekat, GLSL, seragam, ARAH };
})(typeof window !== 'undefined' ? window : globalThis);
