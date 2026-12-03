import { addGamificationEvent } from './gamification.js';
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
// 7. SCIENCE CARD BATTLE — Educational Strategy Card Duel vs AI
// =====================================================================
const SCIENCE_CARDS_DECK = [
  {
    id: 'chem_na',
    name: 'Natrium (Na)',
    discipline: 'Kimia',
    categoryBadge: 'Logam Alkali · Z=11',
    trait: 'Reaktif',
    power: 72,
    stability: 48,
    complexity: 55,
    accent: '#d97706',
    fact: 'Melepas 1 elektron valensi membentuk Na⁺; bereaksi eksotermik dengan air.',
  },
  {
    id: 'chem_ne',
    name: 'Neon (Ne)',
    discipline: 'Kimia',
    categoryBadge: 'Gas Mulia · Z=10',
    trait: 'Stabil Oktet',
    power: 52,
    stability: 96,
    complexity: 45,
    accent: '#0891b2',
    fact: 'Konfigurasi kulit penuh 2·8 membuat gas mulia hampir tak pernah bereaksi.',
  },
  {
    id: 'chem_c',
    name: 'Karbon (C)',
    discipline: 'Kimia',
    categoryBadge: 'Nonlogam · Z=6',
    trait: 'Ikatan Kovalen',
    power: 68,
    stability: 84,
    complexity: 88,
    accent: '#059669',
    fact: 'Empat elektron valensi mampu merangkai ikatan kovalen panjang & intan keras.',
  },
  {
    id: 'chem_fe',
    name: 'Besi (Fe)',
    discipline: 'Kimia',
    categoryBadge: 'Logam Transisi · Z=26',
    trait: 'Konduktif',
    power: 79,
    stability: 78,
    complexity: 70,
    accent: '#d97706',
    fact: 'Logam transisi feromagnetik dengan bilangan oksidasi +2 dan +3.',
  },
  {
    id: 'bio_rhizopus',
    name: 'Rhizopus oryzae',
    discipline: 'Biologi',
    categoryBadge: 'Fungi · Zygomycota',
    trait: 'Saproba',
    power: 64,
    stability: 72,
    complexity: 76,
    accent: '#059669',
    fact: 'Hifa senositik tak bersekat dan menghasilkan zigospora; berperan membuat tempe.',
  },
  {
    id: 'bio_sacc',
    name: 'Saccharomyces',
    discipline: 'Biologi',
    categoryBadge: 'Fungi · Ascomycota',
    trait: 'Fermentasi',
    power: 69,
    stability: 80,
    complexity: 65,
    accent: '#059669',
    fact: 'Ragi uniseluler penghasil askospora yang mengubah glukosa menjadi etanol & CO₂.',
  },
  {
    id: 'bio_agaricus',
    name: 'Agaricus bisporus',
    discipline: 'Biologi',
    categoryBadge: 'Fungi · Basidiomycota',
    trait: 'Kitosan & Kitin',
    power: 74,
    stability: 75,
    complexity: 74,
    accent: '#059669',
    fact: 'Memiliki tubuh buah (basidiokarp) berbilah lamela penghasil basidiospora.',
  },
  {
    id: 'phy_glbb',
    name: 'Percepatan GLBB',
    discipline: 'Fisika',
    categoryBadge: 'Kinematika · a ≠ 0',
    trait: 'Dinamis',
    power: 85,
    stability: 58,
    complexity: 79,
    accent: '#2563eb',
    fact: 'Kecepatan berubah linear tiap detik: v = v₀ + at dan s = v₀t + ½at².',
  },
  {
    id: 'phy_glb',
    name: 'Gerak Lurus Beraturan',
    discipline: 'Fisika',
    categoryBadge: 'Kinematika · v Konstan',
    trait: 'Konstan',
    power: 60,
    stability: 92,
    complexity: 50,
    accent: '#2563eb',
    fact: 'Percepatan nol (a = 0) menghasilkan grafik s-t berupa garis lurus miring stabil.',
  },
  {
    id: 'phy_inersia',
    name: 'Hukum Inersia',
    discipline: 'Fisika',
    categoryBadge: 'Mekanika · ΣF = 0',
    trait: 'Konstan',
    power: 67,
    stability: 90,
    complexity: 62,
    accent: '#2563eb',
    fact: 'Benda cenderung mempertahankan keadaan diam atau GLB bila resultan gaya nol.',
  },
  {
    id: 'math_parabola',
    name: 'Kurva Parabola',
    discipline: 'Matematika',
    categoryBadge: 'Aljabar · y = ax²+bx+c',
    trait: 'Simetris',
    power: 78,
    stability: 70,
    complexity: 86,
    accent: '#e11d48',
    fact: 'Nilai a menentukan arah bukaan kurva dan sumbu simetri x = -b/(2a).',
  },
  {
    id: 'math_disc',
    name: 'Diskriminan (D)',
    discipline: 'Matematika',
    categoryBadge: 'Aljabar · b² − 4ac',
    trait: 'Analitis',
    power: 76,
    stability: 74,
    complexity: 92,
    accent: '#e11d48',
    fact: 'Menentukan sifat akar real: D > 0 (2 akar), D = 0 (kembar), D < 0 (imajiner).',
  },
];

