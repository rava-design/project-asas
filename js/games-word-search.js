import { addGamificationEvent, loadGamification } from './gamification.js';
import { escapeHtml, iconHtml } from './shared.js';

// =====================================================================
// WORD SEARCH — Puzzle Pencarian Kata Interaktif Multi-Kategori
// =====================================================================
const WORD_SEARCH_BAG_KEY = 'digiquest_word_search_bag_v1';
let inMemoryWsBag = {};

const WORD_SEARCH_CATEGORIES = {
  'Sains Umum': [
    { word: 'ATOM', clue: 'Unit dasar penyusun materi' },
    { word: 'ENERGI', clue: 'Kemampuan melakukan usaha' },
    { word: 'SEL', clue: 'Satuan struktural terkecil makhluk hidup' },
    { word: 'ORBIT', clue: 'Lintasan benda mengelilingi pusat gaya' },
    { word: 'KALOR', clue: 'Energi panas yang berpindah karena beda suhu' },
    { word: 'OPTIK', clue: 'Cabang fisika tentang cahaya dan lensa' },
    { word: 'CAHAYA', clue: 'Gelombang elektromagnetik tampak' },
    { word: 'MOLEKUL', clue: 'Gabungan dua atau lebih atom' },
    { word: 'RADIASI', clue: 'Perpindahan energi melalui gelombang' },
    { word: 'PARTIKEL', clue: 'Bagian sangat kecil penyusun zat' },
    { word: 'SPEKTRUM', clue: 'Rentang panjang gelombang cahaya' },
    { word: 'GRAVITASI', clue: 'Gaya tarik-menarik antar massa' },
    { word: 'EKOSISTEM', clue: 'Interaksi makhluk hidup dan lingkungan' },
    { word: 'HIPOTESIS', clue: 'Dugaan ilmiah sementara' },
  ],
  Biologi: [
    { word: 'HIFA', clue: 'Benang halus penyusun tubuh jamur' },
    { word: 'SPORA', clue: 'Alat perkembangbiakan mikroskopis fungi' },
    { word: 'KITIN', clue: 'Zat penyusun dinding sel fungi' },
    { word: 'JAMUR', clue: 'Organisme eukariotik heterotrof' },
    { word: 'RAGI', clue: 'Jamur uniseluler untuk fermentasi' },
    { word: 'SEPTA', clue: 'Sekat berpori pemisah sel hifa' },
    { word: 'KAPANG', clue: 'Jamur berbentuk filamen seperti kapas' },
    { word: 'KHAMIR', clue: 'Istilah lain jamur bersel tunggal' },
    { word: 'LAMELA', clue: 'Bilah di bawah tudung jamur' },
    { word: 'PILEUS', clue: 'Tudung pelindung tubuh buah jamur' },
    { word: 'ZIGOTA', clue: 'Sel diploid hasil peleburan inti' },
    { word: 'MISELIUM', clue: 'Kumpulan anyaman hifa bercabang' },
    { word: 'HAPLOID', clue: 'Sel dengan satu set kromosom (n)' },
    { word: 'DIPLOID', clue: 'Sel dengan dua set kromosom (2n)' },
    { word: 'MEIOSIS', clue: 'Pembelahan sel pereduksi kromosom' },
    { word: 'SAPROBA', clue: 'Pengurai sisa organisme mati' },
  ],
  Fisika: [
    { word: 'GAYA', clue: 'Tarikan atau dorongan pada benda' },
    { word: 'GERAK', clue: 'Perubahan posisi terhadap titik acuan' },
    { word: 'JARAK', clue: 'Panjang total lintasan tempuh' },
    { word: 'WAKTU', clue: 'Besaran pokok berdimensi T' },
    { word: 'MASSA', clue: 'Ukuran kelembaman suatu benda' },
    { word: 'SEKON', clue: 'Satuan SI untuk besaran waktu' },
    { word: 'GLB', clue: 'Gerak lurus dengan kecepatan tetap' },
    { word: 'GLBB', clue: 'Gerak lurus percepatan konstan' },
    { word: 'VEKTOR', clue: 'Besaran bernilai dan berarah' },
    { word: 'SKALAR', clue: 'Besaran hanya memiliki nilai' },
    { word: 'NEWTON', clue: 'Satuan gaya dalam Sistem Internasional' },
    { word: 'GRADIEN', clue: 'Kemiringan garis grafik gerak' },
    { word: 'INERSIA', clue: 'Kecenderungan mempertahankan keadaan gerak' },
    { word: 'MOMENTUM', clue: 'Hasil kali massa dan kecepatan' },
    { word: 'LINTASAN', clue: 'Jalur titik-titik gerak benda' },
    { word: 'KELAJUAN', clue: 'Besar jarak per satuan waktu' },
  ],
  Kimia: [
    { word: 'IONIK', clue: 'Ikatan akibat serah terima elektron' },
    { word: 'OKTET', clue: 'Kestabilan delapan elektron valensi' },
    { word: 'UNSUR', clue: 'Zat tunggal murni satu jenis atom' },
    { word: 'LOGAM', clue: 'Unsur penghantar listrik yang baik' },
    { word: 'ASAM', clue: 'Zat ber-pH kurang dari tujuh' },
    { word: 'BASA', clue: 'Zat akseptor proton ber-pH di atas tujuh' },
    { word: 'PROTON', clue: 'Partikel inti bermuatan positif' },
    { word: 'KATION', clue: 'Ion bermuatan listrik positif' },
    { word: 'ANION', clue: 'Ion bermuatan listrik negatif' },
    { word: 'DUPLET', clue: 'Kestabilan dua elektron valensi' },
    { word: 'KARBON', clue: 'Unsur nonlogam bernomor atom 6' },
    { word: 'KALIUM', clue: 'Logam alkali bersimbol K' },
    { word: 'KOVALEN', clue: 'Pemakaian bersama pasangan elektron' },
    { word: 'NEUTRON', clue: 'Partikel inti tidak bermuatan' },
    { word: 'HALOGEN', clue: 'Unsur reaktif golongan VIIA' },
    { word: 'ELEKTRON', clue: 'Partikel bermuatan negatif pada kulit atom' },
  ],
  Matematika: [
    { word: 'AKAR', clue: 'Nilai pembuat nol persamaan' },
    { word: 'SUMBU', clue: 'Garis koordinat atau garis simetri' },
    { word: 'GARIS', clue: 'Himpunan titik lurus tak terbatas' },
    { word: 'TITIK', clue: 'Pasangan koordinat (x, y)' },
    { word: 'KURVA', clue: 'Garis lengkung pada bidang Kartesius' },
    { word: 'FUNGSI', clue: 'Pemetaan tepat satu nilai output' },
    { word: 'PUNCAK', clue: 'Titik balik maksimum atau minimum' },
    { word: 'GRAFIK', clue: 'Visualisasi kurva persamaan' },
    { word: 'FAKTOR', clue: 'Bentuk perkalian aljabar' },
    { word: 'KEMBAR', clue: 'Dua akar real bernilai sama' },
    { word: 'LINEAR', clue: 'Persamaan berderajat satu' },
    { word: 'PARABOLA', clue: 'Bentuk kurva fungsi kuadrat' },
    { word: 'SIMETRI', clue: 'Keseimbangan sisi kiri dan kanan kurva' },
    { word: 'ALJABAR', clue: 'Operasi variabel dan simbol matematika' },
    { word: 'EKSTREM', clue: 'Nilai maksimum atau minimum fungsi' },
    { word: 'DEFINIT', clue: 'Kurva kuadrat tidak memotong sumbu-X' },
  ],
  Informatika: [
    { word: 'BINER', clue: 'Sistem bilangan basis dua (0 dan 1)' },
    { word: 'OKTAL', clue: 'Sistem bilangan basis delapan' },
    { word: 'INPUT', clue: 'Tahap pemasukan data ke komputer' },
    { word: 'DATA', clue: 'Fakta mentah yang akan diproses' },
    { word: 'KODE', clue: 'Susunan instruksi pemrograman' },
    { word: 'BYTE', clue: 'Kumpulan delapan bit data' },
    { word: 'CPU', clue: 'Otak pemroses utama komputer' },
    { word: 'RAM', clue: 'Memori kerja sementara komputer' },
    { word: 'OUTPUT', clue: 'Hasil keluaran pemrosesan data' },
    { word: 'PROSES', clue: 'Pengolahan data oleh prosesor' },
    { word: 'MEMORI', clue: 'Unit penyimpan data dan instruksi' },
    { word: 'LOGIKA', clue: 'Operasi gerbang AND, OR, dan NOT' },
    { word: 'MODULO', clue: 'Sisa hasil pembagian bilangan' },
    { word: 'BOOLEAN', clue: 'Tipe logika benar atau salah' },
    { word: 'PROGRAM', clue: 'Kumpulan instruksi terstruktur' },
    { word: 'REGISTER', clue: 'Memori super cepat di dalam CPU' },
  ],
  'Bahasa Inggris': [
    { word: 'ATOM', clue: 'Smallest unit of an element' },
    { word: 'CODE', clue: 'Instructions written for a computer' },
    { word: 'CELL', clue: 'Basic building block of life' },
    { word: 'MASS', clue: 'Amount of matter in an object' },
    { word: 'FORCE', clue: 'Push or pull acting on an object' },
    { word: 'LOGIC', clue: 'Reasoning used in digital circuits' },
    { word: 'GRAPH', clue: 'Visual chart of mathematical data' },
    { word: 'ENERGY', clue: 'Capacity to do work' },
    { word: 'CARBON', clue: 'Element with atomic number 6' },
    { word: 'BINARY', clue: 'Base-2 numeral system' },
    { word: 'VECTOR', clue: 'Quantity with magnitude and direction' },
    { word: 'ORBIT', clue: 'Curved path around a star or planet' },
    { word: 'PROTON', clue: 'Positively charged nuclear particle' },
    { word: 'NEUTRON', clue: 'Neutral particle inside the nucleus' },
    { word: 'FUNGUS', clue: 'Spore-producing eukaryotic organism' },
    { word: 'GRAVITY', clue: 'Attractive force between masses' },
  ],
  'Kosakata Umum': [
    { word: 'LOGIS', clue: 'Masuk akal dan runtut' },
    { word: 'FOKUS', clue: 'Memusatkan perhatian pada tujuan' },
    { word: 'TEKUN', clue: 'Bersungguh-sungguh dan konsisten' },
    { word: 'CERDAS', clue: 'Tajam pikiran dan cepat memahami' },
    { word: 'KREATIF', clue: 'Memiliki daya cipta ide baru' },
    { word: 'INOVASI', clue: 'Pembaruan yang membawa manfaat' },
    { word: 'DISKUSI', clue: 'Bertukar pikiran mencari solusi' },
    { word: 'BELAJAR', clue: 'Proses memperoleh pengetahuan baru' },
    { word: 'MANDIRI', clue: 'Mampu berdiri dan berusaha sendiri' },
    { word: 'SOLUSI', clue: 'Jalan keluar dari permasalahan' },
    { word: 'LITERASI', clue: 'Kecakapan membaca dan memahami' },
    { word: 'ANALISIS', clue: 'Penyelidikan secara mendalam' },
    { word: 'SIMULASI', clue: 'Peniruan kondisi nyata untuk uji coba' },
    { word: 'PRESTASI', clue: 'Hasil membanggakan dari usaha' },
    { word: 'EKSPLOR', clue: 'Menjelajah untuk menemukan hal baru' },
    { word: 'RISET', clue: 'Kegiatan penelitian ilmiah sistematis' },
  ],
};

