import { addGamificationEvent } from './gamification.js';
import { CATEGORY_MAP, ELEMENT_CATEGORIES, PERIODIC_ELEMENTS, getElementGroupLabel } from './periodic-data.js';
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
// 4. NUMBER RUSH — Mathematical Arcade (Timer, Lives, Combo, Procedural)
// =====================================================================
function generateNumberRushQuestion(difficulty, levelWave) {
  const topics = ['aritmetika', 'kuadrat', 'pola', 'logika'];
  const topic = topics[Math.floor(Math.random() * topics.length)];
  const waveScale = Math.max(0, levelWave - 1);

  if (topic === 'aritmetika') {
    if (difficulty === 'easy') {
      const a = 6 + Math.floor(Math.random() * (14 + waveScale * 4));
      const b = 3 + Math.floor(Math.random() * (11 + waveScale * 3));
      const mode = Math.random();
      if (mode < 0.4) {
        return {
          topic: 'Operasi Hitung',
          prompt: `${a} + ${b} = ?`,
          answer: a + b,
          hint: 'Jumlahkan satuan terlebih dahulu lalu puluhan.',
          explanation: `${a} + ${b} = ${a + b}.`,
        };
      }
      if (mode < 0.75) {
        const big = Math.max(a, b) + 6;
        const small = Math.min(a, b);
        return {
          topic: 'Operasi Hitung',
          prompt: `${big} − ${small} = ?`,
          answer: big - small,
          hint: 'Hitung selisih kedua bilangan.',
          explanation: `${big} − ${small} = ${big - small}.`,
        };
      }
      const x = 3 + Math.floor(Math.random() * 8);
      const y = 2 + Math.floor(Math.random() * 7);
      return {
        topic: 'Operasi Hitung',
        prompt: `${x} × ${y} = ?`,
        answer: x * y,
        hint: 'Gunakan perkalian dasar.',
        explanation: `${x} × ${y} = ${x * y}.`,
      };
    }

    if (difficulty === 'medium') {
      const x = 4 + Math.floor(Math.random() * 9);
      const y = 3 + Math.floor(Math.random() * 8);
      const z = 2 + Math.floor(Math.random() * 14);
      const sign = Math.random() < 0.5 ? 1 : -1;
      const ans = x * y + sign * z;
      return {
        topic: 'Operasi Hitung',
        prompt: `${x} × ${y} ${sign > 0 ? '+' : '−'} ${z} = ?`,
        answer: ans,
        hint: 'Kerjakan perkalian lebih dahulu sesuai aturan prioritas operasi.',
        explanation: `${x} × ${y} = ${x * y}, lalu ${sign > 0 ? '+' : '−'} ${z} = ${ans}.`,
      };
    }

    // Hard: operasi campuran & pembagian bulat
    const div = 4 + Math.floor(Math.random() * 8);
    const quo = 5 + Math.floor(Math.random() * (9 + waveScale * 2));
    const num = div * quo;
    const add = 3 + Math.floor(Math.random() * 12);
    const mul = 2 + Math.floor(Math.random() * 4);
    const ans = quo - add * mul;
    return {
      topic: 'Operasi Hitung',
      prompt: `(${num} ÷ ${div}) − (${add} × ${mul}) = ?`,
      answer: ans,
      hint: 'Selesaikan tiap tanda kurung sebelum mengurangkan (jawaban bisa negatif).',
      explanation: `${num} ÷ ${div} = ${quo}, ${add} × ${mul} = ${add * mul}, sehingga ${quo} − ${add * mul} = ${ans}.`,
    };
  }

  if (topic === 'kuadrat') {
    if (difficulty === 'easy') {
      const r = 2 + Math.floor(Math.random() * 8);
      if (Math.random() < 0.5) {
        return {
          topic: 'Kuadrat & Aljabar',
          prompt: `Nilai x² jika x = ${r} adalah ?`,
          answer: r * r,
          hint: `Kalikan ${r} dengan ${r}.`,
          explanation: `${r}² = ${r} × ${r} = ${r * r}.`,
        };
      }
      const c = 1 + Math.floor(Math.random() * 6);
      return {
        topic: 'Kuadrat & Aljabar',
        prompt: `Jika f(x) = x² + ${c}, maka f(${r}) = ?`,
        answer: r * r + c,
        hint: `Substitusikan x = ${r} ke dalam fungsi.`,
        explanation: `f(${r}) = ${r}² + ${c} = ${r * r} + ${c} = ${r * r + c}.`,
      };
    }

    if (difficulty === 'medium') {
      // Diskriminan atau jumlah/kali akar
      if (Math.random() < 0.5) {
        const a = 1 + Math.floor(Math.random() * 3);
        const b = 4 + Math.floor(Math.random() * 6);
        const c = 1 + Math.floor(Math.random() * 4);
        const disc = b * b - 4 * a * c;
        return {
          topic: 'Persamaan Kuadrat',
          prompt: `Diskriminan D = b² − 4ac untuk ${a === 1 ? '' : a}x² + ${b}x + ${c} = 0 adalah ?`,
          answer: disc,
          hint: `Hitung (${b})² − 4(${a})(${c}).`,
          explanation: `D = ${b}² − 4·${a}·${c} = ${b * b} − ${4 * a * c} = ${disc}.`,
        };
      }
      const r1 = 2 + Math.floor(Math.random() * 7);
      const r2 = 1 + Math.floor(Math.random() * 6);
      const sum = r1 + r2;
      const prod = r1 * r2;
      return {
        topic: 'Persamaan Kuadrat',
        prompt: `x₁ + x₂ dari x² − ${sum}x + ${prod} = 0 adalah ?`,
        answer: sum,
        hint: 'Gunakan teorema Vieta: x₁ + x₂ = -b/a.',
        explanation: `Pada x² − ${sum}x + ${prod} = 0, nilai -b/a = ${sum}/1 = ${sum}.`,
      };
    }

    // Hard: nilai maksimum/minimum atau sumbu simetri / diskriminan negatif
    const a = 1 + Math.floor(Math.random() * 3);
    const xv = 2 + Math.floor(Math.random() * 5);
    const b = -2 * a * xv;
    const c = 2 + Math.floor(Math.random() * 8);
    if (Math.random() < 0.5) {
      return {
        topic: 'Persamaan Kuadrat',
        prompt: `Sumbu simetri xₚ untuk y = ${a === 1 ? '' : a}x² − ${Math.abs(b)}x + ${c} adalah ?`,
        answer: xv,
        hint: 'Gunakan rumus xₚ = -b / (2a).',
        explanation: `xₚ = -(${b}) / (2·${a}) = ${-b} / ${2 * a} = ${xv}.`,
      };
    }
    const val = a * xv * xv + b * xv + c;
    return {
      topic: 'Persamaan Kuadrat',
      prompt: `Nilai minimum y = ${a === 1 ? '' : a}x² − ${Math.abs(b)}x + ${c} (pada x = ${xv}) adalah ?`,
      answer: val,
      hint: `Substitusikan x = ${xv} ke persamaan kuadrat.`,
      explanation: `y = ${a}(${xv})² − ${Math.abs(b)}(${xv}) + ${c} = ${val}.`,
    };
  }

  if (topic === 'pola') {
    if (difficulty === 'easy') {
      const start = 2 + Math.floor(Math.random() * 8);
      const diff = 2 + Math.floor(Math.random() * 6);
      const seq = [start, start + diff, start + 2 * diff, start + 3 * diff];
      const ans = start + 4 * diff;
      return {
        topic: 'Pola Bilangan',
        prompt: `Lanjutkan barisan: ${seq.join(', ')}, ... ?`,
        answer: ans,
        hint: 'Perhatikan selisih tetap antar suku berurutan.',
        explanation: `Beda barisan aritmetika ini +${diff}, sehingga ${seq[3]} + ${diff} = ${ans}.`,
      };
    }
    if (difficulty === 'medium') {
      if (Math.random() < 0.5) {
        const s = 2 + Math.floor(Math.random() * 3);
        const r = 2;
        const seq = [s, s * r, s * r * r, s * r * r * r];
        const ans = s * 16;
        return {
          topic: 'Pola Bilangan',
          prompt: `Lanjutkan barisan geometri: ${seq.join(', ')}, ... ?`,
          answer: ans,
          hint: 'Perhatikan rasio pengali antar suku.',
          explanation: `Setiap suku dikalikan ${r}, sehingga ${seq[3]} × ${r} = ${ans}.`,
        };
      }
      // Pola bertingkat +2, +4, +6, +8
      const base = 1 + Math.floor(Math.random() * 6);
      const s1 = base;
      const s2 = s1 + 2;
      const s3 = s2 + 4;
      const s4 = s3 + 6;
      const ans = s4 + 8;
      return {
        topic: 'Pola Bilangan',
        prompt: `Pola bertingkat: ${s1}, ${s2}, ${s3}, ${s4}, ... ?`,
        answer: ans,
        hint: 'Selisih antar suku bertambah 2 setiap langkah (+2, +4, +6, ...).',
        explanation: `Setelah +6 maka langkah berikut +8: ${s4} + 8 = ${ans}.`,
      };
    }
    // Hard: Fibonacci variasi atau kuadrat + selisih
    const a = 2 + Math.floor(Math.random() * 4);
    const b = a + 2 + Math.floor(Math.random() * 4);
    const c = a + b;
    const d = b + c;
    const ans = c + d;
    return {
      topic: 'Pola Bilangan',
      prompt: `Pola penjumlahan dua suku sebelumnya: ${a}, ${b}, ${c}, ${d}, ... ?`,
      answer: ans,
      hint: 'Jumlahkan dua bilangan terakhir.',
      explanation: `${c} + ${d} = ${ans}.`,
    };
  }

  // topic === 'logika' (logika & bilangan biner)
  if (difficulty === 'easy') {
    const dec = 3 + Math.floor(Math.random() * 13);
    return {
      topic: 'Logika & Biner',
      prompt: `Nilai desimal dari bilangan biner ${dec.toString(2)}₂ adalah ?`,
      answer: dec,
      hint: 'Gunakan bobot posisi biner dari kanan: 1, 2, 4, 8.',
      explanation: `${dec.toString(2)}₂ dalam basis 10 bernilai ${dec}.`,
    };
  }
  if (difficulty === 'medium') {
    const a = 5 + Math.floor(Math.random() * 11);
    const b = 3 + Math.floor(Math.random() * 9);
    return {
      topic: 'Logika & Biner',
      prompt: `Jika x + y = ${a + b} dan x − y = ${a - b}, berapakah nilai 2x ?`,
      answer: 2 * a,
      hint: 'Jumlahkan kedua persamaan sekaligus!',
      explanation: `(x + y) + (x − y) = 2x = ${(a + b) + (a - b)}.`,
    };
  }
  // Hard: kombinasi logika biner / modulo
  const num = 20 + Math.floor(Math.random() * 35);
  const mod = 5 + Math.floor(Math.random() * 5);
  const rem = num % mod;
  return {
    topic: 'Logika & Modulo',
    prompt: `Berapa sisa pembagian (modulo) ${num} mod ${mod} ?`,
    answer: rem,
    hint: `Cari kelipatan ${mod} terbesar yang ≤ ${num}, lalu hitung sisanya.`,
    explanation: `${num} = ${Math.floor(num / mod)} × ${mod} + ${rem}, maka ${num} mod ${mod} = ${rem}.`,
  };
}

