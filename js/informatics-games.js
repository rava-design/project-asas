import {
  ACHIEVEMENTS,
  GAME_CATALOG,
  INFORMATICS_MODULES,
  addGamificationEvent,
  computeLevelInfo,
  getGameCenterSummary,
  getInformaticsCompletionPercent,
  loadGamification,
} from './gamification.js';
import {
  BUILD_COMPUTER_ITEMS,
  IPOS_PIPELINE_STAGES,
  generateBinaryBattleQuestion,
  generateConversionQuestion,
} from './informatics-data.js';
import { escapeHtml, iconHtml } from './shared.js';

// =========================================================
// GAME 1: BINARY CONVERSION CHALLENGE
// =========================================================
export function mountConversionGame(hostEl, onInteract) {
  let state = 'idle'; // 'idle' | 'playing' | 'answered' | 'finished'
  let mode = 'bertahap'; // 'bertahap' | 'easy' | 'medium' | 'hard'
  const TOTAL_ROUNDS = 8;
  let round = 0;
  let score = 0;
  let correctCount = 0;
  let combo = 0;
  let maxCombo = 0;
  let timeLeft = 20;
  let timerId = null;
  let currentQ = null;
  let selectedOpt = null;
  let timedOut = false;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function getRoundDifficulty() {
    if (mode !== 'bertahap') return mode;
    if (round < 3) return 'easy';
    if (round < 6) return 'medium';
    return 'hard';
  }

  function startTimer() {
    stopTimer();
    timeLeft = 20;
    timerId = window.setInterval(() => {
      timeLeft -= 1;
      const timerEl = hostEl.querySelector('#g1-timer');
      if (timerEl) {
        timerEl.textContent = `${Math.max(0, timeLeft)} dtk`;
        timerEl.style.color = timeLeft <= 5 ? 'var(--rose-text)' : 'var(--cyan-text)';
      }
      if (timeLeft <= 0) {
        stopTimer();
        if (state === 'playing') {
          timedOut = true;
          selectedOpt = null;
          combo = 0;
          state = 'answered';
          render();
        }
      }
    }, 1000);
  }

  function nextQuestion() {
    round += 1;
    if (round > TOTAL_ROUNDS) {
      stopTimer();
      state = 'finished';
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'conversion',
        gameTitle: 'Binary Conversion Challenge',
        score,
        accuracy,
        extra: {
          bestCombo: maxCombo,
          difficulty: mode === 'bertahap' ? 'hard' : mode,
        },
      });
      render();
      return;
    }
    const diff = getRoundDifficulty();
    currentQ = generateConversionQuestion(diff);
    selectedOpt = null;
    timedOut = false;
    state = 'playing';
    render();
    startTimer();
  }

  function startGame() {
    onInteract();
    round = 0;
    score = 0;
    correctCount = 0;
    combo = 0;
    maxCombo = 0;
    nextQuestion();
  }

  function submitAnswer(opt) {
    if (state !== 'playing') return;
    stopTimer();
    selectedOpt = opt;
    const isCorrect = opt === currentQ.answer;
    if (isCorrect) {
      correctCount += 1;
      combo += 1;
      maxCombo = Math.max(maxCombo, combo);
      const diffMult = getRoundDifficulty() === 'hard' ? 1.5 : getRoundDifficulty() === 'medium' ? 1.25 : 1;
      const basePoints = Math.round(40 * diffMult);
      const speedBonus = Math.min(20, timeLeft);
      const comboBonus = (combo - 1) * 10;
      score += basePoints + speedBonus + comboBonus;
    } else {
      combo = 0;
    }
    state = 'answered';
    render();
  }

  function render() {
    if (state === 'idle') {
      const g = loadGamification().bestGameScores.conversion;
      hostEl.innerHTML = `
        <div class="subcard" style="padding:18px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">Game 1 · Tantangan Konversi</p>
              <h3 style="font-size:17px;font-weight:700;">Binary Conversion Challenge</h3>
              <p style="margin-top:4px;font-size:13px;color:var(--text-secondary);max-width:64ch;">
                Konversikan bilangan Desimal, Biner, Oktal, dan Heksadesimal dalam ${TOTAL_ROUNDS} ronde berbatas waktu (20 detik/soal). Raih kombo beruntun dan jaga ketepatan!
              </p>
            </div>
            ${
              g.plays > 0
                ? `<div class="tabular-nums" style="font-size:12px;color:var(--text-muted);text-align:right;">
                    <p>Skor Tertinggi: <strong style="color:var(--text-primary);">${g.score}</strong></p>
                    <p>Akurasi Terbaik: <strong style="color:var(--emerald-text);">${g.accuracy}%</strong></p>
                  </div>`
                : ''
            }
          </div>

          <div style="margin-top:14px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <span style="font-size:12px;font-weight:600;color:var(--text-secondary);">Tingkat Kesulitan:</span>
            ${[
              { id: 'easy', label: 'Easy' },
              { id: 'medium', label: 'Medium' },
              { id: 'hard', label: 'Hard' },
              { id: 'bertahap', label: 'Progresif (Easy → Hard)' },
            ]
              .map(
                (m) => `
              <button type="button" data-g1-mode="${m.id}" class="btn btn-secondary btn-sm ${
                  mode === m.id ? 'is-active' : ''
                }">${escapeHtml(m.label)}</button>
            `
              )
              .join('')}
          </div>

          <div style="margin-top:16px;">
            <button type="button" id="g1-start-btn" class="btn btn-sm" style="background:#0e7490;color:#ffffff;">
              ${iconHtml('Play', 14)}
              <span>Mulai Tantangan</span>
            </button>
          </div>
        </div>
      `;

      hostEl.querySelectorAll('[data-g1-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.getAttribute('data-g1-mode');
          render();
        });
      });
      hostEl.querySelector('#g1-start-btn')?.addEventListener('click', startGame);
      return;
    }

    if (state === 'finished') {
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Tantangan Selesai</p>
              <h3 style="font-size:20px;font-weight:700;">Hasil Binary Conversion Challenge</h3>
              <p style="margin-top:4px;font-size:13px;color:var(--text-secondary);">
                ${
                  accuracy >= 80
                    ? 'Luar biasa! Pemahaman konversi antar basis bilangan Anda sangat kuat.'
                    : 'Bagus! Coba ulangi lagi atau pelajari langkah pembagian dan nilai tempat di atas untuk meningkatkan ketepatan.'
                }
              </p>
            </div>
            <button type="button" id="g1-replay-btn" class="btn btn-sm" style="background:#0e7490;color:#ffffff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>

          <div class="metrics-grid-4" style="margin-top:16px;">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--cyan-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Ketepatan</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}% (${correctCount}/${TOTAL_ROUNDS})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kombo Tertinggi</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--amber-text);">${maxCombo}×</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Mode</span>
              <p style="margin-top:4px;font-size:13px;font-weight:600;text-transform:capitalize;">${escapeHtml(mode)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#g1-replay-btn')?.addEventListener('click', () => {
        state = 'idle';
        render();
      });
      return;
    }

    const diffLabel = getRoundDifficulty();
    const isCorrect = selectedOpt === currentQ.answer;

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--border-hairline);">
          <div class="tabular-nums" style="display:flex;flex-wrap:wrap;gap:12px;font-size:12px;font-weight:600;">
            <span>Soal ${round}/${TOTAL_ROUNDS}</span>
            <span style="color:var(--text-muted);text-transform:capitalize;">Tingkat: ${escapeHtml(diffLabel)}</span>
            <span style="color:var(--cyan-text);">Skor: ${score}</span>
            <span style="color:var(--amber-text);">Kombo: ${combo}×</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span id="g1-timer" class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:${
              timeLeft <= 5 ? 'var(--rose-text)' : 'var(--cyan-text)'
            };">${timeLeft} dtk</span>
            <button type="button" id="g1-quit-btn" class="btn btn-secondary btn-sm">Akhiri</button>
          </div>
        </div>

        <div style="margin-top:16px;">
          <p style="font-size:12px;color:var(--text-muted);">
            Konversikan dari <strong>${escapeHtml(currentQ.fromName)} (basis ${currentQ.fromBase})</strong> ke <strong>${escapeHtml(currentQ.toName)} (basis ${currentQ.toBase})</strong>:
          </p>
          <p class="font-mono tabular-nums" style="margin-top:6px;font-size:26px;font-weight:700;color:var(--text-primary);">
            ${escapeHtml(currentQ.promptValue)}<sub>${currentQ.fromBase}</sub> = ?<sub>${currentQ.toBase}</sub>
          </p>

          <div class="grid-2" style="margin-top:14px;gap:10px;">
            ${currentQ.options
              .map((opt, idx) => {
                let cls = 'quiz-option-btn font-mono tabular-nums';
                if (state === 'answered') {
                  if (opt === currentQ.answer) cls += ' is-correct';
                  else if (opt === selectedOpt) cls += ' is-wrong';
                }
                return `
                  <button type="button" class="${cls}" data-g1-opt="${escapeHtml(opt)}" ${
                  state === 'answered' ? 'disabled' : ''
                } style="font-weight:700;justify-content:space-between;align-items:center;">
                    <span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</span>
                    ${
                      state === 'answered' && opt === currentQ.answer
                        ? `<span style="color:var(--emerald-text);">${iconHtml('CheckCircle2', 16)}</span>`
                        : state === 'answered' && opt === selectedOpt && opt !== currentQ.answer
                        ? `<span style="color:var(--rose-text);">${iconHtml('XCircle', 16)}</span>`
                        : ''
                    }
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            state === 'answered'
              ? `
            <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}">
              <p style="font-weight:700;">${
                timedOut ? 'Waktu Habis' : isCorrect ? 'Jawaban Tepat!' : 'Belum Tepat'
              }</p>
              <p style="margin-top:4px;color:var(--text-secondary);">${escapeHtml(currentQ.explanation)}</p>
            </div>
            <div style="margin-top:12px;display:flex;justify-content:flex-end;">
              <button type="button" id="g1-next-btn" class="btn btn-primary btn-sm">
                <span>${round < TOTAL_ROUNDS ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}</span>
                ${iconHtml('ArrowRight', 14)}
              </button>
            </div>
          `
              : ''
          }
        </div>
      </div>
    `;

    hostEl.querySelector('#g1-quit-btn')?.addEventListener('click', () => {
      stopTimer();
      state = 'idle';
      render();
    });
    hostEl.querySelectorAll('[data-g1-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitAnswer(btn.getAttribute('data-g1-opt')));
    });
    hostEl.querySelector('#g1-next-btn')?.addEventListener('click', nextQuestion);
  }

  render();

  return () => stopTimer();
}

