export const NUMERAL_BASES = [
  {
    base: 10,
    name: 'Desimal',
    digitsLabel: '0–9',
    summary: 'Sistem bilangan berbasis 10 yang digunakan manusia sehari-hari. Setiap posisi digit bernilai kelipatan pangkat 10 (10⁰, 10¹, 10², ...).',
    computerRole: 'Format tampilan angka yang ramah bagi manusia pada layar antarmuka, spreadsheet, dan kalkulator.',
  },
  {
    base: 2,
    name: 'Biner',
    digitsLabel: '0 dan 1',
    summary: 'Sistem bilangan berbasis 2 yang hanya menggunakan dua simbol: 0 (MATI/rendah) dan 1 (NYALA/tinggi).',
    computerRole: 'Bahasa dasar seluruh rangkaian digital, transistor CPU, penyimpanan bit, dan komunikasi sinyal listrik komputer.',
  },
  {
    base: 8,
    name: 'Oktal',
    digitsLabel: '0–7',
    summary: 'Sistem bilangan berbasis 8. Satu digit oktal tepat mewakili 3 bit biner (2³ = 8), sehingga ringkas untuk mengelompokkan bit.',
    computerRole: 'Penulisan hak akses berkas (file permissions) di sistem operasi UNIX/Linux seperti chmod 755 atau 644.',
  },
  {
    base: 16,
    name: 'Heksadesimal',
    digitsLabel: '0–9, A–F',
    summary: 'Sistem bilangan berbasis 16. Huruf A–F mewakili nilai 10–15. Satu digit heksadesimal tepat mewakili 4 bit biner (1 nibble).',
    computerRole: 'Penulisan alamat memori RAM, kode warna web RGB (#2563EB), alamat MAC kartu jaringan, dan representasi biner ringkas.',
  },
];

export const COMPUTER_NUMERAL_USES = [
  {
    title: 'Pengkodean Teks (ASCII & Unicode)',
    example: "Huruf 'A' = Desimal 65 = Biner 01000001 = Hex 41",
    detail: 'Setiap karakter yang diketik pada keyboard diubah ke kode angka biner sebelum disimpan atau dikirim.',
  },
  {
    title: 'Kode Warna Layar (RGB Heksadesimal)',
    example: 'Biru EduLab #2563EB → R: 37, G: 99, B: 235',
    detail: 'Dua digit hex mewakili intensitas 0–255 (8 bit) untuk kanal warna Merah, Hijau, dan Biru pada piksel monitor.',
  },
  {
    title: 'Alamat Memori & Jaringan (IPv6 / MAC)',
    example: 'Alamat MAC: 00:1A:2B:3C:4D:5E (48-bit dalam 12 digit hex)',
    detail: 'Heksadesimal meringkas 48 atau 128 bit alamat perangkat keras agar mudah dibaca oleh teknisi.',
  },
  {
    title: 'Izin Berkas Sistem Operasi (Oktal)',
    example: 'chmod 755 → 111 (rwx) · 101 (r-x) · 101 (r-x)',
    detail: 'Tiga digit oktal merepresentasikan izin baca (4), tulis (2), dan eksekusi (1) untuk pemilik, grup, dan publik.',
  },
];

const DIGITS = '0123456789ABCDEF';

export function parseIntegerInBase(rawInput, base) {
  const clean = String(rawInput || '').trim().toUpperCase();
  if (!clean) {
    return { valid: false, error: 'Masukkan bilangan terlebih dahulu.' };
  }
  const allowedPattern =
    base === 2
      ? /^[01]+$/
      : base === 8
      ? /^[0-7]+$/
      : base === 10
      ? /^[0-9]+$/
      : /^[0-9A-F]+$/;

  if (!allowedPattern.test(clean)) {
    const allowedText =
      base === 2 ? '0 dan 1' : base === 8 ? '0 sampai 7' : base === 10 ? '0 sampai 9' : '0–9 dan A–F';
    return { valid: false, error: `Bilangan basis ${base} hanya boleh menggunakan digit ${allowedText}.` };
  }

  const decimal = parseInt(clean, base);
  if (!Number.isSafeInteger(decimal) || decimal > 65535) {
    return { valid: false, error: 'Gunakan nilai antara 0 hingga 65.535 (maksimal 16-bit) agar langkah tetap jelas.' };
  }

  return { valid: true, clean, decimal };
}

