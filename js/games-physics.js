import Chart from 'chart.js/auto';
import { addGamificationEvent, loadGamification } from './gamification.js';
import { calculateMotionAtTime } from './physics.js';
import { escapeHtml, iconHtml, mountP5, syncRangeFill } from './shared.js';

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// =========================================================
// GAME 1 FISIKA: MOTION RACING (Simulasi Lintasan Real-Time)
// =========================================================
function generateRacingMissions(difficulty) {
  const missions = [];
  for (let i = 0; i < 5; i++) {
    if (difficulty === 'easy') {
      const t = randChoice([4, 5, 6, 8]);
      const vTrue = randChoice([4, 5, 6, 8, 10, 12]);
      const targetS = vTrue * t;
      missions.push({
        type: 'GLB',
        title: `Misi GLB #${i + 1}: Melaju Konstan ke Pos ${targetS} m`,
        desc: `Capai garis target s = ${targetS} m (±3 m) tepat pada t = ${t} s dengan percepatan a = 0 m/s².`,
        t,
        targetS,
        tol: 3,
        lockA: 0,
        maxFinalV: null,
        hint: `Gunakan rumus GLB: s = v₀ · t → v₀ = ${targetS} / ${t}`,
      });
    } else if (difficulty === 'medium') {
      const t = randChoice([4, 5, 6]);
      const v0True = randChoice([0, 2, 4, 6]);
      const aTrue = randChoice([1, 2, 3, 4]);
      const targetS = Number((v0True * t + 0.5 * aTrue * t * t).toFixed(1));
      missions.push({
        type: 'GLBB',
        title: `Misi GLBB #${i + 1}: Akselerasi Menuju ${targetS} m`,
        desc: `Atur kecepatan awal v₀ dan percepatan a agar mobil berhenti di zona s = ${targetS} m (±2 m) tepat pada t = ${t} s.`,
        t,
        targetS,
        tol: 2,
        lockA: null,
        maxFinalV: null,
        hint: `Banyak pasangan (v₀, a) yang memenuhi s = v₀·${t} + ½·a·${t}² = ${targetS} m.`,
      });
    } else {
      // Hard: Braking / speed trap mission (berhenti atau kecepatan akhir aman)
      const isBraking = i % 2 === 1;
      if (isBraking) {
        const t = randChoice([4, 5, 6]);
        const decel = randChoice([2, 3, 4]);
        const v0True = decel * t;
        const targetS = Number((v0True * t - 0.5 * decel * t * t).toFixed(1));
        missions.push({
          type: 'GLBB Pengereman',
          title: `Misi Hard #${i + 1}: Pengereman Presisi`,
          desc: `Mobil harus tepat mencapai s = ${targetS} m (±1.5 m) pada t = ${t} s sekaligus kecepatannya melambat hingga v ≤ 2 m/s!`,
          t,
          targetS,
          tol: 1.5,
          lockA: null,
          maxFinalV: 2,
          hint: `Cari v₀ dan perlambatan a < 0 agar v = v₀ + a·t ≈ 0 dan s = v₀t + ½at² = ${targetS} m.`,
        });
      } else {
        const t = randChoice([4, 5]);
        const v0True = randChoice([2, 4, 6]);
        const aTrue = randChoice([2, 3, 4]);
        const targetS = Number((v0True * t + 0.5 * aTrue * t * t).toFixed(1));
        const maxV = v0True + aTrue * t + 2;
        missions.push({
          type: 'GLBB Presisi',
          title: `Misi Hard #${i + 1}: Target Sempit + Batas Kecepatan`,
          desc: `Capai zona sempit s = ${targetS} m (±1.2 m) pada t = ${t} s dengan kecepatan akhir v ≤ ${maxV} m/s.`,
          t,
          targetS,
          tol: 1.2,
          lockA: null,
          maxFinalV: maxV,
          hint: `Gunakan persamaan s = v₀·t + ½·a·t² dan periksa v_akhir = v₀ + a·t.`,
        });
      }
    }
  }
  return missions;
}

