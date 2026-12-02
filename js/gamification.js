const GAMIFICATION_STORAGE_KEY = 'edulab_gamification_v1';

export const GAME_CATALOG = [
  // BIOLOGI — FUNGI
  {
    id: 'bio_classification',
    subjectId: 'biology',
    subjectName: 'Biologi',
    title: 'Fungi Classification Challenge',
    mechanic: 'Sortir Taksonomi & Drag-Drop',
    topic: 'Divisi Zygomycota, Ascomycota, Basidiomycota & Deuteromycota',
    description: 'Kelompokkan spesimen jamur nyata ke dalam 4 divisi taksonomi berdasarkan ciri hifa dan spora seksualnya.',
  },
  {
    id: 'bio_detective',
    subjectId: 'biology',
    subjectName: 'Biologi',
    title: 'Mushroom Detective',
    mechanic: 'Investigasi Petunjuk Bertahap',
    topic: 'Identifikasi Spesies & Peran Ekologi Jamur',
    description: 'Pecahkan kasus misteri jamur dengan membuka petunjuk mikroskopis, habitat, dan peran bioteknologi seminimal mungkin.',
  },
  {
    id: 'bio_lifecycle',
    subjectId: 'biology',
    subjectName: 'Biologi',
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
    title: 'Motion Racing',
    mechanic: 'Simulasi Lintasan Target Real-Time',
    topic: 'GLB & GLBB (v₀, a, s, t)',
    description: 'Atur kecepatan awal dan percepatan mobil lalu luncurkan di lintasan SI agar tepat mencapai garis target.',
  },
  {
    id: 'phy_simulator',
    subjectId: 'physics',
    subjectName: 'Fisika',
    title: 'Physics Simulator Challenge',
    mechanic: 'Kalibrasi Variabel Kinematika',
    topic: 'Persamaan GLBB & Pengereman',
    description: 'Hitung dan setel variabel gerak yang hilang agar hasil simulasi lintasan sesuai dengan skenario fisika.',
  },
  {
    id: 'phy_graph',
    subjectId: 'physics',
    subjectName: 'Fisika',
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
    title: 'Periodic Table Master',
    mechanic: 'Berburu Unsur di Peta Periodik',
    topic: 'Golongan, Periode, Blok & Konfigurasi Elektron',
    description: 'Klik langsung posisi unsur yang tepat pada peta tabel periodik berdasarkan petunjuk sifat dan konfigurasinya.',
  },
  {
    id: 'chem_battle',
    subjectId: 'chemistry',
    subjectName: 'Kimia',
    title: 'Atomic Battle',
    mechanic: 'Duel Kartu Sifat Keperiodikan',
    topic: 'Jari-jari Atom, Energi Ionisasi & Keelektronegatifan',
    description: 'Bandingkan kekuatan sifat periodik antar unsur IUPAC secara langsung untuk memenangkan duel kartu atom.',
  },
  {
    id: 'chem_bonding',
    subjectId: 'chemistry',
    subjectName: 'Kimia',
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
    title: 'Quadratic Quest',
    mechanic: 'Eksplorasi Aljabar & Diskriminan',
    topic: 'Diskriminan (D), Titik Puncak & Rumus Vieta',
    description: 'Selesaikan tantangan aljabar persamaan kuadrat mulai dari nilai diskriminan hingga koefisien pembuat akar kembar.',
  },
  {
    id: 'math_parabola',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
    title: 'Parabola Builder',
    mechanic: 'Pencocokan Kurva Kanvas Langsung',
    topic: 'Pengaruh Koefisien a, b, c pada y = ax² + bx + c',
    description: 'Geser koefisien a, b, dan c secara langsung di bidang Kartesius hingga parabolamu tepat berimpit dengan target.',
  },
  {
    id: 'math_roots',
    subjectId: 'mathematics',
    subjectName: 'Matematika',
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
    title: 'Binary Conversion Challenge',
    mechanic: 'Tantangan Konversi Berbatas Waktu',
    topic: 'Desimal (10), Biner (2), Oktal (8) & Heksadesimal (16)',
    description: 'Konversikan bilangan antar basis secara cepat dan tepat untuk membangun kombo skor tertinggi.',
  },
  {
    id: 'battle',
    subjectId: 'informatics',
    subjectName: 'Informatika',
    title: 'Binary Operation Battle',
    mechanic: 'Arena Aritmatika Biner Berlevel',
    topic: 'Penjumlahan, Pengurangan, Perkalian & Pembagian Biner',
    description: 'Taklukkan soal acak operasi aritmatika biner dengan konsep carry dan borrow di bawah tekanan waktu.',
  },
  {
    id: 'builder',
    subjectId: 'informatics',
    subjectName: 'Informatika',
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
    const record = {
      gameId,
      subjectId: meta?.subjectId || 'informatics',
      subjectName: meta?.subjectName || 'Informatika',
      gameTitle: gameTitle || meta?.title || gameId,
      difficulty: diff,
      score,
      accuracy,
      date: getTodayStr(),
    };

    state = {
      ...state,
      xp: state.xp + xpGained,
      bestGameScores: {
        ...state.bestGameScores,
        [gameId]: updatedBest,
      },
      recentRecords: [record, ...state.recentRecords].slice(0, 12),
    };
    toasts.push({ type: 'xp', title: `${record.gameTitle} (${accuracy}% akurat)`, xp: xpGained });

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