const WORD_SEARCH_DIFFICULTIES = {
  easy: {
    id: 'easy',
    label: 'Easy (8×8 · 5 Kata)',
    shortLabel: 'Easy',
    size: 8,
    wordCount: 5,
    parSeconds: 95,
    wordPts: 25,
    clearBonus: 80,
    mult: 1,
    directions: [
      [0, 1], // Horizontal kiri ke kanan
      [1, 0], // Vertikal atas ke bawah
    ],
    desc: 'Grid 8×8 dengan arah mendatar dan menurun.',
  },
  medium: {
    id: 'medium',
    label: 'Medium (10×10 · 8 Kata)',
    shortLabel: 'Medium',
    size: 10,
    wordCount: 8,
    parSeconds: 150,
    wordPts: 35,
    clearBonus: 140,
    mult: 1.25,
    directions: [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ],
    desc: 'Grid 10×10 dengan arah mendatar, menurun, diagonal, serta kata terbalik.',
  },
  hard: {
    id: 'hard',
    label: 'Hard (12×12 · 12 Kata)',
    shortLabel: 'Hard',
    size: 12,
    wordCount: 12,
    parSeconds: 220,
    wordPts: 50,
    clearBonus: 220,
    mult: 1.5,
    directions: [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ],
    desc: 'Grid 12×12 dengan seluruh 8 arah dan kombinasi padat.',
  },
};