export function mountMotionRacingGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let missions = [];
  let missionIdx = 0;
  let v0 = 4;
  let a = 0;
  let simT = 0;
  let running = false;
  let evaluated = false;
  let lastResult = null;
  let score = 0;
  let successCount = 0;
  let finished = false;
  let rafId = 0;
  let lastTs = 0;
  let p5Cleanup = null;

  function stopAnim() {
    running = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function destroyCanvas() {
    stopAnim();
    if (p5Cleanup) {
      p5Cleanup();
      p5Cleanup = null;
    }
  }

  function setupMission() {
    stopAnim();
    const m = missions[missionIdx];
    simT = 0;
    v0 = 4;
    a = m.lockA !== null ? m.lockA : 1;
    evaluated = false;
    lastResult = null;
  }

  function startGame() {
    missions = generateRacingMissions(difficulty);
    missionIdx = 0;
    score = 0;
    successCount = 0;
    finished = false;
    setupMission();
    render();
  }

  function launchCar() {
    if (running || evaluated) return;
    onInteract();
    const m = missions[missionIdx];
    simT = 0;
    running = true;
    lastTs = performance.now();

    const step = (now) => {
      if (!running) return;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      simT += dt * 1.6; // sedikit lebih cepat agar nyaman dimainkan
      if (simT >= m.t) {
        simT = m.t;
        running = false;
        evaluateLaunch();
        return;
      }
      updateTelemetry();
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  function evaluateLaunch() {
    const m = missions[missionIdx];
    const endState = calculateMotionAtTime(v0, a, m.t);
    const diffS = Math.abs(endState.position - m.targetS);
    const distOk = diffS <= m.tol;
    const velOk = m.maxFinalV === null || Math.abs(endState.velocity) <= m.maxFinalV;
    const passed = distOk && velOk;

    let roundPts = 0;
    if (passed) {
      successCount += 1;
      const mult = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.25 : 1;
      const precisionBonus = Math.max(0, Math.round((1 - diffS / m.tol) * 30));
      roundPts = Math.round((80 + precisionBonus) * mult);
      score += roundPts;
    }

    evaluated = true;
    lastResult = {
      passed,
      distOk,
      velOk,
      endState,
      diffS: Number(diffS.toFixed(2)),
      roundPts,
    };
    render();
  }

  function updateTelemetry() {
    const m = missions[missionIdx];
    const st = calculateMotionAtTime(v0, a, simT);
    const tEl = hostEl.querySelector('#phy-g1-t');
    const sEl = hostEl.querySelector('#phy-g1-s');
    const vEl = hostEl.querySelector('#phy-g1-v');
    if (tEl) tEl.textContent = `${st.time.toFixed(2)} / ${m.t.toFixed(1)} s`;
    if (sEl) sEl.textContent = `${st.position.toFixed(2)} m`;
    if (vEl) vEl.textContent = `${st.velocity.toFixed(2)} m/s`;
  }

  function nextMission() {
    missionIdx += 1;
    if (missionIdx >= missions.length) {
      finished = true;
      const accuracy = Math.round((successCount / missions.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'phy_racing',
        gameTitle: 'Motion Racing',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    setupMission();
    render();
  }

  function render() {
    destroyCanvas();
    if (finished) {
      const accuracy = Math.round((successCount / missions.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Balapan Kinematika Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Motion Racing</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Presisi tinggi! Kamu mengendalikan GLB dan GLBB dengan sangat akurat.' : 'Bagus! Hitung s = v₀t + ½at² terlebih dahulu sebelum meluncurkan mobil.'}
              </p>
            </div>
            <button type="button" id="phy-g1-replay" class="btn btn-primary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--accent-blue-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Misi Sukses</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${successCount}/${missions.length}</p>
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
      hostEl.querySelector('#phy-g1-replay')?.addEventListener('click', startGame);
      return;
    }

    const m = missions[missionIdx];
    const curState = calculateMotionAtTime(v0, a, simT);

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Game 1 Fisika · Lintasan Target SI</p>
            <h3 style="font-size:17px;font-weight:700;">Motion Racing</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(m.desc)}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-pg1-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>${escapeHtml(m.title)}</span>
          <span style="color:var(--accent-blue-text);">Skor: ${score} · Misi ${missionIdx + 1}/${missions.length}</span>
        </div>

        <div id="phy-g1-canvas" class="canvas-frame" role="img" aria-label="Arena balapan kinematika SI"></div>

        <div class="metrics-grid-4">
          <div class="subcard" style="padding:10px 12px;">
            <span style="font-size:11px;color:var(--text-muted);">Waktu</span>
            <p id="phy-g1-t" class="font-mono tabular-nums" style="font-size:15px;font-weight:700;">${curState.time.toFixed(2)} / ${m.t.toFixed(1)} s</p>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <span style="font-size:11px;color:var(--text-muted);">Posisi Mobil</span>
            <p id="phy-g1-s" class="font-mono tabular-nums" style="font-size:15px;font-weight:700;color:var(--accent-blue-text);">${curState.position.toFixed(2)} m</p>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <span style="font-size:11px;color:var(--text-muted);">Kecepatan Sesaat</span>
            <p id="phy-g1-v" class="font-mono tabular-nums" style="font-size:15px;font-weight:700;color:var(--cyan-text);">${curState.velocity.toFixed(2)} m/s</p>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <span style="font-size:11px;color:var(--text-muted);">Target Zona</span>
            <p class="font-mono tabular-nums" style="font-size:15px;font-weight:700;color:var(--emerald-text);">${m.targetS} ± ${m.tol} m</p>
          </div>
        </div>

        <div class="grid-2" style="gap:12px;">
          <div class="control-group">
            <div class="range-row">
              <label for="pg1-v0" style="font-weight:600;">Kecepatan Awal (v₀)</label>
              <span id="pg1-lbl-v0" class="font-mono tabular-nums" style="font-weight:700;color:var(--accent-blue-text);">${v0.toFixed(1)} m/s</span>
            </div>
            <input id="pg1-v0" type="range" min="0" max="26" step="0.5" value="${v0}" class="range-input" ${evaluated || running ? 'disabled' : ''} />
            <div class="range-bounds"><span>0 m/s</span><span>13</span><span>26 m/s</span></div>
          </div>

          <div class="control-group">
            <div class="range-row">
              <label for="pg1-a" style="font-weight:600;">Percepatan (a)${m.lockA !== null ? ' (Terkunci GLB)' : ''}</label>
              <span id="pg1-lbl-a" class="font-mono tabular-nums" style="font-weight:700;color:var(--amber-text);">${a.toFixed(1)} m/s²</span>
            </div>
            <input id="pg1-a" type="range" min="-6" max="8" step="0.5" value="${a}" class="range-input" ${m.lockA !== null || evaluated || running ? 'disabled' : ''} />
            <div class="range-bounds"><span>-6 m/s²</span><span>0</span><span>+8 m/s²</span></div>
          </div>
        </div>

        ${
          difficulty !== 'hard' && !evaluated
            ? `<p style="font-size:12px;color:var(--text-muted);">Petunjuk: ${escapeHtml(m.hint)}</p>`
            : ''
        }

        ${
          evaluated && lastResult
            ? `
          <div class="quiz-feedback ${lastResult.passed ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">
              ${
                lastResult.passed
                  ? `Tepat Sasaran! (+${lastResult.roundPts} poin · Deviasi ${lastResult.diffS} m)`
                  : `Melenceng dari Target (Deviasi ${lastResult.diffS} m${!lastResult.velOk ? ', kecepatan akhir melebihi batas' : ''})`
              }
            </p>
            <p class="font-mono" style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
              Perhitungan: s = (${v0})(${m.t}) + ½(${a})(${m.t})² = ${lastResult.endState.position} m | Target: ${m.targetS} m | v_akhir = ${lastResult.endState.velocity} m/s
            </p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="phy-g1-next" class="btn btn-primary btn-sm">
              <span>${missionIdx + 1 < missions.length ? 'Misi Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : `<div style="display:flex;justify-content:flex-end;">
                <button type="button" id="phy-g1-launch" class="btn btn-primary btn-sm" ${running ? 'disabled' : ''}>
                  ${iconHtml('Play', 14)}
                  <span>${running ? 'Mobil Sedang Melaju...' : 'Luncurkan Mobil'}</span>
                </button>
              </div>`
        }
      </div>
    `;

    syncRangeFill(hostEl.querySelector('#pg1-v0'), '#2563eb');
    syncRangeFill(hostEl.querySelector('#pg1-a'), '#d97706');

    p5Cleanup = mountP5(hostEl.querySelector('#phy-g1-canvas'), (p, el) => {
      p.setup = () => {
        const w = Math.max(280, el.clientWidth);
        p.createCanvas(w, 190);
        p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
      };
      p.windowResized = () => {
        const w = Math.max(280, el.clientWidth);
        p.resizeCanvas(w, 190);
      };
      p.draw = () => {
        const dark = document.documentElement.classList.contains('dark');
        const st = calculateMotionAtTime(v0, a, simT);
        const endPreview = calculateMotionAtTime(v0, a, m.t);
        const maxTrack = Math.max(m.targetS + 16, endPreview.position + 10, 40);
        const pad = 42;
        const trackW = p.width - pad * 2;
        const mapX = (sVal) => pad + (Math.max(-5, sVal) / maxTrack) * trackW;

        p.background(dark ? '#0f172a' : '#f8fafc');
        const roadY = 128;

        // Zona target hijau
        const zLeft = mapX(m.targetS - m.tol);
        const zRight = mapX(m.targetS + m.tol);
        p.noStroke();
        p.fill('rgba(16, 185, 129, 0.22)');
        p.rect(zLeft, 24, Math.max(10, zRight - zLeft), roadY - 24);
        p.stroke('#059669');
        p.strokeWeight(2);
        const targetX = mapX(m.targetS);
        p.line(targetX, 24, targetX, roadY);
        p.noStroke();
        p.fill(dark ? '#34d399' : '#047857');
        p.textAlign(p.CENTER, p.BOTTOM);
        p.textSize(10);
        p.textFont('JetBrains Mono, monospace');
        p.text(`Target ${m.targetS}m`, targetX, 20);

        // Jalan
        p.fill(dark ? '#1e293b' : '#cbd5e1');
        p.rect(18, roadY, p.width - 36, 22, 4);
        const step = maxTrack <= 60 ? 10 : maxTrack <= 140 ? 20 : 40;
        p.textAlign(p.CENTER, p.TOP);
        for (let meter = 0; meter <= maxTrack; meter += step) {
          const tx = mapX(meter);
          p.stroke('#64748b');
          p.strokeWeight(1);
          p.line(tx, roadY, tx, roadY + 7);
          p.noStroke();
          p.fill(dark ? '#94a3b8' : '#475569');
          p.text(`${meter}m`, tx, roadY + 26);
        }

        // Mobil
        const carX = p.constrain(mapX(st.position), 26, p.width - 26);
        const carY = roadY - 18;
        p.noStroke();
        p.fill('#2563eb');
        p.rect(carX - 22, carY - 6, 44, 16, 4);
        p.fill('#1d4ed8');
        p.quad(carX - 13, carY - 6, carX - 7, carY - 16, carX + 9, carY - 16, carX + 16, carY - 6);
        p.fill(dark ? '#020617' : '#0f172a');
        p.circle(carX - 12, roadY - 4, 11);
        p.circle(carX + 12, roadY - 4, 11);
      };
    });

    hostEl.querySelectorAll('[data-pg1-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-pg1-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelector('#pg1-v0')?.addEventListener('input', (e) => {
      v0 = parseFloat(e.target.value);
      const lbl = hostEl.querySelector('#pg1-lbl-v0');
      if (lbl) lbl.textContent = `${v0.toFixed(1)} m/s`;
      syncRangeFill(e.target, '#2563eb');
    });

    hostEl.querySelector('#pg1-a')?.addEventListener('input', (e) => {
      a = parseFloat(e.target.value);
      const lbl = hostEl.querySelector('#pg1-lbl-a');
      if (lbl) lbl.textContent = `${a.toFixed(1)} m/s²`;
      syncRangeFill(e.target, '#d97706');
    });

    hostEl.querySelector('#phy-g1-launch')?.addEventListener('click', launchCar);
    hostEl.querySelector('#phy-g1-next')?.addEventListener('click', nextMission);
  }

  startGame();
  return () => destroyCanvas();
}

// =========================================================
// GAME 2 FISIKA: PHYSICS SIMULATOR CHALLENGE
// =========================================================
function generateSimulatorChallenges(difficulty) {
  const list = [];
  for (let i = 0; i < 5; i++) {
    if (difficulty === 'easy') {
      const v0 = randChoice([0, 2, 4, 6]);
      const a = randChoice([2, 3, 4, 5]);
      const t = randChoice([3, 4, 5, 6]);
      const vTarget = v0 + a * t;
      list.push({
        prompt: `Sebuah benda bergerak lurus dengan kecepatan awal v₀ = ${v0} m/s selama t = ${t} s hingga kecepatannya mencapai v = ${vTarget} m/s. Hitung percepatan a (m/s²) agar simulasi tepat!`,
        askVar: 'a',
        askLabel: 'Percepatan (a)',
        unit: 'm/s²',
        known: { v0, t, vTarget },
        answer: a,
        tolerance: 0.2,
        simParams: (val) => ({ v0, a: val, t }),
        derivation: `a = (v − v₀) / t = (${vTarget} − ${v0}) / ${t} = ${a} m/s²`,
      });
    } else if (difficulty === 'medium') {
      const v0 = randChoice([2, 4, 6, 8]);
      const a = randChoice([2, 3, 4]);
      const t = randChoice([4, 5, 6]);
      const sTarget = v0 * t + 0.5 * a * t * t;
      list.push({
        prompt: `Kereta uji melaju dari kecepatan awal v₀ = ${v0} m/s selama t = ${t} s menempuh jarak s = ${sTarget} m. Kalibrasikan besar percepatan a (m/s²)!`,
        askVar: 'a',
        askLabel: 'Percepatan (a)',
        unit: 'm/s²',
        known: { v0, t, sTarget },
        answer: a,
        tolerance: 0.25,
        simParams: (val) => ({ v0, a: val, t }),
        derivation: `s = v₀·t + ½·a·t² → ${sTarget} = (${v0})(${t}) + ½·a·(${t}²) → a = 2·(${sTarget - v0 * t})/${t * t} = ${a} m/s²`,
      });
    } else {
      const kmh = randChoice([36, 54, 72, 90]);
      const v0 = kmh / 3.6; // m/s eksak (10, 15, 20, 25)
      const aNeg = randChoice([2, 2.5, 4, 5]);
      const tStop = Number((v0 / aNeg).toFixed(2));
      const sStop = Number(((v0 * v0) / (2 * aNeg)).toFixed(2));
      list.push({
        prompt: `Mobil melaju ${kmh} km/jam dan harus berhenti tepat di depan rintangan pada jarak s = ${sStop} m (v_akhir = 0). Tentukan nilai perlambatan a (tulis bertanda negatif, dalam m/s²)!`,
        askVar: 'a',
        askLabel: 'Percepatan Pengereman (a)',
        unit: 'm/s²',
        known: { v0, t: tStop, sTarget: sStop },
        answer: -aNeg,
        tolerance: 0.25,
        simParams: (val) => ({ v0, a: val, t: tStop }),
        derivation: `Konversi: ${kmh} km/jam = ${v0} m/s. Dengan v² = v₀² + 2·a·s → 0 = ${v0}² + 2·a·(${sStop}) → a = -${aNeg} m/s²`,
      });
    }
  }
  return list;
}

export function mountPhysicsSimulatorChallenge(hostEl, onInteract) {
  let difficulty = 'medium';
  let challenges = [];
  let idx = 0;
  let userVal = '';
  let tested = false;
  let testPassed = false;
  let simProgress = 0;
  let score = 0;
  let correctCount = 0;
  let finished = false;
  let rafId = 0;
  let p5Cleanup = null;

  function stopAnim() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (p5Cleanup) {
      p5Cleanup();
      p5Cleanup = null;
    }
  }

  function startGame() {
    challenges = generateSimulatorChallenges(difficulty);
    idx = 0;
    score = 0;
    correctCount = 0;
    userVal = '';
    tested = false;
    simProgress = 0;
    finished = false;
    render();
  }

  function runTest() {
    if (tested) return;
    const ch = challenges[idx];
    const num = Number(userVal);
    if (userVal.trim() === '' || Number.isNaN(num)) return;

    onInteract();
    tested = true;
    testPassed = Math.abs(num - ch.answer) <= ch.tolerance;
    if (testPassed) {
      correctCount += 1;
      score += difficulty === 'hard' ? 110 : difficulty === 'medium' ? 85 : 65;
    }

    simProgress = 0;
    const startTs = performance.now();
    const anim = (now) => {
      simProgress = Math.min(1, (now - startTs) / 900);
      if (simProgress < 1) rafId = requestAnimationFrame(anim);
    };
    render();
    rafId = requestAnimationFrame(anim);
  }

  function nextChallenge() {
    idx += 1;
    if (idx >= challenges.length) {
      finished = true;
      const accuracy = Math.round((correctCount / challenges.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'phy_simulator',
        gameTitle: 'Physics Simulator Challenge',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    userVal = '';
    tested = false;
    simProgress = 0;
    render();
  }

  function render() {
    stopAnim();
    if (finished) {
      const accuracy = Math.round((correctCount / challenges.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Kalibrasi Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Physics Simulator Challenge</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Luar biasa! Kamu mahir menurunkan variabel GLB & GLBB dari skenario fisis.' : 'Coba periksa lagi konversi km/jam ke m/s (÷ 3,6) dan rumus v² = v₀² + 2as.'}
              </p>
            </div>
            <button type="button" id="phy-g2-replay" class="btn btn-primary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--accent-blue-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Ketepatan</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}% (${correctCount}/${challenges.length})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Skenario</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${challenges.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#phy-g2-replay')?.addEventListener('click', startGame);
      return;
    }

    const ch = challenges[idx];
    const enteredNum = tested ? Number(userVal) : ch.answer;
    const params = ch.simParams(tested ? enteredNum : ch.answer);

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Game 2 Fisika · Kalibrasi Kinematika</p>
            <h3 style="font-size:17px;font-weight:700;">Physics Simulator Challenge</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-pg2-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Tantangan ${idx + 1}/${challenges.length}</span>
          <span style="color:var(--accent-blue-text);">Skor: ${score}</span>
        </div>

        <p style="font-size:14px;line-height:1.6;font-weight:500;">${escapeHtml(ch.prompt)}</p>

        <div id="phy-g2-canvas" class="canvas-frame" role="img" aria-label="Simulasi uji kalibrasi gerak"></div>

        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;">
          <div style="flex:1;min-width:210px;">
            <label for="phy-g2-input" style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);">
              Masukkan Nilai ${escapeHtml(ch.askLabel)} (${escapeHtml(ch.unit)})
            </label>
            <input id="phy-g2-input" type="number" step="0.1" class="num-input" value="${escapeHtml(userVal)}" placeholder="Contoh: ${ch.answer < 0 ? '-2.5' : '3'}" ${tested ? 'disabled' : ''} />
          </div>
          ${
            !tested
              ? `<button type="button" id="phy-g2-test" class="btn btn-primary" style="min-height:42px;">
                  ${iconHtml('Play', 15)}
                  <span>Uji Simulasi</span>
                </button>`
              : `<button type="button" id="phy-g2-next" class="btn btn-primary" style="min-height:42px;">
                  <span>${idx + 1 < challenges.length ? 'Tantangan Berikutnya' : 'Lihat Hasil Akhir'}</span>
                  ${iconHtml('ArrowRight', 15)}
                </button>`
          }
        </div>

        ${
          tested
            ? `<div class="quiz-feedback ${testPassed ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
                <p style="font-weight:700;">${testPassed ? 'Kalibrasi Berhasil!' : `Kalibrasi Meleset — Jawaban tepat: ${ch.answer} ${ch.unit}`}</p>
                <p class="font-mono" style="margin-top:5px;font-size:12px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(ch.derivation)}</p>
              </div>`
            : ''
        }
      </div>
    `;

    p5Cleanup = mountP5(hostEl.querySelector('#phy-g2-canvas'), (p, el) => {
      p.setup = () => {
        const w = Math.max(280, el.clientWidth);
        p.createCanvas(w, 130);
        p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
      };
      p.windowResized = () => p.resizeCanvas(Math.max(280, el.clientWidth), 130);
      p.draw = () => {
        const dark = document.documentElement.classList.contains('dark');
        p.background(dark ? '#0f172a' : '#f8fafc');
        const roadY = 92;
        const pad = 40;
        const trackW = p.width - pad * 2;
        const trueEnd = calculateMotionAtTime(params.v0, ch.answer, params.t).position;
        const userEnd = calculateMotionAtTime(params.v0, params.a, params.t).position;
        const maxS = Math.max(trueEnd * 1.15, userEnd * 1.15, 25);
        const mapX = (s) => pad + (Math.max(0, s) / maxS) * trackW;

        p.fill(dark ? '#1e293b' : '#cbd5e1');
        p.noStroke();
        p.rect(20, roadY, p.width - 40, 16, 4);

        const targetX = mapX(trueEnd);
        p.stroke('#059669');
        p.strokeWeight(2);
        p.line(targetX, 24, targetX, roadY);
        p.noStroke();
        p.fill(dark ? '#34d399' : '#047857');
        p.textFont('JetBrains Mono, monospace');
        p.textSize(10);
        p.textAlign(p.CENTER, p.BOTTOM);
        p.text(`Gate (${trueEnd.toFixed(1)}m)`, targetX, 20);

        const curT = tested ? simProgress * params.t : 0;
        const curPos = calculateMotionAtTime(params.v0, params.a, curT).position;
        const cx = p.constrain(mapX(curPos), 26, p.width - 26);

        p.fill(tested ? (testPassed ? '#059669' : '#e11d48') : '#2563eb');
        p.rect(cx - 20, roadY - 18, 40, 15, 4);
        p.fill('#0f172a');
        p.circle(cx - 11, roadY - 3, 9);
        p.circle(cx + 11, roadY - 3, 9);
      };
    });

    hostEl.querySelectorAll('[data-pg2-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-pg2-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    const inputEl = hostEl.querySelector('#phy-g2-input');
    inputEl?.addEventListener('input', (e) => {
      userVal = e.target.value;
    });
    inputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !tested) runTest();
    });
    hostEl.querySelector('#phy-g2-test')?.addEventListener('click', runTest);
    hostEl.querySelector('#phy-g2-next')?.addEventListener('click', nextChallenge);
  }

  startGame();
  return () => stopAnim();
}

// =========================================================
// GAME 3 FISIKA: GRAPH DETECTIVE (Chart.js s-t & v-t)
// =========================================================
function generateGraphCases(difficulty) {
  const cases = [];
  for (let i = 0; i < 6; i++) {
    if (difficulty === 'easy') {
      const kind = i % 3;
      if (kind === 0) {
        const v = randChoice([4, 6, 8, 10]);
        cases.push({
          title: 'Identifikasi Grafik v-t Mendatar',
          chartLabel: 'Kecepatan v (m/s) terhadap Waktu t (s)',
          points: [
            { x: 0, y: v },
            { x: 2, y: v },
            { x: 4, y: v },
            { x: 6, y: v },
          ],
          yLabel: 'v (m/s)',
          question: `Grafik v-t menunjukkan kecepatan tetap ${v} m/s selama 6 s. Jenis gerak dan jarak tempuhnya adalah...`,
          options: [
            `GLB · jarak ${v * 6} m`,
            `GLBB dipercepat · jarak ${v * 3} m`,
            `Diam · jarak 0 m`,
            `GLBB diperlambat · jarak ${v * 6} m`,
          ],
          correctIndex: 0,
          explanation: `Grafik v-t horizontal berarti a = 0 (GLB). Perpindahan = luas persegi panjang = ${v} × 6 = ${v * 6} m.`,
        });
      } else if (kind === 1) {
        const a = randChoice([2, 3, 4]);
        cases.push({
          title: 'Analisis Gradien Grafik v-t',
          chartLabel: 'Kecepatan v (m/s) terhadap Waktu t (s)',
          points: [
            { x: 0, y: 0 },
            { x: 2, y: 2 * a },
            { x: 4, y: 4 * a },
            { x: 6, y: 6 * a },
          ],
          yLabel: 'v (m/s)',
          question: `Pada grafik v-t di atas, percepatan benda selama 6 s pertama adalah...`,
          options: [`${a} m/s²`, `${a * 2} m/s²`, `${a * 6} m/s²`, `0 m/s²`],
          correctIndex: 0,
          explanation: `Percepatan = gradien grafik v-t = Δv / Δt = (${6 * a} − 0) / (6 − 0) = ${a} m/s².`,
        });
      } else {
        const v = randChoice([3, 5, 7]);
        cases.push({
          title: 'Membaca Grafik Posisi (s-t) Linear',
          chartLabel: 'Posisi s (m) terhadap Waktu t (s)',
          points: [
            { x: 0, y: 0 },
            { x: 2, y: 2 * v },
            { x: 4, y: 4 * v },
            { x: 6, y: 6 * v },
          ],
          yLabel: 's (m)',
          question: `Grafik s-t berupa garis lurus miring mencapai ${6 * v} m pada t = 6 s. Berapakah kecepatan konstan benda?`,
          options: [`${v} m/s`, `${v * 2} m/s`, `${6 * v} m/s`, `${v + 6} m/s`],
          correctIndex: 0,
          explanation: `Kemiringan grafik s-t menyatakan kecepatan: v = Δs / Δt = ${6 * v} / 6 = ${v} m/s (GLB).`,
        });
      }
    } else if (difficulty === 'medium') {
      const v0 = randChoice([2, 4, 6]);
      const a = randChoice([2, 3, 4]);
      const dt = 4;
      const vEnd = v0 + a * dt;
      const area = ((v0 + vEnd) / 2) * dt;
      if (i % 2 === 0) {
        cases.push({
          title: 'Luas Trapesium Grafik v-t',
          chartLabel: 'Kecepatan v (m/s) terhadap Waktu t (s)',
          points: [
            { x: 0, y: v0 },
            { x: 2, y: v0 + a * 2 },
            { x: 4, y: vEnd },
          ],
          yLabel: 'v (m/s)',
          question: `Hitung perpindahan benda dari t = 0 s sampai t = 4 s menggunakan luas daerah di bawah kurva v-t!`,
          options: [`${area} m`, `${vEnd * dt} m`, `${v0 * dt} m`, `${area + 10} m`],
          correctIndex: 0,
          explanation: `Luas trapesium = ½ × (v₀ + v_akhir) × Δt = ½ × (${v0} + ${vEnd}) × ${dt} = ${area} m.`,
        });
      } else {
        const vPeak = randChoice([12, 16, 20]);
        const decel = vPeak / 4;
        cases.push({
          title: 'Gradien Perlambatan pada Grafik v-t',
          chartLabel: 'Kecepatan v (m/s) terhadap Waktu t (s)',
          points: [
            { x: 0, y: vPeak },
            { x: 2, y: vPeak / 2 },
            { x: 4, y: 0 },
          ],
          yLabel: 'v (m/s)',
          question: `Grafik v-t turun dari ${vPeak} m/s menjadi 0 m/s dalam 4 s. Berapakah percepatan dan jarak pengeremannya?`,
          options: [
            `a = -${decel} m/s² · jarak ${vPeak * 2} m`,
            `a = +${decel} m/s² · jarak ${vPeak * 4} m`,
            `a = -${decel * 2} m/s² · jarak ${vPeak} m`,
            `a = 0 m/s² · jarak ${vPeak * 2} m`,
          ],
          correctIndex: 0,
          explanation: `Gradien a = (0 − ${vPeak}) / 4 = -${decel} m/s². Luas segitiga = ½ × 4 × ${vPeak} = ${vPeak * 2} m.`,
        });
      }
    } else {
      // Hard: 3-segment trapezoid profile (0->2s accel, 2->5s cruise, 5->7s brake to 0)
      const vCruise = randChoice([8, 10, 12, 14]);
      const a1 = vCruise / 2;
      const d1 = 0.5 * 2 * vCruise;
      const d2 = 3 * vCruise;
      const d3 = 0.5 * 2 * vCruise;
      const totalD = d1 + d2 + d3;
      const wrong1 = totalD - d3;
      const wrong2 = d2;
      const wrong3 = 7 * vCruise;

      cases.push({
        title: 'Profil Gerak 3 Segmen (Akselerasi · GLB · Pengereman)',
        chartLabel: 'Kecepatan v (m/s) terhadap Waktu t (s)',
        points: [
          { x: 0, y: 0 },
          { x: 2, y: vCruise },
          { x: 5, y: vCruise },
          { x: 7, y: 0 },
        ],
        yLabel: 'v (m/s)',
        question: `Berdasarkan grafik v-t tiga segmen (0–2 s dipercepat ke ${vCruise} m/s, 2–5 s konstan, 5–7 s mengerem hingga berhenti), total jarak tempuh benda adalah...`,
        options: [`${totalD} m`, `${wrong1} m`, `${wrong2} m`, `${wrong3} m`],
        correctIndex: 0,
        explanation: `Total jarak = luas 3 segmen: Segitiga 1 (½·2·${vCruise} = ${d1} m) + Persegi panjang (3·${vCruise} = ${d2} m) + Segitiga 2 (½·2·${vCruise} = ${d3} m) = ${totalD} m. Percepatan awal = ${a1} m/s².`,
      });
    }
  }
  return cases;
}

export function mountGraphDetectiveGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let cases = [];
  let caseIdx = 0;
  let shuffledOpts = [];
  let selectedIdx = null;
  let answered = false;
  let score = 0;
  let correctCount = 0;
  let finished = false;
  let chartInstance = null;

  function destroyChart() {
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
  }

  function setupCase() {
    const cur = cases[caseIdx];
    const pairs = cur.options.map((text, idx) => ({ text, isCorrect: idx === cur.correctIndex }));
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    shuffledOpts = pairs;
    selectedIdx = null;
    answered = false;
  }

  function startGame() {
    cases = generateGraphCases(difficulty);
    caseIdx = 0;
    score = 0;
    correctCount = 0;
    finished = false;
    setupCase();
    render();
  }

  function pickOption(optIdx) {
    if (answered) return;
    onInteract();
    selectedIdx = optIdx;
    answered = true;
    if (shuffledOpts[optIdx]?.isCorrect) {
      correctCount += 1;
      score += difficulty === 'hard' ? 100 : difficulty === 'medium' ? 80 : 60;
    }
    render();
  }

  function nextCase() {
    caseIdx += 1;
    if (caseIdx >= cases.length) {
      finished = true;
      const accuracy = Math.round((correctCount / cases.length) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'phy_graph',
        gameTitle: 'Graph Detective',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    setupCase();
    render();
  }

  function render() {
    destroyChart();
    if (finished) {
      const accuracy = Math.round((correctCount / cases.length) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Analisis Grafik Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Graph Detective</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Analisis grafikmu tajam! Gradien v-t dan luas kurva berhasil dibaca akurat.' : 'Ingat: gradien v-t = percepatan, sedangkan luas di bawah kurva v-t = perpindahan.'}
              </p>
            </div>
            <button type="button" id="phy-g3-replay" class="btn btn-primary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--accent-blue-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}% (${correctCount}/${cases.length})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kasus</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${cases.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#phy-g3-replay')?.addEventListener('click', startGame);
      return;
    }

    const cur = cases[caseIdx];
    const pickedCorrect = answered && shuffledOpts[selectedIdx]?.isCorrect;

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Game 3 Fisika · Analisis Grafik Kinematika</p>
            <h3 style="font-size:17px;font-weight:700;">Graph Detective</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-pg3-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Kasus ${caseIdx + 1}/${cases.length}: ${escapeHtml(cur.title)}</span>
          <span style="color:var(--accent-blue-text);">Skor: ${score}</span>
        </div>

        <div class="card" style="padding:14px;">
          <p style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">${escapeHtml(cur.chartLabel)}</p>
          <div class="chart-box" style="height:220px;">
            <canvas id="phy-g3-chart"></canvas>
          </div>
        </div>

        <p style="font-size:14px;font-weight:600;line-height:1.55;">${escapeHtml(cur.question)}</p>

        <div class="grid-2" style="gap:10px;">
          ${shuffledOpts
            .map((opt, i) => {
              let cls = 'quiz-option-btn font-mono';
              if (answered) {
                if (opt.isCorrect) cls += ' is-correct';
                else if (i === selectedIdx) cls += ' is-wrong';
              }
              return `
                <button type="button" class="${cls}" data-pg3-opt="${i}" ${answered ? 'disabled' : ''} style="justify-content:space-between;align-items:center;font-weight:600;">
                  <span>${String.fromCharCode(65 + i)}. ${escapeHtml(opt.text)}</span>
                  ${
                    answered && opt.isCorrect
                      ? `<span style="color:var(--emerald-text);">${iconHtml('CheckCircle2', 16)}</span>`
                      : answered && i === selectedIdx
                      ? `<span style="color:var(--rose-text);">${iconHtml('XCircle', 16)}</span>`
                      : ''
                  }
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
          <div class="quiz-feedback ${pickedCorrect ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">${pickedCorrect ? 'Analisis Tepat!' : 'Belum Tepat'}</p>
            <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(cur.explanation)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="phy-g3-next" class="btn btn-primary btn-sm">
              <span>${caseIdx + 1 < cases.length ? 'Kasus Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;

    const dark = document.documentElement.classList.contains('dark');
    const gridColor = dark ? '#1e293b' : '#e2e8f0';
    const tickColor = dark ? '#94a3b8' : '#64748b';
    const canvasEl = hostEl.querySelector('#phy-g3-chart');
    if (canvasEl) {
      chartInstance = new Chart(canvasEl, {
        type: 'line',
        data: {
          datasets: [
            {
              label: cur.yLabel,
              data: cur.points,
              borderColor: '#2563eb',
              backgroundColor: 'rgba(37, 99, 235, 0.16)',
              fill: true,
              borderWidth: 2.8,
              pointRadius: 4.5,
              pointBackgroundColor: '#2563eb',
              tension: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          parsing: false,
          scales: {
            x: {
              type: 'linear',
              min: 0,
              title: { display: true, text: 'Waktu t (s)', color: tickColor, font: { size: 11 } },
              grid: { color: gridColor },
              ticks: { color: tickColor, stepSize: 1 },
            },
            y: {
              beginAtZero: true,
              title: { display: true, text: cur.yLabel, color: tickColor, font: { size: 11 } },
              grid: { color: gridColor },
              ticks: { color: tickColor },
            },
          },
          plugins: { legend: { display: false } },
        },
      });
    }

    hostEl.querySelectorAll('[data-pg3-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-pg3-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-pg3-opt]').forEach((btn) => {
      btn.addEventListener('click', () => pickOption(Number(btn.getAttribute('data-pg3-opt'))));
    });

    hostEl.querySelector('#phy-g3-next')?.addEventListener('click', nextCase);
  }

  const onThemeChange = () => {
    if (!chartInstance) return;
    const dark = document.documentElement.classList.contains('dark');
    const gridColor = dark ? '#1e293b' : '#e2e8f0';
    const tickColor = dark ? '#94a3b8' : '#64748b';
    chartInstance.options.scales.x.grid = { color: gridColor };
    chartInstance.options.scales.y.grid = { color: gridColor };
    chartInstance.options.scales.x.ticks.color = tickColor;
    chartInstance.options.scales.y.ticks.color = tickColor;
    chartInstance.options.scales.x.title.color = tickColor;
    chartInstance.options.scales.y.title.color = tickColor;
    chartInstance.update('none');
  };
  window.addEventListener('digiquest:themechange', onThemeChange);

  startGame();
  return () => {
    window.removeEventListener('digiquest:themechange', onThemeChange);
    destroyChart();
  };
}