// =========================================================
// GAME 2: BINARY OPERATION BATTLE
// =========================================================
export function mountBinaryBattleGame(hostEl, onInteract) {
  let state = 'idle'; // 'idle' | 'playing' | 'answered' | 'finished'
  let difficulty = 'medium'; // 'easy' | 'medium' | 'hard'
  const TOTAL_ROUNDS = 9;
  let round = 0;
  let level = 1;
  let score = 0;
  let correctCount = 0;
  let combo = 0;
  let timeLeft = 25;
  let timerId = null;
  let currentQ = null;
  let selectedOpt = null;
  let timedOut = false;

  function getTimeBudget() {
    return difficulty === 'hard' ? 16 : difficulty === 'medium' ? 20 : 25;
  }

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    timeLeft = getTimeBudget();
    timerId = window.setInterval(() => {
      timeLeft -= 1;
      const timerEl = hostEl.querySelector('#g2-timer');
      if (timerEl) {
        timerEl.textContent = `${Math.max(0, timeLeft)} dtk`;
        timerEl.style.color = timeLeft <= 6 ? 'var(--rose-text)' : 'var(--cyan-text)';
      }
      if (timeLeft <= 0) {
        stopTimer();
        if (state === 'playing') {
          timedOut = true;
          combo = 0;
          state = 'answered';
          render();
        }
      }
    }, 1000);
  }

  function nextQuestion() {
    round += 1;
    if (round > TOTAL_ROUNDS) {
      stopTimer();
      state = 'finished';
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'battle',
        gameTitle: 'Binary Operation Battle',
        score,
        accuracy,
        extra: { level, difficulty },
      });
      render();
      return;
    }
    if (difficulty === 'easy') level = 1;
    else if (difficulty === 'medium') level = round <= 4 ? 1 : 2;
    else level = round <= 3 ? 2 : 3;

    currentQ = generateBinaryBattleQuestion(level);
    selectedOpt = null;
    timedOut = false;
    state = 'playing';
    render();
    startTimer();
  }

  function startGame() {
    onInteract();
    round = 0;
    level = 1;
    score = 0;
    correctCount = 0;
    combo = 0;
    nextQuestion();
  }

  function submitAnswer(opt) {
    if (state !== 'playing') return;
    stopTimer();
    selectedOpt = opt;
    const isCorrect = opt === currentQ.answer;
    if (isCorrect) {
      correctCount += 1;
      combo += 1;
      score += 45 * level + Math.min(20, timeLeft) + (combo - 1) * 10;
      addGamificationEvent({ type: 'binary_op_explored', op: currentQ.op });
    } else {
      combo = 0;
    }
    state = 'answered';
    render();
  }

  function render() {
    if (state === 'idle') {
      const g = loadGamification().bestGameScores.battle;
      hostEl.innerHTML = `
        <div class="subcard" style="padding:18px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">Game 2 · Arena Operasi Biner</p>
              <h3 style="font-size:17px;font-weight:700;">Binary Operation Battle</h3>
              <p style="margin-top:4px;font-size:13px;color:var(--text-secondary);max-width:64ch;">
                Selesaikan ${TOTAL_ROUNDS} soal acak penjumlahan, pengurangan, perkalian, dan pembagian bilangan biner dengan target waktu sesuai tingkat kesulitan!
              </p>
            </div>
            ${
              g.plays > 0
                ? `<div class="tabular-nums" style="font-size:12px;color:var(--text-muted);text-align:right;">
                    <p>Skor Tertinggi: <strong style="color:var(--text-primary);">${g.score}</strong></p>
                    <p>Akurasi Terbaik: <strong style="color:var(--emerald-text);">${g.accuracy}%</strong></p>
                  </div>`
                : ''
            }
          </div>

          <div style="margin-top:14px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <span style="font-size:12px;font-weight:600;color:var(--text-secondary);">Tingkat Kesulitan:</span>
            ${[
              { id: 'easy', label: 'Easy (+/−, 25 dtk)' },
              { id: 'medium', label: 'Medium (+/−/×, 20 dtk)' },
              { id: 'hard', label: 'Hard (+/−/×/÷, 16 dtk)' },
            ]
              .map(
                (m) => `
              <button type="button" data-g2-diff="${m.id}" class="btn btn-secondary btn-sm ${
                  difficulty === m.id ? 'is-active' : ''
                }">${escapeHtml(m.label)}</button>
            `
              )
              .join('')}
          </div>

          <div style="margin-top:16px;">
            <button type="button" id="g2-start-btn" class="btn btn-sm" style="background:#0e7490;color:#ffffff;">
              ${iconHtml('Play', 14)}
              <span>Mulai Pertarungan Biner</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-g2-diff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          difficulty = btn.getAttribute('data-g2-diff');
          render();
        });
      });
      hostEl.querySelector('#g2-start-btn')?.addEventListener('click', startGame);
      return;
    }

    if (state === 'finished') {
      const accuracy = Math.round((correctCount / TOTAL_ROUNDS) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Pertarungan Selesai</p>
              <h3 style="font-size:20px;font-weight:700;">Hasil Binary Operation Battle</h3>
            </div>
            <button type="button" id="g2-replay-btn" class="btn btn-sm" style="background:#0e7490;color:#ffffff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4" style="margin-top:14px;">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--cyan-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Ketepatan</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}% (${correctCount}/${TOTAL_ROUNDS})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Level Tercapai</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;">Level ${level}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Status</span>
              <p style="margin-top:4px;font-size:13px;font-weight:600;">${accuracy >= 70 ? 'Tangguh' : 'Terus Berlatih'}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#g2-replay-btn')?.addEventListener('click', () => {
        state = 'idle';
        render();
      });
      return;
    }

    const isCorrect = selectedOpt === currentQ.answer;
    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--border-hairline);">
          <div class="tabular-nums" style="display:flex;flex-wrap:wrap;gap:12px;font-size:12px;font-weight:600;">
            <span>Soal ${round}/${TOTAL_ROUNDS}</span>
            <span style="color:var(--cyan-text);">Level ${level}</span>
            <span>Skor: ${score}</span>
            <span style="color:var(--amber-text);">Kombo: ${combo}×</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span id="g2-timer" class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:${
              timeLeft <= 6 ? 'var(--rose-text)' : 'var(--cyan-text)'
            };">${timeLeft} dtk</span>
            <button type="button" id="g2-quit-btn" class="btn btn-secondary btn-sm">Akhiri</button>
          </div>
        </div>

        <div style="margin-top:16px;">
          <p style="font-size:12px;color:var(--text-muted);">Hitung hasil operasi biner berikut:</p>
          <p class="font-mono tabular-nums" style="margin-top:6px;font-size:26px;font-weight:700;">
            ${escapeHtml(currentQ.binA)}<sub>2</sub> ${escapeHtml(currentQ.opLabel)} ${escapeHtml(currentQ.binB)}<sub>2</sub> = ?
          </p>

          <div class="grid-2" style="margin-top:14px;gap:10px;">
            ${currentQ.options
              .map((opt, idx) => {
                let cls = 'quiz-option-btn font-mono tabular-nums';
                if (state === 'answered') {
                  if (opt === currentQ.answer) cls += ' is-correct';
                  else if (opt === selectedOpt) cls += ' is-wrong';
                }
                return `
                  <button type="button" class="${cls}" data-g2-opt="${escapeHtml(opt)}" ${
                  state === 'answered' ? 'disabled' : ''
                } style="font-weight:700;justify-content:space-between;align-items:center;">
                    <span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}₂</span>
                    ${
                      state === 'answered' && opt === currentQ.answer
                        ? `<span style="color:var(--emerald-text);">${iconHtml('CheckCircle2', 16)}</span>`
                        : state === 'answered' && opt === selectedOpt && opt !== currentQ.answer
                        ? `<span style="color:var(--rose-text);">${iconHtml('XCircle', 16)}</span>`
                        : ''
                    }
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            state === 'answered'
              ? `
            <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}">
              <p style="font-weight:700;">${
                timedOut ? 'Waktu Habis' : isCorrect ? 'Tepat Sekali!' : 'Belum Tepat'
              }</p>
              <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(currentQ.explanation)}</p>
            </div>
            <div style="margin-top:12px;display:flex;justify-content:flex-end;">
              <button type="button" id="g2-next-btn" class="btn btn-primary btn-sm">
                <span>${round < TOTAL_ROUNDS ? 'Lanjut Soal Berikutnya' : 'Lihat Hasil Akhir'}</span>
                ${iconHtml('ArrowRight', 14)}
              </button>
            </div>
          `
              : ''
          }
        </div>
      </div>
    `;

    hostEl.querySelector('#g2-quit-btn')?.addEventListener('click', () => {
      stopTimer();
      state = 'idle';
      render();
    });
    hostEl.querySelectorAll('[data-g2-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitAnswer(btn.getAttribute('data-g2-opt')));
    });
    hostEl.querySelector('#g2-next-btn')?.addEventListener('click', nextQuestion);
  }

  render();

  return () => stopTimer();
}

// =========================================================
// GAME 3: BUILD YOUR COMPUTER (Drag & Drop + Click-Assign)
// =========================================================
export function mountComputerBuilderGame(hostEl, onInteract) {
  let difficulty = 'medium'; // 'easy' | 'medium' | 'hard'
  let assignments = {}; // itemId -> 'Hardware' | 'Software' | 'Brainware'
  let pickedItemId = null;
  let iposOrder = ['Storage', 'Output', 'Input', 'Process'];
  let evaluated = false;

  function getActiveItems() {
    if (difficulty === 'easy') return BUILD_COMPUTER_ITEMS.slice(0, 6);
    if (difficulty === 'medium') return BUILD_COMPUTER_ITEMS.slice(0, 8);
    return BUILD_COMPUTER_ITEMS;
  }

  function resetGame() {
    assignments = {};
    pickedItemId = null;
    iposOrder = ['Storage', 'Output', 'Input', 'Process'];
    evaluated = false;
    render();
  }

  function assignToPillar(itemId, pillar) {
    if (evaluated || !itemId) return;
    onInteract();
    assignments[itemId] = pillar;
    pickedItemId = null;
    render();
  }

  function movePipeline(idx, delta) {
    if (evaluated) return;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= iposOrder.length) return;
    const copy = [...iposOrder];
    const [removed] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, removed);
    iposOrder = copy;
    onInteract();
    render();
  }

  function evaluateBuild() {
    onInteract();
    evaluated = true;
    const activeItems = getActiveItems();

    let pillarCorrect = 0;
    for (const item of activeItems) {
      if (assignments[item.id] === item.pillar) pillarCorrect += 1;
    }
    const expectedOrder = ['Input', 'Process', 'Output', 'Storage'];
    let iposCorrect = 0;
    expectedOrder.forEach((stage, idx) => {
      if (iposOrder[idx] === stage) iposCorrect += 1;
    });

    const totalChecks = activeItems.length + expectedOrder.length;
    const totalCorrect = pillarCorrect + iposCorrect;
    const accuracy = Math.round((totalCorrect / totalChecks) * 100);
    const mult = difficulty === 'hard' ? 30 : difficulty === 'medium' ? 25 : 20;
    const score = totalCorrect * mult;

    addGamificationEvent({
      type: 'game_complete',
      gameId: 'builder',
      gameTitle: 'Build Your Computer',
      score,
      accuracy,
      extra: { difficulty },
    });
    render();
  }

  function render() {
    const activeItems = getActiveItems();
    const unassigned = activeItems.filter((item) => !assignments[item.id]);
    const pillars = ['Hardware', 'Software', 'Brainware'];
    const allAssigned = unassigned.length === 0;
    const expectedOrder = ['Input', 'Process', 'Output', 'Storage'];
    const showClues = difficulty !== 'hard';

    let evalSummaryHtml = '';
    if (evaluated) {
      let pillarCorrect = 0;
      for (const item of activeItems) {
        if (assignments[item.id] === item.pillar) pillarCorrect += 1;
      }
      let iposCorrect = 0;
      expectedOrder.forEach((st, idx) => {
        if (iposOrder[idx] === st) iposCorrect += 1;
      });
      const totalCorrect = pillarCorrect + iposCorrect;
      const totalChecks = activeItems.length + expectedOrder.length;
      const accuracy = Math.round((totalCorrect / totalChecks) * 100);
      const mult = difficulty === 'hard' ? 30 : difficulty === 'medium' ? 25 : 20;

      evalSummaryHtml = `
        <div class="quiz-feedback ${accuracy >= 80 ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <p style="font-weight:700;font-size:15px;">Evaluasi Perakitan Komputer · Skor ${totalCorrect * mult} (${accuracy}% Akurat)</p>
              <p style="margin-top:2px;color:var(--text-secondary);">
                Klasifikasi Pilar: ${pillarCorrect}/${activeItems.length} benar · Urutan Siklus IPOS: ${iposCorrect}/4 benar.
              </p>
            </div>
            <button type="button" id="g3-reset-btn" class="btn btn-primary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Rakit Ulang</span>
            </button>
          </div>
        </div>
      `;
    }

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">Game 3 · Perakitan Sistem Komputer</p>
            <h3 style="font-size:17px;font-weight:700;">Build Your Computer</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">
              Seret komponen (drag-and-drop) atau klik komponen lalu klik kotak pilar tujuan (Hardware, Software, Brainware), kemudian susun urutan siklus IPOS!
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            ${[
              { id: 'easy', label: 'Easy (6)' },
              { id: 'medium', label: 'Medium (8)' },
              { id: 'hard', label: 'Hard (10)' },
            ]
              .map(
                (d) => `
              <button type="button" data-g3-diff="${d.id}" class="btn btn-secondary btn-sm ${
                  difficulty === d.id ? 'is-active' : ''
                }">${d.label}</button>
            `
              )
              .join('')}
            ${
              !evaluated
                ? `<button type="button" id="g3-reset-btn" class="btn btn-secondary btn-sm">${iconHtml('RotateCcw', 14)}<span>Reset</span></button>`
                : ''
            }
          </div>
        </div>

        ${evalSummaryHtml}

        <div>
          <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">
            1. Daftar Komponen (${unassigned.length} dari ${activeItems.length} belum ditempatkan)
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${
              unassigned.length === 0
                ? `<p style="font-size:12px;color:var(--emerald-text);font-weight:600;">Seluruh ${activeItems.length} komponen sudah ditempatkan pada pilar.</p>`
                : unassigned
                    .map(
                      (item) => `
                <button
                  type="button"
                  draggable="true"
                  data-g3-chip="${item.id}"
                  class="builder-chip ${pickedItemId === item.id ? 'is-picked' : ''}"
                >
                  <span>${escapeHtml(item.name)}</span>
                  ${
                    showClues
                      ? `<span style="display:block;font-size:11px;font-weight:400;color:var(--text-muted);">${escapeHtml(item.clue)}</span>`
                      : ''
                  }
                </button>
              `
                    )
                    .join('')
            }
          </div>
        </div>

        <div class="grid-3">
          ${pillars
            .map((pillar) => {
              const placed = activeItems.filter((item) => assignments[item.id] === pillar);
              return `
                <div class="builder-dropzone" data-g3-zone="${pillar}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span style="font-size:13px;font-weight:700;color:var(--cyan-text);">${pillar}</span>
                    ${
                      pickedItemId && !evaluated
                        ? `<button type="button" data-g3-place-btn="${pillar}" class="btn btn-secondary btn-sm" style="min-height:28px;padding:3px 8px;font-size:11px;">Taruh Sini</button>`
                        : ''
                    }
                  </div>
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${
                      placed.length === 0
                        ? `<p style="font-size:11.5px;color:var(--text-muted);">Belum ada komponen.</p>`
                        : placed
                            .map((it) => {
                              const ok = evaluated && it.pillar === pillar;
                              const wrong = evaluated && it.pillar !== pillar;
                              return `
                                <div class="subcard" style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:6px;border-color:${
                                  ok ? 'var(--emerald-border)' : wrong ? 'var(--rose-border)' : 'var(--border-hairline)'
                                };background:${
                                  ok ? 'var(--emerald-soft)' : wrong ? 'var(--rose-soft)' : 'var(--bg-surface)'
                                };">
                                  <div style="font-size:12px;">
                                    <p style="font-weight:600;">${escapeHtml(it.name)}</p>
                                    ${
                                      wrong
                                        ? `<p style="font-size:11px;color:var(--rose-text);">Seharusnya: ${it.pillar}</p>`
                                        : ''
                                    }
                                  </div>
                                  ${
                                    !evaluated
                                      ? `<button type="button" data-g3-remove="${it.id}" class="btn-icon" style="width:26px;height:26px;" aria-label="Keluarkan ${escapeHtml(it.name)}">${iconHtml('X', 12)}</button>`
                                      : ''
                                  }
                                </div>
                              `;
                            })
                            .join('')
                    }
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <div>
          <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">
            2. Susun Urutan Siklus IPOS yang Benar (dari langkah 1 ke langkah 4)
          </p>
          <div class="grid-2" style="gap:8px;">
            ${iposOrder
              .map((stageId, idx) => {
                const info = IPOS_PIPELINE_STAGES.find((s) => s.id === stageId);
                const ok = evaluated && expectedOrder[idx] === stageId;
                const wrong = evaluated && expectedOrder[idx] !== stageId;
                return `
                  <div class="subcard" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-color:${
                    ok ? 'var(--emerald-border)' : wrong ? 'var(--rose-border)' : 'var(--border-hairline)'
                  };background:${
                    ok ? 'var(--emerald-soft)' : wrong ? 'var(--rose-soft)' : 'var(--bg-surface)'
                  };">
                    <div>
                      <p class="font-mono" style="font-size:12px;font-weight:700;color:var(--cyan-text);">Urutan #${idx + 1}: ${stageId.toUpperCase()}</p>
                      <p style="font-size:11.5px;color:var(--text-secondary);">${escapeHtml(info?.desc || '')}</p>
                    </div>
                    ${
                      !evaluated
                        ? `<div style="display:flex;gap:4px;flex-shrink:0;">
                            <button type="button" data-g3-move="${idx}:-1" class="btn-icon" style="width:30px;height:30px;" ${idx === 0 ? 'disabled' : ''} aria-label="Naikkan urutan">${iconHtml('ChevronUp', 14)}</button>
                            <button type="button" data-g3-move="${idx}:1" class="btn-icon" style="width:30px;height:30px;" ${idx === iposOrder.length - 1 ? 'disabled' : ''} aria-label="Turunkan urutan">${iconHtml('ChevronDown', 14)}</button>
                          </div>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        ${
          !evaluated
            ? `<div style="display:flex;justify-content:flex-end;">
                <button type="button" id="g3-submit-btn" class="btn btn-primary btn-sm" ${allAssigned ? '' : 'disabled'}>
                  <span>${allAssigned ? 'Periksa & Selesaikan Perakitan' : `Tempatkan Semua ${activeItems.length} Komponen Dahulu`}</span>
                </button>
              </div>`
            : ''
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-g3-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDiff = btn.getAttribute('data-g3-diff');
        if (nextDiff && nextDiff !== difficulty) {
          difficulty = nextDiff;
          resetGame();
        }
      });
    });

    hostEl.querySelector('#g3-reset-btn')?.addEventListener('click', resetGame);
    hostEl.querySelector('#g3-submit-btn')?.addEventListener('click', evaluateBuild);

    hostEl.querySelectorAll('[data-g3-chip]').forEach((chip) => {
      const id = chip.getAttribute('data-g3-chip');
      chip.addEventListener('click', () => {
        pickedItemId = pickedItemId === id ? null : id;
        render();
      });
      chip.addEventListener('dragstart', (e) => {
        pickedItemId = id;
        e.dataTransfer?.setData('text/plain', id);
      });
    });

    hostEl.querySelectorAll('[data-g3-zone]').forEach((zone) => {
      const pillar = zone.getAttribute('data-g3-zone');
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-drag-over');
      });
      zone.addEventListener('dragleave', () => {
        zone.classList.remove('is-drag-over');
      });
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-drag-over');
        const id = e.dataTransfer?.getData('text/plain') || pickedItemId;
        if (id) assignToPillar(id, pillar);
      });
      zone.addEventListener('click', (e) => {
        if (e.target.closest('[data-g3-remove]')) return;
        if (pickedItemId) assignToPillar(pickedItemId, pillar);
      });
    });

    hostEl.querySelectorAll('[data-g3-place-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pickedItemId) assignToPillar(pickedItemId, btn.getAttribute('data-g3-place-btn'));
      });
    });

    hostEl.querySelectorAll('[data-g3-remove]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-g3-remove');
        delete assignments[id];
        render();
      });
    });

    hostEl.querySelectorAll('[data-g3-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [idxStr, deltaStr] = btn.getAttribute('data-g3-move').split(':');
        movePipeline(Number(idxStr), Number(deltaStr));
      });
    });
  }

  render();
  return () => {};
}