const FILLER_ALPHABET = 'AAAAABCDEEEEEFGHIIIIJKLMNNNOOOOPQRSTUUUUUVWXYZ';

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadWsBagStore() {
  try {
    const raw = window.localStorage.getItem(WORD_SEARCH_BAG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        inMemoryWsBag = parsed;
        return parsed;
      }
    }
  } catch {
    // Fallback ke memori sesi
  }
  return { ...inMemoryWsBag };
}

function saveWsBagEntry(bucketKey, entry) {
  const latest = loadWsBagStore();
  latest[bucketKey] = entry;
  inMemoryWsBag = latest;
  try {
    window.localStorage.setItem(WORD_SEARCH_BAG_KEY, JSON.stringify(latest));
  } catch {
    // Abaikan jika penyimpanan dibatasi
  }
}

function getValidCategoryEntries(category, maxLength) {
  const raw = WORD_SEARCH_CATEGORIES[category] || WORD_SEARCH_CATEGORIES['Sains Umum'];
  const seen = new Set();
  const valid = [];
  for (const item of raw) {
    if (!item || typeof item.word !== 'string') continue;
    const clean = item.word.trim().toUpperCase();
    if (!/^[A-Z]+$/.test(clean)) continue;
    if (clean.length < 3 || clean.length > maxLength) continue;
    if (seen.has(clean)) continue;
    seen.add(clean);
    valid.push({ word: clean, clue: String(item.clue || '').trim() });
  }
  return valid;
}

function drawWordsFromShuffleBag(category, diffCfg, prevWordsSet = new Set()) {
  const entries = getValidCategoryEntries(category, diffCfg.size);
  const count = Math.min(diffCfg.wordCount, entries.length);
  const entryMap = new Map(entries.map((e) => [e.word, e]));
  const allWords = entries.map((e) => e.word);
  const bucketKey = `${category}::${diffCfg.id}`;

  const store = loadWsBagStore();
  const prev = store[bucketKey] && typeof store[bucketKey] === 'object' ? store[bucketKey] : {};
  let bag = Array.isArray(prev.bag)
    ? prev.bag.filter((w, i, arr) => entryMap.has(w) && arr.indexOf(w) === i)
    : [];
  const lastSig = typeof prev.lastSignature === 'string' ? prev.lastSignature : '';

  const picked = [];
  const pickedSet = new Set();

  while (picked.length < count) {
    if (bag.length === 0) {
      let fresh = shuffleList(allWords);
      // Prioritaskan kata yang tidak ada pada puzzle sebelumnya bila memungkinkan
      if (prevWordsSet.size > 0 && allWords.length > count) {
        const nonPrev = fresh.filter((w) => !prevWordsSet.has(w) && !pickedSet.has(w));
        const rest = fresh.filter((w) => prevWordsSet.has(w) && !pickedSet.has(w));
        fresh = [...nonPrev, ...rest];
      } else {
        fresh = fresh.filter((w) => !pickedSet.has(w));
      }
      if (fresh.length === 0) break;
      bag = fresh;
    }

    const nextWord = bag.shift();
    if (nextWord && !pickedSet.has(nextWord)) {
      picked.push(nextWord);
      pickedSet.add(nextWord);
    }
  }

  let signature = [...picked].sort().join('|');
  if (signature === lastSig && allWords.length > count && bag.length > 0) {
    const swapOut = picked[picked.length - 1];
    const swapIn = bag.shift();
    if (swapIn && !pickedSet.has(swapIn)) {
      picked[picked.length - 1] = swapIn;
      bag.push(swapOut);
      signature = [...picked].sort().join('|');
    }
  }

  saveWsBagEntry(bucketKey, {
    bag,
    lastSignature: signature,
  });

  return picked.map((w) => entryMap.get(w)).filter(Boolean);
}

