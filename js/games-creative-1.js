import { addGamificationEvent, loadGamification } from './gamification.js';
import { escapeHtml, iconHtml } from './shared.js';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// =====================================================================
// 1. WORD QUEST — Wordle Inspired (Multi-Kategori Pelajaran)
// =====================================================================
const WORD_QUEST_BAG_STORAGE_KEY = 'digiquest_word_quest_bag_v1';
const WORD_QUEST_LENGTH_RULES = {
  easy: [4, 5],
  medium: [6, 6],
  hard: [7, 8],
};
let inMemoryWordBagStore = {};

function fisherYatesShuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadWordQuestBagStore() {
  try {
    const raw = window.localStorage.getItem(WORD_QUEST_BAG_STORAGE_KEY);
    if (!raw) return { ...inMemoryWordBagStore };
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      inMemoryWordBagStore = parsed;
      return parsed;
    }
  } catch {
    // Gunakan fallback memori jika localStorage tidak tersedia
  }
  return { ...inMemoryWordBagStore };
}

function saveWordQuestBagEntry(bucketKey, entry) {
  const latest = loadWordQuestBagStore();
  latest[bucketKey] = entry;
  inMemoryWordBagStore = latest;
  try {
    window.localStorage.setItem(WORD_QUEST_BAG_STORAGE_KEY, JSON.stringify(latest));
  } catch {
    // Abaikan jika penyimpanan dibatasi
  }
}

function getValidatedWordPool(cat, diff) {
  const rawPool = WORD_QUEST_BANK[cat]?.[diff] || WORD_QUEST_BANK.Biologi.easy;
  const [minLen, maxLen] = WORD_QUEST_LENGTH_RULES[diff] || [4, 8];
  const seen = new Set();
  const valid = [];

  for (const item of rawPool) {
    if (!item || typeof item.word !== 'string') continue;
    const cleanWord = item.word.trim().toUpperCase();
    if (!/^[A-Z]+$/.test(cleanWord)) continue;
    if (cleanWord.length < minLen || cleanWord.length > maxLen) continue;
    if (seen.has(cleanWord)) continue;
    seen.add(cleanWord);
    valid.push({
      word: cleanWord,
      clue: String(item.clue || '').trim(),
      info: String(item.info || '').trim(),
    });
  }

  return valid.length > 0 ? valid : rawPool;
}

