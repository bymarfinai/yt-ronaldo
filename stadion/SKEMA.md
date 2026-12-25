# Resep stadion: arti tiap isian

Data di `stadion/data/*.json` (satu objek per stadion). Nama stadion hanya label data; di modelnya tidak ada nama, lambang, atau tulisan.

{
 "id": "slug-of-stadium",                       // lower-case a-z0-9-
 "nama": "Stadium name", "kota": "City", "tim": ["Team key", ...], "kapasitas": 60704,
 "bentuk": "kotak" | "kotakIsi" | "bulat" | "oval",
     // kotak = separate stands, OPEN corners; kotakIsi = rectangular, corners filled with seats; bulat = continuous rounded bowl close to the pitch; oval = big oval bowl far from the pitch (usually with running track)
 "lintasan": null | "#hex",                     // running track colour if there is one
 "sisi": { "U": {...}, "S": {...}, "B": {...}, "T": {...} },
     // U = main stand (dressing rooms, tunnel, benches); S = opposite long side; B and T = the two ends, B is on the LEFT and T on the RIGHT when you stand on the pitch looking at the main stand U.
     // each side: { "tingkat": 0-4 (seating tiers; 0 = no stand there), "ukuran": 1-5 (height: 1 = ~3-8 rows, 2 = ~15 rows, 3 = ~30 rows, 4 = ~50 rows, 5 = giant), "atap": true|false, "kotakVip": true|false, "catatan": "" }
 "atap": { "jenis": "tanpa" | "gelang" | "datar" | "pelana" | "tenda" | "kabel" | "lengkung" | "tutup", "warna": "#hex", "tembusPandang": true|false, "rangka": "atas" | "bawah" | "tanpa", "warnaRangka": "#hex" },
     // gelang = one continuous ring roof; datar = flat/slanted cantilever roof per stand; pelana = old pitched roof with posts at the front; tenda = fabric membrane with peaks; kabel = spoke-wheel cable roof (membrane + cables, often masts); lengkung = curved/arched shell roof; tutup = retractable or fully closed. tembusPandang = translucent/transparent (part). rangka = big visible steel trusses above / below the roof
 "kursi": { "warna": ["#hex main", "#hex second", ...max 4], "pola": "polos" | "acak" | "blok" | "garis" | "tingkat" },
     // acak = random mosaic mix; blok = alternating sections; garis = rows; tingkat = one colour per tier
 "fasad": { "jenis": "beton" | "kolom" | "bata" | "kaca" | "panel" | "sirip" | "bantal" | "jaring" | "lengkung" | "terbuka", "warna": "#hex", "warna2": "#hex", "warna3": "#hex or null" },
     // outer face: beton = bare/painted concrete frame; kolom = tall vertical ribs/pillars; bata = brick; kaca = glass; panel = metal/coloured cladding panels; sirip = horizontal fins/louvres/bands; bantal = diamond inflated cushions or diamond pattern; jaring = steel lattice / mesh / cable net; lengkung = arches; terbuka = open back of the stands, no facade
 "ciri": [ { "jenis": "...", "sisi": "U|S|B|T|sudut|keliling|null", "jumlah": n, "warna": "#hex", "catatan": "" } ],
     // the things that make people recognise it. jenis from: lengkungRaksasa (giant arch(es) over the stadium), tiangKabel (tall masts with cables, outside), menaraSpiral (cylindrical towers with spiral ramps), menaraLampu (floodlight pylons), menara (single tall tower), rampa (zigzag or spiral ramps), rangkaRaksasa (giant roof truss/beam visible), tebing (rock cliff), kolamAir (water/moat), layarGantung (hanging cube screen), layarBesar (big screens), layarKeliling (ring screen), cincinLampu (lit ring), tribunBerdiri (single big standing end), tribunMiring (extra steep), gedungMenempel (building/hotel/tower attached), patungPolos (statue plaza), gapura (monumental gate), tenda (fabric peaks), pohonPalem, lengkungKecil (row of arches), warnaTingkat, lain. 0-6 entries, strongest first. No logos, crests, letters or text on seats: skip those.
 "sekitar": [any of "sungai","danau","laut","bukit","gunung","rumah","gedung","taman","gurun","parkir","pabrik","kebun"],
 "dalam": { "gaya": "modern" | "klasik" | "sederhana", "terowongan": "tengah" | "sudut" | "tangga" | "tiup" | "kaca", "ganti": "kotak" | "lingkaran", "warna1": "#hex home colour", "warna2": "#hex", "catatan": "what is known about tunnel, dressing room, press room (short)" },
     // terowongan: tengah = at halfway line at pitch level; sudut = from a corner; tangga = players come up/down stairs; tiup = inflatable/extendable canopy tunnel; kaca = glass-walled tunnel club. ganti = home dressing room seats along the walls (kotak) or in a circle/oval (lingkaran)
 "catatan": "one or two sentences: overall look, asymmetries, anything the fields miss",
 "yakin": 0.0-1.0
}