export function formatRepeatedDivisionSteps(decimalValue, targetBase) {
  if (decimalValue === 0) {
    return [{ dividend: 0, divisor: targetBase, quotient: 0, remainder: 0, digit: '0' }];
  }
  const steps = [];
  let n = decimalValue;
  while (n > 0) {
    const q = Math.floor(n / targetBase);
    const r = n % targetBase;
    steps.push({
      dividend: n,
      divisor: targetBase,
      quotient: q,
      remainder: r,
      digit: DIGITS[r],
    });
    n = q;
  }
  return steps;
}

export function buildConversionReport(rawInput, fromBase) {
  const parsed = parseIntegerInBase(rawInput, fromBase);
  if (!parsed.valid) return { valid: false, error: parsed.error };

  const { clean, decimal } = parsed;
  const digits = clean.split('');
  const len = digits.length;

  const placeValues = digits.map((ch, idx) => {
    const power = len - 1 - idx;
    const digitVal = parseInt(ch, fromBase);
    const weight = Math.pow(fromBase, power);
    return {
      digit: ch,
      digitVal,
      power,
      weight,
      contribution: digitVal * weight,
    };
  });

  const conversions = {
    10: decimal.toString(10),
    2: decimal.toString(2),
    8: decimal.toString(8),
    16: decimal.toString(16).toUpperCase(),
  };

  const divisionSteps = {
    2: formatRepeatedDivisionSteps(decimal, 2),
    8: formatRepeatedDivisionSteps(decimal, 8),
    16: formatRepeatedDivisionSteps(decimal, 16),
  };

  return {
    valid: true,
    clean,
    fromBase,
    decimal,
    placeValues,
    conversions,
    divisionSteps,
  };
}

// =========================================================
// OPERASI ARITMATIKA BINER (AKURAT + STEP-BY-STEP)
// =========================================================

export function validateBinaryInput(str) {
  const clean = String(str || '').trim();
  if (!clean) return { valid: false, error: 'Masukkan bilangan biner (0 dan 1).' };
  if (!/^[01]+$/.test(clean)) return { valid: false, error: 'Bilangan biner hanya boleh berisi angka 0 dan 1.' };
  if (clean.length > 12) return { valid: false, error: 'Maksimal 12 bit agar simulasi langkah tetap terbaca rapi.' };
  return { valid: true, clean };
}