function drawNextWordFromShuffleBag(cat, diff, sessionPrevWord = null) {
  const validPool = getValidatedWordPool(cat, diff);
  const wordMap = new Map(validPool.map((item) => [item.word, item]));
  const validWords = validPool.map((item) => item.word);
  const bucketKey = `${cat}::${diff}`;
  const store = loadWordQuestBagStore();
  const prevState = store[bucketKey] && typeof store[bucketKey] === 'object' ? store[bucketKey] : {};

  let lastWord = typeof prevState.lastWord === 'string' && wordMap.has(prevState.lastWord) ? prevState.lastWord : null;
  const avoidWord = sessionPrevWord || lastWord;

  let usedOrder = Array.isArray(prevState.usedOrder)
    ? prevState.usedOrder.filter((w, idx, arr) => wordMap.has(w) && arr.indexOf(w) === idx)
    : [];

  let bag = Array.isArray(prevState.bag)
    ? prevState.bag.filter((w, idx, arr) => wordMap.has(w) && arr.indexOf(w) === idx)
    : [];

  if (bag.length === 0) {
    const usedSet = new Set(usedOrder);
    const neverUsed = validWords.filter((w) => !usedSet.has(w));
    const alreadyUsed = validWords.filter((w) => usedSet.has(w));

    const freshShuffled =
      neverUsed.length > 0 && alreadyUsed.length > 0
        ? [...fisherYatesShuffle(neverUsed), ...fisherYatesShuffle(alreadyUsed)]
        : fisherYatesShuffle(validWords);

    if (freshShuffled.length > 1 && avoidWord && freshShuffled[0] === avoidWord) {
      const swapIdx = freshShuffled.findIndex(
        (w, i) => i > 0 && w !== lastWord && w !== sessionPrevWord
      );
      const fallbackIdx = swapIdx !== -1 ? swapIdx : 1;
      [freshShuffled[0], freshShuffled[fallbackIdx]] = [freshShuffled[fallbackIdx], freshShuffled[0]];
    }
    bag = freshShuffled;
  }

  let pickIdx = 0;
  if (bag.length > 1 && (bag[0] === lastWord || bag[0] === sessionPrevWord)) {
    const altIdx = bag.findIndex((w) => w !== lastWord && w !== sessionPrevWord);
    if (altIdx !== -1) pickIdx = altIdx;
    else {
      const altLastIdx = bag.findIndex((w) => w !== lastWord);
      if (altLastIdx !== -1) pickIdx = altLastIdx;
    }
  }

  const chosenWord = bag[pickIdx] || validWords[0];
  const nextBag = bag.filter((_, idx) => idx !== pickIdx);
  const nextUsedOrder = [...usedOrder.filter((w) => w !== chosenWord), chosenWord];

  saveWordQuestBagEntry(bucketKey, {
    bag: nextBag,
    lastWord: chosenWord,
    usedOrder: nextUsedOrder,
  });

  return wordMap.get(chosenWord) || validPool[0];
}
const WORD_QUEST_BANK = {
  Biologi: {
    easy: [
      { word: 'HIFA', clue: 'Benang halus penyusun tubuh jamur multiseluler', info: 'Hifa adalah filamen seluler penyusun tubuh fungi yang menyerap nutrisi.' },
      { word: 'SPORA', clue: 'Alat perkembangbiakan mikroskopis pada fungi', info: 'Spora (n) dapat dihasilkan secara aseksual maupun seksual untuk menyebar ke substrat baru.' },
      { word: 'KITIN', clue: 'Polisakarida penyusun dinding sel jamur', info: 'Berbeda dengan tumbuhan yang berdinding selulosa, dinding sel fungi tersusun atas kitin.' },
      { word: 'JAMUR', clue: 'Organisme eukariotik heterotrof penyerap nutrien', info: 'Kingdom Fungi mencakup ragi uniseluler, kapang, hingga cendawan bertubuh buah.' },
      { word: 'SEPTA', clue: 'Sekat berpori pemisah sel di dalam hifa', info: 'Hifa bersepta memiliki dinding sekat melintang yang memungkinkan perpindahan sitoplasma.' },
      { word: 'RAGI', clue: 'Jamur uniseluler yang berperan dalam fermentasi roti', info: 'Saccharomyces cerevisiae adalah ragi Ascomycota yang memfermentasi gula menjadi alkohol dan CO₂.' },
    ],
    medium: [
      { word: 'KAPANG', clue: 'Fungi multiseluler berbentuk benang yang tumbuh di roti', info: 'Kapang seperti Rhizopus oryzae membentuk anyaman hifa terlihat seperti kapas.' },
      { word: 'KHAMIR', clue: 'Istilah biologi untuk jamur bersel tunggal (yeast)', info: 'Khamir berkembang biak secara aseksual dengan membentuk tunas (budding).' },
      { word: 'LAMELA', clue: 'Bilah di bawah tudung jamur tempat spora terbentuk', info: 'Pada Basidiomycota, lamela menjadi tempat melekatnya basidium penghasil basidiospora.' },
      { word: 'PILEUS', clue: 'Bagian tudung pelindung di puncak tubuh buah jamur', info: 'Pileus melindungi lamela dari hujan dan sinar matahari langsung agar spora matang.' },
      { word: 'ZIGOTA', clue: 'Sel diploid hasil peleburan inti pada kariogami', info: 'Tahap kariogami menyatukan dua inti haploid (n + n) menjadi zigot diploid (2n).' },
      { word: 'TUDUNG', clue: 'Bagian atas cendawan berbentuk seperti payung', info: 'Tudung (pileus) menopang struktur reproduksi penghasil spora di sisi bawahnya.' },
    ],
    hard: [
      { word: 'MISELIUM', clue: 'Jalinan kumpulan hifa bercabang dalam substrat', info: 'Miselium memperluas bidang penyerapan enzimatis jamur pada kayu lapuk atau tanah.' },
      { word: 'HAPLOID', clue: 'Status sel yang memiliki satu set kromosom (n)', info: 'Hifa vegetatif dan spora jamur umumnya berada pada fase haploid (n).' },
      { word: 'DIPLOID', clue: 'Status inti sel setelah kariogami dengan dua set kromosom (2n)', info: 'Fase diploid pada jamur berlangsung singkat sebelum segera mengalami meiosis.' },
      { word: 'MEIOSIS', clue: 'Pembelahan sel yang menurunkan kromosom 2n menjadi n', info: 'Meiosis pada zigot jamur menghasilkan spora seksual haploid yang bervariasi genetik.' },
      { word: 'SIMBION', clue: 'Organisme yang hidup berdampingan saling terkait dengan inang', info: 'Lumut kerak (lichen) dan mikoriza merupakan bentuk simbiosis mutualisme fungi.' },
      { word: 'SAPROBA', clue: 'Sifat jamur pengurai sisa organisme mati', info: 'Jamur saproba berperan vital mengembalikan unsur hara karbon dan nitrogen ke tanah.' },
    ],
  },
  Fisika: {
    easy: [
      { word: 'GAYA', clue: 'Tarikan atau dorongan yang mengubah gerak benda', info: 'Dalam SI, gaya diukur dalam satuan Newton (N).' },
      { word: 'GERAK', clue: 'Perubahan posisi suatu benda terhadap titik acuan', info: 'Gerak bersifat relatif bergantung pada kerangka acuan pengamat.' },
      { word: 'JARAK', clue: 'Panjang seluruh lintasan yang ditempuh benda', info: 'Jarak merupakan besaran skalar yang selalu bernilai positif atau nol.' },
      { word: 'WAKTU', clue: 'Besaran pokok berdimensi T dengan satuan sekon', info: 'Selang waktu t menentukan laju perubahan posisi dan kecepatan benda.' },
      { word: 'MASSA', clue: 'Ukuran kelembaman benda dalam satuan kilogram', info: 'Massa adalah besaran skalar pokok yang nilainya tetap di mana pun.' },
      { word: 'SEKON', clue: 'Satuan Sistem Internasional untuk besaran waktu', info: 'Satu sekon (s) digunakan dalam rumus GLB s = v · t dan GLBB.' },
    ],
    medium: [
      { word: 'VEKTOR', clue: 'Besaran yang memiliki nilai besar sekaligus arah', info: 'Perpindahan, kecepatan, dan percepatan merupakan besaran vektor.' },
      { word: 'SKALAR', clue: 'Besaran fisika yang hanya memiliki nilai tanpa arah', info: 'Jarak tempuh, kelajuan, massa, dan waktu termasuk besaran skalar.' },
      { word: 'TEMPUH', clue: 'Kata untuk jarak lintasan total yang dilalui benda', info: 'Jarak tempuh sama dengan besar perpindahan jika benda bergerak lurus satu arah.' },
      { word: 'SATUAN', clue: 'Pembanding standar seperti meter, kilogram, dan sekon', info: 'Sistem Internasional (SI) menjaga keseragaman satuan pengukuran ilmiah.' },
      { word: 'MOMENT', clue: 'Hasil kali besaran yang menggambarkan kecenderungan gerak/putar', info: 'Konsep momen dan momentum sangat krusial dalam mekanika klasik.' },
      { word: 'NEWTON', clue: 'Nama ilmuwan perumus tiga hukum gerak dan satuan gaya', info: 'Hukum II Newton menyatakan percepatan sebanding dengan resultan gaya.' },
    ],
    hard: [
      { word: 'GRADIEN', clue: 'Kemiringan garis pada grafik s-t maupun v-t', info: 'Gradien grafik s-t menyatakan kecepatan, sedangkan gradien grafik v-t menyatakan percepatan.' },
      { word: 'INERSIA', clue: 'Kecenderungan benda mempertahankan keadaan geraknya', info: 'Hukum I Newton dikenal sebagai hukum kelembaman atau inersia.' },
      { word: 'LINTASAN', clue: 'Jalur atau jejak titik-titik yang dilalui benda bergerak', info: 'Bentuk lintasan gerak lurus berupa garis lurus satu dimensi.' },
      { word: 'MOMENTUM', clue: 'Hasil kali massa dengan kecepatan benda bergerak (p = m·v)', info: 'Momentum merupakan besaran vektor yang kekal saat tidak ada gaya luar.' },
      { word: 'DINAMIS', clue: 'Keadaan sistem yang terus bergerak atau berubah terhadap waktu', info: 'Kinematika dan dinamika menganalisis sistem benda yang bergerak dinamis.' },
      { word: 'PARABOL', clue: 'Bentuk kurva grafik s-t pada gerak GLBB dipercepat', info: 'Karena s = v₀t + ½at², grafik posisi-waktu membentuk lengkungan parabola.' },
    ],
  },
  Kimia: {
    easy: [
      { word: 'ATOM', clue: 'Partikel dasar penyusun materi terdiri dari inti dan elektron', info: 'Nomor atom (Z) sama dengan jumlah proton dalam inti atom netral.' },
      { word: 'IONIK', clue: 'Ikatan kimia akibat serah terima elektron logam dan nonlogam', info: 'Gaya tarik elektrostatis antara kation (+) dan anion (−) membentuk ikatan ionik.' },
      { word: 'OKTET', clue: 'Aturan kestabilan atom dengan 8 elektron valensi', info: 'Unsur gas mulia selain Helium memiliki konfigurasi oktet yang sangat stabil.' },
      { word: 'UNSUR', clue: 'Zat tunggal murni yang tersusun dari satu jenis atom', info: 'Terdapat 118 unsur resmi dalam tabel periodik IUPAC dari Hidrogen hingga Oganesson.' },
      { word: 'LOGAM', clue: 'Kelompok unsur penghantar listrik yang mudah melepas elektron', info: 'Logam alkali dan alkali tanah mudah membentuk ion positif (kation).' },
      { word: 'ASAM', clue: 'Zat dengan pH di bawah 7 yang melepas ion H⁺ dalam air', info: 'Asam bereaksi dengan basa menghasilkan garam dan air (netralisasi).' },
    ],
    medium: [
      { word: 'PROTON', clue: 'Partikel subatomik bermuatan positif di dalam inti atom', info: 'Jumlah proton menentukan identitas dan nomor atom suatu unsur kimia.' },
      { word: 'KATION', clue: 'Ion bermuatan positif karena atom melepas elektron', info: 'Contohnya Natrium (Na) melepas 1 elektron menjadi kation Na⁺.' },
      { word: 'DUPLET', clue: 'Kestabilan atom dengan 2 elektron valensi seperti Helium', info: 'Atom Hidrogen berbagi sepasang elektron membentuk ikatan kovalen agar mencapai duplet.' },
      { word: 'OKSIDA', clue: 'Senyawa biner hasil reaksi suatu unsur dengan oksigen', info: 'Contohnya Magnesium Oksida (MgO) yang terbentuk melalui ikatan ionik.' },
      { word: 'KARBON', clue: 'Unsur nonlogam bernomor atom 6 dengan 4 elektron valensi', info: 'Karbon (C) mampu membentuk rantai kovalen panjang sebagai tulang punggung senyawa organik.' },
      { word: 'KALIUM', clue: 'Logam alkali golongan IA dengan simbol K (Z = 19)', info: 'Kalium sangat reaktif dengan air dan berperan penting sebagai elektrolit sel.' },
    ],
    hard: [
      { word: 'KOVALEN', clue: 'Ikatan kimia melalui pemakaian bersama pasangan elektron', info: 'Terjadi antara sesama atom nonlogam seperti pada molekul H₂ dan H₂O.' },
      { word: 'NEUTRON', clue: 'Partikel inti atom yang tidak bermuatan listrik (netral)', info: 'Nomor massa (A) merupakan jumlah proton ditambah jumlah neutron.' },
      { word: 'HALOGEN', clue: 'Unsur golongan VIIA yang sangat reaktif membentuk garam', info: 'Fluorin (F), Klorin (Cl), Bromin (Br), dan Iodin (I) memiliki 7 elektron valensi.' },
      { word: 'PERIODE', clue: 'Baris mendatar dalam tabel periodik yang menunjukkan jumlah kulit', info: 'Tabel periodik modern terdiri atas 7 periode dari H hingga Og.' },
      { word: 'MOLEKUL', clue: 'Gabungan dua atom atau lebih yang terikat secara kovalen', info: 'Contoh molekul unsur adalah O₂ dan molekul senyawa adalah H₂O.' },
      { word: 'ELEKTRON', clue: 'Partikel bermuatan negatif yang mengorbit inti pada kulit atom', info: 'Elektron pada kulit terluar disebut elektron valensi penentu sifat kimia.' },
    ],
  },
  Matematika: {
    easy: [
      { word: 'AKAR', clue: 'Nilai x pembuat nol fungsi pada persamaan kuadrat', info: 'Akar real merupakan absis titik potong parabola dengan sumbu-X.' },
      { word: 'SUMBU', clue: 'Garis koordinat X, Y, atau garis simetri parabola', info: 'Sumbu simetri membagi grafik parabola menjadi dua bagian sama persis.' },
      { word: 'GARIS', clue: 'Grafik persamaan linear ketika koefisien a = 0', info: 'Jika a = 0 pada y = ax² + bx + c, grafik menjadi garis lurus.' },
      { word: 'TITIK', clue: 'Pasangan koordinat (x, y) pada bidang Kartesius', info: 'Titik puncak parabola terletak di (-b/2a, f(-b/2a)).' },
      { word: 'KURVA', clue: 'Garis lengkung grafik fungsi kuadrat di bidang Kartesius', info: 'Kelengkungan kurva parabola semakin sempit jika |a| semakin besar.' },
      { word: 'NILAI', clue: 'Besaran angka hasil evaluasi suatu fungsi atau variabel', info: 'Nilai diskriminan D = b² − 4ac menentukan jumlah akar real persamaan.' },
    ],
    medium: [
      { word: 'FUNGSI', clue: 'Relasi yang memetakan setiap input x ke tepat satu output y', info: 'Fungsi kuadrat memiliki bentuk umum f(x) = ax² + bx + c dengan a ≠ 0.' },
      { word: 'PUNCAK', clue: 'Titik balik maksimum atau minimum dari grafik parabola', info: 'Jika a > 0 titik puncak adalah minimum; jika a < 0 titik puncak adalah maksimum.' },
      { word: 'GRAFIK', clue: 'Visualisasi kurva persamaan pada bidang koordinat X-Y', info: 'Grafik fungsi kuadrat selalu simetris terhadap garis x = -b/(2a).' },
      { word: 'FAKTOR', clue: 'Bentuk perkalian aljabar seperti (x − 2)(x − 3) = 0', info: 'Pemfaktoran adalah salah satu metode tercepat mencari akar persamaan kuadrat.' },
      { word: 'KEMBAR', clue: 'Kondisi dua akar real yang nilainya sama saat D = 0', info: 'Ketika D = 0, parabola menyinggung sumbu-X di tepat satu titik.' },
      { word: 'LINEAR', clue: 'Persamaan berderajat satu yang grafiknya berupa garis lurus', info: 'Persamaan linear berbentuk y = mx + c dengan gradien m konstan.' },
    ],
    hard: [
      { word: 'PARABOLA', clue: 'Nama bentuk geometris grafik fungsi kuadrat y = ax² + bx + c', info: 'Parabola membuka ke atas jika a > 0 dan membuka ke bawah jika a < 0.' },
      { word: 'SIMETRI', clue: 'Sifat seimbang kedua sisi kurva terhadap garis x = -b/2a', info: 'Setiap pasangan titik pada parabola berjarak horizontal sama dari sumbu simetri.' },
      { word: 'ALJABAR', clue: 'Cabang matematika yang menggunakan huruf/variabel dalam persamaan', info: 'Rumus kuadratik ABC diturunkan menggunakan metode melengkapkan kuadrat aljabar.' },
      { word: 'EKSTREM', clue: 'Nilai maksimum atau minimum fungsi pada titik puncak', info: 'Nilai ekstrem fungsi kuadrat adalah yp = -D / (4a).' },
      { word: 'ABSOLUT', clue: 'Nilai mutlak jarak suatu bilangan dari titik nol', info: 'Besar |a| mengatur seberapa curam bukaan grafik fungsi kuadrat.' },
      { word: 'DEFINIT', clue: 'Kurva kuadrat yang tidak pernah memotong sumbu-X (D < 0)', info: 'Parabola definit positif selalu berada di atas sumbu-X karena a > 0 dan D < 0.' },
    ],
  },
  Informatika: {
    easy: [
      { word: 'BINER', clue: 'Sistem bilangan basis 2 yang hanya memakai angka 0 dan 1', info: 'Seluruh instruksi dan data dalam komputer diproses dalam bentuk bit biner.' },
      { word: 'OKTAL', clue: 'Sistem bilangan basis 8 dengan digit 0 sampai 7', info: 'Setiap satu digit oktal mewakili tepat 3 bit bilangan biner.' },
      { word: 'INPUT', clue: 'Tahap pemasukan data ke sistem komputer (keyboard/sensor)', info: 'Dalam model IPOS, Input merupakan gerbang awal sebelum Process.' },
      { word: 'DATA', clue: 'Fakta mentah berupa angka, teks, atau sinyal yang diolah', info: 'Data mentah diproses oleh CPU menjadi informasi yang bermakna.' },
      { word: 'KODE', clue: 'Susunan instruksi pemrograman atau representasi simbol', info: 'Kode program diterjemahkan menjadi instruksi biner yang dieksekusi CPU.' },
      { word: 'BYTE', clue: 'Satuan memori digital yang tersusun atas 8 bit biner', info: 'Satu byte mampu merepresentasikan 256 nilai (0 hingga 255 dalam desimal).' },
    ],
    medium: [
      { word: 'OUTPUT', clue: 'Hasil keluaran pemrosesan data pada layar atau printer', info: 'Monitor, speaker, dan printer merupakan perangkat keras tahap Output.' },
      { word: 'PROSES', clue: 'Tahap pengolahan data oleh CPU berdasarkan algoritma', info: 'Di dalam tahap Process, ALU dan CU mengeksekusi instruksi program.' },
      { word: 'SISTEM', clue: 'Kesatuan hardware, software, dan brainware yang saling bekerja', info: 'Sistem komputer membutuhkan ketiganya agar proses komputasi berjalan.' },
      { word: 'MEMORI', clue: 'Komponen penyimpan data dan instruksi sementara maupun tetap', info: 'RAM bersifat volatile sementara, sedangkan ROM menyimpan firmware permanen.' },
      { word: 'LOGIKA', clue: 'Operasi penalaran benar-salah (AND, OR, NOT) di CPU', info: 'ALU memproses operasi aritmetika sekaligus gerbang logika digital.' },
      { word: 'MODULO', clue: 'Operasi mencari sisa pembagian yang dipakai saat konversi basis', info: 'Konversi desimal ke biner memakai pembagian berulang dengan sisa bagi (modulo 2).' },
    ],
    hard: [
      { word: 'REGISTER', clue: 'Memori super cepat berukuran kecil tepat di dalam CPU', info: 'Register menyimpan operand dan alamat instruksi yang sedang diproses CPU.' },
      { word: 'PROGRAM', clue: 'Kumpulan instruksi terstruktur untuk menyelesaikan masalah', info: 'Program disimpan di storage lalu dimuat ke RAM sebelum dieksekusi CPU.' },
      { word: 'KOMPUTER', clue: 'Mesin pengolah data elektronik berbasis siklus IPOS', info: 'Komputer modern mengintegrasikan unit input, prosesor, memori, dan output.' },
      { word: 'STORAGE', clue: 'Penyimpanan sekunder non-volatile seperti SSD dan HDD', info: 'Data di storage tetap aman tersimpan meskipun daya listrik dimatikan.' },
      { word: 'BOOLEAN', clue: 'Tipe aljabar logika bernilai True (1) atau False (0)', info: 'Aljabar Boolean menjadi fondasi perancangan sirkuit gerbang logika komputer.' },
      { word: 'HARDWARE', clue: 'Perangkat keras fisik komputer seperti CPU, RAM, dan monitor', info: 'Hardware bekerja menjalankan instruksi yang diberikan oleh software.' },
    ],
  },
};

