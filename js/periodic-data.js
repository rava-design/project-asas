export const ELEMENT_CATEGORIES = [
  { id: 'alkali', label: 'Logam Alkali', shortLabel: 'Alkali' },
  { id: 'alkaline-earth', label: 'Logam Alkali Tanah', shortLabel: 'Alkali Tanah' },
  { id: 'transition', label: 'Logam Transisi', shortLabel: 'Transisi' },
  { id: 'post-transition', label: 'Logam Pascatransisi', shortLabel: 'Pascatransisi' },
  { id: 'metalloid', label: 'Metaloid', shortLabel: 'Metaloid' },
  { id: 'nonmetal', label: 'Nonlogam', shortLabel: 'Nonlogam' },
  { id: 'halogen', label: 'Halogen', shortLabel: 'Halogen' },
  { id: 'noble-gas', label: 'Gas Mulia', shortLabel: 'Gas Mulia' },
  { id: 'lanthanide', label: 'Lantanida', shortLabel: 'Lantanida' },
  { id: 'actinide', label: 'Aktinida', shortLabel: 'Aktinida' },
];

export const CATEGORY_MAP = Object.fromEntries(ELEMENT_CATEGORIES.map((c) => [c.id, c]));

// Format ringkas:
// [atomicNumber, symbol, nameID, intlName, atomicMass, group, period, gridRow, gridCol, block, categoryId, shells, electronConfig, valenceElectrons, phase, radiusPm, ionizationKj, electronegativity, affinityKj, physicalProps, chemicalProps, uses]
const RAW_ELEMENTS = [
  [
    1, 'H', 'Hidrogen', 'Hydrogen', '1.008', 1, 1, 1, 1, 's', 'nonmetal',
    [1], '1s¹', '1', 'Gas', 53, 1312, 2.20, 73,
    'Gas tidak berwarna, tidak berbau, sangat ringan (densitas 0,0899 g/L), titik leleh -259,16 °C, titik didih -252,87 °C.',
    'Sangat mudah terbakar membentuk air (H₂O); memiliki 1 elektron valensi dan cenderung membentuk ikatan kovalen atau ion H⁺/H⁻.',
    'Bahan baku pembuatan amonia (pupuk), hidrogenasi minyak nabati, sel bahan bakar (fuel cell), dan pengisi balon cuaca.'
  ],
  [
    2, 'He', 'Helium', 'Helium', '4.0026', 18, 1, 1, 18, 's', 'noble-gas',
    [2], '1s²', '2', 'Gas', 31, 2372, null, 0,
    'Gas mulia tidak berwarna dan tidak berbau dengan titik didih terendah dari semua unsur (-268,93 °C).',
    'Sangat stabil dan inert karena kulit K terisi penuh (aturan duplet); hampir tidak membentuk senyawa kimia.',
    'Pendingin magnet superkonduktor pada mesin MRI, pengisi balon udara/cuaca, serta gas pelindung pengelasan.'
  ],
  [
    3, 'Li', 'Litium', 'Lithium', '6.94', 1, 2, 2, 1, 's', 'alkali',
    [2, 1], '[He] 2s¹', '1', 'Padat', 167, 520, 0.98, 60,
    'Logam paling ringan dan sangat lunak berwarna putih keperakan; mengapung di air; titik leleh 180,5 °C.',
    'Sangat reaktif, mudah melepaskan 1 elektron valensi membentuk kation Li⁺ dengan bilangan oksidasi +1; bereaksi cepat dengan air.',
    'Katoda baterai isi ulang ponsel dan kendaraan listrik (Li-ion), kaca tahan panas, pelumas gemuk suhu tinggi, serta terapi gangguan bipolar.'
  ],
  [
    4, 'Be', 'Berilium', 'Beryllium', '9.0122', 2, 2, 2, 2, 's', 'alkaline-earth',
    [2, 2], '[He] 2s²', '2', 'Padat', 112, 900, 1.57, 0,
    'Logam abu-abu baja yang ringan, keras, getas, dan memiliki titik leleh tinggi (1.287 °C).',
    'Memiliki 2 elektron valensi dengan bilangan oksidasi +2; senyawanya cenderung berkarakter kovalen karena ukuran ion Be²⁺ sangat kecil.',
    'Jendela tabung sinar-X (transparan terhadap sinar-X), paduan tembaga-berilium untuk pegas non-percikan, dan komponen dirgantara.'
  ],
  [
    5, 'B', 'Boron', 'Boron', '10.81', 13, 2, 2, 13, 'p', 'metalloid',
    [2, 3], '[He] 2s² 2p¹', '3', 'Padat', 87, 801, 2.04, 27,
    'Padatan metaloid keras berwarna hitam kecokelatan (kristalin) atau cokelat (amorf) dengan titik leleh sangat tinggi (2.076 °C).',
    'Bersifat semikonduktor; membentuk senyawa kovalen yang sering kekurangan elektron seperti BF₃ dan asam borat.',
    'Bahan kaca borosilikat (peralatan gelas laboratorium & Pyrex), fiberglass, detergen boraks, serta penyerap neutron di reaktor nuklir.'
  ],
  [
    6, 'C', 'Karbon', 'Carbon', '12.011', 14, 2, 2, 14, 'p', 'nonmetal',
    [2, 4], '[He] 2s² 2p²', '4', 'Padat', 67, 1086, 2.55, 122,
    'Memiliki berbagai alotrop berbeda drastis: grafit (hitam, lunak, penghantar listrik) dan intan (transparan, terkeras di alam).',
    'Memiliki 4 elektron valensi yang mampu membentuk ikatan kovalen tunggal, rangkap dua, hingga rangkap tiga serta rantai panjang (katenasi).',
    'Tulang punggung seluruh senyawa organik dan makhluk hidup, bahan bakar fosil, baja (paduan besi-karbon), pensil grafit, dan serat karbon.'
  ],
  [
    7, 'N', 'Nitrogen', 'Nitrogen', '14.007', 15, 2, 2, 15, 'p', 'nonmetal',
    [2, 5], '[He] 2s² 2p³', '5', 'Gas', 56, 1402, 3.04, 7,
    'Gas diatomik (N₂) tidak berwarna, tidak berbau, dan tidak berasa yang menyusun sekitar 78% volume atmosfer bumi.',
    'Ikatan rangkap tiga N≡N sangat kuat sehingga relatif inert pada suhu ruang; dalam senyawa memiliki bilangan oksidasi -3 hingga +5.',
    'Bahan baku pupuk urea dan amonia, nitrogen cair sebagai pendingin kriogenik, serta atmosfer inert kemasan makanan.'
  ],
  [
    8, 'O', 'Oksigen', 'Oxygen', '15.999', 16, 2, 2, 16, 'p', 'nonmetal',
    [2, 6], '[He] 2s² 2p⁴', '6', 'Gas', 48, 1314, 3.44, 141,
    'Gas tidak berwarna (cairannya biru pucat dan bersifat paramagnetik), menyusun sekitar 21% atmosfer bumi.',
    'Sangat elektronegatif (3,44); oksidator kuat yang bereaksi dengan hampir semua unsur membentuk oksida (bilangan oksidasi umum -2).',
    'Respirasi makhluk hidup, tabung oksigen medis, proses pembakaran, pengelasan logam, dan pembuatan baja.'
  ],
  [
    9, 'F', 'Fluorin', 'Fluorine', '18.998', 17, 2, 2, 17, 'p', 'halogen',
    [2, 7], '[He] 2s² 2p⁵', '7', 'Gas', 42, 1681, 3.98, 328,
    'Gas diatomik kuning pucat yang sangat beracun dan korosif; titik didih -188,1 °C.',
    'Unsur paling elektronegatif di seluruh tabel periodik (3,98); sangat reaktif dan selalu memiliki bilangan oksidasi -1 dalam senyawa.',
    'Senyawa fluorida pada pasta gigi pencegah karies gigi, pelapis antilengket PTFE (Teflon), dan pendingin industri.'
  ],
  [
    10, 'Ne', 'Neon', 'Neon', '20.180', 18, 2, 2, 18, 'p', 'noble-gas',
    [2, 8], '[He] 2s² 2p⁶', '8', 'Gas', 38, 2081, null, 0,
    'Gas mulia tidak berwarna dan tidak berbau; memancarkan cahaya jingga-kemerahan terang saat dialiri listrik bertegangan tinggi.',
    'Memiliki konfigurasi oktet penuh pada kulit valensi sehingga sangat stabil dan tidak membentuk senyawa netral stabil.',
    'Lampu reklame neon, indikator tegangan tinggi, penangkal petir, serta pendingin kriogenik.'
  ],
  [
    11, 'Na', 'Natrium', 'Sodium', '22.990', 1, 3, 3, 1, 's', 'alkali',
    [2, 8, 1], '[Ne] 3s¹', '1', 'Padat', 190, 496, 0.93, 53,
    'Logam lunak berwarna putih keperakan yang mudah diiris dengan pisau; titik leleh rendah (97,79 °C).',
    'Logam alkali sangat reaktif; bereaksi hebat dengan air menghasilkan gas H₂ dan NaOH, selalu membentuk kation Na⁺ (+1).',
    'Garam dapur (NaCl), soda kue (NaHCO₃), lampu jalan natrium bertekanan tinggi, dan cairan penukar panas reaktor nuklir.'
  ],
  [
    12, 'Mg', 'Magnesium', 'Magnesium', '24.305', 2, 3, 3, 2, 's', 'alkaline-earth',
    [2, 8, 2], '[Ne] 3s²', '2', 'Padat', 145, 738, 1.31, 0,
    'Logam ringan berwarna putih keperakan (densitas 1,74 g/cm³), cukup kuat bila dipadukan dengan aluminium.',
    'Melepaskan 2 elektron valensi membentuk ion Mg²⁺; terbakar dengan nyala putih sangat terang di udara.',
    'Paduan ringan rangka pesawat dan laptop, kembang api, antasida obat maag Mg(OH)₂, serta atom pusat klorofil tumbuhan.'
  ],
  [
    13, 'Al', 'Aluminium', 'Aluminium', '26.982', 13, 3, 3, 13, 'p', 'post-transition',
    [2, 8, 3], '[Ne] 3s² 3p¹', '3', 'Padat', 118, 578, 1.61, 43,
    'Logam pascatransisi ringan berwarna keperakan, mudah ditempa, konduktor panas dan listrik yang baik.',
    'Membentuk lapisan tipis Al₂O₃ di permukaan yang melindunginya dari korosi lanjut; bersifat amfoter dengan biloks +3.',
    'Kaleng minuman, aluminium foil, kusen jendela, badan pesawat terbang, dan kabel transmisi listrik.'
  ],
  [
    14, 'Si', 'Silikon', 'Silicon', '28.085', 14, 3, 3, 14, 'p', 'metalloid',
    [2, 8, 4], '[Ne] 3s² 3p²', '4', 'Padat', 111, 787, 1.90, 134,
    'Metaloid kristalin abu-abu kebiruan berkilau logam; keras dan getas dengan titik leleh 1.414 °C.',
    'Memiliki 4 elektron valensi; membentuk jaringan kovalen mirip intan dan senyawa silikat penyusun utama kerak bumi.',
    'Semikonduktor utama cip prosesor komputer dan ponsel, panel surya fotovoltaik, kaca (SiO₂), dan polimer silikon.'
  ],
  [
    15, 'P', 'Fosfor', 'Phosphorus', '30.974', 15, 3, 3, 15, 'p', 'nonmetal',
    [2, 8, 5], '[Ne] 3s² 3p³', '5', 'Padat', 98, 1012, 2.19, 72,
    'Memiliki beberapa alotrop: fosfor putih (lilin beracun, menyala dalam gelap) dan fosfor merah (bubuk stabil).',
    'Nonlogam reaktif dengan bilangan oksidasi umum -3, +3, dan +5; fosfor putih mudah terbakar spontan di udara.',
    'Pupuk fosfat, bidang gesek korek api (fosfor merah), serta komponen penting DNA, RNA, tulang, dan ATP sel.'
  ],
  [
    16, 'S', 'Belerang', 'Sulfur', '32.06', 16, 3, 3, 16, 'p', 'nonmetal',
    [2, 8, 6], '[Ne] 3s² 3p⁴', '6', 'Padat', 88, 1000, 2.58, 200,
    'Padatan nonlogam kristalin berwarna kuning cerah berbentuk cincin S₈, tidak larut dalam air.',
    'Memiliki bilangan oksidasi -2, +4, dan +6; mudah bereaksi dengan banyak logam membentuk sulfida serta terbakar dengan nyala biru menjadi SO₂.',
    'Bahan baku asam sulfat (H₂SO₄), vulkanisasi karet ban, korek api, fungisida pertanian, dan salep penyakit kulit.'
  ],
  [
    17, 'Cl', 'Klorin', 'Chlorine', '35.45', 17, 3, 3, 17, 'p', 'halogen',
    [2, 8, 7], '[Ne] 3s² 3p⁵', '7', 'Gas', 79, 1251, 3.16, 349,
    'Gas diatomik (Cl₂) berwarna kuning kehijauan dengan bau menyengat, lebih berat daripada udara.',
    'Memiliki afinitas elektron tertinggi di seluruh tabel periodik (349 kJ/mol); oksidator kuat yang mudah menangkap 1 elektron menjadi Cl⁻.',
    'Disinfektan air minum dan kolam renang, pemutih pakaian (NaOCl), pembuatan plastik PVC, dan komponen garam dapur.'
  ],
  [
    18, 'Ar', 'Argon', 'Argon', '39.948', 18, 3, 3, 18, 'p', 'noble-gas',
    [2, 8, 8], '[Ne] 3s² 3p⁶', '8', 'Gas', 71, 1521, null, 0,
    'Gas mulia tidak berwarna dan tidak berbau; gas mulia paling melimpah di atmosfer bumi (~0,93%).',
    'Memiliki konfigurasi oktet stabil (2 · 8 · 8) sehingga sangat inert dan hampir tidak bereaksi secara kimiawi.',
    'Pengisi bola lampu pijar agar filamen tidak teroksidasi, pelindung pengelasan TIG/MIG, dan pengisi jendela kaca ganda.'
  ],
  [
    19, 'K', 'Kalium', 'Potassium', '39.098', 1, 4, 4, 1, 's', 'alkali',
    [2, 8, 8, 1], '[Ar] 4s¹', '1', 'Padat', 243, 419, 0.82, 48,
    'Logam alkali sangat lunak berwarna putih keperakan; titik leleh rendah (63,5 °C) dan densitas lebih ringan dari air.',
    'Sangat reaktif dengan air menghasilkan gas hidrogen yang terbakar dengan nyala ungu pucat; selalu membentuk ion K⁺.',
    'Pupuk NPK (kalium klorida), elektrolit penting saraf dan otot tubuh manusia, serta bahan sabun lunak (KOH).'
  ],
  [
    20, 'Ca', 'Kalsium', 'Calcium', '40.078', 2, 4, 4, 2, 's', 'alkaline-earth',
    [2, 8, 8, 2], '[Ar] 4s²', '2', 'Padat', 194, 590, 1.00, 2,
    'Logam alkali tanah abu-abu keperakan yang cukup keras dibanding logam alkali, titik leleh 842 °C.',
    'Bereaksi dengan air membentuk Ca(OH)₂ dan H₂; mudah melepas 2 elektron valensi menjadi ion Ca²⁺.',
    'Mineral utama pembentuk tulang dan gigi, bahan semen dan kapur bangunan (CaCO₃/CaO), serta zat pengikat pada industri baja.'
  ],
  [
    21, 'Sc', 'Skandium', 'Scandium', '44.956', 3, 4, 4, 3, 'd', 'transition',
    [2, 8, 9, 2], '[Ar] 3d¹ 4s²', '3', 'Padat', 184, 633, 1.36, 18,
    'Logam transisi ringan berwarna putih keperakan yang cepat berubah kekuningan jika terpapar udara.',
    'Umumnya memiliki bilangan oksidasi +3 (membentuk ion Sc³⁺ dengan konfigurasi stabil menyerupai Argon).',
    'Paduan aluminium-skandium berkekuatan tinggi untuk komponen pesawat ruang angkasa dan rangka sepeda balap.'
  ],
  [
    22, 'Ti', 'Titanium', 'Titanium', '47.867', 4, 4, 4, 4, 'd', 'transition',
    [2, 8, 10, 2], '[Ar] 3d² 4s²', '4', 'Padat', 176, 659, 1.54, 8,
    'Logam transisi berkilau perak dengan rasio kekuatan terhadap massa yang sangat tinggi serta titik leleh 1.668 °C.',
    'Sangat tahan korosi termasuk terhadap air laut karena lapisan oksida TiO₂ pelindung; biloks utama +4.',
    'Implan tulang dan gigi biokompatibel, rangka pesawat jet, peralatan olahraga, serta pigmen cat putih cerah (TiO₂).'
  ],
  [
    23, 'V', 'Vanadium', 'Vanadium', '50.942', 5, 4, 4, 5, 'd', 'transition',
    [2, 8, 11, 2], '[Ar] 3d³ 4s²', '5', 'Padat', 171, 651, 1.63, 51,
    'Logam transisi abu-abu keperakan yang ulet, cukup keras, dan tahan korosi.',
    'Memiliki banyak bilangan oksidasi (+2, +3, +4, +5) yang menghasilkan larutan berwarna khas dalam air.',
    'Campuran baja tahan guncangan untuk kunci pas, poros kendaraan, dan katalis V₂O₅ dalam pembuatan asam sulfat.'
  ],
  [
    24, 'Cr', 'Kromium', 'Chromium', '51.996', 6, 4, 4, 6, 'd', 'transition',
    [2, 8, 13, 1], '[Ar] 3d⁵ 4s¹', '6', 'Padat', 166, 653, 1.66, 64,
    'Logam berwarna abu-abu baja sangat mengilap, keras, dan titik leleh tinggi (1.907 °C).',
    'Memiliki pengecualian konfigurasi setengah penuh 3d⁵ 4s¹ agar lebih stabil; biloks umum +3 dan +6 (dikromat/kromat).',
    'Unsur utama pembuat baja tahan karat (stainless steel), pelapisan krom mengilap pada kendaraan, dan pigmen cat.'
  ],
  [
    25, 'Mn', 'Mangan', 'Manganese', '54.938', 7, 4, 4, 7, 'd', 'transition',
    [2, 8, 13, 2], '[Ar] 3d⁵ 4s²', '7', 'Padat', 161, 717, 1.55, 0,
    'Logam keras dan getas berwarna abu-abu keperakan yang mirip besi.',
    'Memiliki beragam bilangan oksidasi dari +2 hingga +7 (seperti ion permanganat MnO₄⁻ berwarna ungu tua yang bersifat oksidator kuat).',
    'Deoksidator dan pengeras dalam industri baja, elektroda baterai kering (MnO₂), dan mikronutrien penting bagi tumbuhan.'
  ],
  [
    26, 'Fe', 'Besi', 'Iron', '55.845', 8, 4, 4, 8, 'd', 'transition',
    [2, 8, 14, 2], '[Ar] 3d⁶ 4s²', '8', 'Padat', 156, 762, 1.83, 15,
    'Logam transisi berwarna abu-abu keperakan yang bersifat feromagnetik kuat dan mudah ditempa.',
    'Mudah teroksidasi (berkarat) di udara lembap; membentuk ion Fe²⁺ dan Fe³⁺ yang lebih stabil.',
    'Bahan konstruksi utama baja dan besi tuang, jembatan, rel kereta api, serta inti hemoglobin pengikat oksigen dalam darah.'
  ],
  [
    27, 'Co', 'Kobalt', 'Cobalt', '58.933', 9, 4, 4, 9, 'd', 'transition',
    [2, 8, 15, 2], '[Ar] 3d⁷ 4s²', '9', 'Padat', 152, 760, 1.88, 64,
    'Logam keras berkilau abu-abu kebiruan yang bersifat feromagnetik hingga suhu 1.115 °C.',
    'Stabil pada bilangan oksidasi +2 dan +3; banyak membentuk senyawa kompleks berwarna biru atau merah muda.',
    'Katoda baterai lithium-ion, paduan magnet permanen (Alnico), pigmen biru kobalt pada keramik, serta pusat vitamin B12.'
  ],
  [
    28, 'Ni', 'Nikel', 'Nickel', '58.693', 10, 4, 4, 10, 'd', 'transition',
    [2, 8, 16, 2], '[Ar] 3d⁸ 4s²', '10', 'Padat', 149, 737, 1.91, 112,
    'Logam putih keperakan dengan sedikit kilau keemasan, keras, ulet, dan bersifat feromagnetik.',
    'Sangat tahan korosi dan oksidasi; biloks paling umum +2 dengan larutan garam berwarna hijau.',
    'Pembuatan stainless steel, baterai kendaraan listrik, koin logam, serta katalis hidrogenasi minyak nabati.'
  ],
  [
    29, 'Cu', 'Tembaga', 'Copper', '63.546', 11, 4, 4, 11, 'd', 'transition',
    [2, 8, 18, 1], '[Ar] 3d¹⁰ 4s¹', '11', 'Padat', 145, 745, 1.90, 119,
    'Logam kemerahan/jingga berkilau yang sangat lunak, ulet, dan konduktor listrik serta panas terbaik kedua setelah perak.',
    'Memiliki konfigurasi penuh 3d¹⁰ 4s¹; tahan korosi dengan membentuk patina hijau (CuCO₃·Cu(OH)₂); biloks umum +1 dan +2.',
    'Kabel penghantar listrik rumah tangga, pipa air, paduan perunggu (Cu-Sn) dan kuningan (Cu-Zn), serta papan sirkuit elektronik.'
  ],
  [
    30, 'Zn', 'Seng', 'Zinc', '65.38', 12, 4, 4, 12, 'd', 'transition',
    [2, 8, 18, 2], '[Ar] 3d¹⁰ 4s²', '12', 'Padat', 142, 906, 1.65, 0,
    'Logam putih kebiruan yang agak getas pada suhu ruang tetapi ulet di atas 100 °C; titik leleh 419,5 °C.',
    'Selalu membentuk ion Zn²⁺ karena orbital 3d sudah penuh; bersifat amfoter (larut dalam asam maupun basa kuat).',
    'Galvanisasi besi/baja atap agar tidak berkarat, anoda baterai kering, paduan kuningan, dan mineral penting imunitas tubuh.'
  ],
  [
    31, 'Ga', 'Galium', 'Gallium', '69.723', 13, 4, 4, 13, 'p', 'post-transition',
    [2, 8, 18, 3], '[Ar] 3d¹⁰ 4s² 4p¹', '3', 'Padat', 136, 579, 1.81, 29,
    'Logam lunak keperakan dengan titik leleh sangat rendah (29,76 °C) sehingga dapat meleleh di telapak tangan manusia.',
    'Memiliki perilaku kimia mirip aluminium dengan bilangan oksidasi +3 dan sifat oksida amfoter.',
    'Semikonduktor galium arsenida (GaAs) dan galium nitrida (GaN) untuk lampu LED biru, laser, dan pengisi daya cepat.'
  ],
  [
    32, 'Ge', 'Germanium', 'Germanium', '72.630', 14, 4, 4, 14, 'p', 'metalloid',
    [2, 8, 18, 4], '[Ar] 3d¹⁰ 4s² 4p²', '4', 'Padat', 125, 762, 2.01, 119,
    'Metaloid keras dan getas berwarna putih keabuan berkilau logam dengan struktur kristal mirip intan.',
    'Bersifat semikonduktor; membentuk senyawa dengan bilangan oksidasi +2 dan +4 (seperti GeO₂ dan GeCl₄).',
    'Serat optik komunikasi data, lensa kamera inframerah termal, detektor sinar gamma, dan katalis polimer.'
  ],
  [
    33, 'As', 'Arsen', 'Arsenic', '74.922', 15, 4, 4, 15, 'p', 'metalloid',
    [2, 8, 18, 5], '[Ar] 3d¹⁰ 4s² 4p³', '5', 'Padat', 114, 947, 2.18, 78,
    'Metaloid abu-abu metalik yang menyublim langsung menjadi gas pada suhu 615 °C pada tekanan normal.',
    'Menunjukkan bilangan oksidasi -3, +3, dan +5; senyawanya dikenal sangat beracun terhadap organisme biologis.',
    'Dopan semikonduktor (galium arsenida) pada perangkat frekuensi radio, pengawet kayu industri tertentu, dan kaca khusus.'
  ],
  [
    34, 'Se', 'Selenium', 'Selenium', '78.971', 16, 4, 4, 16, 'p', 'nonmetal',
    [2, 8, 18, 6], '[Ar] 3d¹⁰ 4s² 4p⁴', '6', 'Padat', 103, 941, 2.55, 195,
    'Tersedia dalam bentuk abu-abu metalik yang konduktivitas listriknya meningkat drastis saat terkena cahaya (fotokonduktif).',
    'Sifat kimianya mirip belerang dengan biloks -2, +4, dan +6; membentuk selenida dan oksida asam.',
    'Sel surya CIGS, drum mesin fotokopi, bahan tambahan sampo antiketombe (SeS₂), dan mikronutrien antioksidan.'
  ],
  [
    35, 'Br', 'Bromin', 'Bromine', '79.904', 17, 4, 4, 17, 'p', 'halogen',
    [2, 8, 18, 7], '[Ar] 3d¹⁰ 4s² 4p⁵', '7', 'Cair', 94, 1140, 2.96, 325,
    'Satu-satunya unsur nonlogam yang berwujud cair pada suhu kamar; berwarna cokelat kemerahan tua dengan uap menyengat.',
    'Halogen yang sangat reaktif (walaupun kurang kuat dibanding Cl₂ dan F₂); umumnya membentuk ion Br⁻ (-1).',
    'Bahan penghambat nyala api (flame retardant) pada plastik elektronik, bahan kimia fotografi klasik (AgBr), dan disinfektan.'
  ],
  [
    36, 'Kr', 'Kripton', 'Krypton', '83.798', 18, 4, 4, 18, 'p', 'noble-gas',
    [2, 8, 18, 8], '[Ar] 3d¹⁰ 4s² 4p⁶', '8', 'Gas', 88, 1351, 3.00, 0,
    'Gas mulia tidak berwarna dan tidak berbau dengan massa hampir tiga kali massa udara.',
    'Sangat stabil karena kulit valensi oktet, tetapi dapat bereaksi dengan fluorin dalam kondisi ekstrem membentuk KrF₂.',
    'Lampu kilat fotografi berkecepatan tinggi, laser bedah mata, dan pengisi celah kaca jendela hemat energi.'
  ],
  [
    37, 'Rb', 'Rubidium', 'Rubidium', '85.468', 1, 5, 5, 1, 's', 'alkali',
    [2, 8, 18, 8, 1], '[Kr] 5s¹', '1', 'Padat', 265, 403, 0.82, 47,
    'Logam alkali sangat lunak berwarna putih keperakan; meleleh pada suhu 39,3 °C (hampir mencair di hari panas).',
    'Sangat reaktif, langsung terbakar spontan di udara lembap dan meledak saat menyentuh air; membentuk kation Rb⁺.',
    'Standar frekuensi jam atom rubidium pada sistem GPS dan telekomunikasi, sel fotolistrik, dan riset fisika kuantum.'
  ],
  [
    38, 'Sr', 'Stronsium', 'Strontium', '87.62', 2, 5, 5, 2, 's', 'alkaline-earth',
    [2, 8, 18, 8, 2], '[Kr] 5s²', '2', 'Padat', 219, 549, 0.95, 5,
    'Logam alkali tanah keperakan yang cepat berubah kekuningan saat teroksidasi di udara; lebih lunak dari kalsium.',
    'Bereaksi cepat dengan air dan udara; memberikan warna nyala merah tua menyala saat dipanaskan; biloks +2.',
    'Pewarna merah terang pada kembang api dan suar sinyal darurat, magnet ferit, serta cat berpendar dalam gelap.'
  ],
  [
    39, 'Y', 'Itrium', 'Yttrium', '88.906', 3, 5, 5, 3, 'd', 'transition',
    [2, 8, 18, 9, 2], '[Kr] 4d¹ 5s²', '3', 'Padat', 212, 600, 1.22, 30,
    'Logam transisi putih keperakan yang relatif stabil di udara karena lapisan oksida pelindung tipis.',
    'Memiliki perilaku kimia sangat mirip unsur lantanida dengan bilangan oksidasi dominan +3 (Y³⁺).',
    'Fosfor merah dan putih pada lampu LED, kristal laser YAG (Yttrium Aluminium Garnet), dan superkonduktor suhu tinggi YBCO.'
  ],
  [
    40, 'Zr', 'Zirkonium', 'Zirconium', '91.224', 4, 5, 5, 4, 'd', 'transition',
    [2, 8, 18, 10, 2], '[Kr] 4d² 5s²', '4', 'Padat', 206, 640, 1.33, 41,
    'Logam transisi abu-abu keperakan berkilau, sangat tahan panas (titik leleh 1.855 °C), dan sangat tahan korosi.',
    'Hampir tidak bereaksi dengan asam maupun basa pada suhu kamar; biloks paling stabil adalah +4 (ZrO₂).',
    'Selongsong bahan bakar reaktor nuklir (karena serapan neutron rendah), keramik zirkonia untuk gigi tiruan, dan batu permata tiruan.'
  ],
  [
    41, 'Nb', 'Niobium', 'Niobium', '92.906', 5, 5, 5, 5, 'd', 'transition',
    [2, 8, 18, 12, 1], '[Kr] 4d⁴ 5s¹', '5', 'Padat', 198, 652, 1.60, 86,
    'Logam abu-abu mengilap yang ulet dan bersifat superkonduktor pada suhu kriogenik (di bawah 9,2 K).',
    'Tahan korosi karena lapisan oksida permukaan; membentuk senyawa utama dengan bilangan oksidasi +5.',
    'Kawat magnet superkonduktor pada pemindai MRI dan akselerator partikel, serta paduan baja pipa gas dan mesin roket.'
  ],
  [
    42, 'Mo', 'Molibdenum', 'Molybdenum', '95.95', 6, 5, 5, 6, 'd', 'transition',
    [2, 8, 18, 13, 1], '[Kr] 4d⁵ 5s¹', '6', 'Padat', 190, 684, 2.16, 72,
    'Logam transisi keperakan sangat keras dengan salah satu titik leleh tertinggi di antara unsur murni (2.623 °C).',
    'Memiliki konfigurasi stabil 4d⁵ 5s¹; membentuk bilangan oksidasi mulai dari +2 hingga +6 (molibdat MoO₄²⁻).',
    'Campuran baja berkekuatan dan tahan panas tinggi, pelumas padat MoS₂, dan kofaktor enzim pengikat nitrogen pada tanaman.'
  ],
  [
    43, 'Tc', 'Teknesium', 'Technetium', '[98]', 7, 5, 5, 7, 'd', 'transition',
    [2, 8, 18, 13, 2], '[Kr] 4d⁵ 5s²', '7', 'Padat', 183, 702, 1.90, 53,
    'Unsur paling ringan yang seluruh isotopnya bersifat radioaktif; berwujud logam abu-abu keperakan.',
    'Sifat kimianya berada di antara mangan dan renium; bilangan oksidasi paling stabil +4 dan +7 (ion perteknetat TcO₄⁻).',
    'Isotop metastabil Tc-99m digunakan luas dalam kedokteran nuklir untuk pencitraan diagnostik jantung, tulang, dan organ.'
  ],
  [
    44, 'Ru', 'Rutenium', 'Ruthenium', '101.07', 8, 5, 5, 8, 'd', 'transition',
    [2, 8, 18, 15, 1], '[Kr] 4d⁷ 5s¹', '8', 'Padat', 178, 710, 2.20, 101,
    'Logam mulia golongan platina berwarna putih keperakan yang keras, getas, dan memiliki titik leleh 2.334 °C.',
    'Tidak ternoda oleh udara maupun asam biasa (termasuk aqua regia pada suhu kamar); biloks bervariasi +3, +4, hingga +8.',
    'Katalis reaksi kimia organik (katalis Grubbs), pelapis kontak listrik tahan aus, dan resistor cip elektronik.'
  ],
  [
    45, 'Rh', 'Rodium', 'Rhodium', '102.91', 9, 5, 5, 9, 'd', 'transition',
    [2, 8, 18, 16, 1], '[Kr] 4d⁸ 5s¹', '9', 'Padat', 173, 720, 2.28, 110,
    'Logam mulia langka berwarna putih keperakan dengan reflektivitas cahaya sangat tinggi dan tahan gores.',
    'Sangat inert terhadap korosi dan oksidasi bahkan pada suhu tinggi; bilangan oksidasi paling umum +3.',
    'Konverter katalitik knalpot kendaraan untuk mereduksi gas NOₓ beracun, serta pelapis perhiasan emas putih agar mengilap.'
  ],
  [
    46, 'Pd', 'Paladium', 'Palladium', '106.42', 10, 5, 5, 10, 'd', 'transition',
    [2, 8, 18, 18], '[Kr] 4d¹⁰', '10', 'Padat', 169, 804, 2.20, 54,
    'Logam mulia putih keperakan yang ulet; unik karena mampu menyerap gas hidrogen hingga ratusan kali volumenya sendiri.',
    'Satu-satunya logam transisi dengan kulit terluar 4d¹⁰ kosong di 5s; biloks paling umum +2 dan +4.',
    'Konverter katalitik mobil, katalis reaksi kopling organik di industri farmasi, pemurni gas hidrogen, dan kapasitor keramik.'
  ],
  [
    47, 'Ag', 'Perak', 'Silver', '107.87', 11, 5, 5, 11, 'd', 'transition',
    [2, 8, 18, 18, 1], '[Kr] 4d¹⁰ 5s¹', '11', 'Padat', 165, 731, 1.93, 126,
    'Logam berkilau putih cerah yang merupakan konduktor listrik dan konduktor termal terbaik di antara semua unsur.',
    'Stabil dan tahan oksigen, tetapi memudar menghitam bila bereaksi dengan senyawa belerang membentuk Ag₂S; biloks umum +1.',
    'Kontak listrik presisi dan panel surya, perhiasan dan peralatan makan, cermin pantul tinggi, serta agen antibakteri medis.'
  ],
  [
    48, 'Cd', 'Kadmium', 'Cadmium', '112.41', 12, 5, 5, 12, 'd', 'transition',
    [2, 8, 18, 18, 2], '[Kr] 4d¹⁰ 5s²', '12', 'Padat', 161, 868, 1.69, 0,
    'Logam lunak berwarna putih kebiruan yang mudah dipotong dengan pisau dan bertitik leleh rendah (321,1 °C).',
    'Membentuk ion Cd²⁺ (+2); senyawa kadmium bersifat toksik bagi lingkungan dan makhluk hidup.',
    'Baterai isi ulang Ni-Cd lama, pigmen kuning/merah tahan panas (CdS), dan batang kendali penyerap neutron di reaktor nuklir.'
  ],
  [
    49, 'In', 'Indium', 'Indium', '114.82', 13, 5, 5, 13, 'p', 'post-transition',
    [2, 8, 18, 18, 3], '[Kr] 4d¹⁰ 5s² 5p¹', '3', 'Padat', 156, 558, 1.78, 29,
    'Logam pascatransisi sangat lunak berwarna putih keperakan yang berbunyi nyaring ("teriakan timah") saat ditekuk.',
    'Membentuk senyawa utama dengan bilangan oksidasi +3 (dan +1); tidak teroksidasi oleh air pada suhu kamar.',
    'Lapisan transparan penghantar listrik Indium Tin Oxide (ITO) pada layar sentuh ponsel, LCD, dan panel surya.'
  ],
  [
    50, 'Sn', 'Timah', 'Tin', '118.71', 14, 5, 5, 14, 'p', 'post-transition',
    [2, 8, 18, 18, 4], '[Kr] 4d¹⁰ 5s² 5p²', '4', 'Padat', 145, 709, 1.96, 107,
    'Logam putih keperakan yang lunak, mudah ditempa, dan memiliki titik leleh rendah (231,9 °C).',
    'Tahan korosi dari air dan asam lemah; memiliki dua bilangan oksidasi stabil yaitu +2 (stannum II) dan +4 (stannum IV).',
    'Solder bebas timbal komponen elektronika, pelapis kaleng makanan agar anti-karat, dan bahan paduan perunggu (Cu-Sn).'
  ],
  [
    51, 'Sb', 'Antimon', 'Antimony', '121.76', 15, 5, 5, 15, 'p', 'metalloid',
    [2, 8, 18, 18, 5], '[Kr] 4d¹⁰ 5s² 5p³', '5', 'Padat', 133, 834, 2.05, 103,
    'Metaloid abu-abu keperakan berkilau yang getas dan memiliki daya hantar panas serta listrik rendah.',
    'Stabil di udara pada suhu ruang; memiliki bilangan oksidasi umum -3, +3, dan +5 (seperti Sb₂O₃).',
    'Bahan tahan api (flame retardant) pada tekstil dan elektronik, pengeras paduan timbal baterai aki, serta semikonduktor inframerah.'
  ],
  [
    52, 'Te', 'Telurium', 'Tellurium', '127.60', 16, 5, 5, 16, 'p', 'metalloid',
    [2, 8, 18, 18, 6], '[Kr] 4d¹⁰ 5s² 5p⁴', '6', 'Padat', 123, 869, 2.10, 190,
    'Metaloid kristal putih keperakan yang rapuh dengan sifat semikonduktor tipe-p.',
    'Terbakar di udara dengan nyala biru kehijauan menjadi TeO₂; membentuk bilangan oksidasi -2, +4, dan +6.',
    'Panel surya kadmium telurida (CdTe), pendingin termoelektrik (Bi₂Te₃), dan aditif baja agar lebih mudah dibentuk.'
  ],
  [
    53, 'I', 'Iodin', 'Iodine', '126.90', 17, 5, 5, 17, 'p', 'halogen',
    [2, 8, 18, 18, 7], '[Kr] 4d¹⁰ 5s² 5p⁵', '7', 'Padat', 115, 1008, 2.66, 295,
    'Padatan nonlogam berkilau ungu-kehitaman yang mudah menyublim menghasilkan uap berwarna ungu pekat.',
    'Kurang reaktif dibanding halogen yang lebih ringan; mudah membentuk ion iodida I⁻ dan menghasilkan warna biru tua dengan amilum.',
    'Antiseptik povidon-iodin (obat luka), pengayaan garam beryodium pencegah gondok (hormon tiroid), dan reagen uji amilum.'
  ],
  [
    54, 'Xe', 'Xenon', 'Xenon', '131.29', 18, 5, 5, 18, 'p', 'noble-gas',
    [2, 8, 18, 18, 8], '[Kr] 4d¹⁰ 5s² 5p⁶', '8', 'Gas', 108, 1170, 2.60, 0,
    'Gas mulia berat, tidak berwarna, dan tidak berbau; memancarkan cahaya putih kebiruan terang saat dialiri listrik.',
    'Meskipun gas mulia, xenon adalah gas mulia pertama yang berhasil membentuk senyawa stabil dengan fluorin dan oksigen (seperti XeF₄).',
    'Lampu depan mobil HID/xenon, pendorong ion wahana antariksa satelit, serta gas anestesi medis tertentu.'
  ],
  [
    55, 'Cs', 'Sesium', 'Cesium', '132.91', 1, 6, 6, 1, 's', 'alkali',
    [2, 8, 18, 18, 8, 1], '[Xe] 6s¹', '1', 'Padat', 298, 376, 0.79, 46,
    'Logam alkali lunak berwarna keemasan pucat; mencair pada suhu 28,5 °C dan memiliki jari-jari atom terbesar dari unsur stabil.',
    'Logam stabil paling reaktif dan paling elektropositif; meledak seketika bahkan saat menyentuh es; membentuk ion Cs⁺.',
    'Standar definisi 1 detik internasional melalui jam atom sesium, fluida pengeboran minyak berdensitas tinggi, dan sel fotolistrik.'
  ],
  [
    56, 'Ba', 'Barium', 'Barium', '137.33', 2, 6, 6, 2, 's', 'alkaline-earth',
    [2, 8, 18, 18, 8, 2], '[Xe] 6s²', '2', 'Padat', 253, 503, 0.89, 14,
    'Logam alkali tanah lunak keperakan yang cepat teroksidasi di udara; senyawanya memiliki densitas tinggi.',
    'Sangat reaktif terhadap air dan oksigen; menghasilkan nyala hijau pucat khas; selalu berbiloks +2.',
    'Suspensi barium sulfat (BaSO₄) yang tidak beracun untuk kontras foto rontgen saluran pencernaan, serta pewarna hijau kembang api.'
  ],
  [
    57, 'La', 'Lantanum', 'Lanthanum', '138.91', 3, 6, 9, 4, 'f', 'lanthanide',
    [2, 8, 18, 18, 9, 2], '[Xe] 5d¹ 6s²', '3', 'Padat', 195, 538, 1.10, 45,
    'Logam tanah jarang berwarna putih keperakan yang lunak dan mudah ditempa, cepat memudar di udara lembap.',
    'Unsur pembuka deret lantanida; sangat reaktif dengan air panas dan asam dengan bilangan oksidasi stabil +3.',
    'Lensa kamera berindeks bias tinggi (La₂O₃), elektroda baterai hibrida NiMH, serta katalis perengkahan minyak bumi.'
  ],
  [
    58, 'Ce', 'Serium', 'Cerium', '140.12', 3, 6, 9, 5, 'f', 'lanthanide',
    [2, 8, 18, 19, 9, 2], '[Xe] 4f¹ 5d¹ 6s²', '4', 'Padat', 185, 534, 1.12, 50,
    'Unsur lantanida paling melimpah di kerak bumi; logam abu-abu keperakan yang memercikkan api bila digores.',
    'Unik di antara lantanida karena memiliki dua bilangan oksidasi stabil (+3 dan +4 sebagai CeO₂).',
    'Batu pemantik api (ferrocerium), bubuk pemoles kaca presisi, dan komponen konverter katalitik kendaraan.'
  ],
  [
    59, 'Pr', 'Praseodimium', 'Praseodymium', '140.91', 3, 6, 9, 6, 'f', 'lanthanide',
    [2, 8, 18, 21, 8, 2], '[Xe] 4f³ 6s²', '3', 'Padat', 247, 527, 1.13, 50,
    'Logam tanah jarang keperakan yang cukup lunak dan membentuk lapisan oksida kehijauan di udara.',
    'Memiliki bilangan oksidasi utama +3; ion Pr³⁺ memberikan warna kuning-hijau cerah pada kaca dan keramik.',
    'Kacamata pelindung tukang las (didymium) yang menyaring cahaya silau kuning natrium, serta paduan magnet berkekuatan tinggi.'
  ],
  [
    60, 'Nd', 'Neodimium', 'Neodymium', '144.24', 3, 6, 9, 7, 'f', 'lanthanide',
    [2, 8, 18, 22, 8, 2], '[Xe] 4f⁴ 6s²', '3', 'Padat', 206, 533, 1.14, 50,
    'Logam keperakan berkilau yang cepat teroksidasi di udara dan larut dalam asam encer.',
    'Stabil pada bilangan oksidasi +3 (Nd³⁺), membentuk garam berwarna ungu kemerahan.',
    'Magnet permanen terkuat di dunia (Nd₂Fe₁₄B) pada turbin angin, motor mobil listrik, speaker, dan earphone.'
  ],
  [
    61, 'Pm', 'Prometium', 'Promethium', '[145]', 3, 6, 9, 8, 'f', 'lanthanide',
    [2, 8, 18, 23, 8, 2], '[Xe] 4f⁵ 6s²', '3', 'Padat', 205, 540, 1.13, 50,
    'Satu-satunya unsur lantanida yang seluruh isotopnya bersifat radioaktif pemancar sinar beta; logam keperakan.',
    'Sifat kimianya mengikuti pola umum lantanida trivalen dengan bilangan oksidasi +3.',
    'Baterai nuklir miniatur (betavoltaik) untuk pesawat ruang angkasa serta pengukur ketebalan lembaran industri.'
  ],
  [
    62, 'Sm', 'Samarium', 'Samarium', '150.36', 3, 6, 9, 9, 'f', 'lanthanide',
    [2, 8, 18, 24, 8, 2], '[Xe] 4f⁶ 6s²', '3', 'Padat', 238, 545, 1.17, 50,
    'Logam lantanida keperakan yang cukup keras dan relatif stabil di udara kering.',
    'Selain bilangan oksidasi utama +3, juga mampu membentuk senyawa +2 (seperti SmI₂ pereduksi dalam sintesis organik).',
    'Magnet permanen Samarium-Kobalt (SmCo) yang tetap stabil pada suhu sangat tinggi, serta penyerap neutron reaktor.'
  ],
  [
    63, 'Eu', 'Europium', 'Europium', '151.96', 3, 6, 9, 10, 'f', 'lanthanide',
    [2, 8, 18, 25, 8, 2], '[Xe] 4f⁷ 6s²', '3', 'Padat', 231, 547, 1.20, 50,
    'Lantanida paling reaktif dan paling lunak dengan densitas terendah dalam deretnya; cepat teroksidasi di udara dan air.',
    'Selain biloks +3 (berpendar merah), sangat stabil pada biloks +2 (berpendar biru) karena subkulit 4f⁷ terisi setengah penuh.',
    'Fosfor merah dan biru pada layar televisi/LED, lampu hemat energi, dan tinta anti-pemalsuan pada uang kertas Euro.'
  ],
  [
    64, 'Gd', 'Gadolinium', 'Gadolinium', '157.25', 3, 6, 9, 11, 'f', 'lanthanide',
    [2, 8, 18, 25, 9, 2], '[Xe] 4f⁷ 5d¹ 6s²', '3', 'Padat', 233, 593, 1.20, 50,
    'Logam putih keperakan yang ulet dan bersifat feromagnetik kuat di bawah suhu 20 °C.',
    'Ion Gd³⁺ memiliki 7 elektron tak berpasangan pada orbital 4f⁷ sehingga sangat paramagnetik; biloks stabil +3.',
    'Agen kontras utama pemindaian medis MRI dan bahan pelindung/batang kendali penyerap neutron terbaik di reaktor nuklir.'
  ],
  [
    65, 'Tb', 'Terbium', 'Terbium', '158.93', 3, 6, 9, 12, 'f', 'lanthanide',
    [2, 8, 18, 27, 8, 2], '[Xe] 4f⁹ 6s²', '3', 'Padat', 225, 566, 1.10, 50,
    'Logam keperakan yang lunak, ulet, dan dapat dipotong dengan pisau; stabil pada suhu ruang.',
    'Bilangan oksidasi dominan +3; ion Tb³⁺ memancarkan fluoresensi hijau cemerlang di bawah sinar ultraviolet.',
    'Fosfor hijau pada lampu LED dan layar tampilan, bahan tinta pengaman uang kertas, serta paduan magnetostriktif Terfenol-D.'
  ],
  [
    66, 'Dy', 'Disprosium', 'Dysprosium', '162.50', 3, 6, 9, 13, 'f', 'lanthanide',
    [2, 8, 18, 28, 8, 2], '[Xe] 4f¹⁰ 6s²', '3', 'Padat', 228, 573, 1.22, 50,
    'Logam tanah jarang keperakan dengan kerentanan magnetik sangat tinggi pada suhu rendah.',
    'Tahan oksidasi ringan di udara kering; larut dalam asam encer membentuk ion Dy³⁺ (+3).',
    'Aditif magnet neodimium agar tetap kuat pada suhu tinggi motor kendaraan listrik dan generator turbin angin.'
  ],
  [
    67, 'Ho', 'Holmium', 'Holmium', '164.93', 3, 6, 9, 14, 'f', 'lanthanide',
    [2, 8, 18, 29, 8, 2], '[Xe] 4f¹¹ 6s²', '3', 'Padat', 226, 581, 1.23, 50,
    'Logam keperakan yang relatif lunak dengan momen magnetik atomik tertinggi di antara seluruh unsur alam.',
    'Stabil di udara kering tetapi bereaksi dengan air panas; membentuk senyawa dengan bilangan oksidasi +3.',
    'Konsentrator fluks medan magnet ekstrem dan laser medis Ho:YAG untuk operasi batu ginjal serta bedah mata.'
  ],
  [
    68, 'Er', 'Erbium', 'Erbium', '167.26', 3, 6, 9, 15, 'f', 'lanthanide',
    [2, 8, 18, 30, 8, 2], '[Xe] 4f¹² 6s²', '3', 'Padat', 226, 589, 1.24, 50,
    'Logam putih keperakan yang mudah ditempa dan tidak cepat teroksidasi di udara.',
    'Membentuk ion Er³⁺ (+3) yang berwarna merah muda khas dan memiliki serapan optik tajam di panjang gelombang inframerah.',
    'Penguat sinyal optik (EDFA) pada jaringan kabel serat optik internet lintas benua serta laser dermatologi kulit.'
  ],
  [
    69, 'Tm', 'Tulium', 'Thulium', '168.93', 3, 6, 9, 16, 'f', 'lanthanide',
    [2, 8, 18, 31, 8, 2], '[Xe] 4f¹³ 6s²', '3', 'Padat', 222, 597, 1.25, 50,
    'Unsur lantanida non-radioaktif paling langka kedua; logam lunak keperakan yang mudah dipotong.',
    'Cukup tahan terhadap udara kering dan bereaksi perlahan dengan air; bilangan oksidasi umum +3.',
    'Sumber sinar-X portabel pada perangkat medis darurat setelah diradiasi di reaktor, serta laser bedah presisi tinggi.'
  ],
  [
    70, 'Yb', 'Iterbium', 'Ytterbium', '173.05', 3, 6, 9, 17, 'f', 'lanthanide',
    [2, 8, 18, 32, 8, 2], '[Xe] 4f¹⁴ 6s²', '3', 'Padat', 222, 603, 1.10, 50,
    'Logam putih keperakan berkilau yang lunak, ulet, dan relatif mudah dibentuk.',
    'Selain biloks +3, dapat membentuk biloks +2 (Yb²⁺) karena subkulit 4f¹⁴ yang terisi penuh.',
    'Jam atom kisi optik paling presisi di dunia, laser serat industri berdaya tinggi, dan pengukur regangan gempa.'
  ],
  [
    71, 'Lu', 'Lutesium', 'Lutetium', '174.97', 3, 6, 9, 18, 'f', 'lanthanide',
    [2, 8, 18, 32, 9, 2], '[Xe] 4f¹⁴ 5d¹ 6s²', '3', 'Padat', 217, 524, 1.27, 50,
    'Unsur terakhir sekaligus terberat dan terkeras dalam deret lantanida; densitas tinggi (9,84 g/cm³) akibat kontraksi lantanida.',
    'Secara eksklusif membentuk bilangan oksidasi +3 (Lu³⁺) dengan subkulit 4f¹⁴ penuh.',
    'Detektor pemindai PET medis (kristal Lu₂SiO₅), katalis pengilangan minyak bumi, dan penanggalan usia meteorit.'
  ],
  [
    72, 'Hf', 'Hafnium', 'Hafnium', '178.49', 4, 6, 6, 4, 'd', 'transition',
    [2, 8, 18, 32, 10, 2], '[Xe] 4f¹⁴ 5d² 6s²', '4', 'Padat', 208, 659, 1.30, 17,
    'Logam transisi abu-abu keperakan berkilau dengan titik leleh tinggi (2.233 °C) dan penampang serap neutron sangat besar.',
    'Sifat kimianya hampir identik dengan zirkonium akibat kontraksi lantanida; biloks stabil +4.',
    'Batang kendali reaktor nuklir kapal selam serta isolator gerbang dielektrik (HfO₂) pada prosesor mikro modern.'
  ],
  [
    73, 'Ta', 'Tantalum', 'Tantalum', '180.95', 5, 6, 6, 5, 'd', 'transition',
    [2, 8, 18, 32, 11, 2], '[Xe] 4f¹⁴ 5d³ 6s²', '5', 'Padat', 200, 761, 1.50, 31,
    'Logam berat abu-abu kebiruan yang sangat keras, ulet, dan bertitik leleh amat tinggi (3.017 °C).',
    'Nyaris kebal terhadap korosi oleh asam kuat di bawah 150 °C (kecuali HF); biloks dominan +5.',
    'Kapasitor tantalum berukuran mikro pada ponsel pintar dan laptop, implan bedah tahan cairan tubuh, serta nozel roket.'
  ],
  [
    74, 'W', 'Wolfram', 'Tungsten', '183.84', 6, 6, 6, 6, 'd', 'transition',
    [2, 8, 18, 32, 12, 2], '[Xe] 4f¹⁴ 5d⁴ 6s²', '6', 'Padat', 193, 770, 2.36, 79,
    'Logam dengan titik leleh tertinggi dari seluruh unsur logam (3.422 °C) dan densitas sangat tinggi (19,25 g/cm³).',
    'Relatif tahan asam pada suhu kamar; membentuk senyawa tungstat dan karbida (WC) dengan biloks utama +6.',
    'Filamen lampu pijar, elektroda las TIG, mata bor dan alat pemotong industri sangat keras (tungsten karbida).'
  ],
  [
    75, 'Re', 'Renium', 'Rhenium', '186.21', 7, 6, 6, 7, 'd', 'transition',
    [2, 8, 18, 32, 13, 2], '[Xe] 4f¹⁴ 5d⁵ 6s²', '7', 'Padat', 188, 760, 1.90, 15,
    'Logam mulia sangat langka berwarna putih keperakan dengan titik leleh dan titik didih tertinggi ketiga di antara unsur.',
    'Menunjukkan berbagai bilangan oksidasi dari -1 hingga +7 (perrenat ReO₄⁻).',
    'Superpaduan nikel untuk bilah turbin mesin jet bersuhu ekstrem serta katalis pengilangan bensin beroktan tinggi.'
  ],
  [
    76, 'Os', 'Osmium', 'Osmium', '190.23', 8, 6, 6, 8, 'd', 'transition',
    [2, 8, 18, 32, 14, 2], '[Xe] 4f¹⁴ 5d⁶ 6s²', '8', 'Padat', 185, 840, 2.20, 106,
    'Unsur alami terpadat (paling rapat) di Bumi dengan densitas 22,59 g/cm³; berwarna putih kebiruan keras dan getas.',
    'Dapat mencapai bilangan oksidasi tertinggi +8 pada senyawa OsO₄ (osmium tetroksida yang bersifat oksidator kuat).',
    'Ujung mata pena klasik tahan aus, kontak sakelar listrik berat, dan pewarna preparat mikroskop elektron (OsO₄).'
  ],
  [
    77, 'Ir', 'Iridium', 'Iridium', '192.22', 9, 6, 6, 9, 'd', 'transition',
    [2, 8, 18, 32, 15, 2], '[Xe] 4f¹⁴ 5d⁷ 6s²', '9', 'Padat', 180, 880, 2.20, 151,
    'Logam transisi putih keperakan yang sangat keras, getas, dan memiliki densitas tertinggi kedua (22,56 g/cm³).',
    'Logam paling tahan korosi di alam; tidak larut bahkan dalam aqua regia pada suhu ruang; biloks umum +3 dan +4.',
    'Elektroda busi kendaraan tahan lama, krusibel penumbuh kristal semikonduktor suhu tinggi, dan standar massa historis.'
  ],
  [
    78, 'Pt', 'Platina', 'Platinum', '195.08', 10, 6, 6, 10, 'd', 'transition',
    [2, 8, 18, 32, 17, 1], '[Xe] 4f¹⁴ 5d⁹ 6s¹', '10', 'Padat', 177, 870, 2.28, 205,
    'Logam mulia abu-abu keperakan yang padat, ulet, mudah ditarik menjadi kawat halus, dan tidak mudah pudar.',
    'Sangat inert dan tahan oksidasi pada suhu tinggi; biloks stabil +2 dan +4; berperan sebagai katalis heterogen unggul.',
    'Konverter katalitik kendaraan, obat kemoterapi antikanker (cisplatin), perhiasan mewah, dan elektroda sel bahan bakar.'
  ],
  [
    79, 'Au', 'Emas', 'Gold', '196.97', 11, 6, 6, 11, 'd', 'transition',
    [2, 8, 18, 32, 18, 1], '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', '11', 'Padat', 174, 890, 2.54, 223,
    'Logam berwarna kuning keemasan khas yang paling mudah ditempa dan ditarik dari semua logam; penghantar listrik unggul.',
    'Sangat inert, tidak berkarat dan hanya larut dalam campuran asam kuat aqua regia; biloks umum +1 dan +3.',
    'Cadangan moneter dan perhiasan, konektor kontak elektronika anti-korosi pada cip komputer, dan pelapis pelindung satelit.'
  ],
  [
    80, 'Hg', 'Raksa', 'Mercury', '200.59', 12, 6, 6, 12, 'd', 'transition',
    [2, 8, 18, 32, 18, 2], '[Xe] 4f¹⁴ 5d¹⁰ 6s²', '12', 'Cair', 171, 1007, 2.00, 0,
    'Satu-satunya logam yang berwujud cair pada suhu kamar (-38,83 °C titik leleh); berwarna perak mengilap dan bertegangan permukaan tinggi.',
    'Membentuk paduan amalgam dengan banyak logam kecuali besi; memiliki biloks +1 (merkuro, Hg₂²⁺) dan +2 (merkuri, Hg²⁺).',
    'Barometer dan manometer laboratorium, lampu uap merkuri/fluoresen (kini dibatasi karena sifat racunnya), dan sakelar miring lama.'
  ],
  [
    81, 'Tl', 'Talium', 'Thallium', '204.38', 13, 6, 6, 13, 'p', 'post-transition',
    [2, 8, 18, 32, 18, 3], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', '3', 'Padat', 156, 589, 1.62, 36,
    'Logam pascatransisi lunak berwarna abu-abu keperakan yang cepat menghitam saat terkena udara lembap.',
    'Karena efek pasangan inert, bilangan oksidasi +1 (Tl⁺) lebih stabil dibanding +3; sangat beracun bagi mamalia.',
    'Detektor radiasi sintilator (NaI:Tl), lensa inframerah khusus, dan isotop Tl-201 pada pencitraan jantung.'
  ],
  [
    82, 'Pb', 'Timbal', 'Lead', '207.2', 14, 6, 6, 14, 'p', 'post-transition',
    [2, 8, 18, 32, 18, 4], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', '4', 'Padat', 154, 716, 2.33, 35,
    'Logam berat berwarna abu-abu kebiruan yang sangat lunak, padat (11,34 g/cm³), dan bertitik leleh rendah (327,5 °C).',
    'Tahan korosi karena lapisan oksida/karbonat; bilangan oksidasi paling stabil +2 akibat efek pasangan inert (selain +4 pada PbO₂).',
    'Elektroda aki kendaraan bermotor (timbal-asam), perisai radiasi sinar-X dan gamma di rumah sakit, serta pemberat selam.'
  ],
  [
    83, 'Bi', 'Bismut', 'Bismuth', '208.98', 15, 6, 6, 15, 'p', 'post-transition',
    [2, 8, 18, 32, 18, 5], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', '5', 'Padat', 143, 703, 2.02, 91,
    'Logam getas berwarna putih keperakan dengan semburat merah muda dan kristal bertangga warna-warni saat teroksidasi.',
    'Tidak seperti timbal dan talium, bismut beracun sangat rendah; bilangan oksidasi paling umum +3.',
    'Obat gangguan pencernaan (bismut subsalisilat), pengganti timbal ramah lingkungan pada peluru/solder, dan sekering suhu rendah.'
  ],
  [
    84, 'Po', 'Polonium', 'Polonium', '[209]', 16, 6, 6, 16, 'p', 'post-transition',
    [2, 8, 18, 32, 18, 6], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', '6', 'Padat', 135, 812, 2.00, 183,
    'Logam pascatransisi radioaktif langka berwarna keperakan yang memancarkan partikel alfa berenergi sangat tinggi.',
    'Memiliki perilaku kimia di antara bismut dan telurium dengan bilangan oksidasi -2, +2, dan +4.',
    'Sikat penghilang muatan listrik statis industri dan sumber panas radioisotop kompak pada wahana ruang angkasa.'
  ],
  [
    85, 'At', 'Astatin', 'Astatine', '[210]', 17, 6, 6, 17, 'p', 'halogen',
    [2, 8, 18, 32, 18, 7], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', '7', 'Padat', 127, 899, 2.20, 270,
    'Unsur alami paling langka di kerak bumi; seluruh isotopnya radioaktif berumur pendek dengan sifat mendekati logam/semilogam.',
    'Anggota terberat golongan halogen dengan bilangan oksidasi -1 dan +1; menunjukkan kemiripan sifat dengan iodin dan polonium.',
    'Sedang diteliti secara intensif sebagai radiofarmaka terapi alfa bertarget (At-211) untuk menghancurkan sel kanker.'
  ],
  [
    86, 'Rn', 'Radon', 'Radon', '[222]', 18, 6, 6, 18, 'p', 'noble-gas',
    [2, 8, 18, 32, 18, 8], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', '8', 'Gas', 120, 1037, 2.20, 0,
    'Gas mulia radioaktif yang tidak berwarna, tidak berbau, dan amat padat; terbentuk alami dari peluruhan radium di batuan.',
    'Inert seperti gas mulia lain, namun energi ionisasinya lebih rendah sehingga dapat membentuk RnF₂ dengan fluorin.',
    'Penanda geologis pelacakan retakan kerak bumi dan penelitian hidrologi; di ruang tertutup memerlukan ventilasi karena bahaya radiasi.'
  ],
  [
    87, 'Fr', 'Fransium', 'Francium', '[223]', 1, 7, 7, 1, 's', 'alkali',
    [2, 8, 18, 32, 18, 8, 1], '[Rn] 7s¹', '1', 'Padat', 348, 380, 0.70, 44,
    'Logam alkali paling berat sekaligus sangat radioaktif dengan waktu paruh terpanjang hanya 22 menit (Fr-223).',
    'Diperkirakan memiliki reaktivitas sangat tinggi menyerupai sesium dengan bilangan oksidasi +1.',
    'Hanya diproduksi dalam jumlah beberapa ribu atom untuk penelitian fisika atomik dasar dan spektroskopi presisi.'
  ],
  [
    88, 'Ra', 'Radium', 'Radium', '[226]', 2, 7, 7, 2, 's', 'alkaline-earth',
    [2, 8, 18, 32, 18, 8, 2], '[Rn] 7s²', '2', 'Padat', 283, 509, 0.90, 10,
    'Logam alkali tanah radioaktif berwarna putih keperakan yang memancarkan cahaya biru samar di udara akibat radiasi.',
    'Sangat reaktif terhadap air dan oksigen seperti barium; membentuk ion Ra²⁺ (+2).',
    'Isotop Ra-223 digunakan dalam terapi kanker tulang metastasis; secara historis pernah digunakan sebagai sumber gas radon medis.'
  ],
  [
    89, 'Ac', 'Aktinium', 'Actinium', '[227]', 3, 7, 10, 4, 'f', 'actinide',
    [2, 8, 18, 32, 18, 9, 2], '[Rn] 6d¹ 7s²', '3', 'Padat', 195, 499, 1.10, 34,
    'Logam radioaktif keperakan yang berpendar biru pucat dalam gelap dan merupakan unsur pembuka deret aktinida.',
    'Cepat bereaksi dengan oksigen dan uap air membentuk lapisan Ac₂O₃; bilangan oksidasi stabil +3.',
    'Isotop Ac-225 dipakai dalam riset terapi alfa bertarget untuk kanker serta sebagai sumber neutron.'
  ],
  [
    90, 'Th', 'Torium', 'Thorium', '232.04', 3, 7, 10, 5, 'f', 'actinide',
    [2, 8, 18, 32, 18, 10, 2], '[Rn] 6d² 7s²', '4', 'Padat', 180, 587, 1.30, 113,
    'Logam radioaktif lemah berwarna putih keperakan dengan titik leleh tinggi (1.750 °C), tiga kali lebih melimpah daripada uranium.',
    'Membentuk senyawa stabil terutama dengan bilangan oksidasi +4 (seperti torium dioksida, ThO₂).',
    'Calon bahan bakar reaktor nuklir generasi baru berbasis torium, pelapis elektroda las TIG, dan lensa optik indeks bias tinggi.'
  ],
  [
    91, 'Pa', 'Protaktinium', 'Protactinium', '231.04', 3, 7, 10, 6, 'f', 'actinide',
    [2, 8, 18, 32, 20, 9, 2], '[Rn] 5f² 6d¹ 7s²', '5', 'Padat', 180, 568, 1.50, 53,
    'Logam aktinida radioaktif padat berwarna abu-abu keperakan berkilau yang sangat langka dan beracun.',
    'Menunjukkan bilangan oksidasi paling stabil +5 (dan +4 dalam larutan tertentu).',
    'Terutama digunakan untuk penelitian ilmiah dasar serta penanggalan sedimen laut dan karang purba.'
  ],
  [
    92, 'U', 'Uranium', 'Uranium', '238.03', 3, 7, 10, 7, 'f', 'actinide',
    [2, 8, 18, 32, 21, 9, 2], '[Rn] 5f³ 6d¹ 7s²', '6', 'Padat', 175, 598, 1.38, 51,
    'Logam berat radioaktif berwarna abu-abu keperakan dengan densitas sangat tinggi (19,1 g/cm³).',
    'Cukup reaktif; membentuk bilangan oksidasi +3 hingga +6 (paling umum ion uranil UO₂²⁺ dan oksida UO₂/U₃O₈).',
    'Bahan bakar utama pembangkit listrik tenaga nuklir (PLTN) melalui fisi U-235, perisai radiasi densitas tinggi, dan penanggalan geologis.'
  ],
  [
    93, 'Np', 'Neptunium', 'Neptunium', '[237]', 3, 7, 10, 8, 'f', 'actinide',
    [2, 8, 18, 32, 22, 9, 2], '[Rn] 5f⁴ 6d¹ 7s²', '7', 'Padat', 175, 605, 1.36, 46,
    'Unsur transuranium sintetis pertama; logam keperakan padat dan radioaktif yang diperoleh dari produk samping reaktor.',
    'Memiliki rentang bilangan oksidasi sangat luas mulai dari +3 hingga +7, dengan +5 paling stabil dalam larutan berair.',
    'Bahan baku produksi Plutonium-238 untuk generator termoelektrik wahana antariksa serta detektor neutron berenergi tinggi.'
  ],
  [
    94, 'Pu', 'Plutonium', 'Plutonium', '[244]', 3, 7, 10, 9, 'f', 'actinide',
    [2, 8, 18, 32, 24, 8, 2], '[Rn] 5f⁶ 7s²', '6', 'Padat', 175, 585, 1.28, -48,
    'Logam aktinida radioaktif keperakan yang unik karena memiliki enam fase kristal padat dan terasa hangat saat disentuh akibat peluruhan.',
    'Sangat reaktif secara kimiawi dengan bilangan oksidasi +3, +4, +5, dan +6; mudah membentuk oksida PuO₂.',
    'Isotop Pu-238 menjadi sumber daya listrik baterai nuklir RTG pada wahana luar angkasa Voyager, Curiosity, dan Perseverance.'
  ],
  [
    95, 'Am', 'Amerisium', 'Americium', '[243]', 3, 7, 10, 10, 'f', 'actinide',
    [2, 8, 18, 32, 25, 8, 2], '[Rn] 5f⁷ 7s²', '3', 'Padat', 175, 578, 1.30, 10,
    'Logam transuranium sintetis berwarna putih keperakan yang memudar perlahan di udara kering.',
    'Menunjukkan perilaku mirip lantanida dengan bilangan oksidasi paling stabil +3.',
    'Isotop Am-241 digunakan dalam detektor asap ionisasi rumah tangga serta pengukur ketebalan dan kelembapan industri.'
  ],
  [
    96, 'Cm', 'Kurium', 'Curium', '[247]', 3, 7, 10, 11, 'f', 'actinide',
    [2, 8, 18, 32, 25, 9, 2], '[Rn] 5f⁷ 6d¹ 7s²', '3', 'Padat', 176, 581, 1.30, 27,
    'Logam radioaktif keras berwarna keperakan dengan titik leleh relatif tinggi (1.340 °C).',
    'Memiliki subkulit setengah penuh 5f⁷ dengan bilangan oksidasi dominan +3.',
    'Sumber partikel alfa pada spektrometer APXS penjelajah Mars untuk menganalisis komposisi batuan planet.'
  ],
  [
    97, 'Bk', 'Berkelium', 'Berkelium', '[247]', 3, 7, 10, 12, 'f', 'actinide',
    [2, 8, 18, 32, 27, 8, 2], '[Rn] 5f⁹ 7s²', '3', 'Padat', 176, 601, 1.30, -165,
    'Logam aktinida radioaktif lunak berwarna putih keperakan yang diproduksi dalam jumlah miligram di reaktor riset.',
    'Menunjukkan bilangan oksidasi +3 dan +4 (karena kecenderungan mencapai konfigurasi setengah penuh 5f⁷ pada Bk⁴⁺).',
    'Digunakan sebagai target penembakan berkas ion berat dalam sintesis unsur superberat baru seperti Tenesin (Z = 117).'
  ],
  [
    98, 'Cf', 'Kalifornium', 'Californium', '[251]', 3, 7, 10, 13, 'f', 'actinide',
    [2, 8, 18, 32, 28, 8, 2], '[Rn] 5f¹⁰ 7s²', '3', 'Padat', 176, 608, 1.30, -97,
    'Logam aktinida keperakan yang sangat radioaktif; satu mikrogram Cf-252 memancarkan jutaan neutron setiap detik.',
    'Membentuk senyawa terutama dengan bilangan oksidasi +3 (Cf³⁺).',
    'Pemicu awal (neutron starter) reaktor nuklir, analisis mineral batu bara/minyak di lapangan, dan riset unsur superberat.'
  ],
  [
    99, 'Es', 'Einsteinium', 'Einsteinium', '[252]', 3, 7, 10, 14, 'f', 'actinide',
    [2, 8, 18, 32, 29, 8, 2], '[Rn] 5f¹¹ 7s²', '3', 'Padat', 176, 619, 1.30, -29,
    'Logam radioaktif sintetis keperakan yang memancarkan cahaya biru akibat radiasi tinggi dan merusak kisi kristalnya sendiri.',
    'Didominasi oleh bilangan oksidasi +3 dalam larutan dan senyawa padatan halida.',
    'Hanya digunakan untuk penelitian ilmiah dasar kimia aktinida dan kalibrasi instrumen nuklir.'
  ],
  [
    100, 'Fm', 'Fermium', 'Fermium', '[257]', 3, 7, 10, 15, 'f', 'actinide',
    [2, 8, 18, 32, 30, 8, 2], '[Rn] 5f¹² 7s²', '3', 'Padat', null, 627, 1.30, 34,
    'Unsur terberat yang masih dapat dihasilkan melalui pemboman neutron di reaktor nuklir tanpa akselerator partikel.',
    'Sifat kimianya dipelajari dalam skala sangat kecil; bilangan oksidasi paling stabil +3.',
    'Digunakan murni untuk riset fisika nuklir dasar dan studi kimia transaktinida.'
  ],
  [
    101, 'Md', 'Mendelevium', 'Mendelevium', '[258]', 3, 7, 10, 16, 'f', 'actinide',
    [2, 8, 18, 32, 31, 8, 2], '[Rn] 5f¹³ 7s²', '3', 'Padat', null, 635, 1.30, 94,
    'Unsur sintetis radioaktif yang diproduksi atom demi atom di akselerator partikel dari target einsteinium.',
    'Selain bilangan oksidasi +3, mampu direduksi menjadi keadaan +2 yang cukup stabil dalam larutan.',
    'Terbatas pada penelitian kimia dan fisika nuklir fundamental; dinamai untuk menghormati Dmitri Mendeleev.'
  ],
  [
    102, 'No', 'Nobelium', 'Nobelium', '[259]', 3, 7, 10, 17, 'f', 'actinide',
    [2, 8, 18, 32, 32, 8, 2], '[Rn] 5f¹⁴ 7s²', '3', 'Padat', null, 642, 1.30, -223,
    'Unsur sintetis radioaktif dengan waktu paruh isotop terstabil (No-259) sekitar 58 menit.',
    'Unik di antara aktinida akhir karena bilangan oksidasi +2 (No²⁺) lebih stabil daripada +3 akibat subkulit 5f¹⁴ penuh.',
    'Hanya dimanfaatkan untuk riset eksperimental kimia larutan atom tunggal dan struktur nuklir.'
  ],
  [
    103, 'Lr', 'Lawrensium', 'Lawrencium', '[266]', 3, 7, 10, 18, 'f', 'actinide',
    [2, 8, 18, 32, 32, 8, 3], '[Rn] 5f¹⁴ 7s² 7p¹', '3', 'Padat', null, 470, 1.30, -30,
    'Anggota terakhir deret aktinida; bersifat radioaktif dengan efek relativistik kuat yang menempatkan elektron valensi di 7p¹.',
    'Membentuk ion Lr³⁺ (+3) secara konsisten dalam larutan berair dengan energi ionisasi pertama sangat rendah.',
    'Digunakan eksklusif untuk penelitian kimia dan fisika nuklir dasar unsur berat.'
  ],
  [
    104, 'Rf', 'Ruterfordium', 'Rutherfordium', '[267]', 4, 7, 7, 4, 'd', 'transition',
    [2, 8, 18, 32, 32, 10, 2], '[Rn] 5f¹⁴ 6d² 7s²', '4', 'Padat', null, 580, null, null,
    'Unsur transaktinida pertama; seluruh isotopnya sintetis dan sangat radioaktif dengan waktu paruh paling lama sekitar 1 jam.',
    'Menunjukkan kemiripan kimia dengan hafnium dan zirkonium sebagai unsur golongan 4 dengan biloks stabil +4.',
    'Digunakan untuk studi sifat kimia unsur superberat dan pengujian efek relativistik pada orbital elektron.'
  ],
  [
    105, 'Db', 'Dubnium', 'Dubnium', '[268]', 5, 7, 7, 5, 'd', 'transition',
    [2, 8, 18, 32, 32, 11, 2], '[Rn] 5f¹⁴ 6d³ 7s²', '5', 'Padat', null, 665, null, null,
    'Logam transisi sintetis sangat radioaktif dengan waktu paruh terstabil (Db-268) sekitar 28 jam.',
    'Berperilaku menyerupai niobium dan tantalum di golongan 5 dengan bilangan oksidasi utama +5.',
    'Terbatas pada riset kimia fase gas dan larutan unsur superberat di fasilitas akselerator partikel.'
  ],
  [
    106, 'Sg', 'Seaborgium', 'Seaborgium', '[269]', 6, 7, 7, 6, 'd', 'transition',
    [2, 8, 18, 32, 32, 12, 2], '[Rn] 5f¹⁴ 6d⁴ 7s²', '6', 'Padat', null, 757, null, null,
    'Unsur sintetis superberat radioaktif dengan waktu paruh hanya beberapa menit.',
    'Terbukti membentuk senyawa heksakarbonil Sg(CO)₆ dan oksida mirip molibdenum serta wolfram dengan biloks +6.',
    'Digunakan murni dalam penelitian fisika dan kimia nuklir untuk menguji periodisitas golongan 6.'
  ],
  [
    107, 'Bh', 'Bohrium', 'Bohrium', '[270]', 7, 7, 7, 7, 'd', 'transition',
    [2, 8, 18, 32, 32, 13, 2], '[Rn] 5f¹⁴ 6d⁵ 7s²', '7', 'Padat', null, 740, null, null,
    'Unsur sintetis superberat yang hanya pernah dibuat beberapa atom sekaligus dengan waktu paruh sekitar 1 menit.',
    'Membentuk senyawa oksiklorida mudah menguap (BhO₃Cl) yang mengonfirmasi posisinya di golongan 7 (biloks +7) seperti renium.',
    'Digunakan khusus dalam penelitian sains dasar fisika nuklir dan kimia atom tunggal; dinamai dari Niels Bohr.'
  ],
  [
    108, 'Hs', 'Hasium', 'Hassium', '[269]', 8, 7, 7, 8, 'd', 'transition',
    [2, 8, 18, 32, 32, 14, 2], '[Rn] 5f¹⁴ 6d⁶ 7s²', '8', 'Padat', null, 733, null, null,
    'Unsur superberat radioaktif berumur sangat pendek yang diprediksi berwujud logam padat berdensitas tinggi.',
    'Membentuk tetroksida HsO₄ yang menguap pada suhu rendah, membuktikan kesamaan sifat dengan osmium (biloks +8).',
    'Terbatas untuk eksperimen fisika partikel dan verifikasi hukum periodik pada unsur superberat.'
  ],
  [
    109, 'Mt', 'Meitnerium', 'Meitnerium', '[278]', 9, 7, 7, 9, 'd', 'transition',
    [2, 8, 18, 32, 32, 15, 2], '[Rn] 5f¹⁴ 6d⁷ 7s²', '9', 'Padat', null, 800, null, null,
    'Unsur sintetis superberat radioaktif dengan waktu paruh sekitar 4–8 detik; dinamai dari fisikawan nuklir Lise Meitner.',
    'Diprediksi bersifat seperti logam mulia iridium dengan kecenderungan bilangan oksidasi +1, +3, dan +6.',
    'Hanya diproduksi dalam riset akselerator ion berat untuk mempelajari batas kestabilan inti atom.'
  ],
  [
    110, 'Ds', 'Darmstadtium', 'Darmstadtium', '[281]', 10, 7, 7, 10, 'd', 'transition',
    [2, 8, 18, 32, 32, 16, 2], '[Rn] 5f¹⁴ 6d⁸ 7s²', '10', 'Padat', null, 960, null, null,
    'Unsur superberat sintetis berumur singkat (~12 detik) yang diprediksi berwujud padat pada suhu kamar.',
    'Berada di golongan 10 di bawah platina; diprediksi memiliki sifat logam mulia dengan bilangan oksidasi +2 dan +4.',
    'Digunakan semata-mata untuk penelitian fisika nuklir eksperimental.'
  ],
  [
    111, 'Rg', 'Roentgenium', 'Roentgenium', '[282]', 11, 7, 7, 11, 'd', 'transition',
    [2, 8, 18, 32, 32, 17, 2], '[Rn] 5f¹⁴ 6d⁹ 7s²', '11', 'Padat', null, 1020, null, null,
    'Unsur superberat sintetis radioaktif yang sangat tidak stabil dengan waktu paruh sekitar 100 detik pada isotop terberatnya.',
    'Terletak di golongan 11 di bawah emas; efek relativistik diperkirakan membuatnya berbiloks stabil +3 dan sangat mulia.',
    'Terbatas pada penelitian akselerator partikel; dinamai untuk menghormati penemu sinar-X Wilhelm Röntgen.'
  ],
  [
    112, 'Cn', 'Kopernisium', 'Copernicium', '[285]', 12, 7, 7, 12, 'd', 'transition',
    [2, 8, 18, 32, 32, 18, 2], '[Rn] 5f¹⁴ 6d¹⁰ 7s²', '12', 'Cair', null, 1155, null, null,
    'Unsur superberat sintetis yang efek relativistik elektron 7s²-nya sangat kuat sehingga diprediksi sangat mudah menguap atau cair/gas.',
    'Menunjukkan karakter lebih inert daripada raksa dan berinteraksi lemah dengan permukaan emas; biloks prediksi +2.',
    'Diteliti di laboratorium fisika nuklir internasional; dinamai dari astronom Nicolaus Copernicus.'
  ],
  [
    113, 'Nh', 'Nihonium', 'Nihonium', '[286]', 13, 7, 7, 13, 'p', 'post-transition',
    [2, 8, 18, 32, 32, 18, 3], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', '3', 'Padat', null, 705, null, null,
    'Unsur sintetis pertama yang ditemukan di Asia (RIKEN, Jepang); sangat radioaktif dengan waktu paruh sekitar 10 detik.',
    'Diprediksi memiliki sifat antara talium dan astatin dengan bilangan oksidasi utama +1 akibat stabilitas pasangan 7s².',
    'Digunakan khusus dalam penelitian fisika nuklir dan kimia unsur superberat.'
  ],
  [
    114, 'Fl', 'Flerovium', 'Flerovium', '[289]', 14, 7, 7, 14, 'p', 'post-transition',
    [2, 8, 18, 32, 32, 18, 4], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', '4', 'Padat', null, 824, null, null,
    'Unsur superberat radioaktif dengan waktu paruh beberapa detik; terletak dekat "pulau kestabilan" nuklir teoritis.',
    'Efek relativistik membuat elektron 7p₁/₂ sangat terikat sehingga sifatnya jauh lebih mulia dan volatil dibanding timbal; biloks +2.',
    'Digunakan dalam penelitian ilmiah tentang kestabilan inti superberat dan kimia atom tunggal.'
  ],
  [
    115, 'Mc', 'Moskovium', 'Moscovium', '[290]', 15, 7, 7, 15, 'p', 'post-transition',
    [2, 8, 18, 32, 32, 18, 5], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', '5', 'Padat', null, 538, null, null,
    'Unsur sintetis superberat radioaktif berumur sangat singkat (~0,6 detik) yang diproduksi di laboratorium melalui fusi nuklir.',
    'Diprediksi berperilaku lebih reaktif dibanding bismut dengan kecenderungan kuat membentuk ion bermuatan +1 dan +3.',
    'Hanya diproduksi untuk penelitian ilmiah nuklir dasar di akselerator ion berat.'
  ],
  [
    116, 'Lv', 'Livermorium', 'Livermorium', '[293]', 16, 7, 7, 16, 'p', 'post-transition',
    [2, 8, 18, 32, 32, 18, 6], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', '6', 'Padat', null, 637, null, null,
    'Unsur superberat radioaktif sintetis dengan waktu paruh puluhan milidetik.',
    'Terletak di golongan 16 di bawah polonium; diprediksi bersifat logam pascatransisi dengan bilangan oksidasi stabil +2.',
    'Digunakan eksklusif untuk penelitian ilmiah fisika dan kimia nuklir unsur superberat.'
  ],
  [
    117, 'Ts', 'Tenesin', 'Tennessine', '[294]', 17, 7, 7, 17, 'p', 'halogen',
    [2, 8, 18, 32, 32, 18, 7], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', '7', 'Padat', null, 743, null, null,
    'Unsur terberat kedua yang pernah disintesis; sangat radioaktif dengan waktu paruh puluhan milidetik dan diprediksi berwujud padat.',
    'Terletak di golongan 17 (halogen), namun efek relativistik diprediksi melemahkan sifat nonlogamnya sehingga mirip metaloid; biloks -1, +1, +3.',
    'Terbatas pada eksperimen riset fisika nuklir dasar; dinamai dari negara bagian Tennessee, AS.'
  ],
  [
    118, 'Og', 'Oganesson', 'Oganesson', '[294]', 18, 7, 7, 18, 'p', 'noble-gas',
    [2, 8, 18, 32, 32, 18, 8], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', '8', 'Padat', null, 860, null, null,
    'Unsur bernomor atom tertinggi yang diakui IUPAC (Z = 118); sangat radioaktif (~0,7 ms) dan diprediksi berwujud padat karena polarisabilitas tinggi.',
    'Berada di golongan 18 (gas mulia), namun efek relativistik membuat kulit terluarnya jauh lebih terpolarisasi dan berpotensi sedikit reaktif.',
    'Hanya diproduksi beberapa atom di akselerator partikel untuk penelitian struktur inti superberat; dinamai dari Yuri Oganessian.'
  ],
];