export function mountNumberRushGame(hostEl, onInteract) {
  let difficulty = 'easy';
  let status = 'idle'; // 'idle' | 'playing' | 'won' | 'lost'
  let score = 0;
  let lives = 3;
  let maxLives = 3;
  let combo = 0;
  let bestCombo = 0;
  let solvedCount = 0;
  let attemptCount = 0;
  let targetSolved = 12;
  let timeLeft = 75;
  let totalTime = 75;
  let timerId = null;
  let question = null;
  let qStartTime = 0;
  let inputBuffer = '';
  let lastFeedback = null;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function currentWave() {
    return 1 + Math.floor(solvedCount / 4);
  }

  function finishSession(won) {
    stopTimer();
    status = won ? 'won' : 'lost';
    const accuracy = attemptCount > 0 ? Math.min(100, Math.round((solvedCount / attemptCount) * 100)) : 0;
    const finalTimeBonus = won ? timeLeft * 4 + lives * 35 : 0;
    score += finalTimeBonus;
    addGamificationEvent({
      type: 'game_complete',
      gameId: 'number_rush',
      gameTitle: 'Number Rush',
      score,
      accuracy,
      extra: { difficulty, bestCombo, level: currentWave() },
    });
    render();
  }

  function nextQuestion() {
    question = generateNumberRushQuestion(difficulty, currentWave());
    qStartTime = Date.now();
    inputBuffer = '';
  }

  function startGame() {
    maxLives = difficulty === 'easy' ? 4 : 3;
    lives = maxLives;
    targetSolved = difficulty === 'hard' ? 16 : difficulty === 'medium' ? 14 : 12;
    totalTime = difficulty === 'hard' ? 60 : difficulty === 'medium' ? 70 : 75;
    timeLeft = totalTime;
    score = 0;
    combo = 0;
    bestCombo = 0;
    solvedCount = 0;
    attemptCount = 0;
    lastFeedback = null;
    status = 'playing';
    nextQuestion();
    render();

    stopTimer();
    timerId = window.setInterval(() => {
      timeLeft -= 1;
      const tEl = hostEl.querySelector('#nr-timer');
      const barEl = hostEl.querySelector('#nr-timer-bar');
      if (tEl) {
        tEl.textContent = `${Math.max(0, timeLeft)} dtk`;
        tEl.style.color = timeLeft <= 12 ? 'var(--rose-text)' : 'var(--cyan-text)';
      }
      if (barEl) {
        barEl.style.width = `${Math.max(0, Math.round((timeLeft / totalTime) * 100))}%`;
        barEl.style.backgroundColor = timeLeft <= 12 ? '#e11d48' : '#0891b2';
      }
      if (timeLeft <= 0 && status === 'playing') {
        finishSession(solvedCount >= Math.ceil(targetSolved * 0.6));
      }
    }, 1000);
  }

  function appendDigit(ch) {
    if (status !== 'playing') return;
    if (ch === '-') {
      inputBuffer = inputBuffer.startsWith('-') ? inputBuffer.slice(1) : `-${inputBuffer}`;
    } else if (inputBuffer.length < 7) {
      inputBuffer += ch;
    }
    const disp = hostEl.querySelector('#nr-input-display');
    if (disp) disp.textContent = inputBuffer || '?';
  }

  function popDigit() {
    if (status !== 'playing' || !inputBuffer.length) return;
    inputBuffer = inputBuffer.slice(0, -1);
    const disp = hostEl.querySelector('#nr-input-display');
    if (disp) disp.textContent = inputBuffer || '?';
  }

  function submitAnswer() {
    if (status !== 'playing' || !question) return;
    if (!inputBuffer || inputBuffer === '-') return;
    onInteract();
    const val = Number(inputBuffer);
    attemptCount += 1;

    if (val === question.answer) {
      solvedCount += 1;
      combo += 1;
      if (combo > bestCombo) bestCombo = combo;
      const elapsedSec = (Date.now() - qStartTime) / 1000;
      const speedBonus = elapsedSec <= 3 ? 25 : elapsedSec <= 6 ? 15 : 5;
      const mult = Math.min(4, 1 + Math.floor((combo - 1) / 2));
      const basePts = difficulty === 'hard' ? 45 : difficulty === 'medium' ? 35 : 25;
      const gained = (basePts + speedBonus) * mult;
      score += gained;
      lastFeedback = {
        ok: true,
        text: `Benar! +${gained} pts (${mult}× kombo). ${question.explanation}`,
      };
      if (solvedCount >= targetSolved) {
        finishSession(true);
        return;
      }
    } else {
      combo = 0;
      lives -= 1;
      lastFeedback = {
        ok: false,
        text: `Kurang tepat (jawaban Anda: ${val}). ${question.explanation}`,
      };
      if (lives <= 0) {
        finishSession(false);
        return;
      }
    }

    nextQuestion();
    render();
  }

  const onKeyDown = (e) => {
    if (status !== 'playing') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      appendDigit(e.key);
    } else if (e.key === '-') {
      e.preventDefault();
      appendDigit('-');
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      popDigit();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submitAnswer();
    }
  };
  window.addEventListener('keydown', onKeyDown);

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Mathematical Arcade · Kecepatan &amp; Akurasi</p>
            <h3 style="font-size:18px;font-weight:700;">Number Rush</h3>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Jawab tantangan cepat operasi hitung, aljabar kuadrat, pola bilangan, hingga logika biner/modulo menggunakan numpad atau keyboard sebelum waktu dan nyawa habis!
            Jawab cepat beruntun untuk mengaktifkan pengali kombo hingga <strong>4×</strong>.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${[
              { id: 'easy', label: 'Easy (12 soal · 75 dtk · 4 nyawa)' },
              { id: 'medium', label: 'Medium (14 soal · 70 dtk · 3 nyawa)' },
              { id: 'hard', label: 'Hard (16 soal · 60 dtk · 3 nyawa)' },
            ]
              .map(
                (d) => `
              <button type="button" data-nr-diff="${d.id}" class="btn btn-secondary btn-sm ${
                  difficulty === d.id ? 'is-active' : ''
                }">${d.label}</button>
            `
              )
              .join('')}
          </div>
          <div>
            <button type="button" id="nr-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Number Rush</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-nr-diff]').forEach((b) =>
        b.addEventListener('click', () => {
          difficulty = b.getAttribute('data-nr-diff');
          render();
        })
      );
      hostEl.querySelector('#nr-start-btn')?.addEventListener('click', () => {
        onInteract();
        startGame();
      });
      return;
    }

    if (status === 'won' || status === 'lost') {
      const accuracy = attemptCount > 0 ? Math.min(100, Math.round((solvedCount / attemptCount) * 100)) : 0;
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:700;color:${status === 'won' ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                ${status === 'won' ? 'Misi Number Rush Berhasil!' : 'Sesi Berakhir'}
              </p>
              <h3 style="font-size:19px;font-weight:700;">
                ${status === 'won' ? 'Refleks &amp; Hitung Cepat Teruji!' : 'Nyawa atau Waktu Habis'}
              </h3>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" id="nr-mode-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
              <button type="button" id="nr-replay-btn" class="btn btn-primary btn-sm">
                ${iconHtml('RotateCcw', 14)}
                <span>Main Lagi</span>
              </button>
            </div>
          </div>

          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Skor Total</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Soal Selesai</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${solvedCount}/${targetSolved}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kombo Tertinggi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--cyan-text);">${bestCombo}×</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}%</p>
            </div>
          </div>

          ${
            lastFeedback
              ? `<div class="quiz-feedback ${lastFeedback.ok ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">${escapeHtml(
                  lastFeedback.text
                )}</div>`
              : ''
          }
        </div>
      `;
      hostEl.querySelector('#nr-replay-btn')?.addEventListener('click', startGame);
      hostEl.querySelector('#nr-mode-btn')?.addEventListener('click', () => {
        status = 'idle';
        render();
      });
      return;
    }

    const mult = Math.min(4, 1 + Math.floor(combo / 2));
    const timerPct = Math.max(0, Math.round((timeLeft / totalTime) * 100));
    const hearts = Array.from({ length: maxLives }, (_, idx) => (idx < lives ? '♥' : '♡')).join(' ');

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--rose-text);">
              Number Rush · Wave ${currentWave()} · Target ${solvedCount}/${targetSolved}
            </p>
            <h3 style="font-size:16.5px;font-weight:700;">Topik: ${escapeHtml(question.topic)}</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--rose-text);" title="Sisa nyawa">${hearts}</span>
            <span id="nr-timer" class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--cyan-text);">${timeLeft} dtk</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--emerald-text);">Kombo ${combo} (${mult}×)</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--amber-text);">Skor: ${score}</span>
            <button type="button" id="nr-exit-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
          </div>
        </div>

        <div class="progress-track">
          <div id="nr-timer-bar" class="progress-fill" style="width:${timerPct}%;background-color:#0891b2;"></div>
        </div>

        <div class="nr-arena-grid">
          <div class="nr-prompt-box">
            <span style="font-size:11.5px;font-weight:600;color:var(--text-muted);">${escapeHtml(question.topic)} · Wave ${currentWave()}</span>
            <p class="nr-equation font-mono">${escapeHtml(question.prompt)}</p>
            <div class="nr-answer-slot">
              <span style="font-size:12px;color:var(--text-muted);">Jawaban:</span>
              <span id="nr-input-display" class="nr-input-val font-mono tabular-nums">${escapeHtml(inputBuffer || '?')}</span>
            </div>
            <p style="font-size:12px;color:var(--text-secondary);">Petunjuk: ${escapeHtml(question.hint)}</p>
            ${
              lastFeedback
                ? `<div class="quiz-feedback ${lastFeedback.ok ? 'is-correct' : 'is-wrong'}" style="margin-top:4px;font-size:12px;">${escapeHtml(
                    lastFeedback.text
                  )}</div>`
                : ''
            }
          </div>

          <div class="nr-keypad" role="group" aria-label="Numpad Number Rush">
            ${['7', '8', '9', '4', '5', '6', '1', '2', '3', '-', '0', 'DEL']
              .map(
                (k) => `
              <button type="button" data-nr-key="${k}" class="nr-key-btn font-mono ${
                  k === 'DEL' ? 'is-fn' : ''
                }">${k === 'DEL' ? '⌫' : k}</button>
            `
              )
              .join('')}
            <button type="button" id="nr-submit-btn" class="btn btn-primary nr-submit-btn">
              <span>Kirim (Enter)</span>
            </button>
          </div>
        </div>
      </div>
    `;

    hostEl.querySelector('#nr-exit-btn')?.addEventListener('click', () => {
      stopTimer();
      status = 'idle';
      render();
    });
    hostEl.querySelectorAll('[data-nr-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-nr-key');
        if (k === 'DEL') popDigit();
        else if (k) appendDigit(k);
      });
    });
    hostEl.querySelector('#nr-submit-btn')?.addEventListener('click', submitAnswer);
  }

  render();
  return () => stopTimer();
}

