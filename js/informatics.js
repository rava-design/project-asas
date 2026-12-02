import {
  ACHIEVEMENTS,
  addGamificationEvent,
  computeLevelInfo,
  getInformaticsCompletionPercent,
  loadGamification,
  subscribeGamification,
} from './gamification.js';
import {
  BINARY_PRACTICE_BANK,
  COMPUTER_NUMERAL_USES,
  COMPUTER_SYSTEM_COMPONENTS,
  CPU_CYCLE_STEPS,
  NUMERAL_BASES,
  buildConversionReport,
  computeBinaryOperation,
} from './informatics-data.js';
import {
  mountBinaryBattleGame,
  mountComputerBuilderGame,
  mountConversionGame,
  renderGamificationDashboardHtml,
} from './informatics-games.js';
import { escapeHtml, iconHtml, mountP5, renderLabShell } from './shared.js';

const EVERYDAY_EXAMPLES = [
  {
    id: 'calculator',
    title: 'Kalkulator Digital',
    icon: 'Calculator',
    inputDesc: 'Penekanan tombol angka (misal 10 dan 5) serta tombol operator (+) oleh pengguna.',
    processDesc: 'Mikroprosesor mengodekan tombol menjadi biner lalu ALU menghitung penjumlahan sesuai algoritma.',
    outputDesc: 'Layar LCD tujuh-segmen menampilkan angka hasil 15 secara instan.',
  },
  {
    id: 'atm',
    title: 'Mesin ATM',
    icon: 'CreditCard',
    inputDesc: 'Kartu chip nasabah, PIN 6 digit, dan nominal penarikan tunai yang diketik pada keypad.',
    processDesc: 'Sistem memverifikasi PIN terenkripsi ke server bank, mengecek kecukupan saldo, dan mencatat transaksi.',
    outputDesc: 'Mesin mengeluarkan uang tunai sesuai nominal, mencetak struk kertas, dan memperbarui pesan di layar.',
  },
  {
    id: 'sensor',
    title: 'Sensor Suhu Digital',
    icon: 'Thermometer',
    inputDesc: 'Perubahan suhu udara sekitar yang mengubah hambatan listrik pada komponen termistor.',
    processDesc: 'ADC (Analog-to-Digital Converter) mengubah tegangan listrik ke angka biner lalu dikalibrasi ke skala °C.',
    outputDesc: 'Layar termometer menampilkan angka suhu (misal 27,4 °C) dan mengaktifkan alarm jika melewati ambang batas.',
  },
];

