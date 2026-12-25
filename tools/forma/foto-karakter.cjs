/* Foto berisi karakter kita, untuk isi bingkai, layar HP, TV, kalender, dan poster.
     node tools/forma/foto-karakter.cjs [nama,…]        → assets/foto/<nama>.jpg  (daftar di bawah; latarnya di latar/foto-latar.js)
     node tools/forma/tempel-foto.mjs                   → menempelkannya ke GLB (jalankan sesudah forma-build dan ringkas-glb)
   Foto keluarga dipilih menurut ceritanya: `keluarga` = keluarga kampung Indonesia, `keluarga-ronaldo` = keluarga Ronaldo di Madeira (tokohnya dari tempat/orang-ronaldo.json → dist/latar/orang; wajah dan bajunya perkiraan).
   `mural-messi` = lukisan dinding di latar/tempat-kampung.js (Rosario).
   Butuh tokoh yang sudah diracik di dist/npc/tokoh dan dist/bola/tokoh. */
const { execFileSync } = require('child_process'), path = require('path'), A = path.join(__dirname, '../..');
const MADEIRA = [['KELUARGA-bapak', 7.62, 1.5, 2.95, 'grin', { tangan: 'santai' }], ['KELUARGA-ibu', 7.02, 1.45, 3.1, 'senyum', { tangan: 'santai' }], ['KELUARGA-kakak-putra', 8.2, 1.2, 2.85, 'smirk', { tangan: 'pinggang' }], ['KELUARGA-kakak-putri', 6.4, 1.2, 3.3, 'grin', { tangan: 'lambai' }], ['RONALDO-kampung', 7.3, .85, 3.08, 'grin', { tangan: 'pinggang' }]];
// nama: [tempat, pandangan, lebar, tinggi/lebar, tambahan]
const FOTO = { keluarga: ['foto-halaman', 'foto', 640, .74], 'keluarga-ronaldo': ['madeira-kampung', 'bidik0', 640, .74, { BIDIK: '6.7/t1.45/-4.4/7.3/t.86/1.2/30', TOKOH: JSON.stringify(MADEIRA) }], 'mural-messi': ['foto-mural', 'mural', 768, .58], laga: ['foto-laga', 'foto', 768, .58], 'laga-tegak': ['foto-laga', 'tegak', 400, 2] }, pilih = (process.argv[2] || '').split(',').filter(Boolean);
for (const [n, [t, v, l, r, x]] of Object.entries(FOTO)) if (!pilih.length || pilih.includes(n)) { execFileSync('node', ['latar/potret-latar.cjs', `assets/foto/${n}.jpg`, t, v, l], { cwd: A, env: { ...process.env, RASIO: r, TANPA_JUDUL: 1, DETIK: '1.3', ...x }, stdio: 'inherit' }); }