export function computeBinaryOperation(rawA, rawB, op) {
  const va = validateBinaryInput(rawA);
  if (!va.valid) return { valid: false, error: `Bilangan A: ${va.error}` };
  const vb = validateBinaryInput(rawB);
  if (!vb.valid) return { valid: false, error: `Bilangan B: ${vb.error}` };

  const decA = parseInt(va.clean, 2);
  const decB = parseInt(vb.clean, 2);

  if (op === '+') {
    const maxLen = Math.max(va.clean.length, vb.clean.length);
    const padA = va.clean.padStart(maxLen, '0');
    const padB = vb.clean.padStart(maxLen, '0');
    const steps = [];
    let carry = 0;
    const resultBits = [];

    for (let i = maxLen - 1; i >= 0; i--) {
      const bitA = Number(padA[i]);
      const bitB = Number(padB[i]);
      const sum = bitA + bitB + carry;
      const resBit = sum % 2;
      const nextCarry = sum >= 2 ? 1 : 0;
      const posFromRight = maxLen - 1 - i;

      steps.push({
        stepIndex: posFromRight + 1,
        colPos: posFromRight,
        bitA,
        bitB,
        carryIn: carry,
        carryOut: nextCarry,
        resultBit: resBit,
        note: `${bitA} + ${bitB} + carry(${carry}) = ${sum} → tulis ${resBit}, carry ${nextCarry}`,
      });
      resultBits.unshift(resBit);
      carry = nextCarry;
    }

    if (carry > 0) {
      resultBits.unshift(carry);
    }

    const resultBin = (decA + decB).toString(2);
    return {
      valid: true,
      op,
      opSymbol: '+',
      binA: va.clean,
      binB: vb.clean,
      padA,
      padB,
      decA,
      decB,
      decResult: decA + decB,
      resultBin,
      carryRow: carry > 0 ? [carry, ...steps.map((s) => s.carryIn).reverse()] : steps.map((s) => s.carryIn).reverse(),
      steps,
    };
  }

  if (op === '-') {
    const isNegative = decA < decB;
    const topStr = isNegative ? vb.clean : va.clean;
    const botStr = isNegative ? va.clean : vb.clean;
    const maxLen = Math.max(topStr.length, botStr.length);
    const padTop = topStr.padStart(maxLen, '0');
    const padBot = botStr.padStart(maxLen, '0');
    const steps = [];
    let borrow = 0;
    const resultBits = [];

    for (let i = maxLen - 1; i >= 0; i--) {
      const bitTop = Number(padTop[i]);
      const bitBot = Number(padBot[i]);
      const effectiveTop = bitTop - borrow;
      let nextBorrow = 0;
      let diff = effectiveTop - bitBot;
      if (diff < 0) {
        diff += 2;
        nextBorrow = 1;
      }
      const posFromRight = maxLen - 1 - i;
      steps.push({
        stepIndex: posFromRight + 1,
        colPos: posFromRight,
        bitA: bitTop,
        bitB: bitBot,
        borrowIn: borrow,
        borrowOut: nextBorrow,
        resultBit: diff,
        note:
          nextBorrow === 1
            ? `${bitTop} − borrow(${borrow}) − ${bitBot} meminjam 2 (2¹) dari kiri → hasil ${diff}, borrow ${nextBorrow}`
            : `${bitTop} − borrow(${borrow}) − ${bitBot} = ${diff}, tanpa borrow`,
      });
      resultBits.unshift(diff);
      borrow = nextBorrow;
    }

    const absDiff = Math.abs(decA - decB);
    const resultBin = (isNegative ? '-' : '') + absDiff.toString(2);
    return {
      valid: true,
      op,
      opSymbol: '−',
      binA: va.clean,
      binB: vb.clean,
      padA: padTop,
      padB: padBot,
      swappedNegative: isNegative,
      decA,
      decB,
      decResult: decA - decB,
      resultBin,
      steps,
    };
  }

  if (op === '*') {
    const partialRows = [];
    const steps = [];
    for (let i = vb.clean.length - 1; i >= 0; i--) {
      const shift = vb.clean.length - 1 - i;
      const bit = Number(vb.clean[i]);
      const rawProd = bit === 1 ? va.clean : '0'.repeat(va.clean.length);
      const shifted = rawProd + '0'.repeat(shift);
      partialRows.push({
        bit,
        shift,
        value: shifted,
      });
      steps.push({
        stepIndex: shift + 1,
        note:
          bit === 1
            ? `Bit B ke-${shift} adalah 1 → salin ${va.clean} lalu geser ${shift} bit ke kiri (${shifted})`
            : `Bit B ke-${shift} adalah 0 → hasil parsial bernilai ${shifted}`,
      });
    }
    const decResult = decA * decB;
    return {
      valid: true,
      op,
      opSymbol: '×',
      binA: va.clean,
      binB: vb.clean,
      decA,
      decB,
      decResult,
      resultBin: decResult.toString(2),
      partialRows,
      steps,
    };
  }

  if (op === '/') {
    if (decB === 0) {
      return { valid: false, error: 'Pembagian biner dengan 0 tidak terdefinisi.' };
    }
    const q = Math.floor(decA / decB);
    const r = decA % decB;
    const steps = [];
    let currentRem = 0;
    let quotientStr = '';

    for (let i = 0; i < va.clean.length; i++) {
      currentRem = (currentRem << 1) | Number(va.clean[i]);
      if (currentRem >= decB) {
        const before = currentRem.toString(2);
        currentRem -= decB;
        quotientStr += '1';
        steps.push({
          stepIndex: i + 1,
          note: `Turunkan bit ke-${i + 1} (${va.clean[i]}): nilai parsial ${before} ≥ ${vb.clean} → hasil bagi 1, sisa ${currentRem.toString(2)}`,
        });
      } else {
        quotientStr += '0';
        steps.push({
          stepIndex: i + 1,
          note: `Turunkan bit ke-${i + 1} (${va.clean[i]}): nilai parsial ${currentRem.toString(2)} < ${vb.clean} → hasil bagi 0`,
        });
      }
    }

    return {
      valid: true,
      op,
      opSymbol: '÷',
      binA: va.clean,
      binB: vb.clean,
      decA,
      decB,
      decResult: q,
      decRemainder: r,
      resultBin: q.toString(2),
      remainderBin: r.toString(2),
      steps,
    };
  }

  return { valid: false, error: 'Operasi tidak dikenal.' };
}