function tryPlaceWordOnGrid(grid, size, word, dirs) {
  const candidates = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      for (const [dr, dc] of dirs) {
        const endR = r + dr * (word.length - 1);
        const endC = c + dc * (word.length - 1);
        if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;

        let ok = true;
        let overlaps = 0;
        for (let k = 0; k < word.length; k++) {
          const ch = grid[r + dr * k][c + dc * k];
          if (ch !== null && ch !== word[k]) {
            ok = false;
            break;
          }
          if (ch === word[k]) overlaps++;
        }
        // Hindari kata tertanam identik sepenuhnya di dalam kata lain pada arah sama
        if (ok && overlaps < word.length) {
          candidates.push({ r, c, dr, dc, overlaps });
        }
      }
    }
  }

  if (candidates.length === 0) return null;

  // Acak kandidat agar posisi dan arah variatif, tetap memberi peluang kecil untuk persilangan huruf yang valid
  const shuffled = shuffleList(candidates);
  const chosen = shuffled[0];
  const cells = [];
  for (let k = 0; k < word.length; k++) {
    const rr = chosen.r + chosen.dr * k;
    const cc = chosen.c + chosen.dc * k;
    grid[rr][cc] = word[k];
    cells.push([rr, cc]);
  }
  return { cells, dir: [chosen.dr, chosen.dc] };
}

function generateWordSearchPuzzle(category, diffCfg, prevWordsSet) {
  const allEntries = getValidCategoryEntries(category, diffCfg.size);
  const chosenEntries = drawWordsFromShuffleBag(category, diffCfg, prevWordsSet);
  const fallbackPool = shuffleList(allEntries.filter((e) => !chosenEntries.some((c) => c.word === e.word)));

  for (let attempt = 0; attempt < 24; attempt++) {
    const grid = Array.from({ length: diffCfg.size }, () => Array(diffCfg.size).fill(null));
    const ordered = [...chosenEntries].sort((a, b) => b.word.length - a.word.length);
    const placed = [];

    // Di Medium/Hard, pastikan tidak semua kata hanya horizontal/vertikal maju
    const baseDirs = diffCfg.directions;

    let failed = false;
    for (let i = 0; i < ordered.length; i++) {
      const entry = ordered[i];
      // Rotasi prioritas arah agar sebaran arah terasa kaya
      const rotatedDirs = shuffleList(baseDirs);
      const placement = tryPlaceWordOnGrid(grid, diffCfg.size, entry.word, rotatedDirs);
      if (placement) {
        placed.push({
          word: entry.word,
          clue: entry.clue,
          cells: placement.cells,
          dir: placement.dir,
          found: false,
          colorIdx: placed.length % 6,
        });
      } else {
        // Coba substitusi kata lain yang masih muat bila gagal penempatan
        let substituted = false;
        for (const alt of fallbackPool) {
          if (placed.some((p) => p.word === alt.word)) continue;
          const altPlacement = tryPlaceWordOnGrid(grid, diffCfg.size, alt.word, rotatedDirs);
          if (altPlacement) {
            placed.push({
              word: alt.word,
              clue: alt.clue,
              cells: altPlacement.cells,
              dir: altPlacement.dir,
              found: false,
              colorIdx: placed.length % 6,
            });
            substituted = true;
            break;
          }
        }
        if (!substituted) {
          failed = true;
          break;
        }
      }
    }

    if (!failed && placed.length > 0) {
      // Isi sel kosong dengan huruf acak natural
      for (let r = 0; r < diffCfg.size; r++) {
        for (let c = 0; c < diffCfg.size; c++) {
          if (grid[r][c] === null) {
            grid[r][c] = FILLER_ALPHABET[Math.floor(Math.random() * FILLER_ALPHABET.length)];
          }
        }
      }
      // Urutkan tampilan daftar target secara alfabetis atau panjang agar rapi
      placed.sort((a, b) => a.word.localeCompare(b.word));
      placed.forEach((p, idx) => {
        p.colorIdx = idx % 6;
      });
      return { grid, targets: placed, size: diffCfg.size };
    }
  }

  // Fallback darurat yang tetap menjamin grid valid
  const grid = Array.from({ length: diffCfg.size }, () => Array(diffCfg.size).fill(null));
  const placed = [];
  for (const entry of chosenEntries.slice(0, diffCfg.size)) {
    const res = tryPlaceWordOnGrid(grid, diffCfg.size, entry.word, [
      [0, 1],
      [1, 0],
    ]);
    if (res) {
      placed.push({
        word: entry.word,
        clue: entry.clue,
        cells: res.cells,
        dir: res.dir,
        found: false,
        colorIdx: placed.length % 6,
      });
    }
  }
  for (let r = 0; r < diffCfg.size; r++) {
    for (let c = 0; c < diffCfg.size; c++) {
      if (grid[r][c] === null) {
        grid[r][c] = FILLER_ALPHABET[Math.floor(Math.random() * FILLER_ALPHABET.length)];
      }
    }
  }
  return { grid, targets: placed, size: diffCfg.size };
}

