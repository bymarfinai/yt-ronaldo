/* =====================================================================
   YT-Perang character kit — 2D cards for the 3D world (Canvas 2D)
   Anatomy studied from the reference genre: big white egg head (~1/4 of height),
   half-lidded eyes, expressive toothy mouths, filled cel-shaded clothes with a thick
   warm-black outline, black mitten gloves, stick legs, chunky laced boots.
   Identity is our own: see LOOKS below (host = beret + round glasses + red scarf).
   Canvas: 560 x 840 (centre x=280), feet on y≈822, head top ≈ 40.
   drawChar(g, look, state)
     state.expr : 'neutral'|'smirk'|'grin'|'deadpan'|'shock'|'worried'|'stern'|'wink'|'sad'|'dizzy'
                  aksi (untuk klip gerak): 'tegang' (mengejan) |'teriak'|'tawa'|'tangis'|'sakit'|'takut'
     state.talk : 0..1 mouth opening (lip flap), overrides closed mouths while >0.15
     state.blink: bool
     state.armL / state.armR : [shoulderAngle, elbowBend] radians (0 = hanging down, + = outward/up)
     state.handL / state.handR : 'mitt'|'point'|'fist'|'open'
     state.bob, state.step, state.wind, state.breath, state.look (pupil x offset -1..1)
   ===================================================================== */
