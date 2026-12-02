import { mountSubjectGameArena } from './game-center.js';
import {
  CATEGORY_MAP,
  ELEMENT_CATEGORIES,
  PERIODIC_ELEMENTS,
  getElementGroupLabel,
} from './periodic-data.js';
import { escapeHtml, iconHtml, mountP5, renderLabShell } from './shared.js';

const BONDING_SCENARIOS = [
  {
    id: 'nacl',
    formula: 'NaCl',
    name: 'Natrium Klorida',
    bondType: 'Ikatan Ionik',
    atoms: [
      { symbol: 'Na', name: 'Natrium', initialValence: 1, targetCharge: 'Na⁺', role: 'Pendonor elektron (Logam)' },
      { symbol: 'Cl', name: 'Klorin', initialValence: 7, targetCharge: 'Cl⁻', role: 'Penerima elektron (Nonlogam)' },
    ],
    summary: 'Transfer 1 elektron valensi dari Na (2·8·1) ke Cl (2·8·7) membentuk ion Na⁺ dan Cl⁻.',
    reason:
      'Natrium memiliki energi ionisasi rendah (496 kJ/mol) sehingga jauh lebih mudah melepas 1 elektron daripada menarik 7 elektron. Sebaliknya, Klorin memiliki afinitas elektron tinggi dan hanya kurang 1 elektron untuk mencapai konfigurasi oktet stabil.',
    stepDescriptions: [
      'Keadaan Awal: Atom Na memiliki 1 elektron valensi; atom Cl memiliki 7 elektron valensi.',
      'Transfer Elektron: 1 elektron valensi Na berpindah ke kulit terluar Cl.',
      'Terbentuk Ikatan Ionik: Ion Na⁺ (2·8) dan Cl⁻ (2·8·8) saling tarik elektrostatis.',
    ],
  },
  {
    id: 'mgo',
    formula: 'MgO',
    name: 'Magnesium Oksida',
    bondType: 'Ikatan Ionik',
    atoms: [
      { symbol: 'Mg', name: 'Magnesium', initialValence: 2, targetCharge: 'Mg²⁺', role: 'Pendonor 2 elektron (Logam)' },
      { symbol: 'O', name: 'Oksigen', initialValence: 6, targetCharge: 'O²⁻', role: 'Penerima 2 elektron (Nonlogam)' },
    ],
    summary: 'Transfer 2 elektron valensi dari Mg (2·8·2) ke O (2·6) menghasilkan ion Mg²⁺ dan O²⁻.',
    reason:
      'Magnesium membutuhkan pelepasan 2 elektron untuk mencapai konfigurasi oktet (2·8), tepat sesuai kebutuhan Oksigen yang memerlukan 2 elektron tambahan agar kulit L terisi penuh 8 elektron.',
    stepDescriptions: [
      'Keadaan Awal: Atom Mg memiliki 2 elektron valensi; atom O memiliki 6 elektron valensi.',
      'Transfer 2 Elektron: Kedua elektron terluar Mg berpindah menuju atom O.',
      'Terbentuk Ikatan Ionik: Tarikan kuat antara kation Mg²⁺ dan anion O²⁻.',
    ],
  },
  {
    id: 'h2',
    formula: 'H₂',
    name: 'Molekul Hidrogen',
    bondType: 'Ikatan Kovalen',
    atoms: [
      { symbol: 'H', name: 'Hidrogen 1', initialValence: 1, role: 'Pemakai bersama elektron' },
      { symbol: 'H', name: 'Hidrogen 2', initialValence: 1, role: 'Pemakai bersama elektron' },
    ],
    summary: 'Dua atom Hidrogen (masing-masing 1 elektron) berbagi 1 pasang elektron bersama (kovalen tunggal).',
    reason:
      'Kedua atom H memiliki keelektronegatifan yang identik (2,20), sehingga tidak ada atom yang mampu merebut elektron sepenuhnya. Berbagi sepasang elektron membuat kedua inti merasakan konfigurasi duplet stabil (2 elektron).',
    stepDescriptions: [
      'Keadaan Awal: Dua atom H terpisah, masing-masing membawa 1 elektron pada kulit K.',
      'Tumpang Tindih Kulit: Kedua atom mendekat dan menyatukan elektronnya di wilayah tengah.',
      'Ikatan Kovalen Tunggal: Sepasang elektron dipakai bersama sehingga keduanya memenuhi aturan duplet.',
    ],
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    name: 'Molekul Air',
    bondType: 'Ikatan Kovalen',
    atoms: [
      { symbol: 'O', name: 'Oksigen', initialValence: 6, role: 'Atom pusat (nonlogam)' },
      { symbol: 'H', name: 'Hidrogen (×2)', initialValence: 1, role: 'Pemakai bersama elektron' },
    ],
    summary: 'Satu atom O (6 elektron valensi) berbagi 2 pasang elektron dengan dua atom H membentuk H—O—H.',
    reason:
      'Oksigen memerlukan 2 elektron lagi untuk mencapai oktet (8 elektron), sedangkan tiap Hidrogen butuh 1 elektron untuk duplet (2 elektron). Karena sama-sama nonlogam berkeelektronegatifan tinggi, ketiganya membentuk dua ikatan kovalen tunggal.',
    stepDescriptions: [
      'Keadaan Awal: Satu atom O (6 elektron valensi) berada di antara dua atom H (masing-masing 1 elektron).',
      'Pembentukan Pasangan Elektron: Dua elektron tak berpasangan milik O berpasangan dengan elektron dari masing-masing H.',
      'Molekul Stabil H₂O: Atom O mencapai oktet (8 elektron) dan kedua atom H mencapai duplet (2 elektron).',
    ],
  },
];

