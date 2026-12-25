// Tulis resep pemain bola (dari bola/pemain.js + tim.js) jadi JSON untuk racik.py:  node bola/alat/resep.cjs dist/bola/resep.json
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '../..'), w = { console, Math }; w.window = w; w.globalThis = w; vm.createContext(w);
for (const f of ['engine/ragam-tripo.js', 'engine/orang-tripo.js', 'bola/pemain.js', 'bola/klub.js', 'bola/pindah.js', 'bola/tim.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), w);
const P = w.YTBola.PEMAIN; const A = JSON.parse(fs.readFileSync(path.join(__dirname, 'acuan.json')));   // muka yang disesuaikan dengan gambar acuan user
const P0 = JSON.parse(JSON.stringify(P)), asal = k => P0[k] ? k : asal((A[k] || {}).dasar || 'IDN-kevin-diks');   // data asli pemain.js: opsi khusus pemain 'dasar' (kuncir, sanggul, bintik) tidak ikut terbawa
for (const k in A) { if (!P[k] && A[k].nama) { const d = JSON.parse(JSON.stringify(P0[asal(A[k].dasar || 'IDN-kevin-diks')])); P[k] = { ...d, klub: '', nomor: '', wajah: { ...d.wajah, hidung: [1.1, 1.2, 1.4] } }; }   // belum ada di pemain.js
  if (!P[k]) { console.log('tidak ada di data:', k); continue; } const { alisWarna, ...a } = A[k]; Object.assign(P[k], a); if (a.posisi) Object.assign(P[k], w.YTBola.baju(P[k].tim, a.posisi === 'kiper', ''));   // kiper yang mukanya meminjam dasar pemain lapangan
  P[k].wajah.alisWarna = alisWarna || a.rambut; P[k].wajah.alis = Math.max(1.15, P[k].wajah.alis || 1); P[k].wajah.iris = '#1d1513'; delete P[k].janggut; if (a.garisRambut === undefined) delete P[k].garisRambut; }
fs.mkdirSync(path.dirname(process.argv[2]), { recursive: true }); fs.writeFileSync(process.argv[2], JSON.stringify(P)); console.log(Object.keys(P).length, 'resep');
