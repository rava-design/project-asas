const GAMIFICATION_STORAGE_KEY = 'edulab_gamification_v1';

export const GAME_CATEGORIES = ['Puzzle', 'Arcade', 'Memory', 'Strategy', 'Adventure', 'Science'];

export const GAME_CATALOG = [
  // CREATIVE MINI GAMES COLLECTION (8 Game Baru)
  {
    id: 'word_quest',
    subjectId: 'multimapel',
    subjectName: 'Sains & Teka Kata',
    category: 'Puzzle',
    isCreative: true,
    thumbKey: 'word_quest',
    title: 'Word Quest',
    mechanic: 'Tebak Kata Rahasia Ala Wordle',
    topic: 'Kosakata Biologi, Fisika, Kimia, Matematika & Informatika',
    description: 'Tebak kata ilmiah rahasia dalam batas kesempatan menggunakan petunjuk warna hijau, kuning, dan abu-abu untuk membangun streak.',
  },
  {
    id: 'block_puzzle',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
    category: 'Puzzle',
    isCreative: true,
    thumbKey: 'block_puzzle',
    title: 'Block Puzzle',
    mechanic: 'Susun Blok Spasial Drag-Drop & Tap',
    topic: 'Geometri Spasial, Luas Area & Strategi Penuh Baris/Kolom',
    description: 'Susun berbagai bentuk blok ke papan permainan untuk mengisi dan menghancurkan baris atau kolom penuh demi meraih high score.',
  },
  {
    id: 'memory_cards',
    subjectId: 'multimapel',
    subjectName: 'Lintas Mapel',
    category: 'Memory',
    isCreative: true,
    thumbKey: 'memory_cards',
    title: 'Memory Cards',
    mechanic: 'Cocokkan Kartu Pasangan 3D',
    topic: 'Istilah-Definisi, Unsur Kimia, Organisme & Rumus',
    description: 'Buka dua kartu untuk mencocokkan pasangan istilah ilmiah, simbol unsur, klasifikasi fungi, serta rumus sebelum waktu habis.',
  },
  {
    id: 'number_rush',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
    category: 'Arcade',
    isCreative: true,
    thumbKey: 'number_rush',
    title: 'Number Rush',
    mechanic: 'Arkade Hitung Cepat & Kombo',
    topic: 'Aritmetika, Persamaan Kuadrat, Pola Bilangan & Logika',
    description: 'Pecahkan soal matematika berkecepatan tinggi dengan numpad interaktif dan raih combo multiplier sebelum nyawa atau waktu habis.',
  },
  {
    id: 'periodic_challenge',
    subjectId: 'chemistry',
    subjectName: 'Kimia',
    category: 'Science',
    isCreative: true,
    thumbKey: 'periodic_challenge',
    title: 'Periodic Table Challenge',
    mechanic: 'Tebak Posisi & Klasifikasi Unsur',
    topic: '118 Unsur IUPAC, Golongan, Periode & Kategori Unsur',
    description: 'Taklukkan dua mode tantangan: lacak posisi unsur di tabel periodik dan klasifikasikan unsur ke kelompok kimianya.',
  },
  {
    id: 'logic_circuit',
    subjectId: 'informatics',
    subjectName: 'Informatika',
    category: 'Puzzle',
    isCreative: true,
    thumbKey: 'logic_circuit',
    title: 'Logic Circuit',
    mechanic: 'Rakit Jalur INPUT → PROCESS → OUTPUT',
    topic: 'Logika Komputasi, Gerbang Logika & Alur Sistem Digital',
    description: 'Susun blok Input, Process, dan Output pada papan sirkuit lalu uji aliran sinyalnya agar sistem berjalan tanpa galat.',
  },
  {
    id: 'science_battle',
    subjectId: 'multimapel',
    subjectName: 'Strategi Sains',
    category: 'Strategy',
    isCreative: true,
    thumbKey: 'science_battle',
    title: 'Science Card Battle',
    mechanic: 'Duel Kartu Strategi Melawan AI',
    topic: 'Atribut Unsur, Fungi, Konsep Fisika & Rumus Matematika',
    description: 'Bangun taktik memilih kartu sains sesuai kondisi arena untuk mengalahkan kartu lawan AI dalam pertarungan beronde.',
  },
  {
    id: 'escape_lab',
    subjectId: 'multimapel',
    subjectName: 'Laboratorium Virtual',
    category: 'Adventure',
    isCreative: true,
    thumbKey: 'escape_lab',
    title: 'Escape the Lab',
    mechanic: 'Petualangan Teka-Teki 4 Ruangan',
    topic: 'Kolaborasi Biologi, Fisika, Kimia & Matematika',
    description: 'Jelajahi laboratorium terkunci, periksa petunjuk ruangan, dan pecahkan kode ilmiah untuk membuka pintu menuju kebebasan.',
  },
  {
    id: 'word_search',
    subjectId: 'multimapel',
    subjectName: 'Lintas Mapel',
    category: 'Puzzle',
    isCreative: true,
    thumbKey: 'word_search',
    title: 'Word Search',
    mechanic: 'Pencarian Kata Grid Drag & Touch',
    topic: 'Sains Umum, Biologi, Fisika, Kimia, Matematika, Informatika & Kosakata',
    description: 'Temukan seluruh kata ilmiah tersembunyi di dalam grid huruf secara mendatar, menurun, maupun diagonal dengan kontrol geser interaktif.',
  },
  // BIOLOGI — FUNGI
  {
    id: 'bio_classification',
    subjectId: 'biology',
    subjectName: 'Biologi',
    category: 'Science',
    title: 'Fungi Classification Challenge',
    mechanic: 'Sortir Taksonomi & Drag-Drop',
    topic: 'Divisi Zygomycota, Ascomycota, Basidiomycota & Deuteromycota',
    description: 'Kelompokkan spesimen jamur nyata ke dalam 4 divisi taksonomi berdasarkan ciri hifa dan spora seksualnya.',
  },
  {
    id: 'bio_detective',
    subjectId: 'biology',
    subjectName: 'Biologi',
    category: 'Adventure',
    title: 'Mushroom Detective',
    mechanic: 'Investigasi Petunjuk Bertahap',
    topic: 'Identifikasi Spesies & Peran Ekologi Jamur',
    description: 'Pecahkan kasus misteri jamur dengan membuka petunjuk mikroskopis, habitat, dan peran bioteknologi seminimal mungkin.',
  },
  {
    id: 'bio_lifecycle',
    subjectId: 'biology',
    subjectName: 'Biologi',
    category: 'Puzzle',
    title: 'Fungi Life Cycle Puzzle',
    mechanic: 'Susun Siklus & Cocokkan Ploidi',
    topic: 'Reproduksi Seksual & Aseksual (n, n+n, 2n)',
    description: 'Urutkan fase daur hidup fungi secara kronologis sekaligus pasangkan status ploidinya pada tiap tahap.',
  },
  // FISIKA — GLB & GLBB
  {
    id: 'phy_racing',
    subjectId: 'physics',
    subjectName: 'Fisika',
    category: 'Arcade',
    title: 'Motion Racing',
    mechanic: 'Simulasi Lintasan Target Real-Time',
    topic: 'GLB & GLBB (v₀, a, s, t)',
    description: 'Atur kecepatan awal dan percepatan mobil lalu luncurkan di lintasan SI agar tepat mencapai garis target.',
  },
  {
    id: 'phy_simulator',
    subjectId: 'physics',
    subjectName: 'Fisika',
    category: 'Science',
    title: 'Physics Simulator Challenge',
    mechanic: 'Kalibrasi Variabel Kinematika',
    topic: 'Persamaan GLBB & Pengereman',
    description: 'Hitung dan setel variabel gerak yang hilang agar hasil simulasi lintasan sesuai dengan skenario fisika.',
  },
  {
    id: 'phy_graph',
    subjectId: 'physics',
    subjectName: 'Fisika',
    category: 'Puzzle',
    title: 'Graph Detective',
    mechanic: 'Analisis Grafik s-t & v-t',
    topic: 'Gradien Percepatan & Luas Kurva Perpindahan',
    description: 'Baca kemiringan garis, bentuk kurva, serta luas di bawah grafik kecepatan-waktu untuk memecahkan kasus gerak.',
  },
  // KIMIA — SPU & IKATAN KIMIA
  {
    id: 'chem_periodic',
    subjectId: 'chemistry',
    subjectName: 'Kimia',
    category: 'Science',
    title: 'Periodic Table Master',
    mechanic: 'Berburu Unsur di Peta Periodik',
    topic: 'Golongan, Periode, Blok & Konfigurasi Elektron',
    description: 'Klik langsung posisi unsur yang tepat pada peta tabel periodik berdasarkan petunjuk sifat dan konfigurasinya.',
  },
  {
    id: 'chem_battle',
    subjectId: 'chemistry',
    subjectName: 'Kimia',
    category: 'Strategy',
    title: 'Atomic Battle',
    mechanic: 'Duel Kartu Sifat Keperiodikan',
    topic: 'Jari-jari Atom, Energi Ionisasi & Keelektronegatifan',
    description: 'Bandingkan kekuatan sifat periodik antar unsur IUPAC secara langsung untuk memenangkan duel kartu atom.',
  },
  {
    id: 'chem_bonding',
    subjectId: 'chemistry',
    subjectName: 'Kimia',
    category: 'Puzzle',
    title: 'Bonding Puzzle',
    mechanic: 'Perakitan Elektron Valensi Interaktif',
    topic: 'Ikatan Ionik & Ikatan Kovalen (Oktet/Duplet)',
    description: 'Atur jumlah elektron yang ditransfer atau dipakai bersama pada kulit terluar atom hingga membentuk senyawa stabil.',
  },
  // MATEMATIKA — PERSAMAAN KUADRAT
  {
    id: 'math_quest',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
    category: 'Science',
    title: 'Quadratic Quest',
    mechanic: 'Eksplorasi Aljabar & Diskriminan',
    topic: 'Diskriminan (D), Titik Puncak & Rumus Vieta',
    description: 'Selesaikan tantangan aljabar persamaan kuadrat mulai dari nilai diskriminan hingga koefisien pembuat akar kembar.',
  },
  {
    id: 'math_parabola',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
    category: 'Puzzle',
    title: 'Parabola Builder',
    mechanic: 'Pencocokan Kurva Kanvas Langsung',
    topic: 'Pengaruh Koefisien a, b, c pada y = ax² + bx + c',
    description: 'Geser koefisien a, b, dan c secara langsung di bidang Kartesius hingga parabolamu tepat berimpit dengan target.',
  },
  {
    id: 'math_roots',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
    category: 'Arcade',
    title: 'Root Hunter',
    mechanic: 'Bidikan Koordinat Akar Sumbu-X',
    topic: 'Akar Real & Kedudukan Parabola terhadap Sumbu-X',
    description: 'Tembak titik potong sumbu-X yang menjadi akar persamaan kuadrat langsung di garis bilangan koordinat.',
  },
  // INFORMATIKA
  {
    id: 'conversion',
    subjectId: 'informatics',
    subjectName: 'Informatika',
    category: 'Arcade',
    title: 'Binary Conversion Challenge',
    mechanic: 'Tantangan Konversi Berbatas Waktu',
    topic: 'Desimal (10), Biner (2), Oktal (8) & Heksadesimal (16)',
    description: 'Konversikan bilangan antar basis secara cepat dan tepat untuk membangun kombo skor tertinggi.',
  },
  {
    id: 'battle',
    subjectId: 'informatics',
    subjectName: 'Informatika',
    category: 'Arcade',
    title: 'Binary Operation Battle',
    mechanic: 'Arena Aritmatika Biner Berlevel',
    topic: 'Penjumlahan, Pengurangan, Perkalian & Pembagian Biner',
    description: 'Taklukkan soal acak operasi aritmatika biner dengan konsep carry dan borrow di bawah tekanan waktu.',
  },
  {
    id: 'builder',
    subjectId: 'informatics',
    subjectName: 'Informatika',
    category: 'Puzzle',
    title: 'Build Your Computer',
    mechanic: 'Perakitan Pilar & Urutan IPOS',
    topic: 'Hardware, Software, Brainware & Siklus IPOS',
    description: 'Kelompokkan komponen sistem komputer ke pilarnya dan susun urutan siklus Input-Process-Output-Storage.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'binary_beginner',
    title: 'Binary Beginner',
    description: 'Menyelesaikan game Binary Conversion Challenge untuk pertama kali.',
    xpReward: 50,
    category: 'Informatika',
  },
  {
    id: 'number_master',
    title: 'Number Master',
    description: 'Menyelesaikan Binary Conversion Challenge tingkat Hard dengan akurasi ≥ 80%.',
    xpReward: 100,
    category: 'Informatika',
  },
  {
    id: 'logic_explorer',
    title: 'Logic Explorer',
    description: 'Menjelajahi keempat operasi aritmatika biner (+, −, ×, ÷) dan menyelesaikan Binary Operation Battle.',
    xpReward: 75,
    category: 'Informatika',
  },
  {
    id: 'computer_architect',
    title: 'Computer Architect',
    description: 'Menyelesaikan game Build Your Computer dengan akurasi ≥ 80%.',
    xpReward: 90,
    category: 'Informatika',
  },
  {
    id: 'ipo_pioneer',
    title: 'IPO Pioneer',
    description: 'Menjalankan simulasi alur data IPO serta mengeksplorasi studi kasus teknologi.',
    xpReward: 40,
    category: 'Informatika',
  },
  {
    id: 'fungi_master',
    title: 'Mycology Explorer',
    description: 'Menyelesaikan minimal 2 game Biologi (Fungi) dengan akurasi ≥ 75%.',
    xpReward: 85,
    category: 'Biologi',
  },
  {
    id: 'kinematics_pro',
    title: 'Kinematics Ace',
    description: 'Menyelesaikan seluruh 3 game Fisika (Motion Racing, Simulator Challenge, dan Graph Detective).',
    xpReward: 95,
    category: 'Fisika',
  },
  {
    id: 'chemistry_alchemist',
    title: 'Element & Bond Master',
    description: 'Menang di game Kimia pada tingkat Medium atau Hard dengan akurasi ≥ 80%.',
    xpReward: 90,
    category: 'Kimia',
  },
  {
    id: 'parabola_wizard',
    title: 'Quadratic Master',
    description: 'Menyelesaikan seluruh 3 game Matematika (Quadratic Quest, Parabola Builder, dan Root Hunter).',
    xpReward: 95,
    category: 'Matematika',
  },
  {
    id: 'hardmode_hero',
    title: 'Penakluk Mode Hard',
    description: 'Meraih akurasi ≥ 80% pada tingkat kesulitan Hard di game mana saja.',
    xpReward: 110,
    category: 'Game Center',
  },
  {
    id: 'game_center_allstar',
    title: 'DIGIQUEST All-Star',
    description: 'Memainkan minimal 1 game pada masing-masing dari 5 mata pelajaran DIGIQUEST.',
    xpReward: 120,
    category: 'Game Center',
  },
  {
    id: 'streak_scholar',
    title: 'Konsisten Belajar',
    description: 'Mencapai streak belajar minimal 3 hari atau menyelesaikan 3 modul Informatika.',
    xpReward: 60,
    category: 'Aktivitas',
  },
  {
    id: 'quiz_champion',
    title: 'Quiz Champion',
    description: 'Meraih skor sempurna (100%) pada kuis evaluasi di laboratorium mana saja.',
    xpReward: 80,
    category: 'Evaluasi',
  },
  {
    id: 'word_quest_master',
    title: 'Word Quest Scholar',
    description: 'Menyelesaikan Word Quest dan memecahkan kata ilmiah dengan akurasi ≥ 70%.',
    xpReward: 75,
    category: 'Puzzle',
  },
  {
    id: 'block_master',
    title: 'Block Master Architect',
    description: 'Meraih skor ≥ 300 poin pada permainan spasial Block Puzzle.',
    xpReward: 85,
    category: 'Puzzle',
  },
  {
    id: 'memory_ace',
    title: 'Brain Match Ace',
    description: 'Menyelesaikan Memory Cards dengan akurasi ≥ 75% sebelum waktu habis.',
    xpReward: 80,
    category: 'Memory',
  },
  {
    id: 'number_rush_combo',
    title: 'Number Rush Speedster',
    description: 'Mencapai kombo minimal 5 jawaban beruntun pada Number Rush.',
    xpReward: 90,
    category: 'Arcade',
  },
  {
    id: 'periodic_challenger',
    title: 'Periodic Explorer',
    description: 'Menyelesaikan Periodic Table Challenge dengan akurasi ≥ 80%.',
    xpReward: 85,
    category: 'Science',
  },
  {
    id: 'circuit_engineer',
    title: 'Circuit Builder',
    description: 'Merakit dan menguji rangkaian logika benar pada Logic Circuit.',
    xpReward: 85,
    category: 'Puzzle',
  },
  {
    id: 'card_strategist',
    title: 'Science Duelist',
    description: 'Mengalahkan lawan AI dalam pertarungan taktis Science Card Battle.',
    xpReward: 95,
    category: 'Strategy',
  },
  {
    id: 'lab_escapee',
    title: 'Lab Escape Master',
    description: 'Berhasil memecahkan seluruh teka-teki ruangan pada Escape the Lab.',
    xpReward: 120,
    category: 'Adventure',
  },
  {
    id: 'daily_challenger',
    title: 'Daily Quest Finisher',
    description: 'Menyelesaikan Daily Challenge Game Center untuk hari ini.',
    xpReward: 65,
    category: 'Game Center',
  },
];