export function mountWordQuestGame(hostEl, onInteract) {
  const categories = Object.keys(WORD_QUEST_BANK);
  let category = 'Biologi';
  let difficulty = 'easy'; // 'easy' | 'medium' | 'hard'
  let targetObj = null;
  let guesses = [];
  let currentGuess = '';
  let maxAttempts = 6;
  let status = 'idle'; // 'idle' | 'playing' | 'won' | 'lost'
  let streak = 0;
  let totalScore = 0;
  let roundsPlayed = 0;
  let roundsWon = 0;
  let hintUsed = false;
  let hintIndex = -1;
  let noticeMsg = '';
  let revealingRowIdx = -1;
  let lastPopCol = -1;
  let revealTimerId = null;
  let shakeTimerId = null;

  function clearAnimTimers() {
    if (revealTimerId) {
      window.clearTimeout(revealTimerId);
      revealTimerId = null;
    }
    if (shakeTimerId) {
      window.clearTimeout(shakeTimerId);
      shakeTimerId = null;
    }
  }

  function evaluateGuess(guess, target) {
    const res = new Array(target.length).fill('absent');
    const freq = {};
    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      if (guess[i] === ch) {
        res[i] = 'correct';
      } else {
        freq[ch] = (freq[ch] || 0) + 1;
      }
    }
    for (let i = 0; i < target.length; i++) {
      if (res[i] === 'correct') continue;
      const ch = guess[i];
      if (freq[ch] > 0) {
        res[i] = 'present';
        freq[ch] -= 1;
      }
    }
    return res;
  }

  function getKeyboardStates() {
    const rank = { absent: 1, present: 2, correct: 3 };
    const map = {};
    if (!targetObj) return map;
    for (const g of guesses) {
      const evalArr = evaluateGuess(g, targetObj.word);
      for (let i = 0; i < g.length; i++) {
        const ch = g[i];
        const st = evalArr[i];
        if (!map[ch] || rank[st] > rank[map[ch]]) {
          map[ch] = st;
        }
      }
    }
    return map;
  }

  function pulseKeyButton(keyCode) {
    const btn = hostEl.querySelector(`[data-wq-key="${keyCode}"]`);
    if (!btn) return;
    btn.classList.remove('is-pressed');
    void btn.offsetWidth;
    btn.classList.add('is-pressed');
    window.setTimeout(() => btn.classList.remove('is-pressed'), 130);
  }

  function updateTypingRowDom(popCol = -1) {
    if (!targetObj) return;
    const rowEl = hostEl.querySelector(`[data-wq-row="${guesses.length}"]`);
    const noticeEl = hostEl.querySelector('#wq-notice');
    if (noticeEl) {
      noticeEl.textContent = noticeMsg;
      noticeEl.style.display = noticeMsg ? 'block' : 'none';
    }
    if (!rowEl) {
      render();
      return;
    }
    const wordLen = targetObj.word.length;
    const tiles = rowEl.querySelectorAll('.wq-tile');
    for (let cIdx = 0; cIdx < wordLen; cIdx++) {
      const tile = tiles[cIdx];
      if (!tile) continue;
      const ch = currentGuess[cIdx] || '';
      const showHint = !ch && hintUsed && hintIndex === cIdx;
      tile.textContent = ch || (showHint ? targetObj.word[cIdx] : '');
      tile.className = 'wq-tile';
      if (ch) {
        tile.classList.add('is-filled');
        if (cIdx === popCol) {
          tile.classList.add('is-pop');
        }
      } else if (showHint) {
        tile.classList.add('is-hinted');
      }
    }
  }

  function triggerInvalidRowShake(msg) {
    noticeMsg = msg;
    const noticeEl = hostEl.querySelector('#wq-notice');
    if (noticeEl) {
      noticeEl.textContent = noticeMsg;
      noticeEl.style.display = 'block';
    }
    const rowEl = hostEl.querySelector(`[data-wq-row="${guesses.length}"]`);
    if (rowEl) {
      rowEl.classList.remove('is-shaking');
      void rowEl.offsetWidth;
      rowEl.classList.add('is-shaking');
      if (shakeTimerId) window.clearTimeout(shakeTimerId);
      shakeTimerId = window.setTimeout(() => {
        rowEl.classList.remove('is-shaking');
      }, 360);
    }
  }

  function startRound(resetSession = false) {
    clearAnimTimers();
    if (resetSession) {
      streak = 0;
      totalScore = 0;
      roundsPlayed = 0;
      roundsWon = 0;
    }
    const prevWord = targetObj?.word || null;
    targetObj = drawNextWordFromShuffleBag(category, difficulty, prevWord);
    maxAttempts = difficulty === 'hard' ? 5 : 6;
    guesses = [];
    currentGuess = '';
    hintUsed = false;
    hintIndex = -1;
    noticeMsg = '';
    revealingRowIdx = -1;
    lastPopCol = -1;
    status = 'playing';
    render();
  }

  function triggerHint() {
    if (status !== 'playing' || hintUsed || !targetObj) return;
    onInteract();
    const locked = new Set();
    for (const g of guesses) {
      for (let i = 0; i < targetObj.word.length; i++) {
        if (g[i] === targetObj.word[i]) locked.add(i);
      }
    }
    const avail = [];
    for (let i = 0; i < targetObj.word.length; i++) {
      if (!locked.has(i)) avail.push(i);
    }
    hintIndex = avail.length > 0 ? avail[Math.floor(Math.random() * avail.length)] : 0;
    hintUsed = true;
    noticeMsg = `Petunjuk huruf ke-${hintIndex + 1}: "${targetObj.word[hintIndex]}"`;
    updateTypingRowDom(-1);
    const hintBtn = hostEl.querySelector('#wq-hint-btn');
    if (hintBtn) hintBtn.disabled = true;
  }

  function pushLetter(letter) {
    if (status !== 'playing' || !targetObj) return;
    pulseKeyButton(letter);
    if (currentGuess.length < targetObj.word.length) {
      currentGuess += letter;
      lastPopCol = currentGuess.length - 1;
      noticeMsg = '';
      updateTypingRowDom(lastPopCol);
    }
  }

  function backspace() {
    if (status !== 'playing') return;
    pulseKeyButton('DEL');
    if (currentGuess.length > 0) {
      currentGuess = currentGuess.slice(0, -1);
      lastPopCol = -1;
      noticeMsg = '';
      updateTypingRowDom(-1);
    }
  }

  function submitGuess() {
    if (status !== 'playing' || !targetObj) return;
    pulseKeyButton('ENTER');
    if (currentGuess.length < targetObj.word.length) {
      triggerInvalidRowShake(`Lengkapi ${targetObj.word.length} huruf terlebih dahulu.`);
      return;
    }
    if (!/^[A-Z]+$/.test(currentGuess)) {
      triggerInvalidRowShake('Gunakan huruf A–Z yang valid.');
      return;
    }
    onInteract();
    const submitted = currentGuess;
    guesses = [...guesses, submitted];
    revealingRowIdx = guesses.length - 1;
    currentGuess = '';
    noticeMsg = '';
    lastPopCol = -1;

    if (submitted === targetObj.word) {
      status = 'won';
      roundsPlayed += 1;
      roundsWon += 1;
      streak += 1;
      const attemptsLeft = maxAttempts - guesses.length;
      const diffBase = difficulty === 'hard' ? 120 : difficulty === 'medium' ? 90 : 70;
      const roundPts = Math.max(40, diffBase + attemptsLeft * 18 + (streak - 1) * 15 - (hintUsed ? 20 : 0));
      totalScore += roundPts;
      const accuracy = Math.round((roundsWon / roundsPlayed) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'word_quest',
        gameTitle: 'Word Quest',
        score: totalScore,
        accuracy,
        extra: { difficulty, bestCombo: streak, won: true, status: 'Kata Terpecahkan' },
      });
    } else if (guesses.length >= maxAttempts) {
      status = 'lost';
      roundsPlayed += 1;
      streak = 0;
      const accuracy = Math.round((roundsWon / roundsPlayed) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'word_quest',
        gameTitle: 'Word Quest',
        score: totalScore,
        accuracy,
        extra: { difficulty, bestCombo: streak, won: false, status: 'Kesempatan Habis' },
      });
    }

    render();
    if (revealTimerId) window.clearTimeout(revealTimerId);
    revealTimerId = window.setTimeout(() => {
      revealingRowIdx = -1;
    }, targetObj.word.length * 95 + 520);
  }

  const onKeyDown = (e) => {
    if (status !== 'playing') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'Enter') {
      e.preventDefault();
      submitGuess();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      backspace();
    } else if (/^[a-zA-Z]$/.test(e.key)) {
      e.preventDefault();
      pushLetter(e.key.toUpperCase());
    }
  };
  window.addEventListener('keydown', onKeyDown);

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Word Puzzle · Multi-Kategori Sains</p>
              <h3 style="font-size:18px;font-weight:700;">Word Quest</h3>
            </div>
            <span class="font-mono" style="font-size:12px;color:var(--text-muted);">5 Kategori · 3 Tingkat</span>
          </div>

          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Tebak kata ilmiah rahasia dalam beberapa kesempatan (bisa mengetik langsung di keyboard atau ketuk papan huruf).
            Petunjuk warna: <strong style="color:var(--emerald-text);">Hijau</strong> (huruf &amp; posisi benar),
            <strong style="color:var(--amber-text);">Kuning</strong> (huruf benar, posisi salah), dan
            <strong style="color:var(--text-muted);">Abu-abu</strong> (huruf tidak ada di kata).
          </p>

          <div class="grid-2" style="gap:12px;">
            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Pilih Kategori Mapel</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${categories
                  .map(
                    (cat) => `
                  <button type="button" data-wq-cat="${cat}" class="btn btn-secondary btn-sm ${
                      category === cat ? 'is-active' : ''
                    }">${escapeHtml(cat)}</button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Tingkat Kesulitan</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${[
                  { id: 'easy', label: 'Easy (4–5 huruf · 6 coba)' },
                  { id: 'medium', label: 'Medium (6 huruf · 6 coba)' },
                  { id: 'hard', label: 'Hard (7–8 huruf · 5 coba)' },
                ]
                  .map(
                    (d) => `
                  <button type="button" data-wq-diff="${d.id}" class="btn btn-secondary btn-sm ${
                      difficulty === d.id ? 'is-active' : ''
                    }">${d.label}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:flex-start;">
            <button type="button" id="wq-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Word Quest</span>
            </button>
          </div>
        </div>
      `;

      hostEl.querySelectorAll('[data-wq-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          category = btn.getAttribute('data-wq-cat');
          render();
        });
      });
      hostEl.querySelectorAll('[data-wq-diff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          difficulty = btn.getAttribute('data-wq-diff');
          render();
        });
      });
      hostEl.querySelector('#wq-start-btn')?.addEventListener('click', () => {
        onInteract();
        startRound(true);
      });
      return;
    }

    const wordLen = targetObj.word.length;
    const keyStates = getKeyboardStates();
    const rowsHtml = [];
    for (let r = 0; r < maxAttempts; r++) {
      const submittedWord = guesses[r];
      const evalArr = submittedWord ? evaluateGuess(submittedWord, targetObj.word) : null;
      const isCurrentRow = r === guesses.length && status === 'playing';
      const isJustSubmitted = r === revealingRowIdx;
      const isWinningRow = status === 'won' && r === guesses.length - 1;
      const letters = submittedWord
        ? submittedWord.split('')
        : isCurrentRow
        ? currentGuess.padEnd(wordLen, ' ').split('')
        : new Array(wordLen).fill('');

      rowsHtml.push(`
        <div class="wq-row ${isJustSubmitted ? 'is-submitted' : ''}" data-wq-row="${r}" style="grid-template-columns:repeat(${wordLen}, minmax(0, 1fr));">
          ${letters
            .map((ch, cIdx) => {
              const trimCh = ch.trim();
              let cls = 'wq-tile';
              if (evalArr) {
                cls += ` is-${evalArr[cIdx]}`;
                if (isJustSubmitted) cls += ' is-revealing';
                if (isWinningRow) cls += ' is-win-bounce';
              } else if (trimCh) {
                cls += ' is-filled';
              } else if (isCurrentRow && hintUsed && hintIndex === cIdx) {
                cls += ' is-hinted';
              }
              return `<div class="${cls}" style="--wq-col:${cIdx};">${escapeHtml(
                trimCh || (isCurrentRow && hintUsed && hintIndex === cIdx ? targetObj.word[cIdx] : '')
              )}</div>`;
            })
            .join('')}
        </div>
      `);
    }

    const kbRows = ['QWERTYUIOP'.split(''), 'ASDFGHJKL'.split(''), ['ENTER', ...'ZXCVBNM'.split(''), 'DEL']];

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">
              Word Quest · ${escapeHtml(category)} · ${difficulty.toUpperCase()} (${wordLen} Huruf)
            </p>
            <h3 style="font-size:16.5px;font-weight:700;">Petunjuk: ${escapeHtml(targetObj.clue)}</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--emerald-text);">Streak: ${streak}</span>
            <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--amber-text);">Skor: ${totalScore}</span>
            <button type="button" id="wq-hint-btn" class="btn btn-secondary btn-sm" ${
              status !== 'playing' || hintUsed ? 'disabled' : ''
            }>Buka 1 Huruf</button>
            <button type="button" id="wq-config-btn" class="btn btn-secondary btn-sm">Ganti Mode</button>
          </div>
        </div>

        <div class="wq-board-wrap">
          <div class="wq-grid" style="max-width:${Math.max(260, wordLen * 54)}px;">
            ${rowsHtml.join('')}
          </div>
        </div>

        <p id="wq-notice" style="text-align:center;font-size:12.5px;font-weight:600;color:var(--amber-text);display:${
          noticeMsg ? 'block' : 'none'
        };">${escapeHtml(noticeMsg)}</p>

        ${
          status === 'won' || status === 'lost'
            ? `
          <div class="quiz-feedback ${status === 'won' ? 'is-correct wq-win-banner' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">
              ${
                status === 'won'
                  ? `Tepat Sekali! Kata "${escapeHtml(targetObj.word)}" terpecahkan dalam ${guesses.length}/${maxAttempts} percobaan.`
                  : `Kesempatan Habis! Kata rahasia adalah "${escapeHtml(targetObj.word)}".`
              }
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(targetObj.info)}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <span class="font-mono tabular-nums" style="font-size:12px;color:var(--text-muted);">
              Ronde selesai: ${roundsWon}/${roundsPlayed} menang · Streak: ${streak}
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="wq-restart-btn" class="btn btn-secondary btn-sm">Reset Sesi</button>
              <button type="button" id="wq-next-btn" class="btn btn-primary btn-sm">
                <span>Kata Berikutnya</span>
                ${iconHtml('ArrowRight', 14)}
              </button>
            </div>
          </div>
        `
            : `
          <div class="wq-keyboard" aria-label="Keyboard huruf Word Quest">
            ${kbRows
              .map(
                (row) => `
              <div class="wq-kb-row">
                ${row
                  .map((k) => {
                    const st = keyStates[k];
                    const cls = `wq-key ${k.length > 1 ? 'is-wide' : ''} ${st ? `is-${st}` : ''}`;
                    return `<button type="button" class="${cls}" data-wq-key="${k}">${
                      k === 'DEL' ? '⌫' : k === 'ENTER' ? 'Kirim' : k
                    }</button>`;
                  })
                  .join('')}
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </div>
    `;

    hostEl.querySelector('#wq-hint-btn')?.addEventListener('click', triggerHint);
    hostEl.querySelector('#wq-config-btn')?.addEventListener('click', () => {
      clearAnimTimers();
      status = 'idle';
      render();
    });
    hostEl.querySelector('#wq-next-btn')?.addEventListener('click', () => startRound(false));
    hostEl.querySelector('#wq-restart-btn')?.addEventListener('click', () => startRound(true));
    hostEl.querySelectorAll('[data-wq-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-wq-key');
        if (k === 'ENTER') submitGuess();
        else if (k === 'DEL') backspace();
        else if (k) pushLetter(k);
      });
    });
  }

  render();
  return () => {
    clearAnimTimers();
    window.removeEventListener('keydown', onKeyDown);
  };
}

