// Tulis resep pemain bola (dari bola/pemain.js + tim.js) jadi JSON untuk racik.py:  node bola/alat/resep.cjs dist/bola/resep.json
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '../..'), w = { console, Math }; w.window = w; w.globalThis = w; vm.createContext(w);
for (const f of ['engine/ragam-tripo.js', 'engine/orang-tripo.js', 'bola/pemain.js', 'bola/klub.js', 'bola/pindah.js', 'bola/tim.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), w);
const P = w.YTBola.PEMAIN; const A = JSON.parse(fs.readFileSync(path.join(__dirname, 'acuan.json')));   // muka yang disesuaikan dengan gambar acuan user
for (const k in A) { if (!P[k] && A[k].nama) P[k] = { ...JSON.parse(JSON.stringify(P['IDN-kevin-diks'])), klub: '', nomor: '', wajah: { ...P['IDN-kevin-diks'].wajah, hidung: [1.1, 1.2, 1.4] } };   // belum ada di pemain.js
  if (!P[k]) { console.log('tidak ada di data:', k); continue; } const { alisWarna, ...a } = A[k]; Object.assign(P[k], a); P[k].wajah.alisWarna = alisWarna || a.rambut; P[k].wajah.alis = Math.max(1.15, P[k].wajah.alis || 1); P[k].wajah.iris = '#1d1513'; delete P[k].janggut; if (a.garisRambut === undefined) delete P[k].garisRambut; }
fs.mkdirSync(path.dirname(process.argv[2]), { recursive: true }); fs.writeFileSync(process.argv[2], JSON.stringify(P)); console.log(Object.keys(P).length, 'resep');
