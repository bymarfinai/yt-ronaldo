// Compile every assets/forma/src/*.forma into assets/forma/*.glb (+ 4-view preview in dist/forma/).
// The Forma binary is NOT part of this repo (GPL-3.0, github.com/wrong-nebula/forma). Install it yourself
// (`cargo install --path crates/forma-cli` from a checkout, or `npx forma-3d`) and point FORMA at it, e.g.
//   FORMA=/path/to/forma node tools/forma/forma-build.mjs [nama1,nama2]
// The resulting .glb files ARE committed, so rendering an episode never needs Forma.
// Forma was renamed Sculta (npm forma-3d → sculta-3d 0.4.7+, github.com/wrong-nebula/sculta); same script syntax, so a Sculta
// binary works as FORMA (e.g. a wrapper that runs `node node_modules/sculta-3d/bin/sculta.mjs "$@"`).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const FORMA = process.env.FORMA || 'forma';
const only = (process.argv[2] || '').split(',').filter(Boolean);
fs.mkdirSync('assets/forma', { recursive: true }); fs.mkdirSync('dist/forma', { recursive: true });
const files = fs.readdirSync('assets/forma/src').filter(f => f.endsWith('.forma')).filter(f => !only.length || only.some(o => f.includes(o)));
let ok = 0, bad = 0;
for (const f of files) {
  const n = f.replace(/\.forma$/, '');
  try {
    const longgar = /^# forma: no-strict/m.test(fs.readFileSync(`assets/forma/src/${f}`, 'utf8'));   // penanda dari generator: lambung tipis, cukup layak render
    const out = execFileSync(FORMA, ['eval', longgar ? '--no-strict' : '--strict', '--scene', '--out', `assets/forma/${n}.glb`, '--render', `dist/forma/${n}.png`, `assets/forma/src/${f}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const kb = (fs.statSync(`assets/forma/${n}.glb`).size / 1024).toFixed(0);
    const warn = (out.match(/NM=[1-9]|B=[1-9]|WT=BAD/g) || []).length;
    console.log(`✔ ${n}  ${kb} KB${warn ? `  ⚠ ${warn} bagian non-manifold` : ''}`); ok++;
  } catch (e) { console.log(`✘ ${n}\n  ${(e.stderr || e.stdout || e.message).toString().split('\n').filter(Boolean).slice(0, 3).join('\n  ')}`); bad++; }
}
console.log(`${ok} ok, ${bad} gagal`);
if (bad) process.exit(1);