function computeSnappedLineCells(anchor, pointerCell, size) {
  if (!anchor || !pointerCell) return [];
  const [r0, c0] = anchor;
  const [r1, c1] = pointerCell;
  const dr = r1 - r0;
  const dc = c1 - c0;
  if (dr === 0 && dc === 0) return [[r0, c0]];

  // Snap sudut ke salah satu dari 8 arah (0°, 45°, 90°, 135°, 180°, -135°, -90°, -45°)
  const angle = Math.atan2(dr, dc);
  const octant = Math.round(angle / (Math.PI / 4));
  const dirByOctant = {
    0: [0, 1],
    1: [1, 1],
    2: [1, 0],
    3: [1, -1],
    4: [0, -1],
    '-4': [0, -1],
    '-3': [-1, -1],
    '-2': [-1, 0],
    '-1': [-1, 1],
  };
  const [stepR, stepC] = dirByOctant[String(octant)] || [0, 1];
  const rawSteps = Math.max(Math.abs(dr), Math.abs(dc));

  const cells = [[r0, c0]];
  for (let k = 1; k <= rawSteps; k++) {
    const nr = r0 + stepR * k;
    const nc = c0 + stepC * k;
    if (nr < 0 || nr >= size || nc < 0 || nc >= size) break;
    cells.push([nr, nc]);
  }
  return cells;
}