export const BINARY_PRACTICE_BANK = [
  { level: 'Dasar', a: '101', b: '11', op: '+', answer: '1000', hint: '5 + 3 = 8 dalam desimal. Perhatikan carry pada setiap kolom 1 + 1 = 10₂.' },
  { level: 'Dasar', a: '1101', b: '101', op: '+', answer: '10010', hint: '13 + 5 = 18₁₀ = 10010₂.' },
  { level: 'Dasar', a: '1010', b: '11', op: '-', answer: '111', hint: '10 − 3 = 7₁₀ = 111₂ (membutuhkan borrow dari kolom bernilai 2).' },
  { level: 'Menengah', a: '1100', b: '101', op: '-', answer: '111', hint: '12 − 5 = 7₁₀ = 111₂.' },
  { level: 'Menengah', a: '101', b: '11', op: '*', answer: '1111', hint: '5 × 3 = 15₁₀ = 1111₂ (jumlahkan 101 + 1010).' },
  { level: 'Menengah', a: '1101', b: '1011', op: '+', answer: '11000', hint: '13 + 11 = 24₁₀ = 11000₂.' },
  { level: 'Lanjut', a: '1100', b: '11', op: '/', answer: '100', hint: '12 ÷ 3 = 4₁₀ = 100₂ tanpa sisa.' },
  { level: 'Lanjut', a: '111', b: '101', op: '*', answer: '100011', hint: '7 × 5 = 35₁₀ = 100011₂.' },
  { level: 'Lanjut', a: '10110', b: '1101', op: '-', answer: '1001', hint: '22 − 13 = 9₁₀ = 1001₂.' },
];

// =========================================================
// MATERI & DIAGRAM SISTEM KOMPUTER
// =========================================================