const TREND_INFO = {
  mass: {
    label: 'Massa Atom (Ar)',
    unit: 'u / g·mol⁻¹',
    periodRule:
      'Dalam satu periode (kiri → kanan), massa atom relatif bertambah seiring bertambahnya jumlah proton dan neutron pada inti atom.',
    groupRule:
      'Dalam satu golongan (atas → bawah), massa atom meningkat tajam karena pertambahan kulit dan nomor atom.',
  },
  radius: {
    label: 'Jari-Jari Atom',
    unit: 'pm',
    periodRule:
      'Dalam satu periode (kiri → kanan), jari-jari atom cenderung mengecil karena muatan inti bertambah sehingga tarikan ke elektron terluar lebih kuat.',
    groupRule:
      'Dalam satu golongan (atas → bawah), jari-jari atom membesar karena jumlah kulit elektron bertambah.',
  },
  ionization: {
    label: 'Energi Ionisasi',
    unit: 'kJ/mol',
    periodRule:
      'Dalam satu periode (kiri → kanan), energi ionisasi cenderung meningkat karena elektron valensi makin kuat terikat oleh inti.',
    groupRule:
      'Dalam satu golongan (atas → bawah), energi ionisasi menurun karena elektron terluar makin jauh dari inti sehingga lebih mudah dilepas.',
  },
  electronegativity: {
    label: 'Keelektronegatifan',
    unit: 'Skala Pauling',
    periodRule:
      'Dalam satu periode (kiri → kanan), keelektronegatifan meningkat (kecuali gas mulia) mencapai puncak di golongan halogen (F = 3,98).',
    groupRule:
      'Dalam satu golongan (atas → bawah), keelektronegatifan menurun karena ukuran atom membesar.',
  },
  affinity: {
    label: 'Afinitas Elektron',
    unit: 'kJ/mol',
    periodRule:
      'Dalam satu periode (kiri → kanan), afinitas elektron umumnya makin besar saat menangkap elektron, tertinggi pada golongan halogen.',
    groupRule:
      'Dalam satu golongan (atas → bawah), afinitas elektron cenderung menurun seiring bertambahnya jarak inti ke kulit valensi.',
  },
};

const GROUP_HEADERS = [
  { num: 1, roman: 'IA' },
  { num: 2, roman: 'IIA' },
  { num: 3, roman: 'IIIB' },
  { num: 4, roman: 'IVB' },
  { num: 5, roman: 'VB' },
  { num: 6, roman: 'VIB' },
  { num: 7, roman: 'VIIB' },
  { num: 8, roman: 'VIIIB' },
  { num: 9, roman: 'VIIIB' },
  { num: 10, roman: 'VIIIB' },
  { num: 11, roman: 'IB' },
  { num: 12, roman: 'IIB' },
  { num: 13, roman: 'IIIA' },
  { num: 14, roman: 'IVA' },
  { num: 15, roman: 'VA' },
  { num: 16, roman: 'VIA' },
  { num: 17, roman: 'VIIA' },
  { num: 18, roman: 'VIIIA' },
];

