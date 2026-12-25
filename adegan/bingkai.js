/* Cetakan sudut kamera, diukur dari gambar diam dua video FDOR (25 Des 2026). Isinya angka susunan bingkai saja, bukan gambar atau adegannya.
     x = tengah kepala (0 kiri … 1 kanan) · atas, dagu = ujung rambut dan dagu (0 atas … 1 bawah) · kaki = telapak
   Aturan yang terukur: kamera setinggi dada atau dagu, lurus dan sejajar dinding, tidak mendongak atau menunduk, dan DIAM (69 dari 81 pasang gambar
   berurutan sama persis). Pengecualian: dorong masuk pelan sekitar 1% per detik, dan geser turun saat membuka tempat baru.
     const K = YTBingkai.kamera(T, tokoh, 'bertigaDekat', 1)   // kamera supaya kepala `tokoh` jatuh di kotak ke-1 cetakan itu
     K.x('bertigaDekat', 2, z)                                  // letak x tokoh lain supaya jatuh di kotak ke-2 */
(root => {
  const C = {
    bertigaUtuh: { kepala: [{ x: .41, atas: .22, dagu: .51 }, { x: .605, atas: .17, dagu: .46 }, { x: .745, atas: .19, dagu: .46 }], kaki: .97 },
    bertigaDekat: { kepala: [{ x: .27, atas: .22, dagu: .69 }, { x: .60, atas: .23, dagu: .675 }, { x: .85, atas: .22, dagu: .72 }] },
    berdua: { kepala: [{ x: .29, atas: .29, dagu: .78 }, { x: .67, atas: .29, dagu: .76 }] },
    sendiri: { kepala: [{ x: .50, atas: .11, dagu: .62 }] }, sendiriKiri: { kepala: [{ x: .35, atas: .10, dagu: .65 }] }, sendiriKanan: { kepala: [{ x: .68, atas: .16, dagu: .70 }] },
    lelah: { kepala: [{ x: .63, atas: .10, dagu: .665 }] }, bangunMalam: { kepala: [{ x: .445, atas: .165, dagu: .445 }], benda: [.40, .63, .95, 1] },
    bendaDepan: { kepala: [{ x: .77, atas: .18, dagu: .47 }], kaki: .98, benda: [0, .12, .66, 1] }, pergi: { kepala: [{ x: .39, atas: .16, dagu: .41 }], kaki: .975 }, benda: { benda: [.18, .28, .83, .80] }
  };
  // ukur kepala tokoh pada posenya sekarang: ujung rambut dan dagu, meter dunia
  const ukur = (T, A) => { let a = -9, b = 9; const v = new T.Vector3(); A.grup.updateMatrixWorld(true); const h = A.pos('Head'); A.grup.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const J = m.geometry.attributes.skinIndex, W = m.geometry.attributes.skinWeight, B = m.skeleton.bones; for (let i = 0; i < J.count; i++) { let k = 0; for (let j = 1; j < 4; j++) if (W.getComponent(i, j) > W.getComponent(i, k)) k = j; if (!/Head/.test(B[J.getComponent(i, k)].name)) continue; m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); a = Math.max(a, v.y); if (Math.hypot(v.x - h.x, v.z - h.z) > .07 * A.sk) b = Math.min(b, v.y); } }); return { atas: a, dagu: b, x: h.x, z: h.z }; };
  function kamera(T, K, nama, n = 0, { fov = 22, asp = 16 / 9 } = {}) { const c = C[nama].kepala[n], H = (K.atas - K.dagu) / (c.dagu - c.atas), D = H / 2 / Math.tan(fov * Math.PI / 360), y = K.atas - H * (.5 - c.atas), x = K.x - (c.x - .5) * H * asp, z = K.z + D;
    return { mata: [x, y, z], lihat: [x, y, K.z], fov, H, D, x: (nm, i, zz = K.z) => x + ((typeof nm === 'number' ? nm : C[nm].kepala[i].x) - .5) * H * asp * (z - zz) / D, y: (yy, zz = K.z) => y + (.5 - yy) * H * (z - zz) / D }; }
  // di mana kepala itu jatuh di bingkai (untuk memeriksa selisihnya)
  const jatuh = (K, k) => { const H = 2 * Math.tan(k.fov * Math.PI / 360) * (k.mata[2] - K.z); return { x: .5 + (K.x - k.mata[0]) / (H * 16 / 9), atas: .5 - (K.atas - k.mata[1]) / H, dagu: .5 - (K.dagu - k.mata[1]) / H }; };
  root.YTBingkai = { C, ukur, kamera, jatuh };
})(typeof window !== 'undefined' ? window : globalThis);