const ARENA_CONDITIONS = [
  {
    title: 'Reaktor Termokimia Aktif',
    desc: 'Atribut Power menjadi penentu utama (+18 bonus untuk kartu Kimia).',
    statKey: 'power',
    bonusDisciplines: ['Kimia'],
    bonusAmt: 18,
  },
  {
    title: 'Zona Keseimbangan Ekosistem',
    desc: 'Atribut Stabilitas diuji (+18 bonus untuk kartu Biologi atau sifat Konstan/Oktet).',
    statKey: 'stability',
    bonusDisciplines: ['Biologi'],
    bonusAmt: 18,
  },
  {
    title: 'Simulasi Akselerasi Kinematika',
    desc: 'Atribut Power diuji (+18 bonus untuk kartu Fisika yang dinamis).',
    statKey: 'power',
    bonusDisciplines: ['Fisika'],
    bonusAmt: 18,
  },
  {
    title: 'Laboratorium Analisis Aljabar',
    desc: 'Atribut Kompleksitas diuji (+18 bonus untuk kartu Matematika & Kovalen).',
    statKey: 'complexity',
    bonusDisciplines: ['Matematika'],
    bonusAmt: 18,
  },
  {
    title: 'Medan Resonansi Lintas Sains',
    desc: 'Stabilitas + Kompleksitas digabung seimbang (tidak ada bonus mapel khusus).',
    statKey: 'balanced',
    bonusDisciplines: [],
    bonusAmt: 0,
  },
];

function computeCardEffectiveScore(card, cond) {
  let base = 0;
  if (cond.statKey === 'balanced') {
    base = Math.round((card.power + card.stability + card.complexity) / 3);
  } else {
    base = card[cond.statKey] || card.power;
  }
  const hasBonus = cond.bonusDisciplines.includes(card.discipline);
  return {
    total: base + (hasBonus ? cond.bonusAmt : 0),
    base,
    bonus: hasBonus ? cond.bonusAmt : 0,
  };
}