export function renderInformaticsLab(rootEl, ctx) {
  return renderLabShell(rootEl, { ...ctx, subjectId: 'informatics' }, (simMount, onInteract) => {
    let activeTab = 'ipo'; // 'ipo' | 'numeral' | 'binary-ops' | 'computer-sys' | 'gamification'

    // State Tab 1: IPO
    let inputA = '10';
    let inputB = '5';
    let operation = '+';
    let activeOutput = { display: '15', detail: '10 + 5 = 15', isError: false };
    let flowProgress = 1;
    let isAnimating = false;
    let rafId = 0;
    let selectedExample = 'calculator';

    // State Tab 2: Sistem Bilangan
    let convFromBase = 10;
    let convInput = '45';

    // State Tab 3: Aritmatika Biner
    let binInputA = '1011';
    let binInputB = '111';
    let binOp = '+';
    let binVisibleSteps = 99;
    let practiceIdx = 0;
    let practiceUserAns = '';
    let practiceFeedback = null;

    // State Tab 4: Sistem Komputer
    let selectedCompId = 'cpu-alu';
    let cpuCycleIdx = 0;
    let cpuPlaying = false;
    let cpuTimerId = null;

    // Cleanups aktif
    let p5Cleanup = null;
    let gameCleanup = null;

    function stopActiveResources() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isAnimating = false;
      if (cpuTimerId) {
        window.clearInterval(cpuTimerId);
        cpuTimerId = null;
      }
      cpuPlaying = false;
      if (p5Cleanup) {
        p5Cleanup();
        p5Cleanup = null;
      }
      if (gameCleanup) {
        gameCleanup();
        gameCleanup = null;
      }
    }

    function renderGamifyStripHtml() {
      const g = loadGamification();
      const lvl = computeLevelInfo(g.xp);
      const comp = getInformaticsCompletionPercent(g);

      return `
        <div class="card" style="padding:14px 18px;">
          <div class="gamify-strip">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Level &amp; XP</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:14px;font-weight:700;color:var(--cyan-text);">
                Lvl ${lvl.level} · ${lvl.xp} XP
              </p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Streak Belajar</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:14px;font-weight:700;color:var(--amber-text);">
                ${g.streakDays} Hari Aktif
              </p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Progres Informatika</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:14px;font-weight:700;color:var(--emerald-text);">
                ${comp.percent}% (${comp.doneModules}/${comp.totalModules} Modul)
              </p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Achievement</span>
              <p class="font-mono tabular-nums" style="margin-top:2px;font-size:14px;font-weight:700;">
                ${g.unlockedAchievements.length}/${ACHIEVEMENTS.length} Terbuka
              </p>
            </div>
            <button type="button" data-inf-tab="gamification" class="btn btn-secondary btn-sm">
              ${iconHtml('Trophy', 14, 'color:var(--amber-text);')}
              <span>Detail Pencapaian</span>
            </button>
          </div>
        </div>
      `;
    }

    function syncGamifyStrip() {
      const stripHost = simMount.querySelector('#inf-gamify-strip-host');
      if (stripHost) {
        stripHost.innerHTML = renderGamifyStripHtml();
        stripHost.querySelectorAll('[data-inf-tab]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            activeTab = btn.getAttribute('data-inf-tab');
            render();
          });
        });
      }
      if (activeTab === 'gamification') {
        const dashHost = simMount.querySelector('#inf-gamification-host');
        if (dashHost) dashHost.innerHTML = renderGamificationDashboardHtml();
      }
    }

    const unsubscribeGamify = subscribeGamification(() => {
      syncGamifyStrip();
    });

    // =====================================================
    // TAB 1: IPO SIMULATOR (EXISTING CORE PRESERVED)
    // =====================================================
    function mountIpoTab(tabHost) {
      tabHost.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;" class="animate-enter">
          <div class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
              <div>
                <h2 style="font-size:16px;font-weight:600;">Alur Pemrosesan Data Komputer (INPUT → PROCESS → OUTPUT)</h2>
                <p style="font-size:12px;color:var(--text-muted);">
                  Ubah data masukan, pilih operasi aritmetika, lalu jalankan proses komputasi.
                </p>
              </div>
              <button type="button" id="ipo-run-btn" class="btn btn-sm" style="background:#0e7490;color:#ffffff;">
                ${iconHtml('Play', 14)}
                <span>Proses Data</span>
              </button>
            </div>

            <div class="grid-3">
              <div id="ipo-card-in" class="subcard" style="transition:border-color 180ms ease, box-shadow 180ms ease;">
                <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">1. INPUT (Data Masukan)</p>
                <div class="grid-2" style="margin-top:12px;gap:10px;">
                  <div>
                    <label for="ipo-input-a" style="font-size:11px;font-weight:500;color:var(--text-muted);">Nilai A</label>
                    <input id="ipo-input-a" type="number" value="${escapeHtml(inputA)}" class="num-input" />
                  </div>
                  <div>
                    <label for="ipo-input-b" style="font-size:11px;font-weight:500;color:var(--text-muted);">Nilai B</label>
                    <input id="ipo-input-b" type="number" value="${escapeHtml(inputB)}" class="num-input" />
                  </div>
                </div>
                <p style="margin-top:12px;font-size:12px;color:var(--text-muted);">
                  Data numerik mentah dikirim ke register masukan sebelum diproses CPU.
                </p>
              </div>

              <div id="ipo-card-proc" class="subcard" style="transition:border-color 180ms ease, box-shadow 180ms ease;">
                <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">2. PROCESS (Pemrosesan Algoritma)</p>
                <div style="margin-top:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
                  <button type="button" data-ipo-op="+" title="Penjumlahan" class="btn btn-secondary font-mono" style="font-size:16px;font-weight:700;">+</button>
                  <button type="button" data-ipo-op="-" title="Pengurangan" class="btn btn-secondary font-mono" style="font-size:16px;font-weight:700;">−</button>
                  <button type="button" data-ipo-op="*" title="Perkalian" class="btn btn-secondary font-mono" style="font-size:16px;font-weight:700;">×</button>
                  <button type="button" data-ipo-op="/" title="Pembagian" class="btn btn-secondary font-mono" style="font-size:16px;font-weight:700;">÷</button>
                </div>
                <p style="margin-top:12px;font-size:12px;color:var(--text-muted);">
                  Unit Logika Aritmetika (ALU) menjalankan operator terpilih serta memvalidasi pembagi ≠ 0.
                </p>
              </div>

              <div id="ipo-card-out" class="subcard" style="transition:border-color 180ms ease, box-shadow 180ms ease;">
                <p id="ipo-out-label" style="font-size:12px;font-weight:600;color:var(--emerald-text);">3. OUTPUT (Informasi Hasil)</p>
                <div style="margin-top:12px;border:1px solid var(--border-hairline);border-radius:8px;background:var(--bg-surface);padding:10px 14px;">
                  <p id="ipo-out-display" class="font-mono tabular-nums" style="font-size:20px;font-weight:700;color:var(--emerald-text);">${escapeHtml(activeOutput.display)}</p>
                </div>
                <p id="ipo-out-detail" class="font-mono tabular-nums" style="margin-top:12px;font-size:12px;color:var(--text-secondary);">${escapeHtml(activeOutput.detail)}</p>
              </div>
            </div>

            <div id="ipo-flow-canvas" class="canvas-frame" style="margin-top:16px;" role="img" aria-label="Animasi aliran data Input ke Process hingga Output"></div>
          </div>

          <div class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <h2 style="font-size:16px;font-weight:600;">Penerapan Siklus IPO dalam Teknologi Sehari-hari</h2>
              <button type="button" data-complete-mod="ipo" class="btn btn-secondary btn-sm">
                ${iconHtml('CheckCircle2', 14)}
                <span>Selesaikan Modul IPO (+40 XP)</span>
              </button>
            </div>
            <div id="ipo-example-tabs" style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">
              ${EVERYDAY_EXAMPLES.map(
                (ex) => `
                <button type="button" data-ipo-ex="${ex.id}" class="btn btn-secondary btn-sm">
                  ${iconHtml(ex.icon, 15)}
                  <span>${escapeHtml(ex.title)}</span>
                </button>
              `
              ).join('')}
            </div>
            <div id="ipo-example-cards" class="grid-3" style="margin-top:14px;"></div>
          </div>
        </div>
      `;

      function syncOperationButtons() {
        tabHost.querySelectorAll('[data-ipo-op]').forEach((btn) => {
          const isCurrent = btn.getAttribute('data-ipo-op') === operation;
          btn.style.backgroundColor = isCurrent ? '#0e7490' : '';
          btn.style.borderColor = isCurrent ? '#0e7490' : '';
          btn.style.color = isCurrent ? '#ffffff' : '';
        });
      }

      function syncOutputUI() {
        const outLabel = tabHost.querySelector('#ipo-out-label');
        const outDisplay = tabHost.querySelector('#ipo-out-display');
        const outDetail = tabHost.querySelector('#ipo-out-detail');
        const cardIn = tabHost.querySelector('#ipo-card-in');
        const cardProc = tabHost.querySelector('#ipo-card-proc');
        const cardOut = tabHost.querySelector('#ipo-card-out');
        if (!outLabel || !outDisplay || !outDetail) return;

        if (cardIn && cardProc && cardOut) {
          cardIn.style.borderColor = flowProgress < 0.45 ? 'var(--accent-blue)' : '';
          cardProc.style.borderColor = flowProgress >= 0.4 && flowProgress < 0.98 ? 'var(--cyan-text)' : '';
          cardOut.style.borderColor = flowProgress >= 0.98
            ? activeOutput.isError ? 'var(--rose-text)' : 'var(--emerald-text)'
            : '';
        }

        if (flowProgress < 0.98) {
          outLabel.style.color = 'var(--cyan-text)';
          outDisplay.style.color = 'var(--text-secondary)';
          outDisplay.textContent = 'Memproses...';
          outDetail.textContent = 'Paket data sedang menuju layar keluaran.';
        } else {
          outLabel.style.color = activeOutput.isError ? 'var(--rose-text)' : 'var(--emerald-text)';
          outDisplay.style.color = activeOutput.isError ? 'var(--rose-text)' : 'var(--emerald-text)';
          outDisplay.textContent = activeOutput.display;
          outDetail.textContent = activeOutput.detail;
        }
      }

      function renderExamples() {
        tabHost.querySelectorAll('[data-ipo-ex]').forEach((btn) => {
          const active = btn.getAttribute('data-ipo-ex') === selectedExample;
          btn.style.borderColor = active ? '#0e7490' : '';
          btn.style.backgroundColor = active ? 'var(--cyan-soft)' : '';
          btn.style.color = active ? 'var(--cyan-text)' : '';
        });

        const current = EVERYDAY_EXAMPLES.find((e) => e.id === selectedExample) || EVERYDAY_EXAMPLES[0];
        const box = tabHost.querySelector('#ipo-example-cards');
        if (!box) return;
        box.innerHTML = `
          <div class="subcard">
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:var(--accent-blue-text);">
              <span>INPUT · ${escapeHtml(current.title)}</span>
              ${iconHtml('ArrowRight', 14)}
            </div>
            <p style="margin-top:8px;font-size:12px;line-height:1.6;color:var(--text-secondary);">${escapeHtml(current.inputDesc)}</p>
          </div>
          <div class="subcard">
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:var(--cyan-text);">
              <span>PROCESS</span>
              ${iconHtml('ArrowRight', 14)}
            </div>
            <p style="margin-top:8px;font-size:12px;line-height:1.6;color:var(--text-secondary);">${escapeHtml(current.processDesc)}</p>
          </div>
          <div class="subcard">
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">OUTPUT</p>
            <p style="margin-top:8px;font-size:12px;line-height:1.6;color:var(--text-secondary);">${escapeHtml(current.outputDesc)}</p>
          </div>
        `;
      }

      function runProcess(nextOp) {
        onInteract();
        if (nextOp) operation = nextOp;
        syncOperationButtons();

        const numA = Number(inputA);
        const numB = Number(inputB);

        if (inputA.trim() === '' || inputB.trim() === '' || Number.isNaN(numA) || Number.isNaN(numB)) {
          activeOutput = {
            display: 'Input Tidak Valid',
            detail: 'Pastikan kedua kolom Input berisi angka valid.',
            isError: true,
          };
        } else {
          let result = 0;
          let isError = false;
          const opSym = operation === '*' ? '×' : operation === '/' ? '÷' : operation;

          if (operation === '+') result = numA + numB;
          else if (operation === '-') result = numA - numB;
          else if (operation === '*') result = numA * numB;
          else if (operation === '/') {
            if (numB === 0) isError = true;
            else result = numA / numB;
          }

          if (isError) {
            activeOutput = {
              display: 'Galat: Bagi 0',
              detail: 'Pembagian dengan nol tidak terdefinisi pada tahap Process.',
              isError: true,
            };
          } else {
            const formatted = Number.isInteger(result)
              ? String(result)
              : Number(result.toFixed(4)).toString();
            activeOutput = {
              display: formatted,
              detail: `${numA} ${opSym} ${numB} = ${formatted}`,
              isError: false,
            };
          }
        }

        if (rafId) cancelAnimationFrame(rafId);
        flowProgress = 0;
        isAnimating = true;
        const startTs = performance.now();
        const durationMs = 1300;
        syncOutputUI();

        const step = (now) => {
          if (!isAnimating) return;
          const p = Math.min(1, (now - startTs) / durationMs);
          flowProgress = p;
          syncOutputUI();
          if (p < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            isAnimating = false;
            addGamificationEvent({ type: 'module_complete', moduleId: 'ipo', label: 'Model IPO' });
          }
        };
        rafId = requestAnimationFrame(step);
      }

      p5Cleanup = mountP5(tabHost.querySelector('#ipo-flow-canvas'), (p, el) => {
        p.setup = () => {
          const w = Math.max(280, el.clientWidth);
          p.createCanvas(w, 185);
          p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
        };
        p.windowResized = () => {
          const w = Math.max(280, el.clientWidth);
          p.resizeCanvas(w, 185);
        };
        p.draw = () => {
          const dark = document.documentElement.classList.contains('dark');
          p.background(dark ? '#0f172a' : '#f8fafc');
          p.textFont('Plus Jakarta Sans, sans-serif');

          const boxW = Math.min(130, p.width * 0.24);
          const boxH = 74;
          const cy = p.height / 2;
          const x1 = p.width * 0.16;
          const x2 = p.width * 0.5;
          const x3 = p.width * 0.84;

          p.stroke(dark ? '#334155' : '#cbd5e1');
          p.strokeWeight(3);
          p.line(x1 + boxW / 2, cy, x2 - boxW / 2, cy);
          p.line(x2 + boxW / 2, cy, x3 - boxW / 2, cy);

          if (flowProgress > 0) {
            p.stroke('#0891b2');
            p.strokeWeight(3);
            const seg1 = Math.min(1, flowProgress * 2);
            p.line(x1 + boxW / 2, cy, p.lerp(x1 + boxW / 2, x2 - boxW / 2, seg1), cy);
            if (flowProgress > 0.5) {
              const seg2 = (flowProgress - 0.5) * 2;
              p.line(x2 + boxW / 2, cy, p.lerp(x2 + boxW / 2, x3 - boxW / 2, seg2), cy);
            }
          }

          if (flowProgress > 0 && flowProgress < 1) {
            const px =
              flowProgress <= 0.5
                ? p.lerp(x1 + boxW / 2, x2 - boxW / 2, flowProgress * 2)
                : p.lerp(x2 + boxW / 2, x3 - boxW / 2, (flowProgress - 0.5) * 2);
            p.noStroke();
            p.fill(dark ? 'rgba(8,145,178,0.22)' : 'rgba(8,145,178,0.16)');
            p.circle(px, cy, 26);
            p.fill('#0891b2');
            p.circle(px, cy, 13);

            const packetText = flowProgress <= 0.5 ? `${inputA || '?'}, ${inputB || '?'}` : activeOutput.display;
            p.fill(dark ? '#bae6fd' : '#0e7490');
            p.textAlign(p.CENTER, p.BOTTOM);
            p.textSize(10);
            p.text(packetText, px, cy - 16);
          }

          const drawStageBox = (cx, title, value, borderCol, active) => {
            p.fill(dark ? '#1e293b' : '#ffffff');
            p.stroke(active ? borderCol : dark ? '#334155' : '#cbd5e1');
            p.strokeWeight(active ? 2.5 : 1.5);
            p.rect(cx - boxW / 2, cy - boxH / 2, boxW, boxH, 10);

            p.noStroke();
            p.fill(dark ? '#94a3b8' : '#64748b');
            p.textAlign(p.CENTER, p.TOP);
            p.textSize(10);
            p.text(title, cx, cy - boxH / 2 + 11);

            p.fill(dark ? '#f1f5f9' : '#0f172a');
            p.textAlign(p.CENTER, p.CENTER);
            p.textSize(13);
            p.text(value, cx, cy + 8);
          };

          const opSym = operation === '*' ? '×' : operation === '/' ? '÷' : operation;
          drawStageBox(x1, 'INPUT', `${inputA || '?'} , ${inputB || '?'}`, '#0284c7', flowProgress >= 0);
          drawStageBox(x2, 'PROCESS (ALU)', `Operasi: ${opSym}`, '#0891b2', flowProgress >= 0.45);
          drawStageBox(
            x3,
            'OUTPUT',
            flowProgress >= 0.98 ? activeOutput.display : 'Menghitung...',
            activeOutput.isError ? '#e11d48' : '#059669',
            flowProgress >= 0.98
          );
        };
      });

      tabHost.querySelector('#ipo-input-a').addEventListener('input', (e) => {
        onInteract();
        inputA = e.target.value;
      });
      tabHost.querySelector('#ipo-input-b').addEventListener('input', (e) => {
        onInteract();
        inputB = e.target.value;
      });
      tabHost.querySelectorAll('[data-ipo-op]').forEach((btn) => {
        btn.addEventListener('click', () => runProcess(btn.getAttribute('data-ipo-op')));
      });
      tabHost.querySelector('#ipo-run-btn').addEventListener('click', () => runProcess());
      tabHost.querySelectorAll('[data-ipo-ex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          selectedExample = btn.getAttribute('data-ipo-ex');
          renderExamples();
        });
      });
      tabHost.querySelector('[data-complete-mod="ipo"]')?.addEventListener('click', () => {
        onInteract();
        addGamificationEvent({ type: 'module_complete', moduleId: 'ipo', label: 'Model IPO' });
      });

      syncOperationButtons();
      syncOutputUI();
      renderExamples();
    }

    // =====================================================
    // TAB 2: SISTEM BILANGAN + KALKULATOR KONVERSI + GAME 1
    // =====================================================
    function mountNumeralTab(tabHost) {
      tabHost.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;" class="animate-enter">
          <section class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h2 style="font-size:17px;font-weight:700;">Materi 1: Sistem Bilangan pada Komputer</h2>
                <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
                  Sistem bilangan adalah cara menyatakan besaran nilai menggunakan simbol digit dan basis (radiks) tertentu.
                </p>
              </div>
              <button type="button" data-complete-mod="numeral" class="btn btn-secondary btn-sm">
                ${iconHtml('CheckCircle2', 14)}
                <span>Tandai Materi Selesai (+40 XP)</span>
              </button>
            </div>

            <div class="grid-2" style="margin-top:16px;gap:12px;">
              ${NUMERAL_BASES.map(
                (b) => `
                <div class="subcard">
                  <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;">
                    <h3 style="font-size:14px;font-weight:700;color:var(--cyan-text);">${escapeHtml(b.name)} (Basis ${b.base})</h3>
                    <span class="font-mono" style="font-size:11.5px;font-weight:600;color:var(--text-muted);">Digit: ${escapeHtml(b.digitsLabel)}</span>
                  </div>
                  <p style="margin-top:6px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">${escapeHtml(b.summary)}</p>
                  <p style="margin-top:6px;font-size:12px;color:var(--text-muted);"><strong>Peran di komputer:</strong> ${escapeHtml(b.computerRole)}</p>
                </div>
              `
              ).join('')}
            </div>

            <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-hairline);">
              <p style="font-size:13px;font-weight:600;">Penerapan Sistem Bilangan dalam Dunia Komputasi</p>
              <div class="grid-2" style="margin-top:10px;gap:10px;">
                ${COMPUTER_NUMERAL_USES.map(
                  (u) => `
                  <div class="subcard" style="padding:11px 13px;">
                    <p style="font-size:12.5px;font-weight:700;">${escapeHtml(u.title)}</p>
                    <p class="font-mono" style="margin-top:3px;font-size:11.5px;color:var(--cyan-text);">${escapeHtml(u.example)}</p>
                    <p style="margin-top:4px;font-size:12px;color:var(--text-secondary);">${escapeHtml(u.detail)}</p>
                  </div>
                `
                ).join('')}
              </div>
            </div>
          </section>

          <section class="card">
            <h2 style="font-size:16px;font-weight:700;">Kalkulator Konversi Sistem Bilangan Interaktif</h2>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
              Pilih basis angka masukan, ketik nilainya secara langsung, dan amati hasil konversi otomatis beserta nilai tempat dan langkah perhitungannya.
            </p>

            <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;" role="group" aria-label="Pilih basis input">
              ${NUMERAL_BASES.map(
                (b) => `
                <button type="button" data-conv-base="${b.base}" class="btn btn-secondary btn-sm ${
                  convFromBase === b.base ? 'is-active' : ''
                }">Basis ${b.base} (${escapeHtml(b.name)})</button>
              `
              ).join('')}
            </div>

            <div style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;">
              <div style="flex:1;min-width:220px;max-width:340px;">
                <label id="conv-input-label" for="conv-input" style="font-size:12px;font-weight:600;color:var(--text-secondary);">Masukkan Bilangan (Basis ${convFromBase})</label>
                <input id="conv-input" type="text" value="${escapeHtml(convInput)}" class="num-input" style="text-transform:uppercase;" placeholder="Contoh: 45, 101101, 2F..." />
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                <button type="button" class="btn btn-secondary btn-sm" data-conv-preset="10:45">45₁₀</button>
                <button type="button" class="btn btn-secondary btn-sm" data-conv-preset="10:255">255₁₀</button>
                <button type="button" class="btn btn-secondary btn-sm" data-conv-preset="2:110101">110101₂</button>
                <button type="button" class="btn btn-secondary btn-sm" data-conv-preset="8:755">755₈</button>
                <button type="button" class="btn btn-secondary btn-sm" data-conv-preset="16:2F">2F₁₆</button>
              </div>
            </div>

            <div id="conv-output-host" style="margin-top:16px;"></div>
          </section>

          <section class="card">
            <div id="g1-game-host"></div>
          </section>
        </div>
      `;

      function syncConvControls() {
        tabHost.querySelectorAll('[data-conv-base]').forEach((btn) => {
          const isAct = Number(btn.getAttribute('data-conv-base')) === convFromBase;
          btn.classList.toggle('is-active', isAct);
        });
        const lbl = tabHost.querySelector('#conv-input-label');
        if (lbl) lbl.textContent = `Masukkan Bilangan (Basis ${convFromBase})`;
        const inp = tabHost.querySelector('#conv-input');
        if (inp && inp.value !== convInput) inp.value = convInput;
      }

      function updateConvOutput() {
        const host = tabHost.querySelector('#conv-output-host');
        if (!host) return;
        const rep = buildConversionReport(convInput, convFromBase);
        if (!rep.valid) {
          host.innerHTML = `
            <div class="quiz-feedback is-wrong" style="margin-top:0;">
              <p style="font-weight:600;">Input Tidak Sesuai Basis ${convFromBase}</p>
              <p style="margin-top:2px;">${escapeHtml(rep.error)}</p>
            </div>
          `;
          return;
        }

        const expansionExpr = rep.placeValues
          .map((pv) => `(${pv.digitVal} × ${convFromBase}^${pv.power})`)
          .join(' + ');

        host.innerHTML = `
          <div class="metrics-grid-4">
            <div class="subcard">
              <span style="font-size:11px;color:var(--text-muted);">Desimal (Basis 10)</span>
              <p class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:700;color:var(--accent-blue-text);">${escapeHtml(rep.conversions[10])}</p>
            </div>
            <div class="subcard">
              <span style="font-size:11px;color:var(--text-muted);">Biner (Basis 2)</span>
              <p class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:700;color:var(--cyan-text);word-break:break-all;">${escapeHtml(rep.conversions[2])}</p>
            </div>
            <div class="subcard">
              <span style="font-size:11px;color:var(--text-muted);">Oktal (Basis 8)</span>
              <p class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:700;color:var(--emerald-text);">${escapeHtml(rep.conversions[8])}</p>
            </div>
            <div class="subcard">
              <span style="font-size:11px;color:var(--text-muted);">Heksadesimal (Basis 16)</span>
              <p class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:700;color:var(--amber-text);">${escapeHtml(rep.conversions[16])}</p>
            </div>
          </div>

          <div class="subcard" style="margin-top:14px;">
            <p style="font-size:12.5px;font-weight:700;">Visualisasi Nilai Tempat Setiap Digit (${escapeHtml(rep.clean)}<sub>${convFromBase}</sub>)</p>
            <div class="place-value-strip" style="margin-top:10px;">
              ${rep.placeValues
                .map(
                  (pv) => `
                <div class="place-value-box">
                  <span class="font-mono" style="font-size:16px;font-weight:700;color:var(--cyan-text);">${escapeHtml(pv.digit)}</span>
                  <span class="font-mono" style="font-size:10.5px;color:var(--text-muted);">${convFromBase}<sup>${pv.power}</sup> = ${pv.weight}</span>
                  <span class="font-mono tabular-nums" style="font-size:11px;font-weight:600;">${pv.digitVal}×${pv.weight} = ${pv.contribution}</span>
                </div>
              `
                )
                .join('')}
            </div>
            <p class="font-mono" style="margin-top:10px;font-size:12px;color:var(--text-secondary);">
              Langkah ke Desimal: ${escapeHtml(expansionExpr)} = <strong>${rep.decimal}₁₀</strong>
            </p>
          </div>

          <div class="grid-3" style="margin-top:14px;gap:12px;">
            ${[
              { base: 2, title: 'Langkah Desimal → Biner (÷ 2)' },
              { base: 8, title: 'Langkah Desimal → Oktal (÷ 8)' },
              { base: 16, title: 'Langkah Desimal → Hex (÷ 16)' },
            ]
              .map((tb) => {
                const steps = rep.divisionSteps[tb.base];
                return `
                  <div class="subcard" style="font-size:12px;">
                    <p style="font-weight:700;color:var(--text-primary);">${escapeHtml(tb.title)}</p>
                    <ol style="margin:8px 0 0;padding-left:16px;display:flex;flex-direction:column;gap:4px;" class="font-mono tabular-nums">
                      ${steps
                        .map(
                          (s) =>
                            `<li>${s.dividend} ÷ ${s.divisor} = ${s.quotient}, sisa <strong>${escapeHtml(s.digit)}</strong></li>`
                        )
                        .join('')}
                    </ol>
                    <p style="margin-top:8px;font-size:11.5px;color:var(--cyan-text);font-weight:600;">
                      Baca sisa dari bawah ke atas → ${escapeHtml(rep.conversions[tb.base])}<sub>${tb.base}</sub>
                    </p>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      }

      const convInputEl = tabHost.querySelector('#conv-input');
      tabHost.querySelectorAll('[data-conv-base]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          const prevRep = buildConversionReport(convInput, convFromBase);
          convFromBase = Number(btn.getAttribute('data-conv-base'));
          if (prevRep.valid) {
            convInput = prevRep.conversions[convFromBase];
          }
          syncConvControls();
          updateConvOutput();
        });
      });

      convInputEl?.addEventListener('input', (e) => {
        onInteract();
        convInput = e.target.value;
        updateConvOutput();
      });

      tabHost.querySelectorAll('[data-conv-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          const [bStr, valStr] = btn.getAttribute('data-conv-preset').split(':');
          convFromBase = Number(bStr);
          convInput = valStr;
          syncConvControls();
          updateConvOutput();
        });
      });

      tabHost.querySelector('[data-complete-mod="numeral"]')?.addEventListener('click', () => {
        onInteract();
        addGamificationEvent({ type: 'module_complete', moduleId: 'numeral', label: 'Sistem Bilangan' });
      });

      updateConvOutput();
      gameCleanup = mountConversionGame(tabHost.querySelector('#g1-game-host'), onInteract);
    }

    // =====================================================
    // TAB 3: OPERASI ARITMATIKA BINER + SIMULASI + GAME 2
    // =====================================================
    function mountBinaryOpsTab(tabHost) {
      tabHost.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;" class="animate-enter">
          <section class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h2 style="font-size:17px;font-weight:700;">Materi 2: Operasi Aritmatika Bilangan Biner</h2>
                <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
                  ALU di dalam CPU menghitung seluruh operasi matematika menggunakan deretan bit 0 dan 1 beserta sinyal carry dan borrow.
                </p>
              </div>
              <button type="button" data-complete-mod="binary-ops" class="btn btn-secondary btn-sm">
                ${iconHtml('CheckCircle2', 14)}
                <span>Tandai Materi Selesai (+40 XP)</span>
              </button>
            </div>

            <div class="grid-2" style="margin-top:14px;gap:12px;">
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;color:var(--cyan-text);">Penjumlahan &amp; Konsep Carry</h3>
                <p class="font-mono" style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
                  0+0=0 · 0+1=1 · 1+0=1 · 1+1=10₂ (tulis 0, <strong>carry 1</strong>) · 1+1+1=11₂ (tulis 1, carry 1).
                </p>
              </div>
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;color:var(--amber-text);">Pengurangan &amp; Konsep Borrow</h3>
                <p class="font-mono" style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
                  0−0=0 · 1−0=1 · 1−1=0 · 0−1=1 dengan <strong>borrow 1</strong> (meminjam nilai 2 dari kolom kiri).
                </p>
              </div>
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;color:var(--emerald-text);">Perkalian Biner</h3>
                <p style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
                  Mengalikan setiap bit pengali (0×bit=0, 1×bit=salin bilangan) disertai pergeseran posisi ke kiri, lalu dijumlahkan seluruh hasil parsialnya.
                </p>
              </div>
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;">Pembagian Biner &amp; Peran di Komputer</h3>
                <p style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
                  Mengikuti metode pembagian bersusun dari bit paling kiri untuk memperoleh hasil bagi (quotient) dan sisa (remainder). Dipakai ALU untuk grafik, enkripsi, dan kalkulasi.
                </p>
              </div>
            </div>
          </section>

          <section class="card">
            <h2 style="font-size:16px;font-weight:700;">Kalkulator &amp; Simulasi Carry / Borrow Langkah demi Langkah</h2>
            <div style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;">
              <div style="min-width:160px;flex:1;">
                <label for="binop-a" style="font-size:12px;font-weight:600;color:var(--text-secondary);">Bilangan Biner A</label>
                <input id="binop-a" type="text" value="${escapeHtml(binInputA)}" class="num-input" placeholder="Contoh: 1011" />
              </div>

              <div style="display:flex;gap:6px;" role="group" aria-label="Pilih operator biner">
                ${[
                  { op: '+', lbl: '+' },
                  { op: '-', lbl: '−' },
                  { op: '*', lbl: '×' },
                  { op: '/', lbl: '÷' },
                ]
                  .map(
                    (item) => `
                  <button type="button" data-bin-op="${item.op}" class="btn btn-secondary font-mono ${
                      binOp === item.op ? 'is-active' : ''
                    }" style="min-width:44px;font-size:16px;font-weight:700;">${item.lbl}</button>
                `
                  )
                  .join('')}
              </div>

              <div style="min-width:160px;flex:1;">
                <label for="binop-b" style="font-size:12px;font-weight:600;color:var(--text-secondary);">Bilangan Biner B</label>
                <input id="binop-b" type="text" value="${escapeHtml(binInputB)}" class="num-input" placeholder="Contoh: 111" />
              </div>
            </div>

            <div style="margin-top:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                <button type="button" class="btn btn-secondary btn-sm" data-bin-preset="1011:+:111">1011 + 111</button>
                <button type="button" class="btn btn-secondary btn-sm" data-bin-preset="10100:-:111">10100 − 111</button>
                <button type="button" class="btn btn-secondary btn-sm" data-bin-preset="110:*:101">110 × 101</button>
                <button type="button" class="btn btn-secondary btn-sm" data-bin-preset="1101:/:11">1101 ÷ 11</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                <button type="button" id="bin-step-reset" class="btn btn-secondary btn-sm">Mulai dari Awal</button>
                <button type="button" id="bin-step-next" class="btn btn-secondary btn-sm">Langkah Berikutnya</button>
                <button type="button" id="bin-step-all" class="btn btn-primary btn-sm">Tampilkan Semua</button>
              </div>
            </div>

            <div id="binop-result-host" style="margin-top:16px;"></div>
          </section>

          <section class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h2 style="font-size:16px;font-weight:700;">Latihan Soal Aritmatika Biner Bertahap</h2>
                <p style="font-size:12px;color:var(--text-muted);">Uji pemahaman secara mandiri dengan pengecekan jawaban otomatis.</p>
              </div>
              <div style="display:flex;gap:6px;">
                ${BINARY_PRACTICE_BANK.map(
                  (q, idx) => `
                  <button type="button" data-prac-idx="${idx}" class="btn btn-secondary btn-sm ${
                    practiceIdx === idx ? 'is-active' : ''
                  }" style="min-width:34px;padding:4px 8px;">${idx + 1}</button>
                `
                ).join('')}
              </div>
            </div>

            <div id="bin-practice-host" style="margin-top:14px;"></div>
          </section>

          <section class="card">
            <div id="g2-game-host"></div>
          </section>
        </div>
      `;

      function updateBinaryCalcOutput() {
        const host = tabHost.querySelector('#binop-result-host');
        if (!host) return;

        const calc = computeBinaryOperation(binInputA, binInputB, binOp);
        if (!calc.valid) {
          host.innerHTML = `<div class="quiz-feedback is-wrong" style="margin-top:0;"><p>${escapeHtml(calc.error)}</p></div>`;
          return;
        }

        if (!loadGamification().exploredBinaryOps.includes(binOp)) {
          addGamificationEvent({ type: 'binary_op_explored', op: binOp });
        }

        const totalSteps = calc.steps.length;
        const shownSteps = Math.min(binVisibleSteps, totalSteps);
        const visibleStepList = calc.steps.slice(0, shownSteps);

        let visualGridHtml = '';
        if (calc.op === '+' || calc.op === '-') {
          const cols = calc.padA.length + (calc.op === '+' ? 1 : 0);
          const padResult = calc.resultBin.replace('-', '').padStart(cols, '0');
          const activeColIdx = shownSteps > 0 && shownSteps <= totalSteps ? calc.steps[shownSteps - 1].colPos : -1;

          const makeBitCells = (str, isCarryRow = false, isResultRow = false) => {
            const arr = str.padStart(cols, isCarryRow ? ' ' : '0').split('');
            return arr
              .map((ch, idx) => {
                const posFromRight = cols - 1 - idx;
                const activeCls = posFromRight === activeColIdx ? 'is-active-col' : '';
                const kindCls = isCarryRow ? 'is-carry' : isResultRow ? 'is-result' : '';
                return `<div class="bit-cell ${kindCls} ${activeCls}">${ch === ' ' ? '·' : ch}</div>`;
              })
              .join('');
          };

          const auxArr = Array(cols).fill(' ');
          for (let s = 0; s < shownSteps; s++) {
            const st = calc.steps[s];
            const val = calc.op === '+' ? st.carryOut : st.borrowOut;
            const targetColFromRight = st.colPos + 1;
            const arrIdx = cols - 1 - targetColFromRight;
            if (arrIdx >= 0 && val > 0) auxArr[arrIdx] = String(val);
          }

          visualGridHtml = `
            <div class="subcard" style="margin-bottom:14px;">
              <p style="font-size:12px;font-weight:700;margin-bottom:10px;">
                Visualisasi Kolom Bit &amp; ${calc.op === '+' ? 'Carry (Simpanan)' : 'Borrow (Pinjaman)'}
                ${calc.swappedNegative ? ' (Dihitung |(B − A)| lalu diberi tanda negatif)' : ''}
              </p>
              <div class="bit-grid-scroll">
                <div class="bit-align-table" style="grid-template-columns: 96px repeat(${cols}, 36px);">
                  <span style="font-size:11px;font-weight:600;color:var(--amber-text);">${calc.op === '+' ? 'Carry' : 'Borrow'}</span>
                  ${auxArr
                    .map((c) => `<div class="bit-cell is-carry">${c === ' ' ? '0' : c}</div>`)
                    .join('')}

                  <span style="font-size:12px;font-weight:600;color:var(--text-secondary);">Bilangan ${calc.swappedNegative ? 'B' : 'A'}</span>
                  ${makeBitCells(calc.padA)}

                  <span style="font-size:12px;font-weight:600;color:var(--text-secondary);">${calc.opSymbol} Bilangan ${calc.swappedNegative ? 'A' : 'B'}</span>
                  ${makeBitCells(calc.padB)}

                  <span style="font-size:12px;font-weight:700;color:var(--emerald-text);">Hasil</span>
                  ${makeBitCells(shownSteps >= totalSteps ? padResult : padResult.slice(-shownSteps), false, true)}
                </div>
              </div>
            </div>
          `;
        } else if (calc.op === '*') {
          visualGridHtml = `
            <div class="subcard" style="margin-bottom:14px;">
              <p style="font-size:12px;font-weight:700;margin-bottom:8px;">Hasil Parsial Perkalian Biner</p>
              <div class="font-mono tabular-nums" style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
                ${calc.partialRows
                  .slice(0, shownSteps)
                  .map(
                    (row, idx) =>
                      `<div>Baris #${idx + 1} (bit pengali ${row.bit}): <strong>${escapeHtml(row.value)}</strong></div>`
                  )
                  .join('')}
              </div>
            </div>
          `;
        }

        host.innerHTML = `
          <div class="grid-2" style="margin-bottom:14px;gap:12px;">
            <div class="subcard">
              <span style="font-size:11px;color:var(--text-muted);">Hasil Operasi Biner</span>
              <p class="font-mono tabular-nums" style="margin-top:4px;font-size:22px;font-weight:700;color:var(--cyan-text);">
                ${escapeHtml(calc.resultBin)}<sub>2</sub>
                ${calc.remainderBin && calc.remainderBin !== '0' ? ` <span style="font-size:13px;">(sisa ${escapeHtml(calc.remainderBin)}₂)</span>` : ''}
              </p>
            </div>
            <div class="subcard">
              <span style="font-size:11px;color:var(--text-muted);">Verifikasi dalam Desimal (Basis 10)</span>
              <p class="font-mono tabular-nums" style="margin-top:4px;font-size:16px;font-weight:700;color:var(--emerald-text);">
                ${calc.decA} ${calc.opSymbol} ${calc.decB} = ${calc.decResult}
                ${calc.decRemainder ? ` (sisa ${calc.decRemainder})` : ''}
              </p>
            </div>
          </div>

          ${visualGridHtml}

          <div class="subcard">
            <p style="font-size:12.5px;font-weight:700;">Penjelasan Langkah demi Langkah (${shownSteps}/${totalSteps})</p>
            <ol style="margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:12.5px;color:var(--text-secondary);" class="font-mono">
              ${visibleStepList.map((st) => `<li>${escapeHtml(st.note)}</li>`).join('')}
            </ol>
          </div>
        `;
      }

      function renderPracticeBox() {
        const host = tabHost.querySelector('#bin-practice-host');
        if (!host) return;
        const q = BINARY_PRACTICE_BANK[practiceIdx];
        const opSym = q.op === '*' ? '×' : q.op === '/' ? '÷' : q.op === '-' ? '−' : '+';
        const decA = parseInt(q.a, 2);
        const decB = parseInt(q.b, 2);

        host.innerHTML = `
          <div class="subcard" style="padding:16px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
              <span style="font-size:12px;font-weight:600;color:var(--cyan-text);">Soal #${practiceIdx + 1} · Tingkat ${escapeHtml(q.level)}</span>
              <span class="font-mono" style="font-size:11.5px;color:var(--text-muted);">Bantuan desimal: ${decA} ${opSym} ${decB}</span>
            </div>
            <p class="font-mono tabular-nums" style="margin-top:8px;font-size:20px;font-weight:700;">
              ${escapeHtml(q.a)}<sub>2</sub> ${opSym} ${escapeHtml(q.b)}<sub>2</sub> = ?
            </p>
            <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;">
              <input id="bin-practice-ans" type="text" value="${escapeHtml(practiceUserAns)}" class="num-input" style="max-width:220px;margin-top:0;" placeholder="Tulis jawaban biner..." />
              <button type="button" id="bin-practice-check" class="btn btn-primary btn-sm">Periksa Jawaban</button>
            </div>
            ${
              practiceFeedback
                ? `
              <div class="quiz-feedback ${practiceFeedback.ok ? 'is-correct' : 'is-wrong'}" style="margin-top:12px;">
                <p style="font-weight:700;">${practiceFeedback.ok ? 'Benar!' : 'Belum Tepat'}</p>
                <p style="margin-top:3px;color:var(--text-secondary);">${escapeHtml(practiceFeedback.msg)}</p>
              </div>
            `
                : ''
            }
          </div>
        `;

        host.querySelector('#bin-practice-ans')?.addEventListener('input', (e) => {
          practiceUserAns = e.target.value;
        });
        host.querySelector('#bin-practice-check')?.addEventListener('click', () => {
          onInteract();
          const cleaned = practiceUserAns.trim().replace(/^0+(?=.)/, '');
          if (!/^[01]+$/.test(cleaned)) {
            practiceFeedback = { ok: false, msg: 'Masukkan hanya angka 0 dan 1.' };
          } else if (cleaned === q.answer) {
            practiceFeedback = { ok: true, msg: `Tepat! ${q.hint}` };
            addGamificationEvent({ type: 'binary_op_explored', op: q.op });
          } else {
            practiceFeedback = { ok: false, msg: `Jawaban tepat adalah ${q.answer}₂. ${q.hint}` };
          }
          renderPracticeBox();
        });
      }

      function syncBinaryControls() {
        tabHost.querySelectorAll('[data-bin-op]').forEach((btn) => {
          btn.classList.toggle('is-active', btn.getAttribute('data-bin-op') === binOp);
        });
        const aEl = tabHost.querySelector('#binop-a');
        const bEl = tabHost.querySelector('#binop-b');
        if (aEl && aEl.value !== binInputA) aEl.value = binInputA;
        if (bEl && bEl.value !== binInputB) bEl.value = binInputB;
      }

      function syncPracticeButtons() {
        tabHost.querySelectorAll('[data-prac-idx]').forEach((btn) => {
          btn.classList.toggle('is-active', Number(btn.getAttribute('data-prac-idx')) === practiceIdx);
        });
      }

      tabHost.querySelector('#binop-a')?.addEventListener('input', (e) => {
        onInteract();
        binInputA = e.target.value;
        binVisibleSteps = 99;
        updateBinaryCalcOutput();
      });
      tabHost.querySelector('#binop-b')?.addEventListener('input', (e) => {
        onInteract();
        binInputB = e.target.value;
        binVisibleSteps = 99;
        updateBinaryCalcOutput();
      });
      tabHost.querySelectorAll('[data-bin-op]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          binOp = btn.getAttribute('data-bin-op');
          binVisibleSteps = 99;
          syncBinaryControls();
          updateBinaryCalcOutput();
        });
      });
      tabHost.querySelectorAll('[data-bin-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          const [a, op, b] = btn.getAttribute('data-bin-preset').split(':');
          binInputA = a;
          binOp = op;
          binInputB = b;
          binVisibleSteps = 99;
          syncBinaryControls();
          updateBinaryCalcOutput();
        });
      });
      tabHost.querySelector('#bin-step-reset')?.addEventListener('click', () => {
        binVisibleSteps = 1;
        updateBinaryCalcOutput();
      });
      tabHost.querySelector('#bin-step-next')?.addEventListener('click', () => {
        const calc = computeBinaryOperation(binInputA, binInputB, binOp);
        const maxS = calc.valid ? calc.steps.length : 1;
        binVisibleSteps = Math.min(maxS, binVisibleSteps >= maxS ? 1 : binVisibleSteps + 1);
        updateBinaryCalcOutput();
      });
      tabHost.querySelector('#bin-step-all')?.addEventListener('click', () => {
        binVisibleSteps = 99;
        updateBinaryCalcOutput();
      });
      tabHost.querySelectorAll('[data-prac-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          practiceIdx = Number(btn.getAttribute('data-prac-idx'));
          practiceUserAns = '';
          practiceFeedback = null;
          syncPracticeButtons();
          renderPracticeBox();
        });
      });
      tabHost.querySelector('[data-complete-mod="binary-ops"]')?.addEventListener('click', () => {
        onInteract();
        addGamificationEvent({ type: 'module_complete', moduleId: 'binary-ops', label: 'Aritmatika Biner' });
      });

      updateBinaryCalcOutput();
      renderPracticeBox();
      gameCleanup = mountBinaryBattleGame(tabHost.querySelector('#g2-game-host'), onInteract);
    }

    // =====================================================
    // TAB 4: SISTEM KOMPUTER + DIAGRAM + SIMULASI CPU + GAME 3
    // =====================================================
    function mountComputerSysTab(tabHost) {
      const selectedComp =
        COMPUTER_SYSTEM_COMPONENTS.find((c) => c.id === selectedCompId) || COMPUTER_SYSTEM_COMPONENTS[0];
      const cpuStep = CPU_CYCLE_STEPS[cpuCycleIdx] || CPU_CYCLE_STEPS[0];

      tabHost.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;" class="animate-enter">
          <section class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h2 style="font-size:17px;font-weight:700;">Materi 3: Sistem Komputer (Hardware, Software, Brainware &amp; IPOS)</h2>
                <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
                  Sistem komputer adalah kesatuan komponen perangkat keras, perangkat lunak, dan pengguna yang bekerja sama mengolah data menjadi informasi.
                </p>
              </div>
              <button type="button" data-complete-mod="computer-sys" class="btn btn-secondary btn-sm">
                ${iconHtml('CheckCircle2', 14)}
                <span>Tandai Materi Selesai (+40 XP)</span>
              </button>
            </div>

            <div class="grid-3" style="margin-top:14px;gap:12px;">
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;color:var(--cyan-text);">1. Hardware (Perangkat Keras)</h3>
                <p style="margin-top:6px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
                  Komponen fisik komputer yang dapat dilihat dan disentuh, meliputi perangkat Input, CPU (CU, ALU, Register), RAM/ROM, Penyimpanan Sekunder (SSD/HDD), dan perangkat Output.
                </p>
              </div>
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;color:var(--accent-blue-text);">2. Software (Perangkat Lunak)</h3>
                <p style="margin-top:6px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
                  Instruksi program digital pengendali hardware: Sistem Operasi (mengatur memori &amp; CPU) serta Aplikasi pengguna. Tanpa software, hardware tidak tahu apa yang harus dikerjakan.
                </p>
              </div>
              <div class="subcard">
                <h3 style="font-size:13.5px;font-weight:700;color:var(--emerald-text);">3. Brainware (Pengguna)</h3>
                <p style="margin-top:6px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
                  Manusia yang mengoperasikan, merancang algoritma/kode program, serta mengelola sistem komputer agar menghasilkan informasi yang bermanfaat.
                </p>
              </div>
            </div>

            <div class="grid-2" style="margin-top:12px;gap:12px;">
              <div class="subcard">
                <h3 style="font-size:13px;font-weight:700;">Perbedaan RAM vs ROM</h3>
                <p style="margin-top:4px;font-size:12px;color:var(--text-secondary);line-height:1.55;">
                  <strong>RAM</strong> menyimpan program dan data kerja sementara secara cepat (bersifat <em>volatile</em> — isi terhapus bila listrik mati). <strong>ROM</strong> menyimpan firmware permanen (BIOS/UEFI) untuk menyalakan dan mengecek perangkat saat komputer booting (<em>non-volatile</em>).
                </p>
              </div>
              <div class="subcard">
                <h3 style="font-size:13px;font-weight:700;">Siklus IPOS (Input → Process → Output → Storage)</h3>
                <p style="margin-top:4px;font-size:12px;color:var(--text-secondary);line-height:1.55;">
                  Data masuk lewat Input, diolah oleh CPU bersama RAM pada tahap Process, ditampilkan ke pengguna lewat Output, dan disimpan ke memori atau SSD/HDD pada tahap Storage.
                </p>
              </div>
            </div>
          </section>

          <div class="lab-grid-12">
            <section class="card col-span-7">
              <h2 style="font-size:16px;font-weight:700;">Diagram Sistem Komputer Interaktif</h2>
              <p style="margin-top:2px;font-size:12px;color:var(--text-muted);">
                Klik komponen mana saja pada diagram di bawah untuk mempelajari fungsi dan hubungannya dengan komponen lain.
              </p>

              <div class="comp-diagram-grid" style="margin-top:14px;">
                ${COMPUTER_SYSTEM_COMPONENTS.map(
                  (comp) => `
                  <button
                    type="button"
                    data-comp-id="${comp.id}"
                    class="comp-node-btn ${comp.id === selectedCompId ? 'is-selected' : ''}"
                  >
                    <span style="font-size:11px;font-weight:600;color:var(--cyan-text);">${escapeHtml(comp.pillar)} · ${escapeHtml(comp.iposStage)}</span>
                    <span style="font-size:13px;font-weight:700;">${escapeHtml(comp.name)}</span>
                    <span style="font-size:11.5px;color:var(--text-secondary);line-height:1.4;">${escapeHtml(comp.shortDesc)}</span>
                  </button>
                `
                ).join('')}
              </div>
            </section>

            <section class="card col-span-5" id="comp-detail-host" style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">${escapeHtml(selectedComp.pillar)} · Tahap ${escapeHtml(selectedComp.iposStage)}</p>
                <h3 style="margin-top:2px;font-size:19px;font-weight:700;">${escapeHtml(selectedComp.name)}</h3>
              </div>

              <div class="subcard">
                <p style="font-size:12px;font-weight:600;">Fungsi Utama &amp; Cara Kerja</p>
                <p style="margin-top:4px;font-size:13px;line-height:1.6;color:var(--text-secondary);">${escapeHtml(selectedComp.detail)}</p>
              </div>

              <div class="subcard">
                <p style="font-size:12px;font-weight:600;">Contoh Komponen / Perangkat</p>
                <p style="margin-top:4px;font-size:12.5px;line-height:1.55;color:var(--text-secondary);">${escapeHtml(selectedComp.examples)}</p>
              </div>
            </section>
          </div>

          <section class="card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h2 style="font-size:16px;font-weight:700;">Simulasi Cara Kerja CPU &amp; Memori (Fetch → Decode → Execute → Store)</h2>
                <p style="font-size:12px;color:var(--text-muted);">
                  Amati bagaimana Control Unit, Register, ALU, RAM, dan ROM berinteraksi menjalankan satu instruksi penjumlahan biner.
                </p>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" id="cpu-play-btn" class="btn btn-sm" style="background:#0e7490;color:#ffffff;">
                  ${iconHtml(cpuPlaying ? 'Pause' : 'Play', 14)}
                  <span>${cpuPlaying ? 'Jeda' : 'Putar Siklus'}</span>
                </button>
                <button type="button" id="cpu-next-btn" class="btn btn-secondary btn-sm">Tahap Berikutnya</button>
              </div>
            </div>

            <div class="grid-4" style="margin-top:14px;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
              ${CPU_CYCLE_STEPS.map(
                (st, idx) => `
                <button type="button" data-cpu-step="${idx}" class="btn btn-secondary btn-sm ${
                  cpuCycleIdx === idx ? 'is-active' : ''
                }" style="justify-content:flex-start;">${escapeHtml(st.stage)}</button>
              `
              ).join('')}
            </div>

            <div id="cpu-cycle-panel" class="grid-3" style="margin-top:14px;">
              <div class="subcard">
                <p style="font-size:11.5px;font-weight:600;color:var(--cyan-text);">Register Internal CPU</p>
                <p class="font-mono" style="margin-top:6px;font-size:12px;">PC (Program Counter): <strong>${escapeHtml(cpuStep.pc)}</strong></p>
                <p class="font-mono" style="margin-top:4px;font-size:12px;">IR (Instruction Reg): <strong>${escapeHtml(cpuStep.ir)}</strong></p>
                <p class="font-mono" style="margin-top:4px;font-size:12px;">Akumulator ALU: <strong>${escapeHtml(cpuStep.acc)}</strong></p>
              </div>
              <div class="subcard">
                <p style="font-size:11.5px;font-weight:600;color:var(--emerald-text);">Memori RAM &amp; ROM</p>
                <p style="margin-top:6px;font-size:12px;color:var(--text-secondary);"><strong>RAM:</strong> ${escapeHtml(cpuStep.ramNote)}</p>
                <p style="margin-top:4px;font-size:12px;color:var(--text-muted);"><strong>ROM:</strong> ${escapeHtml(cpuStep.romNote)}</p>
              </div>
              <div class="subcard">
                <p style="font-size:11.5px;font-weight:600;">Penjelasan Tahap Aktif</p>
                <p style="margin-top:6px;font-size:12.5px;line-height:1.55;color:var(--text-secondary);">${escapeHtml(cpuStep.summary)}</p>
              </div>
            </div>
          </section>

          <section class="card">
            <div id="g3-game-host"></div>
          </section>
        </div>
      `;

      function renderCompDetail() {
        const comp =
          COMPUTER_SYSTEM_COMPONENTS.find((c) => c.id === selectedCompId) || COMPUTER_SYSTEM_COMPONENTS[0];
        tabHost.querySelectorAll('[data-comp-id]').forEach((btn) => {
          btn.classList.toggle('is-selected', btn.getAttribute('data-comp-id') === comp.id);
        });
        const detailHost = tabHost.querySelector('#comp-detail-host');
        if (!detailHost) return;
        detailHost.innerHTML = `
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--cyan-text);">${escapeHtml(comp.pillar)} · Tahap ${escapeHtml(comp.iposStage)}</p>
            <h3 style="margin-top:2px;font-size:19px;font-weight:700;">${escapeHtml(comp.name)}</h3>
          </div>

          <div class="subcard">
            <p style="font-size:12px;font-weight:600;">Fungsi Utama &amp; Cara Kerja</p>
            <p style="margin-top:4px;font-size:13px;line-height:1.6;color:var(--text-secondary);">${escapeHtml(comp.detail)}</p>
          </div>

          <div class="subcard">
            <p style="font-size:12px;font-weight:600;">Contoh Komponen / Perangkat</p>
            <p style="margin-top:4px;font-size:12.5px;line-height:1.55;color:var(--text-secondary);">${escapeHtml(comp.examples)}</p>
          </div>
        `;
      }

      function renderCpuCyclePanel() {
        const step = CPU_CYCLE_STEPS[cpuCycleIdx] || CPU_CYCLE_STEPS[0];
        const playBtn = tabHost.querySelector('#cpu-play-btn');
        if (playBtn) {
          playBtn.innerHTML = `${iconHtml(cpuPlaying ? 'Pause' : 'Play', 14)}<span>${cpuPlaying ? 'Jeda' : 'Putar Siklus'}</span>`;
        }
        tabHost.querySelectorAll('[data-cpu-step]').forEach((btn) => {
          btn.classList.toggle('is-active', Number(btn.getAttribute('data-cpu-step')) === cpuCycleIdx);
        });
        const panel = tabHost.querySelector('#cpu-cycle-panel');
        if (!panel) return;
        panel.innerHTML = `
          <div class="subcard">
            <p style="font-size:11.5px;font-weight:600;color:var(--cyan-text);">Register Internal CPU</p>
            <p class="font-mono" style="margin-top:6px;font-size:12px;">PC (Program Counter): <strong>${escapeHtml(step.pc)}</strong></p>
            <p class="font-mono" style="margin-top:4px;font-size:12px;">IR (Instruction Reg): <strong>${escapeHtml(step.ir)}</strong></p>
            <p class="font-mono" style="margin-top:4px;font-size:12px;">Akumulator ALU: <strong>${escapeHtml(step.acc)}</strong></p>
          </div>
          <div class="subcard">
            <p style="font-size:11.5px;font-weight:600;color:var(--emerald-text);">Memori RAM &amp; ROM</p>
            <p style="margin-top:6px;font-size:12px;color:var(--text-secondary);"><strong>RAM:</strong> ${escapeHtml(step.ramNote)}</p>
            <p style="margin-top:4px;font-size:12px;color:var(--text-muted);"><strong>ROM:</strong> ${escapeHtml(step.romNote)}</p>
          </div>
          <div class="subcard">
            <p style="font-size:11.5px;font-weight:600;">Penjelasan Tahap Aktif</p>
            <p style="margin-top:6px;font-size:12.5px;line-height:1.55;color:var(--text-secondary);">${escapeHtml(step.summary)}</p>
          </div>
        `;
      }

      tabHost.querySelectorAll('[data-comp-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          selectedCompId = btn.getAttribute('data-comp-id');
          renderCompDetail();
        });
      });

      function syncCpuTimer() {
        if (cpuTimerId) {
          window.clearInterval(cpuTimerId);
          cpuTimerId = null;
        }
        if (cpuPlaying && activeTab === 'computer-sys') {
          cpuTimerId = window.setInterval(() => {
            cpuCycleIdx = (cpuCycleIdx + 1) % CPU_CYCLE_STEPS.length;
            renderCpuCyclePanel();
          }, 2200);
        }
      }

      tabHost.querySelector('#cpu-play-btn')?.addEventListener('click', () => {
        onInteract();
        cpuPlaying = !cpuPlaying;
        renderCpuCyclePanel();
        syncCpuTimer();
      });
      tabHost.querySelector('#cpu-next-btn')?.addEventListener('click', () => {
        onInteract();
        cpuPlaying = false;
        cpuCycleIdx = (cpuCycleIdx + 1) % CPU_CYCLE_STEPS.length;
        syncCpuTimer();
        renderCpuCyclePanel();
      });
      tabHost.querySelectorAll('[data-cpu-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          cpuPlaying = false;
          cpuCycleIdx = Number(btn.getAttribute('data-cpu-step'));
          syncCpuTimer();
          renderCpuCyclePanel();
        });
      });
      tabHost.querySelector('[data-complete-mod="computer-sys"]')?.addEventListener('click', () => {
        onInteract();
        addGamificationEvent({ type: 'module_complete', moduleId: 'computer-sys', label: 'Sistem Komputer' });
      });

      syncCpuTimer();
      gameCleanup = mountComputerBuilderGame(tabHost.querySelector('#g3-game-host'), onInteract);
    }

    function render() {
      stopActiveResources();

      const tabs = [
        { id: 'ipo', label: '1. Alur Kerja IPO' },
        { id: 'numeral', label: '2. Sistem Bilangan & Game' },
        { id: 'binary-ops', label: '3. Aritmatika Biner & Game' },
        { id: 'computer-sys', label: '4. Sistem Komputer & Game' },
        { id: 'gamification', label: '5. Pencapaian & XP' },
      ];

      simMount.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div id="inf-gamify-strip-host">
            ${renderGamifyStripHtml()}
          </div>

          <div class="tab-bar" role="tablist" aria-label="Materi dan game laboratorium Informatika">
            ${tabs
              .map(
                (t) => `
              <button
                type="button"
                role="tab"
                aria-selected="${activeTab === t.id}"
                data-inf-tab="${t.id}"
                class="tab-btn ${activeTab === t.id ? 'is-active-cyan' : ''}"
              >${escapeHtml(t.label)}</button>
            `
              )
              .join('')}
          </div>

          <div id="inf-tab-host"></div>
        </div>
      `;

      simMount.querySelectorAll('[data-inf-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          activeTab = btn.getAttribute('data-inf-tab');
          render();
        });
      });

      const tabHost = simMount.querySelector('#inf-tab-host');
      if (activeTab === 'ipo') mountIpoTab(tabHost);
      else if (activeTab === 'numeral') mountNumeralTab(tabHost);
      else if (activeTab === 'binary-ops') mountBinaryOpsTab(tabHost);
      else if (activeTab === 'computer-sys') mountComputerSysTab(tabHost);
      else {
        tabHost.innerHTML = `<div id="inf-gamification-host">${renderGamificationDashboardHtml()}</div>`;
      }
    }

    render();

    return () => {
      stopActiveResources();
      unsubscribeGamify();
    };
  });
}