export const PERIODIC_ELEMENTS = RAW_ELEMENTS.map((row) => {
  const [
    atomicNumber,
    symbol,
    name,
    intlName,
    atomicMass,
    group,
    period,
    gridRow,
    gridCol,
    block,
    categoryId,
    shells,
    electronConfig,
    valenceElectrons,
    phase,
    atomicRadiusPm,
    ionizationEnergyKj,
    electronegativity,
    electronAffinityKj,
    physicalProps,
    chemicalProps,
    uses,
  ] = row;

  const numericMass = parseFloat(String(atomicMass).replace(/[\[\]]/g, '')) || atomicNumber * 2;
  const protons = atomicNumber;
  const neutrons = Math.max(0, Math.round(numericMass) - atomicNumber);

  return {
    atomicNumber,
    symbol,
    name,
    intlName,
    atomicMass: String(atomicMass),
    group,
    period,
    gridRow,
    gridCol,
    block,
    categoryId,
    category: CATEGORY_MAP[categoryId].label,
    shells,
    electronConfig,
    valenceElectrons: String(valenceElectrons),
    phase,
    protons,
    neutrons,
    atomicRadiusPm,
    ionizationEnergyKj,
    electronegativity,
    electronAffinityKj,
    physicalProps,
    chemicalProps,
    uses,
  };
});

export function getElementGroupLabel(el) {
  const romanMap = {
    1: 'IA',
    2: 'IIA',
    3: 'IIIB',
    4: 'IVB',
    5: 'VB',
    6: 'VIB',
    7: 'VIIB',
    8: 'VIIIB',
    9: 'VIIIB',
    10: 'VIIIB',
    11: 'IB',
    12: 'IIB',
    13: 'IIIA',
    14: 'IVA',
    15: 'VA',
    16: 'VIA',
    17: 'VIIA',
    18: 'VIIIA',
  };
  const roman = romanMap[el.group] || '';
  if (el.categoryId === 'lanthanide') {
    return `${el.group} (${roman} · Deret Lantanida)`;
  }
  if (el.categoryId === 'actinide') {
    return `${el.group} (${roman} · Deret Aktinida)`;
  }
  return `${el.group} (${roman})`;
}