// =====================================================================
// 2. BLOCK PUZZLE — Block Master (Drag-and-Drop + Tap Touch Control)
// =====================================================================
const BLOCK_SHAPES = {
  easy: [
    { name: '1×1', cells: [[0, 0]], color: '#2563eb' },
    { name: '1×2', cells: [[0, 0], [0, 1]], color: '#0891b2' },
    { name: '2×1', cells: [[0, 0], [1, 0]], color: '#0891b2' },
    { name: '1×3', cells: [[0, 0], [0, 1], [0, 2]], color: '#059669' },
    { name: '3×1', cells: [[0, 0], [1, 0], [2, 0]], color: '#059669' },
    { name: '2×2', cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: '#d97706' },
    { name: 'L-3', cells: [[0, 0], [1, 0], [1, 1]], color: '#e11d48' },
    { name: 'L-3b', cells: [[0, 0], [0, 1], [1, 0]], color: '#7c3aed' },
  ],
  medium: [
    { name: '1×2', cells: [[0, 0], [0, 1]], color: '#0891b2' },
    { name: '2×1', cells: [[0, 0], [1, 0]], color: '#0891b2' },
    { name: '1×3', cells: [[0, 0], [0, 1], [0, 2]], color: '#059669' },
    { name: '3×1', cells: [[0, 0], [1, 0], [2, 0]], color: '#059669' },
    { name: '1×4', cells: [[0, 0], [0, 1], [0, 2], [0, 3]], color: '#2563eb' },
    { name: '4×1', cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: '#2563eb' },
    { name: '2×2', cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: '#d97706' },
    { name: 'L-4', cells: [[0, 0], [1, 0], [2, 0], [2, 1]], color: '#e11d48' },
    { name: 'T-4', cells: [[0, 0], [0, 1], [0, 2], [1, 1]], color: '#7c3aed' },
    { name: 'Z-4', cells: [[0, 0], [0, 1], [1, 1], [1, 2]], color: '#0d9488' },
  ],
  hard: [
    { name: '1×3', cells: [[0, 0], [0, 1], [0, 2]], color: '#059669' },
    { name: '3×1', cells: [[0, 0], [1, 0], [2, 0]], color: '#059669' },
    { name: '1×4', cells: [[0, 0], [0, 1], [0, 2], [0, 3]], color: '#2563eb' },
    { name: '4×1', cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: '#2563eb' },
    { name: '2×2', cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: '#d97706' },
    { name: 'L-5', cells: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], color: '#e11d48' },
    { name: 'T-4', cells: [[0, 0], [0, 1], [0, 2], [1, 1]], color: '#7c3aed' },
    { name: '2×3', cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], color: '#0891b2' },
    { name: '3×3', cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], color: '#be123c' },
  ],
};

