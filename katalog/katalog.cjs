#!/usr/bin/env node
/* Daftar pusat semua aset yt-ronaldo: benda, tokoh, orang, tempat, ruang stadion, stadion, gerak, efek, jurus, baju, kain, alat adegan.
   Membaca main dan SEMUA cabang di GitHub, jadi aset baru dari sesi mana pun ikut tercatat walau belum digabung ke main.
   Hanya berkas yang baru atau berubah yang dibaca ulang; sisanya dari simpanan dist/katalog/simpan.json (tidak di-commit).
     node katalog/katalog.cjs                   tulis katalog/KATALOG.md dan katalog/katalog.json
     node katalog/katalog.cjs cari ruang pers   cari, boleh Indonesia atau Inggris: nama, letak berkas, dan cabangnya
     node katalog/katalog.cjs cek               usul perapihan (tidak mengubah apa pun): mirip, tanpa keterangan, nyangkut di cabang
     node katalog/katalog.cjs mulai             untuk awal sesi (dipanggil .claude/hooks/session-start.sh): perbarui simpanan, satu baris ringkasan, tidak mengubah berkas repo
   Pilihan: --tanpa-ambil (tanpa git fetch) · --semua (cari: tampilkan semua hasil)
   Keterangan aset diambil dari berkasnya sendiri (baris pertama komentar, nama di resep). Kata cari tambahan: katalog/kata.json. */
