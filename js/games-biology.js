import { addGamificationEvent, loadGamification } from './gamification.js';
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
// GAME 1 BIOLOGI: FUNGI CLASSIFICATION CHALLENGE
// =========================================================
const FUNGI_SPECIMENS = [
  {
    id: 'rhizopus_oryzae',
    name: 'Rhizopus oryzae',
    commonName: 'Jamur tempe',
    division: 'Zygomycota',
    microClue: 'Hifa senositik (tidak bersepta), membentuk zigospora berdinding tebal dan sporangium bulat.',
    reason: 'Rhizopus oryzae berhifa tidak bersepta (senositik) dan menghasilkan zigospora saat reproduksi seksual sehingga masuk divisi Zygomycota.',
  },
  {
    id: 'rhizopus_stolonifer',
    name: 'Rhizopus stolonifer',
    commonName: 'Jamur roti hitam',
    division: 'Zygomycota',
    microClue: 'Memiliki stolon, rizoid, serta sporangiofor yang menopang sporangium hitam tanpa sekat hifa.',
    reason: 'Rhizopus stolonifer memiliki hifa senositik dengan stolon-rizoid serta spora seksual berupa zigospora (Zygomycota).',
  },
  {
    id: 'mucor_mucedo',
    name: 'Mucor mucedo',
    commonName: 'Jamur pengurai kotoran & roti',
    division: 'Zygomycota',
    microClue: 'Hifa bercabang tidak bersekat, sporangiospora terbentuk di dalam sporangium tunggal pada ujung tangkai.',
    reason: 'Mucor mucedo berhifa senositik dan bereproduksi seksual membentuk zigospora seperti anggota Zygomycota lainnya.',
  },
  {
    id: 'saccharomyces',
    name: 'Saccharomyces cerevisiae',
    commonName: 'Ragi roti & tapai',
    division: 'Ascomycota',
    microClue: 'Uniseluler, membentuk tunas (budding) secara aseksual dan kantong askus berisi askospora.',
    reason: 'Meskipun uniseluler, Saccharomyces cerevisiae membentuk askospora dalam kantong askus sehingga tergolong Ascomycota.',
  },
  {
    id: 'penicillium',
    name: 'Penicillium notatum',
    commonName: 'Penghasil antibiotik penisilin',
    division: 'Ascomycota',
    microClue: 'Hifa bersepta, konidiofor bercabang mirip kuas, serta menghasilkan askospora dalam askokarp.',
    reason: 'Penicillium memiliki hifa bersekat dan membentuk askospora dalam kantong askus (Ascomycota).',
  },
  {
    id: 'neurospora',
    name: 'Neurospora crassa',
    commonName: 'Jamur oncom merah',
    division: 'Ascomycota',
    microClue: 'Hifa bersepta, konidia berwarna jingga-merah muda, serta membentuk 8 askospora linear dalam askus.',
    reason: 'Neurospora crassa menghasilkan 8 askospora di dalam kantong askus sehingga termasuk divisi Ascomycota.',
  },
  {
    id: 'volvariella',
    name: 'Volvariella volvacea',
    commonName: 'Jamur merang',
    division: 'Basidiomycota',
    microClue: 'Hifa bersepta dikariotik, membentuk basidiokarp bertudung dengan bilah penghasil 4 basidiospora.',
    reason: 'Volvariella volvacea memiliki tubuh buah (basidiokarp) dan membentuk basidiospora pada sel basidium (Basidiomycota).',
  },
  {
    id: 'pleurotus',
    name: 'Pleurotus ostreatus',
    commonName: 'Jamur tiram putih',
    division: 'Basidiomycota',
    microClue: 'Miselium dikariotik (n+n) pada kayu lapuk, spora seksual terbentuk di ujung sterigma basidium.',
    reason: 'Pleurotus ostreatus membentuk tubuh buah mirip cangkang tiram dengan basidia penghasil basidiospora (Basidiomycota).',
  },
  {
    id: 'auricularia',
    name: 'Auricularia polytricha',
    commonName: 'Jamur kuping',
    division: 'Basidiomycota',
    microClue: 'Tubuh buah kenyal berbentuk daun telinga, hifa bersepta, spora seksual berupa basidiospora.',
    reason: 'Auricularia polytricha adalah anggota Basidiomycota makroskopis yang menghasilkan basidiospora.',
  },
  {
    id: 'aspergillus_wentii',
    name: 'Aspergillus wentii',
    commonName: 'Jamur fermentasi kecap',
    division: 'Deuteromycota',
    microClue: 'Hifa bersepta dengan konidiofor bergelembung; pada taksonomi SMA klasik fase seksualnya belum teramati.',
    reason: 'Dalam klasifikasi tradisional SMA, Aspergillus wentii dikelompokkan ke Deuteromycota ("fungi imperfecti") karena reproduksi seksualnya belum teramati (kini secara molekuler berkerabat dengan Ascomycota).',
  },
  {
    id: 'epidermophyton',
    name: 'Epidermophyton floccosum',
    commonName: 'Penyebab kutu air (tinea pedis)',
    division: 'Deuteromycota',
    microClue: 'Hifa bersepta, berkembang biak secara aseksual dengan makrokonidia gada, tanpa fase seksual teramati.',
    reason: 'Epidermophyton floccosum hanya diamati bereproduksi aseksual dengan konidia sehingga ditempatkan di Deuteromycota pada sistem klasifikasi klasik.',
  },
  {
    id: 'helminthosporium',
    name: 'Helminthosporium oryzae',
    commonName: 'Jamur bercak cokelat daun padi',
    division: 'Deuteromycota',
    microClue: 'Parasit tanaman padi berhifa sekat, menghasilkan konidiospora bersekat tanpa spora seksual teramati.',
    reason: 'Karena dalam pengamatan tradisional hanya ditemukan konidia aseksual, spesies ini dimasukkan ke Deuteromycota.',
  },
];