export function renderChemistryLab(rootEl, ctx) {
  return renderLabShell(rootEl, { ...ctx, subjectId: 'chemistry' }, (simMount, onInteract) => {
    let mode = 'periodic';
    let selectedZ = 11;
    let trend = 'mass';
    let searchQuery = '';
    let filterCategory = 'all';
    let filterGroup = 'all';
    let filterPeriod = 'all';

    let bondId = 'nacl';
    let bondStage = 0;
    let bondAnimating = false;
    let p5Cleanup = null;
    let gameArenaCleanup = null;
    let bondTimer = null;

    function stopTimersAndCanvas() {
      if (bondTimer) {
        window.clearInterval(bondTimer);
        bondTimer = null;
      }
      if (p5Cleanup) {
        p5Cleanup();
        p5Cleanup = null;
      }
      if (gameArenaCleanup) {
        gameArenaCleanup();
        gameArenaCleanup = null;
      }
    }

    function getSelectedElement() {
      return PERIODIC_ELEMENTS.find((e) => e.atomicNumber === selectedZ) || PERIODIC_ELEMENTS[0];
    }

    function getTrendVal(el) {
      if (trend === 'mass') return null;
      if (trend === 'radius') return el.atomicRadiusPm;
      if (trend === 'ionization') return el.ionizationEnergyKj;
      if (trend === 'electronegativity') return el.electronegativity;
      return el.electronAffinityKj;
    }

    function hasActiveFilters() {
      return (
        searchQuery.trim() !== '' ||
        filterCategory !== 'all' ||
        filterGroup !== 'all' ||
        filterPeriod !== 'all'
      );
    }

    function matchesFilters(el) {
      if (filterCategory !== 'all' && el.categoryId !== filterCategory) return false;
      if (filterGroup !== 'all' && el.group !== Number(filterGroup)) return false;
      if (filterPeriod !== 'all' && el.period !== Number(filterPeriod)) return false;

      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;

      if (String(el.atomicNumber) === q) return true;
      return (
        el.symbol.toLowerCase().includes(q) ||
        el.name.toLowerCase().includes(q) ||
        el.intlName.toLowerCase().includes(q) ||
        el.category.toLowerCase().includes(q)
      );
    }

    function renderDetailInspectorHtml(elem) {
      const prevZ = elem.atomicNumber > 1 ? elem.atomicNumber - 1 : 118;
      const nextZ = elem.atomicNumber < 118 ? elem.atomicNumber + 1 : 1;

      return `
        <div class="elem-detail-animate" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:14px;">
            <div style="display:flex;align-items:stretch;gap:14px;min-width:0;flex:1;">
              <div class="elem-hero-tile cat-${elem.categoryId}">
                <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px;">
                  <span class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--cat-text);">${elem.atomicNumber}</span>
                  <span class="font-mono tabular-nums" style="font-size:10px;color:var(--text-muted);">${escapeHtml(elem.atomicMass)}</span>
                </div>
                <div style="font-size:30px;font-weight:700;line-height:1;text-align:center;color:var(--text-primary);">
                  ${escapeHtml(elem.symbol)}
                </div>
                <div style="font-size:10px;font-weight:600;text-align:center;color:var(--cat-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                  Blok ${escapeHtml(elem.block)}
                </div>
              </div>

              <div style="min-width:0;flex:1;">
                <p style="font-size:12px;font-weight:600;color:var(--amber-text);">
                  ${escapeHtml(elem.category)} · Blok ${escapeHtml(elem.block)}
                </p>
                <h3 style="margin-top:2px;font-size:22px;font-weight:700;line-height:1.2;">
                  ${escapeHtml(elem.name)}
                  <span style="font-size:14px;font-weight:500;color:var(--text-muted);">(${escapeHtml(elem.intlName)})</span>
                </h3>
                <p style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
                  Golongan ${escapeHtml(getElementGroupLabel(elem))} · Periode ${elem.period} · Massa Atom Relatif (Ar): <strong class="font-mono tabular-nums">${escapeHtml(elem.atomicMass)} u</strong>
                </p>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn btn-secondary btn-sm" data-select-z="${prevZ}" aria-label="Unsur sebelumnya (nomor atom ${prevZ})">
                ${iconHtml('ChevronLeft', 14)}
                <span class="font-mono tabular-nums">Z=${prevZ}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-select-z="${nextZ}" aria-label="Unsur berikutnya (nomor atom ${nextZ})">
                <span class="font-mono tabular-nums">Z=${nextZ}</span>
                ${iconHtml('ChevronRight', 14)}
              </button>
            </div>
          </div>

          <div class="grid-2" style="gap:10px;font-size:12px;">
            <div class="subcard" style="padding:11px 12px;">
              <span style="color:var(--text-muted);">Konfigurasi Elektron</span>
              <p class="font-mono" style="margin-top:3px;font-weight:600;color:var(--text-primary);">${escapeHtml(elem.electronConfig)}</p>
            </div>
            <div class="subcard" style="padding:11px 12px;">
              <span style="color:var(--text-muted);">Konfigurasi Kulit Bohr</span>
              <p class="font-mono tabular-nums" style="margin-top:3px;font-weight:600;color:var(--text-primary);">${elem.shells.join(' · ')}</p>
            </div>
            <div class="subcard" style="padding:11px 12px;">
              <span style="color:var(--text-muted);">Elektron Valensi</span>
              <p class="font-mono tabular-nums" style="margin-top:3px;font-weight:600;color:var(--amber-text);">${escapeHtml(elem.valenceElectrons)} elektron</p>
            </div>
            <div class="subcard" style="padding:11px 12px;">
              <span style="color:var(--text-muted);">Wujud (25 °C, 1 atm)</span>
              <p style="margin-top:3px;font-weight:600;color:var(--text-primary);">${escapeHtml(elem.phase)}</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;font-size:13px;line-height:1.6;">
            <div class="subcard" style="padding:12px 14px;">
              <p style="font-size:12px;font-weight:600;color:var(--text-primary);">Sifat Fisika</p>
              <p style="margin-top:4px;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(elem.physicalProps)}</p>
            </div>
            <div class="subcard" style="padding:12px 14px;">
              <p style="font-size:12px;font-weight:600;color:var(--text-primary);">Sifat Kimia</p>
              <p style="margin-top:4px;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(elem.chemicalProps)}</p>
            </div>
            <div class="subcard" style="padding:12px 14px;">
              <p style="font-size:12px;font-weight:600;color:var(--text-primary);">Kegunaan dalam Kehidupan Sehari-hari</p>
              <p style="margin-top:4px;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(elem.uses)}</p>
            </div>
          </div>
        </div>
      `;
    }

    function renderTrendMetricsHtml(elem) {
      return `
        <div class="grid-2" style="gap:10px;font-size:12px;">
          <div class="subcard" style="padding:10px 12px;">
            <span style="color:var(--text-muted);">Jari-Jari Atom</span>
            <p class="font-mono tabular-nums" style="margin-top:3px;font-weight:600;">${elem.atomicRadiusPm !== null ? `${elem.atomicRadiusPm} pm` : 'Data teoretis/N/A'}</p>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <span style="color:var(--text-muted);">Energi Ionisasi I</span>
            <p class="font-mono tabular-nums" style="margin-top:3px;font-weight:600;">${elem.ionizationEnergyKj !== null ? `${elem.ionizationEnergyKj} kJ/mol` : 'N/A'}</p>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <span style="color:var(--text-muted);">Keelektronegatifan</span>
            <p class="font-mono tabular-nums" style="margin-top:3px;font-weight:600;">${elem.electronegativity !== null ? elem.electronegativity.toFixed(2) : 'Tidak terukur'}</p>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <span style="color:var(--text-muted);">Afinitas Elektron</span>
            <p class="font-mono tabular-nums" style="margin-top:3px;font-weight:600;">${elem.electronAffinityKj !== null ? `${elem.electronAffinityKj} kJ/mol` : 'N/A'}</p>
          </div>
        </div>
        <div class="subcard" style="padding:12px;font-size:12px;">
          <p style="font-weight:600;">Pola ${escapeHtml(TREND_INFO[trend].label)} (${escapeHtml(TREND_INFO[trend].unit)})</p>
          <p style="margin-top:6px;color:var(--text-secondary);">${escapeHtml(TREND_INFO[trend].periodRule)}</p>
          <p style="margin-top:4px;color:var(--text-secondary);">${escapeHtml(TREND_INFO[trend].groupRule)}</p>
        </div>
      `;
    }

    function updateSelectedElementUI() {
      const elem = getSelectedElement();
      const detailHost = simMount.querySelector('#chem-elem-detail-host');
      if (detailHost) {
        detailHost.innerHTML = renderDetailInspectorHtml(elem);
        detailHost.querySelectorAll('[data-select-z]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            selectedZ = Number(btn.getAttribute('data-select-z'));
            updateSelectedElementUI();
            updateTableCellsState();
          });
        });
      }

      const trendMetricsHost = simMount.querySelector('#chem-trend-metrics-host');
      if (trendMetricsHost) {
        trendMetricsHost.innerHTML = renderTrendMetricsHtml(elem);
      }

      const bohrCanvas = simMount.querySelector('#chem-bohr-canvas');
      if (bohrCanvas) {
        bohrCanvas.setAttribute('aria-label', `Model atom Bohr untuk ${elem.name}`);
      }
    }

    function updateTableCellsState() {
      const filtering = hasActiveFilters();
      let matchCount = 0;
      let firstMatchedZ = null;

      simMount.querySelectorAll('.ptable-cell[data-elem-z]').forEach((cell) => {
        const z = Number(cell.getAttribute('data-elem-z'));
        const el = PERIODIC_ELEMENTS[z - 1];
        const isMatch = matchesFilters(el);
        const isSelected = z === selectedZ;

        if (isMatch) {
          matchCount += 1;
          if (firstMatchedZ === null) firstMatchedZ = z;
        }

        cell.classList.toggle('is-selected', isSelected);
        cell.classList.toggle('is-dimmed', filtering && !isMatch);
        cell.classList.toggle('is-highlighted', filtering && isMatch);
      });

      const statusEl = simMount.querySelector('#chem-filter-status');
      if (statusEl) {
        if (!filtering) {
          statusEl.textContent = 'Menampilkan seluruh 118 unsur kimia (Z = 1 Hidrogen hingga Z = 118 Oganesson).';
        } else if (matchCount === 0) {
          statusEl.textContent = 'Tidak ada unsur yang cocok dengan kombinasi pencarian dan filter.';
        } else {
          statusEl.textContent = `Menyorot ${matchCount} unsur yang cocok dari 118 unsur.`;
        }
      }

      const emptyBanner = simMount.querySelector('#chem-empty-banner');
      if (emptyBanner) {
        emptyBanner.classList.toggle('hidden', matchCount > 0 || !filtering);
      }

      const resetBtn = simMount.querySelector('#chem-reset-filter');
      if (resetBtn) {
        resetBtn.disabled = !filtering;
      }

      simMount.querySelectorAll('[data-legend-cat]').forEach((btn) => {
        const catId = btn.getAttribute('data-legend-cat');
        btn.classList.toggle('is-active', filterCategory === catId);
        btn.setAttribute('aria-pressed', String(filterCategory === catId));
      });

      return firstMatchedZ;
    }

    function updateTrendDisplayUI() {
      const maxTrendVal =
        trend === 'mass'
          ? 0
          : Math.max(...PERIODIC_ELEMENTS.map((item) => {
              const v = getTrendVal(item);
              return typeof v === 'number' && v > 0 ? v : 0;
            }));

      simMount.querySelectorAll('[data-chem-trend]').forEach((btn) => {
        const tKey = btn.getAttribute('data-chem-trend');
        const active = tKey === trend;
        btn.classList.toggle('is-active', active);
        btn.style.borderColor = active ? '#d97706' : '';
        btn.style.backgroundColor = active ? 'var(--amber-soft)' : '';
        btn.style.color = active ? 'var(--amber-text)' : '';
      });

      simMount.querySelectorAll('.ptable-cell[data-elem-z]').forEach((cell) => {
        const z = Number(cell.getAttribute('data-elem-z'));
        const el = PERIODIC_ELEMENTS[z - 1];
        const subEl = cell.querySelector('.ptable-cell-sub');
        const barEl = cell.querySelector('.ptable-trend-bar');

        if (trend === 'mass') {
          if (subEl) subEl.textContent = el.atomicMass;
          if (barEl) barEl.style.width = '0%';
        } else {
          const val = getTrendVal(el);
          if (subEl) subEl.textContent = val !== null ? String(val) : '—';
          const pct = val !== null && val > 0 && maxTrendVal > 0 ? Math.round((val / maxTrendVal) * 100) : 0;
          if (barEl) barEl.style.width = `${pct}%`;
        }
      });

      const trendMetricsHost = simMount.querySelector('#chem-trend-metrics-host');
      if (trendMetricsHost) {
        trendMetricsHost.innerHTML = renderTrendMetricsHtml(getSelectedElement());
      }
    }

    function syncBondStageUI() {
      const scenario = BONDING_SCENARIOS.find((b) => b.id === bondId) || BONDING_SCENARIOS[0];
      const statusTextEl = simMount.querySelector('#chem-bond-status-text');
      const statusTitleEl = simMount.querySelector('#chem-bond-status-title');
      if (statusTitleEl) statusTitleEl.textContent = `Status Tahap ${bondStage + 1}`;
      if (statusTextEl) statusTextEl.textContent = scenario.stepDescriptions[bondStage];

      simMount.querySelectorAll('[data-bond-stage]').forEach((btn) => {
        const sIdx = Number(btn.getAttribute('data-bond-stage'));
        btn.classList.toggle('is-active', sIdx === bondStage);
      });

      const playBtn = simMount.querySelector('#chem-bond-play-btn');
      if (playBtn) {
        playBtn.innerHTML = `${iconHtml(bondAnimating ? 'Pause' : 'Play', 14)}<span>${
          bondAnimating ? 'Jeda' : 'Simulasikan'
        }</span>`;
      }
    }

    function syncBondTimer() {
      if (bondTimer) {
        window.clearInterval(bondTimer);
        bondTimer = null;
      }
      if (bondAnimating && mode === 'bonding') {
        bondTimer = window.setInterval(() => {
          if (bondStage >= 2) {
            bondAnimating = false;
            syncBondTimer();
            syncBondStageUI();
          } else {
            bondStage += 1;
            syncBondStageUI();
          }
        }, 1800);
      }
    }

    function renderPeriodicCellsHtml() {
      const parts = [];

      // Sudut kiri atas (header periode/golongan)
      parts.push(`<div class="ptable-group-hdr" aria-hidden="true">P\\G</div>`);

      // Header 18 golongan
      for (const gh of GROUP_HEADERS) {
        parts.push(`
          <div class="ptable-group-hdr">
            <span style="font-weight:700;color:var(--text-secondary);">${gh.num}</span>
            <span style="font-size:8.5px;">${gh.roman}</span>
          </div>
        `);
      }

      // Nomor periode 1..7 di kolom pertama
      for (let p = 1; p <= 7; p++) {
        parts.push(
          `<div class="ptable-period-hdr" style="grid-column:1;grid-row:${p + 1};">${p}</div>`
        );
      }

      // Penanda Lantanida & Aktinida pada Golongan 3 Periode 6 & 7
      parts.push(`
        <button type="button" class="ptable-series-ref cat-lanthanide" data-series-jump="lanthanide" style="grid-column:4;grid-row:7;" title="Lihat deret Lantanida (Z = 57–71)">
          <span class="font-mono" style="font-size:9px;">57–71</span>
          <span>La–Lu</span>
        </button>
      `);
      parts.push(`
        <button type="button" class="ptable-series-ref cat-actinide" data-series-jump="actinide" style="grid-column:4;grid-row:8;" title="Lihat deret Aktinida (Z = 89–103)">
          <span class="font-mono" style="font-size:9px;">89–103</span>
          <span>Ac–Lr</span>
        </button>
      `);

      // Pemisah ke baris Lantanida & Aktinida
      parts.push(`<div class="ptable-fblock-spacer" style="grid-row:9;" aria-hidden="true"></div>`);
      parts.push(`
        <div class="ptable-fblock-label cat-lanthanide" style="grid-row:10;">
          57–71 · Lantanida
        </div>
      `);
      parts.push(`
        <div class="ptable-fblock-label cat-actinide" style="grid-row:11;">
          89–103 · Aktinida
        </div>
      `);

      // Seluruh 118 unsur kimia sesuai posisi gridRow & gridCol (18 golongan x 7 periode + f-block)
      for (const el of PERIODIC_ELEMENTS) {
        const cssRow = el.gridRow + 1; // Baris 2..8 untuk periode 1..7, baris 10..11 untuk f-block
        const cssCol = el.gridCol + 1; // Offset 1 untuk kolom label periode
        const active = el.atomicNumber === selectedZ;
        parts.push(`
          <button
            type="button"
            data-elem-z="${el.atomicNumber}"
            class="ptable-cell cat-${el.categoryId} ${active ? 'is-selected' : ''}"
            style="grid-column:${cssCol};grid-row:${cssRow};"
            aria-label="${escapeHtml(el.name)} (${escapeHtml(el.symbol)}), nomor atom ${el.atomicNumber}, ${escapeHtml(el.category)}"
          >
            <span class="ptable-cell-top">
              <span class="ptable-cell-z tabular-nums">${el.atomicNumber}</span>
              <span class="ptable-cell-sub tabular-nums">${escapeHtml(el.atomicMass)}</span>
            </span>
            <span class="ptable-cell-sym">${escapeHtml(el.symbol)}</span>
            <span class="ptable-cell-name">${escapeHtml(el.name)}</span>
            <span class="ptable-trend-bar" style="width:0%;" aria-hidden="true"></span>
          </button>
        `);
      }

      return parts.join('');
    }

    function render() {
      stopTimersAndCanvas();
      const selectedElement = getSelectedElement();
      const selectedBond =
        BONDING_SCENARIOS.find((b) => b.id === bondId) || BONDING_SCENARIOS[0];

      simMount.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="tab-bar" role="tablist" aria-label="Mode laboratorium kimia">
            <button type="button" role="tab" aria-selected="${mode === 'periodic'}" data-chem-mode="periodic" class="tab-btn ${
              mode === 'periodic' ? 'is-active-amber' : ''
            }">1. Tabel Periodik Unsur (118 Unsur) &amp; Model Bohr</button>
            <button type="button" role="tab" aria-selected="${mode === 'bonding'}" data-chem-mode="bonding" class="tab-btn ${
              mode === 'bonding' ? 'is-active-amber' : ''
            }">2. Simulasi Ikatan Ionik &amp; Kovalen</button>
            <button type="button" role="tab" aria-selected="${mode === 'games'}" data-chem-mode="games" class="tab-btn ${
              mode === 'games' ? 'is-active-amber' : ''
            }">3. Game Edukasi Kimia</button>
          </div>

          ${
            mode === 'periodic'
              ? `
            <div class="animate-enter" style="display:flex;flex-direction:column;gap:20px;">
              <section class="card">
                <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;">
                  <div>
                    <h2 style="font-size:17px;font-weight:700;">Tabel Periodik Unsur Kimia Modern (Z = 1–118)</h2>
                    <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
                      Susunan standar IUPAC 18 golongan × 7 periode beserta deret Lantanida dan Aktinida. Klik kotak unsur mana saja untuk mempelajari sifat dan struktur atomnya.
                    </p>
                  </div>
                  <p id="chem-filter-status" class="tabular-nums" style="font-size:12px;font-weight:500;color:var(--text-secondary);">
                    Menampilkan seluruh 118 unsur kimia (Z = 1 Hidrogen hingga Z = 118 Oganesson).
                  </p>
                </div>

                <div class="ptable-toolbar">
                  <div class="search-box">
                    <label for="chem-search" class="sr-only">Cari unsur berdasarkan nama, simbol, atau nomor atom</label>
                    <span class="search-icon">${iconHtml('Search', 15)}</span>
                    <input
                      id="chem-search"
                      type="search"
                      class="search-input"
                      value="${escapeHtml(searchQuery)}"
                      placeholder="Cari nama (Besi/Iron), simbol (Fe), atau Z (26)..."
                    />
                  </div>

                  <div>
                    <label for="chem-filter-cat" class="sr-only">Filter berdasarkan kategori unsur</label>
                    <select id="chem-filter-cat" class="select-input">
                      <option value="all">Semua Kategori (10)</option>
                      ${ELEMENT_CATEGORIES.map(
                        (c) => `<option value="${c.id}" ${filterCategory === c.id ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
                      ).join('')}
                    </select>
                  </div>

                  <div>
                    <label for="chem-filter-group" class="sr-only">Filter berdasarkan golongan</label>
                    <select id="chem-filter-group" class="select-input">
                      <option value="all">Semua Golongan (1–18)</option>
                      ${GROUP_HEADERS.map(
                        (g) => `<option value="${g.num}" ${filterGroup === String(g.num) ? 'selected' : ''}>Golongan ${g.num} (${g.roman})</option>`
                      ).join('')}
                    </select>
                  </div>

                  <div>
                    <label for="chem-filter-period" class="sr-only">Filter berdasarkan periode</label>
                    <select id="chem-filter-period" class="select-input">
                      <option value="all">Semua Periode (1–7)</option>
                      ${[1, 2, 3, 4, 5, 6, 7]
                        .map((p) => `<option value="${p}" ${filterPeriod === String(p) ? 'selected' : ''}>Periode ${p}</option>`)
                        .join('')}
                    </select>
                  </div>

                  <button type="button" id="chem-reset-filter" class="btn btn-secondary btn-sm" disabled>
                    ${iconHtml('RotateCcw', 14)}
                    <span>Reset</span>
                  </button>
                </div>

                <div style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                  <div style="display:flex;flex-wrap:wrap;gap:6px;" role="group" aria-label="Tampilan nilai dan tren keperiodikan">
                    ${Object.keys(TREND_INFO)
                      .map(
                        (tr) => `
                      <button type="button" data-chem-trend="${tr}" class="btn btn-secondary btn-sm">
                        ${escapeHtml(TREND_INFO[tr].label)}
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                </div>

                <div class="ptable-legend" role="group" aria-label="Legenda kategori unsur kimia (klik untuk menyaring)">
                  ${ELEMENT_CATEGORIES.map(
                    (cat) => `
                    <button
                      type="button"
                      class="ptable-legend-btn cat-${cat.id}"
                      data-legend-cat="${cat.id}"
                      aria-pressed="false"
                    >
                      <span class="ptable-legend-swatch" aria-hidden="true"></span>
                      <span>${escapeHtml(cat.label)}</span>
                    </button>
                  `
                  ).join('')}
                </div>

                <div id="chem-empty-banner" class="subcard hidden" style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-color:var(--amber-border);background-color:var(--amber-soft);">
                  <span style="font-size:12.5px;color:var(--amber-text);font-weight:500;">
                    Tidak ada unsur yang cocok dengan filter saat ini.
                  </span>
                  <button type="button" id="chem-empty-reset" class="btn btn-secondary btn-sm">Tampilkan Semua 118 Unsur</button>
                </div>

                <div class="ptable-scroll">
                  <div class="ptable-18-grid" role="grid" aria-label="Tabel Periodik 118 Unsur Kimia">
                    ${renderPeriodicCellsHtml()}
                  </div>
                </div>
                <p class="ptable-scroll-hint">Geser ke kanan/kiri pada tabel untuk melihat seluruh 18 golongan pada layar kecil.</p>
              </section>

              <div class="lab-grid-12">
                <section class="card col-span-7" id="chem-elem-detail-host" aria-live="polite">
                  ${renderDetailInspectorHtml(selectedElement)}
                </section>

                <section class="card col-span-5" style="display:flex;flex-direction:column;gap:14px;">
                  <div>
                    <h3 style="font-size:15px;font-weight:600;">Visualisasi Model Atom Bohr</h3>
                    <p style="margin-top:2px;font-size:12px;color:var(--text-muted);">
                      Distribusi elektron pada tiap kulit atom (kulit terluar berwarna oranye menandakan elektron valensi).
                    </p>
                  </div>

                  <div id="chem-bohr-canvas" class="canvas-frame" role="img" aria-label="Model atom Bohr untuk ${escapeHtml(selectedElement.name)}"></div>

                  <div id="chem-trend-metrics-host" style="display:flex;flex-direction:column;gap:10px;">
                    ${renderTrendMetricsHtml(selectedElement)}
                  </div>
                </section>
              </div>
            </div>
          `
              : ''
          }

          ${
            mode === 'bonding'
              ? `
            <div class="lab-grid-12 animate-enter">
              <div class="card col-span-7">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${BONDING_SCENARIOS.map(
                      (sc) => `
                      <button type="button" data-bond-id="${sc.id}" class="btn btn-secondary btn-sm" style="${
                        bondId === sc.id
                          ? 'border-color:#d97706;background-color:var(--amber-soft);color:var(--amber-text);'
                          : ''
                      }">
                        ${escapeHtml(sc.formula)} (${sc.bondType === 'Ikatan Ionik' ? 'Ionik' : 'Kovalen'})
                      </button>
                    `
                    ).join('')}
                  </div>

                  <div style="display:flex;gap:8px;">
                    <button type="button" id="chem-bond-play-btn" class="btn btn-sm" style="background:#d97706;color:#ffffff;">
                      ${iconHtml(bondAnimating ? 'Pause' : 'Play', 14)}
                      <span>${bondAnimating ? 'Jeda' : 'Simulasikan'}</span>
                    </button>
                    <button type="button" id="chem-bond-reset-btn" class="btn btn-secondary btn-sm" aria-label="Reset simulasi ikatan">
                      ${iconHtml('RotateCcw', 14)}
                    </button>
                  </div>
                </div>

                <div id="chem-bond-canvas" class="canvas-frame" role="img" aria-label="Simulasi ikatan kimia ${escapeHtml(selectedBond.formula)}"></div>

                <div class="grid-3" style="margin-top:14px;gap:8px;">
                  ${[0, 1, 2]
                    .map(
                      (idx) => `
                    <button type="button" data-bond-stage="${idx}" class="btn btn-secondary btn-sm ${
                        bondStage === idx ? 'is-active' : ''
                      }">Tahap ${idx + 1}</button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="card col-span-5" style="display:flex;flex-direction:column;gap:14px;">
                <div>
                  <p style="font-size:12px;font-weight:600;color:var(--amber-text);">${escapeHtml(selectedBond.bondType)}</p>
                  <h3 style="margin-top:2px;font-size:20px;font-weight:700;">
                    ${escapeHtml(selectedBond.name)} (${escapeHtml(selectedBond.formula)})
                  </h3>
                  <p style="margin-top:8px;font-size:13px;line-height:1.6;color:var(--text-secondary);">
                    ${escapeHtml(selectedBond.summary)}
                  </p>
                </div>

                <div class="subcard">
                  <p id="chem-bond-status-title" style="font-size:12px;font-weight:600;">Status Tahap ${bondStage + 1}</p>
                  <p id="chem-bond-status-text" style="margin-top:4px;font-size:12px;line-height:1.6;color:var(--text-secondary);">
                    ${escapeHtml(selectedBond.stepDescriptions[bondStage])}
                  </p>
                </div>

                <div>
                  <p style="font-size:12px;font-weight:600;">Peran Masing-Masing Atom</p>
                  <div style="margin-top:8px;display:flex;flex-direction:column;gap:8px;">
                    ${selectedBond.atoms
                      .map(
                        (atom) => `
                      <div class="subcard" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:12px;">
                        <span style="font-weight:600;">${escapeHtml(atom.name)} (${escapeHtml(atom.symbol)})</span>
                        <span style="color:var(--text-muted);">${atom.initialValence} e⁻ valensi · ${escapeHtml(atom.role)}</span>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>

                <div style="padding-top:12px;border-top:1px solid var(--border-hairline);font-size:12px;line-height:1.6;color:var(--text-secondary);">
                  <strong style="color:var(--text-primary);">Mengapa Ikatan Terbentuk?</strong> ${escapeHtml(selectedBond.reason)}
                </div>
              </div>
            </div>
          `
              : ''
          }
          ${
            mode === 'games'
              ? `<div id="chem-games-host" class="animate-enter"></div>`
              : ''
          }
        </div>
      `;

      simMount.querySelectorAll('[data-chem-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          mode = btn.getAttribute('data-chem-mode');
          bondAnimating = false;
          render();
        });
      });

      if (mode === 'periodic') {
        const searchInput = simMount.querySelector('#chem-search');
        const catSelect = simMount.querySelector('#chem-filter-cat');
        const groupSelect = simMount.querySelector('#chem-filter-group');
        const periodSelect = simMount.querySelector('#chem-filter-period');
        const resetBtn = simMount.querySelector('#chem-reset-filter');
        const emptyResetBtn = simMount.querySelector('#chem-empty-reset');

        function resetAllFilters() {
          searchQuery = '';
          filterCategory = 'all';
          filterGroup = 'all';
          filterPeriod = 'all';
          if (searchInput) searchInput.value = '';
          if (catSelect) catSelect.value = 'all';
          if (groupSelect) groupSelect.value = 'all';
          if (periodSelect) periodSelect.value = 'all';
          updateTableCellsState();
        }

        searchInput?.addEventListener('input', (e) => {
          onInteract();
          searchQuery = e.target.value;
          const firstMatch = updateTableCellsState();
          // Jika cocok persis nomor atom atau simbol 1-2 huruf, pilih otomatis tanpa memindahkan fokus
          const trimmed = searchQuery.trim().toLowerCase();
          const exactEl = PERIODIC_ELEMENTS.find(
            (el) => String(el.atomicNumber) === trimmed || el.symbol.toLowerCase() === trimmed
          );
          if (exactEl) {
            selectedZ = exactEl.atomicNumber;
            updateSelectedElementUI();
            updateTableCellsState();
          } else if (firstMatch !== null && trimmed.length >= 3) {
            const matches = PERIODIC_ELEMENTS.filter(matchesFilters);
            if (matches.length === 1) {
              selectedZ = matches[0].atomicNumber;
              updateSelectedElementUI();
              updateTableCellsState();
            }
          }
        });

        catSelect?.addEventListener('change', (e) => {
          onInteract();
          filterCategory = e.target.value;
          updateTableCellsState();
        });

        groupSelect?.addEventListener('change', (e) => {
          onInteract();
          filterGroup = e.target.value;
          updateTableCellsState();
        });

        periodSelect?.addEventListener('change', (e) => {
          onInteract();
          filterPeriod = e.target.value;
          updateTableCellsState();
        });

        resetBtn?.addEventListener('click', () => {
          onInteract();
          resetAllFilters();
        });

        emptyResetBtn?.addEventListener('click', () => {
          onInteract();
          resetAllFilters();
        });

        simMount.querySelectorAll('[data-legend-cat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            const catId = btn.getAttribute('data-legend-cat');
            filterCategory = filterCategory === catId ? 'all' : catId;
            if (catSelect) catSelect.value = filterCategory;
            updateTableCellsState();
          });
        });

        simMount.querySelectorAll('[data-series-jump]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            const seriesCat = btn.getAttribute('data-series-jump');
            filterCategory = filterCategory === seriesCat ? 'all' : seriesCat;
            if (catSelect) catSelect.value = filterCategory;
            selectedZ = seriesCat === 'lanthanide' ? 57 : 89;
            updateSelectedElementUI();
            updateTableCellsState();
          });
        });

        simMount.querySelectorAll('[data-chem-trend]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            trend = btn.getAttribute('data-chem-trend');
            updateTrendDisplayUI();
          });
        });

        simMount.querySelectorAll('.ptable-cell[data-elem-z]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            selectedZ = Number(btn.getAttribute('data-elem-z'));
            updateSelectedElementUI();
            updateTableCellsState();
          });
        });

        simMount.querySelector('#chem-elem-detail-host')?.querySelectorAll('[data-select-z]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            selectedZ = Number(btn.getAttribute('data-select-z'));
            updateSelectedElementUI();
            updateTableCellsState();
          });
        });

        updateTrendDisplayUI();
        updateTableCellsState();

        p5Cleanup = mountP5(simMount.querySelector('#chem-bohr-canvas'), (p, el) => {
          p.setup = () => {
            const w = Math.max(260, el.clientWidth);
            p.createCanvas(w, 310);
            p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
          };
          p.windowResized = () => {
            const w = Math.max(260, el.clientWidth);
            p.resizeCanvas(w, 310);
          };
          p.draw = () => {
            const elem = getSelectedElement();
            const dark = document.documentElement.classList.contains('dark');
            const t = p.millis() * 0.0011;
            p.background(dark ? '#0f172a' : '#f8fafc');
            const cx = p.width / 2;
            const cy = p.height / 2 + 4;
            const shellCount = elem.shells.length;
            const maxRadius = Math.min(p.width, p.height) * 0.43;
            const minRadius = shellCount >= 5 ? 28 : 38;
            const innerDotSize = shellCount >= 5 ? 5.5 : 7.5;
            const valenceDotSize = shellCount >= 5 ? 8 : 9.5;

            for (let s = 0; s < shellCount; s++) {
              const radius =
                shellCount === 1
                  ? minRadius + 24
                  : minRadius + ((s + 1) / shellCount) * (maxRadius - minRadius);
              const isValenceShell = s === shellCount - 1;
              p.noFill();
              p.stroke(isValenceShell ? '#d97706' : dark ? '#334155' : '#cbd5e1');
              p.strokeWeight(isValenceShell ? 1.8 : 1.1);
              p.circle(cx, cy, radius * 2);

              const electronsInShell = elem.shells[s];
              const speed = (s % 2 === 0 ? 1 : -1) * (0.65 / (s + 1));
              for (let eIdx = 0; eIdx < electronsInShell; eIdx++) {
                const angle = (eIdx / electronsInShell) * p.TWO_PI + t * speed;
                const ex = cx + Math.cos(angle) * radius;
                const ey = cy + Math.sin(angle) * radius;
                p.noStroke();
                p.fill(isValenceShell ? '#d97706' : '#2563eb');
                p.circle(ex, ey, isValenceShell ? valenceDotSize : innerDotSize);
              }
            }

            p.noStroke();
            p.fill('#dc2626');
            p.circle(cx, cy, 30);
            p.fill('#ffffff');
            p.textAlign(p.CENTER, p.CENTER);
            p.textFont('JetBrains Mono, monospace');
            p.textSize(11);
            p.text(elem.symbol, cx, cy);

            p.textAlign(p.LEFT, p.TOP);
            p.textSize(10);
            p.fill(dark ? '#94a3b8' : '#475569');
            p.text(`Inti: ${elem.protons}p⁺, ${elem.neutrons}n⁰`, 12, 10);
            p.fill('#d97706');
            p.text(`Kulit: ${elem.shells.join(' · ')}`, 12, 24);
          };
        });
      }

      if (mode === 'bonding') {
        simMount.querySelectorAll('[data-bond-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            bondId = btn.getAttribute('data-bond-id');
            bondStage = 0;
            bondAnimating = false;
            render();
          });
        });

        simMount.querySelector('#chem-bond-play-btn').addEventListener('click', () => {
          onInteract();
          if (bondStage === 2) bondStage = 0;
          bondAnimating = !bondAnimating;
          syncBondTimer();
          syncBondStageUI();
        });

        simMount.querySelector('#chem-bond-reset-btn').addEventListener('click', () => {
          bondAnimating = false;
          bondStage = 0;
          syncBondTimer();
          syncBondStageUI();
        });

        simMount.querySelectorAll('[data-bond-stage]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            bondAnimating = false;
            bondStage = Number(btn.getAttribute('data-bond-stage'));
            syncBondTimer();
            syncBondStageUI();
          });
        });

        p5Cleanup = mountP5(simMount.querySelector('#chem-bond-canvas'), (p, el) => {
          p.setup = () => {
            const w = Math.max(280, el.clientWidth);
            p.createCanvas(w, 290);
            p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
          };
          p.windowResized = () => {
            const w = Math.max(280, el.clientWidth);
            p.resizeCanvas(w, 290);
          };
          p.draw = () => {
            const scenario = selectedBond;
            const stage = bondStage;
            const dark = document.documentElement.classList.contains('dark');
            const t = p.millis() * 0.002;
            p.background(dark ? '#0f172a' : '#f8fafc');
            p.textFont('Plus Jakarta Sans, sans-serif');
            const cy = p.height / 2 + 8;

            if (scenario.id === 'nacl' || scenario.id === 'mgo') {
              const transferCount = scenario.id === 'nacl' ? 1 : 2;
              const leftX = stage === 2 ? p.width * 0.36 : p.width * 0.28;
              const rightX = stage === 2 ? p.width * 0.64 : p.width * 0.72;

              p.noFill();
              p.stroke(dark ? '#475569' : '#94a3b8');
              p.strokeWeight(1.5);
              p.circle(leftX, cy, 90);
              if (stage < 2) p.circle(leftX, cy, 130);

              p.noStroke();
              p.fill('#d97706');
              p.circle(leftX, cy, 42);
              p.fill('#ffffff');
              p.textAlign(p.CENTER, p.CENTER);
              p.textSize(14);
              p.text(
                stage === 2 ? scenario.atoms[0].targetCharge : scenario.atoms[0].symbol,
                leftX,
                cy
              );

              p.noFill();
              p.stroke('#059669');
              p.strokeWeight(1.8);
              p.circle(rightX, cy, 128);

              p.noStroke();
              p.fill('#059669');
              p.circle(rightX, cy, 42);
              p.fill('#ffffff');
              p.text(
                stage === 2 ? scenario.atoms[1].targetCharge : scenario.atoms[1].symbol,
                rightX,
                cy
              );

              const baseRight = scenario.atoms[1].initialValence;
              for (let i = 0; i < baseRight; i++) {
                const ang = (i / 8) * p.TWO_PI + 0.3;
                p.fill('#2563eb');
                p.circle(rightX + Math.cos(ang) * 64, cy + Math.sin(ang) * 64, 9);
              }

              for (let i = 0; i < transferCount; i++) {
                const offsetY = transferCount === 2 ? (i === 0 ? -14 : 14) : 0;
                let ex = leftX + 65;
                let ey = cy + offsetY;
                if (stage === 1) {
                  const prog = 0.5 + 0.5 * Math.sin(t);
                  ex = p.lerp(leftX + 65, rightX - 64, prog);
                  ey = cy + offsetY - Math.sin(prog * Math.PI) * 28;
                } else if (stage === 2) {
                  const ang = ((baseRight + i) / 8) * p.TWO_PI + 0.3;
                  ex = rightX + Math.cos(ang) * 64;
                  ey = cy + Math.sin(ang) * 64;
                }
                p.fill('#dc2626');
                p.circle(ex, ey, 11);
              }

              if (stage === 2) {
                p.stroke('#2563eb');
                p.strokeWeight(1.5);
                p.line(leftX + 55, cy, rightX - 70, cy);
                p.noStroke();
                p.fill(dark ? '#93c5fd' : '#1d4ed8');
                p.textSize(11);
                p.text('Tarik Elektrostatis Ionik', p.width / 2, cy - 86);
              }
            } else if (scenario.id === 'h2') {
              const sep = stage === 0 ? 110 : stage === 1 ? 66 : 46;
              const leftX = p.width / 2 - sep;
              const rightX = p.width / 2 + sep;

              p.noFill();
              p.stroke('#0284c7');
              p.strokeWeight(1.8);
              p.circle(leftX, cy, 120);
              p.circle(rightX, cy, 120);

              p.noStroke();
              p.fill('#0284c7');
              p.circle(leftX, cy, 34);
              p.circle(rightX, cy, 34);
              p.fill('#ffffff');
              p.textAlign(p.CENTER, p.CENTER);
              p.textSize(13);
              p.text('H', leftX, cy);
              p.text('H', rightX, cy);

              if (stage === 0) {
                p.fill('#dc2626');
                p.circle(leftX + 60, cy, 10);
                p.circle(rightX - 60, cy, 10);
              } else {
                const midX = p.width / 2;
                p.fill('#dc2626');
                p.circle(midX, cy - 10 + Math.sin(t) * 2, 10);
                p.circle(midX, cy + 10 - Math.sin(t) * 2, 10);
                p.fill(dark ? '#bae6fd' : '#0369a1');
                p.textSize(11);
                p.text('Sepasang Elektron Milik Bersama (Duplet)', midX, cy - 82);
              }
            } else {
              const cx = p.width / 2;
              const sep = stage === 0 ? 130 : stage === 1 ? 82 : 66;
              const h1x = cx - sep;
              const h2x = cx + sep;
              const hy = cy + 28;

              p.noFill();
              p.stroke('#059669');
              p.strokeWeight(1.8);
              p.circle(cx, cy - 12, 130);
              p.stroke('#0284c7');
              p.circle(h1x, hy, 88);
              p.circle(h2x, hy, 88);

              p.noStroke();
              p.fill('#059669');
              p.circle(cx, cy - 12, 38);
              p.fill('#0284c7');
              p.circle(h1x, hy, 30);
              p.circle(h2x, hy, 30);

              p.fill('#ffffff');
              p.textAlign(p.CENTER, p.CENTER);
              p.textSize(13);
              p.text('O', cx, cy - 12);
              p.textSize(11);
              p.text('H', h1x, hy);
              p.text('H', h2x, hy);

              p.fill('#2563eb');
              p.circle(cx - 12, cy - 77, 8);
              p.circle(cx + 12, cy - 77, 8);
              p.circle(cx - 65, cy - 12, 8);
              p.circle(cx + 65, cy - 12, 8);

              p.fill('#dc2626');
              if (stage === 0) {
                p.circle(cx - 46, cy + 32, 9);
                p.circle(cx + 46, cy + 32, 9);
                p.circle(h1x + 42, hy - 8, 9);
                p.circle(h2x - 42, hy - 8, 9);
              } else {
                const m1x = (cx + h1x) / 2;
                const m1y = (cy - 12 + hy) / 2;
                const m2x = (cx + h2x) / 2;
                const m2y = (cy - 12 + hy) / 2;
                p.circle(m1x - 5, m1y - 4, 9);
                p.circle(m1x + 5, m1y + 4, 9);
                p.circle(m2x - 5, m2y + 4, 9);
                p.circle(m2x + 5, m2y - 4, 9);
                p.fill(dark ? '#a7f3d0' : '#047857');
                p.textSize(11);
                p.text('2 Ikatan Kovalen Tunggal (H—O—H)', cx, cy - 102);
              }
            }
          };
        });
        syncBondTimer();
      }

      if (mode === 'games') {
        const gHost = simMount.querySelector('#chem-games-host');
        if (gHost) {
          gameArenaCleanup = mountSubjectGameArena(gHost, {
            subjectId: 'chemistry',
            accentActiveClass: 'is-active-amber',
            onInteract,
          });
        }
      }
    }

    render();

    return () => {
      stopTimersAndCanvas();
    };
  });
}