export const INFORMATICS_MODULES = [
  { id: 'ipo', label: 'Model IPO & Alur Data' },
  { id: 'numeral', label: 'Sistem Bilangan' },
  { id: 'binary-ops', label: 'Operasi Aritmatika Biner' },
  { id: 'computer-sys', label: 'Sistem Komputer & CPU' },
];

function createDefaultScores() {
  const map = {};
  for (const g of GAME_CATALOG) {
    map[g.id] = { score: 0, accuracy: 0, difficulty: 'easy', plays: 0, bestCombo: 0, level: 1 };
  }
  return map;
}

const DEFAULT_GAMIFICATION = {
  xp: 0,
  streakDays: 1,
  lastActiveDate: null,
  unlockedAchievements: [],
  completedModules: [],
  exploredBinaryOps: [],
  awardedLabs: [],
  awardedQuizzes: [],
  bestGameScores: createDefaultScores(),
  recentRecords: [],
  dailyCompletions: {},
};

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadGamification() {
  try {
    const raw = window.localStorage.getItem(GAMIFICATION_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const defaults = createDefaultScores();
    const mergedScores = { ...defaults };
    if (parsed.bestGameScores && typeof parsed.bestGameScores === 'object') {
      for (const [k, v] of Object.entries(parsed.bestGameScores)) {
        mergedScores[k] = { ...(defaults[k] || { score: 0, accuracy: 0, plays: 0 }), ...v };
      }
    }

    const state = {
      ...structuredClone(DEFAULT_GAMIFICATION),
      ...parsed,
      bestGameScores: mergedScores,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      exploredBinaryOps: Array.isArray(parsed.exploredBinaryOps) ? parsed.exploredBinaryOps : [],
      awardedLabs: Array.isArray(parsed.awardedLabs) ? parsed.awardedLabs : [],
      awardedQuizzes: Array.isArray(parsed.awardedQuizzes) ? parsed.awardedQuizzes : [],
      recentRecords: Array.isArray(parsed.recentRecords) ? parsed.recentRecords : [],
      dailyCompletions:
        parsed.dailyCompletions && typeof parsed.dailyCompletions === 'object'
          ? parsed.dailyCompletions
          : {},
    };
    return touchDailyStreak(state, false);
  } catch {
    return structuredClone(DEFAULT_GAMIFICATION);
  }
}

export function saveGamification(state) {
  try {
    window.localStorage.setItem(GAMIFICATION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika localStorage diblokir
  }
}

export function touchDailyStreak(state, shouldPersist = true) {
  const today = getTodayStr();
  if (state.lastActiveDate === today) return state;

  const yesterday = getYesterdayStr();
  const nextStreak =
    state.lastActiveDate === yesterday
      ? state.streakDays + 1
      : 1;

  const next = {
    ...state,
    streakDays: nextStreak,
    lastActiveDate: today,
  };
  if (shouldPersist) saveGamification(next);
  return next;
}

export function computeLevelInfo(xp) {
  let level = 1;
  while (xp >= 50 * level * (level + 1)) {
    level += 1;
  }
  const currentLevelMinXp = 50 * (level - 1) * level;
  const nextLevelMinXp = 50 * level * (level + 1);
  const progressInLevel = xp - currentLevelMinXp;
  const span = nextLevelMinXp - currentLevelMinXp;
  const percent = Math.min(100, Math.round((progressInLevel / span) * 100));

  const titles = [
    'Penjelajah Dasar',
    'Analis Data',
    'Insinyur Logika',
    'Arsitek Sistem',
    'Ilmuwan Muda',
    'Pakar DIGIQUEST',
  ];
  const title = titles[Math.min(titles.length - 1, level - 1)];

  return {
    level,
    title,
    xp,
    currentLevelMinXp,
    nextLevelMinXp,
    progressInLevel,
    span,
    percent,
  };
}

export function getInformaticsCompletionPercent(state) {
  const doneModules = state.completedModules.length;
  let gamesPlayed = 0;
  if (state.bestGameScores.conversion?.plays > 0) gamesPlayed += 1;
  if (state.bestGameScores.battle?.plays > 0) gamesPlayed += 1;
  if (state.bestGameScores.builder?.plays > 0) gamesPlayed += 1;
  const totalItems = INFORMATICS_MODULES.length + 3;
  return {
    percent: Math.round(((doneModules + gamesPlayed) / totalItems) * 100),
    doneModules,
    totalModules: INFORMATICS_MODULES.length,
    gamesPlayed,
    totalGames: 3,
  };
}

export function getGameCenterSummary(state) {
  const totalGames = GAME_CATALOG.length;
  let playedGames = 0;
  let totalPlays = 0;
  let totalBestScore = 0;
  const subjectsPlayed = new Set();

  for (const g of GAME_CATALOG) {
    const rec = state.bestGameScores[g.id];
    if (rec && rec.plays > 0) {
      playedGames += 1;
      totalPlays += rec.plays;
      totalBestScore += rec.score || 0;
      subjectsPlayed.add(g.subjectId);
    }
  }

  return {
    totalGames,
    playedGames,
    totalPlays,
    totalBestScore,
    subjectsCovered: subjectsPlayed.size,
  };
}

export function getDailyChallengeInfo(state) {
  const today = getTodayStr();
  const creativePool = GAME_CATALOG.filter((g) => g.isCreative);
  const pool = creativePool.length > 0 ? creativePool : GAME_CATALOG;
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
  }
  const targetGame = pool[hash % pool.length];
  const diffs = ['easy', 'medium', 'hard'];
  const targetDifficulty = diffs[(hash >> 3) % 3];
  const completion = state?.dailyCompletions?.[today] || null;
  return {
    date: today,
    game: targetGame,
    difficulty: targetDifficulty,
    bonusXp: 60,
    completed: Boolean(completion),
    completion,
  };
}

export function getCategoryProgress(state) {
  return GAME_CATEGORIES.map((cat) => {
    const games = GAME_CATALOG.filter((g) => g.category === cat);
    const played = games.filter((g) => (state.bestGameScores[g.id]?.plays || 0) > 0);
    const avgAccuracy = played.length
      ? Math.round(played.reduce((sum, g) => sum + (state.bestGameScores[g.id]?.accuracy || 0), 0) / played.length)
      : 0;
    const totalScore = games.reduce((sum, g) => sum + (state.bestGameScores[g.id]?.score || 0), 0);
    return {
      category: cat,
      totalGames: games.length,
      playedGames: played.length,
      percent: games.length ? Math.round((played.length / games.length) * 100) : 0,
      avgAccuracy,
      totalScore,
    };
  });
}

export function getLeaderboardEntries(state) {
  return GAME_CATALOG.map((g) => {
    const rec = state.bestGameScores[g.id] || { score: 0, accuracy: 0, plays: 0, difficulty: 'easy', bestCombo: 0 };
    return {
      gameId: g.id,
      title: g.title,
      category: g.category,
      subjectName: g.subjectName,
      isCreative: Boolean(g.isCreative),
      score: rec.score || 0,
      accuracy: rec.accuracy || 0,
      plays: rec.plays || 0,
      difficulty: rec.difficulty || 'easy',
      bestCombo: rec.bestCombo || 0,
    };
  })
    .filter((row) => row.plays > 0)
    .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
}

const listeners = new Set();

export function subscribeGamification(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notifyListeners(state, toastItems = []) {
  listeners.forEach((fn) => {
    try {
      fn(state, toastItems);
    } catch {
      // Abaikan error listener
    }
  });
}

function unlockAchievementIfNeeded(state, id, toasts) {
  if (state.unlockedAchievements.includes(id)) return state;
  const ach = ACHIEVEMENTS.find((a) => a.id === id);
  if (!ach) return state;
  toasts.push({ type: 'achievement', title: ach.title, xp: ach.xpReward });
  return {
    ...state,
    xp: state.xp + ach.xpReward,
    unlockedAchievements: [...state.unlockedAchievements, id],
  };
}

function checkAutoAchievements(state, toasts) {
  let next = state;
  const s = next.bestGameScores;

  if (next.streakDays >= 3 || next.completedModules.length >= 3) {
    next = unlockAchievementIfNeeded(next, 'streak_scholar', toasts);
  }
  if (next.exploredBinaryOps.length >= 4 && s.battle?.plays > 0) {
    next = unlockAchievementIfNeeded(next, 'logic_explorer', toasts);
  }

  // Biologi: minimal 2 game biologi akurasi >= 75
  const bioIds = ['bio_classification', 'bio_detective', 'bio_lifecycle'];
  const bioGood = bioIds.filter((id) => (s[id]?.plays || 0) > 0 && (s[id]?.accuracy || 0) >= 75);
  if (bioGood.length >= 2) {
    next = unlockAchievementIfNeeded(next, 'fungi_master', toasts);
  }

  // Fisika: semua 3 game dimainkan
  if ((s.phy_racing?.plays || 0) > 0 && (s.phy_simulator?.plays || 0) > 0 && (s.phy_graph?.plays || 0) > 0) {
    next = unlockAchievementIfNeeded(next, 'kinematics_pro', toasts);
  }

  // Matematika: semua 3 game dimainkan
  if ((s.math_quest?.plays || 0) > 0 && (s.math_parabola?.plays || 0) > 0 && (s.math_roots?.plays || 0) > 0) {
    next = unlockAchievementIfNeeded(next, 'parabola_wizard', toasts);
  }

  // DIGIQUEST All-Star: minimal 1 game di seluruh 5 mata pelajaran
  const summary = getGameCenterSummary(next);
  if (summary.subjectsCovered >= 5) {
    next = unlockAchievementIfNeeded(next, 'game_center_allstar', toasts);
  }

  return next;
}

export function normalizeDifficulty(raw) {
  const val = String(raw || 'easy').toLowerCase();
  if (val === 'sulit' || val === 'hard') return 'hard';
  if (val === 'menengah' || val === 'medium') return 'medium';
  return 'easy';
}

export function addGamificationEvent(event) {
  let state = touchDailyStreak(loadGamification(), false);
  const toasts = [];
  const prevLevel = computeLevelInfo(state.xp).level;

  if (event.type === 'module_complete') {
    if (!state.completedModules.includes(event.moduleId)) {
      state = {
        ...state,
        xp: state.xp + 40,
        completedModules: [...state.completedModules, event.moduleId],
      };
      toasts.push({ type: 'xp', title: `Modul ${event.label || event.moduleId} selesai`, xp: 40 });
    }
    if (event.moduleId === 'ipo') {
      state = unlockAchievementIfNeeded(state, 'ipo_pioneer', toasts);
    }
  } else if (event.type === 'binary_op_explored') {
    if (event.op && !state.exploredBinaryOps.includes(event.op)) {
      state = {
        ...state,
        xp: state.xp + 10,
        exploredBinaryOps: [...state.exploredBinaryOps, event.op],
      };
    }
  } else if (event.type === 'lab_complete') {
    if (!state.awardedLabs.includes(event.subjectId)) {
      state = {
        ...state,
        xp: state.xp + 30,
        awardedLabs: [...state.awardedLabs, event.subjectId],
      };
    }
  } else if (event.type === 'quiz_complete') {
    const { subjectId, score, total } = event;
    const isPerfect = total > 0 && score === total;
    const passed = total > 0 && score >= Math.ceil(total * 0.6);
    const key = `${subjectId}:${score}/${total}`;
    if (!state.awardedQuizzes.includes(subjectId)) {
      const gained = score * 15 + (passed ? 25 : 0);
      if (gained > 0) {
        state = {
          ...state,
          xp: state.xp + gained,
          awardedQuizzes: [...state.awardedQuizzes, subjectId],
        };
        toasts.push({ type: 'xp', title: `Kuis ${subjectId} (${score}/${total})`, xp: gained });
      }
    } else if (isPerfect && !state.awardedQuizzes.includes(key)) {
      state = {
        ...state,
        xp: state.xp + 35,
        awardedQuizzes: [...state.awardedQuizzes, key],
      };
      toasts.push({ type: 'xp', title: 'Skor Sempurna Kuis', xp: 35 });
    }
    if (isPerfect) {
      state = unlockAchievementIfNeeded(state, 'quiz_champion', toasts);
    }
  } else if (event.type === 'game_complete') {
    const { gameId, gameTitle, score, accuracy, extra = {} } = event;
    const diff = normalizeDifficulty(extra.difficulty);
    const diffMult = diff === 'hard' ? 1.5 : diff === 'medium' ? 1.25 : 1;
    const xpGained = Math.max(15, Math.round((accuracy * 0.45 + Math.min(score, 400) * 0.12) * diffMult));

    const prevBest = state.bestGameScores[gameId] || { score: 0, accuracy: 0, plays: 0, difficulty: 'easy' };
    const updatedBest = {
      ...prevBest,
      ...extra,
      difficulty: diff,
      score: Math.max(prevBest.score || 0, score),
      accuracy: Math.max(prevBest.accuracy || 0, accuracy),
      plays: (prevBest.plays || 0) + 1,
    };

    const meta = GAME_CATALOG.find((g) => g.id === gameId);
    let derivedStatus = 'Selesai';
    if (typeof extra.status === 'string' && extra.status.trim()) {
      derivedStatus = extra.status.trim();
    } else if (extra.won === true) {
      derivedStatus = 'Menang';
    } else if (extra.won === false) {
      derivedStatus = 'Kalah';
    } else if (extra.escaped === true) {
      derivedStatus = 'Berhasil Kabur';
    } else if (accuracy >= 80) {
      derivedStatus = 'Optimal';
    }

    const record = {
      gameId,
      subjectId: meta?.subjectId || 'informatics',
      subjectName: meta?.subjectName || 'Informatika',
      gameTitle: gameTitle || meta?.title || gameId,
      difficulty: diff,
      score,
      accuracy,
      date: getTodayStr(),
      playedAt: new Date().toISOString(),
      status: derivedStatus,
      bestCombo: typeof extra.bestCombo === 'number' ? extra.bestCombo : 0,
    };

    state = {
      ...state,
      xp: state.xp + xpGained,
      bestGameScores: {
        ...state.bestGameScores,
        [gameId]: updatedBest,
      },
      recentRecords: [record, ...state.recentRecords].slice(0, 30),
    };
    toasts.push({ type: 'xp', title: `${record.gameTitle} (${accuracy}% akurat)`, xp: xpGained });

    // Daily Challenge Check
    const daily = getDailyChallengeInfo(state);
    if (!daily.completed && daily.game?.id === gameId && accuracy >= 50) {
      state = {
        ...state,
        xp: state.xp + daily.bonusXp,
        dailyCompletions: {
          ...state.dailyCompletions,
          [daily.date]: { gameId, score, accuracy, difficulty: diff },
        },
      };
      toasts.push({ type: 'xp', title: `Daily Challenge Selesai: ${daily.game.title}`, xp: daily.bonusXp });
      state = unlockAchievementIfNeeded(state, 'daily_challenger', toasts);
    }

    if (diff === 'hard' && accuracy >= 80) {
      state = unlockAchievementIfNeeded(state, 'hardmode_hero', toasts);
    }

    if (gameId === 'conversion') {
      state = unlockAchievementIfNeeded(state, 'binary_beginner', toasts);
      if (diff === 'hard' && accuracy >= 80) {
        state = unlockAchievementIfNeeded(state, 'number_master', toasts);
      }
      if (!state.completedModules.includes('numeral') && accuracy >= 60) {
        state = { ...state, completedModules: [...state.completedModules, 'numeral'] };
      }
    } else if (gameId === 'battle') {
      if (!state.completedModules.includes('binary-ops') && accuracy >= 60) {
        state = { ...state, completedModules: [...state.completedModules, 'binary-ops'] };
      }
    } else if (gameId === 'builder') {
      if (accuracy >= 80) {
        state = unlockAchievementIfNeeded(state, 'computer_architect', toasts);
      }
      if (!state.completedModules.includes('computer-sys') && accuracy >= 60) {
        state = { ...state, completedModules: [...state.completedModules, 'computer-sys'] };
      }
    } else if (gameId.startsWith('chem_') && (diff === 'medium' || diff === 'hard') && accuracy >= 80) {
      state = unlockAchievementIfNeeded(state, 'chemistry_alchemist', toasts);
    } else if (gameId === 'word_quest' && accuracy >= 70) {
      state = unlockAchievementIfNeeded(state, 'word_quest_master', toasts);
    } else if (gameId === 'block_puzzle' && score >= 300) {
      state = unlockAchievementIfNeeded(state, 'block_master', toasts);
    } else if (gameId === 'memory_cards' && accuracy >= 75) {
      state = unlockAchievementIfNeeded(state, 'memory_ace', toasts);
    } else if (gameId === 'number_rush' && (extra.bestCombo || 0) >= 5) {
      state = unlockAchievementIfNeeded(state, 'number_rush_combo', toasts);
    } else if (gameId === 'periodic_challenge' && accuracy >= 80) {
      state = unlockAchievementIfNeeded(state, 'periodic_challenger', toasts);
    } else if (gameId === 'logic_circuit' && accuracy >= 60) {
      state = unlockAchievementIfNeeded(state, 'circuit_engineer', toasts);
    } else if (gameId === 'science_battle' && extra.won) {
      state = unlockAchievementIfNeeded(state, 'card_strategist', toasts);
    } else if (gameId === 'escape_lab' && extra.escaped) {
      state = unlockAchievementIfNeeded(state, 'lab_escapee', toasts);
    }
  }

  state = checkAutoAchievements(state, toasts);

  const newLevel = computeLevelInfo(state.xp).level;
  if (newLevel > prevLevel) {
    toasts.push({
      type: 'level',
      title: `Naik ke Level ${newLevel}: ${computeLevelInfo(state.xp).title}`,
      xp: 0,
    });
  }

  saveGamification(state);
  notifyListeners(state, toasts);
  return { state, toasts };
}
