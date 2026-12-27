// Meracik skuad karangan (resep/tim/orang.json) → dist/resep/tim/<id>.glb dengan bola/alat/pahat/racik.py; pelatih diberi jas (bola/alat/pahat/jas.py). Pakai: node resep/tim/racik.cjs [id …]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), A = path.join(__dirname, '..', '..'); for (const f of ['pemain', 'klub', 'pindah', 'tim']) (0, eval)(fs.readFileSync(`${A}/bola/${f}.js`, 'utf8'));
const K = require('./tim.js'), d = `${A}/dist/resep/tim`, pilih = process.argv.slice(2), id = Object.keys(K.ORANG).filter(k => !pilih.length || pilih.includes(k)), R = {};
for (const k of id) R[k] = K.lengkap(k); fs.mkdirSync(d + '/mentah', { recursive: true }); fs.writeFileSync(d + '/resep.json', JSON.stringify(R));
const jas = id.filter(k => K.ORANG[k].jas), biasa = id.filter(k => !K.ORANG[k].jas);
if (biasa.length) console.log(execFileSync('python3', [A + '/bola/alat/pahat/racik.py', d + '/resep.json', d, ...biasa], { maxBuffer: 1 << 26 }).toString());
if (jas.length) { console.log(execFileSync('python3', [A + '/bola/alat/pahat/racik.py', d + '/resep.json', d + '/mentah', ...jas], { maxBuffer: 1 << 26 }).toString());
  // racik.py tanpa gambar acuan menaruh warna rambut di petak warna jas; rambut-jas.py memindahkannya dulu, lalu mengecatnya lagi sesudah jas dipasang
  for (const k of jas) { const py = (...a) => console.log(execFileSync('python3', a, { cwd: A + '/bola/alat/pahat', maxBuffer: 1 << 26 }).toString().trim()), m = `${d}/mentah/${k}.glb`, r = `${d}/mentah/${k}.antara.glb`, o = `${d}/${k}.glb`;
    py(__dirname + '/rambut-jas.py', m, r); py(A + '/bola/alat/pahat/jas.py', r, o, JSON.stringify(K.ORANG[k].jas)); py(__dirname + '/rambut-jas.py', 'pulih', m, o); } }