const { execFileSync, spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const AKAR = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim(), git = (...a) => execFileSync('git', a, { cwd: AKAR, encoding: 'utf8', maxBuffer: 2 ** 30 });
const arg = process.argv.slice(2), perintah = ['cari', 'cek', 'mulai', 'tulis'].includes(arg[0]) ? arg.shift() : 'tulis', bendera = new Set(arg.filter(a => a.startsWith('--'))), kataCari = arg.filter(a => !a.startsWith('--'));
const versi = (s, i) => require('crypto').createHash('md5').update(String(s.f) + (s.re || '')).digest('hex').slice(0, 6) + i, KATA = JSON.parse(fs.readFileSync(path.join(AKAR, 'katalog/kata.json'), 'utf8')), SIMPAN = path.join(AKAR, 'dist/katalog/simpan.json');

/* ---------- cabang ---------- */
function cabang() {
  if (!bendera.has('--tanpa-ambil')) spawnSync('git', ['fetch', '-q', '--prune', 'origin'], { cwd: AKAR, timeout: 90000, stdio: 'ignore' });
  const kini = git('rev-parse', '--abbrev-ref', 'HEAD').trim(), R = new Map();
  for (const r of git('for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin').split('\n').filter(Boolean)) { const n = r.replace(/^origin\//, ''); if (n !== 'HEAD' && n !== 'origin') R.set(n, r); }
  if (kini !== 'HEAD') R.set(kini, 'HEAD');   // cabang sesi ini: yang lokal, bisa lebih baru dari GitHub
  return [...R].map(([nama, ref]) => ({ nama, ref, sha: git('rev-parse', '--short', ref).trim(), tgl: git('log', '-1', '--format=%cs', ref).trim() })).sort((a, b) => (b.nama === 'main') - (a.nama === 'main') || a.nama.localeCompare(b.nama));
}
const pohon = ref => git('ls-tree', '-r', ref).split('\n').filter(Boolean).map(l => { const [a, p] = l.split('\t'), [, jenis, h] = a.split(' '); return jenis === 'blob' ? [p, h] : null; }).filter(Boolean);
function bacaBanyak(hash) {   // satu proses git untuk semua isi berkas yang perlu dibaca
  if (!hash.length) return {};
  const r = spawnSync('git', ['cat-file', '--batch'], { cwd: AKAR, input: hash.join('\n') + '\n', maxBuffer: 2 ** 31 - 1 }), b = r.stdout, out = {}; let i = 0;
  for (const h of hash) { const nl = b.indexOf(10, i), kepala = b.toString('utf8', i, nl).split(' '), n = +kepala[2]; out[h] = b.toString('utf8', nl + 1, nl + 1 + n); i = nl + 1 + n + 1; }
  return out;
}

/* ---------- pembaca ---------- */
const kata = s => s.replace(/([a-z])([A-Z])/g, '$1 $2').split(/[-_:/.\s]+/).filter(Boolean).map(x => x.toLowerCase());
const judul = s => kata(s).map(w => w.length <= 2 && w !== 'di' ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)).join(' ');
const json = t => { try { return JSON.parse(t); } catch { return null; } };
const kepala = t => { const m = t.match(/^\s*(?:\/\*+([\s\S]*?)\*\/|((?:\s*\/\/[^\n]*\n?)+))/); if (!m) return ''; return (m[1] || m[2].replace(/^\s*\/\/ ?/gm, '')).trim(); };
const kalimat1 = t => kepala(t).split('\n')[0].replace(/\s+/g, ' ').trim();
const SUMBER = [
  // hanya dari nama berkas
  { re: /^assets\/(forma|tokoh)\/[^/]+\.glb$/, f: p => { const k = path.basename(p, '.glb'), g = k.split('-')[0]; return [{ j: 'benda', k, n: (KATA.kelompok[g] ? '' : '') + judul(k.slice(g.length + 1) || k), kel: KATA.kelompok[g] || judul(g) }]; } },
  { re: /^bola\/tokoh\/[^/]+\.glb$/, f: p => [{ j: 'tokoh', k: path.basename(p, '.glb'), n: judul(path.basename(p, '.glb')) + ' (pahatan khusus)', kel: 'Pahatan khusus' }] },
  { re: /^bola\/tokoh\/pemain\/[^/]+\.glb$/, f: p => { const k = path.basename(p, '.glb'), [neg, ...s] = k.split('-'); return [{ j: 'tokoh', k, n: judul(s.join('-')), neg }]; } },
  { re: /^assets\/gerak\/(tripo|v3|harian|[^/]+)\/[^/]+\.json$/, f: p => path.basename(p) === 'daftar.json' ? [] : [{ j: 'gerak', k: path.basename(p, '.json'), n: judul(path.basename(p, '.json')), kel: path.basename(path.dirname(p)) }] },
  // dari isi berkas
  { re: /^bola\/pindah\.js$/, isi: true, f: t => { const out = []; for (const m of t.matchAll(/"([^"]*)":\s*'([^']*)'/g)) for (const x of m[2].split(',')) { const id = x.trim().split(/\s+/)[0]; if (id) out.push({ j: '_klub', k: id, kel: m[1] || 'Tanpa klub' }); } return out; } },
  { re: /^assets\/gerak\/[^/]+\/daftar\.json$/, isi: true, f: (t, p) => { const d = json(t); return d && d.gerak ? Object.entries(d.gerak).map(([k, v]) => ({ j: '_ket', k: 'gerak|' + path.basename(path.dirname(p)) + '|' + k, ket: v.l || v.label || '' })) : []; } },
  { re: /^assets\/gerak\/senjata\.json$/, isi: true, f: t => Object.keys(json(t) || {}).filter(k => k !== '_').map(k => ({ j: 'gerak', k, n: judul(k), kel: 'senjata (seri perang)' })) },
  { re: /^bola\/gerak\/[^/]+\.json$/, isi: true, f: (t, p) => { const d = json(t); return d && d.gerak ? Object.keys(d.gerak).map(k => ({ j: 'gerak', k, n: judul(k), kel: 'bola ' + path.basename(p, '.json') })) : []; } },
  { re: /^(stadion\/gerak-orang|npc\/penonton)\.json$/, isi: true, f: (t, p) => { const d = json(t); return d && Array.isArray(d.gerak) ? d.gerak.map(g => ({ j: 'gerak', k: g.n, n: judul(g.n), kel: p.startsWith('npc') ? 'penonton tribun' : 'orang di jalan' })) : []; } },
  { re: /^stadion\/ruang\.js$/, isi: true, f: t => { const m = t.match(/const NAMA = \{([^}]*)\}/); return m ? [...m[1].matchAll(/(\w+): '([^']+)'/g)].map(x => ({ j: 'ruang stadion', k: x[1], n: x[2], ket: 'ada di ke-235 stadion, dirakit stadion/ruang.js' })) : []; } },
  { re: /^stadion\/data\/(klub|timnas|fantasi)\.json$/, isi: true, f: (t, p) => (json(t) || []).filter(s => s && s.id).map(s => ({ j: 'stadion', k: s.id, n: s.nama, ket: [s.kota, Array.isArray(s.tim) ? s.tim.join(', ') : s.tim].filter(Boolean).join(' · '), kel: path.basename(p, '.json') })) },
  { re: /(^|\/)(orang-[^/]*|npc)\.json$/, isi: true, f: (t, p) => { const d = json(t); if (!d || Array.isArray(d)) return []; return Object.entries(d).filter(([k, v]) => k !== '_' && v && typeof v === 'object' && !Array.isArray(v)).map(([k, v]) => ({ j: 'orang', k, n: v.nama || judul(k), kel: path.dirname(p) })); } },
  { re: /^vfx\/efek\.js$/, isi: true, f: t => [...t.matchAll(/daftar\(\s*\w+,\s*'([\w-]+)',\s*'([^']+)'/g)].map(m => ({ j: 'efek', k: m[1], n: m[2] })) },
  { re: /^vfx\/jurus\.js$/, isi: true, f: t => [...t.matchAll(/\b(?:tambah|K)\(\s*(?:\w+|'[^']*'),\s*'([\w-]+)',\s*'([^']+)'|\bK\(\s*'([\w-]+)',\s*'([^']+)'/g)].map(m => ({ j: 'jurus', k: m[1] || m[3], n: m[2] || m[4] })) },
  { re: /^kostum\/balut\.js$/, isi: true, f: t => [...t.matchAll(/^\s+(\w+): \{ nama: '([^']+)'/gm)].map(m => ({ j: 'baju', k: m[1], n: m[2], ket: 'YTBalut.pakai(..., { jenis: \'' + m[1] + '\' })' })) },
  { re: /^angin\/angin\.js$/, isi: true, f: t => { const i = t.indexOf('BENDA = X.BENDA = {'); return i < 0 ? [] : [...t.slice(i).matchAll(/^\s+'([a-z0-9-]+)': \{ ?[a-z]+:/gm)].map(m => ({ j: 'kain', k: m[1], n: 'Kain ikut angin: ' + judul(m[1]), ket: 'YTAngin.benda(..., \'' + m[1] + '\')' })); } },
  // pustaka kode (langit, rumput 3D, tekstur, pohon, tanah timbul, topeng, cuaca, penjelas, layar, papan, kain, kostum, muka, engine): berkasnya + tiap cara pakai di kepala berkas
  { re: /^(resep\/[\w-]+\.(js|py|cjs)|stadion\/(tekstur|suasana|hidup|papan|tebing|lingkungan|kompleks|selasar|sponsor)\.js|tempat\/(pohon|timbul|topeng|alat)\.js|latar\/(efek|penjelas|peta-dunia|panggung-latar)\.js|vfx\/(layar|inti|dampak|wajah|makhluk)\.js|angin\/angin\.js|kostum\/(kostum|balut)\.js|npc\/(serat|penonton|isi-stadion)\.js|tools\/forma\/(serat-benda|foto-karakter)\.c?js|bola\/(jas-angin|muka-pahat|bola|tim)\.js|engine\/[^/]+\.js)$/, isi: true, f: (t, p) => {
      const out = [{ j: 'alat', k: p, n: kalimat1(t).slice(0, 160) || judul(path.basename(p)), kel: path.dirname(p) }], lihat = new Set();
      for (const l of kepala(t).split('\n')) { const m = l.match(/^\s*(?:const \w+ = )?(?:await )?(?:(YT[\w.]*?)\.)?([a-z]\w*)\(/); if (!m || lihat.has(m[2]) || (!m[1] && !/^\s{3,}/.test(l))) continue; lihat.add(m[2]); out.push({ j: 'alat', k: p + ':' + m[2], n: l.replace(/\s+/g, ' ').trim().slice(0, 170), kel: p }); }
      return out; } },
  { re: /^latar\/efek\.js$/, isi: true, f: t => { const m = kalimat1(t).match(/:\s*([^.]+)/); return m ? m[1].split(/,\s*|\s+dan\s+/).map(x => x.trim()).filter(Boolean).concat('selimut').map(x => ({ j: 'efek', k: x.replace(/\s+/g, '-'), n: judul(x), kel: 'cuaca dan efek (latar)', ket: x === 'selimut' ? "YTEfek.selimut(THREE, grup, { salju } | { basah }): salju menumpuk atau permukaan basah" : "YTEfek.buat(THREE, '" + x.replace(/\s+(\w)/g, (a, b) => b.toUpperCase()) + "')" })) : []; } },
  { re: /^tempat\/pohon\.js$/, isi: true, f: t => [...t.matchAll(/^\s+(\w+): \{ nama: '([^']+)', ket: '([^']+)'/gm)].map(m => ({ j: 'pohon', k: m[1], n: m[2], ket: m[3] + " · YTPohon.buat(THREE, '" + m[1] + "')" })) },
  { re: /^vfx\/layar\.js$/, isi: true, f: t => { const m = kepala(t).match(/jenis = ([a-z, ]+)/); return m ? m[1].split(/,\s*/).filter(Boolean).map(x => ({ j: 'transisi', k: x.trim(), n: 'Transisi ' + x.trim(), ket: "YTVfx.layar(...).gambar(scene, kamera, { transisi: ['" + x.trim() + "', 0…1, warna] })" })) : []; } },
  { re: /^bola\/muka-pahat\.js$/, isi: true, f: t => { const i = t.indexOf('MUKA = {'); return i < 0 ? [] : [...t.slice(i).matchAll(/^\s{4}(\w+): \{/gm)].map(m => ({ j: 'raut muka', k: m[1], n: judul(m[1]), ket: "F.pose(detik, { expr: '" + m[1] + "' }) atau raut di adegan/aktor.js" })); } },
  { re: /^adegan\/bingkai\.js$/, isi: true, f: t => { const i = t.indexOf('const C = {'); return i < 0 ? [] : [...t.slice(i).matchAll(/^\s{4}(\w+): \{/gm)].map(m => ({ j: 'bidikan kamera', k: m[1], n: judul(m[1]), ket: "cetakan sudut kamera FDOR: YTBingkai.kamera(T, tokoh, '" + m[1] + "', 1)" })); } },
  { re: /^npc\/serat\.js$/, isi: true, f: t => { const m = t.match(/const JENIS = \{([^}]*)\}/); return m ? [...m[1].matchAll(/(\w+):/g)].map(x => ({ j: 'tekstur', k: x[1], n: 'Tekstur ' + x[1], kel: 'orang (npc/serat.js)', ket: 'bahan busana dan badan NPC, dipasang YTSerat.pasang' })) : []; } },
  { re: /^(latar|stadion|tempat|kampung|adegan|tools\/forma)\/.*\.(js|mjs)$/, isi: true, f: t => [...new Set([...t.matchAll(/'#[0-9a-fA-F]{6}\|([a-z]+)'/g)].map(m => m[1]))].map(x => ({ j: 'tekstur', k: x, n: 'Tekstur ' + x, kel: 'permukaan', ket: "tulis warna '#rrggbb|" + x + "' (dipasang latar/panggung-latar.js, tools/forma/serat-benda.js)" })) },
  { re: /^bola\/klub\.js$/, isi: true, f: t => [...t.matchAll(/^\s+'([^']+)': \[/gm)].map(m => ({ j: 'kaus klub', k: m[1], n: 'Kaus ' + m[1] + ' 2026/27', ket: "YTKostum.pasang(THREE, tokoh, YTBola.resep(id, '" + m[1] + "'))" })) },
  { re: /^adegan\/skor\.py$/, isi: true, f: t => [...new Set([...t.matchAll(/'([a-z]+-\d+)'/g)].map(m => m[1]))].map(x => ({ j: 'suara', k: x, n: 'Bunyi ' + judul(x), kel: 'bunyi rekaman (CC0)', ket: 'paket game-sound-effects (CC0), disalin ke dist/adegan/bunyi/' + x + '.mp3, dipakai adegan/skor.py' })) },
  { re: /^adegan\/orkes\.py$/, isi: true, f: t => { const m = t.match(/ALAT = dict\((.*)\)\s*$/m); return m ? [...m[1].matchAll(/(\w+)=\(/g)].map(x => ({ j: 'suara', k: x[1], n: 'Alat musik ' + judul(x[1]), kel: 'alat musik (SoundFont)', ket: "O.main('" + x[1] + "', detik, nada, lama, keras) di adegan/orkes.py" })) : []; } },
  // resep bersama: suasana (cahaya + cuaca + warna + bunyi) dan gerak kamera HIS
  { re: /^resep\/suasana\.js$/, isi: true, f: t => [...t.matchAll(/^\s+'?([\w-]+)'?: \{ (?:dari: '[\w-]+', )?nama: '([^']+)', ket: '([^']+)'/gm)].map(m => ({ j: 'suasana', k: m[1], n: m[2], ket: m[3] + " · YTResepSuasana.bidikan('" + m[1] + "')" })) },
  { re: /^resep\/kamera\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)', ket: '([^']+)'/gm)].map(m => ({ j: 'gerak kamera', k: m[1], n: m[2], ket: m[3] + " · YTResepKamera.buat('" + m[1] + "', {…})" })).concat([...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)', detik: '([^']+)'/gm)].map(m => ({ j: 'gerak kamera', k: 'pola-' + m[1], n: 'Pola adegan: ' + m[2], ket: m[3] + " detik, urutan bidikan HIS · YTResepKamera.rangkai('" + m[1] + "', peran)" }))) },
  { re: /^resep\/pegang\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)', ket: '([^']+)', benda: ('[^']+'|null)/gm)].map(m => ({ j: 'pose pegang', k: m[1], n: m[2], ket: m[3] + (m[4] !== 'null' ? ' · benda ' + m[4].replace(/'/g, '') : '') + " · YTResepPegang.pasang(P, aktor, '" + m[1] + "')" })) },
  { re: /^resep\/tulisan\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)', ket: (['"])(.*?)\3/gm)].map(m => ({ j: 'tulisan layar', k: m[1], n: m[2], ket: m[4] + " · YTTulisan.gambar(ctx, '" + m[1] + "', data, { W, H, u })" })) },
  { re: /^resep\/musik\.py$/, isi: true, f: t => [...t.matchAll(/^\s{4}'([\w-]+)':\s+dict\(nama='([^']+)', ket='([^']+)', tempo=(\d+), alat=\[([^\]]*)\]/gm)].map(m => ({ j: 'suara', k: 'musik-' + m[1], n: 'Musik: ' + m[2], kel: 'potongan musik (resep/musik.py)', ket: m[3] + ' · tempo ' + m[4] + ', ' + m[5].replace(/'/g, '') + " · potong('" + m[1] + "', detik)" })) },
  { re: /^resep\/tim\/orang\.json$/, isi: true, f: t => { let d; try { d = JSON.parse(t); } catch (e) { return []; } return Object.entries(d).filter(([k, v]) => k !== '_' && v && typeof v === 'object').map(([k, v]) => ({ j: 'orang', k, n: v.nama || judul(k), kel: 'tim karangan', ket: v.ket || 'pemain karangan, kaus bisa diganti (resep/tim)' })); } },
  { re: /^resep\/tim\/[\w-]+\.(js|cjs)$/, isi: true, f: (t, p) => [{ j: 'alat', k: p, n: kalimat1(t).slice(0, 160) || judul(path.basename(p)), kel: 'resep/tim' }] },
  // tempat (YTTempat): latar, tempat, kampung, dan tempat baru di adegan
  { re: /^(latar|tempat|kampung|adegan|stadion\/kompleks)\/.*\.js$/, isi: true, f: (t, p) => [...t.matchAll(/(?:daftar|tambah)\(\s*'([a-z0-9-]+)',\s*(?:\{\s*nama:\s*)?'([^']+)'/g)].map(m => ({ j: 'tempat', k: m[1], n: m[2] })) },
  // alat dan benda bergerak di adegan/: keterangan dari kepala berkasnya
  { re: /^adegan\/[^/]+\.(js|cjs|py)$/, isi: true, f: (t, p) => { const b = path.basename(p), h = kepala(t), out = [{ j: /^uji-/.test(b) ? 'adegan contoh' : 'alat', k: b, n: kalimat1(t).slice(0, 140) || judul(b) }];
      if (/^(benda|pintu|alam|tempat)-/.test(b)) for (const l of h.split('\n')) { const m = l.match(/^\s*(?:const \w+ = )?(?:[A-Z]\w*|YT\w+)\.(\w+)\(.*?\)\s{2,}(.+)$/); if (m) out.push({ j: 'benda bergerak', k: b + ':' + m[1], n: m[2].replace(/\s+/g, ' ').slice(0, 140), kel: b }); }
      return out; } },
];

/* ---------- rakit daftar ---------- */
function rakit() {
  const C = cabang(), lama = fs.existsSync(SIMPAN) ? JSON.parse(fs.readFileSync(SIMPAN, 'utf8')) : {}, baru = {}, perlu = new Set(), tiap = [];
  for (const c of C) { const L = []; for (const [p, h] of pohon(c.ref)) SUMBER.forEach((s, i) => { if (s.re.test(p)) { L.push([p, h, i]); if (s.isi && !lama[h + ':' + versi(s, i)]) perlu.add(h); } }); tiap.push([c, L]); }
  const isi = bacaBanyak([...perlu]);
  const M = new Map(), KLUB = {}, KET = {};
  for (const [c, L] of tiap) for (const [p, h, i] of L) {
    const s = SUMBER[i], kunci = h + ':' + versi(s, i); let X;
    if (s.isi) { X = lama[kunci] || s.f(isi[h], p); baru[kunci] = X; } else X = s.f(p);
    for (const x of X) {
      if (x.j === '_klub') { KLUB[x.k] = KLUB[x.k] || x.kel; continue; } if (x.j === '_ket') { KET[x.k] = x.ket; continue; }
      const id = x.j + '|' + (['gerak', 'tekstur', 'suara', 'efek'].includes(x.j) ? x.kel + '|' : '') + x.k; let a = M.get(id);
      if (!a) M.set(id, a = { ...x, letak: p, ada: [] }); else if (c.nama === 'main') Object.assign(a, x, { letak: p, ada: a.ada });
      if (!a.ada.includes(c.nama)) a.ada.push(c.nama);
    }
  }
  fs.mkdirSync(path.dirname(SIMPAN), { recursive: true }); fs.writeFileSync(SIMPAN, JSON.stringify(baru));
  const ST = KATA.status.slice().sort((a, b) => b[0].length - a[0].length), D = [...M.values()];
  for (const a of D) {
    if (a.j === 'tokoh' && a.neg) a.kel = KLUB[a.k] || (a.k.startsWith('PEL-') ? 'Pelatih' : 'Lain-lain (timnas / tanpa klub)');
    a.ket = a.ket || KET['gerak|' + a.kel + '|' + a.k] || KATA.ket[a.j + '|' + a.k] || '';
    a.status = a.ada.includes('main') ? ((ST.find(([p]) => a.letak.startsWith(p)) || [])[1] || '') : 'belum di main';
    a.cari = cariTeks(a);
  }
  return { C, D: D.sort((a, b) => a.j.localeCompare(b.j) || (a.kel || '').localeCompare(b.kel || '') || a.n.localeCompare(b.n)) };
}

/* ---------- cari ---------- */
const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function cariTeks(a) { const dasar = norm([a.j === 'benda bergerak' ? a.k.split(':')[1] : a.k, a.n, a.kel].join(' ')), tambah = []; for (const w of new Set(dasar.split(' '))) if (KATA.kata[w]) tambah.push(...KATA.kata[w]); tambah.push(...((KATA.alias || {})[a.j + '|' + a.k] || [])); return { dasar: ' ' + dasar + ' ', kuat: ' ' + norm(tambah.join(' ')) + ' ', lemah: ' ' + norm([a.ket, a.letak, a.j].join(' ')) + ' ' }; }
function cari(D, q) {   // kata di nama dan kunci paling berat, lalu kata cari tambahan (kata.json), lalu keterangan dan letak
  const Q = norm(q), T = Q.split(' ').filter(Boolean), di = (x, t) => x.includes(' ' + t + ' ') ? 1 : t.length >= 3 && x.includes(' ' + t) ? .8 : 0;
  return D.map(a => { const c = a.cari; let s = 0, kena = 0; for (const t of T) { const v = 3 * di(c.dasar, t) || 2 * di(c.kuat, t) || (c.lemah.includes(t) ? 1 : 0); if (v) { s += v; kena++; } }
    if (T.length > 1) s += c.dasar.includes(' ' + Q + ' ') ? 5 : c.kuat.includes(' ' + Q + ' ') ? 4.5 : 0; if (a.ada.includes('main')) s += 1; if (a.j === 'adegan contoh') s -= 1.5; else if (a.j === 'alat') s -= .5; return { a, s, kena }; })
    .filter(x => x.kena === T.length || (T.length > 2 && x.kena >= T.length - 1)).sort((x, y) => y.s - x.s || x.a.n.localeCompare(y.a.n));
}
const ada = a => a.ada.includes('main') ? 'main' + (a.ada.length > 1 ? ' +' + (a.ada.length - 1) + ' cabang' : '') : 'cabang ' + a.ada.join(', ');

/* ---------- tulis ---------- */
const sel = s => String(s || '').replace(/\|/g, '/').replace(/\n/g, ' ');
const pendek = (s, n = 110) => (s = sel(s)).length > n ? s.slice(0, n - 1) + '…' : s;
const JUDUL = { 'pose pegang': 'Pose memegang benda', 'tulisan layar': 'Gaya tulisan di layar', suasana: 'Resep suasana (cahaya, cuaca, warna, bunyi)', 'gerak kamera': 'Resep gerak kamera dan pola adegan', pohon: 'Pohon fraktal', tekstur: 'Tekstur (bahan permukaan)', transisi: 'Transisi layar', 'raut muka': 'Raut muka', 'bidikan kamera': 'Cetakan bidikan kamera', 'kaus klub': 'Kaus klub', suara: 'Suara: bunyi dan alat musik', benda: 'Benda 3D (GLB)', 'benda bergerak': 'Benda bergerak buatan adegan', tokoh: 'Tokoh', orang: 'Orang karangan (NPC, keluarga, warga, pemain karangan)', tempat: 'Tempat', 'ruang stadion': 'Ruang di dalam stadion', stadion: 'Stadion', gerak: 'Gerak', efek: 'Efek (VFX)', jurus: 'Jurus', baju: 'Baju di luar laga', kain: 'Kain dan benda ikut angin', alat: 'Alat adegan', 'adegan contoh': 'Adegan contoh (uji)' };
const URUT = ['tempat', 'ruang stadion', 'benda', 'benda bergerak', 'gerak', 'tokoh', 'orang', 'stadion', 'suasana', 'gerak kamera', 'pose pegang', 'tulisan layar', 'efek', 'jurus', 'transisi', 'pohon', 'tekstur', 'suara', 'raut muka', 'bidikan kamera', 'baju', 'kaus klub', 'kain', 'alat', 'adegan contoh'];
const GAMBAR = { benda: ['assets/forma/semua-aset.jpg', 'assets/forma/benda-cerita.jpg', 'assets/forma/perabot-ruang.jpg'], tempat: ['latar/pratinjau/tempat-karier.jpg', 'latar/pratinjau/kampung.jpg', 'kampung/pratinjau/semua-luar.jpg'], tokoh: ['bola/tokoh/pemain.jpg'], efek: ['vfx/pratinjau-efek.jpg'], jurus: ['vfx/pratinjau-jurus.jpg'], baju: ['kostum/pratinjau/baju-lain.jpg'], kain: ['angin/pratinjau/bendera-dan-badan.jpg'] };
function tulis({ C, D }) {
  const hari = C.map(c => c.tgl).sort().pop(), J = j => D.filter(a => a.j === j), L = [];
  L.push('# Daftar pusat aset', '', `Dibuat otomatis oleh \`katalog/katalog.cjs\` (isi sampai ${hari}), dari ${C.length} cabang: ${C.map(c => '`' + c.nama + '` ' + c.sha).join(', ')}. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.`, '',
    '**Cari dulu sebelum membuat apa pun** (Indonesia atau Inggris, ikut mencari di semua cabang):', '```', 'node katalog/katalog.cjs cari ruang pers', 'node katalog/katalog.cjs cari pegang hp', 'node katalog/katalog.cjs cek          # usul perapihan', '```', '',
    '| Jenis | Di main | Hanya di cabang |', '|---|---|---|');
  for (const j of URUT) { const x = J(j); if (x.length) L.push(`| [${JUDUL[j]}](#${norm(JUDUL[j]).replace(/ /g, '-')}) | ${x.filter(a => a.ada.includes('main')).length} | ${x.filter(a => !a.ada.includes('main')).length} |`); }
  const belum = D.filter(a => !a.ada.includes('main') && a.j !== 'adegan contoh');
  L.push('', '## Baru di cabang, belum di main', '', 'Sudah dibuat sesi lain tapi belum digabung, jadi sesi yang mulai dari main tidak melihatnya. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.', '');
  if (belum.length) { L.push('| Jenis | Nama | Kunci | Letak | Cabang |', '|---|---|---|---|---|'); for (const a of belum) L.push(`| ${a.j} | ${pendek(a.n, 80)} | \`${sel(a.k)}\` | \`${a.letak}\` | ${a.ada.join(', ')} |`); } else L.push('Tidak ada.');
  for (const j of URUT) {
    const x = J(j); if (!x.length) continue; L.push('', '## ' + JUDUL[j], ''); if (GAMBAR[j]) L.push('Gambar: ' + GAMBAR[j].map(g => `[${path.basename(g)}](../${g})`).join(' · '), '');
    if (j === 'tokoh') { const K = {}; for (const a of x) (K[a.kel] = K[a.kel] || []).push(a); L.push(`${x.length} tokoh, letak \`bola/tokoh/pemain/<kunci>.glb\`. Klub dari \`bola/pindah.js\`.`, '');
      for (const k of Object.keys(K).sort((a, b) => a.localeCompare(b))) L.push(`- **${k}** (${K[k].length}): ${K[k].map(a => a.n + (a.ada.includes('main') ? '' : ' (cabang)')).join(', ')}`); continue; }
    if (j === 'stadion') { L.push('| Stadion | Kunci | Kota dan tim |', '|---|---|---|'); for (const a of x) L.push(`| ${sel(a.n)} | \`${a.k}\` | ${pendek(a.ket, 90)} |`); continue; }
    const pakaiKel = new Set(x.map(a => a.kel || '')).size > 1;
    L.push(`| ${pakaiKel ? 'Kelompok | ' : ''}Nama | Kunci | Keterangan | Letak | Ada di |`, `|${pakaiKel ? '---|' : ''}---|---|---|---|---|`);
    for (const a of x) L.push(`| ${pakaiKel ? sel(a.kel) + ' | ' : ''}${pendek(a.n, 90)} | \`${sel(a.k)}\` | ${pendek(a.ket)} | \`${a.letak}\` | ${ada(a)}${a.status && a.ada.includes('main') ? ' · ' + a.status : ''} |`);
  }
  fs.writeFileSync(path.join(AKAR, 'katalog/KATALOG.md'), L.join('\n') + '\n');
  fs.writeFileSync(path.join(AKAR, 'katalog/katalog.json'), JSON.stringify({ dibuat: hari, cabang: C, aset: D.map(({ cari, ...a }) => a) }, null, 0).replace(/\},\{/g, '},\n{') + '\n');
}

/* ---------- cek: usul perapihan, tidak mengubah apa pun ---------- */
function cek({ C, D }) {
  const out = [], BUANG = new Set(['dan', 'untuk', 'yang', 'short', 'ruang', 'adegan', 'the', 'room', 'kursi']), tok = x => new Set(x.split(' ').filter(w => w.length > 2 && !BUANG.has(w)));
  const KEL = { gerak: ['gerak'], tempat: ['tempat', 'ruang stadion'], 'benda bergerak': ['benda', 'benda bergerak'], benda: ['benda', 'benda bergerak'], orang: ['orang'] };
  const lama = D.filter(a => a.ada.includes('main')), baru = D.filter(a => KEL[a.j] && (!a.ada.includes('main') || a.letak.startsWith('adegan/'))), mirip = [];
  for (const b of baru) { const tb = tok(b.j === 'benda bergerak' ? norm(b.k.split(':')[1]) : b.cari.dasar); if (!tb.size) continue; for (const a of lama) { if (a === b || a.letak === b.letak || !KEL[b.j].includes(a.j)) continue; const ta = tok(a.cari.dasar + ' ' + a.cari.kuat), sama = [...tb].filter(w => ta.has(w)).length; if (sama / tb.size === 1 || (sama >= 2 && sama / tb.size >= .5)) mirip.push([sama / tb.size + sama * .01, b, a]); } }
  mirip.sort((x, y) => y[0] - x[0]); const dipakai = new Set();
  out.push('Mungkin dobel (yang baru mirip dengan yang sudah ada di main; cek dulu, bisa salah tebak):');
  for (const [, b, a] of mirip) { if (dipakai.has(b)) continue; dipakai.add(b); out.push(`  - ${b.j} "${pendek(b.n, 60)}" [${b.k}] (${b.letak}, ${ada(b)})  ≈  ${a.j} "${pendek(a.n, 50)}" [${a.k}] (${a.letak})`); if (dipakai.size >= 25) break; }
  const tanpa = D.filter(a => a.j === 'gerak' && !a.ket), TK = {}; for (const a of tanpa) TK[a.kel] = (TK[a.kel] || 0) + 1; out.push('', `Gerak tanpa keterangan (isi di katalog/kata.json bagian ket): ${tanpa.length}` + (tanpa.length ? ' (' + Object.entries(TK).map(([k, n]) => k + ' ' + n).join(', ') + '): ' + tanpa.filter(a => !/senjata/.test(a.kel)).map(a => a.k).join(', ') : ''));
  out.push('', 'Cabang yang punya aset belum di main:');
  for (const c of C) { if (c.nama === 'main') continue; const n = D.filter(a => !a.ada.includes('main') && a.ada.includes(c.nama) && a.j !== 'adegan contoh').length; if (n) out.push(`  - ${c.nama}: ${n} aset, commit terakhir ${c.tgl}`); }
  const salah = D.filter(a => ['benda bergerak', 'tempat'].includes(a.j) && a.letak.startsWith('adegan/'));
  out.push('', `Aset pakai-ulang yang tinggal di folder adegan/ (bisa dipindah ke folder aset kalau user setuju): ${salah.length}` + (salah.length ? ' (' + [...new Set(salah.map(a => a.letak))].join(', ') + ')' : ''));
  return out.join('\n');
}

/* ---------- jalan ---------- */
const K = rakit();
if (perintah === 'cari') {
  if (!kataCari.length) { console.log('Pakai: node katalog/katalog.cjs cari <kata…>'); process.exit(1); }
  const H = cari(K.D, kataCari.join(' ')), n = bendera.has('--semua') ? H.length : 12;
  if (!H.length) console.log('Tidak ketemu. Coba kata lain (Indonesia atau Inggris), atau lihat katalog/KATALOG.md.');
  for (const { a } of H.slice(0, n)) console.log(`${a.j} · ${pendek(a.n, 70)}  [${a.k}]  ${a.letak}  (${ada(a)})${a.ket ? '\n    ' + pendek(a.ket, 120) : ''}`);
  if (H.length > n) console.log(`… ${H.length - n} lagi (--semua)`);
} else if (perintah === 'cek') console.log(cek(K));
else { if (perintah === 'tulis') tulis(K); const b = K.D.filter(a => !a.ada.includes('main') && a.j !== 'adegan contoh').length;
  const r = `Daftar pusat aset: ${K.D.length} aset dari ${K.C.length} cabang, ${b} belum di main. Sebelum membuat aset, tempat, atau gerak: node katalog/katalog.cjs cari <kata>`;
  if (perintah === 'mulai') console.log(r); else console.log(r + '\nDitulis: katalog/KATALOG.md, katalog/katalog.json'); }