// =====================================================================
// 5. PERIODIC TABLE CHALLENGE — 118 Unsur IUPAC (2 Mode Tantangan)
// =====================================================================
const CLASSIFY_BUCKETS = [
  { id: 'alkali', label: 'Logam Alkali' },
  { id: 'alkaline-earth', label: 'Alkali Tanah' },
  { id: 'transition', label: 'Logam Transisi' },
  { id: 'post-transition', label: 'Pascatransisi' },
  { id: 'metalloid', label: 'Metaloid' },
  { id: 'nonmetal', label: 'Nonlogam' },
  { id: 'halogen', label: 'Halogen' },
  { id: 'noble-gas', label: 'Gas Mulia' },
  { id: 'lanthanide', label: 'Lantanida' },
  { id: 'actinide', label: 'Aktinida' },
];

export function mountPeriodicChallengeGame(hostEl, onInteract) {
  let difficulty = 'easy';
  let playMode = 'mixed'; // 'mixed' | 'locate' | 'classify'
  let status = 'idle';
  let rounds = [];
  let roundIdx = 0;
  let score = 0;
  let lives = 3;
  let maxLives = 3;
  let correctCount = 0;
  let answered = false;
  let pickedAnswer = null;

  function buildRounds() {
    const total = difficulty === 'hard' ? 10 : difficulty === 'medium' ? 8 : 6;
    const pool =
      difficulty === 'easy'
        ? PERIODIC_ELEMENTS.filter((e) => e.period <= 4 && e.gridRow <= 4)
        : difficulty === 'medium'
        ? PERIODIC_ELEMENTS.filter((e) => e.period <= 6 && e.gridRow <= 6)
        : PERIODIC_ELEMENTS; // Seluruh 118 unsur IUPAC

    const chosen = shuffleArray(pool).slice(0, total);
    return chosen.map((el, idx) => {
      const type = playMode === 'mixed' ? (idx % 2 === 0 ? 'locate' : 'classify') : playMode;
      if (type === 'locate') {
        const grp = getElementGroupLabel(el);
        const clue =
          difficulty === 'easy'
            ? `Temukan ${el.name} (${el.category}) di Periode ${el.period}, Golongan ${grp} (Z = ${el.atomicNumber}).`
            : difficulty === 'medium'
            ? `Konfigurasi elektron ${el.electronConfig} · Periode ${el.period} · Blok ${el.block} · Massa ${el.atomicMass}. Klik posisinya!`
            : `Blok ${el.block} · ${el.shells.length} kulit (${el.shells.join('·')}) · ${el.valenceElectrons} e⁻ valensi · Wujud ${el.phase} · ${el.uses.slice(0, 72)}...`;
        return { type: 'locate', el, clue };
      }
      // Classify mode: pastikan kategori yang tidak terpakai pada pool tetap aman, pakai bucket representatif
      const activeCats =
        difficulty === 'easy'
          ? ['alkali', 'alkaline-earth', 'transition', 'metalloid', 'nonmetal', 'halogen', 'noble-gas']
          : ELEMENT_CATEGORIES.map((c) => c.id);
      let targetEl = el;
      if (!activeCats.includes(targetEl.categoryId)) {
        const fallback = pool.find((p) => activeCats.includes(p.categoryId));
        if (fallback) targetEl = fallback;
      }
      return {
        type: 'classify',
        el: targetEl,
        buckets: CLASSIFY_BUCKETS.filter((b) => activeCats.includes(b.id) || b.id === targetEl.categoryId),
      };
    });
  }

  function startGame() {
    rounds = buildRounds();
    roundIdx = 0;
    score = 0;
    maxLives = difficulty === 'easy' ? 4 : 3;
    lives = maxLives;
    correctCount = 0;
    answered = false;
    pickedAnswer = null;
    status = 'playing';
    render();
  }

  function finishGame(won) {
    status = won ? 'won' : 'lost';
    const done = Math.max(1, roundIdx + (answered ? 1 : 0));
    const accuracy = Math.min(100, Math.round((correctCount / rounds.length) * 100));
    addGamificationEvent({
      type: 'game_complete',
      gameId: 'periodic_challenge',
      gameTitle: 'Periodic Table Challenge',
      score,
      accuracy,
      extra: { difficulty, level: done },
    });
    render();
  }

  function submitChoice(val) {
    if (status !== 'playing' || answered) return;
    onInteract();
    const cur = rounds[roundIdx];
    answered = true;
    pickedAnswer = val;

    const isCorrect =
      cur.type === 'locate' ? Number(val) === cur.el.atomicNumber : String(val) === cur.el.categoryId;

    if (isCorrect) {
      correctCount += 1;
      const pts = difficulty === 'hard' ? 85 : difficulty === 'medium' ? 65 : 50;
      score += pts;
    } else {
      lives -= 1;
      if (lives <= 0) {
        render();
        return;
      }
    }
    render();
  }

  function advanceRound() {
    if (lives <= 0) {
      finishGame(false);
      return;
    }
    roundIdx += 1;
    if (roundIdx >= rounds.length) {
      finishGame(true);
      return;
    }
    answered = false;
    pickedAnswer = null;
    render();
  }

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Science Challenge · 118 Unsur IUPAC</p>
            <h3 style="font-size:18px;font-weight:700;">Periodic Table Challenge</h3>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Kuasai seluruh 118 unsur tabel periodik melalui dua mode interaktif: <strong>Lacak Posisi Unsur</strong> di peta periodik serta <strong>Klasifikasi Kategori Unsur</strong> (Alkali, Transisi, Halogen, Gas Mulia, Lantanida, Aktinida, dll).
          </p>
          <div class="grid-2" style="gap:12px;">
            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Mode Tantangan</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${[
                  { id: 'mixed', label: 'Campuran (2 Mode)' },
                  { id: 'locate', label: 'Lacak di Peta Periodik' },
                  { id: 'classify', label: 'Klasifikasi Kategori' },
                ]
                  .map(
                    (m) => `
                  <button type="button" data-pc-mode="${m.id}" class="btn btn-secondary btn-sm ${
                      playMode === m.id ? 'is-active' : ''
                    }">${m.label}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div class="subcard" style="padding:12px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Tingkat Kesulitan</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${[
                  { id: 'easy', label: 'Easy (Periode 1–4)' },
                  { id: 'medium', label: 'Medium (Periode 1–6)' },
                  { id: 'hard', label: 'Hard (118 Unsur Penuh)' },
                ]
                  .map(
                    (d) => `
                  <button type="button" data-pc-diff="${d.id}" class="btn btn-secondary btn-sm ${
                      difficulty === d.id ? 'is-active' : ''
                    }">${d.label}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
          <div>
            <button type="button" id="pc-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Tantangan Periodik</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-pc-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          playMode = b.getAttribute('data-pc-mode');
          render();
        })
      );
      hostEl.querySelectorAll('[data-pc-diff]').forEach((b) =>
        b.addEventListener('click', () => {
          difficulty = b.getAttribute('data-pc-diff');
          render();
        })
      );
      hostEl.querySelector('#pc-start-btn')?.addEventListener('click', () => {
        onInteract();
        startGame();
      });
      return;
    }

    if (status === 'won' || status === 'lost') {
      const accuracy = Math.min(100, Math.round((correctCount / rounds.length) * 100));
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:700;color:${status === 'won' ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                ${status === 'won' ? 'Eksplorasi Periodik Selesai!' : 'Nyawa Habis'}
              </p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Periodic Table Challenge</h3>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" id="pc-mode-btn" class="btn btn-secondary btn-sm">Ganti Mode</button>
              <button type="button" id="pc-replay-btn" class="btn btn-primary btn-sm">
                ${iconHtml('RotateCcw', 14)}
                <span>Main Lagi</span>
              </button>
            </div>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Skor Total</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Jawaban Tepat</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${correctCount}/${rounds.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}%</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Sisa Nyawa</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--rose-text);">${lives}/${maxLives}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#pc-replay-btn')?.addEventListener('click', startGame);
      hostEl.querySelector('#pc-mode-btn')?.addEventListener('click', () => {
        status = 'idle';
        render();
      });
      return;
    }

    const cur = rounds[roundIdx];
    const el = cur.el;
    const isCorrect =
      answered && (cur.type === 'locate' ? Number(pickedAnswer) === el.atomicNumber : pickedAnswer === el.categoryId);
    const hearts = Array.from({ length: maxLives }, (_, i) => (i < lives ? '♥' : '♡')).join(' ');

    let bodyHtml = '';
    if (cur.type === 'locate') {
      const gridPool =
        difficulty === 'easy'
          ? PERIODIC_ELEMENTS.filter((e) => e.period <= 4 && e.gridRow <= 4)
          : difficulty === 'medium'
          ? PERIODIC_ELEMENTS.filter((e) => e.period <= 6 && e.gridRow <= 6)
          : PERIODIC_ELEMENTS;
      const maxRow = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 7;
      const hideSym = difficulty === 'hard';

      bodyHtml = `
        <div class="subcard" style="padding:12px 14px;border-color:var(--amber-border);background:var(--amber-soft);">
          <p style="font-size:11.5px;font-weight:700;color:var(--amber-text);">Mode 1 — Lacak Posisi Unsur di Tabel Periodik:</p>
          <p style="margin-top:3px;font-size:13.5px;font-weight:600;color:var(--text-primary);">${escapeHtml(cur.clue)}</p>
        </div>
        <div class="ptable-scroll" style="margin-top:0;">
          <div class="mini-ptable-grid" role="grid" aria-label="Peta periodik interaktif">
            <div class="ptable-group-hdr">P\\G</div>
            ${Array.from({ length: 18 }, (_, i) => `<div class="ptable-group-hdr">${i + 1}</div>`).join('')}
            ${Array.from({ length: maxRow }, (_, r) => `<div class="ptable-period-hdr" style="grid-column:1;grid-row:${r + 2};">${r + 1}</div>`).join('')}
            ${
              difficulty === 'hard'
                ? `<div class="ptable-period-hdr" style="grid-column:1;grid-row:10;" title="Deret Lantanida">La*</div>
                   <div class="ptable-period-hdr" style="grid-column:1;grid-row:11;" title="Deret Aktinida">Ac*</div>`
                : ''
            }
            ${gridPool
              .map((item) => {
                const hit = answered && item.atomicNumber === el.atomicNumber;
                const miss = answered && item.atomicNumber === Number(pickedAnswer) && !hit;
                const showSym = !hideSym || hit || miss;
                return `
                  <button
                    type="button"
                    data-pc-pick="${item.atomicNumber}"
                    class="mini-ptable-cell cat-${item.categoryId} ${hit ? 'is-target-hit' : ''} ${miss ? 'is-target-miss' : ''}"
                    style="grid-column:${item.gridCol + 1};grid-row:${item.gridRow + 1};"
                    ${answered ? 'disabled' : ''}
                    title="Z=${item.atomicNumber} · Golongan ${item.group}, Periode ${item.period}"
                  >
                    <span class="font-mono" style="font-size:8.5px;opacity:0.78;">${hideSym && !answered ? `P${item.period}` : item.atomicNumber}</span>
                    <span style="font-size:11.5px;font-weight:700;line-height:1.1;">${showSym ? escapeHtml(item.symbol) : '?'}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="subcard" style="padding:14px 16px;border-color:var(--cyan-border);background:var(--cyan-soft);">
          <p style="font-size:11.5px;font-weight:700;color:var(--cyan-text);">Mode 2 — Klasifikasikan Unsur Berikut ke Kategorinya:</p>
          <div style="margin-top:10px;display:flex;flex-wrap:wrap;align-items:center;gap:16px;">
            <div class="subcard" style="padding:12px 16px;min-width:110px;text-align:center;background:var(--bg-surface);">
              <span class="font-mono" style="font-size:11px;color:var(--text-muted);">Z = ${el.atomicNumber}</span>
              <p style="font-size:28px;font-weight:800;line-height:1.1;">${escapeHtml(el.symbol)}</p>
              <p style="font-size:13px;font-weight:700;">${escapeHtml(el.name)}</p>
              <span class="font-mono" style="font-size:10.5px;color:var(--text-muted);">Ar ${escapeHtml(el.atomicMass)}</span>
            </div>
            <div style="flex:1;min-width:210px;display:flex;flex-direction:column;gap:5px;font-size:12.5px;">
              <p><strong>Golongan / Periode:</strong> ${escapeHtml(getElementGroupLabel(el))} · Periode ${el.period} (Blok ${escapeHtml(el.block)})</p>
              <p><strong>Konfigurasi:</strong> <span class="font-mono">${escapeHtml(el.electronConfig)}</span> (${escapeHtml(el.valenceElectrons)} e⁻ valensi)</p>
              <p style="color:var(--text-secondary);"><strong>Sifat:</strong> ${escapeHtml(el.chemicalProps)}</p>
            </div>
          </div>
        </div>
        <div class="pc-bucket-grid">
          ${cur.buckets
            .map((b) => {
              const hit = answered && b.id === el.categoryId;
              const miss = answered && b.id === pickedAnswer && !hit;
              return `
                <button
                  type="button"
                  data-pc-pick="${b.id}"
                  class="pc-bucket-btn cat-${b.id} ${hit ? 'is-target-hit' : ''} ${miss ? 'is-target-miss' : ''}"
                  ${answered ? 'disabled' : ''}
                >
                  <span style="font-size:13px;font-weight:700;">${escapeHtml(b.label)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">
              Periodic Table Challenge · Soal ${roundIdx + 1}/${rounds.length} · ${difficulty.toUpperCase()}
            </p>
            <h3 style="font-size:16.5px;font-weight:700;">${
              cur.type === 'locate' ? 'Lacak Letak Unsur pada Tabel' : 'Tentukan Klasifikasi Kategori Unsur'
            }</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--rose-text);">${hearts}</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--amber-text);">Skor: ${score}</span>
            <button type="button" id="pc-exit-btn" class="btn btn-secondary btn-sm">Ganti Mode</button>
          </div>
        </div>

        ${bodyHtml}

        ${
          answered
            ? `
          <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">
              ${
                isCorrect
                  ? `Tepat! ${escapeHtml(el.name)} (${escapeHtml(el.symbol)}) berada di ${escapeHtml(el.category)}.`
                  : `Kurang Tepat — Unsur ${escapeHtml(el.name)} (${escapeHtml(el.symbol)}, Z=${el.atomicNumber}) termasuk ${escapeHtml(el.category)} pada Golongan ${escapeHtml(getElementGroupLabel(el))}, Periode ${el.period}.`
              }
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">Kegunaan: ${escapeHtml(el.uses)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="pc-next-btn" class="btn btn-primary btn-sm">
              <span>${lives <= 0 ? 'Lihat Hasil' : roundIdx + 1 < rounds.length ? 'Tantangan Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;

    hostEl.querySelector('#pc-exit-btn')?.addEventListener('click', () => {
      status = 'idle';
      render();
    });
    hostEl.querySelector('#pc-next-btn')?.addEventListener('click', advanceRound);
    hostEl.querySelectorAll('[data-pc-pick]').forEach((btn) => {
      btn.addEventListener('click', () => submitChoice(btn.getAttribute('data-pc-pick')));
    });
  }

  render();
  return () => {};
}

// =====================================================================
// 6. LOGIC CIRCUIT — INPUT → PROCESS → OUTPUT Interactive Signal Puzzle
// =====================================================================
const LOGIC_CIRCUIT_LEVELS = {
  easy: [
    {
      title: 'Kalkulator Penjumlahan Biner 1-Bit',
      scenario: 'Bangun sirkuit penjumlahan dua sinyal input biner (1 + 1) menjadi hasil keluaran biner yang benar.',
      slots: [
        { role: 'INPUT', label: 'Masukan Data', answerId: 'in_11', hint: 'Berikan dua bit input 1 dan 1.' },
        { role: 'PROCESS', label: 'Unit Pengolah', answerId: 'proc_add', hint: 'Operasi aritmetika penjumlahan biner.' },
        { role: 'OUTPUT', label: 'Hasil Keluaran', answerId: 'out_10', hint: '1₂ + 1₂ = 10₂ (nilai desimal 2).' },
      ],
      blocks: [
        { id: 'in_11', tag: 'INPUT', title: 'Bit A=1, B=1', desc: 'Dua sinyal masuk bernilai HIGH (1)' },
        { id: 'proc_add', tag: 'PROCESS', title: 'ALU: Adder (+)', desc: 'Menjumlahkan kedua sinyal biner' },
        { id: 'proc_sub', tag: 'PROCESS', title: 'ALU: Subtractor (−)', desc: 'Mengurangkan bit A dengan B' },
        { id: 'out_10', tag: 'OUTPUT', title: 'Sinyal 10₂ (2)', desc: 'Menghasilkan Carry=1, Sum=0' },
        { id: 'out_00', tag: 'OUTPUT', title: 'Sinyal 00₂ (0)', desc: 'Hasil bernilai nol' },
      ],
      explanation: 'Pada ALU Adder, 1₂ + 1₂ menghasilkan Carry 1 dan Sum 0 sehingga output menjadi 10₂ (2 dalam desimal).',
    },
    {
      title: 'Sistem Sensor Suhu Otomatis',
      scenario: 'Rakit sirkuit pengendali kipas pendingin saat suhu ruangan melebihi ambang batas 30 °C.',
      slots: [
        { role: 'INPUT', label: 'Sensor', answerId: 'in_temp', hint: 'Membaca besaran fisis suhu ruangan.' },
        { role: 'PROCESS', label: 'Pembanding Logika', answerId: 'proc_cmp', hint: 'Bandingkan apakah Suhu > 30 °C.' },
        { role: 'OUTPUT', label: 'Aktuator', answerId: 'out_fan', hint: 'Aktifkan perangkat pendingin.' },
      ],
      blocks: [
        { id: 'in_temp', tag: 'INPUT', title: 'Sensor Suhu (34 °C)', desc: 'Membaca suhu aktual lingkungan' },
        { id: 'in_mic', tag: 'INPUT', title: 'Mikrofon Audio', desc: 'Merekam getaran gelombang suara' },
        { id: 'proc_cmp', tag: 'PROCESS', title: 'Komparator: T > 30°C', desc: 'Evaluasi kondisi benar/salah (True)' },
        { id: 'out_fan', tag: 'OUTPUT', title: 'Kipas Pendingin ON', desc: 'Menurunkan suhu ruangan' },
        { id: 'out_prn', tag: 'OUTPUT', title: 'Cetak Dokumen', desc: 'Mengirim data teks ke printer' },
      ],
      explanation: 'Sensor suhu (Input) mengirim nilai 34 °C ke Komparator (Process) yang bernilai True (> 30 °C), memicu kipas ON (Output).',
    },
    {
      title: 'Konverter Desimal ke Biner',
      scenario: 'Ubah angka desimal 13₁₀ menjadi representasi biner melalui pembagian modulo 2 berulang.',
      slots: [
        { role: 'INPUT', label: 'Bilangan Awal', answerId: 'in_13', hint: 'Masukkan angka basis 10.' },
        { role: 'PROCESS', label: 'Algoritma Konversi', answerId: 'proc_mod', hint: 'Bagi 2 berulang dan catat sisa bagi.' },
        { role: 'OUTPUT', label: 'Hasil Biner', answerId: 'out_1101', hint: '13₁₀ = 8 + 4 + 0 + 1.' },
      ],
      blocks: [
        { id: 'in_13', tag: 'INPUT', title: 'Desimal 13₁₀', desc: 'Nilai bilangan basis sepuluh' },
        { id: 'proc_mod', tag: 'PROCESS', title: 'Bagi 2 & Modulo', desc: 'Sisa bagi dibaca dari bawah ke atas' },
        { id: 'proc_mul', tag: 'PROCESS', title: 'Kalikan 16', desc: 'Konversi tidak relevan untuk basis 2' },
        { id: 'out_1101', tag: 'OUTPUT', title: 'Biner 1101₂', desc: 'Representasi 4-bit valid untuk 13' },
        { id: 'out_1011', tag: 'OUTPUT', title: 'Biner 1011₂', desc: 'Bernilai 11 dalam desimal' },
      ],
      explanation: '13 ÷ 2 sisa 1, 6 ÷ 2 sisa 0, 3 ÷ 2 sisa 1, 1 ÷ 2 sisa 1 → dibaca terbalik menghasilkan 1101₂.',
    },
  ],
  medium: [
    {
      title: 'Gerbang Keamanan Pintu Lab (AND)',
      scenario: 'Pintu lab hanya terbuka jika KARTU RFID valid (1) DAN PIN benar (1) diproses gerbang logika AND.',
      slots: [
        { role: 'INPUT A', label: 'Kredensial 1', answerId: 'in_rfid', hint: 'Sinyal kartu identitas = 1.' },
        { role: 'INPUT B', label: 'Kredensial 2', answerId: 'in_pin', hint: 'Sinyal kata sandi PIN = 1.' },
        { role: 'LOGIC GATE', label: 'Gerbang Logika', answerId: 'gate_and', hint: 'Keduanya wajib bernilai 1.' },
        { role: 'OUTPUT', label: 'Respon Pintu', answerId: 'out_open', hint: 'Hasil logika 1 AND 1 = 1.' },
      ],
      blocks: [
        { id: 'in_rfid', tag: 'INPUT', title: 'RFID Valid (1)', desc: 'Kartu akses terdaftar terdeteksi' },
        { id: 'in_pin', tag: 'INPUT', title: 'PIN Benar (1)', desc: 'Kode keamanan terverifikasi' },
        { id: 'gate_and', tag: 'GATE', title: 'Gerbang AND', desc: 'Keluaran 1 hanya jika A=1 dan B=1' },
        { id: 'gate_xor', tag: 'GATE', title: 'Gerbang XOR', desc: 'Keluaran 0 jika A=1 dan B=1' },
        { id: 'out_open', tag: 'OUTPUT', title: 'Kunci Terbuka (1)', desc: 'Akses laboratorium diberikan' },
        { id: 'out_lock', tag: 'OUTPUT', title: 'Tetap Terkunci (0)', desc: 'Akses ditolak sistem' },
      ],
      explanation: 'Gerbang AND memastikan kedua syarat keamanan (1 AND 1 = 1) terpenuhi. Jika memakai XOR, 1 XOR 1 justru bernilai 0.',
    },
    {
      title: 'Alarm Kebocoran Gas & Asap (OR + NOT)',
      scenario: 'Sensor mendeteksi Gas=1 dan Asap=0. Rakit gerbang agar alarm aktif jika salah satu bahaya terdeteksi.',
      slots: [
        { role: 'INPUT', label: 'Data Sensor', answerId: 'in_gas', hint: 'Kondisi Gas=1, Asap=0.' },
        { role: 'GATE', label: 'Pemilih Sinyal', answerId: 'gate_or', hint: 'Aktif bila minimal satu input bernilai 1.' },
        { role: 'PROCESS', label: 'Pengendali Sirine', answerId: 'proc_relay', hint: 'Menguatkan sinyal logika ke alarm.' },
        { role: 'OUTPUT', label: 'Peringatan', answerId: 'out_alarm', hint: '1 OR 0 menghasilkan sirine aktif.' },
      ],
      blocks: [
        { id: 'in_gas', tag: 'INPUT', title: 'Gas=1, Asap=0', desc: 'Terdeteksi kebocoran gas metana' },
        { id: 'gate_or', tag: 'GATE', title: 'Gerbang OR', desc: 'Menghasilkan 1 jika salah satu input = 1' },
        { id: 'gate_and', tag: 'GATE', title: 'Gerbang AND', desc: 'Menghasilkan 0 karena Asap=0' },
        { id: 'proc_relay', tag: 'PROCESS', title: 'Driver Relai (ON)', desc: 'Menyalurkan arus ke indikator' },
        { id: 'out_alarm', tag: 'OUTPUT', title: 'Alarm Menyala (1)', desc: 'Peringatan evakuasi aktif' },
      ],
      explanation: 'Dengan gerbang OR, kondisi 1 OR 0 menghasilkan nilai 1 sehingga alarm bahaya tetap menyala.',
    },
    {
      title: 'Alur Eksekusi Gambar di Layar',
      scenario: 'Urutkan tahapan lengkap sistem komputer dari penangkapan klik mouse hingga tampil di monitor.',
      slots: [
        { role: 'INPUT', label: 'Perangkat Masukan', answerId: 'in_mouse', hint: 'Menangkap koordinat klik pengguna.' },
        { role: 'MEMORY', label: 'Memori Sementara', answerId: 'mem_ram', hint: 'Menyimpan frame buffer sementara.' },
        { role: 'PROCESS', label: 'Otak Komputasi', answerId: 'proc_cpu', hint: 'CPU/GPU merender piksel.' },
        { role: 'OUTPUT', label: 'Tampilan Visual', answerId: 'out_mon', hint: 'Menampilkan hasil ke pengguna.' },
      ],
      blocks: [
        { id: 'in_mouse', tag: 'INPUT', title: 'Mouse & Keyboard', desc: 'Mengirim sinyal perintah pengguna' },
        { id: 'mem_ram', tag: 'PROCESS', title: 'Muat ke RAM', desc: 'Menyediakan data cepat untuk prosesor' },
        { id: 'proc_cpu', tag: 'PROCESS', title: 'CPU & GPU Render', desc: 'Mengolah instruksi dan grafis' },
        { id: 'out_mon', tag: 'OUTPUT', title: 'Monitor LCD', desc: 'Menampilkan visual resolusi tinggi' },
        { id: 'out_ssd', tag: 'OUTPUT', title: 'Arsip Pita Kaset', desc: 'Media cadangan offline lambat' },
      ],
      explanation: 'Perintah dari perangkat Input dimuat ke RAM agar cepat diakses CPU/GPU (Process), lalu ditampilkan ke Monitor (Output).',
    },
  ],
  hard: [
    {
      title: 'Pipeline Siklus Fetch–Decode–Execute CPU',
      scenario: 'Susun jalur lengkap pemrosesan instruksi dari penyimpanan hingga hasil tersimpan kembali.',
      slots: [
        { role: 'INPUT', label: 'Ambil Instruksi', answerId: 'h_ram', hint: 'Program diambil dari RAM.' },
        { role: 'CONTROL', label: 'Terjemahkan', answerId: 'h_cu', hint: 'Control Unit membaca arti instruksi.' },
        { role: 'EXECUTION', label: 'Hitung Biner', answerId: 'h_alu', hint: 'ALU mengeksekusi operasi aritmetika.' },
        { role: 'OUTPUT', label: 'Tampilkan', answerId: 'h_out', hint: 'Kirim hasil olahan ke layar.' },
        { role: 'STORAGE', label: 'Simpan Permanen', answerId: 'h_ssd', hint: 'Data ditulis non-volatile.' },
      ],
      blocks: [
        { id: 'h_ram', tag: 'INPUT', title: 'Fetch dari RAM', desc: 'Mengambil kode mesin instruksi aktif' },
        { id: 'h_cu', tag: 'PROCESS', title: 'Control Unit (Decode)', desc: 'Menerjemahkan opcode & arah sinyal' },
        { id: 'h_alu', tag: 'PROCESS', title: 'ALU (Execute)', desc: 'Eksekusi aritmetika & logika biner' },
        { id: 'h_out', tag: 'OUTPUT', title: 'Output Monitor', desc: 'Visualisasi hasil komputasi' },
        { id: 'h_ssd', tag: 'STORAGE', title: 'Simpan ke SSD', desc: 'Menyimpan berkas secara permanen' },
        { id: 'h_rom', tag: 'PROCESS', title: 'Tulis ke ROM', desc: 'ROM bersifat read-only untuk firmware' },
      ],
      explanation: 'Siklus CPU mengambil instruksi di RAM, menerjemahkannya lewat Control Unit, mengeksekusi di ALU, menampilkan di Output, dan mengarsipkannya ke SSD.',
    },
    {
      title: 'Sistem Kendali Irigasi Cerdas (NAND + Timer)',
      scenario: 'Kelembapan tanah kering (Sensor=0), namun sistem hanya menyiram jika TIDAK sedang hujan (Hujan=0 → NOT=1). Rakit alurnya!',
      slots: [
        { role: 'INPUT', label: 'Status Lapangan', answerId: 'h2_in', hint: 'Tanah Kering (K=1) dan Tidak Hujan (H=0).' },
        { role: 'INVERTER', label: 'Pembalik Sinyal', answerId: 'h2_not', hint: 'Ubah H=0 (tidak hujan) menjadi izin 1.' },
        { role: 'LOGIC', label: 'Keputusan Pompa', answerId: 'h2_and', hint: 'Gabungkan Tanah Kering (1) AND Izin (1).' },
        { role: 'ACTUATOR', label: 'Katup Air', answerId: 'h2_valve', hint: 'Mengalirkan air irigasi.' },
        { role: 'LOG', label: 'Catatan Data', answerId: 'h2_log', hint: 'Mencatat riwayat penyiraman.' },
      ],
      blocks: [
        { id: 'h2_in', tag: 'INPUT', title: 'Kering=1, Hujan=0', desc: 'Pembacaan sensor kelembapan & hujan' },
        { id: 'h2_not', tag: 'GATE', title: 'Gerbang NOT (Hujan)', desc: 'Membalik Hujan=0 menjadi sinyal izin 1' },
        { id: 'h2_and', tag: 'GATE', title: 'Gerbang AND', desc: 'Kering(1) AND TidakHujan(1) → 1' },
        { id: 'h2_valve', tag: 'OUTPUT', title: 'Pompa Irigasi ON', desc: 'Menyiram tanaman otomatis' },
        { id: 'h2_log', tag: 'STORAGE', title: 'Log Database SD', desc: 'Menyimpan catatan waktu penyiraman' },
        { id: 'h2_or', tag: 'GATE', title: 'Gerbang NOR', desc: 'Menghasilkan 0 jika salah satu input = 1' },
      ],
      explanation: 'Gerbang NOT membalik sinyal Hujan=0 menjadi 1. Kemudian gerbang AND menggabungkan Kering(1) dan Izin(1) agar pompa aktif menyiram.',
    },
  ],
};

export function mountLogicCircuitGame(hostEl, onInteract) {
  let difficulty = 'easy';
  let status = 'idle';
  let levels = [];
  let levelIdx = 0;
  let placedIds = [];
  let selectedBlockId = null;
  let fuses = 4;
  let maxFuses = 4;
  let score = 0;
  let stageStates = []; // null | 'ok' | 'err' per slot
  let testFeedback = null;
  let levelSolved = false;
  let totalErrors = 0;

  function loadLevel(idx) {
    const cur = levels[idx];
    placedIds = new Array(cur.slots.length).fill(null);
    stageStates = new Array(cur.slots.length).fill(null);
    selectedBlockId = null;
    testFeedback = null;
    levelSolved = false;
  }

  function startGame() {
    levels = shuffleArray(LOGIC_CIRCUIT_LEVELS[difficulty] || LOGIC_CIRCUIT_LEVELS.easy);
    levelIdx = 0;
    maxFuses = difficulty === 'easy' ? 4 : 3;
    fuses = maxFuses;
    score = 0;
    totalErrors = 0;
    status = 'playing';
    loadLevel(0);
    render();
  }

  function assignBlockToSlot(blockId, slotIdx) {
    if (status !== 'playing' || levelSolved) return;
    onInteract();
    // Jika blok sudah ada di slot lain, pindahkan
    const existingIdx = placedIds.indexOf(blockId);
    if (existingIdx !== -1) {
      placedIds[existingIdx] = null;
    }
    placedIds[slotIdx] = blockId;
    selectedBlockId = null;
    stageStates = stageStates.map(() => null);
    testFeedback = null;
    render();
  }

  function clearSlot(slotIdx) {
    if (status !== 'playing' || levelSolved) return;
    if (placedIds[slotIdx]) {
      placedIds[slotIdx] = null;
      stageStates[slotIdx] = null;
      testFeedback = null;
      render();
    }
  }

  function testCircuit() {
    if (status !== 'playing' || levelSolved) return;
    const cur = levels[levelIdx];
    if (placedIds.some((id) => !id)) {
      testFeedback = { ok: false, text: 'Isi seluruh slot sirkuit dari Input hingga Output sebelum melakukan pengujian.' };
      render();
      return;
    }
    onInteract();

    let firstErrIdx = -1;
    stageStates = cur.slots.map((slot, idx) => {
      if (placedIds[idx] === slot.answerId) return 'ok';
      if (firstErrIdx === -1) firstErrIdx = idx;
      return 'err';
    });

    if (firstErrIdx === -1) {
      levelSolved = true;
      const base = difficulty === 'hard' ? 120 : difficulty === 'medium' ? 95 : 75;
      score += base + fuses * 12;
      testFeedback = {
        ok: true,
        text: `Sirkuit Terhubung Sempurna! ${cur.explanation}`,
      };
      render();
    } else {
      fuses -= 1;
      totalErrors += 1;
      const badSlot = cur.slots[firstErrIdx];
      testFeedback = {
        ok: false,
        text: `Sinyal terputus di tahap "${badSlot.role} (${badSlot.label})". Petunjuk: ${badSlot.hint}`,
      };
      if (fuses <= 0) {
        status = 'lost';
        const accuracy = Math.max(20, Math.round((levelIdx / levels.length) * 100));
        addGamificationEvent({
          type: 'game_complete',
          gameId: 'logic_circuit',
          gameTitle: 'Logic Circuit',
          score,
          accuracy,
          extra: { difficulty, level: levelIdx + 1 },
        });
      }
      render();
    }
  }

  function nextLevel() {
    levelIdx += 1;
    if (levelIdx >= levels.length) {
      status = 'won';
      const accuracy = Math.max(50, Math.min(100, Math.round((levels.length / (levels.length + totalErrors)) * 100)));
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'logic_circuit',
        gameTitle: 'Logic Circuit',
        score,
        accuracy,
        extra: { difficulty, level: levels.length },
      });
      render();
      return;
    }
    loadLevel(levelIdx);
    render();
  }

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">Logic &amp; Programming Puzzle · Alur Sinyal Digital</p>
            <h3 style="font-size:18px;font-weight:700;">Logic Circuit</h3>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Rakit rangkaian alur <strong>INPUT → PROCESS → OUTPUT</strong> dengan menyeret (drag-and-drop) atau mengetuk blok komponen ke slot yang tepat.
            Tekan <strong>Uji Sirkuit</strong> untuk mengalirkan sinyal dan temukan apabila terdapat komponen yang salah pasang!
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${[
              { id: 'easy', label: 'Easy (3 Tahap IPO · 4 Sekering)' },
              { id: 'medium', label: 'Medium (4 Tahap + Gerbang Logika)' },
              { id: 'hard', label: 'Hard (5 Tahap CPU & Kontrol)' },
            ]
              .map(
                (d) => `
              <button type="button" data-lc-diff="${d.id}" class="btn btn-secondary btn-sm ${
                  difficulty === d.id ? 'is-active' : ''
                }">${d.label}</button>
            `
              )
              .join('')}
          </div>
          <div>
            <button type="button" id="lc-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Logic Circuit</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-lc-diff]').forEach((b) =>
        b.addEventListener('click', () => {
          difficulty = b.getAttribute('data-lc-diff');
          render();
        })
      );
      hostEl.querySelector('#lc-start-btn')?.addEventListener('click', () => {
        onInteract();
        startGame();
      });
      return;
    }

    if (status === 'won' || status === 'lost') {
      const solvedLvls = status === 'won' ? levels.length : levelIdx;
      const accuracy = Math.max(25, Math.min(100, Math.round((solvedLvls / Math.max(1, solvedLvls + totalErrors)) * 100)));
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:700;color:${status === 'won' ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                ${status === 'won' ? 'Semua Rangkaian Berhasil Diuji!' : 'Sekering Uji Habis'}
              </p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Logic Circuit</h3>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" id="lc-mode-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
              <button type="button" id="lc-replay-btn" class="btn btn-primary btn-sm">
                ${iconHtml('RotateCcw', 14)}
                <span>Main Lagi</span>
              </button>
            </div>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--cyan-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Rangkaian Lulus</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${solvedLvls}/${levels.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi Uji</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}%</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Sisa Sekering</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${fuses}/${maxFuses}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#lc-replay-btn')?.addEventListener('click', startGame);
      hostEl.querySelector('#lc-mode-btn')?.addEventListener('click', () => {
        status = 'idle';
        render();
      });
      return;
    }

    const cur = levels[levelIdx];
    const blockMap = Object.fromEntries(cur.blocks.map((b) => [b.id, b]));
    const usedIds = new Set(placedIds.filter(Boolean));
    const availableBlocks = cur.blocks.filter((b) => !usedIds.has(b.id));

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">
              Logic Circuit · Level ${levelIdx + 1}/${levels.length} · ${difficulty.toUpperCase()}
            </p>
            <h3 style="font-size:16.5px;font-weight:700;">${escapeHtml(cur.title)}</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--amber-text);">Sekering: ${fuses}/${maxFuses}</span>
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--cyan-text);">Skor: ${score}</span>
            <button type="button" id="lc-exit-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
          </div>
        </div>

        <p style="font-size:13px;color:var(--text-secondary);line-height:1.55;">${escapeHtml(cur.scenario)}</p>

        <div class="lc-board">
          ${cur.slots
            .map((slot, idx) => {
              const bId = placedIds[idx];
              const blk = bId ? blockMap[bId] : null;
              const st = stageStates[idx];
              const arrowHtml =
                idx < cur.slots.length - 1
                  ? `<div class="lc-wire ${st === 'ok' ? 'is-ok' : st === 'err' ? 'is-err' : ''}" aria-hidden="true">
                      <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
                        <path d="M1 9H23M18 4L24 9L18 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>`
                  : '';
              return `
                <div class="lc-slot-wrap">
                  <div
                    class="lc-slot ${blk ? 'is-filled' : ''} ${st === 'ok' ? 'is-signal-ok' : st === 'err' ? 'is-signal-err' : ''}"
                    data-lc-slot="${idx}"
                    role="button"
                    tabindex="0"
                    aria-label="Slot ${escapeHtml(slot.role)} ${escapeHtml(slot.label)}"
                  >
                    <div style="display:flex;justify-content:space-between;align-items:center;width:100%;gap:6px;">
                      <span class="font-mono" style="font-size:10.5px;font-weight:700;color:var(--cyan-text);">${escapeHtml(slot.role)}</span>
                      <span style="font-size:10.5px;color:var(--text-muted);">${escapeHtml(slot.label)}</span>
                    </div>
                    ${
                      blk
                        ? `
                      <div class="lc-placed-block">
                        <p style="font-size:13px;font-weight:700;color:var(--text-primary);">${escapeHtml(blk.title)}</p>
                        <p style="font-size:11px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(blk.desc)}</p>
                        ${
                          !levelSolved
                            ? `<span style="font-size:10.5px;color:var(--rose-text);margin-top:4px;display:inline-block;">Ketuk untuk melepas</span>`
                            : ''
                        }
                      </div>
                    `
                        : `
                      <div class="lc-slot-empty">
                        <span>${selectedBlockId ? 'Klik untuk pasang blok terpilih' : 'Seret blok ke sini'}</span>
                      </div>
                    `
                    }
                  </div>
                  ${arrowHtml}
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="subcard" style="padding:12px;">
          <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">
            Komponen Tersedia (Seret ke slot atau ketuk komponen lalu ketuk slot tujuan):
          </p>
          <div class="lc-bank">
            ${
              availableBlocks.length > 0
                ? availableBlocks
                    .map(
                      (b) => `
                  <button
                    type="button"
                    draggable="true"
                    data-lc-block="${b.id}"
                    class="lc-block-chip ${selectedBlockId === b.id ? 'is-selected' : ''}"
                    ${levelSolved ? 'disabled' : ''}
                  >
                    <span class="font-mono" style="font-size:10px;font-weight:700;color:var(--accent-blue-text);">${escapeHtml(b.tag)}</span>
                    <span style="font-size:12.5px;font-weight:700;">${escapeHtml(b.title)}</span>
                    <span style="font-size:11px;color:var(--text-secondary);">${escapeHtml(b.desc)}</span>
                  </button>
                `
                    )
                    .join('')
                : `<p style="font-size:12px;color:var(--text-muted);">Semua komponen telah dipasang. Tekan "Uji Sirkuit" untuk memeriksa aliran sinyal.</p>`
            }
          </div>
        </div>

        ${
          testFeedback
            ? `<div class="quiz-feedback ${testFeedback.ok ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">${escapeHtml(
                testFeedback.text
              )}</div>`
            : ''
        }

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <button type="button" id="lc-reset-slots" class="btn btn-secondary btn-sm" ${levelSolved ? 'disabled' : ''}>
            ${iconHtml('RotateCcw', 14)}
            <span>Kosongkan Slot</span>
          </button>
          ${
            levelSolved
              ? `
            <button type="button" id="lc-next-btn" class="btn btn-primary btn-sm">
              <span>${levelIdx + 1 < levels.length ? 'Rangkaian Berikutnya' : 'Selesaikan Misi'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          `
              : `
            <button type="button" id="lc-test-btn" class="btn btn-primary btn-sm">
              ${iconHtml('Zap', 14)}
              <span>Uji Sirkuit</span>
            </button>
          `
          }
        </div>
      </div>
    `;

    hostEl.querySelector('#lc-exit-btn')?.addEventListener('click', () => {
      status = 'idle';
      render();
    });
    hostEl.querySelector('#lc-reset-slots')?.addEventListener('click', () => {
      loadLevel(levelIdx);
      render();
    });
    hostEl.querySelector('#lc-test-btn')?.addEventListener('click', testCircuit);
    hostEl.querySelector('#lc-next-btn')?.addEventListener('click', nextLevel);

    hostEl.querySelectorAll('[data-lc-block]').forEach((btn) => {
      const bId = btn.getAttribute('data-lc-block');
      btn.addEventListener('click', () => {
        if (levelSolved) return;
        selectedBlockId = selectedBlockId === bId ? null : bId;
        render();
      });
      btn.addEventListener('dragstart', (e) => {
        if (levelSolved) return;
        selectedBlockId = bId;
        e.dataTransfer?.setData('text/plain', bId);
      });
    });

    hostEl.querySelectorAll('[data-lc-slot]').forEach((slotEl) => {
      const sIdx = Number(slotEl.getAttribute('data-lc-slot'));
      slotEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        slotEl.classList.add('is-drag-over');
      });
      slotEl.addEventListener('dragleave', () => {
        slotEl.classList.remove('is-drag-over');
      });
      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        slotEl.classList.remove('is-drag-over');
        const droppedId = e.dataTransfer?.getData('text/plain') || selectedBlockId;
        if (droppedId) assignBlockToSlot(droppedId, sIdx);
      });
      slotEl.addEventListener('click', () => {
        if (levelSolved) return;
        if (selectedBlockId) {
          assignBlockToSlot(selectedBlockId, sIdx);
        } else {
          clearSlot(sIdx);
        }
      });
    });
  }

  render();
  return () => {};
}
