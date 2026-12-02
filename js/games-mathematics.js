import { addGamificationEvent } from './gamification.js';
import { analyzeQuadratic, evaluateQuadratic, formatQuadraticEquation } from './mathematics.js';
import { escapeHtml, iconHtml, mountP5, syncRangeFill } from './shared.js';

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// =========================================================
// GAME 1 MATEMATIKA: QUADRATIC QUEST (Eksplorasi Aljabar)
// =========================================================
function generateQuadraticQuests(difficulty) {
  const quests = [];
  for (let i = 0; i < 6; i++) {
    if (difficulty === 'easy') {
      if (i % 2 === 0) {
        const a = randChoice([1, 2]);
        const b = randChoice([-6, -4, -2, 2, 4, 6]);
        const c = randChoice([-3, 0, 1, 2, 4, 5]);
        const D = b * b - 4 * a * c;
        quests.push({
          title: 'Hitung Nilai Diskriminan (D)',
          equation: formatQuadraticEquation(a, b, c),
          prompt: `Tentukan nilai diskriminan D = b² − 4ac untuk fungsi kuadrat di atas.`,
          answer: D,
          unit: '',
          explanation: `D = (${b})² − 4(${a})(${c}) = ${b * b} − ${4 * a * c} = ${D}. ${
            D > 0 ? 'Karena D > 0, terdapat 2 akar real berbeda.' : D === 0 ? 'Karena D = 0, terdapat 1 akar real kembar.' : 'Karena D < 0, tidak ada akar real.'
          }`,
        });
      } else {
        const a = randChoice([1, -1, 2]);
        const xp = randChoice([-3, -2, -1, 1, 2, 3]);
        const b = -2 * a * xp;
        const c = randChoice([-4, 1, 3, 5]);
        quests.push({
          title: 'Tentukan Absis Titik Puncak (Sumbu Simetri)',
          equation: formatQuadraticEquation(a, b, c),
          prompt: `Hitung nilai absis titik puncak (xp = -b / 2a) dari parabola tersebut.`,
          answer: xp,
          unit: '',
          explanation: `xp = -(${b}) / (2·${a}) = ${-b} / ${2 * a} = ${xp}.`,
        });
      }
    } else if (difficulty === 'medium') {
      const mode = i % 3;
      if (mode === 0) {
        // Ordinat puncak yp
        const a = randChoice([1, -1, 2]);
        const xp = randChoice([-2, -1, 1, 2, 3]);
        const b = -2 * a * xp;
        const c = randChoice([-3, 0, 2, 5]);
        const yp = evaluateQuadratic(a, b, c, xp);
        quests.push({
          title: 'Hitung Nilai Ekstrem / Ordinat Puncak (yp)',
          equation: formatQuadraticEquation(a, b, c),
          prompt: `Tentukan nilai ekstrem (yp) pada titik puncak parabola tersebut.`,
          answer: yp,
          unit: '',
          explanation: `Sumbu simetri xp = -(${b})/(2·${a}) = ${xp}. Substitusi ke persamaan: yp = ${a}(${xp})² + (${b})(${xp}) + (${c}) = ${yp}.`,
        });
      } else if (mode === 1) {
        // Jumlah akar x1 + x2
        const a = randChoice([1, 2, 3]);
        const sumRoots = randChoice([-4, -2, 3, 5, 6]);
        const b = -a * sumRoots;
        const c = randChoice([-4, 1, 2]);
        quests.push({
          title: 'Jumlah Akar (Teorema Vieta)',
          equation: formatQuadraticEquation(a, b, c).replace('y =', '0 ='),
          prompt: `Jika x₁ dan x₂ adalah akar-akar persamaan tersebut, tentukan nilai x₁ + x₂.`,
          answer: sumRoots,
          unit: '',
          explanation: `Menurut rumus Vieta: x₁ + x₂ = -b/a = -(${b})/${a} = ${sumRoots}.`,
        });
      } else {
        // Cari nilai k agar D = 0
        const b = randChoice([-8, -6, -4, 4, 6, 8]);
        const k = (b * b) / 4;
        quests.push({
          title: 'Syarat Akar Kembar (D = 0)',
          equation: `x² ${b > 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`} + k = 0`,
          prompt: `Berapakah nilai konstanta k agar persamaan kuadrat tersebut memiliki tepat satu akar real kembar (menyinggung sumbu-X)?`,
          answer: k,
          unit: '',
          explanation: `Syarat akar kembar adalah D = 0 → b² − 4ac = 0 → (${b})² − 4(1)(k) = 0 → ${b * b} = 4k → k = ${k}.`,
        });
      }
    } else {
      // Hard: identitas Vieta x1^2 + x2^2, atau cari parameter k pada koefisien a/b
      if (i % 2 === 0) {
        const x1 = randChoice([-3, -2, 1, 2, 4]);
        const x2 = randChoice([-1, 2, 3, 5]);
        const a = randChoice([1, 2]);
        const b = -a * (x1 + x2);
        const c = a * x1 * x2;
        const ans = x1 * x1 + x2 * x2;
        const sum = x1 + x2;
        const prod = x1 * x2;
        quests.push({
          title: 'Identitas Simetris Akar (x₁² + x₂²)',
          equation: `${formatQuadraticEquation(a, b, c).replace('y =', '')} = 0`.trim(),
          prompt: `Diketahui x₁ dan x₂ adalah akar-akar persamaan di atas. Hitunglah nilai dari x₁² + x₂²!`,
          answer: ans,
          unit: '',
          explanation: `x₁ + x₂ = -b/a = ${sum} dan x₁·x₂ = c/a = ${prod}. Maka x₁² + x₂² = (x₁ + x₂)² − 2(x₁·x₂) = (${sum})² − 2(${prod}) = ${sum * sum} − ${2 * prod} = ${ans}.`,
        });
      } else {
        const root = randChoice([2, 3, -2, -4]);
        const c = root * root;
        const bTarget = -2 * root;
        quests.push({
          title: 'Parameter Koefisien Penyinggung Sumbu-X',
          equation: `x² + kx + ${c} = 0`,
          prompt: `Tentukan salah satu nilai bilangan bulat k (ambil yang bertanda ${bTarget >= 0 ? 'positif' : 'negatif'}) agar parabola y = x² + kx + ${c} menyinggung sumbu-X!`,
          answer: bTarget,
          unit: '',
          explanation: `Menyinggung sumbu-X berarti D = 0 → k² − 4(1)(${c}) = 0 → k² = ${4 * c} → k = ±${Math.abs(bTarget)}. Yang diminta bertanda ${bTarget >= 0 ? 'positif' : 'negatif'}, yaitu k = ${bTarget}.`,
        });
      }
    }
  }
  return quests;
}

export function mountQuadraticQuestGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let quests = [];
  let qIdx = 0;
  let userInput = '';
  let answered = false;
  let isCorrect = false;
  let score = 0;
  let correctCount = 0;
  let finished = false;

  function startGame() {
    quests = generateQuadraticQuests(difficulty);
    qIdx = 0;
    userInput = '';
    answered = false;
    isCorrect = false;
    score = 0;
    correctCount = 0;
    finished = false;
    render();
  }

  function submitAnswer() {
    if (answered) return;
    const val = Number(userInput);
    if (userInput.trim() === '' || Number.isNaN(val)) return;
    onInteract();
    answered = true;
    const q = quests[qIdx];
    isCorrect = Math.abs(val - q.answer) <= 0.05;
    if (isCorrect) {
      correctCount += 1;
      score += difficulty === 'hard' ? 110 : difficulty === 'medium' ? 85 : 65;
    }
    render();
  }

  function nextQuest() {
    qIdx += 1;
    if (qIdx >= quests.length) {
      finished = true;
      const accuracy = Math.round((correctCount / quests.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'math_quest',
        gameTitle: 'Quadratic Quest',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    userInput = '';
    answered = false;
    isCorrect = false;
    render();
  }

  function render() {
    if (finished) {
      const accuracy = Math.round((correctCount / quests.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Misi Aljabar Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Quadratic Quest</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Brilian! Perhitungan diskriminan, titik puncak, dan identitas Vieta sudah sangat mantap.' : 'Coba tinjau kembali rumus D = b² − 4ac, xp = -b/2a, dan teorema Vieta.'}
              </p>
            </div>
            <button type="button" id="math-g1-replay" class="btn btn-sm" style="background:#e11d48;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Quest Baru</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--rose-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}% (${correctCount}/${quests.length})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Misi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${quests.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#math-g1-replay')?.addEventListener('click', startGame);
      return;
    }

    const q = quests[qIdx];
    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Game 1 Matematika · Aljabar &amp; Diskriminan</p>
            <h3 style="font-size:17px;font-weight:700;">Quadratic Quest</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-mg1-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Misi ${qIdx + 1}/${quests.length} · ${escapeHtml(q.title)}</span>
          <span style="color:var(--rose-text);">Skor: ${score}</span>
        </div>

        <div class="subcard" style="padding:16px;border-color:var(--rose-border);background:var(--rose-soft);text-align:center;">
          <p class="font-mono" style="font-size:22px;font-weight:700;">${escapeHtml(q.equation)}</p>
        </div>

        <p style="font-size:14px;font-weight:500;line-height:1.6;">${escapeHtml(q.prompt)}</p>

        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;">
          <div style="flex:1;min-width:200px;">
            <label for="math-g1-input" style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);">Jawaban Numerik Anda</label>
            <input id="math-g1-input" type="number" step="0.5" class="num-input" value="${escapeHtml(userInput)}" placeholder="Ketik angka bulat atau desimal..." ${answered ? 'disabled' : ''} />
          </div>
          ${
            !answered
              ? `<button type="button" id="math-g1-submit" class="btn" style="min-height:42px;background:#e11d48;color:#fff;">
                  ${iconHtml('CheckCircle2', 15)}
                  <span>Periksa Jawaban</span>
                </button>`
              : `<button type="button" id="math-g1-next" class="btn" style="min-height:42px;background:#e11d48;color:#fff;">
                  <span>${qIdx + 1 < quests.length ? 'Misi Berikutnya' : 'Lihat Hasil Akhir'}</span>
                  ${iconHtml('ArrowRight', 15)}
                </button>`
          }
        </div>

        ${
          answered
            ? `<div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
                <p style="font-weight:700;">${isCorrect ? 'Tepat Sekali!' : `Belum Tepat — Jawaban benar: ${q.answer}`}</p>
                <p class="font-mono" style="margin-top:5px;font-size:12px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(q.explanation)}</p>
              </div>`
            : ''
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-mg1-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-mg1-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    const inputEl = hostEl.querySelector('#math-g1-input');
    inputEl?.addEventListener('input', (e) => {
      userInput = e.target.value;
    });
    inputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !answered) submitAnswer();
    });
    hostEl.querySelector('#math-g1-submit')?.addEventListener('click', submitAnswer);
    hostEl.querySelector('#math-g1-next')?.addEventListener('click', nextQuest);
  }

  startGame();
  return () => {};
}

// =========================================================
// GAME 2 MATEMATIKA: PARABOLA BUILDER (Pencocokan Kurva Kanvas)
// =========================================================
const BUILDER_A_CHOICES = [-2, -1, -0.5, 0.5, 1, 2];

function generateParabolaTargets(difficulty) {
  const targets = [];
  for (let i = 0; i < 5; i++) {
    if (difficulty === 'easy') {
      const a = randChoice([1, -1]);
      const b = randChoice([-4, -2, 0, 2, 4]);
      const c = randChoice([-4, -2, 0, 2, 3]);
      targets.push({ a, b, c });
    } else if (difficulty === 'medium') {
      const a = randChoice([-2, -1, 1, 2]);
      const b = randChoice([-4, -2, 0, 2, 4]);
      const c = randChoice([-5, -3, -1, 1, 3, 4]);
      targets.push({ a, b, c });
    } else {
      const a = randChoice([-2, -1, -0.5, 0.5, 1, 2]);
      const b = randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
      const c = randChoice([-5, -3, -2, 0, 2, 4]);
      targets.push({ a, b, c });
    }
  }
  return targets;
}

export function mountParabolaBuilderGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let targets = [];
  let rIdx = 0;
  let aIdx = 4; // 1
  let b = 0;
  let c = 0;
  let submitted = false;
  let roundMatchPct = 0;
  let score = 0;
  let exactHits = 0;
  let finished = false;
  let p5Cleanup = null;

  function destroyCanvas() {
    if (p5Cleanup) {
      p5Cleanup();
      p5Cleanup = null;
    }
  }

  function resetSliders() {
    aIdx = 4; // a = 1
    b = 0;
    c = 0;
    submitted = false;
  }

  function startGame() {
    targets = generateParabolaTargets(difficulty);
    rIdx = 0;
    score = 0;
    exactHits = 0;
    finished = false;
    resetSliders();
    render();
  }

  function computeCurveMatch(t) {
    const userA = BUILDER_A_CHOICES[aIdx];
    let err = 0;
    const xs = [-3, -2, -1, 0, 1, 2, 3];
    for (const x of xs) {
      err += Math.abs(evaluateQuadratic(userA, b, c, x) - evaluateQuadratic(t.a, t.b, t.c, x));
    }
    const meanErr = err / xs.length;
    return Math.max(0, Math.round(100 - meanErr * 12));
  }

  function lockParabola() {
    if (submitted) return;
    onInteract();
    submitted = true;
    const t = targets[rIdx];
    const userA = BUILDER_A_CHOICES[aIdx];
    const exact = Math.abs(userA - t.a) < 1e-6 && Math.abs(b - t.b) < 1e-6 && Math.abs(c - t.c) < 1e-6;
    roundMatchPct = exact ? 100 : computeCurveMatch(t);
    if (roundMatchPct >= 95) {
      exactHits += 1;
      score += difficulty === 'hard' ? 130 : difficulty === 'medium' ? 100 : 80;
    } else if (roundMatchPct >= 75) {
      score += 45;
    }
    render();
  }

  function nextRound() {
    rIdx += 1;
    if (rIdx >= targets.length) {
      finished = true;
      const accuracy = Math.round((exactHits / targets.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'math_parabola',
        gameTitle: 'Parabola Builder',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    resetSliders();
    render();
  }

  function syncUiValues() {
    const t = targets[rIdx];
    const userA = BUILDER_A_CHOICES[aIdx];
    const matchPct = computeCurveMatch(t);
    const eqEl = hostEl.querySelector('#mg2-eq');
    if (eqEl) eqEl.textContent = formatQuadraticEquation(userA, b, c);
    const lblA = hostEl.querySelector('#mg2-lbl-a');
    if (lblA) lblA.textContent = `a = ${userA}`;
    const lblB = hostEl.querySelector('#mg2-lbl-b');
    if (lblB) lblB.textContent = `b = ${b}`;
    const lblC = hostEl.querySelector('#mg2-lbl-c');
    if (lblC) lblC.textContent = `c = ${c}`;
    const matchEl = hostEl.querySelector('#mg2-match');
    if (matchEl) {
      matchEl.textContent = `${matchPct}%`;
      matchEl.style.color = matchPct >= 95 ? 'var(--emerald-text)' : 'var(--rose-text)';
    }
    syncRangeFill(hostEl.querySelector('#mg2-a'), '#e11d48');
    syncRangeFill(hostEl.querySelector('#mg2-b'), '#d97706');
    syncRangeFill(hostEl.querySelector('#mg2-c'), '#0891b2');
  }

  function render() {
    destroyCanvas();
    if (finished) {
      const accuracy = Math.round((exactHits / targets.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Pembangunan Kurva Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Parabola Builder</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Insting grafik kuadratmu sangat tajam! Koefisien a, b, dan c tepat sasaran.' : 'Tip: atur c dulu untuk mencocokkan titik potong sumbu-Y (0, c), lalu atur a (arah/lebar) dan b (geser simetri).'}
              </p>
            </div>
            <button type="button" id="math-g2-replay" class="btn btn-sm" style="background:#e11d48;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--rose-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kurva Cocok</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${exactHits}/${targets.length}</p>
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
      hostEl.querySelector('#math-g2-replay')?.addEventListener('click', startGame);
      return;
    }

    const t = targets[rIdx];
    const tAnalysis = analyzeQuadratic(t.a, t.b, t.c);
    const userA = BUILDER_A_CHOICES[aIdx];

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Game 2 Matematika · Pencocokan Kurva Kanvas</p>
            <h3 style="font-size:17px;font-weight:700;">Parabola Builder</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">
              ${
                difficulty === 'hard'
                  ? 'Mode Hard: Kurva target disembunyikan! Gunakan pin Titik Puncak & Titik Potong Sumbu-Y pada kanvas untuk membentuk parabolanya.'
                  : 'Geser koefisien a, b, dan c hingga parabola merahmu tepat berimpit dengan kurva target putus-putus biru!'
              }
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-mg2-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Target ${rIdx + 1}/${targets.length} · Puncak Target: (${tAnalysis.vertex.x}, ${tAnalysis.vertex.y}) · Potong-Y: (0, ${t.c})</span>
          <span>Kecocokan: <strong id="mg2-match" class="font-mono">${computeCurveMatch(t)}%</strong> · Skor: <strong style="color:var(--rose-text);">${score}</strong></span>
        </div>

        <div class="lab-grid-12" style="gap:14px;">
          <div class="col-span-7">
            <div id="math-g2-canvas" class="canvas-frame" role="img" aria-label="Kanvas Parabola Builder"></div>
          </div>
          <div class="col-span-5" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="subcard" style="padding:10px 12px;">
                <span style="font-size:11px;color:var(--text-muted);">Persamaan Anda Saat Ini</span>
                <p id="mg2-eq" class="font-mono" style="font-size:15px;font-weight:700;color:var(--rose-text);">${escapeHtml(formatQuadraticEquation(userA, b, c))}</p>
              </div>

              <div class="control-group">
                <div class="range-row">
                  <label for="mg2-a" style="font-weight:600;">Koefisien a</label>
                  <span id="mg2-lbl-a" class="font-mono" style="font-weight:700;color:var(--rose-text);">a = ${userA}</span>
                </div>
                <input id="mg2-a" type="range" min="0" max="${BUILDER_A_CHOICES.length - 1}" step="1" value="${aIdx}" class="range-input" ${submitted ? 'disabled' : ''} />
                <div class="range-bounds"><span>-2</span><span>±0.5</span><span>+2</span></div>
              </div>

              <div class="control-group">
                <div class="range-row">
                  <label for="mg2-b" style="font-weight:600;">Koefisien b</label>
                  <span id="mg2-lbl-b" class="font-mono" style="font-weight:700;color:var(--amber-text);">b = ${b}</span>
                </div>
                <input id="mg2-b" type="range" min="-6" max="6" step="1" value="${b}" class="range-input" ${submitted ? 'disabled' : ''} />
                <div class="range-bounds"><span>-6</span><span>0</span><span>+6</span></div>
              </div>

              <div class="control-group">
                <div class="range-row">
                  <label for="mg2-c" style="font-weight:600;">Konstanta c</label>
                  <span id="mg2-lbl-c" class="font-mono" style="font-weight:700;color:var(--cyan-text);">c = ${c}</span>
                </div>
                <input id="mg2-c" type="range" min="-6" max="6" step="1" value="${c}" class="range-input" ${submitted ? 'disabled' : ''} />
                <div class="range-bounds"><span>-6</span><span>0</span><span>+6</span></div>
              </div>
            </div>

            ${
              !submitted
                ? `<button type="button" id="math-g2-lock" class="btn" style="background:#e11d48;color:#fff;">
                    ${iconHtml('Target', 15)}
                    <span>Kunci Parabola</span>
                  </button>`
                : `<button type="button" id="math-g2-next" class="btn" style="background:#e11d48;color:#fff;">
                    <span>${rIdx + 1 < targets.length ? 'Target Berikutnya' : 'Lihat Hasil Akhir'}</span>
                    ${iconHtml('ArrowRight', 15)}
                  </button>`
            }
          </div>
        </div>

        ${
          submitted
            ? `<div class="quiz-feedback ${roundMatchPct >= 95 ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
                <p style="font-weight:700;">
                  ${roundMatchPct >= 95 ? 'Kurva Tepat Berimpit (100%)!' : `Kecocokan ${roundMatchPct}% — Target sebenarnya: ${escapeHtml(formatQuadraticEquation(t.a, t.b, t.c))}`}
                </p>
                <p style="margin-top:4px;color:var(--text-secondary);">
                  Pembahasan: Titik potong sumbu-Y di (0, ${t.c}) menentukan c = ${t.c}; absis puncak xp = ${tAnalysis.vertex.x} memenuhi -b/(2a) = ${tAnalysis.vertex.x}; sehingga diperoleh a = ${t.a}, b = ${t.b}, c = ${t.c}.
                </p>
              </div>`
            : ''
        }
      </div>
    `;

    syncUiValues();

    p5Cleanup = mountP5(hostEl.querySelector('#math-g2-canvas'), (p, el) => {
      p.setup = () => {
        const w = Math.max(280, el.clientWidth);
        p.createCanvas(w, 300);
        p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
      };
      p.windowResized = () => p.resizeCanvas(Math.max(280, el.clientWidth), 300);
      p.draw = () => {
        const dark = document.documentElement.classList.contains('dark');
        p.background(dark ? '#0f172a' : '#f8fafc');
        const range = 8;
        const cx = p.width / 2;
        const cy = p.height / 2;
        const scale = Math.min(p.width, p.height) / (range * 2 + 2);
        const toPxX = (x) => cx + x * scale;
        const toPxY = (y) => cy - y * scale;

        p.stroke(dark ? '#1e293b' : '#e2e8f0');
        p.strokeWeight(1);
        for (let i = -range; i <= range; i++) {
          p.line(toPxX(i), 10, toPxX(i), p.height - 10);
          p.line(10, toPxY(i), p.width - 10, toPxY(i));
        }

        p.stroke(dark ? '#64748b' : '#475569');
        p.strokeWeight(1.5);
        p.line(10, cy, p.width - 10, cy);
        p.line(cx, 10, cx, p.height - 10);

        // Kurva Target (putus-putus cyan) — tampilkan selalu di Easy/Medium, atau saat sudah disubmit di Hard
        if (difficulty !== 'hard' || submitted) {
          p.noFill();
          p.stroke('#0891b2');
          p.strokeWeight(2.5);
          const ctx2d = p.drawingContext;
          ctx2d.save();
          ctx2d.setLineDash([6, 5]);
          p.beginShape();
          for (let px = 0; px <= p.width; px += 3) {
            const x = (px - cx) / scale;
            const py = toPxY(evaluateQuadratic(t.a, t.b, t.c, x));
            if (py >= -100 && py <= p.height + 100) p.vertex(px, py);
          }
          p.endShape();
          ctx2d.restore();
        }

        // Pin Puncak & Potong Y target
        p.fill('#0891b2');
        p.stroke(dark ? '#0f172a' : '#ffffff');
        p.strokeWeight(2);
        p.circle(toPxX(tAnalysis.vertex.x), toPxY(tAnalysis.vertex.y), 11);
        p.circle(cx, toPxY(t.c), 9);

        // Kurva Pemain (solid rose)
        const curA = BUILDER_A_CHOICES[aIdx];
        p.noFill();
        p.stroke('#e11d48');
        p.strokeWeight(2.75);
        p.beginShape();
        for (let px = 0; px <= p.width; px += 3) {
          const x = (px - cx) / scale;
          const py = toPxY(evaluateQuadratic(curA, b, c, x));
          if (py >= -100 && py <= p.height + 100) p.vertex(px, py);
        }
        p.endShape();
      };
    });

    hostEl.querySelectorAll('[data-mg2-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-mg2-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelector('#mg2-a')?.addEventListener('input', (e) => {
      aIdx = parseInt(e.target.value, 10);
      syncUiValues();
    });
    hostEl.querySelector('#mg2-b')?.addEventListener('input', (e) => {
      b = parseFloat(e.target.value);
      syncUiValues();
    });
    hostEl.querySelector('#mg2-c')?.addEventListener('input', (e) => {
      c = parseFloat(e.target.value);
      syncUiValues();
    });

    hostEl.querySelector('#math-g2-lock')?.addEventListener('click', lockParabola);
    hostEl.querySelector('#math-g2-next')?.addEventListener('click', nextRound);
  }

  startGame();
  return () => destroyCanvas();
}

// =========================================================
// GAME 3 MATEMATIKA: ROOT HUNTER (Bidikan Akar di Sumbu-X)
// =========================================================
function generateRootCases(difficulty) {
  const cases = [];
  for (let i = 0; i < 6; i++) {
    if (difficulty === 'easy') {
      const r1 = randChoice([-5, -4, -3, -2, -1, 1, 2, 3, 4]);
      let r2 = randChoice([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
      if (r2 === r1) r2 = r1 + 1;
      const roots = [r1, r2].sort((x, y) => x - y);
      const a = 1;
      const b = -(r1 + r2);
      const c = r1 * r2;
      cases.push({
        a,
        b,
        c,
        roots,
        noReal: false,
        explanation: `Difaktorkan menjadi (x ${r1 >= 0 ? `- ${r1}` : `+ ${Math.abs(r1)}`})(x ${r2 >= 0 ? `- ${r2}` : `+ ${Math.abs(r2)}`}) = 0 → akar-akarnya x₁ = ${roots[0]} dan x₂ = ${roots[1]}.`,
      });
    } else if (difficulty === 'medium') {
      const kind = i % 3;
      if (kind === 0) {
        // D = 0 (1 akar kembar)
        const r = randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
        const a = randChoice([1, -1]);
        const b = -2 * a * r;
        const c = a * r * r;
        cases.push({
          a,
          b,
          c,
          roots: [r],
          noReal: false,
          explanation: `D = (${b})² − 4(${a})(${c}) = 0 sehingga menyinggung sumbu-X di tepat satu akar kembar x = ${r}.`,
        });
      } else if (kind === 1) {
        // D < 0 (Tidak ada akar real)
        const a = randChoice([1, -1]);
        const b = randChoice([-2, 0, 2]);
        const c = a > 0 ? randChoice([3, 4, 5]) : randChoice([-3, -4, -5]);
        const D = b * b - 4 * a * c;
        cases.push({
          a,
          b,
          c,
          roots: [],
          noReal: true,
          explanation: `D = (${b})² − 4(${a})(${c}) = ${D} < 0. Karena diskriminan negatif, parabola tidak memotong sumbu-X (tidak ada akar real).`,
        });
      } else {
        const r1 = randChoice([-4, -2, -1, 1, 2, 3]);
        const r2 = randChoice([-3, -1, 2, 4, 5]);
        const a = randChoice([1, 2]);
        const b = -a * (r1 + r2);
        const c = a * r1 * r2;
        const roots = r1 === r2 ? [r1] : [r1, r2].sort((x, y) => x - y);
        cases.push({
          a,
          b,
          c,
          roots,
          noReal: false,
          explanation: `Dengan rumus kuadratik atau pemfaktoran (a = ${a}), diperoleh akar real x = ${roots.join(' dan x = ')}.`,
        });
      }
    } else {
      // Hard: mencakup akar setengah (0.5), D = 0, dan D < 0
      const kind = i % 3;
      if (kind === 0) {
        // 2x^2 + bx + c -> akar pecahan .5 seperti -1.5 atau 2.5
        const num1 = randChoice([-5, -3, -1, 1, 3, 5]);
        const r1 = num1 / 2;
        const r2 = randChoice([-2, -1, 1, 2, 3]);
        const a = 2;
        const b = -a * (r1 + r2);
        const c = a * r1 * r2;
        const roots = r1 === r2 ? [r1] : [r1, r2].sort((x, y) => x - y);
        cases.push({
          a,
          b,
          c,
          roots,
          noReal: false,
          explanation: `Menggunakan rumus ABC x = (-b ± √D)/(2a) dengan a=2, b=${b}, c=${c}, diperoleh akar real: ${roots.join(' dan ')}.`,
        });
      } else if (kind === 1) {
        const a = randChoice([-2, 2]);
        const b = randChoice([-4, 4]);
        const c = a > 0 ? 5 : -5;
        const D = b * b - 4 * a * c;
        cases.push({
          a,
          b,
          c,
          roots: [],
          noReal: true,
          explanation: `D = (${b})² − 4(${a})(${c}) = ${D} < 0, maka persamaan tidak memiliki akar real.`,
        });
      } else {
        const r = randChoice([-2.5, -1.5, 1.5, 2.5]);
        const a = 4;
        const b = -2 * a * r;
        const c = a * r * r;
        cases.push({
          a,
          b,
          c,
          roots: [r],
          noReal: false,
          explanation: `D = (${b})² − 4(${a})(${c}) = 0 sehingga parabola menyinggung sumbu-X tepat di x = ${r}.`,
        });
      }
    }
  }
  return cases;
}

export function mountRootHunterGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let cases = [];
  let cIdx = 0;
  let pickedRoots = []; // numbers
  let pickedNoReal = false;
  let checked = false;
  let roundWon = false;
  let score = 0;
  let correctCount = 0;
  let finished = false;
  let p5Cleanup = null;

  function destroyCanvas() {
    if (p5Cleanup) {
      p5Cleanup();
      p5Cleanup = null;
    }
  }

  function getAxisValues() {
    const vals = [];
    const step = difficulty === 'hard' ? 0.5 : 1;
    const min = difficulty === 'hard' ? -5 : -6;
    const max = difficulty === 'hard' ? 5 : 6;
    for (let x = min; x <= max + 1e-6; x += step) {
      vals.push(Number(x.toFixed(1)));
    }
    return vals;
  }

  function startGame() {
    cases = generateRootCases(difficulty);
    cIdx = 0;
    pickedRoots = [];
    pickedNoReal = false;
    checked = false;
    roundWon = false;
    score = 0;
    correctCount = 0;
    finished = false;
    render();
  }

  function toggleRootValue(val) {
    if (checked) return;
    onInteract();
    pickedNoReal = false;
    if (pickedRoots.includes(val)) {
      pickedRoots = pickedRoots.filter((r) => r !== val);
    } else if (pickedRoots.length < 2) {
      pickedRoots = [...pickedRoots, val].sort((a, b) => a - b);
    }
    render();
  }

  function shootRoots() {
    if (checked) return;
    if (!pickedNoReal && pickedRoots.length === 0) return;
    onInteract();
    checked = true;
    const cur = cases[cIdx];

    if (cur.noReal) {
      roundWon = pickedNoReal && pickedRoots.length === 0;
    } else {
      roundWon =
        !pickedNoReal &&
        pickedRoots.length === cur.roots.length &&
        cur.roots.every((r, i) => Math.abs(r - pickedRoots[i]) < 1e-6);
    }

    if (roundWon) {
      correctCount += 1;
      score += difficulty === 'hard' ? 120 : difficulty === 'medium' ? 95 : 75;
    }
    render();
  }

  function nextCase() {
    cIdx += 1;
    if (cIdx >= cases.length) {
      finished = true;
      const accuracy = Math.round((correctCount / cases.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'math_roots',
        gameTitle: 'Root Hunter',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    pickedRoots = [];
    pickedNoReal = false;
    checked = false;
    roundWon = false;
    render();
  }

  function render() {
    destroyCanvas();
    if (finished) {
      const accuracy = Math.round((correctCount / cases.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Perburuan Akar Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Root Hunter</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Tembakan tepat! Kamu mahir menemukan akar real maupun mengenali kondisi D < 0.' : 'Perhatikan jumlah titik potong sumbu-X: D > 0 (2 titik), D = 0 (1 titik), D < 0 (0 titik).'}
              </p>
            </div>
            <button type="button" id="math-g3-replay" class="btn btn-sm" style="background:#e11d48;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Berburu Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--rose-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${accuracy}% (${correctCount}/${cases.length})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Persamaan</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${cases.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#math-g3-replay')?.addEventListener('click', startGame);
      return;
    }

    const cur = cases[cIdx];
    const axisVals = getAxisValues();
    const eqStr = `${formatQuadraticEquation(cur.a, cur.b, cur.c).replace('y =', '')} = 0`.trim();

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--rose-text);">Game 3 Matematika · Bidik Akar Sumbu-X</p>
            <h3 style="font-size:17px;font-weight:700;">Root Hunter</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">
              Klik 1 atau 2 koordinat akar real pada garis bilangan sumbu-X di bawah, atau pilih "Tidak Ada Akar Real (D &lt; 0)", lalu tekan <strong>Tembak Akar</strong>!
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-mg3-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;background:var(--rose-soft);border:1px solid var(--rose-border);">
          <span class="font-mono" style="font-size:18px;font-weight:700;">${escapeHtml(eqStr)}</span>
          <span class="tabular-nums" style="font-size:12px;font-weight:700;">Ronde ${cIdx + 1}/${cases.length} · <span style="color:var(--rose-text);">Skor: ${score}</span></span>
        </div>

        <div id="math-g3-canvas" class="canvas-frame" role="img" aria-label="Plot verifikasi akar persamaan kuadrat"></div>

        <div>
          <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">
            Garis Bilangan Sumbu-X (Pilihan Anda: <span class="font-mono" style="color:var(--rose-text);">${
              pickedNoReal ? 'Tidak Ada Akar Real (D < 0)' : pickedRoots.length ? pickedRoots.map((r) => `x=${r}`).join(', ') : 'Belum dipilih'
            }</span>)
          </p>
          <div class="root-axis-grid">
            ${axisVals
              .map((val) => {
                const isPicked = pickedRoots.includes(val);
                const isTrueRoot = checked && cur.roots.some((r) => Math.abs(r - val) < 1e-6);
                const isWrongPick = checked && isPicked && !isTrueRoot;
                return `
                  <button
                    type="button"
                    data-mg3-val="${val}"
                    class="root-tick-btn font-mono ${isPicked ? 'is-picked' : ''} ${isTrueRoot ? 'is-hit' : ''} ${isWrongPick ? 'is-miss' : ''}"
                    ${checked ? 'disabled' : ''}
                  >${val}</button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <button type="button" id="math-g3-noreal" class="btn btn-secondary btn-sm ${pickedNoReal ? 'is-active' : ''}" ${checked ? 'disabled' : ''}>
            Tidak Ada Akar Real (D &lt; 0)
          </button>

          ${
            !checked
              ? `<button type="button" id="math-g3-shoot" class="btn btn-sm" style="background:#e11d48;color:#fff;" ${
                  !pickedNoReal && pickedRoots.length === 0 ? 'disabled' : ''
                }>
                  ${iconHtml('Target', 14)}
                  <span>Tembak Akar</span>
                </button>`
              : `<button type="button" id="math-g3-next" class="btn btn-sm" style="background:#e11d48;color:#fff;">
                  <span>${cIdx + 1 < cases.length ? 'Persamaan Berikutnya' : 'Lihat Hasil Akhir'}</span>
                  ${iconHtml('ArrowRight', 14)}
                </button>`
          }
        </div>

        ${
          checked
            ? `<div class="quiz-feedback ${roundWon ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
                <p style="font-weight:700;">
                  ${
                    roundWon
                      ? 'Bidikan Tepat Sasaran!'
                      : `Meleset — ${cur.noReal ? 'Persamaan tidak memiliki akar real (D < 0).' : `Akar sebenarnya: x = ${cur.roots.join(' dan x = ')}`}`
                  }
                </p>
                <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(cur.explanation)}</p>
              </div>`
            : ''
        }
      </div>
    `;

    p5Cleanup = mountP5(hostEl.querySelector('#math-g3-canvas'), (p, el) => {
      p.setup = () => {
        const w = Math.max(280, el.clientWidth);
        p.createCanvas(w, 200);
        p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
      };
      p.windowResized = () => p.resizeCanvas(Math.max(280, el.clientWidth), 200);
      p.draw = () => {
        const dark = document.documentElement.classList.contains('dark');
        p.background(dark ? '#0f172a' : '#f8fafc');
        const xSpan = 7;
        const cx = p.width / 2;
        const cy = p.height / 2 + 6;
        const scaleX = (p.width - 36) / (xSpan * 2);
        const scaleY = (p.height - 28) / 14;
        const toPxX = (x) => cx + x * scaleX;
        const toPxY = (y) => cy - y * scaleY;

        p.stroke(dark ? '#1e293b' : '#e2e8f0');
        p.strokeWeight(1);
        for (let i = -6; i <= 6; i++) {
          p.line(toPxX(i), 8, toPxX(i), p.height - 8);
        }
        p.stroke(dark ? '#64748b' : '#475569');
        p.strokeWeight(1.5);
        p.line(10, cy, p.width - 10, cy);
        p.line(cx, 8, cx, p.height - 8);

        p.noStroke();
        p.fill(dark ? '#94a3b8' : '#64748b');
        p.textFont('JetBrains Mono, monospace');
        p.textSize(9.5);
        p.textAlign(p.CENTER, p.TOP);
        for (let i = -6; i <= 6; i++) {
          if (i !== 0) p.text(String(i), toPxX(i), cy + 5);
        }

        // Gambar bidikan pemain sebelum atau sesudah tembakan
        for (const r of pickedRoots) {
          const rx = toPxX(r);
          p.stroke('#e11d48');
          p.strokeWeight(2);
          p.noFill();
          p.circle(rx, cy, 16);
          p.fill('#e11d48');
          p.noStroke();
          p.circle(rx, cy, 6);
        }

        // Kurva parabola dibuka saat sudah ditembak agar menjadi verifikasi visual
        if (checked) {
          p.noFill();
          p.stroke('#2563eb');
          p.strokeWeight(2.5);
          p.beginShape();
          for (let px = 0; px <= p.width; px += 3) {
            const x = (px - cx) / scaleX;
            const py = toPxY(evaluateQuadratic(cur.a, cur.b, cur.c, x));
            if (py >= -60 && py <= p.height + 60) p.vertex(px, py);
          }
          p.endShape();

          for (const tr of cur.roots) {
            p.fill('#059669');
            p.stroke('#ffffff');
            p.strokeWeight(2);
            p.circle(toPxX(tr), cy, 11);
          }
        } else {
          p.noStroke();
          p.fill(dark ? '#94a3b8' : '#64748b');
          p.textAlign(p.LEFT, p.TOP);
          p.textSize(10.5);
          p.text('Grafik parabola akan muncul setelah "Tembak Akar"', 14, 10);
        }
      };
    });

    hostEl.querySelectorAll('[data-mg3-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-mg3-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-mg3-val]').forEach((btn) => {
      btn.addEventListener('click', () => toggleRootValue(Number(btn.getAttribute('data-mg3-val'))));
    });

    hostEl.querySelector('#math-g3-noreal')?.addEventListener('click', () => {
      if (checked) return;
      onInteract();
      pickedNoReal = !pickedNoReal;
      if (pickedNoReal) pickedRoots = [];
      render();
    });

    hostEl.querySelector('#math-g3-shoot')?.addEventListener('click', shootRoots);
    hostEl.querySelector('#math-g3-next')?.addEventListener('click', nextCase);
  }

  startGame();
  return () => destroyCanvas();
}
