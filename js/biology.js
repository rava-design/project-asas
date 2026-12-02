import { mountSubjectGameArena } from './game-center.js';
import { escapeHtml, iconHtml, mountP5, renderLabShell } from './shared.js';

const FUNGI_STRUCTURES = [
  {
    id: 'pileus',
    name: 'Tudung Jamur',
    latinName: 'Pileus',
    category: 'Tubuh Buah (Basidiokarp)',
    functionDesc:
      'Melindungi permukaan penghasil spora di bawahnya (lamela/bilah) dari hujan, pengeringan berlebih, dan paparan sinar matahari langsung.',
    cellularNote: 'Tersusun atas jalinan hifa fertil yang padat dan berdinding sel kitin.',
  },
  {
    id: 'lamela',
    name: 'Bilah / Insang & Basidia',
    latinName: 'Lamela (Himenofor)',
    category: 'Struktur Reproduktif',
    functionDesc:
      'Lipatan tipis di bawah tudung yang memperluas area permukaan tempat terbentuknya sel basidium penghasil spora seksual.',
    cellularNote: 'Setiap basidium umumnya menghasilkan 4 basidiospora haploid (n) di ujung sterigma.',
  },
  {
    id: 'spora',
    name: 'Spora',
    latinName: 'Basidiospora (n)',
    category: 'Sel Reproduksi',
    functionDesc:
      'Unit reproduksi mikroskopis haploid yang disebarkan oleh angin, air, atau hewan untuk tumbuh menjadi hifa baru di substrat yang sesuai.',
    cellularNote: 'Memiliki dinding pelindung tahan kering hingga kondisi kelembapan mendukung perkecambahan.',
  },
  {
    id: 'stipe',
    name: 'Tangkai Tubuh Buah',
    latinName: 'Stipe',
    category: 'Penopang Tubuh Buah',
    functionDesc:
      'Mengangkat tudung lebih tinggi dari permukaan substrat agar spora yang dilepaskan mudah tertangkap aliran udara dan tersebar jauh.',
    cellularNote: 'Terdiri dari hifa sejajar yang memanjang cepat melalui penyerapan air secara turgor.',
  },
  {
    id: 'hifa',
    name: 'Hifa (Bersepta & Senositik)',
    latinName: 'Hypha',
    category: 'Struktur Filamen Dasar',
    functionDesc:
      'Benang-benang seluler halus penyusun seluruh tubuh jamur. Hifa bersepta memiliki sekat berpori antar sel, sedangkan hifa senositik tidak bersepta.',
    cellularNote: 'Dinding sel tersusun dari polisakarida kitin, berbeda dari selulosa pada tumbuhan.',
  },
  {
    id: 'miselium',
    name: 'Miselium',
    latinName: 'Mycelium',
    category: 'Jaringan Vegetatif Penyerap',
    functionDesc:
      'Anyaman luas cabang-cabang hifa di dalam substrat (kayu lapuk/tanah). Mensekresikan enzim hidrolitik keluar sel lalu menyerap nutrisi terlarut.',
    cellularNote: 'Merupakan fase utama kehidupan jamur yang tetap hidup di dalam substrat sepanjang waktu.',
  },
];

const ASEXUAL_STAGES = [
  {
    step: 1,
    title: 'Pertumbuhan Miselium & Konidiofor',
    ploidy: 'Haploid (n)',
    description:
      'Miselium haploid dewasa membentuk tangkai tegak khusus (sporangiofor atau konidiofor) ke arah udara untuk mempersiapkan pembentukan spora.',
  },
  {
    step: 2,
    title: 'Pembelahan Mitosis Penghasil Spora',
    ploidy: 'Haploid (n)',
    description:
      'Di ujung struktur reproduksi aseksual terjadi pembelahan mitosis yang menghasilkan ribuan spora haploid identik secara genetik dengan induknya.',
  },
  {
    step: 3,
    title: 'Pelepasan & Penyebaran Spora',
    ploidy: 'Haploid (n)',
    description:
      'Kantong spora pecah atau konidia terlepas terbawa arus udara maupun percikan air menuju substrat organik baru yang lembap.',
  },
  {
    step: 4,
    title: 'Perkecambahan Menjadi Hifa Baru',
    ploidy: 'Haploid (n)',
    description:
      'Spora menyerap air, berkecambah membentuk tabung kecambah (germ tube), memanjang menjadi hifa, lalu bercabang membentuk miselium baru.',
  },
];