function renderScienceCardSvg(card) {
  const c = card.accent || '#2563eb';
  if (card.discipline === 'Kimia') {
    return `<svg viewBox="0 0 64 42" width="64" height="42" aria-hidden="true">
      <circle cx="32" cy="21" r="5" fill="${c}"/>
      <ellipse cx="32" cy="21" rx="22" ry="9" fill="none" stroke="${c}" stroke-width="1.8" opacity="0.7"/>
      <ellipse cx="32" cy="21" rx="9" ry="18" fill="none" stroke="${c}" stroke-width="1.8" opacity="0.5"/>
    </svg>`;
  }
  if (card.discipline === 'Biologi') {
    return `<svg viewBox="0 0 64 42" width="64" height="42" aria-hidden="true">
      <path d="M16 24 C16 10 48 10 48 24 Z" fill="${c}" opacity="0.85"/>
      <rect x="28" y="24" width="8" height="13" rx="3" fill="${c}" opacity="0.5"/>
      <circle cx="26" cy="17" r="2.2" fill="#fff"/>
      <circle cx="37" cy="16" r="1.8" fill="#fff"/>
    </svg>`;
  }
  if (card.discipline === 'Fisika') {
    return `<svg viewBox="0 0 64 42" width="64" height="42" aria-hidden="true">
      <path d="M8 32 Q26 28 54 10" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="52" cy="11" r="4" fill="${c}"/>
      <line x1="8" y1="34" x2="56" y2="34" stroke="currentColor" stroke-width="1.5" opacity="0.35"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 64 42" width="64" height="42" aria-hidden="true">
    <path d="M12 10 Q32 42 52 10" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="32" y1="6" x2="32" y2="36" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.45"/>
    <circle cx="32" cy="26" r="3" fill="${c}"/>
  </svg>`;
}

export function mountScienceCardBattleGame(hostEl, onInteract) {
  let difficulty = 'easy';
  let status = 'idle'; // 'idle' | 'playing' | 'won' | 'lost'
  let playerHp = 100;
  let aiHp = 100;
  let roundNum = 1;
  const MAX_ROUNDS = 5;
  let playerHand = [];
  let aiHand = [];
  let deckPool = [];
  let arenaCond = ARENA_CONDITIONS[0];
  let roundState = 'pick'; // 'pick' | 'resolving' | 'resolved'
  let lastClash = null;
  let roundsWon = 0;
  let totalScore = 0;
  let aiRevealTimer = null;

  function clearTimers() {
    if (aiRevealTimer) {
      window.clearTimeout(aiRevealTimer);
      aiRevealTimer = null;
    }
  }

  function drawCards(count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      if (deckPool.length === 0) {
        deckPool = shuffleArray(SCIENCE_CARDS_DECK);
      }
      out.push(deckPool.pop());
    }
    return out;
  }

  function startMatch() {
    clearTimers();
    deckPool = shuffleArray([...SCIENCE_CARDS_DECK, ...SCIENCE_CARDS_DECK]);
    playerHand = drawCards(4);
    aiHand = drawCards(4);
    playerHp = 100;
    aiHp = 100;
    roundNum = 1;
    roundsWon = 0;
    totalScore = 0;
    arenaCond = ARENA_CONDITIONS[Math.floor(Math.random() * ARENA_CONDITIONS.length)];
    roundState = 'pick';
    lastClash = null;
    status = 'playing';
    render();
  }

  function pickAiCard() {
    if (difficulty === 'easy') {
      return aiHand[Math.floor(Math.random() * aiHand.length)];
    }
    const sorted = [...aiHand].sort(
      (a, b) => computeCardEffectiveScore(b, arenaCond).total - computeCardEffectiveScore(a, arenaCond).total
    );
    if (difficulty === 'hard') return sorted[0];
    return Math.random() < 0.65 ? sorted[0] : sorted[Math.min(1, sorted.length - 1)];
  }

  function playPlayerCard(handIdx) {
    if (status !== 'playing' || roundState !== 'pick') return;
    const pCard = playerHand[handIdx];
    if (!pCard) return;
    onInteract();

    const aCard = pickAiCard();
    playerHand.splice(handIdx, 1);
    const aiIdx = aiHand.findIndex((c) => c.id === aCard.id);
    if (aiIdx !== -1) aiHand.splice(aiIdx, 1);

    const pCalc = computeCardEffectiveScore(pCard, arenaCond);
    const aCalc = computeCardEffectiveScore(aCard, arenaCond);
    const diff = pCalc.total - aCalc.total;

    let outcome = 'draw';
    let dmg = 0;
    if (diff > 0) {
      outcome = 'win';
      roundsWon += 1;
      dmg = Math.max(16, Math.min(36, 15 + Math.round(diff * 0.7)));
      aiHp = Math.max(0, aiHp - dmg);
      totalScore += 60 + diff * 2;
    } else if (diff < 0) {
      outcome = 'lose';
      dmg = Math.max(14, Math.min(34, 14 + Math.round(Math.abs(diff) * 0.7)));
      playerHp = Math.max(0, playerHp - dmg);
    } else {
      aiHp = Math.max(0, aiHp - 8);
      playerHp = Math.max(0, playerHp - 8);
      totalScore += 25;
    }

    lastClash = { pCard, aCard, pCalc, aCalc, outcome, dmg, cond: arenaCond };
    roundState = 'resolving';
    render();

    clearTimers();
    aiRevealTimer = window.setTimeout(() => {
      roundState = 'resolved';
      if (playerHp <= 0 || aiHp <= 0 || roundNum >= MAX_ROUNDS) {
        const won = aiHp <= 0 || (playerHp > 0 && aiHp > 0 && playerHp >= aiHp);
        status = won ? 'won' : 'lost';
        if (won) totalScore += playerHp + 80;
        const accuracy = Math.min(100, Math.round((roundsWon / roundNum) * 100));
        addGamificationEvent({
          type: 'game_complete',
          gameId: 'science_battle',
          gameTitle: 'Science Card Battle',
          score: totalScore,
          accuracy,
          extra: { difficulty, won, bestCombo: roundsWon },
        });
      }
      render();
    }, 480);
  }

  function nextRound() {
    if (status !== 'playing') return;
    roundNum += 1;
    playerHand.push(...drawCards(4 - playerHand.length));
    aiHand.push(...drawCards(4 - aiHand.length));
    arenaCond = ARENA_CONDITIONS[Math.floor(Math.random() * ARENA_CONDITIONS.length)];
    roundState = 'pick';
    render();
  }

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">Educational Strategy Card Game · Duel Taktis vs AI</p>
            <h3 style="font-size:18px;font-weight:700;">Science Card Battle</h3>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Kelola 4 kartu sains (Unsur Kimia, Fungi Biologi, Konsep Fisika, Rumus Matematika) dengan atribut <strong>Power</strong>, <strong>Stabilitas</strong>, dan <strong>Kompleksitas</strong>.
            Baca <strong>Kondisi Arena</strong> tiap ronde untuk memicu bonus disiplin ilmu dan tumbangkan HP lawan AI dalam maksimal 5 ronde!
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${[
              { id: 'easy', label: 'Easy (AI Acak)' },
              { id: 'medium', label: 'Medium (AI Taktis)' },
              { id: 'hard', label: 'Hard (AI Optimal)' },
            ]
              .map(
                (d) => `
              <button type="button" data-scb-diff="${d.id}" class="btn btn-secondary btn-sm ${
                  difficulty === d.id ? 'is-active' : ''
                }">${d.label}</button>
            `
              )
              .join('')}
          </div>
          <div>
            <button type="button" id="scb-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Mulai Pertarungan Kartu</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-scb-diff]').forEach((b) =>
        b.addEventListener('click', () => {
          difficulty = b.getAttribute('data-scb-diff');
          render();
        })
      );
      hostEl.querySelector('#scb-start-btn')?.addEventListener('click', () => {
        onInteract();
        startMatch();
      });
      return;
    }

    const statLabelMap = {
      power: 'Power',
      stability: 'Stabilitas',
      complexity: 'Kompleksitas',
      balanced: 'Rata-rata Semua Atribut',
    };

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--amber-text);">
              Science Card Battle · Ronde ${Math.min(roundNum, MAX_ROUNDS)}/${MAX_ROUNDS} · ${difficulty.toUpperCase()}
            </p>
            <h3 style="font-size:16.5px;font-weight:700;">Arena: ${escapeHtml(arenaCond.title)}</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span class="font-mono tabular-nums" style="font-size:12.5px;font-weight:700;color:var(--amber-text);">Skor: ${totalScore}</span>
            <button type="button" id="scb-mode-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
          </div>
        </div>

        <div class="scb-hp-grid">
          <div class="subcard" style="padding:10px 12px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:5px;">
              <span style="color:var(--emerald-text);">HP Kamu</span>
              <span class="font-mono tabular-nums">${playerHp}/100</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${playerHp}%;background-color:#059669;"></div>
            </div>
          </div>
          <div class="subcard" style="padding:10px 12px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:5px;">
              <span style="color:var(--rose-text);">HP Lawan (AI Lab)</span>
              <span class="font-mono tabular-nums">${aiHp}/100</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${aiHp}%;background-color:#e11d48;"></div>
            </div>
          </div>
        </div>

        <div class="subcard" style="padding:11px 14px;border-color:var(--cyan-border);background:var(--cyan-soft);">
          <p style="font-size:11.5px;font-weight:700;color:var(--cyan-text);">
            Kondisi Arena Ronde Ini · Fokus Atribut: ${escapeHtml(statLabelMap[arenaCond.statKey])}
          </p>
          <p style="font-size:12.5px;color:var(--text-primary);margin-top:2px;">${escapeHtml(arenaCond.desc)}</p>
        </div>

        ${
          lastClash
            ? `
          <div class="scb-clash-zone">
            <div class="scb-duel-mini ${lastClash.outcome === 'win' ? 'is-win' : lastClash.outcome === 'lose' ? 'is-lose' : ''}">
              <span style="font-size:10.5px;font-weight:700;color:var(--emerald-text);">Kartu Kamu</span>
              ${renderScienceCardSvg(lastClash.pCard)}
              <p style="font-size:13.5px;font-weight:700;">${escapeHtml(lastClash.pCard.name)}</p>
              <p class="font-mono tabular-nums" style="font-size:12px;font-weight:700;">
                Total: ${lastClash.pCalc.total} (${lastClash.pCalc.base}${lastClash.pCalc.bonus ? ` + ${lastClash.pCalc.bonus} bonus` : ''})
              </p>
              <p style="font-size:11px;color:var(--text-secondary);">${escapeHtml(lastClash.pCard.fact)}</p>
            </div>
            <div class="scb-vs-badge font-mono">
              ${roundState === 'resolving' ? '...' : 'VS'}
            </div>
            <div class="scb-duel-mini ${lastClash.outcome === 'lose' ? 'is-win' : lastClash.outcome === 'win' ? 'is-lose' : ''}">
              <span style="font-size:10.5px;font-weight:700;color:var(--rose-text);">Kartu AI</span>
              ${renderScienceCardSvg(lastClash.aCard)}
              <p style="font-size:13.5px;font-weight:700;">${escapeHtml(lastClash.aCard.name)}</p>
              <p class="font-mono tabular-nums" style="font-size:12px;font-weight:700;">
                Total: ${lastClash.aCalc.total} (${lastClash.aCalc.base}${lastClash.aCalc.bonus ? ` + ${lastClash.aCalc.bonus} bonus` : ''})
              </p>
              <p style="font-size:11px;color:var(--text-secondary);">${escapeHtml(lastClash.aCard.fact)}</p>
            </div>
          </div>
          ${
            roundState === 'resolved' && status === 'playing'
              ? `
            <div class="quiz-feedback ${lastClash.outcome === 'win' ? 'is-correct' : lastClash.outcome === 'lose' ? 'is-wrong' : 'is-correct'}" style="margin-top:0;">
              <p style="font-weight:700;">
                ${
                  lastClash.outcome === 'win'
                    ? `Menang Ronde! Kartu kamu unggul dan memberi ${lastClash.dmg} damage ke AI.`
                    : lastClash.outcome === 'lose'
                    ? `Kalah Ronde — Kartu AI lebih cocok di arena ini (-${lastClash.dmg} HP).`
                    : 'Seri! Kedua kartu memberikan 8 damage seimbang.'
                }
              </p>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" id="scb-next-btn" class="btn btn-primary btn-sm">
                <span>Lanjut ke Ronde ${roundNum + 1}</span>
                ${iconHtml('ArrowRight', 14)}
              </button>
            </div>
          `
              : ''
          }
        `
            : ''
        }

        ${
          status === 'won' || status === 'lost'
            ? `
          <div class="quiz-feedback ${status === 'won' ? 'is-correct' : 'is-wrong'}" style="margin-top:0;">
            <p style="font-weight:700;font-size:14px;">
              ${status === 'won' ? 'Kemenangan Taktis! Kamu Memenangkan Science Card Battle!' : 'Pertarungan Selesai — AI Unggul Kali Ini.'}
            </p>
            <p style="margin-top:4px;color:var(--text-secondary);">
              Ronde dimenangkan: <strong>${roundsWon}/${roundNum}</strong> · Sisa HP: <strong>${playerHp}</strong> · Skor Akhir: <strong>${totalScore} pts</strong>.
            </p>
          </div>
          <div>
            <button type="button" id="scb-replay-btn" class="btn btn-primary btn-sm">
              ${iconHtml('RotateCcw', 14)}
              <span>Duel Ulang</span>
            </button>
          </div>
        `
            : roundState === 'pick'
            ? `
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">
              Pilih 1 Kartu dari Tanganmu untuk Melawan AI:
            </p>
            <div class="scb-hand-grid">
              ${playerHand
                .map((card, idx) => {
                  const est = computeCardEffectiveScore(card, arenaCond);
                  return `
                    <button type="button" class="scb-card-btn" data-scb-play="${idx}">
                      <div style="display:flex;justify-content:space-between;align-items:center;width:100%;gap:6px;">
                        <span style="font-size:10.5px;font-weight:700;color:${card.accent};">${escapeHtml(card.discipline)}</span>
                        <span class="font-mono" style="font-size:10.5px;font-weight:700;color:var(--emerald-text);">${
                          est.bonus > 0 ? `+${est.bonus} Arena` : escapeHtml(card.trait)
                        }</span>
                      </div>
                      <div style="margin:4px 0;">${renderScienceCardSvg(card)}</div>
                      <p style="font-size:13.5px;font-weight:700;text-align:center;">${escapeHtml(card.name)}</p>
                      <p style="font-size:10.5px;color:var(--text-muted);text-align:center;">${escapeHtml(card.categoryBadge)}</p>
                      <div class="scb-stats-row font-mono tabular-nums">
                        <span>PWR ${card.power}</span>
                        <span>STB ${card.stability}</span>
                        <span>KMP ${card.complexity}</span>
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;

    hostEl.querySelector('#scb-mode-btn')?.addEventListener('click', () => {
      clearTimers();
      status = 'idle';
      render();
    });
    hostEl.querySelector('#scb-next-btn')?.addEventListener('click', nextRound);
    hostEl.querySelector('#scb-replay-btn')?.addEventListener('click', startMatch);
    hostEl.querySelectorAll('[data-scb-play]').forEach((btn) => {
      btn.addEventListener('click', () => playPlayerCard(Number(btn.getAttribute('data-scb-play'))));
    });
  }

  render();
  return () => clearTimers();
}

