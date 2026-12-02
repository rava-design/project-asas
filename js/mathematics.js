import { mountSubjectGameArena } from './game-center.js';
import { escapeHtml, iconHtml, mountP5, renderLabShell, syncRangeFill } from './shared.js';

const NON_ZERO_A_VALUES = [-4, -3.5, -3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4];

export function evaluateQuadratic(a, b, c, x) {
  return a * x * x + b * x + c;
}

export function analyzeQuadratic(rawA, b, c) {
  const a = Math.abs(rawA) < 0.1 ? (rawA >= 0 ? 0.5 : -0.5) : Number(rawA.toFixed(2));
  const discriminant = Number((b * b - 4 * a * c).toFixed(4));
  const axisRaw = -b / (2 * a);
  const axisOfSymmetry = Number((Math.abs(axisRaw) < 1e-9 ? 0 : axisRaw).toFixed(3));
  const vertexY = Number(evaluateQuadratic(a, b, c, axisOfSymmetry).toFixed(3));

  let rootsType = '';
  let roots = [];

  if (discriminant > 1e-6) {
    rootsType = 'Dua akar real berbeda (D > 0)';
    const sqrtD = Math.sqrt(discriminant);
    const x1 = Number(((-b - sqrtD) / (2 * a)).toFixed(3));
    const x2 = Number(((-b + sqrtD) / (2 * a)).toFixed(3));
    roots = [x1, x2].sort((u, v) => u - v);
  } else if (Math.abs(discriminant) <= 1e-6) {
    rootsType = 'Satu akar real kembar (D = 0)';
    roots = [axisOfSymmetry];
  } else {
    rootsType = 'Tidak memiliki akar real (D < 0)';
    roots = [];
  }

  return {
    a,
    b,
    c,
    discriminant: Number(discriminant.toFixed(2)),
    openingDirection: a > 0 ? 'Membuka ke atas (a > 0)' : 'Membuka ke bawah (a < 0)',
    vertex: { x: axisOfSymmetry, y: vertexY },
    axisOfSymmetry,
    yIntercept: { x: 0, y: Number(c.toFixed(2)) },
    rootsType,
    roots,
  };
}