const SEXUAL_STAGES = [
  {
    step: 1,
    title: 'Pertemuan Dua Hifa Kompatibel (+ dan −)',
    ploidy: 'Haploid (n)',
    description:
      'Dua hifa haploid dari tipe perkawinan berbeda (+ dan −) saling mendeteksi melalui sinyal kimia (feromon) dan tumbuh mendekat.',
  },
  {
    step: 2,
    title: 'Plasmogami (Fusi Sitoplasma)',
    ploidy: 'Dikariotik (n + n)',
    description:
      'Sitoplasma kedua hifa melebur, tetapi inti selnya belum menyatu. Terbentuk miselium dikariotik yang tiap selnya berisi dua inti haploid (n + n).',
  },
  {
    step: 3,
    title: 'Kariogami (Peleburan Inti)',
    ploidy: 'Diploid (2n)',
    description:
      'Di dalam tubuh buah (misalnya basidium atau askus), kedua inti haploid akhirnya melebur membentuk inti zigot diploid (2n).',
  },
  {
    step: 4,
    title: 'Meiosis & Pembentukan Spora Seksual',
    ploidy: 'Haploid (n)',
    description:
      'Inti diploid (2n) segera membelah secara meiosis menghasilkan spora seksual haploid (n) yang memiliki variasi genetik baru.',
  },
  {
    step: 5,
    title: 'Penyebaran & Perkecambahan Spora',
    ploidy: 'Haploid (n)',
    description:
      'Spora seksual tersebar ke lingkungan dan berkecambah membentuk miselium haploid baru dengan kombinasi sifat genetik rekombinan.',
  },
];

const DIVISIONS = [
  {
    id: 'zygomycota',
    name: 'Zygomycota',
    hyphaeType: 'Tidak bersepta (senositik)',
    sexualSpore: 'Zigospora (dinding tebal)',
    asexualSpore: 'Sporangiospora dalam sporangium',
    characteristics:
      'Hifa bercabang tidak memiliki sekat melintang (banyak inti dalam satu sitoplasma). Reproduksi seksual menghasilkan zigospora tahan kondisi ekstrem.',
    examples: ['Rhizopus oryzae (fermentasi tempe)', 'Rhizopus stolonifer (jamur roti)'],
    roleNote: 'Penting dalam fermentasi pangan tradisional dan pengurai bahan organik.',
  },
  {
    id: 'ascomycota',
    name: 'Ascomycota',
    hyphaeType: 'Bersepta (bersekat) dengan pori',
    sexualSpore: 'Askospora di dalam kantong askus',
    asexualSpore: 'Konidiospora (atau tunas pada khamir)',
    characteristics:
      'Kelompok fungi terbesar; mencakup khamir uniseluler hingga jamur bertubuh buah askokarp. Menghasilkan 8 askospora di dalam kantong askus.',
    examples: [
      'Saccharomyces cerevisiae (ragi roti & tapai)',
      'Penicillium notatum (penghasil antibiotik penisilin)',
      'Neurospora crassa (jamur oncom)',
    ],
    roleNote: 'Berperan besar dalam bioteknologi pangan, kesehatan, dan farmasi.',
  },
  {
    id: 'basidiomycota',
    name: 'Basidiomycota',
    hyphaeType: 'Bersepta dengan fase dikariotik dominan',
    sexualSpore: 'Basidiospora di ujung basidium',
    asexualSpore: 'Jarang (fragmentasi hifa/konidia)',
    characteristics:
      'Umumnya makroskopis membentuk tubuh buah (basidiokarp) berbentuk payung, kuping, atau papan pada kayu lapuk. Setiap basidium menghasilkan 4 basidiospora.',
    examples: [
      'Volvariella volvacea (jamur merang)',
      'Pleurotus ostreatus (jamur tiram)',
      'Auricularia polytricha (jamur kuping)',
    ],
    roleNote: 'Dekomposer utama lignin kayu dan banyak dibudidayakan sebagai bahan pangan.',
  },
  {
    id: 'deuteromycota',
    name: 'Deuteromycota (Klasifikasi Tradisional)',
    hyphaeType: 'Bersepta',
    sexualSpore: 'Belum diketahui / tidak teramati',
    asexualSpore: 'Konidiospora',
    characteristics:
      'Disebut juga "fungi imperfecti" dalam sistem klasifikasi lama untuk jamur yang hanya teramati reproduksi aseksualnya. Saat ini sebagian besar telah direklasifikasi ke Ascomycota berdasarkan analisis DNA.',
    examples: [
      'Aspergillus wentii (fermentasi kecap)',
      'Epidermophyton floccosum (penyebab kutu air)',
    ],
    roleNote: 'Menunjukkan bagaimana klasifikasi biologi berkembang mengikuti bukti molekuler modern.',
  },
];

