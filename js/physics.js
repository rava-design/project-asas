import Chart from 'chart.js/auto';
import { mountSubjectGameArena } from './game-center.js';
import { iconHtml, mountP5, renderLabShell, syncRangeFill } from './shared.js';

export function calculateMotionAtTime(v0, a, t) {
  const clampedT = Math.max(0, t);
  const velocity = v0 + a * clampedT;
  const position = v0 * clampedT + 0.5 * a * clampedT * clampedT;

  let regime = 'GLB';
  if (Math.abs(a) < 1e-6) {
    regime = Math.abs(v0) < 1e-6 ? 'Diam' : 'GLB';
  } else if ((v0 >= 0 && a > 0) || (v0 <= 0 && a < 0)) {
    regime = 'GLBB Dipercepat';
  } else {
    const sameSignAfterStop = v0 * velocity >= 0;
    regime = sameSignAfterStop ? 'GLBB Diperlambat' : 'GLBB Dipercepat';
  }

  return {
    time: Number(clampedT.toFixed(2)),
    position: Number(position.toFixed(2)),
    velocity: Number(velocity.toFixed(2)),
    acceleration: Number(a.toFixed(2)),
    regime,
  };
}

export function generateMotionSeries(v0, a, tCurrent, step = 0.2) {
  const points = [];
  const safeCurrent = Math.max(0, tCurrent);
  const stepsCount = Math.floor(safeCurrent / step);

  for (let i = 0; i <= stepsCount; i++) {
    const t = Number((i * step).toFixed(2));
    const st = calculateMotionAtTime(v0, a, t);
    points.push({ t, s: st.position, v: st.velocity });
  }

  const lastT = points[points.length - 1]?.t ?? 0;
  if (safeCurrent - lastT > 0.01) {
    const endSt = calculateMotionAtTime(v0, a, safeCurrent);
    points.push({ t: Number(safeCurrent.toFixed(2)), s: endSt.position, v: endSt.velocity });
  }

  return points;
}

