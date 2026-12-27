/* Tangan: menaruh telapak di titik tertentu, melipat jari, meluruskan jari. Dipakai semua adegan lewat YTAdegan.tangan. */
(root => { const X = root.YTAdegan, pi = Math.PI;
  // tangan ke titik (meter, badan menghadap +z), jari ke arah f, telapak menghadap n
  const V = (T, a) => new T.Vector3(...a), tapak = (T, U, s, titik, f, n, siku) => { const q = (a, b) => new T.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()), k = s === 'Left' ? 1 : -1; U.ruas(s + 'Arm', s + 'ForeArm', s + 'Hand', V(T, titik), V(T, siku || [k * 1, -.7, -.5])); for (let i = 0; i < 3; i++) { U.putarW(U.B[s + 'Hand'], q(U.basis(s).f, V(T, f))); const b = U.basis(s), p = V(T, n).addScaledVector(b.f, -V(T, n).dot(b.f)); U.putarW(U.B[s + 'Hand'], q(b.n, p)); } U.segar(); };
  const lipat = (T, U, s, jari, w = 1) => { const { f, n } = U.basis(s), ax = f.clone().cross(n).normalize(); for (const j of jari) [80, 95, 55].forEach((a, i) => { const b = U.B[s + 'Hand' + j + (i + 1)]; if (b) U.putarW(b, new T.Quaternion().setFromAxisAngle(ax, a * w * pi / 180)); }); };
  const lurus = (A, s) => Object.keys(A.B).forEach((n, i) => { if (n.startsWith(s + 'Hand') && n !== s + 'Hand') A.B[n].quaternion.copy(A.asli.q[i]); });
  const jempolLipat = (T, U, s) => { const k = s === 'Left' ? 1 : -1, { f } = U.basis(s); [1.15, .6, .5].forEach((a, i) => U.putarW(U.B[s + 'HandThumb' + (i + 1)], new T.Quaternion().setFromAxisAngle(f, k * a))); };

  X.tangan = { V, tapak, lipat, lurus, jempolLipat };
})(typeof window !== 'undefined' ? window : globalThis);