(function (root) {
  const INK = '#1b1519';
  const SKIN = '#f6f3ec', SKIN_SH = '#d8d2c6';

  const LOOKS = {
    soviet: {  // generic 1940s–50s Soviet-bloc officer (no insignia): peaked cap, khaki-brown tunic
      coat: ['#7d6e4c', '#5c5136'], coatLen: 600, hat: 'peaked', hatC: ['#6c5f42', '#4b412c'], strap: '#4a3a26', crossStrap: true, belt: '#3a2c1e',
      boots: ['#2a2420', '#141110'], pockets: true, buttons: '#c9b27a', glasses: false, scarf: null,
    },
    pioneer: { // schoolchild with red neckerchief (no badges)
      coat: ['#f2efe8', '#d6d2c6'], coatLen: 430, hat: null, scarf: ['#c0302f', '#8e1f22'], strap: null, belt: '#2a3a5a', boots: ['#2a2a32', '#16161c'], pockets: false, glasses: false,
    },
    tni: {     // Indonesian republican soldier 1949: black peci-style cap, olive shirt (no insignia)
      coat: ['#6f7a4e', '#525c38'], coatLen: 540, hat: 'garrison', hatC: ['#2a2626', '#151313'], strap: '#4a3a26', belt: '#3a2e20', boots: ['#3a3428', '#1e1a14'], pockets: true, glasses: false, scarf: null,
    },
    dutch49: { // generic colonial-era soldier 1949 (no insignia): steel helmet, jungle-green
      coat: ['#5e6a4e', '#454f38'], coatLen: 560, hat: 'm1', hatC: ['#55604a', '#3c4434'], strap: '#3a2f26', belt: '#2b2622', boots: ['#2c2622', '#141110'], pockets: true, glasses: false, scarf: null,
    },
    coastguard: { // 1970s coast-guard officer: navy peaked cap, navy jacket
      coat: ['#2c3a5a', '#1c2640'], coatLen: 580, hat: 'peaked', hatC: ['#1f2a44', '#141b2e'], buttons: '#e3bf55', belt: null, boots: ['#1e1b1b', '#0e0c0c'], pockets: false, glasses: false, scarf: null,
    },
    fisher: {  // trawlerman: yellow oilskins, sou'wester-like sun hat
      coat: ['#e8c23a', '#c29a20'], coatLen: 580, hat: 'sunhat', hatC: ['#e0b830', '#b28e1c'], belt: null, boots: ['#2a2a2a', '#121212'], pockets: false, glasses: false, scarf: null,
    },
    colonial: { // 1776 continental soldier: tricorne-like hat, blue coat
      coat: ['#2f4370', '#1f2d4e'], coatLen: 640, hat: 'widebrim', hatC: ['#2a2622', '#161412'], buttons: '#e3bf55', belt: '#e8e2d2', boots: ['#2a2420', '#141110'], pockets: false, glasses: false, scarf: null,
    },
    viewer: {  // civilian analyst / psychic: cardigan, no hat
      coat: ['#8a5a3a', '#6a4430'], coatLen: 560, hat: null, glasses: '#3a3436', belt: null, boots: ['#2a2420', '#141110'], pockets: false, scarf: null, strap: null,
    },
    worker: {  // labourer: flat cap, blue work jacket
      coat: ['#4f6276', '#3a4a5c'], coatLen: 560, hat: 'flatcap', hatC: ['#4a4640', '#33302c'], belt: '#2a2420', boots: ['#3a3428', '#1e1a14'], pockets: true, glasses: false, scarf: null,
    },
    host: {   // "Opa Jenderal" — fictional retired 3-star general, narrator of YT-Perang
      // signature palette navy / crimson / gold so he never blends in with olive-khaki soldiers
      coat: ['#34497a', '#233356'], coatLen: 570, hat: 'beret', hatC: ['#c0302f', '#8e1f22'], stars: 3, badge: true,
      glasses: '#c9a13a', scarf: ['#f7f4ee', '#d8d2c6'], scarfTip: '#c0302f', strap: null, bag: false, belt: '#1f1a1c',
      boots: ['#2a2426', '#141112'], pockets: false, buttons: '#e3bf55', old: true, moustache: '#f2efe8', handlebar: true, browC: '#e6e2da',
      epaulettes: '#e3bf55', aiguillette: '#e3bf55', ribbons: ['#c0302f', '#f2efe8', '#2f7a4a', '#e3bf55', '#2c5aa0', '#c0302f'], binoculars: true,
    },
    officer: { // generic 1930s officer (Kašík-type role)
      coat: ['#9a9468', '#727047'], coatLen: 640, hat: 'peaked', hatC: ['#8a8659', '#5f5c3c'],
      glasses: false, scarf: null, strap: '#5a4330', crossStrap: true, belt: '#4a3626',
      boots: ['#3a2c26', '#1e1715'], pockets: true, buttons: '#d9c48a', moustache: '#3a2a22',
    },
    gi: {      // generic WW2 US-style soldier (no insignia): M1 helmet, olive jacket
      coat: ['#7c7b52', '#5b5a3a'], coatLen: 560, hat: 'm1', hatC: ['#6a6c48', '#4a4c31'],
      glasses: false, scarf: null, strap: '#4e3b28', belt: '#3c3226', boots: ['#4a3a2c', '#231a14'], pockets: true,
    },
    artist: {  // soldier-artist: garrison cap, sleeves rolled, paint-stained
      coat: ['#8a8758', '#66643f'], coatLen: 560, hat: 'garrison', hatC: ['#75734a', '#55532f'],
      glasses: false, scarf: null, strap: null, belt: '#3c3226', boots: ['#4a3a2c', '#231a14'], pockets: true, paint: true,
    },
    tech: {    // sound technician: headphones over a garrison cap
      coat: ['#7c7b52', '#5b5a3a'], coatLen: 560, hat: 'garrison', hatC: ['#75734a', '#55532f'], headphones: true,
      glasses: false, scarf: null, strap: null, belt: '#3c3226', boots: ['#4a3a2c', '#231a14'], pockets: true,
    },
    scout: {   // generic enemy scout (no insignia): grey-green field cap and tunic, binoculars
      coat: ['#7f877a', '#5d6458'], coatLen: 590, hat: 'fieldcap', hatC: ['#727a6c', '#525849'],
      glasses: false, scarf: null, strap: '#3a2f26', belt: '#2b2622', boots: ['#2c2622', '#141110'], pockets: true, binoculars: true,
    },
    nva: {     // generic jungle infantry of the period: pith helmet, green tunic (no insignia)
      coat: ['#6b7650', '#4f5838'], coatLen: 560, hat: 'pith', hatC: ['#8a8a5e', '#64653f'],
      glasses: false, scarf: null, strap: '#4a3a26', belt: '#3a2e20', boots: ['#3a3428', '#1e1a14'], pockets: true,
    },
    pilot: {   // generic helicopter/aircraft pilot: flight helmet with visor, flight suit
      coat: ['#6d7458', '#50563f'], coatLen: 600, hat: 'flighthelmet', hatC: ['#5e6346', '#41452f'],
      glasses: false, scarf: null, strap: null, belt: '#2f2a24', boots: ['#2e2a27', '#151312'], pockets: true,
    },
    suit: {    // civilian official / businessman: dark suit, white shirt, tie, fedora (generic)
      coat: ['#3b3f4a', '#272a32'], coatLen: 600, hat: 'fedora', hatC: ['#4a4038', '#2f2924'], tie: '#9a2a2a',
      glasses: false, scarf: null, strap: null, belt: null, boots: ['#1e1b1b', '#0e0c0c'], pockets: false, buttons: '#1b1519',
    },
    reporter: { // press: rolled sleeves, vest, flat cap
      coat: ['#b7a98a', '#8f8266'], coatLen: 540, hat: 'flatcap', hatC: ['#6e655a', '#4e4740'], tie: '#3a4a6a',
      glasses: '#3a3436', scarf: null, strap: '#3a2a1e', belt: '#3a2a1e', boots: ['#3a2c26', '#1e1715'], pockets: true,
    },
    digger: {  // inter-war gunner: slouch hat (brim pinned up one side), khaki tunic
      coat: ['#a08a5c', '#7d6a44'], coatLen: 560, hat: 'slouch', hatC: ['#8a7550', '#665536'],
      glasses: false, scarf: null, strap: '#5a4330', belt: '#4a3626', boots: ['#3a2c26', '#1e1715'], pockets: true, buttons: '#c9a44f',
    },
    alri: {    // Indonesian navy sailor/officer 1960s: white uniform, white peaked cap (no insignia)
      coat: ['#f4f4f0', '#d4d4cc'], coatLen: 560, hat: 'peaked', hatC: ['#f4f4f0', '#c8c8c0'], buttons: '#d8b45a', belt: null, boots: ['#1e1b1b', '#0e0c0c'], pockets: true, glasses: false, scarf: null, strap: null,
    },
    sultan: {  // 1890s Zanzibar royal (generic): white turban, long white robe, dark open coat with gold trim
      coat: ['#2a3a5a', '#1c2840'], coatLen: 640, hat: 'turban', hatC: ['#f4f2ec', '#d4d0c4'], buttons: '#d8b45a', belt: '#c0302f', boots: ['#4a3a2a', '#2a1e14'], pockets: false, glasses: false, scarf: null, strap: null,
    },
    whiteofc: { // 1890s naval officer (generic): white tunic, white peaked cap
      coat: ['#f2f0ea', '#d0cec6'], coatLen: 580, hat: 'peaked', hatC: ['#f2f0ea', '#c8c6be'], buttons: '#d8b45a', belt: null, boots: ['#1e1b1b', '#0e0c0c'], pockets: true, glasses: false, scarf: null, strap: null,
    },
    commando: { // Indonesian commando 1981 (generic): maroon beret, green field uniform, no insignia
      coat: ['#4e5a3a', '#3a4428'], coatLen: 560, hat: 'beret', hatC: ['#7a1f2a', '#561520'], strap: '#2a2a22', belt: '#2a2620', boots: ['#1e1b18', '#0e0c0a'], pockets: true, glasses: false, scarf: null,
    },
    pilot81: { // 1981 airline captain (generic): navy jacket, white peaked cap with dark band, no logos
      coat: ['#1f2a44', '#141b2e'], coatLen: 580, hat: 'peaked', hatC: ['#f2f0ea', '#1f2a44'], buttons: '#d8b45a', belt: null, boots: ['#1e1b1b', '#0e0c0c'], pockets: false, glasses: false, scarf: null, strap: null,
    },
    astro: {   // 1969 moon-walker: white suit + white helmet (generic, no flags/patches)
      coat: ['#f2f1ec', '#cfcdc6'], coatLen: 600, hat: 'm1', hatC: ['#f4f4f0', '#c8c8c4'], strap: '#9a9a96', belt: '#b8b6ae', boots: ['#e8e6e0', '#b8b6ae'], pockets: true, glasses: false, scarf: null,
    },
    fbA: {     // footballer 1969, white kit with blue trim (generic, no badges)
      coat: ['#f4f2ec', '#d2cec2'], coatLen: 400, hat: null, belt: null, boots: ['#1e1e1e', '#0c0c0c'], pockets: false, glasses: false, scarf: null, buttons: null, strap: null,
      celana: { warna: ['#2f62b8', '#1f4486'], pendek: true, kaus: '#f4f2ec', strip: '#f4f2ec' }, pinggul: 398, lenganPendek: true, tangan: '#f6f3ec', trim: '#2f62b8', kit: ['kerah'],
    },
    fbB: {     // footballer 1969, blue kit (generic, no badges)
      coat: ['#2f62b8', '#1f4486'], coatLen: 400, hat: null, belt: null, boots: ['#1e1e1e', '#0c0c0c'], pockets: false, glasses: false, scarf: null, buttons: null, strap: null,
      celana: { warna: ['#f4f2ec', '#d2cec2'], pendek: true, kaus: '#2f62b8', strip: '#f4f2ec' }, pinggul: 398, lenganPendek: true, tangan: '#f6f3ec', trim: '#f4f2ec', kit: ['kerah'],
    },
    // pemain bola/kiper/wasit: pinggul 398 (TOKOH_V2) → tungkai 195 px (dulu 221,5 = kaki egrang); kaus dimasukkan ke celana
    // ---- badan bercelana (kaki berisi; tampil hanya dengan TOKOH_V2, tanpa itu = kaki garis seperti tokoh lain) ----
    infantri: { // prajurit infanteri generik: helm baja, jaket lapangan pendek + celana (tanpa lambang)
      coat: ['#6a7350', '#4e563a'], coatLen: 450, hat: 'm1', hatC: ['#5a6246', '#3e4430'], strap: '#3a2f26', belt: '#2b2622', boots: ['#2c2622', '#141110'], pockets: true, glasses: false, scarf: null,
      celana: { warna: ['#5c6446', '#434a32'] }, kit: ['kantong', 'veldples', 'ransel'],
    },
    gerilya: { // pejuang gerilya 1945–49: peci hitam, kemeja lengan panjang + celana (tanpa lambang)
      coat: ['#8a8758', '#66643f'], coatLen: 440, hat: 'garrison', hatC: ['#2a2626', '#151313'], strap: '#4a3a26', belt: '#3a2e20', boots: ['#3a3428', '#1e1a14'], pockets: true, glasses: false, scarf: null,
      celana: { warna: ['#6e6a4a', '#4f4c34'] }, kit: ['kantong', 'senapan'],
    },
    kiper: {   // penjaga gawang: kaus hijau, celana pendek hitam (tanpa lambang)
      coat: ['#3f8a52', '#2c653a'], coatLen: 400, hat: null, belt: null, boots: ['#1e1e1e', '#0c0c0c'], pockets: false, glasses: false, scarf: null, buttons: null, strap: null,
      celana: { warna: ['#26262a', '#141416'], pendek: true, kaus: '#3f8a52', strip: '#e8e2d2' }, pinggul: 398, sarung: '#e8e2d2', trim: '#26262a', kit: ['kerah'],
    },
    wasit: {   // wasit: kemeja hitam, celana pendek hitam, kaus kaki putih
      coat: ['#2a2a2e', '#18181b'], coatLen: 410, hat: null, belt: null, boots: ['#1e1e1e', '#0c0c0c'], pockets: true, glasses: false, scarf: null, buttons: null, strap: null,
      celana: { warna: ['#2a2a2e', '#18181b'], pendek: true, kaus: '#f4f2ec', strip: '#f4f2ec' }, pinggul: 398, lenganPendek: true, tangan: '#f6f3ec', trim: '#f4f2ec', kit: ['kerah'],
    },
    farmer: {  // 1930s farmer: wide-brim hat, checked shirt
      coat: ['#9c4a3a', '#7a3a2c'], coatLen: 520, hat: 'sunhat', hatC: ['#b89a62', '#8f7448'], stripes: '#6e2a22',
      glasses: false, scarf: null, strap: null, belt: '#4a3626', boots: ['#4a3a2e', '#241c16'], pockets: true, moustache: '#5a4a3a',
    },
    dutch17: { // 17th-c. merchant: tall black hat, white ruff, black coat
      coat: ['#2b2a2e', '#1a191c'], coatLen: 640, hat: 'widebrim', hatC: ['#2b2a2e', '#141316'], ruff: true, buttons: '#c9a44f',
      glasses: false, scarf: null, strap: null, belt: '#6b4a2e', boots: ['#2a2426', '#141112'], pockets: false, moustache: '#8a6a3a',
    },
    english17: { // 17th-c. sea captain: feathered wide-brim hat, red coat
      coat: ['#9a2a2a', '#6e1e1e'], coatLen: 640, hat: 'cavalier', hatC: ['#3a2e28', '#241c18'], ruff: true, buttons: '#e3bf55',
      glasses: false, scarf: null, strap: '#6b4a2e', crossStrap: true, belt: '#3a2a1e', boots: ['#3a2c26', '#1e1715'], pockets: false, moustache: '#4a3a2e',
    },
    scholar: { // researcher / writer: cardigan, glasses, satchel
      coat: ['#6a7a5a', '#4f5c42'], coatLen: 560, hat: null, glasses: '#3a3436', strap: '#5a4330', bag: true, belt: null,
      boots: ['#3a2c26', '#1e1715'], pockets: true, buttons: '#e8e2d0', hair: '#3a2a22',
    },
    dentist: { // 1940s dentist: white coat, head mirror, glasses
      coat: ['#f4f2ec', '#d6d2c6'], coatLen: 620, hat: null, glasses: '#3a3436', headMirror: true, buttons: '#bfb9aa',
      scarf: null, strap: null, belt: null, boots: ['#3a2c26', '#1e1715'], pockets: true, hair: '#6a5a4a', tie: '#3d6fb0',
    },
    tourist: { // 1940s holidaymaker: straw sun hat, striped shirt
      coat: ['#e9e4d6', '#c9c2b0'], coatLen: 520, hat: 'sunhat', hatC: ['#e6cf8a', '#c4ab62'], stripes: '#3d6fb0',
      glasses: false, scarf: null, strap: null, belt: '#6b4a2e', boots: ['#8a6a4a', '#3a2a1e'], pockets: false,
    },
    lady: {    // holidaymaker: cloche hat, pastel coat
      coat: ['#e8a0a6', '#c37b82'], coatLen: 610, hat: 'cloche', hatC: ['#b8353c', '#8a2329'], buttons: '#f4f1ea',
      glasses: false, scarf: null, strap: null, belt: null, boots: ['#7a2a2e', '#3a1416'], pockets: false,
    },
    photog: {  // official photographer: flat cap, brown jacket, camera
      coat: ['#9a7a56', '#76593c'], coatLen: 560, hat: 'flatcap', hatC: ['#6e655a', '#4e4740'],
      glasses: false, scarf: null, strap: '#3a2a1e', belt: '#3a2a1e', boots: ['#3a2c26', '#1e1715'], pockets: true,
    },
    engineer: { // weapons engineer: flat cap, work coat
      coat: ['#b9b39b', '#928c74'], coatLen: 600, hat: 'flatcap', hatC: ['#5d5a52', '#403e38'], glasses: '#5d5a52',
      scarf: null, strap: null, belt: null, boots: ['#3a2c26', '#1e1715'], pockets: true, buttons: '#5d5a52',
    },
    admiral: { // generic naval officer: white-topped peaked cap, black coat (no insignia)
      coat: ['#2b2e36', '#1b1d23'], coatLen: 620, hat: 'whitecap', hatC: ['#f4f1ea', '#cfc9bd'], buttons: '#e3bf55',
      glasses: false, scarf: null, strap: null, belt: null, boots: ['#1e1b1b', '#0e0c0c'], pockets: false,
    },
    tanker: { // generic tank commander (no insignia)
      coat: ['#5d6150', '#41443a'], coatLen: 560, hat: 'tankhelmet', hatC: ['#5a4434', '#3d2e24'],
      goggles: true, glasses: false, scarf: null, strap: null, belt: '#2f2a24',
      boots: ['#2e2a27', '#151312'], pockets: false,
    },
  };
  // prototipe Opa baru (TOKOH_V2): Opa yang sama, kaki garis diganti celana panjang polos + bot (tanpa kantong kargo). Belum dipakai episode.
  LOOKS.hostBaru = Object.assign({}, LOOKS.host, { celana: { warna: ['#283a63', '#1c2a4a'], polos: true } });

  function outline(g, lw = 7) { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); }
  // two-tone cel fill: base shadow colour, lit area = everything left of a slanted cut (light from upper-left)
  function celFill(g, pathFn, lit, shade, bbox, cut = .62) {
    g.save(); pathFn(); g.fillStyle = shade; g.fill(); g.clip();
    const [x0, y0, x1, y1] = bbox, cx = x0 + (x1 - x0) * cut;
    g.beginPath(); g.moveTo(x0 - 50, y0 - 50); g.lineTo(cx + 40, y0 - 50); g.lineTo(cx - 25, y1 + 50); g.lineTo(x0 - 50, y1 + 50); g.closePath();
    g.fillStyle = lit; g.fill(); g.restore();
  }

  function head(g, cx, top, w, h) {
    const p = () => {
      g.beginPath(); g.moveTo(cx, top);
      g.bezierCurveTo(cx + .56 * w, top, cx + .6 * w, top + .62 * h, cx + .3 * w, top + .9 * h);
      g.bezierCurveTo(cx + .18 * w, top + 1.01 * h, cx - .2 * w, top + 1.01 * h, cx - .31 * w, top + .9 * h);
      g.bezierCurveTo(cx - .6 * w, top + .62 * h, cx - .56 * w, top, cx, top); g.closePath();
    };
    g.save(); p(); g.fillStyle = SKIN_SH; g.fill(); g.clip();
    g.beginPath(); g.ellipse(cx - .13 * w, top + .43 * h, .52 * w, .58 * h, 0, 0, 7); g.fillStyle = SKIN; g.fill(); g.restore();
    p(); outline(g, 7);
    // shadow-side weight
    g.save(); p(); g.clip(); g.beginPath(); g.ellipse(cx + .62 * w, top + .5 * h, .14 * w, .6 * h, 0, 0, 7); g.restore();
  }

  // ================= WAJAH PARAMETRIK (s.muka) =================
  // Tiap ekspresi = sekumpulan angka, jadi dua ekspresi bisa dicampur bertahap (transisi halus) alih-alih ganti gambar seketika.
  //   bi, bo   alis: turun-naik ujung dalam / luar (px)          buka   mata: 0 terpejam · 1 biasa · 2 terbelalak
  //   lid,tilt kelopak atas: turun 0..1, miring                  lengk  lengkung mata terpejam: +1 ∩ (tertawa) · 0 kedip · −1 sedih
  //   jepit    0..1 mata meringis (> <)                          pusing 0..1 spiral · air 0..1 air mata
  //   mw       setengah lebar mulut · sudut: + senyum, − cemberut · mo bukaan (px) · gigi 0..1 gigi terkatup · ombak 0..1 · bulat 0..1
  const MUKA = {
    neutral: { bi: 0, bo: 0, buka: 1, lid: .25, tilt: 0, lengk: 0, jepit: 0, pusing: 0, air: 0, mw: 22, sudut: .8, mo: 0, gigi: 0, ombak: 0, bulat: 0 },
    smirk: { bi: 4, bo: -6, lid: .5, tilt: -3, mw: 26, sudut: 1.1, mo: 9 }, grin: { bi: -4, bo: -6, lid: .3, mw: 34, sudut: 1.2, mo: 24 },
    deadpan: { bi: 3, bo: 3, lid: .62, sudut: 0 }, shock: { bi: -16, bo: -12, buka: 2, lid: 0, mw: 12, sudut: 0, mo: 30, bulat: 1 },
    worried: { bi: -12, bo: 4, lid: .2, tilt: 7, sudut: 0, ombak: 1 }, stern: { bi: 10, bo: -6, lid: .45, tilt: -8, sudut: -.55 },
    wink: { bi: -2, bo: -8, lid: .45, mw: 26, sudut: 1.1, mo: 9 }, sad: { bi: -8, bo: 6, lid: .45, tilt: 8, sudut: -1 },
    dizzy: { bi: -6, bo: -6, buka: 1, pusing: 1, sudut: 0, ombak: 1 },
    tegang: { bi: 11, bo: -5, lid: .5, tilt: -9, mw: 27, sudut: -.15, mo: 17, gigi: 1 }, teriak: { bi: 13, bo: -8, lid: .42, tilt: -10, mw: 28, sudut: -.3, mo: 30 },
    tawa: { bi: -6, bo: -10, buka: 0, lengk: 1, mw: 36, sudut: 1.2, mo: 32 }, tangis: { bi: -13, bo: 7, buka: 0, lengk: -1, air: 1, mw: 26, sudut: -1.5, mo: 15 },
    sakit: { bi: 10, bo: -1, buka: 0, jepit: 1, mw: 27, sudut: -.15, mo: 17, gigi: 1 }, takut: { bi: -15, bo: 3, buka: 1.85, lid: 0, sudut: 0, ombak: 1 } };
  for (const k in MUKA) MUKA[k] = { ...MUKA.neutral, ...MUKA[k] };
  // campur dua ekspresi (k: 0 = a, 1 = b); tambahan: talk (bukaan mulut bicara)
  function mukaMix(a, b, k) { const A = MUKA[a] || MUKA.neutral, B = MUKA[b] || MUKA.neutral, o = {}; for (const q in A) o[q] = A[q] + (B[q] - A[q]) * k; return o; }
  function eyesP(g, cx, ey, w, s) {
    const M = s.muka, dx = .2 * w, lk = (s.look || 0) * 5, cl01 = x => Math.max(0, Math.min(1, x));
    const buka = s.blink && M.buka < 1.5 ? 0 : M.buka, lebar = cl01(buka - 1), tutup = cl01(1 - buka);
    [-1, 1].forEach(k => { const ex = cx + k * dx; g.lineCap = 'round'; g.lineJoin = 'round';
      const aSp = cl01(M.pusing), aJp = cl01(M.jepit) * (s.blink ? 0 : 1), aMata = (1 - aSp) * (1 - aJp);
      if (aMata > .02) { g.save(); g.globalAlpha = aMata;
        if (tutup < .6) {
          if (lebar > .04) { g.beginPath(); g.arc(ex, ey, 8 + 9 * lebar, 0, 7); g.fillStyle = '#fff'; g.fill(); outline(g, 5); }
          g.beginPath(); g.arc(ex + lk * (1 - .4 * lebar), ey + 3 - 2 * lebar, 7.5 - 3.6 * lebar, 0, 7); g.fillStyle = INK; g.fill();
          const lid = M.lid + (1 - M.lid) * (tutup / .6), ly = ey - 12 + lid * 16, aL = 1 - cl01(lebar * 2.5);
          if (aL > .02) { g.globalAlpha = aMata * aL;
            g.beginPath(); g.moveTo(ex - 24, ly - 30); g.lineTo(ex + 24, ly - 30); g.lineTo(ex + 24, ly + k * M.tilt * .5); g.quadraticCurveTo(ex, ly - 3, ex - 24, ly - k * M.tilt * .5); g.closePath(); if (s._tr) { const a0 = g.globalAlpha; g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out'; g.fill(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a0; } else { g.fillStyle = SKIN; g.fill(); }
            g.beginPath(); g.moveTo(ex - 22, ly - k * M.tilt * .5); g.quadraticCurveTo(ex, ly - 4, ex + 22, ly + k * M.tilt * .5); g.lineWidth = 6.5; g.strokeStyle = INK; g.stroke(); }
        } else {   // terpejam: garis kelopak melengkung (∩ tertawa … ∪ kedip/sedih)
          const u = (tutup - .6) / .4, lg = M.lengk * u, pos = Math.max(0, lg), neg = Math.max(0, -lg);
          const yE = ey + 4 + 2 * pos - 6 * neg, yC = ey + 9 * u * (1 - Math.max(0, M.lengk)) - 12 * pos + neg;
          g.beginPath(); g.moveTo(ex - 19, yE + k * 3 * neg); g.quadraticCurveTo(ex, yC, ex + 19, yE - k * 3 * neg); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
        g.restore(); }
      if (aJp > .02) { g.save(); g.globalAlpha = aJp; g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex + k * 17, ey - 9); g.lineTo(ex - k * 13, ey + 2); g.lineTo(ex + k * 17, ey + 12); g.stroke(); g.restore(); }
      if (aSp > .02) { g.save(); g.globalAlpha = aSp; g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); for (let a = 0; a < 12; a += .3) { const r = a * 1.4; g.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r); } g.stroke(); g.restore(); }
      if (M.air > .05) { const a = cl01(M.air), tx = ex + k * 8, ty = ey + 12; g.save(); g.globalAlpha = a; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + 8, ty + 18 * a, tx, ty + 24 * a); g.quadraticCurveTo(tx - 8, ty + 18 * a, tx, ty); g.closePath(); g.fillStyle = '#8fd0ee'; g.fill(); outline(g, 3.5); g.restore(); }
    });
  }
  function browsP(g, cx, by, w, s) { const M = s.muka, dx = .2 * w; g.lineCap = 'round';
    [-1, 1].forEach(k => { const ex = cx + k * dx; g.beginPath(); g.moveTo(ex - k * 17, by + M.bi); g.lineTo(ex + k * 19, by + M.bo);
      if (s._browC) { g.lineWidth = 13; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = s._browC; g.stroke(); } else { g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); } }); }
  function mouthP(g, mx, my, s) {
    const M = s.muka, dark = '#2a161b', tongue = '#c9605d', cl01 = x => Math.max(0, Math.min(1, x));
    const mo = M.mo + (s.talk || 0) * 16 * (1 - cl01(M.gigi)), mw = M.mw, sd = M.sudut, om = cl01(M.ombak);
    const yE = my - (sd > 0 ? 3 : 8) * sd, yC = my + (sd > 0 ? 9 : 6) * sd, xL = mx - mw, xR = mx + mw + 2;
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (om > .02 && mo < 4) { g.save(); g.globalAlpha = om; g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(mx - 22, my + 3); for (let i = 0; i < 4; i++) g.quadraticCurveTo(mx - 16 + i * 11, my + (i % 2 ? -6 : 10), mx - 11 + i * 11, my + 3); g.stroke(); g.restore(); }
    const aM = mo < 4 ? 1 - om : 1; if (aM < .02) return;
    g.save(); g.globalAlpha = aM;
    if (mo < 3) { g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(xL, yE); g.quadraticCurveTo(mx + 1, yC, xR, yE - 1.5 * Math.max(0, sd)); g.stroke(); g.restore(); return; }
    // terbuka: bibir atas agak datar (membulat untuk 'o'), bibir bawah menggantung sebesar bukaan
    const yT = yE - 8 - M.bulat * 12 + Math.min(6, mo * .2) * (sd > 0 ? 1 : 0), dn = Math.min(40, mo * 1.25);
    const p = () => { g.beginPath(); g.moveTo(xL, yE - 6); g.quadraticCurveTo(mx + 1, yT + (sd < -.8 ? -14 : 0), xR, yE - 8); g.bezierCurveTo(xR - 2 + M.bulat * 4, yE + dn, xL + 2 - M.bulat * 4, yE + dn + 2, xL, yE - 6); g.closePath(); };
    const gg = cl01(M.gigi);
    g.save(); p(); g.fillStyle = dark; g.fill(); g.clip();
    if (gg < .98 && M.bulat < .5 && sd > -1) { g.fillStyle = '#fff'; g.fillRect(mx - mw - 8, yE - 26, mw * 2 + 20, 18 + Math.min(4, mo * .1)); if (mo > 16) { g.fillStyle = tongue; g.beginPath(); g.ellipse(mx + 1, yE + dn * .72, mw * .52, 9, 0, 0, 7); g.fill(); } }
    if (gg > .02) { g.globalAlpha = aM * gg; g.fillStyle = '#fff'; g.fillRect(mx - 60, my - 50, 120, 120); g.strokeStyle = INK; g.lineWidth = 3; [-14, -1, 12].forEach(o => { g.beginPath(); g.moveTo(mx + o, my - 30); g.lineTo(mx + o, my + 40); g.stroke(); }); g.beginPath(); g.moveTo(mx - 50, yE + dn * .28); g.lineTo(mx + 50, yE + dn * .28); g.stroke(); }
    g.restore(); p(); outline(g, 6); g.restore();
  }

  function eyes(g, cx, ey, w, s) {
    if (s.muka) return eyesP(g, cx, ey, w, s);
    const dx = .2 * w, lk = (s.look || 0) * 5;
    const E = s.expr;
    if (s.blink && E !== 'shock') { g.lineWidth = 7; g.strokeStyle = INK; [-1, 1].forEach(k => { g.beginPath(); g.moveTo(cx + k * dx - 20, ey + 2); g.quadraticCurveTo(cx + k * dx, ey + 9, cx + k * dx + 20, ey + 2); g.stroke(); }); return; }
    if (E === 'tawa') { g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = 'round'; [-1, 1].forEach(k => { const ex = cx + k * dx; g.beginPath(); g.moveTo(ex - 19, ey + 6); g.quadraticCurveTo(ex, ey - 12, ex + 19, ey + 6); g.stroke(); }); return; }
    if (E === 'tangis') { [-1, 1].forEach(k => { const ex = cx + k * dx; g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - 19, ey - 2 + k * 3); g.quadraticCurveTo(ex, ey + 10, ex + 19, ey - 2 - k * 3); g.stroke();
        g.beginPath(); g.moveTo(ex + k * 8, ey + 12); g.quadraticCurveTo(ex + k * 8 + 8, ey + 30, ex + k * 8, ey + 36); g.quadraticCurveTo(ex + k * 8 - 8, ey + 30, ex + k * 8, ey + 12); g.closePath(); g.fillStyle = '#8fd0ee'; g.fill(); outline(g, 3.5); }); return; }
    if (E === 'sakit') { g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = 'round'; g.lineJoin = 'round'; [-1, 1].forEach(k => { const ex = cx + k * dx; g.beginPath(); g.moveTo(ex + k * 17, ey - 9); g.lineTo(ex - k * 13, ey + 2); g.lineTo(ex + k * 17, ey + 12); g.stroke(); }); return; }
    if (E === 'takut') { [-1, 1].forEach(k => { g.beginPath(); g.arc(cx + k * dx, ey, 16, 0, 7); g.fillStyle = '#fff'; g.fill(); outline(g, 5); g.beginPath(); g.arc(cx + k * dx + lk * .6, ey + 2, 3.2, 0, 7); g.fillStyle = INK; g.fill(); }); return; }
    if (E === 'shock') {
      [-1, 1].forEach(k => { g.beginPath(); g.arc(cx + k * dx, ey, 17, 0, 7); g.fillStyle = '#fff'; g.fill(); outline(g, 5);
        g.beginPath(); g.arc(cx + k * dx + lk * .6, ey + 1, 4.5, 0, 7); g.fillStyle = INK; g.fill(); }); return;
    }
    if (E === 'dizzy') { g.lineWidth = 5; g.strokeStyle = INK; [-1, 1].forEach(k => { g.beginPath(); for (let a = 0; a < 12; a += .3) { const r = a * 1.4; g.lineTo(cx + k * dx + Math.cos(a) * r, ey + Math.sin(a) * r); } g.stroke(); }); return; }
    // lid: how far the upper lid comes down (0 open .. 1 closed) and its tilt (+ = outer corner lower)
    const lid = { neutral: .25, smirk: .5, grin: .3, deadpan: .62, worried: .2, stern: .45, wink: .45, sad: .45, tegang: .5, teriak: .42 }[E] ?? .3;
    const tilt = { smirk: -3, deadpan: 0, worried: 7, stern: -8, sad: 8, tegang: -9, teriak: -10 }[E] ?? 0;
    [-1, 1].forEach(k => {
      const ex = cx + k * dx;
      if (E === 'wink' && k > 0) { g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex - 18, ey + 4); g.quadraticCurveTo(ex, ey - 8, ex + 18, ey + 4); g.stroke(); return; }
      g.beginPath(); g.arc(ex + lk, ey + 3, 7.5, 0, 7); g.fillStyle = INK; g.fill();
      const ly = ey - 12 + lid * 16;
      // cover the pupil above the lid with skin, then the lid line
      g.beginPath(); g.moveTo(ex - 24, ly - 30); g.lineTo(ex + 24, ly - 30); g.lineTo(ex + 24, ly + k * tilt * .5); g.quadraticCurveTo(ex, ly - 3, ex - 24, ly - k * tilt * .5); g.closePath();
      if (s._tr) { g.globalCompositeOperation = 'destination-out'; g.fill(); g.globalCompositeOperation = 'source-over'; } else { g.fillStyle = k < 0 ? SKIN : SKIN_SH; g.fill(); }   // _tr: wajah di kanvas transparan (kepala 3D halus) → bagian atas pupil dihapus, bukan ditambal warna kulit
      g.beginPath(); g.moveTo(ex - 22, ly - k * tilt * .5); g.quadraticCurveTo(ex, ly - 4, ex + 22, ly + k * tilt * .5);
      g.lineWidth = 6.5; g.strokeStyle = INK; g.stroke();
    });
  }

  function brows(g, cx, by, w, s) {
    if (s.muka) return browsP(g, cx, by, w, s);
    const dx = .2 * w;
    // [inner y offset, outer y offset]
    const B = { neutral: [0, 0], smirk: [4, -6], grin: [-4, -6], deadpan: [3, 3], shock: [-16, -12], worried: [-12, 4], stern: [10, -6], wink: [-2, -8], sad: [-8, 6], dizzy: [-6, -6],
      tegang: [11, -5], teriak: [13, -8], tawa: [-6, -10], tangis: [-13, 7], sakit: [10, -1], takut: [-15, 3] }[s.expr] || [0, 0];
    g.lineCap = 'round';
    [-1, 1].forEach(k => {
      const ex = cx + k * dx; const asym = (s.expr === 'smirk' && k > 0) ? -6 : 0;
      g.beginPath(); g.moveTo(ex - k * 17, by + B[0] + asym); g.lineTo(ex + k * 19, by + B[1] + asym);
      if (s._browC) { g.lineWidth = 13; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = s._browC; g.stroke(); }
      else { g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); }
    });
  }

  function mouth(g, mx, my, s) {
    if (s.muka) return mouthP(g, mx, my, s);
    const dark = '#2a161b', tongue = '#c9605d';
    let E = s.expr; const talk = s.talk || 0;
    const toothy = (path) => { g.save(); path(); g.fillStyle = dark; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 60, my - 40, 120, 40 + 0); g.restore(); };
    // ekspresi aksi punya mulut sendiri (tidak ikut bentuk bicara)
    if (E === 'tegang' || E === 'sakit') {   // gigi terkatup
      const p = () => { g.beginPath(); g.moveTo(mx - 26, my - 7); g.quadraticCurveTo(mx + 1, my - 11, mx + 28, my - 7); g.quadraticCurveTo(mx + 32, my + 3, mx + 26, my + 11); g.quadraticCurveTo(mx + 1, my + 7, mx - 24, my + 11); g.quadraticCurveTo(mx - 30, my + 3, mx - 26, my - 7); g.closePath(); };
      g.save(); p(); g.fillStyle = '#fff'; g.fill(); g.clip(); g.strokeStyle = INK; g.lineWidth = 3; [-14, -1, 12].forEach(o => { g.beginPath(); g.moveTo(mx + o, my - 12); g.lineTo(mx + o, my + 12); g.stroke(); }); g.beginPath(); g.moveTo(mx - 30, my + 1); g.lineTo(mx + 32, my + 1); g.stroke(); g.restore();
      p(); outline(g, 6); return; }
    if (E === 'teriak' || E === 'tawa') {   // mulut terbuka lebar: gigi atas + lidah
      const d = E === 'tawa' ? 30 : 36, wd = E === 'tawa' ? 36 : 27;
      const p = () => { g.beginPath(); g.moveTo(mx - wd, my - 10); g.quadraticCurveTo(mx + 2, my - (E === 'tawa' ? 4 : 16), mx + wd + 2, my - 12); g.bezierCurveTo(mx + wd - 2, my + d, mx - wd + 4, my + d + 2, mx - wd, my - 10); g.closePath(); };
      g.save(); p(); g.fillStyle = dark; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 44, my - 24, 90, 19); g.fillStyle = tongue; g.beginPath(); g.ellipse(mx + 1, my + d - 6, 19, 10, 0, 0, 7); g.fill(); g.restore();
      p(); outline(g, 6); return; }
    if (E === 'tangis') {   // meratap: mulut terbuka melengkung ke bawah
      const p = () => { g.beginPath(); g.moveTo(mx - 26, my + 14); g.quadraticCurveTo(mx + 1, my - 18, mx + 28, my + 14); g.quadraticCurveTo(mx + 1, my + 4, mx - 26, my + 14); g.closePath(); };
      g.save(); p(); g.fillStyle = dark; g.fill(); g.restore(); p(); outline(g, 6); return; }
    if (E === 'takut') { g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx - 22, my + 4); for (let i = 0; i < 4; i++) g.quadraticCurveTo(mx - 16 + i * 11, my + (i % 2 ? -5 : 11), mx - 11 + i * 11, my + 4); g.stroke(); return; }
    if (talk > .15 && !['shock', 'dizzy'].includes(E)) {
      const o = 6 + talk * 16;
      const p = () => { g.beginPath(); g.moveTo(mx - 22, my - 4); g.quadraticCurveTo(mx + 2, my - 9, mx + 24, my - 5); g.quadraticCurveTo(mx + 22, my + o, mx + 1, my + o + 2); g.quadraticCurveTo(mx - 20, my + o, mx - 22, my - 4); g.closePath(); };
      g.save(); p(); g.fillStyle = dark; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 30, my - 12, 60, 10); g.fillStyle = tongue; g.beginPath(); g.ellipse(mx + 2, my + o + 2, 14, 7, 0, 0, 7); g.fill(); g.restore();
      p(); outline(g, 6); return;
    }
    if (E === 'grin') {
      const p = () => { g.beginPath(); g.moveTo(mx - 34, my - 8); g.quadraticCurveTo(mx + 2, my - 4, mx + 36, my - 14); g.bezierCurveTo(mx + 30, my + 22, mx - 22, my + 26, mx - 34, my - 8); g.closePath(); };
      g.save(); p(); g.fillStyle = dark; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 40, my - 20, 80, 16); g.fillStyle = tongue; g.beginPath(); g.ellipse(mx, my + 18, 18, 8, 0, 0, 7); g.fill(); g.restore();
      p(); outline(g, 6); return;
    }
    if (E === 'smirk' || E === 'wink') {
      const p = () => { g.beginPath(); g.moveTo(mx - 24, my + 2); g.quadraticCurveTo(mx + 6, my + 4, mx + 32, my - 12); g.quadraticCurveTo(mx + 22, my + 14, mx - 4, my + 12); g.quadraticCurveTo(mx - 18, my + 10, mx - 24, my + 2); g.closePath(); };
      g.save(); p(); g.fillStyle = dark; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 30, my - 16, 66, 18); g.restore();
      p(); outline(g, 6); return;
    }
    g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = 'round'; g.beginPath();
    if (E === 'shock') { g.beginPath(); g.ellipse(mx + 2, my + 6, 13, 17, 0, 0, 7); g.fillStyle = dark; g.fill(); outline(g, 6); return; }
    if (E === 'deadpan') { g.moveTo(mx - 20, my + 2); g.lineTo(mx + 22, my); }
    else if (E === 'stern') { g.moveTo(mx - 20, my + 4); g.quadraticCurveTo(mx, my - 4, mx + 22, my + 4); }
    else if (E === 'worried' || E === 'dizzy') { g.moveTo(mx - 22, my + 2); for (let i = 0; i < 4; i++) g.quadraticCurveTo(mx - 16 + i * 11, my + (i % 2 ? -7 : 9), mx - 11 + i * 11, my + 2); }
    else if (E === 'sad') { g.moveTo(mx - 20, my + 8); g.quadraticCurveTo(mx, my - 6, mx + 22, my + 8); }
    else { g.moveTo(mx - 20, my); g.quadraticCurveTo(mx + 2, my + 9, mx + 24, my - 3); }
    g.stroke();
  }

  function hat(g, L, cx, top, w, h, s) {
    const [c1, c2] = L.hatC || ['#000', '#000'];
    if (L.hat === 'turban') {   // wrapped cloth turban: stacked rolls
      for (let i = 0; i < 3; i++) { const p = () => { g.beginPath(); g.ellipse(cx, top + 30 - i * 22, (.62 - i * .1) * w, .2 * h, (i % 2 ? .08 : -.08), 0, 7); }; celFill(g, p, c1, c2, [cx - .7 * w, top - 40, cx + .6 * w, top + 60], .5); p(); outline(g, 6); }
      g.beginPath(); g.moveTo(cx - .5 * w, top + 36); g.quadraticCurveTo(cx, top + 50, cx + .5 * w, top + 30); g.lineWidth = 5; g.strokeStyle = c2; g.stroke();
    }
    if (L.hat === 'beret') {
      const p = () => { g.beginPath(); g.ellipse(cx - 12, top + 10, .64 * w, .2 * h, -.16, 0, 7); };
      celFill(g, p, c1, c2, [cx - .7 * w, top - 30, cx + .6 * w, top + 50], .55); p(); outline(g, 7);
      g.beginPath(); g.moveTo(cx - .55 * w, top + 34); g.quadraticCurveTo(cx, top + 48, cx + .5 * w, top + 22); g.lineWidth = 5; g.strokeStyle = c2; g.stroke();
      g.beginPath(); g.moveTo(cx - 6, top - 22); g.lineTo(cx - 2, top - 34); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
      if (L.badge) { g.beginPath(); g.ellipse(cx - 70, top + 14, 15, 18, -.2, 0, 7); g.fillStyle = '#e3bf55'; g.fill(); outline(g, 4); g.beginPath(); g.ellipse(cx - 70, top + 14, 7, 9, -.2, 0, 7); g.fillStyle = '#c0302f'; g.fill(); }
      if (L.stars) for (let i = 0; i < L.stars; i++) star(g, cx - 40 + i * 24, top + 12 - i * 2, 9.5);
    } else if (L.hat === 'peaked') {
      const p = () => { g.beginPath(); g.moveTo(cx - .62 * w, top + 34); g.quadraticCurveTo(cx - .7 * w, top - 30, cx + 4, top - 32); g.quadraticCurveTo(cx + .78 * w, top - 30, cx + .66 * w, top + 32); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .7 * w, top - 40, cx + .7 * w, top + 40]); p(); outline(g, 7);
      g.beginPath(); g.rect(cx - .6 * w, top + 20, 1.24 * w, 17); g.fillStyle = c2; g.fill(); outline(g, 5);
      g.beginPath(); g.moveTo(cx - .5 * w, top + 38); g.quadraticCurveTo(cx + 10, top + 64, cx + .74 * w, top + 38); g.lineTo(cx + .66 * w, top + 34); g.lineTo(cx - .48 * w, top + 34); g.closePath(); g.fillStyle = '#231c1d'; g.fill(); outline(g, 5);
    } else if (L.hat === 'tankhelmet') {
      const p = () => { g.beginPath(); g.moveTo(cx - .6 * w, top + .45 * h); g.quadraticCurveTo(cx - .66 * w, top - 26, cx + 4, top - 24); g.quadraticCurveTo(cx + .72 * w, top - 26, cx + .62 * w, top + .45 * h); g.quadraticCurveTo(cx + .5 * w, top + .2 * h, cx + 4, top + .18 * h); g.quadraticCurveTo(cx - .46 * w, top + .2 * h, cx - .6 * w, top + .45 * h); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .7 * w, top - 30, cx + .7 * w, top + .5 * h]); p(); outline(g, 7);
      g.strokeStyle = 'rgba(27,21,25,.55)'; g.lineWidth = 4;[-.28, 0, .28].forEach(o => { g.beginPath(); g.moveTo(cx + o * w, top - 18); g.lineTo(cx + o * w * .9, top + .17 * h); g.stroke(); });
    }
    else if (L.hat === 'm1') {
      const p = () => { g.beginPath(); g.moveTo(cx - .66 * w, top + .3 * h); g.quadraticCurveTo(cx - .66 * w, top - 34, cx + 4, top - 36); g.quadraticCurveTo(cx + .7 * w, top - 34, cx + .68 * w, top + .3 * h);
        g.quadraticCurveTo(cx + 4, top + .2 * h, cx - .66 * w, top + .3 * h); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .7 * w, top - 40, cx + .7 * w, top + .32 * h]); p(); outline(g, 7);
      g.beginPath(); g.moveTo(cx - .72 * w, top + .3 * h); g.quadraticCurveTo(cx + 4, top + .22 * h, cx + .74 * w, top + .3 * h); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = c2; g.stroke();
      g.beginPath(); g.moveTo(cx - .55 * w, top + .32 * h); g.quadraticCurveTo(cx - .62 * w, top + .7 * h, cx - .4 * w, top + .9 * h); g.lineWidth = 4; g.strokeStyle = '#5a4630'; g.stroke();
    } else if (L.hat === 'garrison') {
      const p = () => { g.beginPath(); g.moveTo(cx - .58 * w, top + 22); g.lineTo(cx - .42 * w, top - 16); g.quadraticCurveTo(cx + .1 * w, top - 30, cx + .5 * w, top - 10); g.lineTo(cx + .56 * w, top + 20); g.quadraticCurveTo(cx, top + 8, cx - .58 * w, top + 22); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .6 * w, top - 30, cx + .6 * w, top + 24]); p(); outline(g, 6);
      g.beginPath(); g.moveTo(cx - .45 * w, top - 8); g.quadraticCurveTo(cx, top - 22, cx + .48 * w, top - 4); g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.5)'; g.stroke();
    } else if (L.hat === 'fieldcap') {
      const p = () => { g.beginPath(); g.moveTo(cx - .6 * w, top + 30); g.quadraticCurveTo(cx - .62 * w, top - 22, cx + 2, top - 24); g.quadraticCurveTo(cx + .66 * w, top - 22, cx + .62 * w, top + 30); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .65 * w, top - 30, cx + .65 * w, top + 34]); p(); outline(g, 6);
      g.beginPath(); g.moveTo(cx - .44 * w, top + 30); g.quadraticCurveTo(cx + .1 * w, top + 52, cx + .7 * w, top + 30); g.lineTo(cx + .6 * w, top + 26); g.lineTo(cx - .4 * w, top + 26); g.closePath(); g.fillStyle = c2; g.fill(); outline(g, 5);
    }
    else if (L.hat === 'widebrim' || L.hat === 'cavalier') {
      g.beginPath(); g.ellipse(cx + 2, top + 24, 1.05 * w, 22, -.05, 0, 7); g.fillStyle = c2; g.fill(); outline(g, 6);
      const tall = L.hat === 'widebrim' ? 70 : 34;
      const p = () => { g.beginPath(); g.moveTo(cx - .48 * w, top + 22); g.lineTo(cx - .42 * w, top - tall); g.quadraticCurveTo(cx, top - tall - 12, cx + .42 * w, top - tall); g.lineTo(cx + .48 * w, top + 22); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .5 * w, top - tall - 14, cx + .5 * w, top + 24]); p(); outline(g, 6);
      g.beginPath(); g.rect(cx - .47 * w, top + 2, .94 * w, 14); g.fillStyle = L.hat === 'widebrim' ? '#c9a44f' : '#6b4a2e'; g.fill();
      if (L.hat === 'cavalier') { g.beginPath(); g.moveTo(cx + .4 * w, top + 4); g.bezierCurveTo(cx + .9 * w, top - 60, cx + .2 * w, top - 90, cx - .3 * w, top - 50); g.bezierCurveTo(cx + .1 * w, top - 50, cx + .3 * w, top - 30, cx + .4 * w, top + 4); g.fillStyle = '#f2ece1'; g.fill(); outline(g, 4); }
    } else if (L.hat === 'slouch') {
      g.beginPath(); g.moveTo(cx - .95 * w, top + 26); g.quadraticCurveTo(cx, top + 44, cx + .7 * w, top + 22); g.lineTo(cx + .78 * w, top - 30); g.quadraticCurveTo(cx + .82 * w, top - 44, cx + .66 * w, top - 10); g.lineTo(cx + .5 * w, top + 12); g.closePath(); g.fillStyle = c2; g.fill(); outline(g, 6);
      const p = () => { g.beginPath(); g.moveTo(cx - .55 * w, top + 22); g.quadraticCurveTo(cx - .56 * w, top - 36, cx, top - 36); g.quadraticCurveTo(cx + .56 * w, top - 36, cx + .52 * w, top + 22); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .58 * w, top - 38, cx + .58 * w, top + 24]); p(); outline(g, 6);
      g.beginPath(); g.rect(cx - .54 * w, top + 4, 1.06 * w, 14); g.fillStyle = '#3a2e22'; g.fill();
      g.beginPath(); g.arc(cx + .62 * w, top - 4, 12, 0, 7); g.fillStyle = '#c9a44f'; g.fill(); outline(g, 3);
    } else if (L.hat === 'fedora') {
      g.beginPath(); g.ellipse(cx + 2, top + 24, .9 * w, 18, -.04, 0, 7); g.fillStyle = c2; g.fill(); outline(g, 6);
      const p = () => { g.beginPath(); g.moveTo(cx - .5 * w, top + 24); g.quadraticCurveTo(cx - .54 * w, top - 34, cx - .1 * w, top - 30); g.quadraticCurveTo(cx, top - 14, cx + .1 * w, top - 30); g.quadraticCurveTo(cx + .54 * w, top - 34, cx + .5 * w, top + 24); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .55 * w, top - 36, cx + .55 * w, top + 26]); p(); outline(g, 6);
      g.beginPath(); g.rect(cx - .5 * w, top + 6, w, 14); g.fillStyle = '#1b1519'; g.fill();
    } else if (L.hat === 'pith') {
      g.beginPath(); g.ellipse(cx + 2, top + 30, .92 * w, 20, 0, 0, 7); g.fillStyle = c2; g.fill(); outline(g, 6);
      const p = () => { g.beginPath(); g.moveTo(cx - .62 * w, top + 30); g.quadraticCurveTo(cx - .64 * w, top - 40, cx + 2, top - 42); g.quadraticCurveTo(cx + .66 * w, top - 40, cx + .64 * w, top + 30); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .66 * w, top - 44, cx + .66 * w, top + 32]); p(); outline(g, 6);
      g.beginPath(); g.arc(cx + 2, top - 40, 9, 0, 7); g.fillStyle = c2; g.fill(); outline(g, 3);
      g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.35)'; g.beginPath(); g.moveTo(cx - .58 * w, top + 8); g.quadraticCurveTo(cx, top + 18, cx + .6 * w, top + 8); g.stroke();
    } else if (L.hat === 'flighthelmet') {
      const p = () => { g.beginPath(); g.moveTo(cx - .64 * w, top + .5 * h); g.quadraticCurveTo(cx - .7 * w, top - 30, cx + 2, top - 30); g.quadraticCurveTo(cx + .72 * w, top - 30, cx + .64 * w, top + .5 * h); g.lineTo(cx + .5 * w, top + .5 * h); g.quadraticCurveTo(cx, top + .12 * h, cx - .5 * w, top + .5 * h); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .7 * w, top - 32, cx + .7 * w, top + .5 * h]); p(); outline(g, 7);
      g.beginPath(); g.moveTo(cx - .5 * w, top + 4); g.quadraticCurveTo(cx, top - 14, cx + .52 * w, top + 4); g.lineTo(cx + .5 * w, top + 26); g.quadraticCurveTo(cx, top + 10, cx - .48 * w, top + 26); g.closePath(); g.fillStyle = '#3c3f46'; g.fill(); outline(g, 5);
    } else if (L.hat === 'sunhat') {
      g.beginPath(); g.ellipse(cx, top + 22, .95 * w, 22, 0, 0, 7); g.fillStyle = c1; g.fill(); outline(g, 6);
      const p = () => { g.beginPath(); g.moveTo(cx - .5 * w, top + 22); g.quadraticCurveTo(cx - .52 * w, top - 30, cx, top - 32); g.quadraticCurveTo(cx + .52 * w, top - 30, cx + .5 * w, top + 22); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .55 * w, top - 34, cx + .55 * w, top + 24]); p(); outline(g, 6);
      g.beginPath(); g.rect(cx - .5 * w, top + 2, w, 14); g.fillStyle = '#b3262c'; g.fill(); outline(g, 4);
    } else if (L.hat === 'cloche') {
      const p = () => { g.beginPath(); g.moveTo(cx - .66 * w, top + .32 * h); g.quadraticCurveTo(cx - .7 * w, top - 34, cx, top - 34); g.quadraticCurveTo(cx + .7 * w, top - 34, cx + .66 * w, top + .32 * h); g.quadraticCurveTo(cx, top + .14 * h, cx - .66 * w, top + .32 * h); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .7 * w, top - 36, cx + .7 * w, top + .34 * h]); p(); outline(g, 6);
      g.beginPath(); g.moveTo(cx - .62 * w, top + .18 * h); g.quadraticCurveTo(cx, top + .05 * h, cx + .64 * w, top + .18 * h); g.lineWidth = 10; g.strokeStyle = '#f2ece1'; g.stroke();
      g.beginPath(); g.arc(cx + .42 * w, top + .1 * h, 14, 0, 7); g.fillStyle = '#f2c94c'; g.fill(); outline(g, 4);
    } else if (L.hat === 'flatcap') {
      const p = () => { g.beginPath(); g.moveTo(cx - .62 * w, top + 26); g.quadraticCurveTo(cx - .6 * w, top - 24, cx + 10, top - 24); g.quadraticCurveTo(cx + .74 * w, top - 18, cx + .86 * w, top + 30); g.quadraticCurveTo(cx + .2 * w, top + 22, cx - .62 * w, top + 26); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .65 * w, top - 26, cx + .9 * w, top + 32]); p(); outline(g, 6);
      g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.4)'; g.beginPath(); g.moveTo(cx - .3 * w, top - 14); g.quadraticCurveTo(cx + .2 * w, top + 6, cx + .7 * w, top + 20); g.stroke();
    } else if (L.hat === 'whitecap') {
      const p = () => { g.beginPath(); g.moveTo(cx - .7 * w, top + 22); g.quadraticCurveTo(cx - .74 * w, top - 30, cx + 4, top - 30); g.quadraticCurveTo(cx + .8 * w, top - 30, cx + .72 * w, top + 22); g.closePath(); };
      celFill(g, p, c1, c2, [cx - .75 * w, top - 32, cx + .8 * w, top + 24]); p(); outline(g, 7);
      g.beginPath(); g.rect(cx - .62 * w, top + 14, 1.26 * w, 22); g.fillStyle = '#1b1d23'; g.fill(); outline(g, 5);
      g.beginPath(); g.moveTo(cx - .5 * w, top + 38); g.quadraticCurveTo(cx + 10, top + 62, cx + .74 * w, top + 38); g.lineTo(cx + .66 * w, top + 34); g.lineTo(cx - .48 * w, top + 34); g.closePath(); g.fillStyle = '#141414'; g.fill(); outline(g, 5);
      g.beginPath(); g.ellipse(cx + 4, top + 24, 16, 10, 0, 0, 7); g.fillStyle = '#e3bf55'; g.fill(); outline(g, 3);
    }
    if (L.headphones) { [-1, 1].forEach(k => { g.beginPath(); g.ellipse(cx + k * .56 * w, top + .45 * h, 20, 30, 0, 0, 7); g.fillStyle = '#2b2628'; g.fill(); outline(g, 5); });
      g.beginPath(); g.moveTo(cx - .56 * w, top + .3 * h); g.quadraticCurveTo(cx, top - 60, cx + .56 * w, top + .3 * h); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#4a4245'; g.stroke(); }
    if (L.goggles) {
      [-1, 1].forEach(k => { g.beginPath(); g.arc(cx + k * .2 * w, top + 4, 20, 0, 7); g.fillStyle = '#d6aa4e'; g.fill(); outline(g, 5); g.beginPath(); g.arc(cx + k * .2 * w, top + 4, 12, 0, 7); g.fillStyle = '#8fc0d9'; g.fill(); g.beginPath(); g.arc(cx + k * .2 * w - 4, top, 4, 0, 7); g.fillStyle = '#fff'; g.fill(); });
      g.beginPath(); g.moveTo(cx - .2 * w + 20, top + 4); g.lineTo(cx + .2 * w - 20, top + 4); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    }
  }

  function star(g, x, y, r) {
    g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath();
    g.fillStyle = '#f2c94c'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  }

  function glasses(g, cx, ey, w, rim) {
    const dx = .2 * w;
    [-1, 1].forEach(k => { g.beginPath(); g.arc(cx + k * dx, ey + 1, 22, 0, 7); g.fillStyle = 'rgba(200,225,235,.18)'; g.fill(); g.lineWidth = rim ? 8 : 5; g.strokeStyle = INK; g.stroke(); if (rim) { g.lineWidth = 3.5; g.strokeStyle = rim; g.stroke(); }
      g.beginPath(); g.arc(cx + k * dx, ey + 1, 15, 3.6, 4.3); g.lineWidth = 3.5; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke(); });
    g.beginPath(); g.moveTo(cx - dx + 22, ey - 2); g.quadraticCurveTo(cx, ey - 9, cx + dx - 22, ey - 2); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  }

  function arm(g, L, side, sx, sy, ang, bend, hand, shade) {
    const k = side;  // -1 left (screen), +1 right
    const a1 = ang, l1 = 104, l2 = 100;
    const ex = sx + Math.sin(a1) * l1 * k, ey = sy + Math.cos(a1) * l1;
    const a2 = a1 + bend;
    const hx = ex + Math.sin(a2) * l2 * k, hy = ey + Math.cos(a2) * l2;
    const col = shade ? L.coat[1] : L.coat[0];
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.lineTo(hx, hy);
    g.strokeStyle = INK; g.lineWidth = 46; g.stroke();
    g.strokeStyle = col; g.lineWidth = 33; g.stroke();
    // cuff
    const cx = ex + (hx - ex) * .86, cy = ey + (hy - ey) * .86;
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(hx, hy); g.strokeStyle = INK; g.lineWidth = 40; g.stroke(); g.strokeStyle = L.coat[1]; g.lineWidth = 28; g.stroke();
    // glove
    const gx = hx + Math.sin(a2) * 14 * k, gy = hy + Math.cos(a2) * 14;
    g.fillStyle = '#211a1d';
    g.beginPath(); g.ellipse(gx, gy, 19, 22, -a2 * k, 0, 7); g.fill();
    g.beginPath(); g.ellipse(gx - 13 * k, gy - 4, 8, 11, -a2 * k + .6 * k, 0, 7); g.fill();     // thumb
    if (hand === 'point') { g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.sin(a2) * 40 * k, gy + Math.cos(a2) * 40); g.lineWidth = 13; g.strokeStyle = '#211a1d'; g.stroke(); }
    if (hand === 'baton') { const bx = Math.cos(a2) * k, by = -Math.sin(a2); g.beginPath(); g.moveTo(gx - bx * 44, gy - by * 44); g.lineTo(gx + bx * 40, gy + by * 40); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#6b3f26'; g.stroke();
      [[-44, '#d8b25a'], [40, '#d8b25a']].forEach(([o, c]) => { g.beginPath(); g.arc(gx + bx * o, gy + by * o, 7, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); });
      g.beginPath(); g.ellipse(gx, gy, 19, 22, -a2 * k, 0, 7); g.fillStyle = '#211a1d'; g.fill(); }
    if (hand === 'camera') { g.save(); g.translate(gx, gy - 10); g.beginPath(); g.roundRect(-38, -30, 76, 50, 8); g.fillStyle = '#2b2628'; g.fill(); outline(g, 5); g.beginPath(); g.arc(4, -4, 16, 0, 7); g.fillStyle = '#7fb0c9'; g.fill(); outline(g, 4);
      g.beginPath(); g.arc(-22, -38, 14, 0, 7); g.arc(22, -38, 14, 0, 7); g.fillStyle = '#3a3436'; g.fill(); outline(g, 4); g.restore(); }
    if (hand === 'brush') { const bx = Math.sin(a2) * k, by = Math.cos(a2); g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + bx * 48, gy + by * 48); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = '#b8864a'; g.stroke();
      g.beginPath(); g.ellipse(gx + bx * 54, gy + by * 54, 6, 9, -a2 * k, 0, 7); g.fillStyle = '#d94a3a'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(gx, gy, 19, 22, -a2 * k, 0, 7); g.fillStyle = '#211a1d'; g.fill(); }
    if (hand === 'open') { for (let i = -1; i <= 1; i++) { const a = a2 + i * .35; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.sin(a) * 30 * k, gy + Math.cos(a) * 30); g.lineWidth = 11; g.strokeStyle = '#211a1d'; g.stroke(); } }
    g.beginPath(); g.ellipse(gx - 6 * k, gy - 8, 5, 3.5, 0, 0, 7); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill();
  }

  function drawChar(g, look, s = {}) {
    const L = typeof look === 'string' ? LOOKS[look] : look;
    const cx = 280, bob = s.bob || 0, br = s.breath || 0;
    const hw = 168, hh = 190, top = 40 + bob;
    const shY = top + hh + 26, hem = L.coatLen + bob * .6;
    const step = s.step || 0, wind = s.wind || 0;
    const P = n => !s.part || s.part === n;
    if (P('legs')) {
    // legs (stick) + boots
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 10;
    [[-1, step], [1, -step]].forEach(([k, o]) => {
      const fx = cx + k * 30 + o * 26;
      g.beginPath(); g.moveTo(cx + k * 24, hem - 12); g.lineTo(fx, 788); g.stroke();
      const bt = () => { g.beginPath(); g.moveTo(fx - 22, 780); g.lineTo(fx + 12, 778); g.quadraticCurveTo(fx + 40, 790, fx + 40, 812); g.lineTo(fx - 24, 814); g.closePath(); };
      bt(); g.fillStyle = L.boots[0]; g.fill(); outline(g, 6);
      g.beginPath(); g.rect(fx - 26, 810, 70, 10); g.fillStyle = L.boots[1]; g.fill(); outline(g, 5);
      g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(fx - 8 + i * 7, 782 + i * 3); g.lineTo(fx + 2 + i * 7, 790 + i * 3); g.stroke(); }
      g.strokeStyle = INK; g.lineWidth = 10;
    });
    }
    if (P('body')) {
    // coat
    const coat = () => {
      g.beginPath(); g.moveTo(cx - 64, shY); g.quadraticCurveTo(cx - 84, shY + 10, cx - 82, shY + 70);
      g.lineTo(cx - 86 - (L.coatLen > 600 ? 14 : 0), hem); g.quadraticCurveTo(cx, hem + 12, cx + 88 + (L.coatLen > 600 ? 14 : 0), hem);
      g.lineTo(cx + 84, shY + 70); g.quadraticCurveTo(cx + 86, shY + 10, cx + 66, shY); g.quadraticCurveTo(cx, shY - 14 - br, cx - 64, shY); g.closePath();
    };
    celFill(g, coat, L.coat[0], L.coat[1], [cx - 100, shY - 20, cx + 100, hem + 10]); coat(); outline(g, 7);
    // placket / buttons / pockets / belt
    g.lineWidth = 4; g.strokeStyle = 'rgba(27,21,25,.6)'; g.beginPath(); g.moveTo(cx + 4, shY + 8); g.lineTo(cx + 6, hem - 4); g.stroke();
    if (L.buttons) { g.fillStyle = L.buttons; for (let i = 0; i < 5; i++) { const y = shY + 30 + i * ((hem - shY - 60) / 4); [-14, 22].forEach(o => { g.beginPath(); g.arc(cx + o, y, 5, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); }); } }
    if (L.pockets) [-1, 1].forEach(k => { const px = cx + k * 40 - 22, py = shY + 52; g.beginPath(); g.rect(px, py, 44, 40); g.lineWidth = 4; g.strokeStyle = 'rgba(27,21,25,.55)'; g.stroke(); g.beginPath(); g.moveTo(px - 2, py); g.lineTo(px + 46, py); g.lineTo(px + 40, py + 12); g.lineTo(px + 4, py + 12); g.closePath(); g.fillStyle = k < 0 ? L.coat[0] : L.coat[1]; g.fill(); g.stroke(); });
    if (L.ruff) { for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.beginPath(); g.ellipse(cx + 2 + Math.cos(a) * 60, shY - 6 + Math.sin(a) * 16, 18, 12, a, 0, 7); g.fillStyle = '#f7f4ee'; g.fill(); outline(g, 3); } }
    if (L.tie) { g.beginPath(); g.moveTo(cx - 6, shY + 8); g.lineTo(cx + 14, shY + 8); g.lineTo(cx + 18 + wind * 5, shY + 120); g.lineTo(cx + 4 + wind * 7, shY + 140); g.lineTo(cx - 10 + wind * 5, shY + 120); g.closePath(); g.fillStyle = L.tie; g.fill(); outline(g, 4); }
    if (L.stripes) { g.save(); coat(); g.clip(); g.fillStyle = L.stripes; for (let y = shY + 6; y < hem; y += 26) g.fillRect(cx - 120, y, 240, 10); g.restore(); coat(); outline(g, 7); }
    if (L.paint) [['#d94a3a', -30, 90], ['#3a7fd2', 40, 140], ['#f2c230', -10, 200], ['#3aa05a', 50, 60]].forEach(([c, ox, oy]) => { g.beginPath(); g.ellipse(cx + ox, shY + oy, 9, 6, ox, 0, 7); g.fillStyle = c; g.fill(); });
    if (L.belt) { const by = shY + 158; g.beginPath(); g.rect(cx - 84, by, 170, 18); g.fillStyle = L.belt; g.fill(); outline(g, 5); g.beginPath(); g.rect(cx - 10, by - 2, 22, 22); g.fillStyle = '#c9a44f'; g.fill(); outline(g, 4); }
    if (L.crossStrap) { g.beginPath(); g.moveTo(cx - 60, shY + 4); g.lineTo(cx + 70, shY + 160); g.lineWidth = 13; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = L.strap; g.stroke(); }
    if (L.strap) { // satchel strap (host): right shoulder → left hip, bag on left hip
      if (!L.crossStrap) { g.beginPath(); g.moveTo(cx + 58, shY + 2); g.lineTo(cx - 70, shY + 196); g.lineWidth = 15; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = L.strap; g.stroke(); }
      if (L.bag) { const bx = cx - 112, byy = shY + 180; g.beginPath(); g.roundRect(bx, byy, 70, 58, 10); g.fillStyle = L.strap; g.fill(); outline(g, 6); g.beginPath(); g.roundRect(bx - 2, byy - 2, 74, 24, 8); g.fillStyle = '#7d5a3a'; g.fill(); outline(g, 5); g.beginPath(); g.rect(bx + 30, byy + 18, 10, 12); g.fillStyle = '#c9a44f'; g.fill(); outline(g, 3); }
    }
    // chest decorations (host): ribbon rack, gold aiguillette, binoculars
    if (L.ribbons) { const rx = cx + 22, ry = shY + 44; L.ribbons.forEach((c, i) => { const x = rx + (i % 3) * 18, y = ry + Math.floor(i / 3) * 11; g.fillStyle = c; g.fillRect(x, y, 17, 10); g.lineWidth = 2; g.strokeStyle = INK; g.strokeRect(x, y, 17, 10); }); }
    if (L.aiguillette) { g.lineCap = 'round'; [[shY + 4, shY + 70, 6], [shY + 8, shY + 92, 5]].forEach(([y0, y1, w]) => { g.beginPath(); g.moveTo(cx + 66, y0); g.bezierCurveTo(cx + 70, y1, cx + 30, y1 + 4, cx + 16, y0 + 30);
      g.lineWidth = w + 4; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = L.aiguillette; g.stroke(); }); g.beginPath(); g.arc(cx + 18, shY + 34, 6, 0, 7); g.fillStyle = L.aiguillette; g.fill(); outline(g, 3); }
    // scarf: wrap + long hanging tail with knit stripes and fringe
    if (L.scarf) {
      const [s1, s2] = L.scarf;
      const tail = () => { g.beginPath(); g.moveTo(cx - 40, shY - 4); g.quadraticCurveTo(cx - 52 + wind * 10, shY + 90, cx - 46 + wind * 22, shY + 220); g.lineTo(cx - 6 + wind * 24, shY + 222); g.quadraticCurveTo(cx - 10 + wind * 10, shY + 90, cx - 2, shY - 4); g.closePath(); };
      g.save(); tail(); g.fillStyle = s1; g.fill(); g.clip();
      if (L.scarfTip) { g.fillStyle = s2; g.fillRect(cx - 24 + wind * 12, shY - 10, 40, 240); g.fillStyle = L.scarfTip; g.fillRect(cx - 90, shY + 176, 160, 12); g.fillRect(cx - 90, shY + 196, 160, 12); }
      else { g.fillStyle = s2; for (let y = shY + 20; y < shY + 230; y += 34) g.fillRect(cx - 80, y, 120, 12); }
      g.restore(); tail(); outline(g, 6);
      g.lineWidth = 4; g.strokeStyle = L.scarfTip || s2; for (let i = 0; i < 6; i++) { const fx = cx - 44 + i * 7 + wind * 24; g.beginPath(); g.moveTo(fx, shY + 222); g.lineTo(fx + wind * 4, shY + 238); g.stroke(); }
      const wrap = () => { g.beginPath(); g.ellipse(cx + 2, shY - 8, 70, 26, 0, 0, 7); };
      celFill(g, wrap, s1, s2, [cx - 70, shY - 34, cx + 72, shY + 18]); wrap(); outline(g, 7);
      g.lineWidth = 3.5; g.strokeStyle = 'rgba(27,21,25,.35)'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * 18, shY - 28); g.quadraticCurveTo(cx + i * 18 + 6, shY - 8, cx + i * 18, shY + 14); g.stroke(); }
    } else { // collar
      g.beginPath(); g.moveTo(cx - 46, shY - 8); g.lineTo(cx + 4, shY + 34); g.lineTo(cx + 50, shY - 8); g.lineTo(cx + 34, shY - 16); g.lineTo(cx + 4, shY + 6); g.lineTo(cx - 30, shY - 16); g.closePath(); g.fillStyle = L.coat[1]; g.fill(); outline(g, 5);
    }
    }
    const aL = s.armL || [.12, .1], aR = s.armR || [.12, .1];
    if (P('armL')) arm(g, L, -1, cx - 66, shY + 18, aL[0], aL[1], s.handL || 'mitt', false);
    if (P('armR')) arm(g, L, 1, cx + 68, shY + 18, aR[0], aR[1], s.handR || 'mitt', true);
    if (P('body')) {
    if (L.epaulettes) [-1, 1].forEach(k => { const ex = cx + k * 68, ey = shY + 6;
      g.save(); g.translate(ex, ey); g.rotate(k * .32); g.beginPath(); g.roundRect(-30, -11, 60, 22, 9); g.fillStyle = L.epaulettes; g.fill(); outline(g, 5);
      g.lineWidth = 3; g.strokeStyle = '#b48d2c'; for (let i = -24; i <= 24; i += 6) { g.beginPath(); g.moveTo(i, 10); g.lineTo(i + k * 1.5, 22); g.stroke(); }
      g.lineWidth = 1.5; g.strokeStyle = INK; for (let i = -24; i <= 24; i += 12) { g.beginPath(); g.moveTo(i, 10); g.lineTo(i, 22); g.stroke(); } g.restore();
      if (L.stars) for (let i = 0; i < L.stars; i++) star(g, ex + k * (-14 + i * 12) * .95, ey - 2 + k * (-14 + i * 12) * .3, 5.5); });
    if (L.binoculars) { const by = shY + 104, bx = cx - 2;
      g.beginPath(); g.moveTo(bx - 26, by - 4); g.lineTo(cx - 30, shY - 6); g.moveTo(bx + 26, by - 4); g.lineTo(cx + 34, shY - 6); g.lineWidth = 5; g.strokeStyle = '#3a2a22'; g.stroke();
      [-1, 1].forEach(k => { g.beginPath(); g.roundRect(bx + k * 17 - 15, by - 8, 30, 50, 9); g.fillStyle = '#2b2628'; g.fill(); outline(g, 5); g.beginPath(); g.roundRect(bx + k * 17 - 13, by + 6, 26, 14, 4); g.fillStyle = '#4a4245'; g.fill();
        g.beginPath(); g.ellipse(bx + k * 17, by + 40, 12, 5, 0, 0, 7); g.fillStyle = '#7fb0c9'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); });
      g.beginPath(); g.rect(bx - 5, by, 10, 16); g.fillStyle = '#c9a13a'; g.fill(); outline(g, 3); }
    }
    if (P('head')) {
    // head + face
    const SB = n => !s.sub || s.sub.includes(n);
    if (SB('base')) head(g, cx, top, hw, hh);
    if (SB('face')) {
    const ey = top + .53 * hh;
    eyes(g, cx, ey, hw, s);
    if (L.glasses && s.expr !== 'shock') glasses(g, cx, ey, hw, typeof L.glasses === 'string' ? L.glasses : null);
    if (L.headMirror) { g.save(); g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(cx - hw * .9, ey - 58); g.quadraticCurveTo(cx, ey - 92, cx + hw * .9, ey - 58); g.stroke(); g.beginPath(); g.arc(cx + 18, ey - 74, 26, 0, 7); g.fillStyle = '#dfe6ea'; g.fill(); outline(g, 6); g.beginPath(); g.arc(cx + 18, ey - 74, 8, 0, 7); g.fillStyle = '#1b1519'; g.fill(); g.beginPath(); g.arc(cx + 8, ey - 84, 6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.restore(); }
    brows(g, cx, top + .36 * hh, hw, L.browC ? { ...s, _browC: L.browC } : s);
    if (L.old) { g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.45)'; [-1, 1].forEach(k => { g.beginPath(); g.moveTo(cx + k * .44 * hw, top + .5 * hh); g.quadraticCurveTo(cx + k * .47 * hw, top + .56 * hh, cx + k * .43 * hw, top + .6 * hh); g.stroke(); });
      g.beginPath(); g.moveTo(cx - 26, top + .27 * hh); g.quadraticCurveTo(cx, top + .25 * hh, cx + 28, top + .27 * hh); g.stroke(); }
    mouth(g, cx + 2, top + .79 * hh, s);
    if (L.moustache && L.handlebar) { const my = top + .71 * hh;
      const m = () => { g.beginPath(); g.moveTo(cx + 2, my - 8); g.bezierCurveTo(cx + 26, my - 16, cx + 50, my + 4, cx + 62, my - 8); g.bezierCurveTo(cx + 72, my - 18, cx + 66, my - 32, cx + 56, my - 28);
        g.bezierCurveTo(cx + 64, my - 22, cx + 60, my - 12, cx + 50, my - 10); g.bezierCurveTo(cx + 36, my + 14, cx + 14, my + 12, cx + 2, my + 4);
        g.bezierCurveTo(cx - 12, my + 12, cx - 34, my + 14, cx - 48, my - 10); g.bezierCurveTo(cx - 58, my - 12, cx - 62, my - 22, cx - 54, my - 28);
        g.bezierCurveTo(cx - 64, my - 32, cx - 70, my - 18, cx - 60, my - 8); g.bezierCurveTo(cx - 48, my + 4, cx - 24, my - 16, cx + 2, my - 8); g.closePath(); };
      m(); g.fillStyle = L.moustache; g.fill(); outline(g, 5); g.lineWidth = 2.5; g.strokeStyle = 'rgba(27,21,25,.35)'; [-1, 1].forEach(k => { g.beginPath(); g.moveTo(cx + k * 10, my - 4); g.quadraticCurveTo(cx + k * 28, my + 2, cx + k * 44, my - 6); g.stroke(); }); }
    else if (L.moustache) { const my = top + .71 * hh; g.beginPath(); g.moveTo(cx - 40, my + 10); g.quadraticCurveTo(cx - 30, my - 12, cx + 2, my - 6); g.quadraticCurveTo(cx + 32, my - 12, cx + 44, my + 8);
      g.quadraticCurveTo(cx + 24, my + 2, cx + 2, my + 8); g.quadraticCurveTo(cx - 22, my + 2, cx - 40, my + 10); g.closePath(); g.fillStyle = L.moustache; g.fill(); outline(g, 5); }
    }
    if (SB('hat')) hat(g, L, cx, top, hw, hh, s);
    }
  }


  // EMU card (560x840): s.run = stride phase 0..1 (0 = standing), s.peck 0..1, s.expr 'neutral'|'smug'|'shock'|'angry', s.helmet, s.look -1..1, s.blink
  function drawEmuV1(g, s = {}) {
    const run = s.run || 0, ph = run * Math.PI * 2, moving = !!s.running, bob = moving ? Math.abs(Math.sin(ph)) * -14 : 0;
    const cx = 300, by = 430 + bob;
    // legs (two-segment, backward knee), feet with 3 toes
    const leg = (side, a) => { const hx = cx - 10 + side * 26, hy = by + 70; const kx = hx + Math.sin(a) * 70 - 20, ky = hy + 150; const fx = kx + Math.sin(a + .6) * 60 + 10, fy = Math.min(812, ky + 170 - Math.max(0, Math.sin(a)) * 40);
      g.lineCap = 'round'; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.lineWidth = 15; g.strokeStyle = '#8a7a66'; g.stroke();
      [-.5, 0, .5].forEach(o => { g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + 34 * Math.cos(o) + 6, fy + 10 * Math.sin(o) + 6); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); }); };
    const a1 = moving ? Math.sin(ph) * .9 : .05, a2 = moving ? Math.sin(ph + Math.PI) * .9 : -.05;
    leg(-1, a2); 
    // body: shaggy feather mass
    const body = () => { g.beginPath(); g.moveTo(cx - 150, by - 10); g.bezierCurveTo(cx - 170, by - 150, cx + 90, by - 190, cx + 140, by - 70); g.bezierCurveTo(cx + 170, by + 10, cx + 120, by + 110, cx + 30, by + 120);
      for (let i = 0; i < 9; i++) { const x = cx + 30 - i * 22, y = by + 120 + (i % 2 ? -8 : 26); g.lineTo(x, y); } g.quadraticCurveTo(cx - 190, by + 70, cx - 150, by - 10); g.closePath(); };
    g.save(); body(); g.fillStyle = '#5f5248'; g.fill(); g.clip(); g.beginPath(); g.ellipse(cx - 40, by - 60, 150, 90, -.2, 0, 7); g.fillStyle = '#7a6b5e'; g.fill();
    g.strokeStyle = 'rgba(27,21,25,.35)'; g.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = cx - 150 + (i * 47) % 290, y = by - 120 + ((i * 31) % 220); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 10, y + 22, x - 24, y + 34); g.stroke(); } g.restore();
    body(); outline(g, 8);
    leg(1, a1);
    // neck (S-curve) + head
    const pk = s.peck || 0, hx = cx + 120 + pk * 40, hy = by - 330 + pk * 260 + (moving ? Math.sin(ph * 2) * 8 : 0);
    g.beginPath(); g.moveTo(cx + 90, by - 110); g.bezierCurveTo(cx + 150, by - 170, cx + 70, by - 250, hx - 10, hy + 40); g.lineWidth = 50; g.strokeStyle = INK; g.stroke(); g.lineWidth = 36; g.strokeStyle = '#4a5a7a'; g.stroke();
    g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.4)'; for (let i = 0; i < 6; i++) { const t = i / 6; g.beginPath(); g.moveTo(cx + 90 + (hx - cx - 100) * t + 10, by - 110 + (hy - by + 150) * t); g.lineTo(cx + 90 + (hx - cx - 100) * t - 8, by - 104 + (hy - by + 150) * t); g.stroke(); }
    g.beginPath(); g.ellipse(hx, hy, 54, 44, -.15, 0, 7); g.fillStyle = '#4e5d7d'; g.fill(); outline(g, 7);
    g.beginPath(); g.moveTo(hx + 40, hy - 4); g.quadraticCurveTo(hx + 100, hy + 2, hx + 104, hy + 14); g.quadraticCurveTo(hx + 80, hy + 26, hx + 38, hy + 16); g.closePath(); g.fillStyle = '#2b2628'; g.fill(); outline(g, 5);
    const E = s.expr || 'neutral', ex = hx + 10, ey = hy - 8, lk = (s.look || 0) * 4;
    if (s.blink) { g.beginPath(); g.moveTo(ex - 14, ey); g.lineTo(ex + 14, ey); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    else { g.beginPath(); g.arc(ex, ey, E === 'shock' ? 18 : 15, 0, 7); g.fillStyle = '#e8a23a'; g.fill(); outline(g, 4); g.beginPath(); g.arc(ex + 3 + lk, ey, 7, 0, 7); g.fillStyle = INK; g.fill();
      if (E === 'smug' || E === 'angry') { g.beginPath(); g.moveTo(ex - 18, ey - (E === 'angry' ? 4 : 10)); g.lineTo(ex + 18, ey - (E === 'angry' ? 16 : 6)); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } }
    if (s.helmet) { g.beginPath(); g.moveTo(hx - 62, hy - 14); g.quadraticCurveTo(hx - 50, hy - 84, hx + 6, hy - 84); g.quadraticCurveTo(hx + 62, hy - 84, hx + 70, hy - 14); g.quadraticCurveTo(hx, hy - 30, hx - 62, hy - 14); g.closePath(); g.fillStyle = '#6a6c48'; g.fill(); outline(g, 6);
      g.beginPath(); g.ellipse(hx + 4, hy - 16, 74, 10, 0, 0, 7); g.fillStyle = '#4a4c31'; g.fill(); outline(g, 4); }
    // tail fluff
    g.beginPath(); g.moveTo(cx - 150, by - 10); g.quadraticCurveTo(cx - 200, by - 40, cx - 188, by + 20); g.quadraticCurveTo(cx - 175, by + 10, cx - 150, by + 20); g.fillStyle = '#5f5248'; g.fill(); outline(g, 5);
  }


  // ---------- BEAR (Wojtek-style soldier bear): pose 'stand'|'walk'|'sit', carry 'crate'|'shell'|'bottle'|null, cub, cap ----------
  /* ---------- BEAR (Wojtek: Syrian brown bear) — same design language as the human kit:
     warm-black outline, two-tone cel shading lit from upper-left, half-lidded eyes + thick brows, toothy mouths.
     Silhouette from the real animal: sandy coat, shoulder hump, long muzzle, small rounded ears, heavy clawed paws.
     state: pose 'stand'|'walk'|'sit', carry 'crate'|'shell'|'bottle', cub, cap, wave, expr, run (0..1 gait phase), look, blink, face (-1 = mirror) */
  function drawBear(g, s = {}) {
    const LIT = '#bf9160', SH = '#8f6438', BLAZE = '#dcbd8e', BLAZE_SH = '#b8956a', PAW = '#5c3c24', CLAW = '#efe2c4', MUZ = '#e2c7a0', MUZ_SH = '#c2a27a';
    const pose = s.pose || 'stand', ph = (s.run || 0) * Math.PI * 2, E0 = s.expr || 'happy';
    const E = { happy: 'grin', proud: 'smirk', sleepy: 'deadpan', angry: 'stern' }[E0] || E0;
    g.save();
    if (s.cub) { g.translate(280, 818); g.scale(.6, .6); g.translate(-280, -818); }
    if (s.face < 0) { g.translate(560, 0); g.scale(-1, 1); }
    const cel = (pathFn, lit, sh, bb, cut, lw = 8) => { celFill(g, pathFn, lit, sh, bb, cut); pathFn(); outline(g, lw); };
    // thick limb segment with outline + cel shade stripe
    const limb = (x1, y1, x2, y2, w, lit = LIT, sh = SH) => { g.lineCap = 'round';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = w + 15; g.strokeStyle = INK; g.stroke();
      g.lineWidth = w; g.strokeStyle = sh; g.stroke();
      const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny) || 1, o = w * .22; g.beginPath(); g.moveTo(x1 - nx / L * o, y1 - ny / L * o); g.lineTo(x2 - nx / L * o, y2 - ny / L * o); g.lineWidth = w * .58; g.strokeStyle = lit; g.stroke(); };
    const paw = (x, y, r, ang = 0, claws = 1) => { g.save(); g.translate(x, y); g.rotate(ang);
      g.beginPath(); g.ellipse(0, 0, r * 1.15, r * .82, 0, 0, 7); g.fillStyle = PAW; g.fill(); outline(g, 7);
      if (claws) { g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const cx = -r * .7 + i * r * .47; g.beginPath(); g.moveTo(cx, r * .55); g.lineTo(cx + 2, r * .95); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 4.5; g.strokeStyle = CLAW; g.stroke(); } }
      g.restore(); };
    const tufts = (pts) => { g.lineWidth = 5; g.strokeStyle = INK; g.lineCap = 'round'; pts.forEach(([x, y, a]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16); g.stroke(); }); };
    // ---- head (3/4 view facing right): skull, ears, long muzzle, nose, half-lidded eyes, brows, mouth
    const head = (hx, hy, sc = 1, tilt = 0) => {
      g.save(); g.translate(hx, hy); g.rotate(tilt + (E0 === 'proud' ? -.08 : 0)); g.scale(sc, sc);
      // ears
      [[-62, -78, .95], [34, -92, .8]].forEach(([x, y, k]) => { g.beginPath(); g.ellipse(x, y, 30 * k, 27 * k, 0, 0, 7); g.fillStyle = SH; g.fill(); outline(g, 7); g.beginPath(); g.ellipse(x + 2, y + 3, 14 * k, 12 * k, 0, 0, 7); g.fillStyle = PAW; g.fill(); });
      // skull
      const sk = () => { g.beginPath(); g.moveTo(-96, -6); g.bezierCurveTo(-104, -84, -30, -112, 20, -104); g.bezierCurveTo(78, -96, 108, -46, 100, 6); g.bezierCurveTo(94, 64, 40, 92, -14, 90); g.bezierCurveTo(-70, 88, -100, 50, -96, -6); g.closePath(); };
      cel(sk, LIT, SH, [-104, -112, 108, 92], .6, 9);
      tufts([[-98, 22, Math.PI * .95], [-94, 44, Math.PI * .85], [-84, 64, Math.PI * .75]]);
      // muzzle (long, pointing to the right)
      const mz = () => { g.beginPath(); g.moveTo(-6, 6); g.bezierCurveTo(8, -26, 96, -30, 132, -8); g.bezierCurveTo(152, 4, 150, 38, 128, 50); g.bezierCurveTo(92, 72, 18, 74, -2, 50); g.bezierCurveTo(-14, 36, -14, 20, -6, 6); g.closePath(); };
      cel(mz, MUZ, MUZ_SH, [-14, -30, 152, 74], .62, 8);
      // nose
      g.beginPath(); g.moveTo(118, -14); g.bezierCurveTo(140, -22, 160, -10, 156, 6); g.bezierCurveTo(152, 20, 128, 20, 118, 8); g.bezierCurveTo(112, 0, 112, -8, 118, -14); g.closePath(); g.fillStyle = INK; g.fill();
      g.beginPath(); g.ellipse(132, -10, 8, 4.5, -.3, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill();
      // mouth (human kit mouth, sized to the muzzle)
      g.save(); g.translate(92, 44); g.scale(.72, .72); mouth(g, 0, 0, { expr: E === 'sleepy' ? 'deadpan' : E, talk: s.talk }); g.restore();
      // eyes: near eye bigger, far eye smaller (3/4), half-lidded like the human kit
      const lk = (s.look || 0) * 4;
      [[-36, -30, .86, SH], [26, -36, 1, LIT]].forEach(([ex, ey, k, cover]) => {
        g.save(); g.translate(ex, ey); g.scale(k, k);
        if (s.blink || E0 === 'sleepy') { g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(-18, 2); g.quadraticCurveTo(0, 9, 18, 2); g.stroke(); g.restore(); return; }
        if (E === 'shock') { g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fillStyle = '#fff'; g.fill(); outline(g, 5); g.beginPath(); g.arc(lk * .6, 1, 4.5, 0, 7); g.fillStyle = INK; g.fill(); g.restore(); return; }
        if (E0 === 'happy' || E0 === 'proud') { g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(-17, 5); g.quadraticCurveTo(0, -10, 17, 5); g.stroke(); g.restore(); return; }
        g.beginPath(); g.arc(lk, 3, 8, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(lk + 2.5, .5, 2.4, 0, 7); g.fillStyle = '#fff'; g.fill();
        const lid = { neutral: .22, smirk: .5, deadpan: .62, stern: .45, sad: .45, worried: .2 }[E] ?? .28, tl = { stern: -8, sad: 8, worried: 7 }[E] ?? 0, ly = -12 + lid * 16;
        g.beginPath(); g.moveTo(-24, ly - 30); g.lineTo(24, ly - 30); g.lineTo(24, ly + tl * .5); g.quadraticCurveTo(0, ly - 3, -24, ly - tl * .5); g.closePath(); g.fillStyle = cover; g.fill();
        g.beginPath(); g.moveTo(-22, ly - tl * .5); g.quadraticCurveTo(0, ly - 4, 22, ly + tl * .5); g.lineWidth = 6.5; g.strokeStyle = INK; g.stroke(); g.restore(); });
      // brows: lighter fur tufts with ink edge (carry the acting)
      const B = { grin: [-4, -6], smirk: [4, -8], deadpan: [3, 3], shock: [-16, -12], stern: [10, -6], sad: [-8, 6], worried: [-12, 4] }[E] || [0, 0];
      [[-36, -58, .86, -1], [26, -64, 1, 1]].forEach(([bx, by, k, side]) => { g.beginPath(); g.moveTo(bx - 17 * k, by + (side < 0 ? B[1] : B[0])); g.lineTo(bx + 19 * k, by + (side < 0 ? B[0] : B[1]));
        g.lineCap = 'round'; g.lineWidth = 15 * k; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8 * k; g.strokeStyle = BLAZE; g.stroke(); });
      // field cap (Polish 2nd Corps style, generic: no national eagle)
      if (s.cap) { const cp = () => { g.beginPath(); g.moveTo(-84, -70); g.bezierCurveTo(-70, -128, 40, -136, 70, -96); g.lineTo(78, -78); g.bezierCurveTo(20, -88, -40, -80, -84, -70); g.closePath(); };
        cel(cp, '#6d7448', '#4f5533', [-84, -136, 78, -70], .55, 7); g.beginPath(); g.arc(-6, -104, 8, 0, 7); g.fillStyle = '#d8b440'; g.fill(); outline(g, 4); }
      g.restore();
    };
    // ---- upright torso (pear with shoulder hump + light chest blaze)
    const torso = (by, sx = 1) => { const T = () => { g.beginPath(); g.moveTo(178, by - 190); g.bezierCurveTo(150, by - 270, 250, by - 300, 312, by - 262); g.bezierCurveTo(372, by - 250, 404, by - 214, 396, by - 170);
        g.bezierCurveTo(438, by - 90, 430, by + 70, 382, by + 140); g.bezierCurveTo(332, by + 196, 224, by + 196, 182, by + 140); g.bezierCurveTo(134, by + 70, 128, by - 90, 178, by - 190); g.closePath(); };
      cel(T, LIT, SH, [128, by - 300, 438, by + 196], .6, 9);
      g.save(); T(); g.clip(); const bl = () => { g.beginPath(); g.ellipse(300, by + 10, 86, 150, -.06, 0, 7); }; celFill(g, bl, BLAZE, BLAZE_SH, [214, by - 140, 386, by + 160], .58);
        g.lineWidth = 4; g.strokeStyle = 'rgba(27,21,25,.28)'; for (let i = 0; i < 9; i++) { const x = 250 + (i * 37) % 110, y = by - 80 + (i * 53) % 200; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 7, y + 12, x - 1, y + 24); g.stroke(); } g.restore();
      tufts([[150, by + 20, Math.PI], [146, by + 50, Math.PI * .9], [160, by + 110, Math.PI * .8], [420, by + 40, 0], [414, by + 90, .2]]); };
    const legs = (by, st = 0) => { const sw = Math.sin(st) * 26, lift = Math.max(0, Math.cos(st)) * 10;
      limb(220, by + 120, 214 - sw, by + 270 - lift, 72); limb(340, by + 120, 350 + sw, by + 270 - (st ? Math.max(0, -Math.cos(st)) * 10 : 0), 72);
      paw(208 - sw, by + 286 - lift, 44, 0, 1); paw(358 + sw, by + 288, 44, 0, 1); };
    if (pose === 'walk' && !s.carry) {
      // quadruped side view facing right, diagonal-pair gait
      g.translate(-58, 0); const by = 600 + Math.sin(ph * 2) * 5;
      const leg = (hx, hy, a, bend, near) => { const L1 = 82, L2 = 78, kx = hx + Math.sin(a) * L1, ky = hy + Math.cos(a) * L1, fx = kx + Math.sin(a - bend) * L2, fy = ky + Math.cos(a - bend) * L2;
        const lit = near ? LIT : SH, sh = near ? SH : '#6e4a2a'; limb(hx, hy, kx, ky, near ? 78 : 68, lit, sh); limb(kx, ky, fx, fy, near ? 64 : 56, lit, sh); paw(fx + 8, fy + 10, near ? 34 : 30, 0, near); };
      const gaitA = p => Math.sin(p) * .42, gaitB = p => Math.max(0, Math.cos(p)) * .7;
      leg(200, by + 40, gaitA(ph), gaitB(ph), false); leg(372, by + 34, gaitA(ph + Math.PI), gaitB(ph + Math.PI), false);
      const B = () => { g.beginPath(); g.moveTo(120, by - 10); g.bezierCurveTo(118, by - 90, 200, by - 120, 290, by - 112); g.bezierCurveTo(340, by - 150, 410, by - 136, 432, by - 86);
        g.bezierCurveTo(450, by - 40, 440, by + 40, 410, by + 70); g.bezierCurveTo(330, by + 104, 190, by + 106, 140, by + 70); g.bezierCurveTo(116, by + 50, 112, by + 20, 120, by - 10); g.closePath(); };
      cel(B, LIT, SH, [112, by - 150, 450, by + 106], .62, 9);
      g.save(); B(); g.clip(); g.beginPath(); g.ellipse(300, by + 80, 170, 50, 0, 0, 7); g.fillStyle = 'rgba(70,40,20,.22)'; g.fill(); g.restore();
      tufts([[126, by + 30, Math.PI], [132, by + 56, Math.PI * .85], [434, by + 20, 0]]);
      g.beginPath(); g.ellipse(108, by - 24, 22, 18, 0, 0, 7); g.fillStyle = SH; g.fill(); outline(g, 6);
      leg(232, by + 46, gaitA(ph + Math.PI), gaitB(ph + Math.PI), true); leg(392, by + 40, gaitA(ph), gaitB(ph), true);
      head(452, by - 70 + Math.sin(ph * 2) * 4, .82, .22);
    } else {
      const sit = pose === 'sit', by = sit ? 600 : 470, stride = pose === 'walk' ? ph : 0;
      if (sit) { limb(200, by + 120, 150, by + 200, 80); limb(350, by + 120, 410, by + 196, 80);
        [[140, by + 214], [420, by + 210]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 46, 40, 0, 0, 7); g.fillStyle = PAW; g.fill(); outline(g, 7); g.beginPath(); g.ellipse(x, y + 6, 22, 18, 0, 0, 7); g.fillStyle = '#8a6a50'; g.fill(); [-1, 0, 1].forEach(k => { g.beginPath(); g.arc(x + k * 20, y - 20, 8, 0, 7); g.fillStyle = '#8a6a50'; g.fill(); }); }); }
      else legs(by, stride);
      const c = s.carry, sh0 = [186, by - 170], sh1 = [392, by - 164];
      // arms behind the load (upper arms)
      if (c === 'crate') { limb(sh0[0], sh0[1], 150, by - 40, 66); limb(sh1[0], sh1[1], 430, by - 46, 66); }
      torso(by);
      if (c === 'crate') {
        g.save(); g.translate(290, by + 10); g.rotate(-.03);
        const cr = () => { g.beginPath(); g.rect(-132, -84, 264, 168); }; cel(cr, '#9a7646', '#7a5a32', [-132, -84, 132, 84], .6, 8);
        g.fillStyle = '#6e5230'; [-46, 46].forEach(y => g.fillRect(-132, y - 6, 264, 12)); g.lineWidth = 5; g.strokeStyle = INK; [-46, 46].forEach(y => g.strokeRect(-132, y - 6, 264, 12));
        g.fillStyle = '#2a2b2e'; g.font = '900 30px Arial'; g.textAlign = 'center'; g.fillText('AMMO', 0, 12); g.restore();
        limb(150, by - 40, 168, by + 30, 58); limb(430, by - 46, 414, by + 24, 58); paw(166, by + 34, 34, -.5); paw(414, by + 28, 34, .5);
      } else if (c === 'shell') {
        limb(sh1[0], sh1[1], 404, by - 222, 62); // arm up to the shoulder-borne shell
        g.save(); g.translate(312, by - 96); g.rotate(.5);
        const shl = () => { g.beginPath(); g.moveTo(-34, 150); g.lineTo(-34, -40); g.quadraticCurveTo(0, -160, 34, -40); g.lineTo(34, 150); g.closePath(); }; cel(shl, '#d4ac54', '#a8823a', [-34, -160, 34, 150], .55, 8);
        g.beginPath(); g.moveTo(-34, -40); g.quadraticCurveTo(0, -160, 34, -40); g.closePath(); g.fillStyle = '#7c8072'; g.fill(); outline(g, 7);
        g.fillStyle = '#9a7432'; g.fillRect(-34, 120, 68, 20); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-34, 120, 68, 20); g.restore();
        paw(400, by - 226, 34, .8); limb(sh0[0], sh0[1], 226, by + 30, 62); paw(240, by + 40, 34, -.2);
      } else if (c === 'bottle') {
        limb(sh0[0], sh0[1], 250, by - 120, 60); limb(sh1[0], sh1[1], 330, by - 124, 60);
        g.save(); g.translate(292, by - 168); g.rotate(-1.2); const bt = () => { g.beginPath(); g.roundRect(-24, -64, 48, 104, 10); }; cel(bt, '#f6f2e8', '#d6d0c4', [-24, -64, 24, 40], .6, 6);
        g.fillStyle = '#e9e3d4'; g.fillRect(-20, 0, 40, 34); g.beginPath(); g.roundRect(-12, -92, 24, 30, 8); g.fillStyle = '#d4a05a'; g.fill(); outline(g, 5); g.restore();
        paw(252, by - 116, 30, -.4); paw(332, by - 122, 30, .4);
      } else {
        const wv = s.wave ? Math.sin((s.t || 0) * 10) * .3 : 0;
        limb(sh0[0], sh0[1], 150, by - 40, 64); limb(150, by - 40, 168, by + 40, 56); paw(168, by + 50, 34, -.3);
        if (s.wave) { limb(sh1[0], sh1[1], 470, by - 260, 64); limb(470, by - 260, 490 + wv * 40, by - 380, 56); paw(494 + wv * 40, by - 394, 34, .2); }
        else { limb(sh1[0], sh1[1], 430, by - 40, 64); limb(430, by - 40, 416, by + 40, 56); paw(414, by + 50, 34, .3); }
      }
      head(sit ? 282 : 290, by - (sit ? 300 : 340), sit ? 1.08 : 1);
    }
    g.restore();
  }
  function drawBearV1(g, s = {}) {
    const FUR = '#7a4a2c', FUR2 = '#5e3720', MUZ = '#c99a68', pose = s.pose || 'stand', run = (s.run || 0) * Math.PI * 2, E = s.expr || 'happy';
    g.save(); if (s.cub) { g.translate(280, 812); g.scale(.58, .58); g.translate(-280, -812); }
    const limb = (x1, y1, x2, y2, w, col) => { g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = w + 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
    const paw = (x, y, r) => { g.beginPath(); g.ellipse(x, y, r * 1.15, r * .8, 0, 0, 7); g.fillStyle = FUR2; g.fill(); outline(g, 6); };
    const head = (hx, hy, sc = 1) => {
      [-1, 1].forEach(k => { g.beginPath(); g.arc(hx + k * 78 * sc, hy - 72 * sc, 34 * sc, 0, 7); g.fillStyle = FUR; g.fill(); outline(g, 7); g.beginPath(); g.arc(hx + k * 78 * sc, hy - 72 * sc, 16 * sc, 0, 7); g.fillStyle = MUZ; g.fill(); });
      g.beginPath(); g.ellipse(hx, hy, 104 * sc, 94 * sc, 0, 0, 7); g.fillStyle = FUR; g.fill(); outline(g, 9);
      g.save(); g.beginPath(); g.ellipse(hx, hy, 104 * sc, 94 * sc, 0, 0, 7); g.clip(); g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.ellipse(hx + 40 * sc, hy + 40 * sc, 90 * sc, 70 * sc, 0, 0, 7); g.fill(); g.restore();
      g.beginPath(); g.ellipse(hx, hy + 38 * sc, 56 * sc, 42 * sc, 0, 0, 7); g.fillStyle = MUZ; g.fill(); outline(g, 6);
      g.beginPath(); g.ellipse(hx, hy + 18 * sc, 22 * sc, 15 * sc, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(hx - 7 * sc, hy + 13 * sc, 5 * sc, 0, 7); g.fillStyle = '#fff'; g.fill();
      const ey = hy - 18 * sc, lk = (s.look || 0) * 5 * sc;
      [-1, 1].forEach(k => { const ex = hx + k * 40 * sc; if (s.blink || E === 'sleepy') { g.beginPath(); g.arc(ex, ey + 2, 12 * sc, .2, Math.PI - .2); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
        else { g.beginPath(); g.arc(ex, ey, (E === 'shock' ? 15 : 12) * sc, 0, 7); g.fillStyle = '#fff'; g.fill(); outline(g, 4); g.beginPath(); g.arc(ex + lk, ey + 1, 7 * sc, 0, 7); g.fillStyle = INK; g.fill(); } });
      g.lineWidth = 6; g.strokeStyle = INK; g.beginPath();
      if (E === 'shock') { g.ellipse(hx, hy + 62 * sc, 14 * sc, 18 * sc, 0, 0, 7); g.fillStyle = '#6a2a2a'; g.fill(); g.stroke(); }
      else if (E === 'proud' || E === 'happy') { g.moveTo(hx - 26 * sc, hy + 52 * sc); g.quadraticCurveTo(hx, hy + (E === 'happy' ? 80 : 68) * sc, hx + 26 * sc, hy + 52 * sc); g.stroke(); if (E === 'happy') { g.beginPath(); g.moveTo(hx - 20 * sc, hy + 56 * sc); g.quadraticCurveTo(hx, hy + 76 * sc, hx + 20 * sc, hy + 56 * sc); g.fillStyle = '#c0504a'; g.fill(); } }
      else { g.moveTo(hx - 18 * sc, hy + 60 * sc); g.lineTo(hx + 18 * sc, hy + 60 * sc); g.stroke(); }
      if (s.cap) { g.beginPath(); g.moveTo(hx - 70 * sc, hy - 66 * sc); g.quadraticCurveTo(hx - 10 * sc, hy - 120 * sc, hx + 62 * sc, hy - 78 * sc); g.quadraticCurveTo(hx + 20 * sc, hy - 58 * sc, hx - 70 * sc, hy - 66 * sc); g.closePath(); g.fillStyle = '#5f6a42'; g.fill(); outline(g, 6); g.beginPath(); g.arc(hx - 4 * sc, hy - 84 * sc, 8 * sc, 0, 7); g.fillStyle = '#d8b440'; g.fill(); }
    };
    if (pose === 'walk') {
      const by = 560; [[-120, 0], [80, Math.PI]].forEach(([dx, o]) => limb(280 + dx + 20, by + 40, 280 + dx + 20 + Math.sin(run + o) * 40, by + 220, 58, FUR2));
      g.beginPath(); g.ellipse(270, by, 200, 130, -.05, 0, 7); g.fillStyle = FUR; g.fill(); outline(g, 9); g.save(); g.clip(); g.fillStyle = 'rgba(0,0,0,.13)'; g.beginPath(); g.ellipse(250, by + 90, 220, 70, 0, 0, 7); g.fill(); g.restore();
      [[-140, Math.PI], [60, 0]].forEach(([dx, o]) => { const x = 280 + dx, fx = x + Math.sin(run + o) * 44; limb(x, by + 50, fx, by + 230, 64, FUR); paw(fx, by + 236, 30); });
      g.beginPath(); g.arc(80, by - 30, 26, 0, 7); g.fillStyle = FUR; g.fill(); outline(g, 6);
      head(430, by - 70 + Math.sin(run * 2) * 6, .92);
    } else {
      const sit = pose === 'sit', by = sit ? 600 : 520;
      if (!sit) { const st = Math.sin(run) * 10; limb(220, 650, 205 - st, 790, 70, FUR2); limb(340, 650, 355 + st, 790, 70, FUR2); paw(200 - st, 800, 40); paw(360 + st, 800, 40); }
      else { limb(200, 700, 150, 790, 74, FUR2); limb(360, 700, 410, 790, 74, FUR2); paw(140, 798, 42); paw(420, 798, 42); }
      g.beginPath(); g.ellipse(280, by, 160, sit ? 190 : 215, 0, 0, 7); g.fillStyle = FUR; g.fill(); outline(g, 9);
      g.beginPath(); g.ellipse(280, by + 30, 92, sit ? 120 : 140, 0, 0, 7); g.fillStyle = MUZ; g.globalAlpha = .55; g.fill(); g.globalAlpha = 1;
      g.strokeStyle = 'rgba(27,21,25,.3)'; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const x = 150 + (i * 53) % 260, y = by - 150 + (i * 71) % 300; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + 14, x - 2, y + 26); g.stroke(); }
      const c = s.carry;
      if (c === 'crate') { limb(160, by - 110, 170, by - 10, 62, FUR); limb(400, by - 110, 390, by - 10, 62, FUR);
        g.save(); g.translate(280, by - 30); g.rotate(-.04); g.fillStyle = '#8a6a3e'; g.fillRect(-140, -80, 280, 160); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(-140, -80, 280, 160); g.fillStyle = '#6e5230';
        [-80, 0, 80].forEach(y => g.fillRect(-140, y - 5 - (y ? 0 : -5), 280, 8)); g.fillStyle = '#e8d6a0'; g.font = '900 44px Arial'; g.textAlign = 'center'; g.fillText('25', 0, 16); g.restore(); paw(150, by - 20, 32); paw(410, by - 20, 32); }
      else if (c === 'shell') { limb(170, by - 110, 230, by - 20, 60, FUR); limb(390, by - 110, 330, by - 50, 60, FUR);
        g.save(); g.translate(280, by - 40); g.rotate(-.5); g.fillStyle = '#c9a24a'; g.fillRect(-36, -40, 72, 170); g.beginPath(); g.moveTo(-36, -40); g.quadraticCurveTo(0, -150, 36, -40); g.closePath(); g.fillStyle = '#7a7e70'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.strokeRect(-36, -40, 72, 170); g.fillStyle = '#a8803a'; g.fillRect(-36, 110, 72, 20); g.restore(); paw(232, by - 18, 32); paw(330, by - 48, 32); }
      else if (c === 'bottle') { limb(170, by - 100, 250, by - 120, 56, FUR); g.save(); g.translate(270, by - 150); g.rotate(-1.1); g.fillStyle = '#f4f1ea'; g.fillRect(-22, -60, 44, 100); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(-22, -60, 44, 100); g.fillStyle = '#d4a05a'; g.fillRect(-12, -84, 24, 26); g.restore(); limb(390, by - 100, 410, by + 20, 56, FUR); paw(412, by + 24, 30); }
      else { const wav = s.wave ? Math.sin((s.t || 0) * 10) * .3 : 0; limb(150, by - 110, 120, by + 30, 60, FUR); paw(118, by + 40, 32); if (s.wave) { limb(410, by - 110, 470 + wav * 40, by - 250, 60, FUR); paw(474 + wav * 40, by - 262, 32); } else { limb(410, by - 110, 440, by + 30, 60, FUR); paw(442, by + 40, 32); } }
      head(280, sit ? by - 220 : by - 250);
    }
    g.restore();
  }
  // ---------- PIGEON: peck, flap, cap ('pilot'), expr ----------
  function drawPigeonV1(g, s = {}) {
    const cx = 280, cy = 520, pk = s.peck || 0, fl = s.flap || 0, E = s.expr || 'neutral';
    g.lineCap = 'round'; [[-1, 0], [1, 0]].forEach(([k]) => { g.beginPath(); g.moveTo(cx + k * 30, cy + 110); g.lineTo(cx + k * 34, cy + 230); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineWidth = 11; g.strokeStyle = '#d0707a'; g.stroke();
      [-.6, 0, .6].forEach(o => { g.beginPath(); g.moveTo(cx + k * 34, cy + 230); g.lineTo(cx + k * 34 + Math.sin(o) * 40, cy + 246); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); }); });
    g.beginPath(); g.moveTo(cx - 140, cy + 40); g.lineTo(cx - 250, cy + 110); g.lineTo(cx - 230, cy + 140); g.lineTo(cx - 120, cy + 90); g.closePath(); g.fillStyle = '#6a7080'; g.fill(); outline(g, 6); g.fillStyle = INK; g.fillRect(cx - 246, cy + 106, 26, 30);
    g.beginPath(); g.ellipse(cx, cy, 170, 130, -.12, 0, 7); g.fillStyle = '#9aa0b0'; g.fill(); outline(g, 8);
    g.save(); g.translate(cx - 20, cy - 10); g.rotate(-fl * 1.1); g.beginPath(); g.moveTo(40, -40); g.bezierCurveTo(-60, -90, -200, -40, -200, 40); g.bezierCurveTo(-120, 80, 0, 60, 60, 20); g.closePath(); g.fillStyle = '#7d8494'; g.fill(); outline(g, 7);
    g.lineWidth = 12; g.strokeStyle = '#2b2a30'; [[-40, 0], [-90, 10]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y - 30); g.lineTo(x - 20, y + 30); g.stroke(); }); g.restore();
    const hx = cx + 150 + pk * 30, hy = cy - 150 + pk * 170;
    g.beginPath(); g.moveTo(cx + 70, cy - 80); g.quadraticCurveTo(cx + 120, cy - 120, hx - 10, hy + 40); g.lineWidth = 92; g.strokeStyle = INK; g.stroke(); g.lineWidth = 76; g.strokeStyle = '#6c7690'; g.stroke();
    g.lineWidth = 34; g.strokeStyle = '#4f9a7a'; g.beginPath(); g.moveTo(cx + 92, cy - 82); g.quadraticCurveTo(cx + 124, cy - 112, hx - 18, hy + 52); g.stroke(); g.lineWidth = 16; g.strokeStyle = '#9a5ab0'; g.stroke();
    g.beginPath(); g.arc(hx, hy, 60, 0, 7); g.fillStyle = '#7c8498'; g.fill(); outline(g, 7);
    g.beginPath(); g.moveTo(hx + 50, hy + 4); g.lineTo(hx + 102, hy + 16); g.lineTo(hx + 50, hy + 26); g.closePath(); g.fillStyle = '#2b2628'; g.fill(); outline(g, 4); g.beginPath(); g.ellipse(hx + 54, hy + 2, 12, 8, 0, 0, 7); g.fillStyle = '#e8e4da'; g.fill();
    const ex = hx + 14, ey = hy - 12;
    if (s.blink) { g.beginPath(); g.moveTo(ex - 14, ey); g.lineTo(ex + 14, ey); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    else { g.beginPath(); g.arc(ex, ey, E === 'shock' ? 20 : 16, 0, 7); g.fillStyle = '#e8862a'; g.fill(); outline(g, 4); g.beginPath(); g.arc(ex + 4 + (s.look || 0) * 4, ey, 8, 0, 7); g.fillStyle = INK; g.fill();
      if (E === 'focus' || E === 'smug') { g.beginPath(); g.moveTo(ex - 20, ey - 18); g.lineTo(ex + 20, ey - (E === 'focus' ? 8 : 22)); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } }
    if (s.cap === 'pilot') { g.beginPath(); g.arc(hx - 4, hy - 8, 64, Math.PI * 1.05, Math.PI * 1.95); g.closePath(); g.fillStyle = '#6b4a2e'; g.fill(); outline(g, 6);
      [-26, 22].forEach(x => { g.beginPath(); g.arc(hx + x, hy - 48, 17, 0, 7); g.fillStyle = '#9ad0e8'; g.fill(); outline(g, 5); }); g.beginPath(); g.moveTo(hx - 9, hy - 48); g.lineTo(hx + 5, hy - 48); g.lineWidth = 5; g.stroke(); }
  }
  // ---------- CHICKEN: frozen (plucked, wrapped), peck, run ----------
  function drawChickenV1(g, s = {}) {
    const cx = 280, cy = 560;
    if (s.frozen) { g.beginPath(); g.ellipse(cx, cy, 190, 140, 0, 0, 7); g.fillStyle = '#f0d2b8'; g.fill(); outline(g, 8); [-1, 1].forEach(k => { g.beginPath(); g.ellipse(cx + k * 150, cy + 90, 50, 80, k * .6, 0, 7); g.fillStyle = '#ecc8aa'; g.fill(); outline(g, 7); g.beginPath(); g.arc(cx + k * 190, cy + 150, 22, 0, 7); g.fillStyle = '#f6e6d6'; g.fill(); outline(g, 5); });
      g.strokeStyle = 'rgba(160,200,230,.7)'; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, cy + 10, 236, 186, 0, 0, 7); g.stroke(); g.fillStyle = 'rgba(200,230,250,.25)'; g.fill();
      g.fillStyle = '#c9e6f6'; [[-120, -80], [60, -110], [140, -40], [-40, 40]].forEach(([x, y]) => { g.save(); g.translate(cx + x, cy + y); g.rotate(.5); g.fillRect(-12, -3, 24, 6); g.rotate(1.57); g.fillRect(-12, -3, 24, 6); g.restore(); });
      g.fillStyle = '#ffd21f'; g.beginPath(); g.roundRect(cx - 70, cy - 30, 140, 60, 10); g.fill(); outline(g, 5); g.fillStyle = INK; g.font = '900 34px Arial'; g.textAlign = 'center'; g.fillText('USA', cx, cy + 12); return; }
    const pk = s.peck || 0, run = (s.run || 0) * Math.PI * 2, bob = s.running ? Math.abs(Math.sin(run)) * -12 : 0;
    g.lineCap = 'round'; [0, Math.PI].forEach((o, i) => { const a = s.running ? Math.sin(run + o) * .6 : 0; const x = cx - 20 + i * 50; g.beginPath(); g.moveTo(x, cy + 110 + bob); g.lineTo(x + Math.sin(a) * 50, cy + 250); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#e8b030'; g.stroke(); });
    g.beginPath(); g.moveTo(cx - 170, cy - 40 + bob); g.lineTo(cx - 240, cy - 160 + bob); g.lineTo(cx - 200, cy - 60 + bob); g.lineTo(cx - 250, cy - 90 + bob); g.lineTo(cx - 170, cy + 10 + bob); g.closePath(); g.fillStyle = '#f2ede2'; g.fill(); outline(g, 6);
    g.beginPath(); g.ellipse(cx, cy + bob, 180, 140, -.1, 0, 7); g.fillStyle = '#f6f2e8'; g.fill(); outline(g, 8); g.beginPath(); g.ellipse(cx - 20, cy + 10 + bob, 100, 60, -.3, 0, 7); g.fillStyle = '#e2dccd'; g.fill(); outline(g, 5);
    const hx = cx + 150 + pk * 30, hy = cy - 150 + bob + pk * 170; g.beginPath(); g.ellipse(hx, hy, 66, 74, 0, 0, 7); g.fillStyle = '#f6f2e8'; g.fill(); outline(g, 7);
    [[-26, -76], [0, -90], [24, -78]].forEach(([dx, dy]) => { g.beginPath(); g.arc(hx + dx, hy + dy, 20, 0, 7); g.fillStyle = '#d63a2a'; g.fill(); outline(g, 5); });
    g.beginPath(); g.moveTo(hx + 50, hy - 6); g.lineTo(hx + 100, hy + 6); g.lineTo(hx + 50, hy + 20); g.closePath(); g.fillStyle = '#f0b030'; g.fill(); outline(g, 4); g.beginPath(); g.ellipse(hx + 50, hy + 44, 14, 22, 0, 0, 7); g.fillStyle = '#d63a2a'; g.fill(); outline(g, 4);
    const ex = hx + 18, ey = hy - 16, E = s.expr || 'neutral'; if (s.blink) { g.beginPath(); g.moveTo(ex - 12, ey); g.lineTo(ex + 12, ey); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    else { g.beginPath(); g.arc(ex, ey, E === 'shock' ? 16 : 12, 0, 7); g.fillStyle = '#fff'; g.fill(); outline(g, 4); g.beginPath(); g.arc(ex + 3, ey, 6, 0, 7); g.fillStyle = INK; g.fill(); if (E === 'angry') { g.beginPath(); g.moveTo(ex - 18, ey - 22); g.lineTo(ex + 16, ey - 10); g.lineWidth = 7; g.stroke(); } }
  }

  // ---- shared bird helpers (kit style: amber iris, half lid, feather brow)
  function birdEye(g, ex, ey, s, E, lidCol, browCol, iris = '#f2a637', R0 = 14) {
    const lk = (s.look || 0) * 3;
    if (s.blink || s.expr === 'sleepy') { g.lineWidth = 6.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex - R0, ey + 2); g.quadraticCurveTo(ex, ey + 9, ex + R0, ey + 2); g.stroke(); }
    else if (E === 'grin') { g.lineWidth = 6.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex - R0, ey + 5); g.quadraticCurveTo(ex, ey - 9, ex + R0, ey + 5); g.stroke(); }
    else { const R = E === 'shock' ? R0 * 1.2 : R0; g.beginPath(); g.arc(ex, ey, R, 0, 7); g.fillStyle = iris; g.fill(); outline(g, 5); g.beginPath(); g.arc(ex + 2 + lk, ey + 1, E === 'shock' ? R * .35 : R * .5, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(ex + 4 + lk, ey - 3, 2.4, 0, 7); g.fillStyle = '#fff'; g.fill();
      if (E !== 'shock') { const lid = { neutral: .22, smirk: .5, deadpan: .62, stern: .48, focus: .45, sad: .45, worried: .2 }[E] ?? .28, t = { stern: 9, focus: 8, sad: -8, worried: -7 }[E] ?? 0, ly = ey - R0 + lid * R0 * 1.3;
        g.beginPath(); g.moveTo(ex - R0 - 6, ly - 26); g.lineTo(ex + R0 + 6, ly - 26); g.lineTo(ex + R0 + 6, ly + t * .5); g.quadraticCurveTo(ex, ly - 3, ex - R0 - 6, ly - t * .5); g.closePath(); g.fillStyle = lidCol; g.fill();
        g.beginPath(); g.moveTo(ex - R0 - 4, ly - t * .5); g.quadraticCurveTo(ex, ly - 4, ex + R0 + 4, ly + t * .5); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }
    const B = { grin: [-4, -6], smirk: [4, -6], deadpan: [3, 3], shock: [-16, -14], stern: [-8, 12], focus: [-6, 10], sad: [10, -6], worried: [6, -10] }[E] || [0, 0];
    g.beginPath(); g.moveTo(ex - R0 - 4, ey - R0 - 16 + B[0]); g.lineTo(ex + R0 + 4, ey - R0 - 16 + B[1]); g.lineCap = 'round'; g.lineWidth = 13; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = browCol; g.stroke();
  }
  function birdKit(g) {
    const cel = (pathFn, lit, sh, bb, cut, lw = 7) => { celFill(g, pathFn, lit, sh, bb, cut); pathFn(); outline(g, lw); };
    const limb = (x1, y1, x2, y2, w, lit, sh) => { g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = w + 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = sh; g.stroke();
      const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny) || 1, o = w * .2; g.beginPath(); g.moveTo(x1 - nx / L * o, y1 - ny / L * o); g.lineTo(x2 - nx / L * o, y2 - ny / L * o); g.lineWidth = w * .5; g.strokeStyle = lit; g.stroke(); };
    const fth = (x0, y0, x1, y1, w, bend, lit, sh, lw = 6) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1;
      const p = () => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx + nx / L * (w + bend), my + ny / L * (w + bend), x1, y1); g.quadraticCurveTo(mx - nx / L * (w * .5 - bend), my - ny / L * (w * .5 - bend), x0, y0); g.closePath(); };
      cel(p, lit, sh, [Math.min(x0, x1) - w, Math.min(y0, y1) - w, Math.max(x0, x1) + w, Math.max(y0, y1) + w], .5, lw); };
    return { cel, limb, fth };
  }

  // ---- Emu (Dromaius novaehollandiae): kit-style card, profile facing right.
  // shaggy drooping double-shafted plumage, dark head, blue throat skin, short broad bill, long grey scaled legs, 3 thick toes.
  // state: running+run, peck, helmet, expr, blink, look, face
  function drawEmu(g, s = {}) {
    const { cel, limb } = birdKit(g);
    const LIT = '#8f7a67', SH = '#5f4f43', HD = '#3f393a', HDL = '#5a5354', BLU = '#7192c8', BLUS = '#4f6ba0', LEG = '#a29e93', LEGS = '#706c64', BK = '#2e2a2b';
    const E0 = s.expr || 'neutral', E = { happy: 'grin', proud: 'smirk', smug: 'smirk', angry: 'stern' }[E0] || E0;
    const runOn = !!s.running, ph = (s.run || 0) * Math.PI * 2, bob = runOn ? -Math.abs(Math.sin(ph)) * 18 : 0, pk = s.peck || 0;
    g.save(); if (s.face < 0) { g.translate(560, 0); g.scale(-1, 1); } g.translate(-(runOn ? 40 : 0) - pk * 110, 0);
    const leg = (hx, o, near) => { const a = runOn ? Math.sin(ph + o) * .62 : (near ? .04 : -.04), lift = runOn ? Math.max(0, Math.cos(ph + o)) * 46 : 0, c = near ? [LEG, LEGS] : [LEGS, '#55524b'];
      const hy = 540 + bob, ax = hx - 24 + Math.sin(a) * 112, ay = hy + Math.cos(a) * 112 - lift * .4, b = a * 1.15 + .16 + (lift > 10 ? -.5 : 0), fx = ax + Math.sin(b) * 150, fy = Math.min(800, ay + Math.cos(b) * 150) - lift * .6;
      limb(ax, ay, fx, fy, 23, ...c); limb(hx, hy, ax, ay, 40, ...c);
      g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.5)'; for (let i = 1; i < 6; i++) { const x = ax + (fx - ax) * i / 6, y = ay + (fy - ay) * i / 6; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x + 10, y + 3); g.stroke(); }
      const cu = lift > 12 ? .6 : 0; [[56, 8], [44, -4], [36, 20]].forEach(([dx, dy]) => { const tx = fx + dx * (1 - cu * .5), ty = fy + dy + 12 + Math.abs(dx) * cu * .6; limb(fx, fy + 6, tx, ty, 14, ...c); g.beginPath(); g.arc(tx + 7, ty + 2, 5, 0, 7); g.fillStyle = BK; g.fill(); }); };
    const P = s.part; if (!P || P === 'far') leg(258, Math.PI, false); if (!P || P === 'near') leg(300, 0, true);
    g.save(); g.translate(0, bob); g.translate(270, 520); g.rotate(runOn ? .08 : pk * .15); g.translate(-270, -520);
    if (!P || P === 'body') {
    // body: drooping mop
    const body = () => { g.beginPath(); g.moveTo(112, 452); g.bezierCurveTo(98, 330, 220, 262, 330, 272); g.bezierCurveTo(408, 280, 440, 340, 428, 412);
      const tips = [[414, 470], [398, 512], [380, 478], [360, 540], [338, 500], [314, 556], [290, 512], [262, 560], [240, 514], [214, 552], [192, 506], [166, 538], [148, 494], [124, 516]];
      tips.forEach(([x, y]) => g.lineTo(x, y + (runOn ? Math.sin(ph * 2 + x * .05) * 6 : 0))); g.quadraticCurveTo(104, 490, 112, 452); g.closePath(); };
    cel(body, LIT, SH, [98, 262, 440, 560], .58, 8);
    g.save(); body(); g.clip(); g.lineCap = 'round'; g.lineWidth = 4; g.strokeStyle = 'rgba(27,21,25,.32)';
    for (let i = 0; i < 34; i++) { const x = 130 + (i * 53) % 290, y = 300 + ((i * 37) % 200); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 8, y + 26, x - 22, y + 44); g.stroke(); }
    g.lineWidth = 3; g.strokeStyle = 'rgba(255,240,220,.25)'; for (let i = 0; i < 14; i++) { const x = 150 + (i * 61) % 220, y = 300 + ((i * 41) % 110); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 6, y + 20, x - 16, y + 32); g.stroke(); } g.restore();
    }
    if (!P || P === 'head') {
    // neck + head (peck / running = forward)
    g.save(); g.translate(366, 312); g.rotate(pk * 1.3 + (runOn ? .2 + Math.sin(ph * 2) * .04 : 0)); g.translate(-366, -312);
    const nk = () => { g.beginPath(); g.moveTo(340, 300); g.bezierCurveTo(352, 230, 392, 190, 404, 128); g.lineTo(450, 136); g.bezierCurveTo(446, 196, 412, 250, 410, 330); g.closePath(); };
    cel(nk, HDL, HD, [340, 128, 450, 330], .55, 8);
    g.save(); nk(); g.clip(); const th = () => { g.beginPath(); g.moveTo(452, 150); g.bezierCurveTo(436, 200, 418, 240, 418, 300); g.lineTo(396, 300); g.bezierCurveTo(400, 240, 420, 196, 430, 150); g.closePath(); }; celFill(g, th, BLU, BLUS, [396, 150, 452, 300], .5);
    g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.45)'; for (let i = 0; i < 10; i++) { const y = 150 + i * 17, x = 372 + i * -2 + (i % 2) * 8; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 12); g.stroke(); } g.restore();
    const hd = () => { g.beginPath(); g.ellipse(436, 116, 48, 38, -.1, 0, 7); }; cel(hd, HDL, HD, [388, 78, 484, 154], .55, 8);
    g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.18)'; [[408, 96], [420, 86], [400, 112]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y - 10); g.stroke(); });
    const ub = () => { g.beginPath(); g.moveTo(474, 104); g.quadraticCurveTo(512, 104, 534, 122); g.quadraticCurveTo(528, 130, 514, 128); g.lineTo(476, 128); g.closePath(); }; cel(ub, '#4a4446', BK, [474, 104, 534, 130], .5, 6);
    g.beginPath(); g.moveTo(478, 130); g.quadraticCurveTo(506, 134, 516, 132); g.quadraticCurveTo(500, 142, 478, 140); g.closePath(); g.fillStyle = BK; g.fill(); outline(g, 5);
    g.beginPath(); g.ellipse(500, 112, 5, 2.5, 0, 0, 7); g.fillStyle = INK; g.fill();
    birdEye(g, 448, 108, s, E, HDL, '#9a9090', '#c8642c', 13);
    if (s.helmet) { const hm = () => { g.beginPath(); g.moveTo(376, 94); g.quadraticCurveTo(390, 34, 440, 34); g.quadraticCurveTo(490, 34, 500, 94); g.closePath(); }; cel(hm, '#717454', '#4f5236', [376, 34, 500, 94], .55, 7);
      const br = () => { g.beginPath(); g.ellipse(438, 94, 82, 12, -.05, 0, 7); }; cel(br, '#5e6243', '#45482f', [356, 82, 520, 106], .5, 6); g.beginPath(); g.moveTo(400, 92); g.quadraticCurveTo(392, 130, 420, 150); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    g.restore(); }
    g.restore();
    g.restore();
  }

  // ---- Rock pigeon (Columba livia): kit-style card, profile facing right.
  // plump grey body, two black wing bars, dark tail band, iridescent green/purple neck, white cere, orange eye, pink legs.
  // state: peck, flap (0..1), expr ('focus'|'smug'|'shock'|...), cap:'pilot', blink, look, face
  function drawPigeon(g, s = {}) {
    const { cel, limb, fth } = birdKit(g);
    const LIT = '#b4bac8', SH = '#878ea0', WL = '#9ca3b3', WS = '#737a8c', HD = '#7d859a', HDS = '#5d6479', BAR = '#2b2a30', LEG = '#d9707a', LEGS = '#a84c58';
    const E0 = s.expr || 'neutral', E = { happy: 'grin', proud: 'smirk', smug: 'smirk', angry: 'stern' }[E0] || E0, pk = s.peck || 0, fl = s.flap || 0;
    g.save(); if (s.face < 0) { g.translate(560, 0); g.scale(-1, 1); }
    // far wing when flapping
    if (fl > .2) { g.save(); g.translate(330, 486); g.rotate(fl * 1.15 + .1); g.translate(-330, -486); for (let i = 0; i < 4; i++) fth(318 - i * 20, 492, 120 - i * 22, 520 - i * 10, 22, 8, i % 2 ? WS : '#666d7e', '#555b6a'); g.restore(); }
    // legs
    [[252, false], [298, true]].forEach(([hx, nr]) => { const c = nr ? [LEG, LEGS] : [LEGS, '#8a3c46']; limb(hx, 640, hx + 4, 736, 16, ...c);
      [[34, 10], [26, -2], [20, 20], [-20, 8]].forEach(([dx, dy]) => limb(hx + 4, 740, hx + 4 + dx, 748 + dy, 8, ...c)); });
    g.save(); g.translate(270, 640); g.rotate(pk * .22); g.translate(-270, -640);
    // tail with dark terminal band
    const tl = () => { g.beginPath(); g.moveTo(150, 540); g.lineTo(46, 580); g.quadraticCurveTo(24, 626, 52, 666); g.lineTo(160, 616); g.closePath(); }; cel(tl, WS, '#5d6476', [30, 548, 156, 648], .5, 7);
    g.save(); tl(); g.clip(); g.beginPath(); g.moveTo(84, 560); g.lineTo(20, 600); g.lineTo(40, 680); g.lineTo(98, 650); g.closePath(); g.fillStyle = BAR; g.fill(); g.restore(); tl(); outline(g, 7);
    // body
    const bd = () => { g.beginPath(); g.moveTo(132, 556); g.bezierCurveTo(150, 456, 286, 424, 360, 452); g.bezierCurveTo(432, 478, 444, 590, 384, 640); g.bezierCurveTo(330, 682, 214, 680, 166, 640); g.bezierCurveTo(138, 618, 126, 590, 132, 556); g.closePath(); };
    cel(bd, LIT, SH, [126, 424, 444, 682], .58, 8);
    // folded wing with 2 black bars; raised when flapping
    g.save(); g.translate(336, 486); g.rotate(fl * 1.3); g.translate(-336, -486);
    if (fl > .2) for (let i = 0; i < 4; i++) fth(318 - i * 20, 500 + i * 4, 104 - i * 20, 540 + i * 8, 24, 8, i % 2 ? '#5e6577' : '#6c7385', '#4f5566');
    const wg = () => { g.beginPath(); g.moveTo(344, 474); g.bezierCurveTo(396, 494, 384, 572, 320, 600); g.bezierCurveTo(260, 624, 160, 626, 92, 606); g.bezierCurveTo(150, 584, 236, 500, 344, 474); g.closePath(); };
    cel(wg, WL, WS, [92, 474, 396, 626], .55, 7);
    g.save(); wg(); g.clip(); g.beginPath(); g.moveTo(190, 580); g.lineTo(92, 616); g.lineTo(80, 640); g.lineTo(220, 640); g.closePath(); g.fillStyle = '#5c6274'; g.fill();
    g.lineCap = 'round'; g.lineWidth = 15; g.strokeStyle = BAR; [[300, 500, 262, 610], [256, 516, 222, 616]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 - 18, (b + d) / 2, c, d); g.stroke(); }); g.restore(); wg(); outline(g, 7);
    g.restore();
    // neck + head (peck)
    g.save(); g.translate(352, 472); g.rotate(pk * 1.25); g.translate(-352, -472);
    const nk = () => { g.beginPath(); g.moveTo(300, 470); g.bezierCurveTo(310, 420, 350, 390, 380, 382); g.lineTo(446, 410); g.bezierCurveTo(446, 450, 430, 486, 410, 512); g.bezierCurveTo(380, 520, 330, 506, 300, 470); g.closePath(); };
    cel(nk, HD, HDS, [300, 382, 446, 520], .55, 8);
    g.save(); nk(); g.clip(); const ir = (col, dx, dy, rx, ry, rot) => { g.beginPath(); g.ellipse(dx, dy, rx, ry, rot, 0, 7); g.fillStyle = col; g.fill(); };
    ir('#4fa07c', 392, 452, 46, 28, -.6); ir('#9a5ab0', 368, 486, 40, 18, -.5); ir('rgba(255,255,255,.28)', 404, 438, 22, 7, -.7); g.restore();
    const hd = () => { g.beginPath(); g.ellipse(424, 396, 46, 42, -.1, 0, 7); }; cel(hd, HD, HDS, [378, 354, 470, 438], .55, 8);
    const bk = () => { g.beginPath(); g.moveTo(462, 392); g.quadraticCurveTo(494, 394, 508, 412); g.quadraticCurveTo(494, 420, 462, 416); g.closePath(); }; cel(bk, '#4a4549', '#2e2a2d', [462, 392, 508, 420], .5, 5);
    g.beginPath(); g.ellipse(466, 392, 13, 9, -.2, 0, 7); g.fillStyle = '#f1eee6'; g.fill(); outline(g, 4);
    birdEye(g, 432, 388, s, E, HD, '#c8ccd8', '#ee7a1e', 13);
    if (s.cap === 'pilot') { const cp = () => { g.beginPath(); g.moveTo(376, 400); g.quadraticCurveTo(380, 340, 430, 340); g.quadraticCurveTo(470, 342, 474, 384); g.quadraticCurveTo(430, 370, 376, 400); g.closePath(); }; cel(cp, '#7a5434', '#563a22', [376, 340, 474, 400], .55, 6);
      [[408, 360], [448, 360]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 15, 0, 7); g.fillStyle = '#9ad0e8'; g.fill(); outline(g, 5); g.beginPath(); g.arc(x - 4, y - 4, 4, 0, 7); g.fillStyle = '#fff'; g.fill(); }); g.beginPath(); g.moveTo(423, 360); g.lineTo(433, 360); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
    g.restore(); g.restore();
    g.restore();
  }

  // ---- Ayam: kartu 2D bergaya kit karakter (tinta + cel 2 tone), siluet ayam asli (profil menghadap kanan).
  // state: frozen (karkas dicabuti dalam plastik), running+run, peck(0..1), flap(0..1), expr, talk, blink, look, face, breed:'white'|'red'
  function drawChicken(g, s = {}) {
    const cel = (pathFn, lit, sh, bb, cut, lw = 7) => { celFill(g, pathFn, lit, sh, bb, cut); pathFn(); outline(g, lw); };
    const limb = (x1, y1, x2, y2, w, lit, sh) => { g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = w + 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = sh; g.stroke();
      const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny) || 1, o = w * .2; g.beginPath(); g.moveTo(x1 - nx / L * o, y1 - ny / L * o); g.lineTo(x2 - nx / L * o, y2 - ny / L * o); g.lineWidth = w * .5; g.strokeStyle = lit; g.stroke(); };
    g.save(); if (s.face < 0) { g.translate(560, 0); g.scale(-1, 1); }
    if (s.frozen) {
      const SK = '#f4c89e', SKS = '#d29261', BONE = '#fbf1df';
      // foam tray
      const tr = () => { g.beginPath(); g.roundRect(66, 640, 428, 104, 26); }; cel(tr, '#f1f2ee', '#cfd3cf', [66, 640, 494, 744], .6, 7);
      g.beginPath(); g.roundRect(96, 652, 368, 70, 18); g.fillStyle = '#dfe3df'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(27,21,25,.35)'; g.stroke();
      // wings tucked under the sides
      [-1, 1].forEach(k => { const w = () => { g.beginPath(); g.moveTo(280 + k * 120, 560); g.quadraticCurveTo(280 + k * 196, 580, 280 + k * 186, 650); g.quadraticCurveTo(280 + k * 150, 668, 280 + k * 112, 640); g.closePath(); }; cel(w, SK, SKS, [280 + Math.min(k * 112, k * 196), 560, 280 + Math.max(k * 112, k * 196), 668], .55, 7); });
      // carcass (breast up)
      const bd = () => { g.beginPath(); g.moveTo(280, 452); g.bezierCurveTo(400, 452, 452, 540, 440, 600); g.bezierCurveTo(428, 668, 350, 690, 280, 690); g.bezierCurveTo(210, 690, 132, 668, 120, 600); g.bezierCurveTo(108, 540, 160, 452, 280, 452); g.closePath(); };
      cel(bd, SK, SKS, [108, 452, 452, 690], .6, 8);
      g.beginPath(); g.moveTo(282, 470); g.quadraticCurveTo(276, 560, 284, 650); g.lineWidth = 5; g.strokeStyle = 'rgba(27,21,25,.45)'; g.stroke();
      g.fillStyle = 'rgba(170,110,70,.35)'; for (let i = 0; i < 40; i++) { const a = i * 2.39996, r = 20 + (i * 37 % 120); g.beginPath(); g.arc(280 + Math.cos(a) * r * 1.2, 575 + Math.sin(a) * r * .7, 2.2, 0, 7); g.fill(); }
      // drumsticks up, with knuckle ends
      [-1, 1].forEach(k => { const hx = 280 + k * 78, kx = 280 + k * 128; limb(hx, 640, kx, 500, 84, SK, SKS); g.beginPath(); g.ellipse(hx + k * 10, 618, 44, 36, k * .5, 0, 7); g.fillStyle = SKS; g.fill();
        limb(kx, 500, kx + k * 14, 462, 20, BONE, '#e2cfb2'); [[-1], [1]].forEach(([d]) => { g.beginPath(); g.arc(kx + k * 14 + d * 11, 454, 13, 0, 7); g.fillStyle = BONE; g.fill(); outline(g, 5); }); });
      // shrink wrap
      const wr = () => { g.beginPath(); g.moveTo(84, 650); g.bezierCurveTo(80, 560, 120, 470, 150, 436); g.quadraticCurveTo(206, 410, 230, 470); g.quadraticCurveTo(280, 452, 330, 470); g.quadraticCurveTo(354, 410, 410, 436); g.bezierCurveTo(440, 470, 480, 560, 476, 650); g.lineTo(494, 700); g.quadraticCurveTo(496, 750, 440, 752); g.lineTo(120, 752); g.quadraticCurveTo(64, 750, 66, 700); g.closePath(); };
      wr(); g.fillStyle = 'rgba(196,228,248,.16)'; g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(120,175,215,.85)'; g.stroke();
      g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 10; g.beginPath(); g.moveTo(132, 560); g.quadraticCurveTo(150, 470, 230, 440); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(400, 470); g.quadraticCurveTo(440, 500, 452, 550); g.stroke();
      g.lineWidth = 3; g.strokeStyle = 'rgba(120,175,215,.7)'; [[96, 700, 130, 690], [104, 724, 140, 712], [458, 702, 424, 690], [452, 726, 418, 714]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
      g.fillStyle = '#ffffff'; [[-150, -60], [60, -120], [150, -30], [-60, 60], [110, 80], [-120, 40]].forEach(([x, y]) => { g.save(); g.translate(280 + x, 580 + y); g.rotate(.5); g.fillRect(-10, -2.5, 20, 5); g.rotate(1.57); g.fillRect(-10, -2.5, 20, 5); g.restore(); });
      // label
      g.save(); g.translate(280, 600); g.rotate(-.05); g.fillStyle = '#ffd21f'; g.beginPath(); g.roundRect(-74, -36, 148, 72, 10); g.fill(); outline(g, 5);
      g.fillStyle = INK; g.textAlign = 'center'; g.font = '900 36px Arial'; g.fillText('USA', 0, 6); g.font = '800 15px Arial'; g.fillText('FROZEN', 0, 27); g.restore();
      g.restore(); return;
    }
    const red = s.breed === 'red';
    const LIT = red ? '#c0652f' : '#f8f3e6', SH = red ? '#8c4120' : '#d8ccb2', WL = red ? '#a9542a' : '#efe7d4', WS = red ? '#743317' : '#c9bb9c';
    const TL = red ? '#3c4a40' : '#efe7d4', TS = red ? '#1f2a25' : '#c4b595', HK = red ? '#d98a3c' : '#fbf7ec', HKS = red ? '#a8622a' : '#ddd2ba';
    const CMB = '#dc3a2c', CMBS = '#a6231a', BK = '#f3b431', BKS = '#c9861b', LEG = '#f0b63c', LEGS = '#c68a1c';
    const E0 = s.expr || 'neutral', E = { happy: 'grin', proud: 'smirk', sleepy: 'deadpan', angry: 'stern' }[E0] || E0;
    const runOn = !!s.running, ph = (s.run || 0) * Math.PI * 2, bob = runOn ? -Math.abs(Math.sin(ph)) * 16 : 0;
    const pk = s.peck || 0, flap = runOn ? .55 + Math.sin(ph * 2) * .35 : (s.flap || 0), lean = (runOn ? .16 : 0) + pk * .42;
    // ---- legs (scaled yellow shanks, 3 front toes + back toe)
    const leg = (hx, o, near) => { const a = runOn ? Math.sin(ph + o) * .75 : 0, lift = runOn ? Math.max(0, Math.cos(ph + o)) * 26 : 0;
      const kx = hx + 8, ky = 738 + bob * .6, fx = kx + Math.sin(a) * 72, fy = ky + Math.cos(a) * 72 - lift, c = near ? [LEG, LEGS] : [LEGS, '#a87516'];
      limb(hx, 700 + bob, kx, ky, 32, ...c); limb(kx, ky, fx, fy, 21, ...c);
      g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.55)'; for (let i = 1; i < 4; i++) { const x = kx + (fx - kx) * i / 4, y = ky + (fy - ky) * i / 4; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y + 2); g.stroke(); }
      const curl = lift > 8 ? .7 : 0; [[46, 10], [38, -6], [30, 22], [-26, 6]].forEach(([dx, dy]) => { const tx = fx + dx * (1 - curl * .4), ty = fy + dy + Math.abs(dx) * curl * .5 + 10; limb(fx, fy + 6, tx, ty, 11, ...c); }); };
    leg(258, Math.PI, false);
    // ---- body group (lean for run/peck)
    g.save(); g.translate(-pk * 110, bob + 40); g.translate(300, 640); g.rotate(lean); g.translate(-300, -640);
    // tail: layered pointed feathers fanning up-left
    const fth = (x0, y0, x1, y1, w, bend, lit, sh) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny);
      const p = () => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx + nx / L * (w + bend), my + ny / L * (w + bend), x1, y1); g.quadraticCurveTo(mx - nx / L * (w * .5 - bend), my - ny / L * (w * .5 - bend), x0, y0); g.closePath(); };
      cel(p, lit, sh, [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)], .5, 6);
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx + nx / L * bend * .6, my + ny / L * bend * .6, x1, y1); g.lineWidth = 2.5; g.strokeStyle = 'rgba(27,21,25,.35)'; g.stroke(); };
    const tw = runOn ? Math.sin(ph * 2) * 6 : 0, tl = red ? 1.2 : .82, T2 = red ? '#141c18' : '#b3a37f';
    [[52, 404, 40, 8], [70, 340, 44, 14], [104, 296, 46, 18], [146, 286, 40, 16], [180, 318, 34, 10]].forEach(([x, y, w, b], i) => fth(184, 490, 184 + (x - 184) * tl + tw, 490 + (y - 490) * tl, w, red ? b * 1.6 : b, i % 2 ? TS : TL, i % 2 ? T2 : TS));
    // body
    const body = () => { g.beginPath(); g.moveTo(318, 432); g.bezierCurveTo(414, 436, 446, 552, 392, 618); g.bezierCurveTo(352, 668, 236, 676, 190, 642); g.bezierCurveTo(146, 610, 126, 552, 138, 500);
      g.bezierCurveTo(146, 468, 172, 456, 200, 454); g.bezierCurveTo(240, 448, 282, 426, 318, 432); g.closePath(); };
    cel(body, LIT, SH, [126, 426, 446, 676], .58, 8);
    g.save(); body(); g.clip(); g.lineWidth = 3.5; g.strokeStyle = 'rgba(27,21,25,.22)'; for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const x = 360 + r * 14 - i * 6, y = 520 + i * 30 + r * 6; g.beginPath(); g.arc(x, y, 12, .3, 2.6); g.stroke(); }
    // fluffy thigh "pants"
    [[244, 640], [300, 646]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y + 10, 30, Math.PI * 1.1, Math.PI * 1.9, true); g.stroke(); }); g.restore();
    // wing (folded, opens up on flap)
    g.save(); g.translate(318, 486); g.rotate(flap * .9); g.translate(-318, -486);
    if (flap > .25) [[0, 1], [1, .9], [2, .8]].forEach(([i, k]) => fth(296 - i * 22, 520 + i * 8, 170 - i * 24, 600 + i * 16 - flap * 30 * k, 30, 8, i % 2 ? WS : WL, WS));
    const wg = () => { g.beginPath(); g.moveTo(312, 470); g.bezierCurveTo(372, 474, 380, 548, 336, 584); g.bezierCurveTo(300, 612, 232, 622, 186, 606); g.bezierCurveTo(222, 582, 252, 512, 312, 470); g.closePath(); };
    cel(wg, WL, WS, [186, 470, 380, 622], .55, 7);
    g.lineWidth = 3.5; g.strokeStyle = 'rgba(27,21,25,.4)'; [[0, 0], [1, 0], [2, 0]].forEach(([i]) => { g.beginPath(); g.moveTo(330 - i * 18, 520 + i * 14); g.quadraticCurveTo(300 - i * 20, 560 + i * 12, 220 - i * 10, 600 + i * 2); g.stroke(); });
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(300 + i * 16, 512 + i * 8, 14, .2, 2.4); g.stroke(); }
    g.restore();
    // neck + head group (peck)
    g.save(); g.translate(322, 456); g.rotate(pk * 1.5); g.translate(-322, -456);
    // neck: short and thick, hackle hem with pointed feathers over the shoulders
    const nk = () => { g.beginPath(); g.moveTo(352, 360); g.bezierCurveTo(300, 380, 284, 440, 278, 476); g.lineTo(296, 500); g.lineTo(312, 482); g.lineTo(330, 508); g.lineTo(348, 486); g.lineTo(368, 510); g.lineTo(386, 488); g.lineTo(406, 500); g.lineTo(416, 470);
      g.bezierCurveTo(426, 440, 430, 400, 414, 380); g.closePath(); };
    cel(nk, HK, HKS, [278, 352, 430, 510], .55, 7);
    g.lineWidth = 3; g.strokeStyle = 'rgba(27,21,25,.3)'; [[312, 440, 312, 478], [340, 444, 334, 490], [368, 446, 362, 494], [394, 440, 390, 482]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d); g.stroke(); });
    g.save(); g.translate(-4, 46);
    // comb behind skull
    const cb = () => { g.beginPath(); g.moveTo(336, 300); g.quadraticCurveTo(316, 272, 330, 254); g.quadraticCurveTo(346, 262, 350, 276); g.quadraticCurveTo(352, 236, 372, 230); g.quadraticCurveTo(382, 248, 380, 266);
      g.quadraticCurveTo(394, 230, 414, 236); g.quadraticCurveTo(418, 256, 404, 274); g.quadraticCurveTo(428, 254, 444, 266); g.quadraticCurveTo(440, 288, 418, 298); g.closePath(); };
    cel(cb, CMB, CMBS, [316, 230, 444, 300], .55, 7);
    // skull
    const hd = () => { g.beginPath(); g.ellipse(384, 322, 58, 52, -.12, 0, 7); }; cel(hd, HK, HKS, [326, 270, 442, 374], .56, 8);
    // earlobe
    g.beginPath(); g.ellipse(352, 346, 11, 14, .2, 0, 7); g.fillStyle = red ? '#e05a46' : '#f6f1e6'; g.fill(); outline(g, 4);
    // beak (opens to squawk / talk)
    const op = Math.max(s.talk ? (.5 + .5 * Math.sin((s.t || 0) * 22)) * .7 : 0, E === 'stern' ? .55 : 0, E === 'shock' ? .8 : 0);
    g.save(); g.translate(432, 336); g.rotate(op * .5); const lb = () => { g.beginPath(); g.moveTo(-2, -2); g.quadraticCurveTo(30, 2, 42, 10); g.quadraticCurveTo(22, 22, -4, 16); g.closePath(); }; cel(lb, BK, BKS, [-4, -2, 42, 22], .6, 6); g.restore();
    if (op > .2) { g.beginPath(); g.moveTo(434, 336); g.lineTo(470, 334 + op * 14); g.lineTo(436, 346); g.closePath(); g.fillStyle = '#7a2a2a'; g.fill(); }
    const ub = () => { g.beginPath(); g.moveTo(428, 302); g.quadraticCurveTo(470, 300, 494, 336); g.quadraticCurveTo(482, 340, 470, 336); g.quadraticCurveTo(450, 334, 430, 340); g.closePath(); }; cel(ub, BK, BKS, [428, 300, 494, 342], .6, 6);
    g.beginPath(); g.arc(448, 314, 3, 0, 7); g.fillStyle = INK; g.fill();
    // wattles
    const sw = runOn ? Math.sin(ph) * 6 : 0; [[424 + sw, 370, 16, 26], [444 + sw, 362, 13, 22]].forEach(([x, y, rx, ry]) => { const p = () => { g.beginPath(); g.ellipse(x, y, rx, ry, .15, 0, 7); }; cel(p, CMB, CMBS, [x - rx, y - ry, x + rx, y + ry], .55, 6); });
    // eye: amber iris, half lid (kit), feather brow
    const ex = 404, ey = 314, lk = (s.look || 0) * 3;
    if (s.blink || E === 'deadpan' && E0 === 'sleepy') { g.lineWidth = 6.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex - 15, ey + 2); g.quadraticCurveTo(ex, ey + 9, ex + 15, ey + 2); g.stroke(); }
    else if (E === 'grin') { g.lineWidth = 6.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(ex - 15, ey + 5); g.quadraticCurveTo(ex, ey - 9, ex + 15, ey + 5); g.stroke(); }
    else { const R = E === 'shock' ? 17 : 14; g.beginPath(); g.arc(ex, ey, R, 0, 7); g.fillStyle = '#f2a637'; g.fill(); outline(g, 5); g.beginPath(); g.arc(ex + 2 + lk, ey + 1, E === 'shock' ? 5 : 7, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(ex + 4 + lk, ey - 3, 2.4, 0, 7); g.fillStyle = '#fff'; g.fill();
      if (E !== 'shock') { const lid = { neutral: .22, smirk: .5, deadpan: .62, stern: .48, sad: .45, worried: .2 }[E] ?? .28, t = { stern: 9, sad: -8, worried: -7 }[E] ?? 0, ly = ey - 14 + lid * 18;
        g.beginPath(); g.moveTo(ex - 20, ly - 26); g.lineTo(ex + 20, ly - 26); g.lineTo(ex + 20, ly + t * .5); g.quadraticCurveTo(ex, ly - 3, ex - 20, ly - t * .5); g.closePath(); g.fillStyle = HK; g.fill();
        g.beginPath(); g.moveTo(ex - 18, ly - t * .5); g.quadraticCurveTo(ex, ly - 4, ex + 18, ly + t * .5); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }
    const B = { grin: [-4, -6], smirk: [4, -6], deadpan: [3, 3], shock: [-16, -14], stern: [-8, 12], sad: [10, -6], worried: [6, -10] }[E] || [0, 0];
    g.beginPath(); g.moveTo(ex - 18, ey - 30 + B[0]); g.lineTo(ex + 18, ey - 30 + B[1]); g.lineCap = 'round'; g.lineWidth = 13; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = red ? '#f0b070' : '#ffffff'; g.stroke();
    g.restore();
    g.restore();
    g.restore(); // body group
    leg(306, 0, true);
    g.restore();
  }

  root.YTChars = { drawEmu, drawEmuV1, drawPigeonV1, drawBear, drawBearV1, drawPigeon, drawChicken, drawChickenV1, drawChar, LOOKS, INK, W: 560, H: 840, MUKA, mukaMix, wajah: { eyesP, browsP, mouthP } };
})(typeof window !== 'undefined' ? window : globalThis);