export function renderBiologyLab(rootEl, ctx) {
  return renderLabShell(rootEl, { ...ctx, subjectId: 'biology' }, (simMount, onInteract) => {
    let activeTab = 'structure';
    let selectedPartId = 'pileus';
    let reproMode = 'sexual';
    let stageIndex = 0;
    let autoPlay = false;
    let selectedDivisionId = 'basidiomycota';

    let p5Cleanup = null;
    let gameArenaCleanup = null;
    let autoTimer = null;

    function stopTimersAndCanvas() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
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

    function syncAutoTimer() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
      if (autoPlay && activeTab === 'reproduction') {
        const stages = reproMode === 'asexual' ? ASEXUAL_STAGES : SEXUAL_STAGES;
        autoTimer = window.setInterval(() => {
          stageIndex = (stageIndex + 1) % stages.length;
          updateReproductionDom();
        }, 2600);
      }
    }

    function updateReproductionDom() {
      const stages = reproMode === 'asexual' ? ASEXUAL_STAGES : SEXUAL_STAGES;
      const current = stages[stageIndex] || stages[0];
      const statusEl = simMount.querySelector('#bio-repro-status');
      if (statusEl) {
        statusEl.textContent = `Tahap ${current.step} dari ${stages.length} · ${current.ploidy}`;
      }
      const dotsEl = simMount.querySelector('#bio-repro-dots');
      if (dotsEl) {
        dotsEl.innerHTML = stages
          .map(
            (_, idx) => `
          <span class="stage-dot-bar" style="width:${idx === stageIndex ? '28px' : '12px'};background:${
              idx === stageIndex ? '#059669' : idx < stageIndex ? 'var(--emerald-border)' : 'var(--border-hairline)'
            };"></span>
        `
          )
          .join('');
      }
      const listEl = simMount.querySelector('#bio-repro-list');
      if (listEl) {
        listEl.innerHTML = stages
          .map((st, idx) => {
            const active = idx === stageIndex;
            return `
              <button type="button" data-stage-idx="${idx}" class="quiz-option-btn" style="flex-direction:column;gap:6px;${
                active
                  ? 'border-color:#059669;background-color:var(--emerald-soft);'
                  : ''
              }">
                <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                  <span style="font-weight:600;color:var(--text-primary);">${st.step}. ${escapeHtml(st.title)}</span>
                  <span class="font-mono" style="font-size:11px;color:var(--emerald-text);">${escapeHtml(st.ploidy)}</span>
                </div>
                ${
                  active
                    ? `<p style="font-size:12px;line-height:1.55;color:var(--text-secondary);">${escapeHtml(st.description)}</p>`
                    : ''
                }
              </button>
            `;
          })
          .join('');
        listEl.querySelectorAll('[data-stage-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            autoPlay = false;
            stageIndex = Number(btn.getAttribute('data-stage-idx'));
            syncAutoTimer();
            const playBtn = simMount.querySelector('#bio-play-btn');
            if (playBtn) {
              playBtn.innerHTML = `${iconHtml('Play', 14)}<span>Putar Daur</span>`;
            }
            updateReproductionDom();
          });
        });
      }
    }

    function render() {
      stopTimersAndCanvas();
      const stages = reproMode === 'asexual' ? ASEXUAL_STAGES : SEXUAL_STAGES;
      const currentStage = stages[stageIndex] || stages[0];
      const selectedPart =
        FUNGI_STRUCTURES.find((p) => p.id === selectedPartId) || FUNGI_STRUCTURES[0];
      const selectedDivision =
        DIVISIONS.find((d) => d.id === selectedDivisionId) || DIVISIONS[0];

      simMount.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="tab-bar" role="tablist" aria-label="Sub-eksperimen Fungi">
            <button type="button" role="tab" aria-selected="${activeTab === 'structure'}" data-bio-tab="structure" class="tab-btn ${
              activeTab === 'structure' ? 'is-active-emerald' : ''
            }">1. Struktur Tubuh Jamur</button>
            <button type="button" role="tab" aria-selected="${activeTab === 'reproduction'}" data-bio-tab="reproduction" class="tab-btn ${
              activeTab === 'reproduction' ? 'is-active-emerald' : ''
            }">2. Simulasi Reproduksi</button>
            <button type="button" role="tab" aria-selected="${activeTab === 'classification'}" data-bio-tab="classification" class="tab-btn ${
              activeTab === 'classification' ? 'is-active-emerald' : ''
            }">3. Klasifikasi Divisi Fungi</button>
            <button type="button" role="tab" aria-selected="${activeTab === 'games'}" data-bio-tab="games" class="tab-btn ${
              activeTab === 'games' ? 'is-active-emerald' : ''
            }">4. Game Edukasi Fungi</button>
          </div>

          ${
            activeTab === 'structure'
              ? `
            <div class="lab-grid-12 animate-enter">
              <div class="card col-span-7">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                  <h2 style="font-size:16px;font-weight:600;">Diagram Anatomi Fungi (Klik Bagian untuk Inspeksi)</h2>
                  <span style="font-size:12px;color:var(--text-muted);">Model Tubuh Buah &amp; Hifa</span>
                </div>

                <div class="canvas-frame" style="padding:14px;">
                  <svg viewBox="0 0 540 360" style="width:100%;height:auto;display:block;user-select:none;" role="img" aria-label="Diagram interaktif struktur tubuh jamur">
                    <rect x="0" y="270" width="540" height="90" rx="6" fill="rgba(146, 64, 14, 0.14)" />
                    <line x1="0" y1="270" x2="540" y2="270" stroke="#92400e" stroke-width="1.5" stroke-opacity="0.45" />

                    <g data-part="miselium" style="cursor:pointer;">
                      <path
                        d="M270 270 C245 292, 180 290, 120 325 M270 270 C295 292, 360 292, 420 326 M215 293 C205 316, 175 335, 145 344 M325 293 C340 318, 370 334, 405 344 M270 270 L270 340 M270 305 C245 320, 230 335, 210 345"
                        fill="none"
                        stroke="${selectedPartId === 'miselium' ? '#059669' : '#64748b'}"
                        stroke-width="${selectedPartId === 'miselium' ? 4 : 2.5}"
                        stroke-linecap="round"
                      />
                      <text x="270" y="353" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-secondary)">
                        Miselium (dalam substrat)
                      </text>
                    </g>

                    <g data-part="stipe" style="cursor:pointer;">
                      <path
                        d="M242 145 Q248 210 236 270 L304 270 Q292 210 298 145 Z"
                        fill="${selectedPartId === 'stipe' ? 'var(--emerald-soft)' : 'var(--bg-subtle)'}"
                        stroke="${selectedPartId === 'stipe' ? '#059669' : '#64748b'}"
                        stroke-width="${selectedPartId === 'stipe' ? 3 : 1.5}"
                      />
                    </g>

                    <g data-part="pileus" style="cursor:pointer;">
                      <path
                        d="M125 142 C135 52, 405 52, 415 142 Z"
                        fill="${selectedPartId === 'pileus' ? '#10b981' : '#d97706'}"
                        fill-opacity="${selectedPartId === 'pileus' ? 0.85 : 0.78}"
                        stroke="${selectedPartId === 'pileus' ? '#047857' : '#92400e'}"
                        stroke-width="${selectedPartId === 'pileus' ? 3 : 1.5}"
                      />
                    </g>

                    <g data-part="lamela" style="cursor:pointer;">
                      <ellipse
                        cx="270" cy="144" rx="142" ry="16"
                        fill="${selectedPartId === 'lamela' ? '#6ee7b7' : '#fef3c7'}"
                        stroke="${selectedPartId === 'lamela' ? '#059669' : '#b45309'}"
                        stroke-width="${selectedPartId === 'lamela' ? 2.5 : 1.2}"
                      />
                      ${[-110, -85, -60, -35, 35, 60, 85, 110]
                        .map(
                          (dx) =>
                            `<line x1="${270 + dx * 0.25}" y1="144" x2="${270 + dx}" y2="${
                              144 + (Math.abs(dx) < 80 ? 8 : 5)
                            }" stroke="#92400e" stroke-width="1" stroke-opacity="0.6" />`
                        )
                        .join('')}
                    </g>

                    <g data-part="spora" style="cursor:pointer;">
                      ${[
                        [165, 180],
                        [182, 205],
                        [152, 224],
                        [368, 184],
                        [388, 210],
                        [356, 232],
                      ]
                        .map(
                          ([sx, sy]) =>
                            `<circle cx="${sx}" cy="${sy}" r="${selectedPartId === 'spora' ? 5.5 : 4}" fill="${
                              selectedPartId === 'spora' ? '#059669' : '#0284c7'
                            }" />`
                        )
                        .join('')}
                      <circle cx="170" cy="205" r="28" fill="transparent" stroke="${
                        selectedPartId === 'spora' ? '#059669' : 'transparent'
                      }" stroke-dasharray="3 3" />
                    </g>

                    <g data-part="hifa" style="cursor:pointer;">
                      <rect
                        x="395" y="14" width="132" height="78" rx="8"
                        fill="${selectedPartId === 'hifa' ? 'var(--emerald-soft)' : 'var(--bg-surface)'}"
                        stroke="${selectedPartId === 'hifa' ? '#059669' : 'var(--border-strong)'}"
                        stroke-width="${selectedPartId === 'hifa' ? 2.5 : 1.2}"
                      />
                      <text x="461" y="30" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">
                        Inset Mikroskopis Hifa
                      </text>
                      <rect x="410" y="40" width="102" height="16" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="1.5" />
                      <line x1="444" y1="40" x2="444" y2="56" stroke="#059669" stroke-width="1.5" />
                      <line x1="478" y1="40" x2="478" y2="56" stroke="#059669" stroke-width="1.5" />
                      <circle cx="427" cy="48" r="2.5" fill="#065f46" />
                      <circle cx="461" cy="48" r="2.5" fill="#065f46" />
                      <circle cx="495" cy="48" r="2.5" fill="#065f46" />
                      <text x="461" y="75" text-anchor="middle" font-size="9" fill="var(--text-muted)">
                        Dinding kitin &amp; septa
                      </text>
                    </g>

                    <g font-size="11" font-weight="500" fill="var(--text-secondary)">
                      <text x="90" y="92" text-anchor="end">Tudung (Pileus)</text>
                      <line x1="95" y1="88" x2="155" y2="96" stroke="#64748b" stroke-width="1" />
                      <text x="90" y="148" text-anchor="end">Bilah (Lamela)</text>
                      <line x1="95" y1="144" x2="132" y2="144" stroke="#64748b" stroke-width="1" />
                      <text x="125" y="210" text-anchor="end">Spora (n)</text>
                      <text x="360" y="220" text-anchor="start">Tangkai (Stipe)</text>
                      <line x1="354" y1="216" x2="296" y2="216" stroke="#64748b" stroke-width="1" />
                    </g>
                  </svg>
                </div>
              </div>

              <div class="card col-span-5" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
                <div>
                  <p style="font-size:12px;font-weight:500;color:var(--text-muted);">Pilih Bagian Struktur</p>
                  <div style="margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                    ${FUNGI_STRUCTURES.map(
                      (p) => `
                      <button type="button" data-part="${p.id}" class="btn btn-secondary btn-sm" style="justify-content:flex-start;white-space:normal;text-align:left;line-height:1.3;${
                        selectedPartId === p.id
                          ? 'border-color:#059669;background-color:var(--emerald-soft);color:var(--emerald-text);'
                          : ''
                      }">
                        ${escapeHtml(p.name)}
                      </button>
                    `
                    ).join('')}
                  </div>
                </div>

                <div class="subcard">
                  <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">${escapeHtml(selectedPart.category)}</p>
                  <h3 style="margin-top:4px;font-size:17px;font-weight:700;">
                    ${escapeHtml(selectedPart.name)}
                    <span style="font-size:14px;font-weight:400;font-style:italic;color:var(--text-muted);">(${escapeHtml(selectedPart.latinName)})</span>
                  </h3>
                  <p style="margin-top:10px;font-size:13px;line-height:1.6;color:var(--text-secondary);">
                    ${escapeHtml(selectedPart.functionDesc)}
                  </p>
                  <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-hairline);font-size:12px;color:var(--text-muted);">
                    <strong style="color:var(--text-primary);">Catatan Seluler:</strong> ${escapeHtml(selectedPart.cellularNote)}
                  </div>
                </div>
              </div>
            </div>
          `
              : ''
          }

          ${
            activeTab === 'reproduction'
              ? `
            <div class="lab-grid-12 animate-enter">
              <div class="card col-span-7">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
                  <div class="segmented-control" style="min-width:260px;">
                    <button type="button" data-repro-mode="sexual" class="segmented-btn ${
                      reproMode === 'sexual' ? 'is-active' : ''
                    }">Reproduksi Seksual</button>
                    <button type="button" data-repro-mode="asexual" class="segmented-btn ${
                      reproMode === 'asexual' ? 'is-active' : ''
                    }">Reproduksi Aseksual</button>
                  </div>

                  <div style="display:flex;gap:8px;">
                    <button type="button" id="bio-play-btn" class="btn btn-sm" style="background:#059669;color:#ffffff;">
                      ${iconHtml(autoPlay ? 'Pause' : 'Play', 14)}
                      <span>${autoPlay ? 'Jeda' : 'Putar Daur'}</span>
                    </button>
                    <button type="button" id="bio-reset-btn" class="btn btn-secondary btn-sm">
                      ${iconHtml('RotateCcw', 14)}
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div id="bio-repro-canvas" class="canvas-frame" role="img" aria-label="Animasi reproduksi fungi"></div>

                <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                  <button type="button" id="bio-prev-btn" class="btn btn-secondary btn-sm">
                    ${iconHtml('ChevronLeft', 15)}
                    <span>Sebelumnya</span>
                  </button>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
                    <span id="bio-repro-status" class="font-mono tabular-nums" style="font-size:12px;font-weight:500;color:var(--text-secondary);">
                      Tahap ${currentStage.step} dari ${stages.length} · ${escapeHtml(currentStage.ploidy)}
                    </span>
                    <div id="bio-repro-dots" class="stage-dots" aria-hidden="true"></div>
                  </div>
                  <button type="button" id="bio-next-btn" class="btn btn-secondary btn-sm">
                    <span>Berikutnya</span>
                    ${iconHtml('ChevronRight', 15)}
                  </button>
                </div>
              </div>

              <div class="card col-span-5">
                <h3 style="font-size:16px;font-weight:600;">Urutan Kronologis Daur Hidup</h3>
                <p style="margin-top:4px;font-size:12px;color:var(--text-muted);">
                  Klik tahapan mana saja untuk melihat animasi dan penjelasannya.
                </p>
                <div id="bio-repro-list" style="margin-top:14px;display:flex;flex-direction:column;gap:8px;"></div>
              </div>
            </div>
          `
              : ''
          }

          ${
            activeTab === 'classification'
              ? `
            <div class="lab-grid-12 animate-enter">
              <div class="card col-span-4">
                <h2 style="font-size:16px;font-weight:600;">Pilih Divisi Fungi</h2>
                <p style="margin-top:4px;font-size:12px;color:var(--text-muted);">
                  Bandingkan ciri hifa dan jenis spora pembentuknya.
                </p>
                <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
                  ${DIVISIONS.map(
                    (d) => `
                    <button type="button" data-div-id="${d.id}" class="quiz-option-btn" style="flex-direction:column;gap:2px;${
                      selectedDivisionId === d.id
                        ? 'border-color:#059669;background-color:var(--emerald-soft);'
                        : ''
                    }">
                      <span style="font-size:13px;font-weight:600;">${escapeHtml(d.name)}</span>
                      <span style="font-size:12px;color:var(--text-muted);">${escapeHtml(d.sexualSpore)}</span>
                    </button>
                  `
                  ).join('')}
                </div>
              </div>

              <div class="card col-span-8">
                <h3 style="font-size:20px;font-weight:700;">${escapeHtml(selectedDivision.name)}</h3>
                <p style="margin-top:8px;font-size:14px;line-height:1.65;color:var(--text-secondary);">
                  ${escapeHtml(selectedDivision.characteristics)}
                </p>

                <div class="grid-3" style="margin-top:18px;">
                  <div class="subcard">
                    <p style="font-size:11px;color:var(--text-muted);">Struktur Hifa</p>
                    <p style="margin-top:4px;font-size:12px;font-weight:600;">${escapeHtml(selectedDivision.hyphaeType)}</p>
                  </div>
                  <div class="subcard">
                    <p style="font-size:11px;color:var(--text-muted);">Spora Seksual</p>
                    <p style="margin-top:4px;font-size:12px;font-weight:600;">${escapeHtml(selectedDivision.sexualSpore)}</p>
                  </div>
                  <div class="subcard">
                    <p style="font-size:11px;color:var(--text-muted);">Spora Aseksual</p>
                    <p style="margin-top:4px;font-size:12px;font-weight:600;">${escapeHtml(selectedDivision.asexualSpore)}</p>
                  </div>
                </div>

                <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border-hairline);">
                  <p style="font-size:12px;font-weight:600;">Contoh Spesies Representatif</p>
                  <ul style="margin:8px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--text-secondary);">
                    ${selectedDivision.examples
                      .map(
                        (ex, idx) => `
                      <li style="display:flex;align-items:baseline;gap:8px;">
                        <span class="font-mono" style="font-size:11px;font-weight:600;color:var(--emerald-text);">0${idx + 1}</span>
                        <span>${escapeHtml(ex)}</span>
                      </li>
                    `
                      )
                      .join('')}
                  </ul>
                  <p style="margin-top:12px;font-size:12px;color:var(--text-muted);">
                    Peran Ekologi &amp; Manusia: ${escapeHtml(selectedDivision.roleNote)}
                  </p>
                </div>
              </div>
            </div>
          `
              : ''
          }
          ${
            activeTab === 'games'
              ? `<div id="bio-games-host" class="animate-enter"></div>`
              : ''
          }
        </div>
      `;

      simMount.querySelectorAll('[data-bio-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onInteract();
          activeTab = btn.getAttribute('data-bio-tab');
          autoPlay = false;
          render();
        });
      });

      if (activeTab === 'structure') {
        simMount.querySelectorAll('[data-part]').forEach((el) => {
          el.addEventListener('click', () => {
            onInteract();
            selectedPartId = el.getAttribute('data-part');
            render();
          });
        });
      }

      if (activeTab === 'reproduction') {
        updateReproductionDom();

        simMount.querySelectorAll('[data-repro-mode]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            reproMode = btn.getAttribute('data-repro-mode');
            stageIndex = 0;
            autoPlay = false;
            render();
          });
        });

        simMount.querySelector('#bio-play-btn').addEventListener('click', () => {
          onInteract();
          autoPlay = !autoPlay;
          syncAutoTimer();
          const btn = simMount.querySelector('#bio-play-btn');
          if (btn) {
            btn.innerHTML = `${iconHtml(autoPlay ? 'Pause' : 'Play', 14)}<span>${
              autoPlay ? 'Jeda' : 'Putar Daur'
            }</span>`;
          }
        });

        simMount.querySelector('#bio-reset-btn').addEventListener('click', () => {
          autoPlay = false;
          stageIndex = 0;
          syncAutoTimer();
          const btn = simMount.querySelector('#bio-play-btn');
          if (btn) btn.innerHTML = `${iconHtml('Play', 14)}<span>Putar Daur</span>`;
          updateReproductionDom();
        });

        simMount.querySelector('#bio-prev-btn').addEventListener('click', () => {
          onInteract();
          autoPlay = false;
          const total = (reproMode === 'asexual' ? ASEXUAL_STAGES : SEXUAL_STAGES).length;
          stageIndex = (stageIndex - 1 + total) % total;
          syncAutoTimer();
          const btn = simMount.querySelector('#bio-play-btn');
          if (btn) btn.innerHTML = `${iconHtml('Play', 14)}<span>Putar Daur</span>`;
          updateReproductionDom();
        });

        simMount.querySelector('#bio-next-btn').addEventListener('click', () => {
          onInteract();
          autoPlay = false;
          const total = (reproMode === 'asexual' ? ASEXUAL_STAGES : SEXUAL_STAGES).length;
          stageIndex = (stageIndex + 1) % total;
          syncAutoTimer();
          const btn = simMount.querySelector('#bio-play-btn');
          if (btn) btn.innerHTML = `${iconHtml('Play', 14)}<span>Putar Daur</span>`;
          updateReproductionDom();
        });

        const canvasContainer = simMount.querySelector('#bio-repro-canvas');
        p5Cleanup = mountP5(canvasContainer, (p, el) => {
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
            const dark = document.documentElement.classList.contains('dark');
            const t = p.millis() * 0.002;
            p.background(dark ? '#0f172a' : '#f8fafc');
            const cx = p.width / 2;
            const cy = p.height / 2 + 6;
            p.textFont('Plus Jakarta Sans, sans-serif');

            if (reproMode === 'asexual') {
              p.noStroke();
              p.fill(dark ? '#1e293b' : '#e2e8f0');
              p.rect(0, p.height - 46, p.width, 46);

              if (stageIndex === 0) {
                p.stroke('#059669');
                p.strokeWeight(4);
                p.line(cx - 120, p.height - 42, cx + 120, p.height - 42);
                p.line(cx, p.height - 42, cx, cy - 10);
                p.noStroke();
                p.fill('#10b981');
                p.circle(cx, cy - 18, 34 + Math.sin(t) * 2);
              } else if (stageIndex === 1) {
                p.stroke('#059669');
                p.strokeWeight(4);
                p.line(cx, p.height - 42, cx, cy - 10);
                p.noFill();
                p.stroke('#059669');
                p.strokeWeight(2);
                p.circle(cx, cy - 22, 64);
                p.noStroke();
                p.fill('#34d399');
                for (let i = 0; i < 10; i++) {
                  const ang = (i / 10) * p.TWO_PI + t * 0.4;
                  p.circle(cx + Math.cos(ang) * 18, cy - 22 + Math.sin(ang) * 18, 9);
                }
              } else if (stageIndex === 2) {
                p.stroke('#059669');
                p.strokeWeight(3);
                p.line(cx - 90, p.height - 42, cx - 90, cy);
                p.noStroke();
                for (let i = 0; i < 8; i++) {
                  const prog = (t * 0.4 + i * 0.14) % 1;
                  const sx = cx - 80 + prog * 230;
                  const sy = cy - 20 + Math.sin(prog * 6 + i) * 18;
                  p.fill('#059669');
                  p.circle(sx, sy, 10);
                  p.fill(dark ? '#ecfdf5' : '#064e3b');
                  p.textSize(9);
                  p.textAlign(p.CENTER, p.CENTER);
                  p.text('n', sx, sy);
                }
              } else {
                p.noStroke();
                p.fill('#059669');
                p.circle(cx - 60, p.height - 52, 16);
                p.stroke('#10b981');
                p.strokeWeight(3.5);
                const grow = 70 + Math.sin(t) * 10;
                p.line(cx - 52, p.height - 52, cx - 52 + grow, p.height - 52);
                p.line(cx - 10, p.height - 52, cx + 25, p.height - 78);
                p.line(cx + 5, p.height - 52, cx + 45, p.height - 32);
              }
            } else {
              if (stageIndex === 0) {
                const gap = 28 + Math.sin(t) * 8;
                p.stroke('#059669');
                p.strokeWeight(12);
                p.line(40, cy, cx - gap, cy);
                p.stroke('#0284c7');
                p.line(p.width - 40, cy, cx + gap, cy);
                p.noStroke();
                p.fill('#ecfdf5');
                p.circle(cx - gap - 25, cy, 14);
                p.fill('#e0f2fe');
                p.circle(cx + gap + 25, cy, 14);
                p.fill(dark ? '#cbd5e1' : '#334155');
                p.textSize(12);
                p.textAlign(p.CENTER, p.BOTTOM);
                p.text('Hifa (+) · n', cx - gap - 45, cy - 18);
                p.text('Hifa (−) · n', cx + gap + 45, cy - 18);
              } else if (stageIndex === 1) {
                p.fill(dark ? '#064e3b' : '#d1fae5');
                p.stroke('#059669');
                p.strokeWeight(2.5);
                p.rect(cx - 95, cy - 32, 190, 64, 32);
                p.noStroke();
                p.fill('#059669');
                p.circle(cx - 24, cy, 22);
                p.fill('#0284c7');
                p.circle(cx + 24, cy, 22);
                p.fill('#ffffff');
                p.textSize(11);
                p.textAlign(p.CENTER, p.CENTER);
                p.text('n', cx - 24, cy);
                p.text('n', cx + 24, cy);
                p.fill(dark ? '#a7f3d0' : '#065f46');
                p.text('Sel Dikariotik (n + n)', cx, cy - 52);
              } else if (stageIndex === 2) {
                p.fill(dark ? '#1e293b' : '#e0e7ff');
                p.stroke('#4f46e5');
                p.strokeWeight(2.5);
                p.rect(cx - 80, cy - 36, 160, 72, 36);
                p.noStroke();
                p.fill('#4f46e5');
                p.circle(cx, cy, 36 + Math.sin(t) * 2);
                p.fill('#ffffff');
                p.textSize(13);
                p.textAlign(p.CENTER, p.CENTER);
                p.text('2n', cx, cy);
                p.fill(dark ? '#c7d2fe' : '#3730a3');
                p.text('Inti Zigot Diploid (2n)', cx, cy - 54);
              } else if (stageIndex === 3) {
                p.noFill();
                p.stroke('#059669');
                p.strokeWeight(2);
                p.rect(cx - 95, cy - 48, 190, 96, 20);
                for (const [ox, oy] of [
                  [-45, -18],
                  [45, -18],
                  [-45, 18],
                  [45, 18],
                ]) {
                  p.noStroke();
                  p.fill('#059669');
                  p.circle(cx + ox, cy + oy, 26);
                  p.fill('#ffffff');
                  p.textSize(11);
                  p.textAlign(p.CENTER, p.CENTER);
                  p.text('n', cx + ox, cy + oy);
                }
                p.fill(dark ? '#a7f3d0' : '#065f46');
                p.text('4 Spora Seksual Haploid (n)', cx, cy - 66);
              } else {
                p.noStroke();
                for (let i = 0; i < 6; i++) {
                  const prog = (t * 0.35 + i * 0.16) % 1;
                  const sx = 60 + prog * (p.width - 120);
                  const sy = cy - 40 + i * 16 + Math.sin(prog * 5 + i) * 10;
                  p.fill(i % 2 === 0 ? '#059669' : '#0284c7');
                  p.circle(sx, sy, 14);
                  p.fill('#ffffff');
                  p.textSize(9);
                  p.textAlign(p.CENTER, p.CENTER);
                  p.text('n', sx, sy);
                }
              }
            }
          };
        });
        syncAutoTimer();
      }

      if (activeTab === 'classification') {
        simMount.querySelectorAll('[data-div-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            onInteract();
            selectedDivisionId = btn.getAttribute('data-div-id');
            render();
          });
        });
      }

      if (activeTab === 'games') {
        const gHost = simMount.querySelector('#bio-games-host');
        if (gHost) {
          gameArenaCleanup = mountSubjectGameArena(gHost, {
            subjectId: 'biology',
            accentActiveClass: 'is-active-emerald',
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