// =====================================================================
// 8. ESCAPE THE LAB — 4-Room Virtual Laboratory Escape Adventure
// =====================================================================
const ESCAPE_ROOMS = [
  {
    id: 'room_bio',
    title: 'Ruang 1: Laboratorium Mikologi',
    subtitle: 'Identifikasi struktur fungi untuk membuka kunci brankas kultur.',
    intro: 'Pintu ruangan terkunci otomatis! Periksa tiga objek di meja laboratorium untuk menemukan kode 3 digit kunci biologis.',
    objects: [
      {
        id: 'obj_microscope',
        label: 'Mikroskop Cahaya',
        x: 68,
        y: 88,
        clue: 'Hasil pengamatan spesimen tempe (Rhizopus oryzae): memiliki hifa senositik (tidak bersekat) dan menghasilkan zigospora. Jumlah huruf nama divisinya (ZYGOMYCOTA) = 10 → digit pertama = jumlah divisi utama fungi klasik (4).',
      },
      {
        id: 'obj_petri',
        label: 'Cawan Petri Kultur',
        x: 190,
        y: 112,
        clue: 'Label sampel dinding sel: tersusun dari polisakarida KITIN (bukan selulosa). Pada fase dikariotik jamur Basidiomycota, tiap sel memiliki tepat (2) inti haploid (n + n). Digit kedua = 2.',
      },
      {
        id: 'obj_notebook',
        label: 'Catatan Peneliti',
        x: 312,
        y: 92,
        clue: 'Urutan reproduksi seksual jamur: 1. Plasmogami → 2. Kariogami → 3. Meiosis. Jumlah huruf kata H-I-F-A pada catatan adalah 4, namun kode terakhir adalah total fase seksual utama di atas = 3.',
      },
    ],
    puzzlePrompt: 'Masukkan kode 3 angka dari hasil investigasi: [Jumlah divisi fungi] [Jumlah inti pada fase dikariotik] [Jumlah tahapan seksual utama].',
    answer: '423',
    hintText: 'Digit 1 = 4 divisi fungi, Digit 2 = 2 inti (n+n), Digit 3 = 3 fase (Plasmogami–Kariogami–Meiosis).',
    explanation: 'Kode 423 merangkum 4 divisi utama fungi, status dikariotik 2 inti (n+n), dan 3 tahap reproduksi seksualnya.',
  },
  {
    id: 'room_phy',
    title: 'Ruang 2: Koridor Kinematika GLBB',
    subtitle: 'Kalibrasi jarak lintasan sensor gerak sebelum gerbang menutup.',
    intro: 'Sensor laser mengukur peluncuran kereta uji di koridor. Periksa instrumen lintasan untuk menghitung jarak tempuh sebagai kode gerbang!',
    objects: [
      {
        id: 'obj_track',
        label: 'Rel Udara & Kereta',
        x: 82,
        y: 108,
        clue: 'Kereta bergerak dari keadaan diam (kecepatan awal v₀ = 0 m/s) menempuh gerak lurus berubah beraturan (GLBB) selama tepat t = 4 sekon.',
      },
      {
        id: 'obj_accel',
        label: 'Panel Akselerometer',
        x: 204,
        y: 78,
        clue: 'Pembacaan percepatan konstan lintasan menunjukkan a = 3 m/s² secara terus-menerus tanpa gaya gesek.',
      },
      {
        id: 'obj_formula',
        label: 'Papan Rumus SI',
        x: 320,
        y: 102,
        clue: 'Rumus jarak GLBB: s = v₀·t + ½·a·t². Hitung nilai jarak s (dalam meter) sebagai kode dua digit pintu keluar!',
      },
    ],
    puzzlePrompt: 'Berapakah jarak tempuh s (meter) kereta tersebut? (Ketik angka hasilnya untuk membuka gerbang sensor).',
    answer: '24',
    hintText: 'Dengan v₀ = 0, a = 3 m/s², dan t = 4 s: s = 0 + ½ × 3 × 4² = ½ × 3 × 16.',
    explanation: 's = 0 + ½ × 3 × (4)² = ½ × 48 = 24 meter.',
  },
  {
    id: 'room_chem',
    title: 'Ruang 3: Ruang Reaksi & Tabel Periodik',
    subtitle: 'Seimbangkan kode nomor atom unsur pembentuk garam dapur.',
    intro: 'Lemari asam terkunci oleh sistem identifikasi unsur kimia. Periksa sampel dan tabel periodik dinding untuk menyusun kode 4 digit.',
    objects: [
      {
        id: 'obj_beaker',
        label: 'Gelas Kimia Sampel',
        x: 78,
        y: 96,
        clue: 'Senyawa target adalah Natrium Klorida (NaCl) yang berikatan ionik. Kation Natrium (Na⁺) melepas 1 elektron valensi dari kulit ketiganya.',
      },
      {
        id: 'obj_ptable',
        label: 'Peta Periodik Dinding',
        x: 200,
        y: 74,
        clue: 'Pada Tabel Periodik: Natrium (Na) berada di Golongan IA Periode 3 dengan nomor atom Z = 11. Klorin (Cl) di Golongan VIIA Periode 3 dengan nomor atom Z = 17.',
      },
      {
        id: 'obj_bond',
        label: 'Terminal Ikatan Ion',
        x: 322,
        y: 106,
        clue: 'Format sandi terminal: gabungkan [Nomor Atom Na (2 digit)] diikuti [Nomor Atom Cl (2 digit)].',
      },
    ],
    puzzlePrompt: 'Masukkan 4 digit gabungan Nomor Atom Natrium (Na) dan Klorin (Cl) tanpa spasi.',
    answer: '1117',
    hintText: 'Natrium memiliki Z = 11 dan Klorin memiliki Z = 17 → gabungkan menjadi 1117.',
    explanation: 'Na (Z=11, konfigurasi 2·8·1) menyerahkan 1 elektron ke Cl (Z=17, 2·8·7) membentuk senyawa ionik stabil NaCl.',
  },
  {
    id: 'room_math',
    title: 'Ruang 4: Brankas Algoritma & Kuadrat',
    subtitle: 'Pecahkan kode akhir persamaan kuadrat & biner untuk keluar dari lab!',
    intro: 'Pintu keluar utama hanya satu langkah lagi. Gabungkan hasil analisis grafik kuadrat dan konversi biner di terminal terakhir.',
    objects: [
      {
        id: 'obj_graph',
        label: 'Osiloskop Parabola',
        x: 76,
        y: 98,
        clue: 'Persamaan kuadrat pada layar: x² − 6x + 9 = 0. Karena diskriminan D = (−6)² − 4(1)(9) = 0, parabola memiliki satu akar kembar positif.',
      },
      {
        id: 'obj_cpu',
        label: 'Modul Biner CPU',
        x: 202,
        y: 84,
        clue: 'Lampu indikator 4-bit pada ALU menyala dengan pola: [1] [0] [1] [0]₂. Ubahlah bilangan biner 1010₂ ke nilai desimal.',
      },
      {
        id: 'obj_vault',
        label: 'Kunci Brankas Utama',
        x: 322,
        y: 100,
        clue: 'Sandi brankas keluar adalah: [Nilai akar x dari x²−6x+9=0] diikuti [Nilai desimal dari 1010₂].',
      },
    ],
    puzzlePrompt: 'Masukkan kode akhir 3 digit: [Akar persamaan x²−6x+9=0] + [Desimal dari 1010₂].',
    answer: '310',
    hintText: '(x − 3)² = 0 → akar x = 3. Sementara 1010₂ = 8 + 0 + 2 + 0 = 10. Gabungkan 3 dan 10.',
    explanation: 'Akar kembar dari (x − 3)² = 0 adalah 3, dan 1010₂ bernilai 10₁₀ → kode brankas akhir 310!',
  },
];