export const COMPUTER_SYSTEM_COMPONENTS = [
  {
    id: 'input-dev',
    name: 'Perangkat Input',
    pillar: 'Hardware',
    iposStage: 'Input',
    shortDesc: 'Mengubah aksi fisik pengguna/lingkungan menjadi sinyal digital biner.',
    detail: 'Perangkat masukan bertugas menangkap data mentah atau perintah dari dunia luar lalu menerjemahkannya ke kode biner agar dapat diproses oleh CPU.',
    examples: 'Keyboard, Mouse, Mikrofon, Scanner, Webcam, Touchpad, Sensor suhu.',
  },
  {
    id: 'cpu-cu',
    name: 'CPU — Control Unit (CU)',
    pillar: 'Hardware',
    iposStage: 'Process',
    shortDesc: 'Pengatur lalu lintas instruksi dan sinyal kendali antar-komponen.',
    detail: 'Control Unit mengambil (fetch) instruksi dari RAM, menerjemahkan kode perintah (decode), dan mengarahkan ALU serta memori kapan harus membaca atau menulis data.',
    examples: 'Bagian pengendali utama pada prosesor Intel Core, AMD Ryzen, atau Apple Silicon.',
  },
  {
    id: 'cpu-alu',
    name: 'CPU — Arithmetic Logic Unit (ALU)',
    pillar: 'Hardware',
    iposStage: 'Process',
    shortDesc: 'Pelaksana seluruh perhitungan aritmetika dan operasi logika biner.',
    detail: 'ALU mengeksekusi penjumlahan, pengurangan, perkalian, pembagian biner serta perbandingan logika (AND, OR, NOT, lebih besar/kecil) terhadap data dari register.',
    examples: 'Penjumlahan piksel grafis, kalkulasi rumus spreadsheet, evaluasi syarat if-else.',
  },
  {
    id: 'cpu-reg',
    name: 'CPU — Register',
    pillar: 'Hardware',
    iposStage: 'Process',
    shortDesc: 'Memori super cepat berkapasitas kecil di dalam inti prosesor.',
    detail: 'Menyimpan sementara instruksi yang sedang aktif (Instruction Register), alamat instruksi berikutnya (Program Counter), dan operan hasil hitung ALU (Accumulator).',
    examples: 'Register 64-bit (RAX, PC/RIP) yang diakses dalam hitungan satu siklus clock (< 1 nanodetik).',
  },
  {
    id: 'ram',
    name: 'RAM (Random Access Memory)',
    pillar: 'Hardware',
    iposStage: 'Storage (Primer)',
    shortDesc: 'Memori kerja utama bersifat volatile (isi hilang saat listrik mati).',
    detail: 'RAM menyimpan sistem operasi, program, dan data yang sedang dijalankan agar CPU dapat membacanya jauh lebih cepat dibandingkan membaca langsung dari SSD/HDD.',
    examples: 'Modul DDR4 / DDR5 8 GB atau 16 GB pada laptop dan PC.',
  },
  {
    id: 'rom',
    name: 'ROM (Read-Only Memory)',
    pillar: 'Hardware',
    iposStage: 'Storage (Firmware)',
    shortDesc: 'Memori non-volatile berisi instruksi awal saat komputer dinyalakan.',
    detail: 'Menyimpan firmware permanen (BIOS/UEFI) yang memeriksa perangkat keras (POST) dan memuat sistem operasi dari penyimpanan ke RAM saat tombol daya ditekan.',
    examples: 'Chip BIOS/UEFI pada motherboard, firmware perangkat tertanam.',
  },
  {
    id: 'storage',
    name: 'Penyimpanan Sekunder (SSD/HDD)',
    pillar: 'Hardware',
    iposStage: 'Storage (Sekunder)',
    shortDesc: 'Menyimpan berkas dan aplikasi secara permanen (non-volatile).',
    detail: 'Berbeda dari RAM, data di SSD atau hard disk tetap tersimpan meskipun komputer dimatikan. Berkapasitas besar (ratusan GB hingga TB) untuk menyimpan dokumen, foto, dan aplikasi.',
    examples: 'NVMe SSD, SATA SSD, Hard Disk Drive (HDD), Flashdisk.',
  },
  {
    id: 'output-dev',
    name: 'Perangkat Output',
    pillar: 'Hardware',
    iposStage: 'Output',
    shortDesc: 'Menyajikan hasil pemrosesan komputer ke bentuk yang dipahami manusia.',
    detail: 'Mengubah data biner hasil pemrosesan CPU menjadi tampilan visual, suara, cetakan fisik, atau gerakan aktuator mekanik.',
    examples: 'Monitor LCD/OLED, Printer, Speaker, Proyektor, Lampu indikator.',
  },
  {
    id: 'software',
    name: 'Software (Perangkat Lunak)',
    pillar: 'Software',
    iposStage: 'Pengendali Instruksi',
    shortDesc: 'Kumpulan program dan instruksi digital yang mengatur cara kerja hardware.',
    detail: 'Terdiri atas Sistem Operasi (mengelola memori, CPU, dan berkas) serta Perangkat Lunak Aplikasi (membantu tugas spesifik pengguna). Tanpa software, perangkat keras tidak dapat bekerja.',
    examples: 'Windows, Linux, macOS, Android, peramban web, pengolah kata, dan EduLab Interactive.',
  },
  {
    id: 'brainware',
    name: 'Brainware (Pengguna)',
    pillar: 'Brainware',
    iposStage: 'Inisiator & Evaluator',
    shortDesc: 'Manusia yang mengoperasikan, memprogram, dan memelihara sistem komputer.',
    detail: 'Brainware menentukan tujuan komputasi, memberikan masukan, merancang algoritma/perangkat lunak, serta menafsirkan keluaran komputer secara bijak dan etis.',
    examples: 'Siswa/pengguna akhir, Programmer (Software Engineer), Administrator Jaringan, Analis Data.',
  },
];