export function formatQuadraticEquation(a, b, c) {
  const aStr = a === 1 ? 'x²' : a === -1 ? '-x²' : `${a}x²`;
  const bStr = b === 0 ? '' : b > 0 ? ` + ${b === 1 ? '' : b}x` : ` - ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
  const cStr = c === 0 ? '' : c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
  return `y = ${aStr}${bStr}${cStr}`;
}

export function renderMathematicsLab(rootEl, ctx) {
  return renderLabShell(rootEl, { ...ctx, subjectId: 'mathematics' }, (simMount, onInteract) => {
    let activeTab = 'explorer'; // 'explorer' | 'games'
    let activeCleanup = null;

    function clearActiveTab() {
      if (typeof activeCleanup === 'function') {
        activeCleanup();
        activeCleanup = null;
      }
    }

    function mountExplorerPane(paneEl) {
      let aIndex = 9; // a = 1
      let b = -2;
      let c = -3;

      paneEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="lab-grid-12">
          <div class="card col-span-7">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
              <div>
                <p style="font-size:12px;color:var(--text-muted);">Fungsi Kuadrat Aktif</p>
                <h2 id="quad-eq-title" class="font-mono" style="font-size:18px;font-weight:700;">y = x² - 2x - 3</h2>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11px;color:var(--text-secondary);">
                <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:9px;height:9px;border-radius:999px;background:#2563eb;"></span>Titik Puncak</span>
                <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:9px;height:9px;border-radius:999px;background:#059669;"></span>Akar Real</span>
                <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:9px;height:9px;border-radius:999px;background:#0891b2;"></span>Potong Sumbu-Y</span>
                <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:12px;height:2px;background:#d97706;"></span>Sumbu Simetri</span>
              </div>
            </div>

            <div id="quad-canvas-mount" class="canvas-frame" role="img" aria-label="Grafik parabola fungsi kuadrat"></div>
            <p style="margin-top:8px;font-size:11px;color:var(--text-muted);">
              Arahkan kursor atau sentuh bidang grafik untuk membaca koordinat (x, f(x)) secara langsung.
            </p>
          </div>

          <div class="card col-span-5" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h2 style="font-size:16px;font-weight:600;">Koefisien Persamaan</h2>
              <button type="button" id="quad-reset-btn" class="btn btn-secondary btn-sm">
                ${iconHtml('RotateCcw', 14)}
                <span>Reset</span>
              </button>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" data-quad-preset="dpos" class="btn btn-secondary btn-sm">D &gt; 0 (2 Akar)</button>
              <button type="button" data-quad-preset="dzero" class="btn btn-secondary btn-sm">D = 0 (1 Akar)</button>
              <button type="button" data-quad-preset="dneg" class="btn btn-secondary btn-sm">D &lt; 0 (0 Akar)</button>
            </div>

            <div class="control-group">
              <div class="range-row">
                <label for="quad-slider-a" style="font-weight:600;">Koefisien a (a ≠ 0)</label>
                <span id="quad-lbl-a" class="font-mono tabular-nums" style="font-weight:600;color:var(--rose-text);">a = 1</span>
              </div>
              <input id="quad-slider-a" type="range" min="0" max="${NON_ZERO_A_VALUES.length - 1}" step="1" value="${aIndex}" class="range-input" />
              <p style="margin-top:4px;font-size:11px;color:var(--text-muted);">
                Nilai a = 0 dilewati otomatis agar tetap menjadi persamaan kuadrat.
              </p>
            </div>

            <div class="control-group">
              <div class="range-row">
                <label for="quad-slider-b" style="font-weight:600;">Koefisien b</label>
                <span id="quad-lbl-b" class="font-mono tabular-nums" style="font-weight:600;color:var(--amber-text);">b = -2</span>
              </div>
              <input id="quad-slider-b" type="range" min="-10" max="10" step="0.5" value="${b}" class="range-input" />
            </div>

            <div class="control-group">
              <div class="range-row">
                <label for="quad-slider-c" style="font-weight:600;">Konstanta c</label>
                <span id="quad-lbl-c" class="font-mono tabular-nums" style="font-weight:600;color:var(--cyan-text);">c = -3</span>
              </div>
              <input id="quad-slider-c" type="range" min="-10" max="10" step="0.5" value="${c}" class="range-input" />
            </div>

            <div class="subcard" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
              <div style="display:flex;justify-content:space-between;gap:8px;padding-bottom:6px;border-bottom:1px solid var(--border-hairline);">
                <span style="color:var(--text-muted);">Arah Bukaan</span>
                <strong id="quad-res-dir"></strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:8px;padding-bottom:6px;border-bottom:1px solid var(--border-hairline);">
                <span style="color:var(--text-muted);">Sumbu Simetri (x = -b/2a)</span>
                <strong id="quad-res-sym" class="font-mono tabular-nums" style="color:var(--amber-text);"></strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:8px;padding-bottom:6px;border-bottom:1px solid var(--border-hairline);">
                <span style="color:var(--text-muted);">Titik Puncak</span>
                <strong id="quad-res-vertex" class="font-mono tabular-nums" style="color:var(--accent-blue-text);"></strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:8px;padding-bottom:6px;border-bottom:1px solid var(--border-hairline);">
                <span style="color:var(--text-muted);">Diskriminan (D = b² - 4ac)</span>
                <strong id="quad-res-disc" class="font-mono tabular-nums"></strong>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <span style="color:var(--text-muted);">Status &amp; Akar Real</span>
                  <strong id="quad-res-rtype" style="color:var(--emerald-text);text-align:right;"></strong>
                </div>
                <p id="quad-res-roots" class="font-mono tabular-nums" style="margin-top:4px;font-weight:500;"></p>
              </div>
            </div>
          </div>
        </div>

        <div class="grid-3">
          <div class="card" style="font-size:12px;">
            <p id="quad-exp-a-title" style="font-weight:600;color:var(--rose-text);"></p>
            <p id="quad-exp-a-body" style="margin-top:6px;line-height:1.6;color:var(--text-secondary);"></p>
          </div>
          <div class="card" style="font-size:12px;">
            <p id="quad-exp-b-title" style="font-weight:600;color:var(--amber-text);"></p>
            <p id="quad-exp-b-body" style="margin-top:6px;line-height:1.6;color:var(--text-secondary);"></p>
          </div>
          <div class="card" style="font-size:12px;">
            <p id="quad-exp-c-title" style="font-weight:600;color:var(--cyan-text);"></p>
            <p id="quad-exp-c-body" style="margin-top:6px;line-height:1.6;color:var(--text-secondary);"></p>
          </div>
        </div>
      </div>
    `;

    function getCurrentA() {
      return NON_ZERO_A_VALUES[aIndex] ?? 1;
    }

    function syncReadouts() {
      const a = getCurrentA();
      const analysis = analyzeQuadratic(a, b, c);
      const eq = formatQuadraticEquation(a, b, c);

      simMount.querySelector('#quad-eq-title').textContent = eq;
      simMount.querySelector('#quad-lbl-a').textContent = `a = ${a}`;
      simMount.querySelector('#quad-lbl-b').textContent = `b = ${b}`;
      simMount.querySelector('#quad-lbl-c').textContent = `c = ${c}`;

      simMount.querySelector('#quad-res-dir').textContent = analysis.openingDirection;
      simMount.querySelector('#quad-res-sym').textContent = `x = ${analysis.axisOfSymmetry}`;
      simMount.querySelector('#quad-res-vertex').textContent = `(${analysis.vertex.x}, ${analysis.vertex.y})`;
      simMount.querySelector('#quad-res-disc').textContent = `D = ${analysis.discriminant}`;
      simMount.querySelector('#quad-res-rtype').textContent = analysis.rootsType;

      const rootsEl = simMount.querySelector('#quad-res-roots');
      if (analysis.roots.length === 2) {
        rootsEl.textContent = `x₁ = ${analysis.roots[0]},  x₂ = ${analysis.roots[1]}`;
      } else if (analysis.roots.length === 1) {
        rootsEl.textContent = `x₁ = x₂ = ${analysis.roots[0]} (menyinggung sumbu-X)`;
      } else {
        rootsEl.textContent = 'Tidak ada perpotongan dengan sumbu-X (kurva definit)';
      }

      simMount.querySelector('#quad-exp-a-title').textContent = `Pengaruh a = ${a}`;
      simMount.querySelector('#quad-exp-a-body').textContent =
        (a > 0
          ? 'Karena a > 0, parabola terbuka ke atas sehingga titik puncak merupakan titik minimum.'
          : 'Karena a < 0, parabola terbuka ke bawah sehingga titik puncak merupakan titik maksimum.') +
        ' Semakin besar |a|, bukaan parabola semakin sempit.';

      simMount.querySelector('#quad-exp-b-title').textContent = `Pengaruh b = ${b}`;
      simMount.querySelector('#quad-exp-b-body').textContent =
        `Menggeser posisi sumbu simetri x = -b/(2a) menjadi x = ${analysis.axisOfSymmetry}. Jika a dan b bertanda sama, puncak berada di sebelah kiri sumbu-Y.`;

      simMount.querySelector('#quad-exp-c-title').textContent = `Pengaruh c = ${c}`;
      simMount.querySelector('#quad-exp-c-body').textContent =
        `Menentukan pergeseran vertikal dan titik potong grafik pada sumbu-Y, yaitu tepat di koordinat (0, ${c}).`;

      syncRangeFill(simMount.querySelector('#quad-slider-a'), '#e11d48');
      syncRangeFill(simMount.querySelector('#quad-slider-b'), '#d97706');
      syncRangeFill(simMount.querySelector('#quad-slider-c'), '#0891b2');

      simMount.querySelectorAll('[data-quad-preset]').forEach((btn) => {
        const pName = btn.getAttribute('data-quad-preset');
        const active =
          (pName === 'dpos' && analysis.discriminant > 1e-6) ||
          (pName === 'dzero' && Math.abs(analysis.discriminant) <= 1e-6) ||
          (pName === 'dneg' && analysis.discriminant < -1e-6);
        btn.classList.toggle('is-active', active);
      });
    }

    const p5Cleanup = mountP5(paneEl.querySelector('#quad-canvas-mount'), (p, el) => {
      p.setup = () => {
        const w = Math.max(280, el.clientWidth);
        p.createCanvas(w, 420);
        p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
      };
      p.windowResized = () => {
        const w = Math.max(280, el.clientWidth);
        p.resizeCanvas(w, 420);
      };
      p.draw = () => {
        const a = getCurrentA();
        const analysis = analyzeQuadratic(a, b, c);
        const dark = document.documentElement.classList.contains('dark');

        p.background(dark ? '#0f172a' : '#f8fafc');
        const range = 10;
        const cx = p.width / 2;
        const cy = p.height / 2;
        const scale = Math.min(p.width, p.height) / (range * 2 + 2);
        const toPxX = (x) => cx + x * scale;
        const toPxY = (y) => cy - y * scale;

        p.stroke(dark ? '#1e293b' : '#e2e8f0');
        p.strokeWeight(1);
        for (let i = -range; i <= range; i++) {
          const px = toPxX(i);
          const py = toPxY(i);
          p.line(px, 12, px, p.height - 12);
          p.line(12, py, p.width - 12, py);
        }

        p.stroke(dark ? '#64748b' : '#475569');
        p.strokeWeight(1.5);
        p.line(12, cy, p.width - 12, cy);
        p.line(cx, 12, cx, p.height - 12);

        p.noStroke();
        p.fill(dark ? '#94a3b8' : '#64748b');
        p.textSize(10);
        p.textFont('JetBrains Mono, monospace');
        for (let i = -10; i <= 10; i += 2) {
          if (i === 0) continue;
          p.textAlign(p.CENTER, p.TOP);
          p.text(String(i), toPxX(i), cy + 5);
          p.textAlign(p.RIGHT, p.CENTER);
          p.text(String(i), cx - 6, toPxY(i));
        }
        p.textAlign(p.RIGHT, p.TOP);
        p.text('0', cx - 5, cy + 4);

        const symPx = toPxX(analysis.axisOfSymmetry);
        p.stroke('#d97706');
        p.strokeWeight(1.5);
        const ctx2d = p.drawingContext;
        ctx2d.save();
        ctx2d.setLineDash([5, 5]);
        p.line(symPx, 12, symPx, p.height - 12);
        ctx2d.restore();

        p.noFill();
        p.stroke('#e11d48');
        p.strokeWeight(2.75);
        p.beginShape();
        for (let px = 0; px <= p.width; px += 2) {
          const mathX = (px - cx) / scale;
          const mathY = evaluateQuadratic(a, b, c, mathX);
          const py = toPxY(mathY);
          if (py >= -200 && py <= p.height + 200) {
            p.vertex(px, py);
          }
        }
        p.endShape();

        const yIntPx = toPxY(c);
        if (yIntPx > 12 && yIntPx < p.height - 12) {
          p.fill('#0891b2');
          p.stroke(dark ? '#0f172a' : '#ffffff');
          p.strokeWeight(2);
          p.circle(cx, yIntPx, 9);
        }

        for (const r of analysis.roots) {
          const rx = toPxX(r);
          if (rx > 12 && rx < p.width - 12) {
            p.fill('#059669');
            p.stroke(dark ? '#0f172a' : '#ffffff');
            p.strokeWeight(2);
            p.circle(rx, cy, 10);
            p.noStroke();
            p.fill(dark ? '#34d399' : '#047857');
            p.textAlign(p.CENTER, p.BOTTOM);
            p.textSize(10);
            p.text(`x=${r}`, rx, cy - 8);
          }
        }

        const vx = toPxX(analysis.vertex.x);
        const vy = toPxY(analysis.vertex.y);
        if (vy > 12 && vy < p.height - 12 && vx > 12 && vx < p.width - 12) {
          p.fill('#2563eb');
          p.stroke(dark ? '#0f172a' : '#ffffff');
          p.strokeWeight(2);
          p.circle(vx, vy, 11);
          p.noStroke();
          p.fill(dark ? '#60a5fa' : '#1d4ed8');
          p.textAlign(p.LEFT, a > 0 ? p.TOP : p.BOTTOM);
          p.textSize(11);
          p.text(
            `Puncak (${analysis.vertex.x}, ${analysis.vertex.y})`,
            Math.min(vx + 8, p.width - 125),
            a > 0 ? vy + 8 : vy - 8
          );
        }

        // Crosshair koordinat interaktif saat kursor/sentuhan di atas kanvas
        if (p.mouseX >= 14 && p.mouseX <= p.width - 14 && p.mouseY >= 14 && p.mouseY <= p.height - 14) {
          const hx = (p.mouseX - cx) / scale;
          const hy = evaluateQuadratic(a, b, c, hx);
          const hPxY = toPxY(hy);
          if (hPxY >= 12 && hPxY <= p.height - 12) {
            p.stroke(dark ? 'rgba(148,163,184,0.4)' : 'rgba(71,85,105,0.35)');
            p.strokeWeight(1);
            p.line(p.mouseX, 12, p.mouseX, p.height - 12);
            p.line(12, hPxY, p.width - 12, hPxY);
            p.fill('#e11d48');
            p.stroke(dark ? '#0f172a' : '#ffffff');
            p.strokeWeight(2);
            p.circle(p.mouseX, hPxY, 9);

            const label = `(${hx.toFixed(1)}, ${hy.toFixed(1)})`;
            const boxX = Math.min(Math.max(p.mouseX + 10, 16), p.width - 104);
            const boxY = Math.max(hPxY - 28, 16);
            p.noStroke();
            p.fill(dark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.92)');
            p.rect(boxX, boxY, 88, 22, 6);
            p.fill(dark ? '#f1f5f9' : '#0f172a');
            p.textAlign(p.CENTER, p.CENTER);
            p.textSize(10);
            p.text(label, boxX + 44, boxY + 11);
          }
        }
      };
    });

    const sliderA = simMount.querySelector('#quad-slider-a');
    const sliderB = simMount.querySelector('#quad-slider-b');
    const sliderC = simMount.querySelector('#quad-slider-c');

    sliderA.addEventListener('input', (e) => {
      onInteract();
      aIndex = parseInt(e.target.value, 10);
      syncReadouts();
    });

    sliderB.addEventListener('input', (e) => {
      onInteract();
      b = parseFloat(e.target.value);
      syncReadouts();
    });

    sliderC.addEventListener('input', (e) => {
      onInteract();
      c = parseFloat(e.target.value);
      syncReadouts();
    });

    simMount.querySelector('#quad-reset-btn').addEventListener('click', () => {
      aIndex = 9;
      b = -2;
      c = -3;
      sliderA.value = String(aIndex);
      sliderB.value = String(b);
      sliderC.value = String(c);
      syncReadouts();
    });

    simMount.querySelectorAll('[data-quad-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onInteract();
        const preset = btn.getAttribute('data-quad-preset');
        let targetA = 1;
        if (preset === 'dpos') {
          targetA = 1;
          b = -2;
          c = -3;
        } else if (preset === 'dzero') {
          targetA = 1;
          b = -4;
          c = 4;
        } else {
          targetA = 1;
          b = 0;
          c = 3;
        }
        const idx = NON_ZERO_A_VALUES.indexOf(targetA);
        if (idx !== -1) aIndex = idx;
        sliderA.value = String(aIndex);
        sliderB.value = String(b);
        sliderC.value = String(c);
        syncReadouts();
      });
    });

      syncReadouts();

      return () => {
        p5Cleanup();
      };
    }

    function renderTabShell() {
      clearActiveTab();
      simMount.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="tab-bar" role="tablist" aria-label="Mode laboratorium matematika">
            <button type="button" role="tab" aria-selected="${activeTab === 'explorer'}" data-math-tab="explorer" class="tab-btn ${
              activeTab === 'explorer' ? 'is-active-rose' : ''
            }">1. Eksplorasi Parabola Kuadrat</button>
            <button type="button" role="tab" aria-selected="${activeTab === 'games'}" data-math-tab="games" class="tab-btn ${
              activeTab === 'games' ? 'is-active-rose' : ''
            }">2. Game Edukasi Kuadrat</button>
          </div>
          <div id="math-tab-pane"></div>
        </div>
      `;

      simMount.querySelectorAll('[data-math-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-math-tab');
          if (next && next !== activeTab) {
            onInteract();
            activeTab = next;
            renderTabShell();
          }
        });
      });

      const pane = simMount.querySelector('#math-tab-pane');
      if (activeTab === 'explorer') {
        activeCleanup = mountExplorerPane(pane);
      } else {
        activeCleanup = mountSubjectGameArena(pane, {
          subjectId: 'mathematics',
          accentActiveClass: 'is-active-rose',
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