function renderEscapeRoomSvg(room, inspectedSet) {
  return `
    <svg viewBox="0 0 400 165" class="etl-room-svg" role="img" aria-label="Peta interaktif ${escapeHtml(room.title)}">
      <rect x="0" y="0" width="400" height="165" rx="12" fill="var(--bg-muted-input)"/>
      <line x1="0" y1="126" x2="400" y2="126" stroke="var(--border-strong)" stroke-width="1.5"/>
      <rect x="26" y="18" width="348" height="92" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" stroke-width="1"/>
      <rect x="44" y="122" width="312" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
      ${room.objects
        .map((obj, idx) => {
          const seen = inspectedSet.has(obj.id);
          const color = seen ? '#059669' : '#2563eb';
          return `
            <g class="etl-hotspot" data-etl-obj="${obj.id}" role="button" tabindex="0" aria-label="Periksa ${escapeHtml(obj.label)}" style="cursor:pointer;">
              <circle cx="${obj.x}" cy="${obj.y}" r="22" fill="${color}" fill-opacity="${seen ? '0.18' : '0.13'}" stroke="${color}" stroke-width="2"/>
              <text x="${obj.x}" y="${obj.y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${seen ? '✓' : idx + 1}</text>
              <text x="${obj.x}" y="${obj.y + 34}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">${escapeHtml(obj.label)}</text>
            </g>
          `;
        })
        .join('')}
    </svg>
  `;
}