export function mountBlockPuzzleGame(hostEl, onInteract) {
  let difficulty = 'easy';
  let boardSize = 8;
  let board = [];
  let tray = [];
  let selectedTrayIdx = null;
  let hoverAnchor = null;
  let score = 0;
  let displayScore = 0;
  let linesClearedTotal = 0;
  let maxCombo = 0;
  let status = 'idle'; // 'idle' | 'playing' | 'gameover'
  let lastMoveMsg = 'Pilih blok lalu klik papan, atau seret (drag-and-drop) langsung ke papan.';
  let highScore = loadGamification().bestGameScores.block_puzzle?.score || 0;
  let activeDrag = null;
  let dragGhostEl = null;
  let justPlacedKeys = new Set();
  let clearingKeys = new Set();
  let comboBanner = null;
  let isAnimatingClear = false;
  let clearAnimTimerId = null;
  let scoreRafId = null;
  let dragMoveRafId = null;
  let pendingPointerEvt = null;

  function clearAllTimers() {
    if (clearAnimTimerId) {
      window.clearTimeout(clearAnimTimerId);
      clearAnimTimerId = null;
    }
    if (scoreRafId) {
      window.cancelAnimationFrame(scoreRafId);
      scoreRafId = null;
    }
    if (dragMoveRafId) {
      window.cancelAnimationFrame(dragMoveRafId);
      dragMoveRafId = null;
    }
  }

  function animateScoreTo(targetVal) {
    if (scoreRafId) window.cancelAnimationFrame(scoreRafId);
    const startVal = displayScore;
    if (startVal === targetVal) return;
    const startTime = performance.now();
    const duration = 320;
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      displayScore = Math.round(startVal + (targetVal - startVal) * eased);
      const sEl = hostEl.querySelector('#bp-score-val');
      if (sEl) sEl.textContent = `Skor: ${displayScore}`;
      if (t < 1) {
        scoreRafId = window.requestAnimationFrame(step);
      } else {
        displayScore = targetVal;
        scoreRafId = null;
      }
    };
    scoreRafId = window.requestAnimationFrame(step);
    const sEl = hostEl.querySelector('#bp-score-val');
    if (sEl) {
      sEl.classList.remove('is-score-pop');
      void sEl.offsetWidth;
      sEl.classList.add('is-score-pop');
    }
  }

  function createEmptyBoard(size) {
    const grid = Array.from({ length: size }, () => Array(size).fill(null));
    if (difficulty === 'hard') {
      const locks = [
        [2, 2],
        [2, size - 3],
        [size - 3, 2],
        [size - 3, size - 3],
      ];
      for (const [r, c] of locks) {
        grid[r][c] = '#475569';
      }
    }
    return grid;
  }

  function refillTray() {
    const pool = BLOCK_SHAPES[difficulty] || BLOCK_SHAPES.easy;
    tray = [0, 1, 2].map(() => {
      const tpl = pool[Math.floor(Math.random() * pool.length)];
      return { ...tpl, used: false };
    });
    selectedTrayIdx = 0;
  }

  function canPlace(piece, anchorR, anchorC) {
    if (!piece || piece.used) return false;
    for (const [dr, dc] of piece.cells) {
      const r = anchorR + dr;
      const c = anchorC + dc;
      if (r < 0 || r >= boardSize || c < 0 || c >= boardSize) return false;
      if (board[r][c] !== null) return false;
    }
    return true;
  }

  function hasAnyValidMove() {
    for (const piece of tray) {
      if (!piece || piece.used) continue;
      for (let r = 0; r < boardSize; r++) {
        for (let c = 0; c < boardSize; c++) {
          if (canPlace(piece, r, c)) return true;
        }
      }
    }
    return false;
  }

  function getPieceBounds(piece) {
    let maxR = 0;
    let maxC = 0;
    for (const [dr, dc] of piece.cells) {
      if (dr > maxR) maxR = dr;
      if (dc > maxC) maxC = dc;
    }
    return { rows: maxR + 1, cols: maxC + 1 };
  }

  function renderPieceMiniHtml(piece, cellPx = 14) {
    const { rows, cols } = getPieceBounds(piece);
    const cellSet = new Set(piece.cells.map(([r, c]) => `${r},${c}`));
    const items = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const filled = cellSet.has(`${r},${c}`);
        items.push(
          `<span style="width:${cellPx}px;height:${cellPx}px;border-radius:3px;${
            filled ? `background:${piece.color};box-shadow:inset 0 -2px 0 rgba(0,0,0,0.2);` : 'background:transparent;'
          }"></span>`
        );
      }
    }
    return `<div style="display:grid;grid-template-columns:repeat(${cols},${cellPx}px);gap:2px;">${items.join('')}</div>`;
  }

  function startGame() {
    clearAllTimers();
    isAnimatingClear = false;
    justPlacedKeys = new Set();
    clearingKeys = new Set();
    comboBanner = null;
    boardSize = difficulty === 'hard' ? 9 : 8;
    board = createEmptyBoard(boardSize);
    score = 0;
    displayScore = 0;
    linesClearedTotal = 0;
    maxCombo = 0;
    hoverAnchor = null;
    refillTray();
    status = 'playing';
    lastMoveMsg = 'Susun blok di papan! Penuhi baris atau kolom penuh untuk menghancurkannya.';
    highScore = Math.max(highScore, loadGamification().bestGameScores.block_puzzle?.score || 0);
    render();
  }

  function triggerInvalidBoardFeedback(msg) {
    lastMoveMsg = msg;
    const msgEl = hostEl.querySelector('#bp-status-msg');
    if (msgEl) msgEl.textContent = msg;
    const boardEl = hostEl.querySelector('#bp-board-grid');
    if (boardEl) {
      boardEl.classList.remove('is-invalid-shake');
      void boardEl.offsetWidth;
      boardEl.classList.add('is-invalid-shake');
      window.setTimeout(() => boardEl.classList.remove('is-invalid-shake'), 320);
    }
  }

  function finalizeTurnAfterClear() {
    if (tray.every((p) => p.used)) {
      refillTray();
    } else {
      const nextAvail = tray.findIndex((p) => !p.used);
      selectedTrayIdx = nextAvail !== -1 ? nextAvail : null;
    }
    hoverAnchor = null;

    if (!hasAnyValidMove()) {
      status = 'gameover';
      const targetLines = difficulty === 'hard' ? 10 : difficulty === 'medium' ? 8 : 6;
      const accuracy = Math.min(100, Math.max(35, Math.round((linesClearedTotal / targetLines) * 100)));
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'block_puzzle',
        gameTitle: 'Block Puzzle',
        score,
        accuracy,
        extra: { difficulty, bestCombo: maxCombo },
      });
    }
    render();
  }

  function placePieceAt(trayIdx, anchorR, anchorC) {
    if (isAnimatingClear || status !== 'playing') return false;
    const piece = tray[trayIdx];
    if (!canPlace(piece, anchorR, anchorC)) return false;
    onInteract();

    const placedSet = new Set();
    for (const [dr, dc] of piece.cells) {
      const rr = anchorR + dr;
      const cc = anchorC + dc;
      board[rr][cc] = piece.color;
      placedSet.add(`${rr},${cc}`);
    }
    piece.used = true;
    justPlacedKeys = placedSet;

    const fullRows = [];
    const fullCols = [];
    for (let r = 0; r < boardSize; r++) {
      if (board[r].every((cell) => cell !== null)) fullRows.push(r);
    }
    for (let c = 0; c < boardSize; c++) {
      let full = true;
      for (let r = 0; r < boardSize; r++) {
        if (board[r][c] === null) {
          full = false;
          break;
        }
      }
      if (full) fullCols.push(c);
    }

    const lines = fullRows.length + fullCols.length;
    const basePts = piece.cells.length * 10;
    const clearPts = lines > 0 ? lines * lines * 50 : 0;
    const prevScore = score;
    score += basePts + clearPts;
    if (score > highScore) highScore = score;

    if (lines > 0) {
      const clearSet = new Set();
      for (const r of fullRows) {
        for (let c = 0; c < boardSize; c++) clearSet.add(`${r},${c}`);
      }
      for (const c of fullCols) {
        for (let r = 0; r < boardSize; r++) clearSet.add(`${r},${c}`);
      }
      clearingKeys = clearSet;
      linesClearedTotal += lines;
      if (lines > maxCombo) maxCombo = lines;
      comboBanner = { lines, pts: basePts + clearPts };
      lastMoveMsg = `Mantap! ${lines} baris/kolom hancur sekaligus (+${basePts + clearPts} poin)!`;
      isAnimatingClear = true;
      hoverAnchor = null;
      render();
      displayScore = prevScore;
      animateScoreTo(score);

      clearAnimTimerId = window.setTimeout(() => {
        for (const r of fullRows) {
          for (let c = 0; c < boardSize; c++) board[r][c] = null;
        }
        for (const c of fullCols) {
          for (let r = 0; r < boardSize; r++) board[r][c] = null;
        }
        clearingKeys = new Set();
        justPlacedKeys = new Set();
        comboBanner = null;
        isAnimatingClear = false;
        finalizeTurnAfterClear();
      }, 320);
      return true;
    }

    clearingKeys = new Set();
    comboBanner = null;
    lastMoveMsg = `Blok ${piece.name} ditempatkan (+${basePts} poin).`;
    finalizeTurnAfterClear();
    displayScore = prevScore;
    animateScoreTo(score);
    window.setTimeout(() => {
      justPlacedKeys = new Set();
    }, 220);
    return true;
  }

  function cleanupDragGhost() {
    if (dragGhostEl) {
      dragGhostEl.remove();
      dragGhostEl = null;
    }
    activeDrag = null;
  }

  function getCellFromPointer(clientX, clientY, isTouch, piece = null) {
    const boardEl = hostEl.querySelector('#bp-board-grid');
    if (!boardEl) return null;
    const rect = boardEl.getBoundingClientRect();
    const targetY = isTouch ? clientY - 54 : clientY;
    if (clientX < rect.left || clientX > rect.right || targetY < rect.top || targetY > rect.bottom) {
      return null;
    }
    const rawC = ((clientX - rect.left) / rect.width) * boardSize;
    const rawR = ((targetY - rect.top) / rect.height) * boardSize;
    let r = Math.floor(rawR);
    let c = Math.floor(rawC);
    if (piece) {
      const bounds = getPieceBounds(piece);
      r = Math.round(rawR - bounds.rows / 2);
      c = Math.round(rawC - bounds.cols / 2);
    }
    if (r < -1 || r >= boardSize || c < -1 || c >= boardSize) return null;
    return [r, c];
  }

  const onPointerMove = (e) => {
    if (!activeDrag) return;
    pendingPointerEvt = { clientX: e.clientX, clientY: e.clientY, isTouch: e.pointerType === 'touch' };
    if (dragGhostEl) {
      const targetY = pendingPointerEvt.isTouch ? pendingPointerEvt.clientY - 54 : pendingPointerEvt.clientY;
      dragGhostEl.style.transform = `translate3d(${pendingPointerEvt.clientX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    }
    if (dragMoveRafId) return;
    dragMoveRafId = window.requestAnimationFrame(() => {
      dragMoveRafId = null;
      if (!activeDrag || !pendingPointerEvt) return;
      const piece = tray[activeDrag.trayIdx];
      const cell = getCellFromPointer(pendingPointerEvt.clientX, pendingPointerEvt.clientY, pendingPointerEvt.isTouch, piece);
      const prevKey = hoverAnchor ? `${hoverAnchor[0]},${hoverAnchor[1]}` : '';
      const nextKey = cell ? `${cell[0]},${cell[1]}` : '';
      if (prevKey !== nextKey) {
        hoverAnchor = cell;
        updateBoardPreviewOnly();
      }
    });
  };

  const onPointerUp = (e) => {
    if (!activeDrag) return;
    const dragInfo = activeDrag;
    const isTouch = e.pointerType === 'touch';
    const piece = tray[dragInfo.trayIdx];
    const cell = getCellFromPointer(e.clientX, e.clientY, isTouch, piece);
    cleanupDragGhost();
    if (cell) {
      const placed = placePieceAt(dragInfo.trayIdx, cell[0], cell[1]);
      if (placed) return;
      hoverAnchor = null;
      updateBoardPreviewOnly();
      triggerInvalidBoardFeedback('Blok tidak dapat ditempatkan di posisi tersebut.');
      return;
    }
    hoverAnchor = null;
    updateBoardPreviewOnly();
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  function updateBoardPreviewOnly() {
    const piece = selectedTrayIdx !== null ? tray[selectedTrayIdx] : null;
    const previewMap = new Set();
    let previewValid = false;
    if (piece && !piece.used && hoverAnchor && !isAnimatingClear) {
      previewValid = canPlace(piece, hoverAnchor[0], hoverAnchor[1]);
      for (const [dr, dc] of piece.cells) {
        const rr = hoverAnchor[0] + dr;
        const cc = hoverAnchor[1] + dc;
        if (rr >= 0 && rr < boardSize && cc >= 0 && cc < boardSize) {
          previewMap.add(`${rr},${cc}`);
        }
      }
    }
    const boardEl = hostEl.querySelector('#bp-board-grid');
    if (boardEl && piece) {
      boardEl.style.setProperty('--bp-preview-color', piece.color);
    }
    hostEl.querySelectorAll('[data-bp-cell]').forEach((cellEl) => {
      const key = cellEl.getAttribute('data-bp-cell');
      cellEl.classList.remove('is-preview-valid', 'is-preview-invalid');
      if (previewMap.has(key)) {
        cellEl.classList.add(previewValid ? 'is-preview-valid' : 'is-preview-invalid');
      }
    });
  }

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Spatial Puzzle · Geometri &amp; Strategi</p>
              <h3 style="font-size:18px;font-weight:700;">Block Puzzle — Block Master</h3>
            </div>
            <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--amber-text);">High Score: ${highScore}</span>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Susun blok geometris ke dalam papan permainan. Setiap baris atau kolom yang terisi penuh akan langsung menghilang dengan animasi dan menghasilkan poin kombo!
            Mendukung <strong>drag-and-drop</strong> mulus maupun <strong>tap-to-place</strong> (sentuh blok lalu sentuh petak papan).
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${[
              { id: 'easy', label: 'Easy (8×8 · Blok Ringan)' },
              { id: 'medium', label: 'Medium (8×8 · Blok Kompleks)' },
              { id: 'hard', label: 'Hard (9×9 · Penghalang + Blok 3×3)' },
            ]
              .map(
                (d) => `
              <button type="button" data-bp-diff="${d.id}" class="btn btn-secondary btn-sm ${
                  difficulty === d.id ? 'is-active' : ''
                }">${d.label}</button>
            `
              )
              .join('')}
          </div>
          <div>
            <button type="button" id="bp-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Block Puzzle</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-bp-diff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          difficulty = btn.getAttribute('data-bp-diff');
          render();
        });
      });
      hostEl.querySelector('#bp-start-btn')?.addEventListener('click', () => {
        onInteract();
        startGame();
      });
      return;
    }

    const activePiece = selectedTrayIdx !== null ? tray[selectedTrayIdx] : null;
    const previewCells = new Set();
    let previewValid = false;
    if (activePiece && !activePiece.used && hoverAnchor && !isAnimatingClear) {
      previewValid = canPlace(activePiece, hoverAnchor[0], hoverAnchor[1]);
      for (const [dr, dc] of activePiece.cells) {
        const rr = hoverAnchor[0] + dr;
        const cc = hoverAnchor[1] + dc;
        if (rr >= 0 && rr < boardSize && cc >= 0 && cc < boardSize) previewCells.add(`${rr},${cc}`);
      }
    }

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Block Puzzle · ${boardSize}×${boardSize} (${difficulty.toUpperCase()})</p>
            <h3 style="font-size:16.5px;font-weight:700;">Susun &amp; Hancurkan Baris/Kolom</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span id="bp-score-val" class="font-mono tabular-nums bp-score-pill" style="font-size:12.5px;font-weight:700;color:var(--accent-blue-text);">Skor: ${displayScore}</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--emerald-text);">Garis: ${linesClearedTotal}</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--amber-text);">Rekor: ${highScore}</span>
            <button type="button" id="bp-restart-btn" class="btn btn-secondary btn-sm">${iconHtml('RotateCcw', 14)}<span>Ulangi</span></button>
            <button type="button" id="bp-mode-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
          </div>
        </div>

        <div class="bp-layout">
          <div class="bp-board-shell">
            ${
              comboBanner
                ? `<div class="bp-combo-float font-mono" role="status">${
                    comboBanner.lines > 1 ? `COMBO ×${comboBanner.lines}!` : 'GARIS PENUH!'
                  } +${comboBanner.pts}</div>`
                : ''
            }
            <div
              id="bp-board-grid"
              class="bp-board"
              style="grid-template-columns:repeat(${boardSize}, minmax(0, 1fr));${
                activePiece ? `--bp-preview-color:${activePiece.color};` : ''
              }"
            >
              ${board
                .map((row, r) =>
                  row
                    .map((cellColor, c) => {
                      const key = `${r},${c}`;
                      const isPrev = previewCells.has(key);
                      const prevCls = isPrev ? (previewValid ? 'is-preview-valid' : 'is-preview-invalid') : '';
                      const placedCls = justPlacedKeys.has(key) ? 'is-just-placed' : '';
                      const clearingCls = clearingKeys.has(key) ? 'is-clearing' : '';
                      return `
                        <button
                          type="button"
                          class="bp-cell ${cellColor ? 'is-filled' : ''} ${prevCls} ${placedCls} ${clearingCls}"
                          data-bp-cell="${key}"
                          data-r="${r}"
                          data-c="${c}"
                          style="${cellColor ? `background:${cellColor};` : ''}"
                          aria-label="Petak baris ${r + 1} kolom ${c + 1}"
                        ></button>
                      `;
                    })
                    .join('')
                )
                .join('')}
            </div>
          </div>

          <div class="bp-side-panel">
            <p style="font-size:12px;font-weight:600;color:var(--text-muted);">
              Baki Blok (Seret ke papan atau ketuk untuk memilih)
            </p>
            <div class="bp-tray">
              ${tray
                .map((piece, idx) => {
                  const isSel = selectedTrayIdx === idx && !piece.used;
                  return `
                    <button
                      type="button"
                      class="bp-piece-btn ${isSel ? 'is-selected' : ''} ${piece.used ? 'is-used' : ''}"
                      data-bp-tray="${idx}"
                      ${piece.used || status !== 'playing' ? 'disabled' : ''}
                      aria-label="Blok ${escapeHtml(piece.name)}"
                    >
                      ${piece.used ? '<span style="font-size:11px;color:var(--text-muted);">Terpakai</span>' : renderPieceMiniHtml(piece, 15)}
                      <span class="font-mono" style="font-size:11px;color:var(--text-muted);">${escapeHtml(piece.name)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div id="bp-status-msg" class="subcard" style="padding:11px 12px;font-size:12.5px;color:var(--text-secondary);">
              ${escapeHtml(lastMoveMsg)}
            </div>

            ${
              status === 'gameover'
                ? `
              <div class="quiz-feedback ${linesClearedTotal >= 3 ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
                <p style="font-weight:700;">Permainan Selesai — Tidak Ada Ruang Tersisa!</p>
                <p style="margin-top:4px;color:var(--text-secondary);">
                  Skor Akhir: <strong>${score}</strong> · Total Garis Hancur: <strong>${linesClearedTotal}</strong> · Rekor Terbaik: <strong>${highScore}</strong>.
                </p>
              </div>
              <button type="button" id="bp-play-again" class="btn btn-primary btn-sm">
                ${iconHtml('RotateCcw', 14)}
                <span>Main Lagi</span>
              </button>
            `
                : ''
            }
          </div>
        </div>
      </div>
    `;

    hostEl.querySelector('#bp-restart-btn')?.addEventListener('click', startGame);
    hostEl.querySelector('#bp-play-again')?.addEventListener('click', startGame);
    hostEl.querySelector('#bp-mode-btn')?.addEventListener('click', () => {
      clearAllTimers();
      status = 'idle';
      render();
    });

    hostEl.querySelectorAll('[data-bp-tray]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-bp-tray'));
      btn.addEventListener('click', () => {
        if (tray[idx]?.used || status !== 'playing' || isAnimatingClear) return;
        selectedTrayIdx = idx;
        render();
      });
      btn.addEventListener('pointerdown', (e) => {
        if (tray[idx]?.used || status !== 'playing' || isAnimatingClear) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        selectedTrayIdx = idx;
        cleanupDragGhost();
        activeDrag = { trayIdx: idx };
        const ghost = document.createElement('div');
        ghost.className = 'bp-drag-ghost';
        ghost.innerHTML = renderPieceMiniHtml(tray[idx], 28);
        const isTouch = e.pointerType === 'touch';
        const targetY = isTouch ? e.clientY - 54 : e.clientY;
        ghost.style.transform = `translate3d(${e.clientX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        document.body.appendChild(ghost);
        dragGhostEl = ghost;
      });
    });

    hostEl.querySelectorAll('[data-bp-cell]').forEach((cellEl) => {
      const r = Number(cellEl.getAttribute('data-r'));
      const c = Number(cellEl.getAttribute('data-c'));
      cellEl.addEventListener('mouseenter', () => {
        if (status !== 'playing' || selectedTrayIdx === null || activeDrag || isAnimatingClear) return;
        hoverAnchor = [r, c];
        updateBoardPreviewOnly();
      });
      cellEl.addEventListener('click', () => {
        if (status !== 'playing' || selectedTrayIdx === null || isAnimatingClear) return;
        const ok = placePieceAt(selectedTrayIdx, r, c);
        if (!ok) {
          hoverAnchor = null;
          updateBoardPreviewOnly();
          triggerInvalidBoardFeedback('Blok tidak muat di posisi tersebut. Coba petak lain!');
        }
      });
    });
  }

  render();
  return () => {
    clearAllTimers();
    cleanupDragGhost();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
  };
}

