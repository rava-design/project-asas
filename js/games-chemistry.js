import { addGamificationEvent } from './gamification.js';
import { PERIODIC_ELEMENTS, getElementGroupLabel } from './periodic-data.js';
import { escapeHtml, iconHtml } from './shared.js';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// =========================================================
// GAME 1 KIMIA: PERIODIC TABLE MASTER (Klik Posisi Unsur di Peta)
// =========================================================
function buildPeriodicQuestion(el, difficulty) {
  const groupLabel = getElementGroupLabel(el);
  const shellsStr = el.shells.join(' · ');

  if (difficulty === 'easy') {
    const templates = [
      `Temukan unsur dengan nomor atom Z = ${el.atomicNumber} pada Golongan ${groupLabel} dan Periode ${el.period}!`,
      `Klik unsur bernama ${el.name} (${el.category}) dengan konfigurasi kulit Bohr ${shellsStr}.`,
      `Cari unsur pada Periode ${el.period}, Blok ${el.block}, dengan ${el.valenceElectrons} elektron valensi dan massa atom ${el.atomicMass}.`,
    ];
    return {
      target: el,
      clue: templates[Math.floor(Math.random() * templates.length)],
      explanation: `${el.name} (${el.symbol}, Z = ${el.atomicNumber}) berada di Golongan ${groupLabel}, Periode ${el.period}, Blok ${el.block}, dengan konfigurasi kulit ${shellsStr}.`,
    };
  }

  if (difficulty === 'medium') {
    const templates = [
      `Klik kotak unsur yang memiliki konfigurasi kulit Bohr (${shellsStr}) dan termasuk kategori ${el.category}.`,
      `Temukan unsur pada Periode ${el.period}, Golongan ${groupLabel} yang memiliki konfigurasi elektron ${el.electronConfig}.`,
      `Unsur berwujud ${el.phase} ini berada di Blok ${el.block} Periode ${el.period} dengan ${el.valenceElectrons} elektron valensi (Z = ${el.atomicNumber}).`,
    ];
    return {
      target: el,
      clue: templates[Math.floor(Math.random() * templates.length)],
      explanation: `Konfigurasi ${el.electronConfig} (${shellsStr}) menunjukkan ${el.shells.length} kulit (Periode ${el.period}) dan ${el.valenceElectrons} elektron valensi → unsur ${el.name} (${el.symbol}).`,
    };
  }

  // Hard: petunjuk berbasis sifat periodik & konfigurasi tanpa nomor atom/nama
  const templates = [
    `Mode Hard: Unsur dengan konfigurasi elektron ${el.electronConfig}, termasuk ${el.category}, memiliki energi ionisasi ${
      el.ionizationEnergyKj ? `${el.ionizationEnergyKj} kJ/mol` : 'tinggi'
    }${el.electronegativity ? ` dan keelektronegatifan ${el.electronegativity}` : ''}. Di manakah posisinya?`,
    `Mode Hard: Berada pada Blok ${el.block}, memiliki ${el.shells.length} kulit elektron dengan ${el.valenceElectrons} elektron pada kulit terluar, dan massa atom relatif sekitar ${el.atomicMass}. Klik kotaknya!`,
    `Mode Hard: Konfigurasi kulit Bohr (${shellsStr}), kategori ${el.category}, wujud ${el.phase} pada 25 °C. Temukan posisi unsur ini di peta periodik!`,
  ];
  return {
    target: el,
    clue: templates[Math.floor(Math.random() * templates.length)],
    explanation: `Berdasarkan jumlah kulit (${el.shells.length} → Periode ${el.period}) dan konfigurasi ${el.electronConfig}, unsur tersebut adalah ${el.name} (${el.symbol}, Z = ${el.atomicNumber}) di Golongan ${groupLabel}.`,
  };
}