export function mountEscapeLabGame(hostEl, onInteract) {
  let difficulty = 'easy';
  let status = 'idle'; // 'idle' | 'playing' | 'won' | 'lost'
  let roomIdx = 0;
  let inspectedSet = new Set();
  let activeClue = null;
  let codeInput = '';
  let attemptsLeft = 4;
  let hintsLeft = 3;
  let hintRevealed = false;
  let timeLeft = 360;
  let timerId = null;
  let feedbackMsg = null;
  let wrongTriesTotal = 0;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startAdventure() {
    roomIdx = 0;
    inspectedSet = new Set();
    activeClue = null;
    codeInput = '';
    wrongTriesTotal = 0;
    hintRevealed = false;
    feedbackMsg = null;
    attemptsLeft = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 4 : 3;
    hintsLeft = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 2 : 1;
    timeLeft = difficulty === 'easy' ? 360 : difficulty === 'medium' ? 270 : 180;
    status = 'playing';
    render();

    stopTimer();
    timerId = window.setInterval(() => {
      timeLeft -= 1;
      const tEl = hostEl.querySelector('#etl-timer');
      if (tEl) {
        const mm = String(Math.floor(Math.max(0, timeLeft) / 60)).padStart(2, '0');
        const ss = String(Math.max(0, timeLeft) % 60).padStart(2, '0');
        tEl.textContent = `${mm}:${ss}`;
        tEl.style.color = timeLeft <= 30 ? 'var(--rose-text)' : 'var(--cyan-text)';
      }
      if (timeLeft <= 0 && status === 'playing') {
        stopTimer();
        status = 'lost';
        const acc = Math.round((roomIdx / ESCAPE_ROOMS.length) * 100);
        addGamificationEvent({
          type: 'game_complete',
          gameId: 'escape_lab',
          gameTitle: 'Escape the Lab',
          score: roomIdx * 75,
          accuracy: acc,
          extra: { difficulty, escaped: false, level: roomIdx + 1 },
        });
        render();
      }
    }, 1000);
  }

  function inspectObject(objId) {
    if (status !== 'playing') return;
    const room = ESCAPE_ROOMS[roomIdx];
    const obj = room.objects.find((o) => o.id === objId);
    if (!obj) return;
    onInteract();
    inspectedSet.add(obj.id);
    activeClue = obj;
    feedbackMsg = null;
    render();
  }

  function useHint() {
    if (status !== 'playing' || hintRevealed || hintsLeft <= 0) return;
    onInteract();
    hintsLeft -= 1;
    hintRevealed = true;
    render();
  }

  function submitCode() {
    if (status !== 'playing') return;
    const room = ESCAPE_ROOMS[roomIdx];
    const clean = codeInput.trim();
    if (!clean) {
      feedbackMsg = { ok: false, text: 'Ketik angka sandi terlebih dahulu pada keypad.' };
      render();
      return;
    }
    onInteract();

    if (clean === room.answer) {
      feedbackMsg = {
        ok: true,
        text: `Kunci Terbuka! ${room.explanation}`,
      };
      if (roomIdx + 1 >= ESCAPE_ROOMS.length) {
        stopTimer();
        status = 'won';
        const diffMult = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.25 : 1;
        const score = Math.round((320 + timeLeft + attemptsLeft * 25 - wrongTriesTotal * 15) * diffMult);
        const accuracy = Math.max(55, Math.min(100, Math.round((4 / (4 + wrongTriesTotal)) * 100)));
        addGamificationEvent({
          type: 'game_complete',
          gameId: 'escape_lab',
          gameTitle: 'Escape the Lab',
          score,
          accuracy,
          extra: { difficulty, escaped: true, level: ESCAPE_ROOMS.length },
        });
        render();
        return;
      }
      roomIdx += 1;
      inspectedSet = new Set();
      activeClue = null;
      codeInput = '';
      hintRevealed = false;
      render();
    } else {
      attemptsLeft -= 1;
      wrongTriesTotal += 1;
      codeInput = '';
      feedbackMsg = {
        ok: false,
        text: `Sandi "${clean}" salah! Periksa kembali petunjuk objek di ruangan.`,
      };
      if (attemptsLeft <= 0) {
        stopTimer();
        status = 'lost';
        const acc = Math.round((roomIdx / ESCAPE_ROOMS.length) * 100);
        addGamificationEvent({
          type: 'game_complete',
          gameId: 'escape_lab',
          gameTitle: 'Escape the Lab',
          score: roomIdx * 75,
          accuracy: acc,
          extra: { difficulty, escaped: false, level: roomIdx + 1 },
        });
      }
      render();
    }
  }

  function render() {
    if (status === 'idle') {
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">Adventure Puzzle · 4 Ruangan Laboratorium Virtual</p>
            <h3 style="font-size:18px;font-weight:700;">Escape the Lab</h3>
          </div>
          <p style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
            Kamu terjebak di dalam kompleks laboratorium sains! Klik instrumen dan catatan di setiap ruangan (Biologi, Fisika, Kimia, Matematika/Informatika) untuk menemukan petunjuk ilmiah dan memasukkan kode pembuka pintu keluar sebelum waktu dan percobaan kunci habis.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${[
              { id: 'easy', label: 'Easy (6 mnt · 5 percobaan · 3 petunjuk)' },
              { id: 'medium', label: 'Medium (4,5 mnt · 4 percobaan · 2 petunjuk)' },
              { id: 'hard', label: 'Hard (3 mnt · 3 percobaan · 1 petunjuk)' },
            ]
              .map(
                (d) => `
              <button type="button" data-etl-diff="${d.id}" class="btn btn-secondary btn-sm ${
                  difficulty === d.id ? 'is-active' : ''
                }">${d.label}</button>
            `
              )
              .join('')}
          </div>
          <div>
            <button type="button" id="etl-start-btn" class="btn btn-primary">
              ${iconHtml('Play', 15)}
              <span>Masuk ke Laboratorium</span>
            </button>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-etl-diff]').forEach((b) =>
        b.addEventListener('click', () => {
          difficulty = b.getAttribute('data-etl-diff');
          render();
        })
      );
      hostEl.querySelector('#etl-start-btn')?.addEventListener('click', () => {
        onInteract();
        startAdventure();
      });
      return;
    }

    if (status === 'won' || status === 'lost') {
      const cleared = status === 'won' ? ESCAPE_ROOMS.length : roomIdx;
      const diffMult = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.25 : 1;
      const estScore =
        status === 'won'
          ? Math.round((320 + timeLeft + attemptsLeft * 25 - wrongTriesTotal * 15) * diffMult)
          : roomIdx * 75;
      hostEl.innerHTML = `
        <div class="subcard animate-enter" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <p style="font-size:12px;font-weight:700;color:${status === 'won' ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                ${status === 'won' ? 'Berhasil Keluar dari Laboratorium!' : 'Sistem Keamanan Mengunci Lab'}
              </p>
              <h3 style="font-size:19px;font-weight:700;">
                ${status === 'won' ? 'Selamat! Semua 4 Ruangan Berhasil Dipecahkan' : 'Misi Escape the Lab Berakhir'}
              </h3>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" id="etl-mode-btn" class="btn btn-secondary btn-sm">Ganti Tingkat</button>
              <button type="button" id="etl-replay-btn" class="btn btn-primary btn-sm">
                ${iconHtml('RotateCcw', 14)}
                <span>Main Lagi</span>
              </button>
            </div>
          </div>
          <div class="metrics-grid-4">
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Ruangan Terbuka</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--emerald-text);">${cleared}/4</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Skor Misi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--amber-text);">${estScore}</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Sisa Waktu</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;color:var(--cyan-text);">${timeLeft} dtk</p>
            </div>
            <div class="gamify-metric">
              <span style="font-size:11px;color:var(--text-muted);">Kesalahan Sandi</span>
              <p class="font-mono tabular-nums" style="font-size:18px;font-weight:700;">${wrongTriesTotal}</p>
            </div>
          </div>
        </div>
      `;
      hostEl.querySelector('#etl-replay-btn')?.addEventListener('click', startAdventure);
      hostEl.querySelector('#etl-mode-btn')?.addEventListener('click', () => {
        status = 'idle';
        render();
      });
      return;
    }

    const room = ESCAPE_ROOMS[roomIdx];
    const mm = String(Math.floor(Math.max(0, timeLeft) / 60)).padStart(2, '0');
    const ss = String(Math.max(0, timeLeft) % 60).padStart(2, '0');

    hostEl.innerHTML = `
      <div class="subcard animate-enter" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <p style="font-size:12px;font-weight:600;color:var(--emerald-text);">
              Escape the Lab · Progres Ruangan ${roomIdx + 1}/4 · ${difficulty.toUpperCase()}
            </p>
            <h3 style="font-size:16.5px;font-weight:700;">${escapeHtml(room.title)}</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <span id="etl-timer" class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--cyan-text);">${mm}:${ss}</span>
            <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--rose-text);">Percobaan: ${attemptsLeft}</span>
            <button type="button" id="etl-hint-btn" class="btn btn-secondary btn-sm" ${
              hintRevealed || hintsLeft <= 0 ? 'disabled' : ''
            }>Hint (${hintsLeft})</button>
            <button type="button" id="etl-exit-btn" class="btn btn-secondary btn-sm">Keluar</button>
          </div>
        </div>

        <div class="etl-progress-steps">
          ${ESCAPE_ROOMS.map(
            (r, i) => `
            <div class="etl-step ${i < roomIdx ? 'is-done' : i === roomIdx ? 'is-active' : ''}">
              <span class="font-mono" style="font-size:11px;font-weight:700;">R${i + 1}</span>
              <span style="font-size:11px;">${escapeHtml(r.title.replace(/^Ruang \d+: /, ''))}</span>
            </div>
          `
          ).join('')}
        </div>

        <p style="font-size:13px;color:var(--text-secondary);line-height:1.55;">${escapeHtml(room.intro)}</p>

        <div class="etl-workspace">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="subcard" style="padding:10px;">
              <p style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:6px;">
                Klik 3 objek di dalam ruangan (${inspectedSet.size}/3 diperiksa):
              </p>
              ${renderEscapeRoomSvg(room, inspectedSet)}
            </div>

            <div class="subcard" style="padding:12px 14px;min-height:84px;">
              ${
                activeClue
                  ? `
                <p style="font-size:11.5px;font-weight:700;color:var(--emerald-text);">Hasil Pemeriksaan: ${escapeHtml(activeClue.label)}</p>
                <p style="margin-top:4px;font-size:12.5px;line-height:1.55;color:var(--text-primary);">${escapeHtml(activeClue.clue)}</p>
              `
                  : `<p style="font-size:12.5px;color:var(--text-muted);">Pilih salah satu instrumen bernomor (1, 2, 3) di peta ruangan untuk membaca petunjuk ilmiahnya.</p>`
              }
            </div>
          </div>

          <div class="subcard" style="padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-size:11.5px;font-weight:700;color:var(--accent-blue-text);">Terminal Kunci Pintu</p>
              <p style="margin-top:4px;font-size:12.5px;line-height:1.5;color:var(--text-secondary);">${escapeHtml(room.puzzlePrompt)}</p>
            </div>

            <div class="etl-keypad-display font-mono tabular-nums" id="etl-code-disp">
              ${escapeHtml(codeInput || '---')}
            </div>

            <div class="etl-keypad">
              ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL']
                .map(
                  (k) => `
                <button type="button" data-etl-key="${k}" class="nr-key-btn font-mono ${
                    k === 'CLR' || k === 'DEL' ? 'is-fn' : ''
                  }">${k === 'DEL' ? '⌫' : k}</button>
              `
                )
                .join('')}
            </div>

            <button type="button" id="etl-unlock-btn" class="btn btn-primary" style="width:100%;">
              ${iconHtml('Shield', 15)}
              <span>Buka Kunci Pintu</span>
            </button>

            ${
              hintRevealed
                ? `<div class="quiz-feedback is-correct" style="margin-top:0;font-size:12px;"><strong>Petunjuk:</strong> ${escapeHtml(
                    room.hintText
                  )}</div>`
                : ''
            }
            ${
              feedbackMsg
                ? `<div class="quiz-feedback ${feedbackMsg.ok ? 'is-correct' : 'is-wrong'}" style="margin-top:0;font-size:12px;">${escapeHtml(
                    feedbackMsg.text
                  )}</div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    hostEl.querySelector('#etl-exit-btn')?.addEventListener('click', () => {
      stopTimer();
      status = 'idle';
      render();
    });
    hostEl.querySelector('#etl-hint-btn')?.addEventListener('click', useHint);
    hostEl.querySelector('#etl-unlock-btn')?.addEventListener('click', submitCode);

    hostEl.querySelectorAll('[data-etl-obj]').forEach((el) => {
      el.addEventListener('click', () => inspectObject(el.getAttribute('data-etl-obj')));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inspectObject(el.getAttribute('data-etl-obj'));
        }
      });
    });

    hostEl.querySelectorAll('[data-etl-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-etl-key');
        if (k === 'CLR') codeInput = '';
        else if (k === 'DEL') codeInput = codeInput.slice(0, -1);
        else if (codeInput.length < 6) codeInput += k;
        const disp = hostEl.querySelector('#etl-code-disp');
        if (disp) disp.textContent = codeInput || '---';
      });
    });
  }

  render();
  return () => stopTimer();
}
