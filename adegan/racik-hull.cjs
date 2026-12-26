// Meracik pemain Hull karangan (adegan/orang-hull.json) → dist/adegan/short/HULL-*.glb. Pakai: node adegan/racik-hull.cjs
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), A = path.join(__dirname, '..'); for (const f of ['pemain', 'klub', 'pindah', 'tim']) (0, eval)(fs.readFileSync(`${A}/bola/${f}.js`, 'utf8'));
const O = JSON.parse(fs.readFileSync(__dirname + '/orang-hull.json')), R = {}; delete O._; for (const k in O) R[k] = require('./resep-hull.js')(globalThis.YTBola.resep, O[k], k);
const d = `${A}/dist/adegan/short`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/hull.json', JSON.stringify(R)); console.log(execFileSync('python3', [A + '/bola/alat/pahat/racik.py', d + '/hull.json', d, ...Object.keys(R)]).toString());