export function renderPhysicsLab(rootEl, ctx) {
  return renderLabShell(rootEl, { ...ctx, subjectId: 'physics' }, (simMount, onInteract) => {
    let activeTab = 'sim'; // 'sim' | 'games'
    let activeCleanup = null;

    function clearActiveTab() {
      if (typeof activeCleanup === 'function') {
        activeCleanup();
        activeCleanup = null;
      }
    }

    function mountSimulationPane(paneEl) {
      let v0 = 4;
      let a = 2;
      let duration = 10;
      let playbackSpeed = 1;
      let isRunning = false;
      let elapsedTime = 0;
      let rafId = 0;
      let lastTs = 0;

      paneEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="lab-grid-12">
          <div class="card col-span-8" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h2 style="font-size:16px;font-weight:600;">Lintasan Gerak Lurus (Satuan SI)</h2>
                <p style="font-size:12px;color:var(--text-muted);">
                  Mode gerak aktif: <strong id="phy-regime" style="color:var(--accent-blue-text);">GLBB Dipercepat</strong>
                </p>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" id="phy-play-btn" class="btn btn-primary btn-sm">
                  ${iconHtml('Play', 14)}
                  <span>Mulai</span>
                </button>
                <button type="button" id="phy-reset-btn" class="btn btn-secondary btn-sm">
                  ${iconHtml('RotateCcw', 14)}
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div id="phy-track-canvas" class="canvas-frame" role="img" aria-label="Animasi mobil pada lintasan gerak lurus"></div>

            <div class="control-group" style="padding:10px 14px;">
              <div class="range-row">
                <label for="phy-slider-t" style="font-weight:600;">Garis Waktu Percobaan (t)</label>
                <span id="phy-lbl-t-scrub" class="font-mono tabular-nums" style="font-weight:600;color:var(--accent-blue-text);">0.00 / 10.00 s</span>
              </div>
              <input id="phy-slider-t" type="range" min="0" max="10" step="0.05" value="0" class="range-input" />
            </div>

            <div class="metrics-grid-4">
              <div class="subcard">
                <p style="font-size:11px;color:var(--text-muted);">Waktu (t)</p>
                <p id="phy-val-t" class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:600;">0.00 <span style="font-size:12px;font-weight:400;">s</span></p>
              </div>
              <div class="subcard">
                <p style="font-size:11px;color:var(--text-muted);">Posisi (s)</p>
                <p id="phy-val-s" class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:600;color:var(--accent-blue-text);">0.00 <span style="font-size:12px;font-weight:400;">m</span></p>
              </div>
              <div class="subcard">
                <p style="font-size:11px;color:var(--text-muted);">Kecepatan (v)</p>
                <p id="phy-val-v" class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:600;color:var(--cyan-text);">4.00 <span style="font-size:12px;font-weight:400;">m/s</span></p>
              </div>
              <div class="subcard">
                <p style="font-size:11px;color:var(--text-muted);">Percepatan (a)</p>
                <p id="phy-val-a" class="font-mono tabular-nums" style="margin-top:4px;font-size:18px;font-weight:600;color:var(--amber-text);">2.00 <span style="font-size:12px;font-weight:400;">m/s²</span></p>
              </div>
            </div>

            <div id="phy-formula-live" class="subcard font-mono tabular-nums" style="font-size:12px;color:var(--text-secondary);"></div>
          </div>

          <div class="card col-span-4" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div style="display:flex;flex-direction:column;gap:14px;">
              <h2 style="font-size:16px;font-weight:600;">Kontrol Variabel Gerak</h2>

              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                <button type="button" data-phy-preset="glb" class="btn btn-secondary btn-sm">Preset GLB</button>
                <button type="button" data-phy-preset="accel" class="btn btn-secondary btn-sm">GLBB Dipercepat</button>
                <button type="button" data-phy-preset="decel" class="btn btn-secondary btn-sm">GLBB Diperlambat</button>
              </div>

              <div class="control-group">
                <div class="range-row">
                  <label for="phy-slider-v0" style="font-weight:600;">Kecepatan Awal (v₀)</label>
                  <span id="phy-lbl-v0" class="font-mono tabular-nums" style="font-weight:600;color:var(--accent-blue-text);">4.0 m/s</span>
                </div>
                <input id="phy-slider-v0" type="range" min="-10" max="20" step="0.5" value="4" class="range-input" />
                <div class="range-bounds"><span>-10 m/s</span><span>0</span><span>+20 m/s</span></div>
              </div>

              <div class="control-group">
                <div class="range-row">
                  <label for="phy-slider-a" style="font-weight:600;">Percepatan (a)</label>
                  <span id="phy-lbl-a" class="font-mono tabular-nums" style="font-weight:600;color:var(--amber-text);">2.0 m/s²</span>
                </div>
                <input id="phy-slider-a" type="range" min="-5" max="5" step="0.5" value="2" class="range-input" />
                <div class="range-bounds"><span>-5 m/s²</span><span>0 (GLB)</span><span>+5 m/s²</span></div>
              </div>

              <div class="control-group">
                <div class="range-row">
                  <label for="phy-slider-dur" style="font-weight:600;">Durasi Simulasi (t)</label>
                  <span id="phy-lbl-dur" class="font-mono tabular-nums" style="font-weight:600;">10 s</span>
                </div>
                <input id="phy-slider-dur" type="range" min="2" max="20" step="1" value="10" class="range-input" />
                <div class="range-bounds"><span>2 s</span><span>10 s</span><span>20 s</span></div>
              </div>

              <div>
                <span style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">Laju Pemutaran Simulasi</span>
                <div class="segmented-control">
                  <button type="button" data-phy-speed="0.5" class="segmented-btn font-mono">0.5×</button>
                  <button type="button" data-phy-speed="1" class="segmented-btn font-mono is-active">1×</button>
                  <button type="button" data-phy-speed="2" class="segmented-btn font-mono">2×</button>
                </div>
              </div>
            </div>

            <div id="phy-predict" class="subcard tabular-nums" style="font-size:12px;color:var(--text-secondary);"></div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px;">
              <h3 style="font-size:14px;font-weight:600;">Grafik Posisi terhadap Waktu (s-t)</h3>
              <span class="font-mono" style="font-size:12px;color:var(--text-muted);">s (m) vs t (s)</span>
            </div>
            <div class="chart-box">
              <canvas id="phy-chart-st"></canvas>
            </div>
          </div>

          <div class="card">
            <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px;">
              <h3 style="font-size:14px;font-weight:600;">Grafik Kecepatan terhadap Waktu (v-t)</h3>
              <span class="font-mono" style="font-size:12px;color:var(--text-muted);">Luas kurva = perpindahan</span>
            </div>
            <div class="chart-box">
              <canvas id="phy-chart-vt"></canvas>
            </div>
          </div>
        </div>
      </div>
    `;

    // Inisialisasi Chart.js untuk grafik s-t dan v-t
    const stChart = new Chart(paneEl.querySelector('#phy-chart-st'), {
      type: 'line',
      data: {
        datasets: [
          {
            label: 'Posisi (m)',
            data: [],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.12)',
            borderWidth: 2.5,
            pointRadius: 0,
            tension: 0.15,
          },
          {
            label: 'Titik Saat Ini',
            data: [],
            borderColor: '#ffffff',
            backgroundColor: '#2563eb',
            borderWidth: 2,
            pointRadius: 5,
            showLine: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        parsing: false,
        interaction: { mode: 'nearest', intersect: false },
        scales: {
          x: {
            type: 'linear',
            min: 0,
            max: duration,
            title: { display: true, text: 'Waktu t (s)', font: { size: 11 } },
            ticks: { font: { size: 11 } },
          },
          y: {
            title: { display: true, text: 'Posisi s (m)', font: { size: 11 } },
            ticks: { font: { size: 11 } },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => `t = ${Number(items[0]?.parsed?.x ?? 0).toFixed(2)} s`,
              label: (item) => `Posisi s = ${Number(item.parsed.y).toFixed(2)} m`,
            },
          },
        },
      },
    });

    const vtChart = new Chart(paneEl.querySelector('#phy-chart-vt'), {
      type: 'line',
      data: {
        datasets: [
          {
            label: 'Kecepatan (m/s)',
            data: [],
            borderColor: '#0891b2',
            backgroundColor: 'rgba(8, 145, 178, 0.14)',
            fill: true,
            borderWidth: 2.5,
            pointRadius: 0,
            tension: 0,
          },
          {
            label: 'Titik Saat Ini',
            data: [],
            borderColor: '#ffffff',
            backgroundColor: '#0891b2',
            borderWidth: 2,
            pointRadius: 5,
            showLine: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        parsing: false,
        interaction: { mode: 'nearest', intersect: false },
        scales: {
          x: {
            type: 'linear',
            min: 0,
            max: duration,
            title: { display: true, text: 'Waktu t (s)', font: { size: 11 } },
            ticks: { font: { size: 11 } },
          },
          y: {
            title: { display: true, text: 'Kecepatan v (m/s)', font: { size: 11 } },
            ticks: { font: { size: 11 } },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => `t = ${Number(items[0]?.parsed?.x ?? 0).toFixed(2)} s`,
              label: (item) => `Kecepatan v = ${Number(item.parsed.y).toFixed(2)} m/s`,
            },
          },
        },
      },
    });

    function syncReadoutsAndCharts() {
      const state = calculateMotionAtTime(v0, a, elapsedTime);
      const endState = calculateMotionAtTime(v0, a, duration);
      const dark = document.documentElement.classList.contains('dark');
      const gridColor = dark ? '#1e293b' : '#e2e8f0';
      const tickColor = dark ? '#94a3b8' : '#64748b';

      simMount.querySelector('#phy-regime').textContent = state.regime;
      simMount.querySelector('#phy-val-t').innerHTML = `${state.time.toFixed(2)} <span style="font-size:12px;font-weight:400;">s</span>`;
      simMount.querySelector('#phy-val-s').innerHTML = `${state.position.toFixed(2)} <span style="font-size:12px;font-weight:400;">m</span>`;
      simMount.querySelector('#phy-val-v').innerHTML = `${state.velocity.toFixed(2)} <span style="font-size:12px;font-weight:400;">m/s</span>`;
      simMount.querySelector('#phy-val-a').innerHTML = `${state.acceleration.toFixed(2)} <span style="font-size:12px;font-weight:400;">m/s²</span>`;

      simMount.querySelector('#phy-lbl-v0').textContent = `${v0.toFixed(1)} m/s`;
      simMount.querySelector('#phy-lbl-a').textContent = `${a.toFixed(1)} m/s²`;
      simMount.querySelector('#phy-lbl-dur').textContent = `${duration} s`;
      simMount.querySelector('#phy-lbl-t-scrub').textContent = `${state.time.toFixed(2)} / ${duration.toFixed(2)} s`;
      simMount.querySelector('#phy-predict').textContent =
        `Prediksi akhir pada t = ${duration} s: s = ${endState.position.toFixed(1)} m, v = ${endState.velocity.toFixed(1)} m/s`;

      const scrubEl = simMount.querySelector('#phy-slider-t');
      if (scrubEl) {
        scrubEl.max = String(duration);
        scrubEl.value = String(elapsedTime);
        syncRangeFill(scrubEl, '#2563eb');
      }
      syncRangeFill(simMount.querySelector('#phy-slider-v0'), '#2563eb');
      syncRangeFill(simMount.querySelector('#phy-slider-a'), '#d97706');
      syncRangeFill(simMount.querySelector('#phy-slider-dur'), '#475569');

      simMount.querySelectorAll('[data-phy-preset]').forEach((btn) => {
        const pName = btn.getAttribute('data-phy-preset');
        const matches =
          (pName === 'glb' && v0 === 8 && a === 0 && duration === 10) ||
          (pName === 'accel' && v0 === 2 && a === 2.5 && duration === 10) ||
          (pName === 'decel' && v0 === 18 && a === -3 && duration === 8);
        btn.classList.toggle('is-active', matches);
      });

      const formulaEl = simMount.querySelector('#phy-formula-live');
      if (Math.abs(a) < 1e-6) {
        formulaEl.innerHTML = `GLB: s = v · t = ${v0} × ${state.time.toFixed(2)} = <strong style="color:var(--accent-blue-text);">${state.position.toFixed(2)} m</strong>`;
      } else {
        formulaEl.innerHTML = `GLBB: s = (${v0})(${state.time.toFixed(2)}) + ½(${a})(${state.time.toFixed(2)})² = <strong style="color:var(--accent-blue-text);">${state.position.toFixed(2)} m</strong> | v = ${v0} + (${a})(${state.time.toFixed(2)}) = <strong style="color:var(--cyan-text);">${state.velocity.toFixed(2)} m/s</strong>`;
      }

      const playBtn = simMount.querySelector('#phy-play-btn');
      if (isRunning) {
        playBtn.innerHTML = `${iconHtml('Pause', 14)}<span>Jeda</span>`;
      } else {
        playBtn.innerHTML = `${iconHtml('Play', 14)}<span>${elapsedTime >= duration ? 'Ulangi' : 'Mulai'}</span>`;
      }

      const series = generateMotionSeries(v0, a, Math.max(0.25, elapsedTime), 0.2);
      stChart.options.scales.x.max = duration;
      vtChart.options.scales.x.max = duration;

      for (const ch of [stChart, vtChart]) {
        ch.options.scales.x.grid = { color: gridColor };
        ch.options.scales.y.grid = { color: gridColor };
        ch.options.scales.x.ticks.color = tickColor;
        ch.options.scales.y.ticks.color = tickColor;
        ch.options.scales.x.title.color = tickColor;
        ch.options.scales.y.title.color = tickColor;
      }

      stChart.data.datasets[0].data = series.map((pt) => ({ x: pt.t, y: pt.s }));
      stChart.data.datasets[1].data = [{ x: state.time, y: state.position }];
      vtChart.data.datasets[0].data = series.map((pt) => ({ x: pt.t, y: pt.v }));
      vtChart.data.datasets[1].data = [{ x: state.time, y: state.velocity }];
      stChart.update('none');
      vtChart.update('none');
    }

    function stopLoop() {
      isRunning = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      syncReadoutsAndCharts();
    }

    function startLoop() {
      if (elapsedTime >= duration) elapsedTime = 0;
      isRunning = true;
      lastTs = performance.now();

      const tick = (now) => {
        if (!isRunning) return;
        const dt = Math.min((now - lastTs) / 1000, 0.05);
        lastTs = now;
        elapsedTime += dt * playbackSpeed;
        if (elapsedTime >= duration) {
          elapsedTime = duration;
          stopLoop();
          return;
        }
        syncReadoutsAndCharts();
        rafId = requestAnimationFrame(tick);
      };

      syncReadoutsAndCharts();
      rafId = requestAnimationFrame(tick);
    }

    const p5Cleanup = mountP5(paneEl.querySelector('#phy-track-canvas'), (p, el) => {
      p.setup = () => {
        const w = Math.max(280, el.clientWidth);
        p.createCanvas(w, 240);
        p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
      };
      p.windowResized = () => {
        const w = Math.max(280, el.clientWidth);
        p.resizeCanvas(w, 240);
      };
      p.draw = () => {
        const dark = document.documentElement.classList.contains('dark');
        const motion = calculateMotionAtTime(v0, a, elapsedTime);

        const samples = [0, calculateMotionAtTime(v0, a, duration).position];
        if (a !== 0) {
          const tTurn = -v0 / a;
          if (tTurn > 0 && tTurn < duration) {
            samples.push(calculateMotionAtTime(v0, a, tTurn).position);
          }
        }
        const minPos = Math.min(...samples, -10);
        const maxPos = Math.max(...samples, 60);
        const span = Math.max(20, maxPos - minPos);
        const padLeft = 48;
        const padRight = 48;
        const trackWidth = p.width - padLeft - padRight;
        const mapX = (pos) => padLeft + ((pos - minPos) / span) * trackWidth;

        p.background(dark ? '#0f172a' : '#f8fafc');
        const roadY = 166;

        p.stroke(dark ? '#1e293b' : '#e2e8f0');
        p.strokeWeight(1);
        for (let gx = padLeft; gx <= p.width - padRight; gx += trackWidth / 8) {
          p.line(gx, 24, gx, roadY);
        }

        p.noStroke();
        p.fill(dark ? '#1e293b' : '#cbd5e1');
        p.rect(20, roadY, p.width - 40, 26, 4);

        p.stroke(dark ? '#475569' : '#94a3b8');
        p.strokeWeight(1.5);
        p.line(20, roadY, p.width - 20, roadY);

        const stepMeters = span <= 50 ? 5 : span <= 150 ? 20 : span <= 400 ? 50 : 100;
        const firstTick = Math.ceil(minPos / stepMeters) * stepMeters;
        p.textAlign(p.CENTER, p.TOP);
        p.textSize(10);
        p.textFont('JetBrains Mono, monospace');

        for (let m = firstTick; m <= maxPos; m += stepMeters) {
          const tx = mapX(m);
          p.stroke('#64748b');
          p.strokeWeight(m === 0 ? 2 : 1);
          p.line(tx, roadY, tx, roadY + (m === 0 ? 12 : 8));
          p.noStroke();
          p.fill(dark ? '#94a3b8' : '#475569');
          p.text(`${m}m`, tx, roadY + 32);
        }

        const zeroX = mapX(0);
        p.stroke('#059669');
        p.strokeWeight(1.5);
        p.line(zeroX, 42, zeroX, roadY);
        p.noStroke();
        p.fill(dark ? '#34d399' : '#047857');
        p.textAlign(p.CENTER, p.BOTTOM);
        p.text('Start (0 m)', zeroX, 38);

        const carX = p.constrain(mapX(motion.position), 36, p.width - 36);
        const carY = roadY - 22;

        p.noStroke();
        p.fill(dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.12)');
        p.ellipse(carX, roadY + 2, 54, 7);

        p.fill('#2563eb');
        p.rect(carX - 26, carY - 8, 52, 20, 5);
        p.fill('#1d4ed8');
        p.quad(carX - 16, carY - 8, carX - 9, carY - 21, carX + 12, carY - 21, carX + 20, carY - 8);
        p.fill(dark ? '#bae6fd' : '#e0f2fe');
        p.quad(carX - 13, carY - 9, carX - 7, carY - 18, carX + 10, carY - 18, carX + 16, carY - 9);

        const wheelAngle = motion.position * 0.4;
        for (const wx of [carX - 14, carX + 14]) {
          const wy = roadY - 5;
          p.fill(dark ? '#020617' : '#0f172a');
          p.circle(wx, wy, 14);
          p.fill('#94a3b8');
          p.circle(wx, wy, 6);
          p.stroke('#e2e8f0');
          p.strokeWeight(1);
          p.line(wx, wy, wx + Math.cos(wheelAngle) * 5, wy + Math.sin(wheelAngle) * 5);
          p.noStroke();
        }

        if (Math.abs(motion.velocity) > 0.1) {
          const vLen = p.constrain(motion.velocity * 2.5, -75, 75);
          const vy = carY - 34;
          p.stroke('#0284c7');
          p.strokeWeight(2.5);
          p.line(carX, vy, carX + vLen, vy);
          const dir = vLen >= 0 ? 1 : -1;
          p.fill('#0284c7');
          p.noStroke();
          p.triangle(carX + vLen, vy, carX + vLen - 7 * dir, vy - 4, carX + vLen - 7 * dir, vy + 4);
          p.textAlign(p.CENTER, p.BOTTOM);
          p.textSize(11);
          p.text(`v = ${motion.velocity.toFixed(1)} m/s`, carX + vLen / 2, vy - 5);
        }

        if (Math.abs(a) > 0.05) {
          const aLen = p.constrain(a * 9, -55, 55);
          const ay = carY - 54;
          p.stroke('#d97706');
          p.strokeWeight(2);
          p.line(carX, ay, carX + aLen, ay);
          const dirA = aLen >= 0 ? 1 : -1;
          p.fill('#d97706');
          p.noStroke();
          p.triangle(carX + aLen, ay, carX + aLen - 6 * dirA, ay - 3.5, carX + aLen - 6 * dirA, ay + 3.5);
          p.textAlign(p.CENTER, p.BOTTOM);
          p.textSize(10);
          p.text(`a = ${a.toFixed(1)} m/s²`, carX + aLen / 2, ay - 4);
        }
      };
    });

    const sliderV0 = simMount.querySelector('#phy-slider-v0');
    const sliderA = simMount.querySelector('#phy-slider-a');
    const sliderDur = simMount.querySelector('#phy-slider-dur');
    const sliderT = simMount.querySelector('#phy-slider-t');

    sliderT.addEventListener('input', (e) => {
      onInteract();
      elapsedTime = parseFloat(e.target.value);
      stopLoop();
    });

    simMount.querySelector('#phy-play-btn').addEventListener('click', () => {
      onInteract();
      if (isRunning) stopLoop();
      else startLoop();
    });

    simMount.querySelector('#phy-reset-btn').addEventListener('click', () => {
      elapsedTime = 0;
      stopLoop();
    });

    sliderV0.addEventListener('input', (e) => {
      onInteract();
      v0 = parseFloat(e.target.value);
      elapsedTime = 0;
      stopLoop();
    });

    sliderA.addEventListener('input', (e) => {
      onInteract();
      a = parseFloat(e.target.value);
      elapsedTime = 0;
      stopLoop();
    });

    sliderDur.addEventListener('input', (e) => {
      onInteract();
      duration = parseInt(e.target.value, 10);
      if (elapsedTime > duration) elapsedTime = duration;
      syncReadoutsAndCharts();
    });

    simMount.querySelectorAll('[data-phy-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playbackSpeed = parseFloat(btn.getAttribute('data-phy-speed'));
        simMount.querySelectorAll('[data-phy-speed]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    simMount.querySelectorAll('[data-phy-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onInteract();
        const preset = btn.getAttribute('data-phy-preset');
        if (preset === 'glb') {
          v0 = 8;
          a = 0;
          duration = 10;
        } else if (preset === 'accel') {
          v0 = 2;
          a = 2.5;
          duration = 10;
        } else {
          v0 = 18;
          a = -3;
          duration = 8;
        }
        sliderV0.value = String(v0);
        sliderA.value = String(a);
        sliderDur.value = String(duration);
        elapsedTime = 0;
        stopLoop();
      });
    });

      const onThemeChange = () => syncReadoutsAndCharts();
      window.addEventListener('digiquest:themechange', onThemeChange);
      syncReadoutsAndCharts();

      return () => {
        window.removeEventListener('digiquest:themechange', onThemeChange);
        if (rafId) cancelAnimationFrame(rafId);
        isRunning = false;
        p5Cleanup();
        stChart.destroy();
        vtChart.destroy();
      };
    }

    function renderTabShell() {
      clearActiveTab();
      simMount.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="tab-bar" role="tablist" aria-label="Mode laboratorium fisika">
            <button type="button" role="tab" aria-selected="${activeTab === 'sim'}" data-phy-tab="sim" class="tab-btn ${
              activeTab === 'sim' ? 'is-active-blue' : ''
            }">1. Simulasi Gerak &amp; Grafik</button>
            <button type="button" role="tab" aria-selected="${activeTab === 'games'}" data-phy-tab="games" class="tab-btn ${
              activeTab === 'games' ? 'is-active-blue' : ''
            }">2. Game Edukasi Fisika</button>
          </div>
          <div id="phy-tab-pane"></div>
        </div>
      `;

      simMount.querySelectorAll('[data-phy-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-phy-tab');
          if (next && next !== activeTab) {
            onInteract();
            activeTab = next;
            renderTabShell();
          }
        });
      });

      const pane = simMount.querySelector('#phy-tab-pane');
      if (activeTab === 'sim') {
        activeCleanup = mountSimulationPane(pane);
      } else {
        activeCleanup = mountSubjectGameArena(pane, {
          subjectId: 'physics',
          accentActiveClass: 'is-active-blue',
          onInteract,
        });
      }
    }

    renderTabShell();

    return () => {
      clearActiveTab();
    };
  });
}