export const CPU_CYCLE_STEPS = [
  {
    stage: '1. FETCH (Ambil Instruksi)',
    pc: '0x04',
    ir: 'ADD R1, R2',
    acc: '0000 0000',
    ramNote: 'Alamat 0x04 dibaca → instruksi dikirim melalui bus data ke CPU.',
    romNote: 'ROM BIOS telah memetakan ruang alamat sistem saat booting.',
    summary: 'Program Counter (PC) menunjuk ke alamat memori 0x04 di RAM. Control Unit mengambil instruksi "ADD R1, R2" dan menyimpannya ke Instruction Register (IR).',
  },
  {
    stage: '2. DECODE (Terjemahkan)',
    pc: '0x05',
    ir: 'ADD R1 (6) + R2 (9)',
    acc: '0000 0000',
    ramNote: 'Data operan (6 dan 9) disiapkan dari alamat memori RAM ke register R1 dan R2.',
    romNote: 'Tabel dekode opcode internal mengenali instruksi penjumlahan biner.',
    summary: 'Control Unit menerjemahkan kode biner instruksi pada IR dan memerintahkan pengambilan nilai 6 (0110₂) serta 9 (1001₂), sementara PC bertambah ke 0x05.',
  },
  {
    stage: '3. EXECUTE (Eksekusi ALU)',
    pc: '0x05',
    ir: 'ADD 0110 + 1001',
    acc: '0000 1111 (15)',
    ramNote: 'Bus memori siaga menunggu hasil perhitungan selesai dari inti CPU.',
    romNote: 'Firmware sistem siaga tanpa interupsi.',
    summary: 'ALU menjalankan penjumlahan biner 0110₂ + 1001₂ = 1111₂ (15₁₀) dan menyimpan hasilnya sementara ke Register Akumulator.',
  },
  {
    stage: '4. STORE & OUTPUT (Simpan/Tampilkan)',
    pc: '0x05',
    ir: 'OUT ACC → 15',
    acc: '0000 1111 (15)',
    ramNote: 'Hasil 15 (0000 1111₂) ditulis kembali ke alamat hasil RAM untuk ditampilkan ke layar.',
    romNote: 'Siklus siap mengulang ke alamat instruksi berikutnya (0x05).',
    summary: 'Nilai 15 dikirim dari Akumulator ke RAM / buffer perangkat Output sehingga layar menampilkan hasil perhitungan.',
  },
];

// =========================================================
// GENERATOR GAME 1: BINARY CONVERSION CHALLENGE
// =========================================================