// =========================================================
// TAB 5: DASHBOARD GAMIFIKASI & PENCAPAIAN
// =========================================================
export function renderGamificationDashboardHtml() {
  const g = loadGamification();
  const lvl = computeLevelInfo(g.xp);
  const comp = getInformaticsCompletionPercent(g);
  const gcSummary = getGameCenterSummary(g);

  return `
    <div style="display:flex;flex-direction:column;gap:20px;" class="animate-enter">
      <section class="card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h2 style="font-size:17px;font-weight:700;">Profil Kemajuan, Level &amp; Pencapaian DIGIQUEST</h2>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
              Kumpulkan XP dengan menyelesaikan modul materi, latihan, kuis konseptual, dan seluruh 15 game di Game Center DIGIQUEST.
            </p>
          </div>
          <span class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--cyan-text);">
            Level ${lvl.level} · ${escapeHtml(lvl.title)}
          </span>
        </div>

        <div class="metrics-grid-4" style="margin-top:16px;">
          <div class="gamify-metric">
            <span style="font-size:11px;color:var(--text-muted);">Total XP</span>
            <p class="font-mono tabular-nums" style="margin-top:2px;font-size:20px;font-weight:700;color:var(--cyan-text);">${lvl.xp} XP</p>
            <p style="font-size:11px;color:var(--text-muted);">Menuju Level ${lvl.level + 1} (${lvl.nextLevelMinXp} XP)</p>
          </div>
          <div class="gamify-metric">
            <span style="font-size:11px;color:var(--text-muted);">Streak Aktivitas</span>
            <p class="font-mono tabular-nums" style="margin-top:2px;font-size:20px;font-weight:700;color:var(--amber-text);">${g.streakDays} Hari</p>
            <p style="font-size:11px;color:var(--text-muted);">Aktif belajar berkelanjutan</p>
          </div>
          <div class="gamify-metric">
            <span style="font-size:11px;color:var(--text-muted);">Game Center &amp; Modul</span>
            <p class="font-mono tabular-nums" style="margin-top:2px;font-size:20px;font-weight:700;color:var(--emerald-text);">${gcSummary.playedGames}/${gcSummary.totalGames} Game</p>
            <p style="font-size:11px;color:var(--text-muted);">${comp.doneModules}/${comp.totalModules} modul Informatika (${comp.percent}%)</p>
          </div>
          <div class="gamify-metric">
            <span style="font-size:11px;color:var(--text-muted);">Lencana Terbuka</span>
            <p class="font-mono tabular-nums" style="margin-top:2px;font-size:20px;font-weight:700;">${g.unlockedAchievements.length}/${ACHIEVEMENTS.length}</p>
            <p style="font-size:11px;color:var(--text-muted);">Achievement aktif</p>
          </div>
        </div>

        <div style="margin-top:14px;">
          <div class="progress-meta">
            <span style="color:var(--text-secondary);">Progres Menuju Level ${lvl.level + 1}</span>
            <span class="font-mono tabular-nums" style="font-weight:600;">${lvl.percent}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${lvl.percent}%;background-color:#0891b2;"></div>
          </div>
        </div>
      </section>

      <div class="lab-grid-12">
        <section class="card col-span-7">
          <h3 style="font-size:15px;font-weight:600;">Daftar Lencana Achievement (${g.unlockedAchievements.length}/${ACHIEVEMENTS.length})</h3>
          <div class="grid-2" style="margin-top:12px;gap:10px;">
            ${ACHIEVEMENTS.map((ach) => {
              const unlocked = g.unlockedAchievements.includes(ach.id);
              return `
                <div class="achievement-card ${unlocked ? 'is-unlocked' : ''}">
                  <div class="subject-icon-box" style="width:36px;height:36px;border-color:${
                    unlocked ? 'var(--emerald-border)' : 'var(--border-hairline)'
                  };background:${unlocked ? 'var(--bg-surface)' : 'var(--bg-subtle)'};color:${
                    unlocked ? 'var(--emerald-text)' : 'var(--text-muted)'
                  };">
                    ${iconHtml('Trophy', 16)}
                  </div>
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:6px;">
                      <p style="font-size:13px;font-weight:700;">${escapeHtml(ach.title)}</p>
                      <span class="font-mono tabular-nums" style="font-size:11px;font-weight:600;color:${
                        unlocked ? 'var(--emerald-text)' : 'var(--text-muted)'
                      };">+${ach.xpReward} XP</span>
                    </div>
                    <p style="margin-top:2px;font-size:12px;color:var(--text-secondary);line-height:1.45;">${escapeHtml(ach.description)}</p>
                    <p style="margin-top:4px;font-size:11px;font-weight:600;color:${
                      unlocked ? 'var(--emerald-text)' : 'var(--text-muted)'
                    };">${unlocked ? 'Tercapai' : `Belum terbuka · ${escapeHtml(ach.category)}`}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card col-span-5" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <h3 style="font-size:15px;font-weight:600;">Pelacak Modul &amp; Rekor Game</h3>
            <p style="margin-top:2px;font-size:12px;color:var(--text-muted);">
              Rekor terbaik seluruh 15 game tersimpan lokal pada perangkat Anda.
            </p>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            ${INFORMATICS_MODULES.map((m) => {
              const done = g.completedModules.includes(m.id);
              return `
                <div class="subcard" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;">
                  <span style="font-weight:600;">${escapeHtml(m.label)}</span>
                  <span style="font-size:11.5px;font-weight:600;color:${
                    done ? 'var(--emerald-text)' : 'var(--text-muted)'
                  };">${done ? 'Selesai' : 'Belum selesai'}</span>
                </div>
              `;
            }).join('')}
          </div>

          <div style="padding-top:12px;border-top:1px solid var(--border-hairline);">
            <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">Rekor Skor Terbaik Game Center (15 Game)</p>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;max-height:360px;overflow-y:auto;padding-right:2px;">
              ${GAME_CATALOG.map((gm) => {
                const rec = g.bestGameScores[gm.id] || { score: 0, accuracy: 0, plays: 0 };
                return `
                  <div class="subcard" style="padding:8px 11px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div style="min-width:0;">
                      <p style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(gm.title)}</p>
                      <p style="font-size:11px;color:var(--text-muted);">${escapeHtml(gm.subjectName)}</p>
                    </div>
                    <strong class="font-mono tabular-nums" style="flex-shrink:0;">${rec.score} pts · ${rec.accuracy}%</strong>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}