// =====================================================================
// 3. MEMORY CARDS — Brain Match (4 Jenis Pasangan Edukatif)
// =====================================================================
const MEMORY_PAIRS_POOL = {
  Istilah: [
    { a: 'Hifa', b: 'Filamen penyusun tubuh jamur', tag: 'Biologi' },
    { a: 'Kariogami', b: 'Peleburan dua inti haploid → 2n', tag: 'Biologi' },
    { a: 'GLBB', b: 'Gerak lurus percepatan konstan', tag: 'Fisika' },
    { a: 'Diskriminan', b: 'Penentu jumlah akar kuadrat', tag: 'Matematika' },
    { a: 'Elektron Valensi', b: 'Elektron di kulit atom terluar', tag: 'Kimia' },
    { a: 'ALU', b: 'Unit hitung aritmetika & logika CPU', tag: 'Informatika' },
    { a: 'RAM', b: 'Memori kerja aktif bersifat volatile', tag: 'Informatika' },
    { a: 'Plasmogami', b: 'Penyatuan sitoplasma dua hifa', tag: 'Biologi' },
  ],
  Unsur: [
    { a: 'Na (Z=11)', b: 'Natrium · Logam Alkali', tag: 'Kimia' },
    { a: 'Fe (Z=26)', b: 'Besi · Logam Transisi', tag: 'Kimia' },
    { a: 'Au (Z=79)', b: 'Emas · Logam Transisi', tag: 'Kimia' },
    { a: 'Cl (Z=17)', b: 'Klorin · Halogen', tag: 'Kimia' },
    { a: 'Ne (Z=10)', b: 'Neon · Gas Mulia', tag: 'Kimia' },
    { a: 'Si (Z=14)', b: 'Silikon · Metaloid', tag: 'Kimia' },
    { a: 'Mg (Z=12)', b: 'Magnesium · Alkali Tanah', tag: 'Kimia' },
    { a: 'O (Z=8)', b: 'Oksigen · Nonlogam', tag: 'Kimia' },
  ],
  Organisme: [
    { a: 'Rhizopus oryzae', b: 'Zygomycota · Jamur Tempe', tag: 'Biologi', icon: '🍄' },
    { a: 'Saccharomyces', b: 'Ascomycota · Ragi Roti', tag: 'Biologi', icon: '🧫' },
    { a: 'Agaricus bisporus', b: 'Basidiomycota · Jamur Kancing', tag: 'Biologi', icon: '🌿' },
    { a: 'Penicillium', b: 'Ascomycota · Penghasil Antibiotik', tag: 'Biologi', icon: '🔬' },
    { a: 'Volvariella', b: 'Basidiomycota · Jamur Merang', tag: 'Biologi', icon: '🍄' },
    { a: 'Mucor mucedo', b: 'Zygomycota · Pengurai Sisa', tag: 'Biologi', icon: '🧬' },
  ],
  Rumus: [
    { a: 's = v · t', b: 'Jarak tempuh pada GLB', tag: 'Fisika' },
    { a: 'v = v₀ + a·t', b: 'Kecepatan sesaat GLBB', tag: 'Fisika' },
    { a: 'D = b² − 4ac', b: 'Rumus Diskriminan Kuadrat', tag: 'Matematika' },
    { a: 'xp = -b / (2a)', b: 'Sumbu Simetri Parabola', tag: 'Matematika' },
    { a: '1010₂', b: '10₁₀ (Desimal)', tag: 'Informatika' },
    { a: '1111₂', b: 'F₁₆ (Heksadesimal)', tag: 'Informatika' },
    { a: 'Na⁺ + Cl⁻', b: 'Ikatan Ionik Garam Dapur', tag: 'Kimia' },
    { a: 'H—O—H', b: 'Ikatan Kovalen Molekul Air', tag: 'Kimia' },
  ],
};