export function generateConversionQuestion(difficulty = 'easy') {
  const norm = difficulty === 'mudah' ? 'easy' : difficulty === 'menengah' ? 'medium' : difficulty === 'sulit' ? 'hard' : difficulty;
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pairsByDiff = {
    easy: [
      [10, 2],
      [2, 10],
    ],
    medium: [
      [10, 2],
      [2, 10],
      [10, 8],
      [8, 10],
      [10, 16],
      [16, 10],
    ],
    hard: [
      [2, 16],
      [16, 2],
      [8, 2],
      [2, 8],
      [16, 8],
      [8, 16],
      [10, 16],
    ],
  };
  const rangeByDiff = {
    easy: [2, 31],
    medium: [16, 127],
    hard: [32, 255],
  };

  const pairs = pairsByDiff[norm] || pairsByDiff.easy;
  const [minVal, maxVal] = rangeByDiff[norm] || rangeByDiff.easy;
  const [fromBase, toBase] = pairs[randInt(0, pairs.length - 1)];
  const val = randInt(minVal, maxVal);

  const baseName = { 2: 'Biner', 8: 'Oktal', 10: 'Desimal', 16: 'Heksadesimal' };
  const promptValue = val.toString(fromBase).toUpperCase();
  const answer = val.toString(toBase).toUpperCase();

  // Buat 3 pengecoh realistis
  const distractors = new Set();
  const offsets = [-4, -3, -2, -1, 1, 2, 3, 4, 8, -8];
  let guard = 0;
  while (distractors.size < 3 && guard < 40) {
    guard += 1;
    const candidateVal = Math.max(1, val + offsets[randInt(0, offsets.length - 1)]);
    const candStr = candidateVal.toString(toBase).toUpperCase();
    if (candStr !== answer) distractors.add(candStr);
  }
  while (distractors.size < 3) {
    distractors.add((val + distractors.size + 11).toString(toBase).toUpperCase());
  }

  const options = [answer, ...Array.from(distractors)].sort(() => Math.random() - 0.5);
  const explanation = `Nilai ${promptValue} (${baseName[fromBase]}) setara dengan ${val} dalam desimal, yang jika diubah ke ${baseName[toBase]} (basis ${toBase}) menghasilkan ${answer}.`;

  return {
    fromBase,
    toBase,
    fromName: baseName[fromBase],
    toName: baseName[toBase],
    promptValue,
    decimalValue: val,
    answer,
    options,
    explanation,
  };
}

// =========================================================
// GENERATOR GAME 2: BINARY OPERATION BATTLE
// =========================================================

export function generateBinaryBattleQuestion(level = 1) {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const ops = level === 1 ? ['+', '-'] : level === 2 ? ['+', '-', '*'] : ['+', '-', '*', '/'];
  const op = ops[randInt(0, ops.length - 1)];

  let a = 0;
  let b = 0;
  if (op === '+') {
    const maxN = level === 1 ? 15 : level === 2 ? 31 : 63;
    a = randInt(3, maxN);
    b = randInt(2, maxN);
  } else if (op === '-') {
    const maxN = level === 1 ? 15 : level === 2 ? 31 : 63;
    b = randInt(2, Math.floor(maxN / 2));
    a = randInt(b + 1, maxN);
  } else if (op === '*') {
    const maxA = level === 1 ? 7 : level === 2 ? 12 : 15;
    const maxB = level === 1 ? 5 : level === 2 ? 7 : 11;
    a = randInt(2, maxA);
    b = randInt(2, maxB);
  } else {
    const divisor = randInt(2, level === 1 ? 5 : 9);
    const quotient = randInt(2, level === 1 ? 6 : 12);
    b = divisor;
    a = divisor * quotient; // pembagian bulat agar jelas & tepat
  }

  const binA = a.toString(2);
  const binB = b.toString(2);
  const calc = computeBinaryOperation(binA, binB, op);
  const answer = calc.resultBin;
  const decResult = calc.decResult;

  const distractors = new Set();
  const offsets = [-3, -2, -1, 1, 2, 3, 4];
  let guard = 0;
  while (distractors.size < 3 && guard < 40) {
    guard += 1;
    const cand = Math.max(1, decResult + offsets[randInt(0, offsets.length - 1)]);
    const candBin = cand.toString(2);
    if (candBin !== answer) distractors.add(candBin);
  }
  while (distractors.size < 3) {
    distractors.add((decResult + distractors.size + 5).toString(2));
  }

  const options = [answer, ...Array.from(distractors)].sort(() => Math.random() - 0.5);
  const opLabel = op === '*' ? '×' : op === '/' ? '÷' : op === '-' ? '−' : '+';
  const explanation = `${binA}₂ (${a}) ${opLabel} ${binB}₂ (${b}) = ${decResult}₁₀ = ${answer}₂.`;

  return {
    binA,
    binB,
    decA: a,
    decB: b,
    op,
    opLabel,
    answer,
    options,
    explanation,
  };
}

