/* Lembar cek aset bersama tokoh pembanding.
     node tools/forma/potret-aset.cjs dist/forma/cek.jpg kunci[,kunci] [ukuran 460]        baris per pose: 3/4 depan, samping, 3/4 belakang, belakang, atas, depan
     DEKAT="kunci;pose;x,y,z,lebar;az,el|az,el" node … keluar.jpg                             potret dekat
     HERO=1 = satu gambar 3/4 depan per aset, dijajar 3 kolom (HERO=6 = 6 kolom) */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), R = path.resolve(__dirname, '../..') + '/';
const [,, O, DAFTAR = '', UK = 460] = process.argv, TOKOH = process.env.TOKOH || 'bola/tokoh/ronaldo.glb';
(async () => { const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => /GL Driver/.test(m.text()) || console.log(m.text())); await p.setContent('<canvas id=c></canvas>');
  for (const f of ['engine/three.iife.min.js', 'engine/three-gltf.iife.min.js', 'bola/muka-pahat.js', 'tools/forma/pose-uji.js', 'tools/forma/aset-bola.js', 'tools/forma/panggung-aset.js']) await p.addScriptTag({ path: R + f });
  await p.exposeFunction('baca', f => fs.readFileSync(R + f).toString('base64'));
  const u = await p.evaluate(async ([TOKOH, DAFTAR, W, DEKAT, HERO]) => { const buf = async f => Uint8Array.from(atob(await baca(f)), c => c.charCodeAt(0)).buffer, c = document.querySelector('#c');
    const S = await YTPanggungAset(THREE, c, { glb: k => buf('assets/forma/' + k + '.glb'), tokoh: await buf(TOKOH) }), foto = []; S.ukuran(W, W);
    const jepret = async t => { S.gambar(); const i = await createImageBitmap(c); foto.push([i, t]); };
    let kolom = 6;
    if (DEKAT) { const [kn, ps, fk, ar] = DEKAT.split(';'), h = await S.tampil(kn, ps === '-' ? null : +ps); for (const a of ar.split('|')) { const [x, y] = a.split(',').map(Number); S.kamera(x, y, 1, fk.split(',').map(Number)); await jepret(kn); } kolom = Math.min(4, foto.length); }
    else for (const a of YTAsetBola.filter(a => !DAFTAR || DAFTAR.split(',').some(d => a.kunci.includes(d)))) for (let i = 0; i < (HERO ? 1 : a.pose.length); i++) { const h = await S.tampil(a.kunci, i), B = new THREE.Box3().setFromObject(h.benda), z = B.getSize(new THREE.Vector3());
      // cek tembus: titik kulit tokoh yang berada di dalam bagian padat aset (sinar ke atas: jumlah muka ganjil)
      const kulit = S.U.kulit(), rc = new THREE.Raycaster(), M = []; h.benda.traverse(o => { if (o.isMesh) { const bb = new THREE.Box3().setFromObject(o); M.push([o, bb, o.material.side]); } }); const masuk = {}; let y0 = 9;
      for (const v of kulit) { y0 = Math.min(y0, v.y); if (!B.containsPoint(v)) continue; for (const [o, bb] of M) { if (!bb.containsPoint(v)) continue; o.material.side = THREE.DoubleSide; rc.set(v, new THREE.Vector3(.0123, 1, .0071).normalize()); const t = rc.intersectObject(o, false); if (t.length % 2) { const n = o.name || o.parent.name, d = t.length ? Math.min(...t.map(x => x.distance)) : 0; masuk[n] = masuk[n] || [0, 0]; masuk[n][0]++; masuk[n][1] = Math.max(masuk[n][1], d); } } } for (const [o, , sd] of M) o.material.side = sd;
      console.log(a.kunci, '|', a.pose[i][0], '| ukuran', z.toArray().map(x => x.toFixed(2)).join(' × '), '| dasar aset', B.min.y.toFixed(3), '| dasar tokoh', y0.toFixed(3), '| titik kulit di dalam:', JSON.stringify(Object.fromEntries(Object.entries(masuk).map(([k, v]) => [k, v[0] + ' ttk']))));
      for (const [x, y] of HERO ? [[-.45, .16]] : [[-.5, .16], [1.57, .08], [2.6, .18], [3.14, .06], [.4, .75], [0, .04]]) { S.kamera(x, y); await jepret(HERO ? a.nama : a.nama + ' · ' + a.pose[i][0]); } }
    if (HERO) kolom = +HERO > 1 ? +HERO : 3; const o = document.createElement('canvas'), H = W + 30; o.width = kolom * W; o.height = Math.ceil(foto.length / kolom) * H; const g = o.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, o.width, o.height); g.fillStyle = '#17301d'; g.font = 'bold 19px sans-serif'; foto.forEach(([i, t], n) => { const x = n % kolom * W, y = Math.floor(n / kolom) * H; g.drawImage(i, x, y + 30, W, W); if (HERO || n % kolom === 0) g.fillText(t, x + 8, y + 21); }); return o.toDataURL('image/jpeg', .9); }, [TOKOH, DAFTAR, +UK, process.env.DEKAT || '', +process.env.HERO || 0]);
  fs.mkdirSync(path.dirname(path.resolve(O)), { recursive: true }); fs.writeFileSync(O, Buffer.from(u.split(',')[1], 'base64')); await b.close(); })();