function formatTimerClock(sec) {
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function mountWordSearchGame(hostEl, onInteract) {
  const categoryNames = Object.keys(WORD_SEARCH_CATEGORIES);
  let category = 'Sains Umum';
  let difficulty = 'easy';
  let status = 'idle'; // 'idle' | 'playing' | 'won'
  let puzzle = null;
  let score = 0;
  let combo = 0;
  let bestCombo = 0;
  let hintsUsed = 0;
  let hintCellKey = null;
  let elapsedSeconds = 0;
  let timerId = null;
  let statusText = 'Seret huruf secara mendatar, menurun, atau diagonal untuk menandai kata target.';
  let statusTone = 'neutral'; // 'neutral' | 'success' | 'error'
  let highScore = loadGamification().bestGameScores.word_search?.score || 0;
  let lastRoundBreakdown = null;
  let prevTargetWords = new Set();

  // State seleksi pointer terpadu (mouse + touch)
  let isDragging = false;
  let activePointerId = null;
  let dragAnchor = null;
  let selectionCells = [];
  let wrongFlashTimer = null;
  let hintFlashTimer = null;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function clearFeedbackTimers() {
    if (wrongFlashTimer) {
      window.clearTimeout(wrongFlashTimer);
      wrongFlashTimer = null;
    }
    if (hintFlashTimer) {
      window.clearTimeout(hintFlashTimer);
      hintFlashTimer = null;
    }
  }

  function startNewPuzzle() {
    stopTimer();
    clearFeedbackTimers();
    const diffCfg = WORD_SEARCH_DIFFICULTIES[difficulty] || WORD_SEARCH_DIFFICULTIES.easy;
    puzzle = generateWordSearchPuzzle(category, diffCfg, prevTargetWords);
    prevTargetWords = new Set(puzzle.targets.map((t) => t.word));

    score = 0;
    combo = 0;
    bestCombo = 0;
    hintsUsed = 0;
    hintCellKey = null;
    elapsedSeconds = 0;
    isDragging = false;
    activePointerId = null;
    dragAnchor = null;
    selectionCells = [];
    lastRoundBreakdown = null;
    statusTone = 'neutral';
    statusText = `Temukan ${puzzle.targets.length} kata tersembunyi pada grid ${puzzle.size}×${puzzle.size}.`;
    status = 'playing';
    highScore = Math.max(highScore, loadGamification().bestGameScores.word_search?.score || 0);

    timerId = window.setInterval(() => {
      if (status !== 'playing') return;
      elapsedSeconds += 1;
      const tEl = hostEl.querySelector('#ws-timer-val');
      if (tEl) tEl.textContent = formatTimerClock(elapsedSeconds);
    }, 1000);

    render();
  }

  function updateStatusBannerDom(text, tone = 'neutral') {
    statusText = text;
    statusTone = tone;
    const el = hostEl.querySelector('#ws-status-banner');
    if (!el) return;
    el.textContent = text;
    el.classList.remove('is-success', 'is-error');
    if (tone === 'success') el.classList.add('is-success');
    else if (tone === 'error') el.classList.add('is-error');
  }

  function updateSelectionHighlightDom() {
    const selectedSet = new Set(selectionCells.map(([r, c]) => `${r},${c}`));
    const gridEl = hostEl.querySelector('#ws-grid');
    if (gridEl) {
      gridEl.querySelectorAll('.ws-cell').forEach((cellEl) => {
        const key = cellEl.getAttribute('data-ws-key');
        cellEl.classList.toggle('is-selecting', selectedSet.has(key));
      });
    }

    const previewEl = hostEl.querySelector('#ws-selection-preview');
    if (previewEl) {
      if (selectionCells.length > 0 && puzzle) {
        const traced = selectionCells.map(([r, c]) => puzzle.grid[r][c]).join('');
        previewEl.textContent = traced;
        previewEl.classList.add('is-active');
      } else {
        previewEl.textContent = 'Seret huruf di papan...';
        previewEl.classList.remove('is-active');
      }
    }
  }

  function triggerWrongSelectionFlash(cells) {
    const wrongSet = new Set(cells.map(([r, c]) => `${r},${c}`));
    const gridEl = hostEl.querySelector('#ws-grid');
    if (!gridEl) return;
    gridEl.querySelectorAll('.ws-cell').forEach((cellEl) => {
      if (wrongSet.has(cellEl.getAttribute('data-ws-key'))) {
        cellEl.classList.add('is-wrong-flash');
      }
    });
    if (wrongFlashTimer) window.clearTimeout(wrongFlashTimer);
    wrongFlashTimer = window.setTimeout(() => {
      gridEl.querySelectorAll('.ws-cell.is-wrong-flash').forEach((el) => el.classList.remove('is-wrong-flash'));
    }, 320);
  }

  function getCellCoordsFromPointer(clientX, clientY) {
    const gridEl = hostEl.querySelector('#ws-grid');
    if (!gridEl || !puzzle) return null;
    const rect = gridEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    if (clientX < rect.left - 8 || clientX > rect.right + 8 || clientY < rect.top - 8 || clientY > rect.bottom + 8) {
      return null;
    }
    const normX = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
    const normY = Math.max(0, Math.min(0.9999, (clientY - rect.top) / rect.height));
    const col = Math.floor(normX * puzzle.size);
    const row = Math.floor(normY * puzzle.size);
    return [row, col];
  }

  function handleSelectionCommit() {
    if (!puzzle || status !== 'playing') return;
    const cells = [...selectionCells];
    selectionCells = [];
    dragAnchor = null;
    isDragging = false;
    activePointerId = null;
    updateSelectionHighlightDom();

    if (cells.length < 2) return;

    const tracedForward = cells.map(([r, c]) => puzzle.grid[r][c]).join('');
    const tracedReverse = [...tracedForward].reverse().join('');

    const matched = puzzle.targets.find(
      (t) => !t.found && (t.word === tracedForward || t.word === tracedReverse)
    );

    if (!matched) {
      combo = 0;
      triggerWrongSelectionFlash(cells);
      updateStatusBannerDom(`"${tracedForward}" bukan kata target — coba geser arah lain.`, 'error');
      return;
    }

    onInteract();
    matched.found = true;
    matched.foundCells = cells;
    if (hintCellKey) {
      hintCellKey = null;
    }

    combo += 1;
    if (combo > bestCombo) bestCombo = combo;

    const diffCfg = WORD_SEARCH_DIFFICULTIES[difficulty] || WORD_SEARCH_DIFFICULTIES.easy;
    const comboBonus = (combo - 1) * 8;
    const wordPts = diffCfg.wordPts + comboBonus;
    score += wordPts;

    const foundCount = puzzle.targets.filter((t) => t.found).length;
    const totalCount = puzzle.targets.length;

    if (foundCount >= totalCount) {
      stopTimer();
      status = 'won';
      const timeBonus = Math.max(10, Math.round((diffCfg.parSeconds - elapsedSeconds) * 1.5 * diffCfg.mult));
      const clearBonus = diffCfg.clearBonus;
      score += timeBonus + clearBonus;
      if (score > highScore) highScore = score;
      const accuracy = Math.max(70, 100 - hintsUsed * 8);

      lastRoundBreakdown = {
        wordCount: totalCount,
        timeBonus,
        clearBonus,
        elapsedSeconds,
        accuracy,
      };
      statusTone = 'success';
      statusText = `Luar biasa! Seluruh ${totalCount} kata berhasil ditemukan dalam ${formatTimerClock(elapsedSeconds)}.`;

      addGamificationEvent({
        type: 'game_complete',
        gameId: 'word_search',
        gameTitle: 'Word Search',
        score,
        accuracy,
        extra: {
          difficulty,
          bestCombo,
          won: true,
          status: 'Semua Kata Ditemukan',
        },
      });
      render();
      return;
    }

    statusTone = 'success';
    statusText = `Kata "${matched.word}" ditemukan! (+${wordPts} poin${combo > 1 ? ` · Kombo ${combo}×` : ''})`;
    render(new Set(cells.map(([r, c]) => `${r},${c}`)));
  }

  function triggerHint() {
    if (!puzzle || status !== 'playing') return;
    const remaining = puzzle.targets.filter((t) => !t.found);
    if (remaining.length === 0) return;
    onInteract();
    const target = remaining[Math.floor(Math.random() * remaining.length)];
    const [r, c] = target.cells[0];
    hintCellKey = `${r},${c}`;
    hintsUsed += 1;
    combo = 0;
    statusTone = 'neutral';
    statusText = `Petunjuk: huruf awal kata "${target.word}" (${target.word.length} huruf) disorot di baris ${r + 1}, kolom ${c + 1}.`;
    render();
    if (hintFlashTimer) window.clearTimeout(hintFlashTimer);
    hintFlashTimer = window.setTimeout(() => {
      hintCellKey = null;
      hostEl.querySelectorAll('.ws-cell.is-hint-pulse').forEach((el) => el.classList.remove('is-hint-pulse'));
    }, 3200);
  }

  const onWindowPointerMove = (e) => {
    if (!isDragging || activePointerId !== e.pointerId || status !== 'playing') return;
    const cell = getCellCoordsFromPointer(e.clientX, e.clientY);
    if (!cell || !dragAnchor || !puzzle) return;
    const nextCells = computeSnappedLineCells(dragAnchor, cell, puzzle.size);
    const prevSig = selectionCells.map(([r, c]) => `${r},${c}`).join(';');
    const nextSig = nextCells.map(([r, c]) => `${r},${c}`).join(';');
    if (prevSig !== nextSig) {
      selectionCells = nextCells;
      updateSelectionHighlightDom();
    }
  };

  const onWindowPointerUp = (e) => {
    if (!isDragging || activePointerId !== e.pointerId) return;
    handleSelectionCommit();
  };

  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  window.addEventListener('pointerup', onWindowPointerUp);
  window.addEventListener('pointercancel', onWindowPointerUp);

  function render(justFoundKeySet = null) {
    const diffCfg = WORD_SEARCH_DIFFICULTIES[difficulty] || WORD_SEARCH_DIFFICULTIES.easy;

    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Puzzle · Pencarian Kata Edukatif</p>
              <h3 style="font-size:18px;font-weight:700;color:var(--text-primary);">Word Search</h3>
            </div>
            <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--amber-text);">
              High Score: ${highScore} pts
            </span>
          </div>

          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Temukan seluruh kata tersembunyi di dalam kotak huruf dengan cara <strong>klik dan seret</strong> (mouse) atau
            <strong>sentuh dan geser</strong> (layar sentuh) dari huruf awal hingga akhir secara mendatar, menurun, maupun diagonal.
          </p>

          <div class="grid-2" style="gap:12px;">
            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Pilih Kategori Kata (8 Tema)</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${categoryNames
                  .map(
                    (cat) => `
                  <button type="button" data-ws-cat="${escapeHtml(cat)}" class="btn btn-secondary btn-sm ${
                      category === cat ? 'is-active' : ''
                    }">${escapeHtml(cat)}</button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Tingkat Kesulitan</p>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${Object.values(WORD_SEARCH_DIFFICULTIES)
                  .map(
                    (d) => `
                  <button type="button" data-ws-diff="${d.id}" class="btn btn-secondary btn-sm ${
                      difficulty === d.id ? 'is-active' : ''
                    }" style="justify-content:space-between;width:100%;">
                    <span>${escapeHtml(d.label)}</span>
                    <span style="font-size:11px;opacity:0.85;">${d.id === 'easy' ? 'H / V' : '8 Arah'}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
              <p style="margin-top:8px;font-size:11.5px;color:var(--text-muted);line-height:1.45;">
                ${escapeHtml(diffCfg.desc)}
              </p>
            </div>
          </div>

          <div style="display:flex;justify-content:flex-start;">
            <button type="button" id="ws-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Word Search</span>
            </button>
          </div>
        </div>
      `;

      hostEl.querySelectorAll('[data-ws-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          category = btn.getAttribute('data-ws-cat');
          render();
        });
      });
      hostEl.querySelectorAll('[data-ws-diff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          difficulty = btn.getAttribute('data-ws-diff');
          render();
        });
      });
      hostEl.querySelector('#ws-start-btn')?.addEventListener('click', () => {
        onInteract();
        startNewPuzzle();
      });
      return;
    }

    const foundCount = puzzle.targets.filter((t) => t.found).length;
    const totalCount = puzzle.targets.length;
    const progressPct = totalCount > 0 ? Math.round((foundCount / totalCount) * 100) : 0;

    // Peta warna permanen untuk setiap sel milik kata yang sudah ditemukan
    const foundCellClassMap = new Map();
    for (const t of puzzle.targets) {
      if (!t.found) continue;
      const cells = t.foundCells || t.cells;
      for (const [rr, cc] of cells) {
        const key = `${rr},${cc}`;
        if (!foundCellClassMap.has(key)) {
          foundCellClassMap.set(key, `ws-found-${t.colorIdx}`);
        }
      }
    }

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div class="ws-topbar">
          <div style="min-width:0;">
            <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">
              Word Search · ${escapeHtml(category)} · ${escapeHtml(diffCfg.shortLabel)} (${puzzle.size}×${puzzle.size})
            </p>
            <h3 style="font-size:16.5px;font-weight:700;color:var(--text-primary);">
              Temukan ${totalCount} Kata Tersembunyi
            </h3>
          </div>

          <div class="ws-hud-actions">
            <button type="button" id="ws-hint-btn" class="btn btn-secondary btn-sm" ${
              status !== 'playing' ? 'disabled' : ''
            }>
              ${iconHtml('Sparkles', 14)}
              <span>Petunjuk</span>
            </button>
            <button type="button" id="ws-new-btn" class="btn btn-secondary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Acak Baru</span>
            </button>
            <button type="button" id="ws-config-btn" class="btn btn-secondary btn-sm">Ganti Mode</button>
          </div>
        </div>

        <div class="ws-metrics-strip">
          <div class="ws-metric-box">
            <span class="ws-metric-label">Skor</span>
            <strong class="font-mono tabular-nums ws-metric-val" style="color:var(--accent-blue-text);">${score}</strong>
          </div>
          <div class="ws-metric-box">
            <span class="ws-metric-label">Ditemukan</span>
            <strong class="font-mono tabular-nums ws-metric-val" style="color:var(--emerald-text);">${foundCount}/${totalCount}</strong>
          </div>
          <div class="ws-metric-box">
            <span class="ws-metric-label">Waktu</span>
            <strong id="ws-timer-val" class="font-mono tabular-nums ws-metric-val">${formatTimerClock(elapsedSeconds)}</strong>
          </div>
          <div class="ws-metric-box">
            <span class="ws-metric-label">Status</span>
            <strong class="ws-metric-val" style="font-size:13px;color:${
              status === 'won' ? 'var(--emerald-text)' : 'var(--cyan-text)'
            };">${status === 'won' ? 'Selesai!' : 'Aktif'}</strong>
          </div>
        </div>

        <div>
          <div class="progress-meta">
            <span style="color:var(--text-secondary);font-weight:600;">Progres Pencarian Kata</span>
            <span class="font-mono tabular-nums" style="color:var(--emerald-text);font-weight:700;">${progressPct}%</span>
          </div>
          <div class="progress-track" role="progressbar" aria-valuenow="${progressPct}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-fill" style="width:${progressPct}%;background-color:#059669;"></div>
          </div>
        </div>

        <div class="ws-layout">
          <div class="ws-board-panel">
            <div class="ws-selection-bar">
              <span style="font-size:11.5px;font-weight:600;color:var(--text-muted);">Pilihan aktif:</span>
              <span id="ws-selection-preview" class="ws-selection-preview font-mono">Seret huruf di papan...</span>
            </div>

            <div class="ws-grid-shell">
              <div
                id="ws-grid"
                class="ws-grid ws-size-${puzzle.size}"
                style="--ws-size:${puzzle.size};"
                role="grid"
                aria-label="Grid pencarian kata ${puzzle.size} kali ${puzzle.size}"
              >
                ${puzzle.grid
                  .map((row, r) =>
                    row
                      .map((letter, c) => {
                        const key = `${r},${c}`;
                        const foundCls = foundCellClassMap.get(key) || '';
                        const hintCls = hintCellKey === key ? 'is-hint-pulse' : '';
                        const popCls = justFoundKeySet && justFoundKeySet.has(key) ? 'is-just-found' : '';
                        return `<button
                          type="button"
                          class="ws-cell ${foundCls} ${hintCls} ${popCls}"
                          data-ws-key="${key}"
                          data-r="${r}"
                          data-c="${c}"
                          aria-label="Baris ${r + 1} kolom ${c + 1} huruf ${letter}"
                        >${escapeHtml(letter)}</button>`;
                      })
                      .join('')
                  )
                  .join('')}
              </div>
            </div>

            <p id="ws-status-banner" class="ws-status-banner ${
              statusTone === 'success' ? 'is-success' : statusTone === 'error' ? 'is-error' : ''
            }" role="status">
              ${escapeHtml(statusText)}
            </p>
          </div>

          <aside class="ws-word-panel">
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <h4 style="font-size:14px;font-weight:700;color:var(--text-primary);">Daftar Kata Target</h4>
              <span class="font-mono tabular-nums" style="font-size:11.5px;color:var(--text-muted);">${foundCount} dari ${totalCount}</span>
            </div>

            <div class="ws-word-list">
              ${puzzle.targets
                .map(
                  (t) => `
                <div class="ws-word-item ${t.found ? `is-found ws-found-${t.colorIdx}` : ''}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span class="ws-word-text font-mono">${escapeHtml(t.word)}</span>
                    <span class="ws-word-badge">${t.found ? 'Ditemukan' : `${t.word.length} huruf`}</span>
                  </div>
                  ${
                    t.clue
                      ? `<p class="ws-word-clue">${escapeHtml(t.clue)}</p>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
            </div>

            ${
              status === 'won' && lastRoundBreakdown
                ? `
              <div class="quiz-feedback is-correct ws-win-card" style="margin-top:12px;">
                <p style="font-weight:800;font-size:14px;">Selamat! Semua Kata Terpecahkan</p>
                <p style="margin-top:4px;font-size:12.5px;color:var(--text-secondary);line-height:1.5;">
                  Skor Total: <strong>${score} pts</strong> · Akurasi: <strong>${lastRoundBreakdown.accuracy}%</strong> ·
                  Bonus Waktu: <strong>+${lastRoundBreakdown.timeBonus}</strong> · Bonus Selesai: <strong>+${lastRoundBreakdown.clearBonus}</strong>.
                </p>
                <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;">
                  <button type="button" id="ws-play-again-btn" class="btn btn-primary btn-sm">
                    ${iconHtml('Play', 14)}
                    <span>Puzzle Baru</span>
                  </button>
                  <button type="button" id="ws-win-mode-btn" class="btn btn-secondary btn-sm">Ubah Kategori</button>
                </div>
              </div>
            `
                : ''
            }
          </aside>
        </div>
      </div>
    `;

    hostEl.querySelector('#ws-hint-btn')?.addEventListener('click', triggerHint);
    hostEl.querySelector('#ws-new-btn')?.addEventListener('click', () => {
      onInteract();
      startNewPuzzle();
    });
    hostEl.querySelector('#ws-play-again-btn')?.addEventListener('click', () => {
      onInteract();
      startNewPuzzle();
    });
    const backToConfig = () => {
      stopTimer();
      clearFeedbackTimers();
      isDragging = false;
      activePointerId = null;
      status = 'idle';
      render();
    };
    hostEl.querySelector('#ws-config-btn')?.addEventListener('click', backToConfig);
    hostEl.querySelector('#ws-win-mode-btn')?.addEventListener('click', backToConfig);

    const gridEl = hostEl.querySelector('#ws-grid');
    if (gridEl) {
      gridEl.addEventListener('pointerdown', (e) => {
        if (status !== 'playing') return;
        const cellBtn = e.target.closest('.ws-cell');
        if (!cellBtn) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        const r = Number(cellBtn.getAttribute('data-r'));
        const c = Number(cellBtn.getAttribute('data-c'));
        isDragging = true;
        activePointerId = e.pointerId;
        dragAnchor = [r, c];
        selectionCells = [[r, c]];
        try {
          gridEl.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture opsional; window listeners tetap aktif
        }
        updateSelectionHighlightDom();
      });
    }
  }

  render();

  return () => {
    stopTimer();
    clearFeedbackTimers();
    window.removeEventListener('pointermove', onWindowPointerMove);
    window.removeEventListener('pointerup', onWindowPointerUp);
    window.removeEventListener('pointercancel', onWindowPointerUp);
  };
}