const FUNGI_DIVISIONS = [
  { id: 'Zygomycota', hint: 'Hifa tidak bersepta · Zigospora' },
  { id: 'Ascomycota', hint: 'Hifa bersepta · Askospora dalam askus' },
  { id: 'Basidiomycota', hint: 'Tubuh buah basidiokarp · Basidiospora' },
  { id: 'Deuteromycota', hint: 'Hifa bersepta · Spora seksual belum teramati' },
];

export function mountFungiClassificationGame(hostEl, onInteract) {
  let difficulty = 'medium'; // 'easy' | 'medium' | 'hard'
  let specimens = [];
  let currentIdx = 0;
  let placements = {}; // id -> { chosen, isCorrect }
  let pickedId = null;
  let score = 0;
  let combo = 0;
  let maxCombo = 0;
  let lastFeedback = null;
  let timeLeft = 90;
  let timerId = null;
  let finished = false;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function getCount() {
    return difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : 10;
  }

  function startRound() {
    stopTimer();
    const count = getCount();
    specimens = shuffleArray(FUNGI_SPECIMENS).slice(0, count);
    currentIdx = 0;
    placements = {};
    pickedId = specimens[0]?.id || null;
    score = 0;
    combo = 0;
    maxCombo = 0;
    lastFeedback = null;
    timeLeft = 90;
    finished = false;

    if (difficulty === 'hard') {
      timerId = window.setInterval(() => {
        timeLeft -= 1;
        const el = hostEl.querySelector('#bio-g1-timer');
        if (el) {
          el.textContent = `${Math.max(0, timeLeft)} dtk`;
          el.style.color = timeLeft <= 15 ? 'var(--rose-text)' : 'var(--emerald-text)';
        }
        if (timeLeft <= 0) {
          stopTimer();
          finishGame();
        }
      }, 1000);
    }
    render();
  }

  function finishGame() {
    if (finished) return;
    stopTimer();
    finished = true;
    const total = specimens.length || 1;
    const correctCount = Object.values(placements).filter((p) => p.isCorrect).length;
    const accuracy = Math.round((correctCount / total) * 100);
    const timeBonus = difficulty === 'hard' ? Math.max(0, timeLeft) : 0;
    score += timeBonus;

    addGamificationEvent({
      type: 'game_complete',
      gameId: 'bio_classification',
      gameTitle: 'Fungi Classification Challenge',
      score,
      accuracy,
      extra: { difficulty, bestCombo: maxCombo },
    });
    render();
  }

  function classifySpecimen(specId, divisionId) {
    if (finished) return;
    const spec = specimens.find((s) => s.id === specId);
    if (!spec || placements[specId]) return;

    onInteract();
    const isCorrect = spec.division === divisionId;
    if (isCorrect) {
      combo += 1;
      maxCombo = Math.max(maxCombo, combo);
      const pts = (difficulty === 'hard' ? 45 : difficulty === 'medium' ? 35 : 25) + (combo - 1) * 5;
      score += pts;
    } else {
      combo = 0;
    }

    placements[specId] = { chosen: divisionId, isCorrect };
    lastFeedback = {
      spec,
      chosen: divisionId,
      isCorrect,
    };

    const nextPending = specimens.find((s) => !placements[s.id]);
    pickedId = nextPending ? nextPending.id : null;

    if (!nextPending) {
      finishGame();
      return;
    }
    render();
  }

  function render() {
    const remaining = specimens.filter((s) => !placements[s.id]);
    const activeSpec = specimens.find((s) => s.id === pickedId) || remaining[0] || null;
    const correctCount = Object.values(placements).filter((p) => p.isCorrect).length;
    const answeredCount = Object.keys(placements).length;

    if (finished) {
      const accuracy = Math.round((correctCount / Math.max(1, specimens.length)) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Klasifikasi Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Fungi Classification Challenge</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Hebat! Anda menguasai ciri divisi Zygomycota, Ascomycota, Basidiomycota, dan Deuteromycota.' : 'Terus berlatih mengenali jenis spora seksual dan sekat hifa tiap divisi.'}
              </p>
            </div>
            <button type="button" id="bio-g1-replay" class="btn btn-sm" style="background:#059669;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>

          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}% (${correctCount}/${specimens.length})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kombo Terbaik</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${maxCombo}×</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            <p style="font-size:12px;font-weight:600;color:var(--text-secondary);">Ringkasan Pembahasan Spesimen</p>
            ${specimens
              .map((s) => {
                const res = placements[s.id];
                const ok = res?.isCorrect;
                return `
                  <div class="subcard" style="padding:10px 12px;border-color:${ok ? 'var(--emerald-border)' : 'var(--rose-border)'};background:${ok ? 'var(--emerald-soft)' : 'var(--rose-soft)'};">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;font-size:12.5px;">
                      <strong><em>${escapeHtml(s.name)}</em> (${escapeHtml(s.commonName)})</strong>
                      <span class="font-mono" style="font-weight:700;color:${ok ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                        ${res ? (ok ? `Benar: ${s.division}` : `Pilihan: ${res.chosen} → Benar: ${s.division}`) : `Belum terjawab (${s.division})`}
                      </span>
                    </div>
                    <p style="margin-top:4px;font-size:12px;color:var(--text-secondary);">${escapeHtml(s.reason)}</p>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
      hostEl.querySelector('#bio-g1-replay')?.addEventListener('click', startRound);
      return;
    }

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Game 1 Biologi · Sortir Taksonomi</p>
            <h3 style="font-size:17px;font-weight:700;">Fungi Classification Challenge</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">
              Seret kartu spesimen (drag-and-drop) atau klik kartu lalu pilih kotak divisi fungi yang tepat.
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-bg1-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
            <button type="button" id="bio-g1-reset" class="btn btn-secondary btn-sm">${iconHtml('RotateCcw', 14)}<span>Acak Ulang</span></button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <div style="display:flex;flex-wrap:wrap;gap:14px;">
            <span>Spesimen: ${answeredCount}/${specimens.length}</span>
            <span style="color:var(--emerald-text);">Skor: ${score}</span>
            <span style="color:var(--amber-text);">Kombo: ${combo}×</span>
          </div>
          ${
            difficulty === 'hard'
              ? `<span id="bio-g1-timer" class="font-mono" style="color:${timeLeft <= 15 ? 'var(--rose-text)' : 'var(--emerald-text)'};">${timeLeft} dtk</span>`
              : `<span style="color:var(--text-muted);">Mode ${difficulty === 'easy' ? 'Petunjuk Lengkap' : 'Petunjuk Mikroskopis'}</span>`
          }
        </div>

        ${
          lastFeedback
            ? `<div class="quiz-feedback ${lastFeedback.isCorrect ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
                <p style="font-weight:700;">
                  ${lastFeedback.isCorrect ? 'Klasifikasi Tepat!' : `Kurang Tepat — ${lastFeedback.spec.name} termasuk ${lastFeedback.spec.division}`}
                </p>
                <p style="margin-top:4px;color:var(--text-secondary);">${escapeHtml(lastFeedback.spec.reason)}</p>
              </div>`
            : ''
        }

        <div>
          <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">
            Antrean Spesimen (${remaining.length} tersisa) — ${activeSpec ? `Aktif: ${activeSpec.name}` : ''}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${remaining
              .map(
                (sp) => `
              <button
                type="button"
                draggable="true"
                data-bg1-chip="${sp.id}"
                class="builder-chip ${pickedId === sp.id ? 'is-picked' : ''}"
                style="max-width:300px;"
              >
                <span style="display:block;font-style:italic;">${escapeHtml(sp.name)}</span>
                ${
                  difficulty === 'easy'
                    ? `<span style="display:block;font-size:11px;font-weight:400;color:var(--text-muted);">${escapeHtml(sp.commonName)} · ${escapeHtml(sp.microClue)}</span>`
                    : difficulty === 'medium'
                    ? `<span style="display:block;font-size:11px;font-weight:400;color:var(--text-muted);">${escapeHtml(sp.microClue)}</span>`
                    : `<span style="display:block;font-size:11px;font-weight:400;color:var(--text-muted);">Mode Hard: Uji identifikasi taksonomi mandiri</span>`
                }
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="grid-2" style="gap:12px;">
          ${FUNGI_DIVISIONS.map((div) => {
            const itemsInDiv = specimens.filter((s) => placements[s.id]?.chosen === div.id);
            return `
              <div class="builder-dropzone" data-bg1-zone="${div.id}" style="cursor:pointer;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <div>
                    <p style="font-size:14px;font-weight:700;color:var(--emerald-text);">${escapeHtml(div.id)}</p>
                    <p style="font-size:11px;color:var(--text-muted);">${escapeHtml(div.hint)}</p>
                  </div>
                  ${
                    pickedId
                      ? `<button type="button" data-bg1-place="${div.id}" class="btn btn-secondary btn-sm" style="min-height:30px;padding:4px 10px;font-size:11.5px;">Masukkan Sini</button>`
                      : ''
                  }
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${itemsInDiv
                    .map((it) => {
                      const ok = placements[it.id]?.isCorrect;
                      return `
                        <div class="subcard" style="padding:7px 10px;font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:6px;border-color:${
                          ok ? 'var(--emerald-border)' : 'var(--rose-border)'
                        };background:${ok ? 'var(--emerald-soft)' : 'var(--rose-soft)'};">
                          <span style="font-style:italic;font-weight:600;">${escapeHtml(it.name)}</span>
                          <span style="font-size:11px;font-weight:700;color:${ok ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                            ${ok ? 'Benar' : `Seharusnya ${it.division}`}
                          </span>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    hostEl.querySelectorAll('[data-bg1-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-bg1-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startRound();
        }
      });
    });

    hostEl.querySelector('#bio-g1-reset')?.addEventListener('click', startRound);

    hostEl.querySelectorAll('[data-bg1-chip]').forEach((chip) => {
      const id = chip.getAttribute('data-bg1-chip');
      chip.addEventListener('click', () => {
        pickedId = id;
        render();
      });
      chip.addEventListener('dragstart', (e) => {
        pickedId = id;
        e.dataTransfer?.setData('text/plain', id);
      });
    });

    hostEl.querySelectorAll('[data-bg1-zone]').forEach((zone) => {
      const divId = zone.getAttribute('data-bg1-zone');
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-drag-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-drag-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-drag-over');
        const id = e.dataTransfer?.getData('text/plain') || pickedId;
        if (id) classifySpecimen(id, divId);
      });
      zone.addEventListener('click', () => {
        if (pickedId) classifySpecimen(pickedId, divId);
      });
    });

    hostEl.querySelectorAll('[data-bg1-place]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pickedId) classifySpecimen(pickedId, btn.getAttribute('data-bg1-place'));
      });
    });
  }

  startRound();
  return () => stopTimer();
}