export function mountPeriodicMasterGame(hostEl, onInteract) {
  let difficulty = 'medium'; // 'easy' | 'medium' | 'hard'
  const TOTAL_ROUNDS = 8;
  let questions = [];
  let roundIdx = 0;
  let pickedZ = null;
  let answered = false;
  let score = 0;
  let correctCount = 0;
  let combo = 0;
  let finished = false;

  function getPoolElements() {
    if (difficulty === 'easy') {
      // Periode 1–4 (Z 1..36)
      return PERIODIC_ELEMENTS.filter((e) => e.period <= 4 && e.gridRow <= 4);
    }
    if (difficulty === 'medium') {
      // Periode 1–5 (Z 1..54)
      return PERIODIC_ELEMENTS.filter((e) => e.period <= 5 && e.gridRow <= 5);
    }
    // Hard: Periode 1–6 main & transition (gridRow <= 6, tanpa f-block terpisah agar muat rapi & presisi)
    return PERIODIC_ELEMENTS.filter((e) => e.gridRow <= 6);
  }

  function startGame() {
    const pool = getPoolElements();
    const chosen = shuffleArray(pool).slice(0, TOTAL_ROUNDS);
    questions = chosen.map((el) => buildPeriodicQuestion(el, difficulty));
    roundIdx = 0;
    pickedZ = null;
    answered = false;
    score = 0;
    correctCount = 0;
    combo = 0;
    finished = false;
    render();
  }

  function pickCell(z) {
    if (answered || finished) return;
    onInteract();
    pickedZ = z;
    answered = true;
    const q = questions[roundIdx];
    if (z === q.target.atomicNumber) {
      correctCount += 1;
      combo += 1;
      const base = difficulty === 'hard' ? 85 : difficulty === 'medium' ? 65 : 50;
      score += base + (combo - 1) * 10;
    } else {
      combo = 0;
    }
    render();
  }

  function nextRound() {
    roundIdx += 1;
    if (roundIdx >= questions.length) {
      finished = true;
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'chem_periodic',
        gameTitle: 'Periodic Table Master',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    pickedZ = null;
    answered = false;
    render();
  }

  function render() {
    if (finished) {
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Perburuan Unsur Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Periodic Table Master</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Luar biasa! Peta golongan, periode, dan blok unsur sudah kamu kuasai.' : 'Terus berlatih membaca konfigurasi kulit Bohr untuk menentukan periode (jumlah kulit) dan golongan (elektron valensi).'}
              </p>
            </div>
            <button type="button" id="chem-g1-replay" class="btn btn-sm" style="background:#d97706;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}% (${correctCount}/${TOTAL_ROUNDS})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Ronde</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${TOTAL_ROUNDS}/${TOTAL_ROUNDS}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#chem-g1-replay')?.addEventListener('click', startGame);
      return;
    }

    const q = questions[roundIdx];
    const pool = getPoolElements();
    const maxRow = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : 6;
    const isCorrect = pickedZ === q.target.atomicNumber;
    const hideSymbols = difficulty === 'hard';

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Game 1 Kimia · Peta Tabel Periodik</p>
            <h3 style="font-size:17px;font-weight:700;">Periodic Table Master</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-cg1-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Ronde ${roundIdx + 1}/${TOTAL_ROUNDS} · Periode 1–${maxRow}</span>
          <div style="display:flex;gap:12px;">
            <span style="color:var(--amber-text);">Skor: ${score}</span>
            <span style="color:var(--emerald-text);">Kombo: ${combo}×</span>
          </div>
        </div>

        <div class="subcard" style="padding:13px 15px;border-color:var(--amber-border);background:var(--amber-soft);">
          <p style="font-size:11.5px;font-weight:700;color:var(--amber-text);">Petunjuk Target Unsur:</p>
          <p style="margin-top:3px;font-size:13.5px;font-weight:600;line-height:1.5;color:var(--text-primary);">${escapeHtml(q.clue)}</p>
        </div>

        <div class="ptable-scroll" style="margin-top:0;">
          <div class="mini-ptable-grid" role="grid" aria-label="Peta pilih unsur periodik">
            <div class="ptable-group-hdr">P\\G</div>
            ${Array.from({ length: 18 }, (_, i) => `<div class="ptable-group-hdr">${i + 1}</div>`).join('')}
            ${Array.from({ length: maxRow }, (_, r) => `<div class="ptable-period-hdr" style="grid-column:1;grid-row:${r + 2};">${r + 1}</div>`).join('')}
            ${pool
              .map((el) => {
                const isTarget = answered && el.atomicNumber === q.target.atomicNumber;
                const isWrongPick = answered && el.atomicNumber === pickedZ && !isTarget;
                const showSym = !hideSymbols || isTarget || isWrongPick;
                return `
                  <button
                    type="button"
                    data-cg1-z="${el.atomicNumber}"
                    class="mini-ptable-cell cat-${el.categoryId} ${isTarget ? 'is-target-hit' : ''} ${isWrongPick ? 'is-target-miss' : ''}"
                    style="grid-column:${el.gridCol + 1};grid-row:${el.gridRow + 1};"
                    ${answered ? 'disabled' : ''}
                    title="Golongan ${el.group}, Periode ${el.period}"
                  >
                    <span class="font-mono" style="font-size:8.5px;opacity:0.75;">${
                      difficulty === 'hard' && !answered ? `P${el.period}` : el.atomicNumber
                    }</span>
                    <span style="font-size:12px;font-weight:700;line-height:1.1;">${
                      showSym ? escapeHtml(el.symbol) : '?'
                    }</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        ${
          answered
            ? `
          <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">${
              isCorrect
                ? `Tepat Sekali! Kamu menemukan ${escapeHtml(q.target.name)} (${escapeHtml(q.target.symbol)}).`
                : `Kurang Tepat — Posisi sebenarnya adalah ${escapeHtml(q.target.name)} (${escapeHtml(q.target.symbol)}, Z = ${q.target.atomicNumber}).`
            }</p>
            <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(q.explanation)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="chem-g1-next" class="btn btn-sm" style="background:#d97706;color:#fff;">
              <span>${roundIdx + 1 < TOTAL_ROUNDS ? 'Unsur Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-cg1-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-cg1-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-cg1-z]').forEach((btn) => {
      btn.addEventListener('click', () => pickCell(Number(btn.getAttribute('data-cg1-z'))));
    });

    hostEl.querySelector('#chem-g1-next')?.addEventListener('click', nextRound);
  }

  startGame();
  return () => {};
}

// =========================================================
// GAME 2 KIMIA: ATOMIC BATTLE (Duel Sifat Keperiodikan IUPAC)
// =========================================================
const BATTLE_ATTRIBUTES = [
  {
    key: 'atomicRadiusPm',
    label: 'Jari-Jari Atom Terbesar',
    unit: 'pm',
    mode: 'max',
    rule: 'Dalam satu golongan (atas → bawah) jari-jari atom membesar karena jumlah kulit bertambah; dalam satu periode (kanan → kiri) jari-jari membesar karena tarikan inti melemah.',
  },
  {
    key: 'ionizationEnergyKj',
    label: 'Energi Ionisasi Pertama Tertinggi',
    unit: 'kJ/mol',
    mode: 'max',
    rule: 'Energi ionisasi meningkat dari kiri → kanan dalam satu periode dan dari bawah → atas dalam satu golongan karena elektron valensi makin kuat terikat ke inti.',
  },
  {
    key: 'electronegativity',
    label: 'Keelektronegatifan (Pauling) Terkuat',
    unit: 'Skala Pauling',
    mode: 'max',
    rule: 'Keelektronegatifan meningkat menuju pojok kanan atas tabel periodik (puncak tertinggi di Halogen: F = 3,98) kecuali gas mulia.',
  },
  {
    key: 'atomicRadiusPm',
    label: 'Jari-Jari Atom Terkecil',
    unit: 'pm',
    mode: 'min',
    rule: 'Unsur di bagian kanan atas tabel periodik memiliki jumlah kulit sedikit dan muatan inti efektif besar sehingga jari-jari atomnya paling kecil.',
  },
];

function generateAtomicBattleRound(difficulty) {
  const attr = BATTLE_ATTRIBUTES[Math.floor(Math.random() * BATTLE_ATTRIBUTES.length)];
  const maxZ = difficulty === 'easy' ? 20 : difficulty === 'medium' ? 36 : 54;
  const candidates = PERIODIC_ELEMENTS.filter(
    (e) => e.atomicNumber <= maxZ && typeof e[attr.key] === 'number' && e[attr.key] > 0
  );

  const count = difficulty === 'hard' ? 3 : 2;
  let picked = [];
  for (let tries = 0; tries < 60; tries++) {
    const sample = shuffleArray(candidates).slice(0, count);
    const vals = sample.map((s) => s[attr.key]);
    const uniqueVals = new Set(vals);
    if (uniqueVals.size !== count) continue;

    if (difficulty === 'easy') {
      // Pada mode Easy, utamakan elemen seperiode atau segolongan agar polanya jelas
      const samePeriod = sample[0].period === sample[1].period;
      const sameGroup = sample[0].group === sample[1].group;
      if (!samePeriod && !sameGroup && tries < 40) continue;
    }
    picked = sample;
    break;
  }
  if (picked.length < count) {
    picked = shuffleArray(candidates).slice(0, count);
  }

  const sorted = [...picked].sort((a, b) =>
    attr.mode === 'max' ? b[attr.key] - a[attr.key] : a[attr.key] - b[attr.key]
  );

  return {
    attr,
    cards: picked,
    expectedOrder: sorted.map((c) => c.atomicNumber),
    winner: sorted[0],
  };
}

export function mountAtomicBattleGame(hostEl, onInteract) {
  let difficulty = 'medium';
  const TOTAL_ROUNDS = 7;
  let round = 0;
  let current = null;
  let userOrder = []; // atomicNumbers picked in order (1 pick for easy/med, 3 picks for hard)
  let answered = false;
  let score = 0;
  let correctCount = 0;
  let finished = false;

  function loadRound() {
    current = generateAtomicBattleRound(difficulty);
    userOrder = [];
    answered = false;
  }

  function startGame() {
    round = 0;
    score = 0;
    correctCount = 0;
    finished = false;
    loadRound();
    render();
  }

  function pickCard(z) {
    if (answered || finished) return;
    if (userOrder.includes(z)) return;
    onInteract();
    userOrder.push(z);

    if (difficulty !== 'hard') {
      answered = true;
      if (z === current.winner.atomicNumber) {
        correctCount += 1;
        score += difficulty === 'medium' ? 85 : 65;
      }
      render();
      return;
    }

    // Hard: urutkan 3 kartu
    if (userOrder.length === current.cards.length) {
      answered = true;
      const exactMatch = current.expectedOrder.every((id, i) => userOrder[i] === id);
      if (exactMatch) {
        correctCount += 1;
        score += 125;
      } else if (userOrder[0] === current.expectedOrder[0]) {
        score += 35; // kredit parsial jika peringkat #1 tepat
      }
      render();
    } else {
      render();
    }
  }

  function nextRound() {
    round += 1;
    if (round >= TOTAL_ROUNDS) {
      finished = true;
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'chem_battle',
        gameTitle: 'Atomic Battle',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    loadRound();
    render();
  }

  function render() {
    if (finished) {
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Arena Duel Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Atomic Battle</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Hebat! Kamu membaca tren keperiodikan IUPAC dengan sangat tajam.' : 'Ingat arah panah tren: kanan atas = EI & keelektronegatifan tertinggi, kiri bawah = jari-jari terbesar.'}
              </p>
            </div>
            <button type="button" id="chem-g2-replay" class="btn btn-sm" style="background:#d97706;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Duel Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Duel Menang</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${correctCount}/${TOTAL_ROUNDS}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}%</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#chem-g2-replay')?.addEventListener('click', startGame);
      return;
    }

    const { attr, cards, expectedOrder, winner } = current;
    const isRoundWin =
      difficulty === 'hard'
        ? expectedOrder.every((id, i) => userOrder[i] === id)
        : userOrder[0] === winner.atomicNumber;

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Game 2 Kimia · Duel Sifat Periodik IUPAC</p>
            <h3 style="font-size:17px;font-weight:700;">Atomic Battle</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-cg2-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Ronde ${round + 1}/${TOTAL_ROUNDS}</span>
          <span style="color:var(--amber-text);">Skor: ${score}</span>
        </div>

        <div class="subcard" style="padding:13px 15px;border-color:var(--amber-border);background:var(--amber-soft);">
          <p style="font-size:11.5px;font-weight:700;color:var(--amber-text);">Atribut Pertarungan:</p>
          <p style="margin-top:3px;font-size:15px;font-weight:700;">
            ${
              difficulty === 'hard'
                ? `Urutkan 3 unsur dari yang memiliki ${attr.label} (#1 → #3)!`
                : `Pilih kartu unsur dengan ${attr.label}!`
            }
          </p>
        </div>

        <div class="${difficulty === 'hard' ? 'grid-3' : 'grid-2'}" style="gap:14px;">
          ${cards
            .map((el) => {
              const pickRank = userOrder.indexOf(el.atomicNumber);
              const isWinner = answered && el.atomicNumber === winner.atomicNumber;
              const isWrong = answered && pickRank !== -1 && el.atomicNumber !== expectedOrder[pickRank];
              return `
                <button
                  type="button"
                  data-cg2-card="${el.atomicNumber}"
                  class="atomic-duel-card cat-${el.categoryId} ${isWinner ? 'is-winner' : ''} ${isWrong ? 'is-loser' : ''} ${
                    pickRank !== -1 && !answered ? 'is-picked' : ''
                  }"
                  ${answered ? 'disabled' : ''}
                >
                  <div style="width:100%;display:flex;justify-content:space-between;align-items:center;font-size:11px;">
                    <span class="font-mono" style="font-weight:700;">Z = ${el.atomicNumber}</span>
                    <span style="font-weight:600;color:var(--text-muted);">Gol ${el.group} · P${el.period}</span>
                  </div>
                  <div style="text-align:center;margin:8px 0;">
                    <div style="font-size:32px;font-weight:700;line-height:1.05;">${escapeHtml(el.symbol)}</div>
                    <div style="margin-top:4px;font-size:14px;font-weight:700;">${escapeHtml(el.name)}</div>
                    <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(el.category)}</div>
                  </div>
                  ${
                    difficulty === 'easy'
                      ? `<p class="font-mono" style="font-size:11px;color:var(--text-secondary);">Kulit: ${el.shells.join('·')} (${el.valenceElectrons} e⁻ val)</p>`
                      : ''
                  }
                  ${
                    answered
                      ? `<div class="subcard" style="width:100%;padding:8px 10px;margin-top:6px;text-align:center;">
                          <span style="font-size:11px;color:var(--text-muted);">${escapeHtml(attr.label.replace('Terbesar', '').replace('Tertinggi', '').replace('Terkuat', '').replace('Terkecil', '').trim())}</span>
                          <p class="font-mono tabular-nums" style="font-size:14px;font-weight:700;color:${isWinner ? 'var(--emerald-text)' : 'var(--text-primary)'};">
                            ${el[attr.key]} ${escapeHtml(attr.unit)}
                          </p>
                        </div>`
                      : pickRank !== -1
                      ? `<span class="font-mono" style="font-size:12px;font-weight:700;color:var(--amber-text);">Pilihan Peringkat #${pickRank + 1}</span>`
                      : `<span style="font-size:12px;font-weight:600;color:var(--amber-text);">Klik untuk Memilih</span>`
                  }
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
          <div class="quiz-feedback ${isRoundWin ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">
              ${
                isRoundWin
                  ? `Menang! Pemenang terbaik: ${escapeHtml(winner.name)} (${winner[attr.key]} ${escapeHtml(attr.unit)}).`
                  : `Belum Tepat — Urutan benar: ${expectedOrder
                      .map((id) => {
                        const obj = cards.find((c) => c.atomicNumber === id);
                        return `${obj.symbol} (${obj[attr.key]})`;
                      })
                      .join(' → ')}`
              }
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(attr.rule)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="chem-g2-next" class="btn btn-sm" style="background:#d97706;color:#fff;">
              <span>${round + 1 < TOTAL_ROUNDS ? 'Duel Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-cg2-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-cg2-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-cg2-card]').forEach((btn) => {
      btn.addEventListener('click', () => pickCard(Number(btn.getAttribute('data-cg2-card'))));
    });

    hostEl.querySelector('#chem-g2-next')?.addEventListener('click', nextRound);
  }

  startGame();
  return () => {};
}

// =========================================================
// GAME 3 KIMIA: BONDING PUZZLE (Perakitan Elektron Valensi)
// =========================================================
const BONDING_PUZZLES = {
  easy: [
    {
      id: 'bp_nacl',
      name: 'Natrium Klorida (Garam Dapur)',
      left: { symbol: 'Na', valence: 1, config: '2·8·1' },
      right: { symbol: 'Cl', valence: 7, config: '2·8·7' },
      bondType: 'ionik',
      targetCount: 1, // 1 elektron ditransfer
      formulaChoices: ['Na⁺Cl⁻ (NaCl)', 'NaCl₂', 'Na₂Cl'],
      correctFormula: 'Na⁺Cl⁻ (NaCl)',
      explanation: 'Na (1 e⁻ valensi) melepas 1 elektron ke Cl (7 e⁻ valensi) agar keduanya mencapai konfigurasi oktet stabil sebagai ion Na⁺ dan Cl⁻ (Ikatan Ionik).',
    },
    {
      id: 'bp_kf',
      name: 'Kalium Fluorida',
      left: { symbol: 'K', valence: 1, config: '2·8·8·1' },
      right: { symbol: 'F', valence: 7, config: '2·7' },
      bondType: 'ionik',
      targetCount: 1,
      formulaChoices: ['K⁺F⁻ (KF)', 'KF₂', 'K₂F'],
      correctFormula: 'K⁺F⁻ (KF)',
      explanation: 'Kalium melepas 1 elektron valensi kepada Fluorin yang membutuhkan 1 elektron untuk oktet sehingga terbentuk ikatan ionik K⁺F⁻.',
    },
    {
      id: 'bp_h2',
      name: 'Molekul Hidrogen',
      left: { symbol: 'H', valence: 1, config: '1' },
      right: { symbol: 'H', valence: 1, config: '1' },
      bondType: 'kovalen',
      targetCount: 1, // 1 pasang elektron ikatan bersama
      formulaChoices: ['H—H (H₂)', 'H⁺H⁻', 'H≡H'],
      correctFormula: 'H—H (H₂)',
      explanation: 'Dua atom nonlogam H berbagi 1 pasang elektron ikatan (kovalen tunggal) sehingga masing-masing memenuhi aturan duplet (2 elektron).',
    },
    {
      id: 'bp_hcl',
      name: 'Asam Klorida (Gas HCl)',
      left: { symbol: 'H', valence: 1, config: '1' },
      right: { symbol: 'Cl', valence: 7, config: '2·8·7' },
      bondType: 'kovalen',
      targetCount: 1,
      formulaChoices: ['H—Cl (HCl)', 'HCl₂', 'H²⁺Cl²⁻'],
      correctFormula: 'H—Cl (HCl)',
      explanation: 'H (nonlogam, 1 e⁻) dan Cl (nonlogam, 7 e⁻) memakai bersama 1 pasang elektron sehingga H mencapai duplet dan Cl mencapai oktet (ikatan kovalen tunggal).',
    },
  ],
  medium: [
    {
      id: 'bp_mgo',
      name: 'Magnesium Oksida',
      left: { symbol: 'Mg', valence: 2, config: '2·8·2' },
      right: { symbol: 'O', valence: 6, config: '2·6' },
      bondType: 'ionik',
      targetCount: 2,
      formulaChoices: ['Mg²⁺O²⁻ (MgO)', 'MgO₂', 'Mg₂O'],
      correctFormula: 'Mg²⁺O²⁻ (MgO)',
      explanation: 'Mg melepas 2 elektron valensi dan O menerima tepat 2 elektron tersebut membentuk ion Mg²⁺ dan O²⁻ (Ikatan Ionik).',
    },
    {
      id: 'bp_cacl2',
      name: 'Kalsium Klorida',
      left: { symbol: 'Ca', valence: 2, config: '2·8·8·2' },
      right: { symbol: '2 Cl', valence: 7, config: '2·8·7' },
      bondType: 'ionik',
      targetCount: 2,
      formulaChoices: ['Ca²⁺(Cl⁻)₂ (CaCl₂)', 'CaCl', 'Ca₂Cl'],
      correctFormula: 'Ca²⁺(Cl⁻)₂ (CaCl₂)',
      explanation: 'Kalsium melepas total 2 elektron valensi (masing-masing 1 elektron ke dua atom Cl) membentuk kation Ca²⁺ dan dua anion Cl⁻ (CaCl₂).',
    },
    {
      id: 'bp_h2o',
      name: 'Molekul Air',
      left: { symbol: 'O', valence: 6, config: '2·6' },
      right: { symbol: '2 H', valence: 1, config: '1' },
      bondType: 'kovalen',
      targetCount: 2,
      formulaChoices: ['H—O—H (H₂O)', 'O=H₂', 'H₂⁺O²⁻'],
      correctFormula: 'H—O—H (H₂O)',
      explanation: 'Atom pusat O berbagi total 2 pasang elektron ikatan bersama dua atom H sehingga O mencapai oktet dan kedua H mencapai duplet.',
    },
    {
      id: 'bp_nh3',
      name: 'Amonia',
      left: { symbol: 'N', valence: 5, config: '2·5' },
      right: { symbol: '3 H', valence: 1, config: '1' },
      bondType: 'kovalen',
      targetCount: 3,
      formulaChoices: ['NH₃ (3 kovalen tunggal)', 'NH₂', 'N³⁻(H⁺)₃'],
      correctFormula: 'NH₃ (3 kovalen tunggal)',
      explanation: 'Nitrogen memiliki 5 elektron valensi dan membutuhkan 3 elektron lagi untuk oktet, sehingga membentuk 3 pasangan elektron ikatan dengan 3 atom H.',
    },
  ],
  hard: [
    {
      id: 'bp_co2',
      name: 'Karbon Dioksida',
      left: { symbol: 'C', valence: 4, config: '2·4' },
      right: { symbol: '2 O', valence: 6, config: '2·6' },
      bondType: 'kovalen',
      targetCount: 4, // 4 pasang elektron ikatan total (2 ikatan rangkap dua)
      formulaChoices: ['O=C=O (CO₂, 4 PEI)', 'O—C—O (2 PEI)', 'C⁴⁺(O²⁻)₂'],
      correctFormula: 'O=C=O (CO₂, 4 PEI)',
      explanation: 'Karbon (4 e⁻ valensi) perlu 4 elektron lagi untuk oktet, membentuk dua ikatan kovalen rangkap dua (total 4 pasang elektron ikatan) dengan dua atom O.',
    },
    {
      id: 'bp_n2',
      name: 'Gas Nitrogen',
      left: { symbol: 'N', valence: 5, config: '2·5' },
      right: { symbol: 'N', valence: 5, config: '2·5' },
      bondType: 'kovalen',
      targetCount: 3, // kovalen rangkap tiga = 3 pasang elektron
      formulaChoices: ['N≡N (N₂, kovalen rangkap 3)', 'N=N (kovalen rangkap 2)', 'N—N (kovalen tunggal)'],
      correctFormula: 'N≡N (N₂, kovalen rangkap 3)',
      explanation: 'Masing-masing atom N memiliki 5 elektron valensi dan kurang 3 elektron untuk oktet, sehingga berbagi 3 pasang elektron (ikatan kovalen rangkap tiga N≡N).',
    },
    {
      id: 'bp_ch4',
      name: 'Metana',
      left: { symbol: 'C', valence: 4, config: '2·4' },
      right: { symbol: '4 H', valence: 1, config: '1' },
      bondType: 'kovalen',
      targetCount: 4,
      formulaChoices: ['CH₄ (4 kovalen tunggal)', 'CH₂', 'C⁴⁻(H⁺)₄'],
      correctFormula: 'CH₄ (4 kovalen tunggal)',
      explanation: 'Karbon memakai bersama keempat elektron valensinya dengan 4 atom Hidrogen menghasilkan 4 pasang elektron ikatan (kovalen tunggal).',
    },
    {
      id: 'bp_alf3',
      name: 'Aluminium Fluorida',
      left: { symbol: 'Al', valence: 3, config: '2·8·3' },
      right: { symbol: '3 F', valence: 7, config: '2·7' },
      bondType: 'ionik',
      targetCount: 3,
      formulaChoices: ['Al³⁺(F⁻)₃ (AlF₃)', 'AlF', 'Al₃F'],
      correctFormula: 'Al³⁺(F⁻)₃ (AlF₃)',
      explanation: 'Aluminium melepas 3 elektron valensi (masing-masing 1 elektron ke tiga atom F) membentuk ikatan ionik Al³⁺ dan 3 F⁻.',
    },
  ],
};

export function mountBondingPuzzleGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let puzzles = [];
  let pIdx = 0;
  let chosenType = 'ionik';
  let chosenCount = 1;
  let chosenFormula = '';
  let checked = false;
  let score = 0;
  let correctCount = 0;
  let finished = false;

  function setupPuzzle() {
    const p = puzzles[pIdx];
    chosenType = 'ionik';
    chosenCount = 1;
    chosenFormula = p.formulaChoices[0];
    checked = false;
  }

  function startGame() {
    puzzles = shuffleArray(BONDING_PUZZLES[difficulty] || BONDING_PUZZLES.medium);
    pIdx = 0;
    score = 0;
    correctCount = 0;
    finished = false;
    setupPuzzle();
    render();
  }

  function checkPuzzle() {
    if (checked) return;
    onInteract();
    checked = true;
    const p = puzzles[pIdx];
    const typeOk = chosenType === p.bondType;
    const countOk = chosenCount === p.targetCount;
    const formulaOk = chosenFormula === p.correctFormula;

    if (typeOk && countOk && formulaOk) {
      correctCount += 1;
      score += difficulty === 'hard' ? 120 : difficulty === 'medium' ? 95 : 75;
    } else if (typeOk && (countOk || formulaOk)) {
      score += 35;
    }
    render();
  }

  function nextPuzzle() {
    pIdx += 1;
    if (pIdx >= puzzles.length) {
      finished = true;
      const accuracy = Math.round((correctCount / puzzles.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'chem_bonding',
        gameTitle: 'Bonding Puzzle',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    setupPuzzle();
    render();
  }

  function renderWorkbenchSvg(p) {
    const isIonic = chosenType === 'ionik';
    const dots = [];
    for (let i = 0; i < chosenCount; i++) {
      const yOffset = (i - (chosenCount - 1) / 2) * 18;
      if (isIonic) {
        dots.push(`
          <line x1="158" y1="${95 + yOffset}" x2="292" y2="${95 + yOffset}" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3" />
          <circle cx="294" cy="${95 + yOffset}" r="5.5" fill="#dc2626" />
        `);
      } else {
        dots.push(`
          <circle cx="222" cy="${95 + yOffset}" r="5" fill="#2563eb" />
          <circle cx="236" cy="${95 + yOffset}" r="5" fill="#dc2626" />
        `);
      }
    }

    return `
      <svg viewBox="0 0 460 190" style="width:100%;max-height:190px;display:block;" role="img" aria-label="Diagram interaktif ikatan ${escapeHtml(p.name)}">
        <circle cx="125" cy="95" r="56" fill="none" stroke="${isIonic ? '#d97706' : '#0284c7'}" stroke-width="2" />
        <circle cx="125" cy="95" r="24" fill="${isIonic ? '#d97706' : '#0284c7'}" />
        <text x="125" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">${escapeHtml(p.left.symbol)}</text>
        <text x="125" y="170" text-anchor="middle" font-size="11" fill="var(--text-muted)">Valensi awal: ${p.left.valence} e⁻</text>

        <circle cx="335" cy="95" r="56" fill="none" stroke="#059669" stroke-width="2" />
        <circle cx="335" cy="95" r="24" fill="#059669" />
        <text x="335" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">${escapeHtml(p.right.symbol)}</text>
        <text x="335" y="170" text-anchor="middle" font-size="11" fill="var(--text-muted)">Valensi awal: ${p.right.valence} e⁻</text>

        ${dots.join('')}
        <text x="230" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">
          ${isIonic ? `Transfer ${chosenCount} elektron ke penerima` : `${chosenCount} Pasang Elektron Ikatan Bersama (PEI)`}
        </text>
      </svg>
    `;
  }

  function render() {
    if (finished) {
      const accuracy = Math.round((correctCount / puzzles.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Perakitan Senyawa Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Bonding Puzzle</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Mantap! Kamu menguasai aturan oktet/duplet pada ikatan ionik maupun kovalen.' : 'Ingat: logam + nonlogam membentuk ikatan ionik (transfer elektron), sedangkan sesama nonlogam berbagi pasangan elektron (kovalen).'}
              </p>
            </div>
            <button type="button" id="chem-g3-replay" class="btn btn-sm" style="background:#d97706;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Rakit Ulang</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Senyawa Tepat</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${correctCount}/${puzzles.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}%</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#chem-g3-replay')?.addEventListener('click', startGame);
      return;
    }

    const p = puzzles[pIdx];
    const allOk =
      checked &&
      chosenType === p.bondType &&
      chosenCount === p.targetCount &&
      chosenFormula === p.correctFormula;

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Game 3 Kimia · Perakitan Elektron Valensi</p>
            <h3 style="font-size:17px;font-weight:700;">Bonding Puzzle</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-cg3-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Target Senyawa ${pIdx + 1}/${puzzles.length}: ${escapeHtml(p.name)}</span>
          <span style="color:var(--amber-text);">Skor: ${score}</span>
        </div>

        <div class="canvas-frame" style="padding:10px;">
          ${renderWorkbenchSvg(p)}
        </div>

        <div class="grid-3" style="gap:12px;">
          <div class="subcard" style="padding:12px;">
            <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">1. Pilih Jenis Ikatan</p>
            <div class="segmented-control">
              <button type="button" data-cg3-type="ionik" class="segmented-btn ${chosenType === 'ionik' ? 'is-active' : ''}" ${checked ? 'disabled' : ''}>Ionik</button>
              <button type="button" data-cg3-type="kovalen" class="segmented-btn ${chosenType === 'kovalen' ? 'is-active' : ''}" ${checked ? 'disabled' : ''}>Kovalen</button>
            </div>
          </div>

          <div class="subcard" style="padding:12px;">
            <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">
              2. ${chosenType === 'ionik' ? 'Jumlah e⁻ Ditransfer' : 'Pasang Elektron Ikatan (PEI)'}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <button type="button" id="cg3-dec" class="btn btn-secondary btn-sm" ${checked || chosenCount <= 1 ? 'disabled' : ''}>−</button>
              <span class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${chosenCount}</span>
              <button type="button" id="cg3-inc" class="btn btn-secondary btn-sm" ${checked || chosenCount >= 5 ? 'disabled' : ''}>+</button>
            </div>
          </div>

          <div class="subcard" style="padding:12px;">
            <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">3. Rumus Stabil</p>
            <select id="cg3-formula" class="select-input" ${checked ? 'disabled' : ''}>
              ${p.formulaChoices
                .map((fc) => `<option value="${escapeHtml(fc)}" ${chosenFormula === fc ? 'selected' : ''}>${escapeHtml(fc)}</option>`)
                .join('')}
            </select>
          </div>
        </div>

        ${
          checked
            ? `
          <div class="quiz-feedback ${allOk ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">
              ${
                allOk
                  ? `Perakitan Ikatan Tepat! (${escapeHtml(p.correctFormula)})`
                  : `Perlu Penyesuaian — Jawaban tepat: Ikatan ${p.bondType.toUpperCase()}, jumlah ${p.targetCount}, rumus ${escapeHtml(p.correctFormula)}.`
              }
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(p.explanation)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="chem-g3-next" class="btn btn-sm" style="background:#d97706;color:#fff;">
              <span>${pIdx + 1 < puzzles.length ? 'Senyawa Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : `<div style="display:flex;justify-content:flex-end;">
                <button type="button" id="chem-g3-check" class="btn btn-sm" style="background:#d97706;color:#fff;">
                  ${iconHtml('CheckCircle2', 14)}
                  <span>Periksa Ikatan Senyawa</span>
                </button>
              </div>`
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-cg3-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-cg3-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-cg3-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (checked) return;
        chosenType = btn.getAttribute('data-cg3-type');
        onInteract();
        render();
      });
    });

    hostEl.querySelector('#cg3-dec')?.addEventListener('click', () => {
      if (checked || chosenCount <= 1) return;
      chosenCount -= 1;
      onInteract();
      render();
    });

    hostEl.querySelector('#cg3-inc')?.addEventListener('click', () => {
      if (checked || chosenCount >= 5) return;
      chosenCount += 1;
      onInteract();
      render();
    });

    hostEl.querySelector('#cg3-formula')?.addEventListener('change', (e) => {
      chosenFormula = e.target.value;
    });

    hostEl.querySelector('#chem-g3-check')?.addEventListener('click', checkPuzzle);
    hostEl.querySelector('#chem-g3-next')?.addEventListener('click', nextPuzzle);
  }

  startGame();
  return () => {};
}