export function mountMemoryCardsGame(hostEl, onInteract) {
  let difficulty = 'easy'; // 'easy' (6 pairs) | 'medium' (8 pairs) | 'hard' (12 pairs)
  let deckMode = 'Campuran'; // 'Campuran' | 'Istilah' | 'Unsur' | 'Organisme' | 'Rumus'
  let cards = [];
  let flippedIndices = [];
  let locked = false;
  let attempts = 0;
  let matches = 0;
  let totalPairs = 6;
  let timeLeft = 90;
  let timerId = null;
  let status = 'idle'; // 'idle' | 'playing' | 'won' | 'lost'
  let finalScore = 0;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function buildDeck() {
    totalPairs = difficulty === 'hard' ? 12 : difficulty === 'medium' ? 8 : 6;
    let pool = [];
    if (deckMode === 'Campuran') {
      pool = [
        ...MEMORY_PAIRS_POOL.Istilah,
        ...MEMORY_PAIRS_POOL.Unsur,
        ...MEMORY_PAIRS_POOL.Organisme,
        ...MEMORY_PAIRS_POOL.Rumus,
      ];
    } else {
      pool = [...(MEMORY_PAIRS_POOL[deckMode] || MEMORY_PAIRS_POOL.Istilah)];
      if (pool.length < totalPairs) {
        pool = [
          ...pool,
          ...MEMORY_PAIRS_POOL.Istilah,
          ...MEMORY_PAIRS_POOL.Rumus,
        ];
      }
    }
    const picked = shuffleArray(pool).slice(0, totalPairs);
    const rawCards = [];
    picked.forEach((pair, idx) => {
      rawCards.push({ pairId: idx, side: 'A', text: pair.a, tag: pair.tag, matched: false });
      rawCards.push({ pairId: idx, side: 'B', text: pair.b, tag: pair.tag, matched: false });
    });
    cards = shuffleArray(rawCards);
  }

  function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
      timeLeft -= 1;
      const tEl = hostEl.querySelector('#mc-timer');
      if (tEl) {
        tEl.textContent = `${Math.max(0, timeLeft)} dtk`;
        tEl.style.color = timeLeft <= 15 ? 'var(--rose-text)' : 'var(--cyan-text)';
      }
      if (timeLeft <= 0) {
        stopTimer();
        if (status === 'playing') {
          status = 'lost';
          const accuracy = Math.round((matches / totalPairs) * 100);
          finalScore = matches * 30;
          addGamificationEvent({
            type: 'game_complete',
            gameId: 'memory_cards',
            gameTitle: 'Memory Cards',
            score: finalScore,
            accuracy,
            extra: { difficulty },
          });
          render();
        }
      }
    }, 1000);
  }

  function startGame() {
    buildDeck();
    flippedIndices = [];
    locked = false;
    attempts = 0;
    matches = 0;
    timeLeft = difficulty === 'hard' ? 140 : difficulty === 'medium' ? 110 : 90;
    finalScore = 0;
    status = 'playing';
    render();
    startTimer();
  }

  function flipCard(idx) {
    if (status !== 'playing' || locked) return;
    if (flippedIndices.includes(idx) || cards[idx].matched) return;
    onInteract();

    flippedIndices = [...flippedIndices, idx];
    render();

    if (flippedIndices.length === 2) {
      attempts += 1;
      const [i1, i2] = flippedIndices;
      if (cards[i1].pairId === cards[i2].pairId) {
        cards[i1].matched = true;
        cards[i2].matched = true;
        matches += 1;
        flippedIndices = [];
        if (matches >= totalPairs) {
          stopTimer();
          status = 'won';
          const efficiency = Math.min(100, Math.round((totalPairs / Math.max(totalPairs, attempts)) * 100));
          const diffMult = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.25 : 1;
          finalScore = Math.round((matches * 40 + timeLeft * 3 + efficiency * 2) * diffMult);
          addGamificationEvent({
            type: 'game_complete',
            gameId: 'memory_cards',
            gameTitle: 'Memory Cards',
            score: finalScore,
            accuracy: efficiency,
            extra: { difficulty, bestCombo: matches },
          });
        }
        render();
      } else {
        locked = true;
        window.setTimeout(() => {
          flippedIndices = [];
          locked = false;
          render();
        }, 720);
      }
    }
  }

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Memory Card Game · Brain Match</p>
            <h3 style="font-size:18px;font-weight:700;">Memory Cards</h3>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Buka dua kartu secara bergantian dan pasangkan konsep yang saling berkorespondensi (istilah-definisi, simbol-nama unsur, organisme-klasifikasi, serta rumus-hasilnya) sebelum waktu habis!
          </p>
          <div class="grid-2" style="gap:12px;">
            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Tema Pasangan Kartu</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${['Campuran', 'Istilah', 'Unsur', 'Organisme', 'Rumus']
                  .map(
                    (m) => `
                  <button type="button" data-mc-mode="${m}" class="btn btn-secondary btn-sm ${
                      deckMode === m ? 'is-active' : ''
                    }">${m}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Tingkat Kesulitan</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${[
                  { id: 'easy', label: 'Easy (6 Pasang · 90 dtk)' },
                  { id: 'medium', label: 'Medium (8 Pasang · 110 dtk)' },
                  { id: 'hard', label: 'Hard (12 Pasang · 140 dtk)' },
                ]
                  .map(
                    (d) => `
                  <button type="button" data-mc-diff="${d.id}" class="btn btn-secondary btn-sm ${
                      difficulty === d.id ? 'is-active' : ''
                    }">${d.label}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
          <div>
            <button type="button" id="mc-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Memory Cards</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-mc-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          deckMode = b.getAttribute('data-mc-mode');
          render();
        })
      );
      hostEl.querySelectorAll('[data-mc-diff]').forEach((b) =>
        b.addEventListener('click', () => {
          difficulty = b.getAttribute('data-mc-diff');
          render();
        })
      );
      hostEl.querySelector('#mc-start-btn')?.addEventListener('click', () => {
        onInteract();
        startGame();
      });
      return;
    }

    const cols = difficulty === 'hard' ? 6 : 4;
    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Memory Cards · ${escapeHtml(deckMode)} · ${difficulty.toUpperCase()}</p>
            <h3 style="font-size:16.5px;font-weight:700;">Cocokkan ${matches}/${totalPairs} Pasangan</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span id="mc-timer" class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--cyan-text);">${timeLeft} dtk</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;color:var(--text-secondary);">Percobaan: ${attempts}</span>
            <button type="button" id="mc-restart-btn" class="btn btn-secondary btn-sm">${iconHtml('RotateCcw', 14)}<span>Ulangi</span></button>
            <button type="button" id="mc-mode-btn" class="btn btn-secondary btn-sm">Ganti Mode</button>
          </div>
        </div>

        ${
          status === 'won' || status === 'lost'
            ? `
          <div class="quiz-feedback ${status === 'won' ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">
              ${status === 'won' ? 'Semua Pasangan Berhasil Ditemukan!' : 'Waktu Habis!'}
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">
              Pasangan cocok: <strong>${matches}/${totalPairs}</strong> · Total percobaan: <strong>${attempts}</strong> · Skor Akhir: <strong>${finalScore} pts</strong>.
            </p>
          </div>
          <div>
            <button type="button" id="mc-replay-btn" class="btn btn-primary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
        `
            : ''
        }

        <div class="mc-grid" style="--mc-cols:${cols};">
          ${cards
            .map((card, idx) => {
              const isOpen = card.matched || flippedIndices.includes(idx);
              return `
                <button
                  type="button"
                  class="mc-card ${isOpen ? 'is-flipped' : ''} ${card.matched ? 'is-matched' : ''}"
                  data-mc-idx="${idx}"
                  ${card.matched || status !== 'playing' ? 'disabled' : ''}
                  aria-label="Kartu memori ${idx + 1}"
                >
                  <span class="mc-card-inner">
                    <span class="mc-face mc-front">
                      <span class="font-mono" style="font-size:18px;font-weight:800;color:var(--accent-blue-text);">?</span>
                      <span style="font-size:10px;color:var(--text-muted);">${escapeHtml(card.tag)}</span>
                    </span>
                    <span class="mc-face mc-back">
                      <span class="mc-tag">${escapeHtml(card.tag)} · ${card.side === 'A' ? 'Kunci' : 'Pasangan'}</span>
                      <span class="mc-text">${escapeHtml(card.text)}</span>
                    </span>
                  </span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    hostEl.querySelector('#mc-restart-btn')?.addEventListener('click', startGame);
    hostEl.querySelector('#mc-replay-btn')?.addEventListener('click', startGame);
    hostEl.querySelector('#mc-mode-btn')?.addEventListener('click', () => {
      stopTimer();
      status = 'idle';
      render();
    });
    hostEl.querySelectorAll('[data-mc-idx]').forEach((btn) => {
      btn.addEventListener('click', () => flipCard(Number(btn.getAttribute('data-mc-idx'))));
    });
  }

  render();
  return () => stopTimer();
}