// =========================================================
// GAME 2 BIOLOGI: MUSHROOM DETECTIVE
// =========================================================
const DETECTIVE_CASES = [
  {
    id: 'case_tempe',
    species: 'Rhizopus oryzae',
    label: 'Rhizopus oryzae (Jamur Tempe)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa tidak bersekat (senositik) dengan stolon dan rizoid penambat ke substrat.' },
      { label: 'Uji Spora Seksual', text: 'Peleburan gametangium menghasilkan zigospora berdinding tebal berwarna gelap.' },
      { label: 'Habitat & Substrat', text: 'Tumbuh subur membentuk benang putih padat menyelimuti biji kedelai rebus.' },
      { label: 'Peran Bioteknologi', text: 'Menghasilkan enzim amilase, protease, dan lipase untuk fermentasi tempe.' },
    ],
    explanation: 'Hifa senositik + zigospora menunjukkan divisi Zygomycota, dan kemampuannya menyatukan kedelai merupakan ciri khas Rhizopus oryzae.',
  },
  {
    id: 'case_yeast',
    species: 'Saccharomyces cerevisiae',
    label: 'Saccharomyces cerevisiae (Ragi / Khamir)',
    clues: [
      { label: 'Mikroskop Sel', text: 'Organisme uniseluler berbentuk oval yang memperbanyak diri dengan tunas (budding).' },
      { label: 'Uji Spora Seksual', text: 'Dalam kondisi tertentu sel induk berubah menjadi askus berisi 4 askospora.' },
      { label: 'Habitat & Substrat', text: 'Ditemukan di kulit buah manis, nektar bunga, serta adonan tepung dan singkong.' },
      { label: 'Peran Bioteknologi', text: 'Melakukan fermentasi anaerob mengubah glukosa menjadi etanol dan gas CO₂ pengembang roti.' },
    ],
    explanation: 'Saccharomyces cerevisiae adalah Ascomycota uniseluler yang menjadi ragi utama pembuatan roti, tapai, dan bioetanol.',
  },
  {
    id: 'case_penicillium',
    species: 'Penicillium notatum',
    label: 'Penicillium notatum (Penghasil Penisilin)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa bersepta dengan ujung konidiofor bercabang-cabang menyerupai sapu atau kuas.' },
      { label: 'Uji Spora Seksual', text: 'Anggota Ascomycota dengan konidia berwarna hijau kebiruan berderet seperti rantai.' },
      { label: 'Habitat & Substrat', text: 'Sering tumbuh pada kulit jeruk membusuk, roti lembap, dan media agar laboratorium.' },
      { label: 'Peran Bioteknologi', text: 'Menghasilkan metabolit sekunder antibiotik penisilin yang menghambat dinding sel bakteri.' },
    ],
    explanation: 'Konidiofor berbentuk kuas dan produksi antibiotik penisilin merupakan identitas khas Penicillium notatum (Ascomycota).',
  },
  {
    id: 'case_neurospora',
    species: 'Neurospora crassa',
    label: 'Neurospora crassa (Jamur Oncom)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa bersepta yang membentuk konidia cerah berwarna jingga kemerahan.' },
      { label: 'Uji Spora Seksual', text: 'Menghasilkan peritesium berisi askus dengan 8 askospora tersusun teratur.' },
      { label: 'Habitat & Substrat', text: 'Tumbuh pada ampas tahu, bungkil kacang tanah, serta batang kayu bekas terbakar.' },
      { label: 'Peran Bioteknologi', text: 'Dimanfaatkan dalam pembuatan oncom merah dan menjadi organisme model genetika (hipotesis satu gen satu enzim).' },
    ],
    explanation: 'Neurospora crassa adalah Ascomycota penghasil konidia jingga yang digunakan pada fermentasi oncom dan riset genetika klasik.',
  },
  {
    id: 'case_oyster',
    species: 'Pleurotus ostreatus',
    label: 'Pleurotus ostreatus (Jamur Tiram)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa bersepta dengan sambungan apit (clamp connection) dan fase dikariotik (n+n) panjang.' },
      { label: 'Uji Spora Seksual', text: 'Bilah putih di bawah tudung menampung basidia penghasil 4 basidiospora.' },
      { label: 'Habitat & Substrat', text: 'Tumbuh bertingkat pada batang kayu lapuk atau baglog serbuk gergaji.' },
      { label: 'Peran Ekologi', text: 'Menguraikan lignin kayu sekaligus menghasilkan protein pangan bernilai tinggi; bahkan dapat melumpuhkan nematoda.' },
    ],
    explanation: 'Tubuh buah putih mirip tiram pada substrat kayu dengan basidiospora di bilahnya adalah ciri Pleurotus ostreatus (Basidiomycota).',
  },
  {
    id: 'case_merang',
    species: 'Volvariella volvacea',
    label: 'Volvariella volvacea (Jamur Merang)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa bersepta membentuk miselium dikariotik sebelum muncul primordia berbentuk bulat telur.' },
      { label: 'Uji Spora Seksual', text: 'Bilah di bawah tudung berwarna merah muda kecokelatan berisi basidia dan basidiospora.' },
      { label: 'Habitat & Substrat', text: 'Dibudidayakan pada tumpukan jerami padi lembap dan hangat (30–35 °C).' },
      { label: 'Peran Pangan', text: 'Pangkal tangkainya dibungkus volva sisa selubung universal, populer sebagai jamur konsumsi di Asia Tenggara.' },
    ],
    explanation: 'Ciri volva di pangkal tangkai dan pertumbuhannya pada jerami padi menunjuk tepat pada Volvariella volvacea (Basidiomycota).',
  },
  {
    id: 'case_kuping',
    species: 'Auricularia polytricha',
    label: 'Auricularia polytricha (Jamur Kuping)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa bersepta penyusun tubuh buah gelatinosa yang elastis ketika basah.' },
      { label: 'Uji Spora Seksual', text: 'Basidium bersekat melintang menghasilkan basidiospora di permukaan bawah tubuh buah.' },
      { label: 'Habitat & Substrat', text: 'Menempel pada ranting dan batang kayu mati di hutan tropis yang lembap.' },
      { label: 'Peran Pangan', text: 'Bentuk tubuh buahnya menyerupai daun telinga cokelat gelap dan sering diolah dalam masakan sup.' },
    ],
    explanation: 'Tubuh buah kenyal berbentuk telinga pada kayu lapuk adalah Basidiomycota spesies Auricularia polytricha.',
  },
  {
    id: 'case_tinea',
    species: 'Epidermophyton floccosum',
    label: 'Epidermophyton floccosum (Jamur Kutu Air)',
    clues: [
      { label: 'Mikroskop Hifa', text: 'Hifa bersepta dan menghasilkan makrokonidia berdinding tipis berbentuk gada.' },
      { label: 'Uji Spora Seksual', text: 'Tidak ditemukan spora seksual pada pengamatan klasik (Deuteromycota).' },
      { label: 'Habitat & Substrat', text: 'Hidup sebagai parasit pada lapisan keratin kulit manusia, terutama sela-sela jari kaki yang lembap.' },
      { label: 'Peran Medis', text: 'Menyebabkan penyakit mikosis superfisial (tinea pedis / kutu air) yang gatal dan bersisik.' },
    ],
    explanation: 'Jamur dermatofit tanpa spora seksual teramati yang menyerang sela jari kaki adalah Epidermophyton floccosum.',
  },
];

