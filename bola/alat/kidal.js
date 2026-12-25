/* Pemain kidal: seluruh adegan jadi (pose, bola, sentuhan) dicerminkan kiri↔kanan. Dipakai panggang.cjs lewat KIDAL=….
   Tiap tulang: putaran dunianya terhadap pose diam dicerminkan, lalu dipasang ke tulang sisi seberangnya. */
(() => { const L = LapisBola, { T, A, B, R, NAMA, V, P, TT, pasang, ambil, jarak, rendah, segar, M, S2, kaki, kakiKini } = L;
  const lawan = n => n.replace(/^Left|^Right/, s => s === 'Left' ? 'Right' : 'Left'), balikQ = q => new T.Quaternion(q.x, -q.y, -q.z, q.w), balikV = v => V(-v.x, v.y, v.z);
  const tukar = s => s && s.replace(/Left|Right/g, x => x === 'Left' ? 'Right' : 'Left').replace(/kiri|kanan/g, x => x === 'kiri' ? 'kanan' : 'kiri');
  LapisBola.cerminkan = o => { const semua = ['Hips', ...NAMA]; pasang(o.L[0]); const simpan = ambil(); for (const n of NAMA) B[n].quaternion.copy(R.rest[n].l); if (R.rest.Hips) B.Hips.quaternion.copy(R.rest.Hips.l); segar(); const diam = Object.fromEntries(semua.map(n => [n, A.wq(B[n]).clone()])); pasang(simpan);
    const urut = []; B.Hips.traverse(x => { const n = semua.find(m => B[m] === x); if (n) urut.push(n); });
    o.L = o.L.map(X => { pasang(X); const w = Object.fromEntries(semua.map(n => [n, A.wq(B[n]).clone().multiply(diam[n].clone().invert())])), h = P('Hips'), kk = Object.fromEntries(S2.map(s => [s, kakiKini(s)]));
      B.Hips.position.copy(B.Hips.parent.worldToLocal(M(balikV(h)))); for (const n of urut) { B[n].parent.updateWorldMatrix(true, false); B[n].quaternion.copy(A.wq(B[n].parent).clone().invert().multiply(balikQ(w[lawan(n)]).multiply(diam[n]))); B[n].updateWorldMatrix(false, false); } segar();
      for (const s of S2) { const a = kk[lawan(s)]; kaki(s, balikV(a.p), A.wq(B[s + 'Foot']), balikV(a.u)); } segar();
      const y = Math.min(rendah(TT.kakiLeft), rendah(TT.kakiRight)), Y = ambil(); if (y < 0) Y.h.y -= y; return Y; });
    if (o.b) { o.b = o.b.map(balikV); o.bq = o.bq.map(balikQ); }
    o.kontak = o.kontak.map(x => ({ ...x, l: tukar(x.l), bagian: tukar(x.bagian) })); return o; };
})();
