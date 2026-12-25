/* Lapisan layar untuk VFX: pendar cahaya, garis kecepatan, kilat, buram, warna kenangan, transisi, dan tulisan nama jurus.
     const L = YTVfx.layar(THREE, renderer);  L.ukuran(lebar, tinggi);  L.gambar(scene, kamera, { kilat: .5, garis: .8, … });     // pengganti renderer.render
   Isian (semua boleh kosong): pendar 0–2 · kilat 0–1 + warnaKilat · garis 0–1 + warnaGaris + pusat [x, y] (0–1) · vinyet 0–1 · abu 0–1 · kenangan 0–1 ·
     buram 0–1 (tarikan dari pusat) · fokus (meter dari kamera) + lembut 0–1 (latar buram) · kroma 0–1 · negatif 0–1 · letter 0–1 (pita hitam) ·
     transisi: [jenis, 0–1, warna]  jenis = bola, sapuan, titik, garis, cat, tirai ·  tulisan: { teks, kecil, warna, warna2, maju 0–1, x, y } */
(root => { const V = root.YTVfx, F = () => root.YTHuruf;
  const TR = { bola: 1, sapuan: 2, titik: 3, garis: 4, cat: 5, tirai: 6 };
  V.layar = (T, r) => { const op = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false }, U = new T.WebGLRenderTarget(4, 4, { ...op, depthBuffer: true, samples: 4 }); U.depthTexture = new T.DepthTexture(4, 4); U.depthTexture.type = T.UnsignedIntType;
    const X = [0, 1, 2, 3].map(() => [new T.WebGLRenderTarget(4, 4, op), new T.WebGLRenderTarget(4, 4, op)]), S = new T.Scene(), K = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), Q = new T.Mesh(new T.PlaneGeometry(2, 2)); Q.frustumCulled = false; S.add(Q);
    const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', bahan = (u, f) => new T.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: f, depthTest: false, depthWrite: false });
    const terang = bahan({ x: { value: null }, p: { value: new T.Vector2() } }, 'uniform sampler2D x;uniform vec2 p;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.);c+=min(texture2D(x,u+o*p).rgb,vec3(6.));}c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.02,1.6,m),1.);}');
    const kabur = bahan({ x: { value: null }, p: { value: new T.Vector2() } }, 'uniform sampler2D x;uniform vec2 p;varying vec2 u;void main(){vec4 c=texture2D(x,u)*.227;c+=(texture2D(x,u+p*1.385)+texture2D(x,u-p*1.385))*.316;c+=(texture2D(x,u+p*3.231)+texture2D(x,u-p*3.231))*.0703;gl_FragColor=c;}');
    const salin = bahan({ x: { value: null } }, 'uniform sampler2D x;varying vec2 u;void main(){gl_FragColor=min(texture2D(x,u),vec4(4.));}');
    const u = { x: { value: U.texture }, z: { value: U.depthTexture }, b0: { value: X[0][0].texture }, b1: { value: X[1][0].texture }, b2: { value: X[2][0].texture }, k0: { value: X[3][0].texture }, uAs: { value: 1 }, uT: { value: 0 }, uPd: { value: .8 }, uKl: { value: 0 }, cKl: { value: new T.Color(1, 1, 1) }, uGr: { value: 0 }, cGr: { value: new T.Color(1, 1, 1) }, uPs: { value: new T.Vector2(.5, .5) }, uVn: { value: .25 }, uAb: { value: 0 }, uKn: { value: 0 }, uBr: { value: 0 }, uFk: { value: 5 }, uLb: { value: 0 }, uNF: { value: new T.Vector2(.1, 100) }, uKr: { value: 0 }, uNg: { value: 0 }, uLt: { value: 0 }, uTr: { value: 0 }, uTp: { value: 0 }, cTr: { value: new T.Color(0, 0, 0) }, tl: { value: null }, uTl: { value: new T.Vector4(0, 0, 1, 1) }, uTa: { value: 0 } };
    const akhir = bahan(u, `uniform sampler2D x,z,b0,b1,b2,k0,tl;uniform float uAs,uT,uPd,uKl,uGr,uVn,uAb,uKn,uBr,uFk,uLb,uKr,uNg,uLt,uTr,uTp,uTa;uniform vec3 cKl,cGr,cTr;uniform vec2 uPs,uNF;uniform vec4 uTl;varying vec2 u;${V.GLSL}
vec3 am(vec2 p){vec3 c=texture2D(x,p).rgb;if(uLb>0.){float d=texture2D(z,p).r,e=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));c=mix(c,texture2D(k0,p).rgb,smoothstep(.18,.75,abs(e-uFk)/max(uFk,.5)*.9)*uLb);}return min(c,vec3(8.));}
void main(){vec2 as=vec2(uAs,1.),d=(u-uPs);vec3 c;float R=length(d*as);
if(uBr>0.){c=vec3(0.);for(int i=0;i<8;i++)c+=am(uPs+d*(1.-uBr*.16*(float(i)+hs(u*91.+uT)-.5)/8.));c/=8.;}else if(uKr>0.){vec2 e=d*.018*uKr;c=vec3(am(u+e).r,am(u).g,am(u-e).b);}else c=am(u);
c+=(texture2D(b0,u).rgb*.55+texture2D(b1,u).rgb*.6+texture2D(b2,u).rgb*.75)*uPd;
float g=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(g),uAb);
if(uKn>0.){vec3 s=mix(vec3(.13,.07,.035),vec3(1.05,.88,.6),smoothstep(0.,.95,pow(g,.8)));c=mix(c,mix(s,c,.22),uKn);c+=(hs(u*300.+floor(uT*12.))-.5)*.05*uKn;c=mix(c,vec3(.95,.86,.7),smoothstep(.45,.95,R/(.5*length(as)))*.55*uKn);}
if(uGr>0.){float a=atan(d.y*1.,d.x*uAs)*1.,f=floor(uT*14.),q=dr(vec2(a*26.+f*7.3,f*3.1))*.62+dr(vec2(a*61.-f*5.1,f))*.38,e=smoothstep(.60,.70,q)*smoothstep(mix(.72,.30,uGr)+.2*dr(vec2(a*33.,f*2.)),1.05,R/(.5*length(as)));c=mix(c,cGr,e*min(1.,uGr*1.4));}
c*=1.-uVn*smoothstep(.5,1.05,R/(.5*length(as)));
c=mix(c,cKl*1.6,uKl);
float m=max(c.r,max(c.g,c.b));if(m>1.)c=mix(c/m,vec3(1.),1.-exp(-(m-1.)*.2));
c=mix(12.92*c,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
c=mix(c,1.-c,uNg);
if(uLt>0.)c*=step(uLt*.11,u.y)*step(u.y,1.-uLt*.11);
if(uTr>.5){float A=0.,h=uTp;vec2 q=(u-.5)*as;float J=.5*length(as);if(uTr<1.5)A=smoothstep(0.,.004,length((u-uPs)*as)-J*2.*pow(1.-h,1.6));else if(uTr<2.5){float e=(u.x+u.y*.35)/1.35+(awan(vec2(u.y*3.,u.x*1.2))-.5)*.22;A=smoothstep(0.,.006,h*1.3-.1-e);}
else if(uTr<3.5){vec2 g=mat2(.866,.5,-.5,.866)*q*15.;vec2 e=fract(g)-.5;float l=h*2.1-(u.x*.5+.5*(1.-u.y))*1.;A=smoothstep(0.,.05,l*.76-length(e));}
else if(uTr<4.5){float e=dr(vec2(u.y*34.,3.))*.55+u.x*.45;A=step(e,h*1.02);}
else if(uTr<5.5){float n=0.;for(int i=0;i<9;i++){float s=float(i);vec2 p=vec2(hs(vec2(s,1.3)),hs(vec2(s,7.7)))-.5;float l=length(q-p*as*1.1)+(awan(q*5.+s)-.5)*.14;n=max(n,smoothstep(0.,.008,(h*1.25-s*.05)*.75-l));}A=n;}
else{float e=abs(u.y-.5)*2.;A=step(1.-h,e);}
c=mix(c,cTr,A);}
if(uTa>0.){vec2 q=(u-uTl.xy)/uTl.zw+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=texture2D(tl,q);c=mix(c,t.rgb/max(t.a,.001),t.a*uTa);}}
gl_FragColor=vec4(c,1.);}`);
    const sapu = (m, ke) => { Q.material = m; r.setRenderTarget(ke); r.render(S, K); }; let lebar = 0, tinggi = 0;
    // tulisan nama jurus: huruf miring bergaris tepi, dari garis huruf stadion/huruf.js
    const kartu = new Map(), tulisan = t => { const kunci = [t.teks, t.kecil, t.warna, t.warna2].join('|'); if (kartu.has(kunci)) return kartu.get(kunci); const c = document.createElement('canvas'), g = c.getContext('2d'), H = F().h, ukur = (s, h) => [...s.toUpperCase()].reduce((a, k) => a + (H[k] || H[' '] || [230])[0], 0) * h / 700, kata = t.teks.toUpperCase().split(' '), baris = []; for (const k of kata) { const b = baris[baris.length - 1]; if (b && ukur(b + ' ' + k, 120) < 560) baris[baris.length - 1] = b + ' ' + k; else baris.push(k); }
      const h = 150, W = Math.max(...baris.map(b => ukur(b, h)), t.kecil ? ukur(t.kecil, 52) : 0) + 190, tg = baris.length * h * 1.1 + 150; c.width = W; c.height = tg; const garis = (s, x, y, h, f) => { for (const k of s.toUpperCase()) { const q = H[k] || H[' '] || [230, '']; g.save(); g.translate(x, y); g.transform(1, 0, -.17, 1, 0, 0); g.scale(h / 700, -h / 700); f(new Path2D(q[1]), 700 / h); g.restore(); x += q[0] * h / 700; } };
      g.lineJoin = 'round'; let y = 40 + h; const isi = [['#0b1020', 26, 7], [t.warna2 || '#ff6a1f', 13, 3]]; for (const [w, l, o] of isi) baris.forEach((b, i) => garis(b, (W - ukur(b, h)) / 2 + 12, y + i * h * 1.1 + o - 3, h, (p, s) => { g.lineWidth = l * s; g.strokeStyle = w; g.stroke(p); g.fillStyle = w; g.fill(p); })); baris.forEach((b, i) => garis(b, (W - ukur(b, h)) / 2 + 12, y + i * h * 1.1, h, p => { const e = g.createLinearGradient(0, 700, 0, 0); e.addColorStop(0, '#ffffff'); e.addColorStop(.46, '#ffffff'); e.addColorStop(.5, t.warna || '#ffd84d'); e.addColorStop(1, t.warna || '#ffd84d'); g.fillStyle = e; g.fill(p); }));
      if (t.kecil) { const l = ukur(t.kecil, 52), yy = y + (baris.length - 1) * h * 1.1 + 74; garis(t.kecil, (W - l) / 2, yy, 52, (p, s) => { g.lineWidth = 13 * s; g.strokeStyle = '#0b1020'; g.stroke(p); g.fillStyle = '#fff'; g.fill(p); }); }
      const x = new T.CanvasTexture(c); x.colorSpace = T.NoColorSpace; x.premultiplyAlpha = true; x.anisotropy = 4; const q = { x, a: W / tg, W }; kartu.set(kunci, q); return q; };
    return { sasaran: U, ukuran(w, h) { if (w === lebar && h === tinggi) return; lebar = w; tinggi = h; U.setSize(w, h); u.uAs.value = w / h; X.forEach(([a, b], i) => { const s = i === 3 ? 4 : 4 << i; for (const q of [a, b]) q.setSize(Math.max(2, Math.round(w / s)), Math.max(2, Math.round(h / s))); }); },
      gambar(scene, kam, P = {}) { const a = r.shadowMap.autoUpdate; r.setRenderTarget(U); r.render(scene, kam); r.shadowMap.autoUpdate = false; const pd = P.pendar ?? .8;
        const halus = (i, x, m) => { m.uniforms.x.value = x; if (m === terang) m.uniforms.p.value.set(1 / lebar, 1 / tinggi); sapu(m, X[i][0]); for (let j = 0; j < 2; j++) { kabur.uniforms.x.value = X[i][j].texture; kabur.uniforms.p.value.set(j ? 0 : 1 / X[i][0].width, j ? 1 / X[i][0].height : 0); sapu(kabur, X[i][1 - j]); } };
        if (pd > 0) { halus(0, U.texture, terang); halus(1, X[0][0].texture, salin); halus(2, X[1][0].texture, salin); } if (P.lembut > 0) halus(3, U.texture, salin);
        u.uPd.value = pd; u.uT.value = P.waktu || 0; u.uKl.value = P.kilat || 0; u.cKl.value.set(P.warnaKilat || '#ffffff'); u.uGr.value = P.garis || 0; u.cGr.value.set(P.warnaGaris || '#ffffff'); u.uPs.value.set(...(P.pusat || [.5, .5])); u.uVn.value = P.vinyet ?? .25; u.uAb.value = P.abu || 0; u.uKn.value = P.kenangan || 0; u.uBr.value = P.buram || 0; u.uFk.value = P.fokus || 5; u.uLb.value = P.lembut || 0; u.uNF.value.set(kam.near, kam.far); u.uKr.value = P.kroma || 0; u.uNg.value = P.negatif || 0; u.uLt.value = P.letter || 0;
        const tr = P.transisi; u.uTr.value = tr && tr[1] > 0 ? TR[tr[0]] || 0 : 0; if (tr) { u.uTp.value = tr[1]; u.cTr.value.set(tr[2] || '#0b1020').convertLinearToSRGB(); }
        const t = P.tulisan; u.uTa.value = 0; if (t && t.maju > 0 && t.maju < 1 && F()) { const q = tulisan(t), m = t.maju, masuk = Math.min(1, m / .13), e = 1 - Math.pow(1 - masuk, 3), keluar = Math.max(0, (m - .88) / .12), s = (1 + (1 - e) * 1.6) * (1 + m * .06), W = Math.min(.94, q.W / 700 * Math.min(1, .62 / u.uAs.value)) * s; u.tl.value = q.x; const lebarL = u.uAs.value > 1.2; u.uTl.value.set((t.x ?? (lebarL ? Math.min(.8, .985 - W / 2 / s) : .5)) + keluar * keluar * .9, t.y ?? .2, W, W * u.uAs.value / q.a); u.uTa.value = Math.min(1, masuk * 1.5) * (1 - keluar); }
        sapu(akhir, null); r.shadowMap.autoUpdate = a; } }; };

  // ===== efek layar siap pakai: YTVfx.buat(THREE, 'kilasBalik').post(detik) → isian untuk layar.gambar =====
  const { halus, jepit } = V, L = (nama, label, dur, post, contoh = {}) => { V.efek[nama] = { label, kelompok: 'Layar dan transisi', contoh: { layar: 1, dur, ...contoh }, buat: (T, o = {}) => { const grup = new T.Group(); return { grup, dur: o.dur || dur, waktu: () => {}, post: t => post(t, { mulai: .5, ...o }) }; } }; };
  const tampil = (t, a, z, i = .25) => halus(a, a + i, t) * (1 - halus(z - i, z, t));
  L('garisFokus', 'Garis fokus', 3, (t, o) => ({ garis: .9 * tampil(t, o.mulai, 2.8), warnaGaris: o.warna, kroma: .4 * tampil(t, o.mulai, 2.8) }));
  L('kilat', 'Kilat putih', 2, (t, o) => ({ kilat: t < .7 ? 0 : .85 * Math.exp(-(t - .7) * 9), warnaKilat: o.warna }));
  L('gerakLambat', 'Gerak lambat', 3.6, t => { const k = tampil(t, .9, 2.9); return { fokus: 3.1, lembut: k, vinyet: .25 + .35 * k, kroma: .35 * k }; }, { lambat: [.95, 1.9, .14] });
  L('guncang', 'Layar bergetar', 2.4, t => { const k = t < .9 ? 0 : Math.exp(-(t - .9) * 2.4); return { getar: k * .12, buram: k * .35, kroma: k }; });
  L('bekuWaktu', 'Waktu berhenti', 3.4, t => { const k = tampil(t, 1, 2.7, .08); return { abu: k * .95, vinyet: .25 + .4 * k, negatif: t > 1 && t < 1.08 ? 1 : 0, kontras: k }; }, { lambat: [1, 1.7, 0] });
  L('kilasBalik', 'Kilas balik (warna pudar)', 3.4, t => ({ kenangan: halus(.4, 1.1, t), letter: .6 * halus(.4, 1.1, t), pendar: .8 + .5 * halus(.4, 1.1, t) }));
  L('layarGelap', 'Layar menggelap', 3, t => ({ vinyet: .25 + .75 * tampil(t, .5, 2.9, .6), abu: .55 * tampil(t, .5, 2.9, .6) }));
  L('bioskop', 'Pita hitam bioskop', 3, t => ({ letter: tampil(t, .4, 2.9, .4) }));
  L('judul', 'Tulisan besar', 2.6, (t, o) => ({ tulisan: { teks: o.teks || 'What a goal', kecil: o.kecil, warna: o.warna || '#ffd84d', warna2: o.warna2 || '#e8380f', maju: (t - .3) / 2, y: .24 } }));
  L('tahunKemudian', 'Bertahun-tahun kemudian', 3.4, (t, o) => ({ transisi: ['bola', t < 1.7 ? halus(.2, .8, t) : 1 - halus(2.6, 3.2, t), '#0b1020'], tulisan: { teks: o.teks || '10 years later', warna: '#ffffff', warna2: '#2f4fb0', maju: (t - .7) / 2, x: .5, y: .5 } }));
  for (const [j, l, w] of [['bola', 'Transisi lingkaran', '#0b1020'], ['sapuan', 'Transisi sapuan kuas', '#e53945'], ['titik', 'Transisi titik-titik', '#ffd23f'], ['garis', 'Transisi garis cepat', '#1d4fd8'], ['cat', 'Transisi cipratan cat', '#2fae5a'], ['tirai', 'Transisi tirai', '#0b1020']]) L('transisi' + j[0].toUpperCase() + j.slice(1), l, 2.2, (t, o) => ({ transisi: [j, t < 1.1 ? halus(.25, .95, t) : 1 - halus(1.25, 1.95, t), o.warna || w] }), { tukar: 1.1, puncak: .62 });
})(typeof window !== 'undefined' ? window : globalThis);