export function mountMushroomDetectiveGame(hostEl, onInteract) {
  let difficulty = 'medium';
  const TOTAL_CASES = 5;
  let cases = [];
  let caseIdx = 0;
  let revealedClues = []; // boolean[4]
  let options = [];
  let selectedSpecies = null;
  let answered = false;
  let score = 0;
  let correctCount = 0;
  let finished = false;

  function initCase() {
    const current = cases[caseIdx];
    const preReveal = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 1 : 0;
    revealedClues = [0, 1, 2, 3].map((i) => i < preReveal);
    const optCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : 6;
    const distractors = shuffleArray(
      DETECTIVE_CASES.filter((c) => c.species !== current.species)
    ).slice(0, optCount - 1);
    options = shuffleArray([current, ...distractors]);
    selectedSpecies = null;
    answered = false;
  }

  function startGame() {
    cases = shuffleArray(DETECTIVE_CASES).slice(0, TOTAL_CASES);
    caseIdx = 0;
    score = 0;
    correctCount = 0;
    finished = false;
    initCase();
    render();
  }

  function unlockClue(idx) {
    if (answered || revealedClues[idx]) return;
    onInteract();
    revealedClues[idx] = true;
    render();
  }

  function submitGuess(species) {
    if (answered) return;
    onInteract();
    selectedSpecies = species;
    answered = true;
    const current = cases[caseIdx];
    const extraOpened = Math.max(
      0,
      revealedClues.filter(Boolean).length - (difficulty === 'easy' ? 2 : difficulty === 'medium' ? 1 : 0)
    );
    if (species === current.species) {
      correctCount += 1;
      const base = difficulty === 'hard' ? 120 : difficulty === 'medium' ? 95 : 75;
      const penalty = extraOpened * (difficulty === 'hard' ? 20 : 12);
      score += Math.max(35, base - penalty);
    }
    revealedClues = [true, true, true, true];
    render();
  }

  function nextCase() {
    caseIdx += 1;
    if (caseIdx >= TOTAL_CASES) {
      finished = true;
      const accuracy = Math.round((correctCount / TOTAL_CASES) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'bio_detective',
        gameTitle: 'Mushroom Detective',
        score,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    initCase();
    render();
  }

  function render() {
    if (finished) {
      const accuracy = Math.round((correctCount / TOTAL_CASES) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Investigasi Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Laporan Akhir Mushroom Detective</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Insting detektif mikologimu tajam! Kamu berhasil mengidentifikasi mayoritas kasus dengan sedikit petunjuk.' : 'Bagus! Coba buka petunjuk spora dan hifa lebih cermat pada investigasi berikutnya.'}
              </p>
            </div>
            <button type="button" id="bio-g2-replay" class="btn btn-sm" style="background:#059669;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Kasus Baru</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${score}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kasus Terpecahkan</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${correctCount}/${TOTAL_CASES}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Akurasi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--cyan-text);">${accuracy}%</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#bio-g2-replay')?.addEventListener('click', startGame);
      return;
    }

    const current = cases[caseIdx];
    const isCorrect = selectedSpecies === current.species;
    const cluesOpened = revealedClues.filter(Boolean).length;

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Game 2 Biologi · Investigasi Spesies</p>
            <h3 style="font-size:17px;font-weight:700;">Mushroom Detective</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">
              Buka kartu petunjuk laboratorium sehemat mungkin lalu tentukan identitas spesies jamur yang sesuai.
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-bg2-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12px;font-weight:600;" class="tabular-nums">
          <span>Kasus ${caseIdx + 1}/${TOTAL_CASES}</span>
          <span style="color:var(--emerald-text);">Skor: ${score}</span>
          <span style="color:var(--amber-text);">Petunjuk Terbuka: ${cluesOpened}/4</span>
        </div>

        <div class="grid-2" style="gap:10px;">
          ${current.clues
            .map((cl, idx) => {
              const open = revealedClues[idx];
              return `
                <div class="detective-clue-card ${open ? 'is-open' : ''}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span style="font-size:12px;font-weight:700;color:${open ? 'var(--emerald-text)' : 'var(--text-muted)'};">
                      Bukti #${idx + 1}: ${escapeHtml(cl.label)}
                    </span>
                    ${
                      !open && !answered
                        ? `<button type="button" data-bg2-clue="${idx}" class="btn btn-secondary btn-sm" style="min-height:28px;padding:3px 9px;font-size:11px;">Buka Bukti</button>`
                        : ''
                    }
                  </div>
                  <p style="margin-top:6px;font-size:12.5px;line-height:1.5;color:${open ? 'var(--text-primary)' : 'var(--text-muted)'};">
                    ${open ? escapeHtml(cl.text) : 'Masih tersegel — klik "Buka Bukti" jika perlu petunjuk tambahan.'}
                  </p>
                </div>
              `;
            })
            .join('')}
        </div>

        <div>
          <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">
            Pilih Spesies Tersangka:
          </p>
          <div class="grid-2" style="gap:8px;">
            ${options
              .map((opt) => {
                let cls = 'quiz-option-btn';
                if (answered) {
                  if (opt.species === current.species) cls += ' is-correct';
                  else if (opt.species === selectedSpecies) cls += ' is-wrong';
                }
                return `
                  <button type="button" class="${cls}" data-bg2-opt="${escapeHtml(opt.species)}" ${
                  answered || cluesOpened === 0 ? (answered ? 'disabled' : '') : ''
                } style="justify-content:space-between;align-items:center;font-size:13px;font-weight:600;">
                    <span>${escapeHtml(opt.label)}</span>
                    ${
                      answered && opt.species === current.species
                        ? `<span style="color:var(--emerald-text);">${iconHtml('CheckCircle2', 16)}</span>`
                        : answered && opt.species === selectedSpecies
                        ? `<span style="color:var(--rose-text);">${iconHtml('XCircle', 16)}</span>`
                        : ''
                    }
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            cluesOpened === 0 && !answered
              ? `<p style="margin-top:6px;font-size:11.5px;color:var(--amber-text);">Tip Mode Hard: buka minimal 1 bukti laboratorium di atas sebelum menebak.</p>`
              : ''
          }
        </div>

        ${
          answered
            ? `
          <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;">${isCorrect ? `Tepat! Spesies tersebut adalah ${escapeHtml(current.species)}.` : `Belum Tepat — Jawaban benar: ${escapeHtml(current.label)}`}</p>
            <p style="margin-top:4px;color:var(--text-secondary);">${escapeHtml(current.explanation)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="bio-g2-next" class="btn btn-sm" style="background:#059669;color:#fff;">
              <span>${caseIdx + 1 < TOTAL_CASES ? 'Kasus Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-bg2-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-bg2-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-bg2-clue]').forEach((btn) => {
      btn.addEventListener('click', () => unlockClue(Number(btn.getAttribute('data-bg2-clue'))));
    });

    hostEl.querySelectorAll('[data-bg2-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitGuess(btn.getAttribute('data-bg2-opt')));
    });

    hostEl.querySelector('#bio-g2-next')?.addEventListener('click', nextCase);
  }

  startGame();
  return () => {};
}

// =========================================================
// GAME 3 BIOLOGI: FUNGI LIFE CYCLE PUZZLE
// =========================================================
const LIFECYCLE_ROUNDS = {
  easy: [
    {
      title: 'Daur Hidup Aseksual Rhizopus (Zygomycota)',
      summary: 'Pada reproduksi aseksual, miselium haploid menghasilkan sporangiospora secara mitosis tanpa peleburan inti.',
      stages: [
        { id: 'r1', text: 'Miselium dewasa membentuk tangkai sporangiofor tegak ke udara', ploidy: 'n' },
        { id: 'r2', text: 'Pembelahan mitosis di dalam sporangium menghasilkan spora identik', ploidy: 'n' },
        { id: 'r3', text: 'Sporangium pecah dan sporangiospora tersebar melalui angin', ploidy: 'n' },
        { id: 'r4', text: 'Spora berkecambah membentuk tabung kecambah dan hifa baru', ploidy: 'n' },
      ],
    },
    {
      title: 'Daur Hidup Aseksual Ascomycota (Konidia)',
      summary: 'Konidiofor menghasilkan konidiospora secara eksogen melalui pembelahan mitosis (seluruh fase tetap haploid n).',
      stages: [
        { id: 'a1', text: 'Hifa vegetatif bersepta membentuk tangkai konidiofor khusus', ploidy: 'n' },
        { id: 'a2', text: 'Mitosis di ujung konidiofor menghasilkan deretan konidiospora', ploidy: 'n' },
        { id: 'a3', text: 'Konidia terlepas terbawa aliran udara menuju substrat lembap', ploidy: 'n' },
        { id: 'a4', text: 'Konidia menyerap nutrisi dan tumbuh menjadi miselium haploid baru', ploidy: 'n' },
      ],
    },
  ],
  medium: [
    {
      title: 'Siklus Seksual Umum Fungi Tingkat Tinggi',
      summary: 'Plasmogami membentuk sel dikariotik (n+n), kariogami membentuk inti diploid (2n), lalu meiosis memulihkan kondisi haploid (n).',
      stages: [
        { id: 'm1', text: 'Dua hifa haploid kompatibel (+ dan −) saling bertemu melalui sinyal feromon', ploidy: 'n' },
        { id: 'm2', text: 'Plasmogami: penyatuan sitoplasma tanpa meleburkan dua inti sel', ploidy: 'n+n' },
        { id: 'm3', text: 'Kariogami: peleburan kedua inti menjadi inti zigot tunggal', ploidy: '2n' },
        { id: 'm4', text: 'Meiosis menghasilkan spora seksual haploid dengan variasi genetik', ploidy: 'n' },
        { id: 'm5', text: 'Spora seksual tersebar dan berkecambah membentuk miselium baru', ploidy: 'n' },
      ],
    },
    {
      title: 'Siklus Seksual Zygomycota (Pembentukan Zigospora)',
      summary: 'Zygomycota membentuk zigosporangium berinti banyak dan zigot 2n sebelum mengalami meiosis menjadi sporangium haploid.',
      stages: [
        { id: 'z1', text: 'Cabang hifa (+) dan (−) tumbuh saling mendekat membentuk gametangium', ploidy: 'n' },
        { id: 'z2', text: 'Plasmogami antara dua gametangium membentuk zigosporangium dikariotik', ploidy: 'n+n' },
        { id: 'z3', text: 'Kariogami di dalam zigospora berdinding tebal membentuk inti diploid', ploidy: '2n' },
        { id: 'z4', text: 'Meiosis berlangsung saat kondisi lingkungan membaik menghasilkan spora haploid', ploidy: 'n' },
        { id: 'z5', text: 'Tangkai sporangium tumbuh dan melepaskan spora ke substrat baru', ploidy: 'n' },
      ],
    },
  ],
  hard: [
    {
      title: 'Daur Lengkap Basidiomycota (Jamur Tudung)',
      summary: 'Miselium dikariotik (n+n) dominan membentuk tubuh buah basidiokarp, lalu di basidium terjadi kariogami (2n) dan meiosis menghasilkan 4 basidiospora (n).',
      stages: [
        { id: 'b1', text: 'Hifa primer (+) dan (−) yang berasal dari basidiospora bertemu', ploidy: 'n' },
        { id: 'b2', text: 'Plasmogami menghasilkan miselium sekunder dikariotik dominan', ploidy: 'n+n' },
        { id: 'b3', text: 'Miselium dikariotik memadat membentuk tubuh buah (basidiokarp) dan basidia', ploidy: 'n+n' },
        { id: 'b4', text: 'Kariogami di dalam sel basidium meleburkan pasangan inti menjadi zigot', ploidy: '2n' },
        { id: 'b5', text: 'Meiosis membentuk 4 basidiospora haploid di ujung sterigma', ploidy: 'n' },
        { id: 'b6', text: 'Basidiospora tersebar dari bilah tudung dan berkecambah menjadi hifa primer', ploidy: 'n' },
      ],
    },
    {
      title: 'Daur Lengkap Ascomycota (Pembentukan Askokarp)',
      summary: 'Pada Ascomycota, hifa askogenik dikariotik (n+n) membentuk askus tempat kariogami (2n), meiosis (n), dan mitosis membentuk 8 askospora.',
      stages: [
        { id: 'c1', text: 'Anteridium (+) dan askogonium (−) dari hifa haploid saling bersentuhan', ploidy: 'n' },
        { id: 'c2', text: 'Plasmogami memindahkan inti melalui trikogin membentuk hifa askogenik', ploidy: 'n+n' },
        { id: 'c3', text: 'Pembentukan tubuh buah askokarp yang berisi jajaran sel askus muda', ploidy: 'n+n' },
        { id: 'c4', text: 'Kariogami di dalam sel ujung askus membentuk satu inti zigot diploid', ploidy: '2n' },
        { id: 'c5', text: 'Meiosis diikuti satu kali mitosis membentuk 8 askospora di dalam askus', ploidy: 'n' },
        { id: 'c6', text: 'Askus pecah melepaskan askospora untuk berkecambah menjadi miselium baru', ploidy: 'n' },
      ],
    },
  ],
};

export function mountFungiLifeCycleGame(hostEl, onInteract) {
  let difficulty = 'medium';
  let rounds = [];
  let roundIdx = 0;
  let userOrder = [];
  let userPloidies = {}; // stage.id -> 'n' | 'n+n' | '2n'
  let checked = false;
  let totalScore = 0;
  let totalChecks = 0;
  let totalCorrect = 0;
  let finished = false;

  function setupCurrentRound() {
    const r = rounds[roundIdx];
    userOrder = shuffleArray(r.stages);
    // Pastikan urutan awal tidak kebetulan sama persis dengan kunci
    if (
      userOrder.length > 1 &&
      userOrder.every((st, i) => st.id === r.stages[i].id)
    ) {
      [userOrder[0], userOrder[1]] = [userOrder[1], userOrder[0]];
    }
    userPloidies = {};
    for (const st of r.stages) {
      userPloidies[st.id] = difficulty === 'easy' ? st.ploidy : 'n';
    }
    checked = false;
  }

  function startGame() {
    rounds = shuffleArray(LIFECYCLE_ROUNDS[difficulty] || LIFECYCLE_ROUNDS.medium);
    roundIdx = 0;
    totalScore = 0;
    totalChecks = 0;
    totalCorrect = 0;
    finished = false;
    setupCurrentRound();
    render();
  }

  function moveStage(idx, delta) {
    if (checked) return;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= userOrder.length) return;
    onInteract();
    const copy = [...userOrder];
    const [item] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, item);
    userOrder = copy;
    render();
  }

  function evaluateRound() {
    if (checked) return;
    onInteract();
    checked = true;
    const current = rounds[roundIdx];
    let roundCorrect = 0;
    const roundTotal = current.stages.length * 2;
    current.stages.forEach((expected, idx) => {
      if (userOrder[idx]?.id === expected.id) roundCorrect += 1;
      if (userPloidies[expected.id] === expected.ploidy) roundCorrect += 1;
    });
    totalCorrect += roundCorrect;
    totalChecks += roundTotal;
    const mult = difficulty === 'hard' ? 25 : difficulty === 'medium' ? 20 : 15;
    totalScore += roundCorrect * mult;
    render();
  }

  function nextRound() {
    roundIdx += 1;
    if (roundIdx >= rounds.length) {
      finished = true;
      const accuracy = Math.round((totalCorrect / Math.max(1, totalChecks)) * 100);
      addGamificationEvent({
        type: 'game_complete',
        gameId: 'bio_lifecycle',
        gameTitle: 'Fungi Life Cycle Puzzle',
        score: totalScore,
        accuracy,
        extra: { difficulty },
      });
      render();
      return;
    }
    setupCurrentRound();
    render();
  }

  function render() {
    if (finished) {
      const accuracy = Math.round((totalCorrect / Math.max(1, totalChecks)) * 100);
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Puzzle Daur Hidup Selesai</p>
              <h3 style="font-size:19px;font-weight:700;">Hasil Fungi Life Cycle Puzzle</h3>
              <p style="margin-top:3px;font-size:13px;color:var(--text-secondary);">
                ${accuracy >= 80 ? 'Sangat tepat! Kamu memahami pergeseran ploidi (n → n+n → 2n → n) di sepanjang daur hidup fungi.' : 'Bagus! Ingat kembali urutan Plasmogami (n+n), Kariogami (2n), lalu Meiosis (n).'}
              </p>
            </div>
            <button type="button" id="bio-g3-replay" class="btn btn-sm" style="background:#059669;color:#fff;">
              ${iconHtml('RotateCcw', 14)}
              <span>Main Lagi</span>
            </button>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Total Skor</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${totalScore}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Ketepatan</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${accuracy}% (${totalCorrect}/${totalChecks})</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Siklus Selesai</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${rounds.length}/${rounds.length}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Tingkat</span>
              <p style="font-size:13px;font-weight:700;text-transform:capitalize;margin-top:4px;">${escapeHtml(difficulty)}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#bio-g3-replay')?.addEventListener('click', startGame);
      return;
    }

    const current = rounds[roundIdx];
    const orderCorrectCount = checked
      ? current.stages.filter((st, idx) => userOrder[idx]?.id === st.id).length
      : 0;
    const ploidyCorrectCount = checked
      ? current.stages.filter((st) => userPloidies[st.id] === st.ploidy).length
      : 0;

    hostEl.innerHTML = `
      <div class="subcard" style="padding:18px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Game 3 Biologi · Susun Siklus &amp; Ploidi</p>
            <h3 style="font-size:17px;font-weight:700;">Fungi Life Cycle Puzzle</h3>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-secondary);">
              Urutkan fase daur hidup dari tahap #1 ke tahap terakhir menggunakan tombol panah, lalu pasangkan status ploidinya (<span class="font-mono">n</span>, <span class="font-mono">n+n</span>, atau <span class="font-mono">2n</span>).
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${['easy', 'medium', 'hard']
              .map(
                (d) => `<button type="button" data-bg3-diff="${d}" class="btn btn-secondary btn-sm ${
                  difficulty === d ? 'is-active' : ''
                }" style="text-transform:capitalize;">${d}</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-muted-input);border:1px solid var(--border-hairline);font-size:12.5px;">
          <strong>Siklus ${roundIdx + 1}/${rounds.length}: ${escapeHtml(current.title)}</strong>
          <span class="font-mono tabular-nums" style="font-weight:700;color:var(--emerald-text);">Skor: ${totalScore}</span>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          ${userOrder
            .map((st, idx) => {
              const expectedAtIdx = current.stages[idx];
              const orderOk = checked && st.id === expectedAtIdx.id;
              const ploidyOk = checked && userPloidies[st.id] === st.ploidy;
              const rowOk = orderOk && ploidyOk;
              return `
                <div class="subcard" style="padding:11px 13px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-color:${
                  checked ? (rowOk ? 'var(--emerald-border)' : 'var(--rose-border)') : 'var(--border-hairline)'
                };background:${
                  checked ? (rowOk ? 'var(--emerald-soft)' : 'var(--rose-soft)') : 'var(--bg-surface)'
                };">
                  <div style="flex:1;min-width:220px;">
                    <p class="font-mono" style="font-size:11px;font-weight:700;color:var(--emerald-text);">Tahap #${idx + 1}</p>
                    <p style="margin-top:2px;font-size:13px;font-weight:500;">${escapeHtml(st.text)}</p>
                    ${
                      checked && !orderOk
                        ? `<p style="margin-top:3px;font-size:11.5px;color:var(--rose-text);">Urutan sebenarnya: Tahap #${current.stages.findIndex((x) => x.id === st.id) + 1}</p>`
                        : ''
                    }
                  </div>

                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                    <div class="segmented-control" style="min-width:148px;" aria-label="Pilih ploidi tahap ${idx + 1}">
                      ${['n', 'n+n', '2n']
                        .map(
                          (pl) => `
                        <button
                          type="button"
                          data-bg3-ploidy="${st.id}:${pl}"
                          class="segmented-btn font-mono ${userPloidies[st.id] === pl ? 'is-active' : ''}"
                          ${checked || difficulty === 'easy' ? 'disabled' : ''}
                          style="padding:5px 8px;"
                        >${pl}</button>
                      `
                        )
                        .join('')}
                    </div>

                    ${
                      !checked
                        ? `<div style="display:flex;gap:4px;">
                            <button type="button" data-bg3-move="${idx}:-1" class="btn-icon" style="width:34px;height:34px;" ${idx === 0 ? 'disabled' : ''} aria-label="Naikkan tahap">${iconHtml('ChevronUp', 15)}</button>
                            <button type="button" data-bg3-move="${idx}:1" class="btn-icon" style="width:34px;height:34px;" ${idx === userOrder.length - 1 ? 'disabled' : ''} aria-label="Turunkan tahap">${iconHtml('ChevronDown', 15)}</button>
                          </div>`
                        : `<span class="font-mono" style="font-size:11.5px;font-weight:700;color:${ploidyOk ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                            Ploidi: ${st.ploidy}
                          </span>`
                    }
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        ${
          checked
            ? `
          <div class="quiz-feedback ${
            orderCorrectCount === current.stages.length && ploidyCorrectCount === current.stages.length ? 'is-correct' : 'is-wrong'
          }" style="margin-top:0;">
            <p style="font-weight:700;">
              Urutan benar: ${orderCorrectCount}/${current.stages.length} · Ploidi benar: ${ploidyCorrectCount}/${current.stages.length}
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">Pembahasan: ${escapeHtml(current.summary)}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="bio-g3-next" class="btn btn-sm" style="background:#059669;color:#fff;">
              <span>${roundIdx + 1 < rounds.length ? 'Siklus Berikutnya' : 'Lihat Hasil Akhir'}</span>
              ${iconHtml('ArrowRight', 14)}
            </button>
          </div>
        `
            : `<div style="display:flex;justify-content:flex-end;">
                <button type="button" id="bio-g3-submit" class="btn btn-sm" style="background:#059669;color:#fff;">
                  ${iconHtml('CheckCircle2', 14)}
                  <span>Periksa Susunan Daur Hidup</span>
                </button>
              </div>`
        }
      </div>
    `;

    hostEl.querySelectorAll('[data-bg3-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-bg3-diff');
        if (next && next !== difficulty) {
          difficulty = next;
          startGame();
        }
      });
    });

    hostEl.querySelectorAll('[data-bg3-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [idxStr, deltaStr] = btn.getAttribute('data-bg3-move').split(':');
        moveStage(Number(idxStr), Number(deltaStr));
      });
    });

    hostEl.querySelectorAll('[data-bg3-ploidy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (checked || difficulty === 'easy') return;
        const [stId, pl] = btn.getAttribute('data-bg3-ploidy').split(':');
        userPloidies[stId] = pl;
        onInteract();
        render();
      });
    });

    hostEl.querySelector('#bio-g3-submit')?.addEventListener('click', evaluateRound);
    hostEl.querySelector('#bio-g3-next')?.addEventListener('click', nextRound);
  }

  startGame();
  return () => {};
}