// =========================================================
// DATA GAME 3: BUILD YOUR COMPUTER
// =========================================================

export const BUILD_COMPUTER_ITEMS = [
  { id: 'keyboard', name: 'Keyboard & Mouse', pillar: 'Hardware', ipos: 'Input', clue: 'Memasukkan karakter dan perintah klik dari pengguna.' },
  { id: 'cpu', name: 'Prosesor (CPU: ALU & CU)', pillar: 'Hardware', ipos: 'Process', clue: 'Menjalankan instruksi program dan kalkulasi biner.' },
  { id: 'ram', name: 'Memori RAM', pillar: 'Hardware', ipos: 'Storage', clue: 'Menyimpan data sementara program yang sedang berjalan.' },
  { id: 'ssd', name: 'SSD / Hard Disk', pillar: 'Hardware', ipos: 'Storage', clue: 'Menyimpan berkas dan sistem operasi secara permanen.' },
  { id: 'monitor', name: 'Monitor & Speaker', pillar: 'Hardware', ipos: 'Output', clue: 'Menampilkan hasil pengolahan visual dan audio.' },
  { id: 'os', name: 'Sistem Operasi (Linux/Windows)', pillar: 'Software', ipos: 'Process', clue: 'Mengelola sumber daya perangkat keras dan menjembatani aplikasi.' },
  { id: 'browser', name: 'Aplikasi Pengolah Kata / Browser', pillar: 'Software', ipos: 'Process', clue: 'Perangkat lunak aplikasi untuk menyelesaikan tugas pengguna.' },
  { id: 'programmer', name: 'Programmer / Pengguna', pillar: 'Brainware', ipos: 'Input', clue: 'Manusia yang mengoperasikan komputer dan menulis algoritma.' },
  { id: 'rom', name: 'ROM / Firmware BIOS', pillar: 'Hardware', ipos: 'Storage', clue: 'Memori non-volatile berisi instruksi awal saat komputer menyala.' },
  { id: 'sysadmin', name: 'Administrator Jaringan', pillar: 'Brainware', ipos: 'Process', clue: 'Tenaga ahli manusia yang mengelola keamanan dan jaringan komputer.' },
];

export const IPOS_PIPELINE_STAGES = [
  { id: 'Input', title: '1. INPUT', desc: 'Menerima data mentah dari keyboard, mouse, atau sensor.' },
  { id: 'Process', title: '2. PROCESS', desc: 'CPU (CU & ALU) mengolah instruksi dan data di RAM.' },
  { id: 'Output', title: '3. OUTPUT', desc: 'Menampilkan hasil informasi ke monitor, speaker, atau printer.' },
  { id: 'Storage', title: '4. STORAGE', desc: 'Menyimpan hasil maupun berkas program ke SSD/HDD atau RAM.' },
];
