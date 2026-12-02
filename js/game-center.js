import {
  ACHIEVEMENTS,
  GAME_CATALOG,
  computeLevelInfo,
  getGameCenterSummary,
  loadGamification,
  subscribeGamification,
} from './gamification.js';
import {
  mountFungiClassificationGame,
  mountFungiLifeCycleGame,
  mountMushroomDetectiveGame,
} from './games-biology.js';
import {
  mountAtomicBattleGame,
  mountBondingPuzzleGame,
  mountPeriodicMasterGame,
} from './games-chemistry.js';
import {
  mountParabolaBuilderGame,
  mountQuadraticQuestGame,
  mountRootHunterGame,
} from './games-mathematics.js';
import {
  mountGraphDetectiveGame,
  mountMotionRacingGame,
  mountPhysicsSimulatorChallenge,
} from './games-physics.js';
import {
  mountBinaryBattleGame,
  mountComputerBuilderGame,
  mountConversionGame,
} from './informatics-games.js';
import { SUBJECT_MAP, escapeHtml, iconHtml, subjectIconHtml } from './shared.js';

export const GAME_MOUNT_MAP = {
  bio_classification: mountFungiClassificationGame,
  bio_detective: mountMushroomDetectiveGame,
  bio_lifecycle: mountFungiLifeCycleGame,
  phy_racing: mountMotionRacingGame,
  phy_simulator: mountPhysicsSimulatorChallenge,
  phy_graph: mountGraphDetectiveGame,
  chem_periodic: mountPeriodicMasterGame,
  chem_battle: mountAtomicBattleGame,
  chem_bonding: mountBondingPuzzleGame,
  math_quest: mountQuadraticQuestGame,
  math_parabola: mountParabolaBuilderGame,
  math_roots: mountRootHunterGame,
  conversion: mountConversionGame,
  battle: mountBinaryBattleGame,
  builder: mountComputerBuilderGame,
};

/**
 * Helper terpadu untuk menampilkan tab "Game Edukasi" di dalam halaman laboratorium tiap mata pelajaran.
 */
export function mountSubjectGameArena(hostEl, { subjectId, accentActiveClass = 'is-active', onInteract }) {
  const subjectGames = GAME_CATALOG.filter((g) => g.subjectId === subjectId);
  let activeGameId = subjectGames[0]?.id || null;
  let activeCleanup = null;

  function stopCurrentGame() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function mountSelectedGame() {
    stopCurrentGame();
    const stageEl = hostEl.querySelector('#subject-game-stage');
    if (!stageEl || !activeGameId) return;
    const mountFn = GAME_MOUNT_MAP[activeGameId];
    if (typeof mountFn === 'function') {
      activeCleanup = mountFn(stageEl, onInteract);
    }
  }

  function renderSelectorCards() {
    const gState = loadGamification();
    const selectorHost = hostEl.querySelector('#subject-game-selector');
    if (!selectorHost) return;

    selectorHost.innerHTML = subjectGames
      .map((gm, idx) => {
        const rec = gState.bestGameScores[gm.id] || { score: 0, accuracy: 0, plays: 0 };
        const isActive = gm.id === activeGameId;
        return `
          <button
            type="button"
            data-sub-game="${gm.id}"
            class="gc-mini-card ${isActive ? accentActiveClass : ''}"
          >
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
              <span class="font-mono accent-${subjectId}" style="font-size:11px;font-weight:700;">Game 0${idx + 1}</span>
              <span class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);">
                ${rec.plays > 0 ? `Terbaik: ${rec.score} pts (${rec.accuracy}%)` : 'Belum dimainkan'}
              </span>
            </div>
            <p style="margin-top:4px;font-size:14.5px;font-weight:700;color:var(--text-primary);text-align:left;">${escapeHtml(gm.title)}</p>
            <p style="margin-top:3px;font-size:12px;color:var(--text-secondary);text-align:left;line-height:1.45;">${escapeHtml(gm.mechanic)} · ${escapeHtml(gm.topic)}</p>
          </button>
        `;
      })
      .join('');

    selectorHost.querySelectorAll('[data-sub-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-sub-game');
        if (nextId && nextId !== activeGameId) {
          activeGameId = nextId;
          onInteract();
          renderSelectorCards();
          mountSelectedGame();
        }
      });
    });
  }

  const subject = SUBJECT_MAP[subjectId];
  hostEl.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:16px;" class="animate-enter">
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
          <div>
            <h2 style="font-size:17px;font-weight:700;">Game Edukasi ${escapeHtml(subject?.name || '')}</h2>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
              Pilih salah satu dari 3 game interaktif di bawah (tersedia tingkat Easy, Medium, dan Hard dengan sistem XP &amp; pembahasan langsung).
            </p>
          </div>
          <span class="font-mono" style="font-size:12px;font-weight:600;color:var(--text-secondary);">3 Mode Tantangan</span>
        </div>
        <div id="subject-game-selector" class="grid-3" style="gap:12px;"></div>
      </div>

      <div id="subject-game-stage"></div>
    </div>
  `;

  renderSelectorCards();
  mountSelectedGame();

  const unsubscribe = subscribeGamification(() => {
    renderSelectorCards();
  });

  return () => {
    unsubscribe();
    stopCurrentGame();
  };
}

/**
 * Halaman Utama GAME CENTER DIGIQUEST (15 Game dari 5 Mata Pelajaran)
 */
export function renderGameCenterView(rootEl, ctx) {
  let subjectFilter = 'all';
  let activeTab = 'arena'; // 'arena' | 'achievements'
  let activeGameId = null;
  let activeGameCleanup = null;

  function stopActiveGame() {
    if (typeof activeGameCleanup === 'function') {
      activeGameCleanup();
      activeGameCleanup = null;
    }
  }

  function renderHudHtml() {
    const g = loadGamification();
    const lvl = computeLevelInfo(g.xp);
    const summary = getGameCenterSummary(g);

    return `
      <div class="metrics-grid-4">
        <div class="gamify-metric">
          <span style="font-size:11px;color:var(--text-muted);">Level Pemain</span>
          <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--cyan-text);">Lvl ${lvl.level} · ${lvl.xp} XP</p>
          <p style="font-size:11px;color:var(--text-muted);">${escapeHtml(lvl.title)} (${lvl.percent}% ke Lvl ${lvl.level + 1})</p>
        </div>
        <div class="gamify-metric">
          <span style="font-size:11px;color:var(--text-muted);">Game Dijelajahi</span>
          <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--emerald-text);">${summary.playedGames}/${summary.totalGames} Game</p>
          <p style="font-size:11px;color:var(--text-muted);">${summary.subjectsCovered}/5 mata pelajaran aktif</p>
        </div>
        <div class="gamify-metric">
          <span style="font-size:11px;color:var(--text-muted);">Akumulasi Skor Terbaik</span>
          <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--amber-text);">${summary.totalBestScore} pts</p>
          <p style="font-size:11px;color:var(--text-muted);">${summary.totalPlays} total sesi dimainkan</p>
        </div>
        <div class="gamify-metric">
          <span style="font-size:11px;color:var(--text-muted);">Lencana Achievement</span>
          <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;">${g.unlockedAchievements.length}/${ACHIEVEMENTS.length}</p>
          <p style="font-size:11px;color:var(--text-muted);">Streak aktif ${g.streakDays} hari</p>
        </div>
      </div>
      <div style="margin-top:12px;">
        <div class="progress-track">
          <div class="progress-fill" style="width:${lvl.percent}%;background-color:#0891b2;"></div>
        </div>
      </div>
    `;
  }

  function renderCatalogCardsHtml() {
    const g = loadGamification();
    const filtered =
      subjectFilter === 'all'
        ? GAME_CATALOG
        : GAME_CATALOG.filter((item) => item.subjectId === subjectFilter);

    return filtered
      .map((gm) => {
        const sub = SUBJECT_MAP[gm.subjectId];
        const rec = g.bestGameScores[gm.id] || { score: 0, accuracy: 0, plays: 0, difficulty: 'easy' };
        const isCurrent = activeGameId === gm.id;
        return `
          <article class="card gc-game-card ${isCurrent ? 'is-running' : ''}">
            <div>
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <div class="subject-icon-box accent-box-${gm.subjectId}" style="width:38px;height:38px;">
                    ${subjectIconHtml(gm.subjectId, 18)}
                  </div>
                  <div style="min-width:0;">
                    <p class="accent-${gm.subjectId}" style="font-size:12px;font-weight:700;">${escapeHtml(gm.subjectName)} · ${escapeHtml(gm.mechanic)}</p>
                    <h3 style="font-size:16px;font-weight:700;line-height:1.25;">${escapeHtml(gm.title)}</h3>
                  </div>
                </div>
              </div>

              <p style="margin-top:10px;font-size:13px;line-height:1.55;color:var(--text-secondary);">
                ${escapeHtml(gm.description)}
              </p>
              <p style="margin-top:8px;font-size:11.5px;color:var(--text-muted);">
                Topik: <strong style="color:var(--text-primary);">${escapeHtml(gm.topic)}</strong>
              </p>
            </div>

            <div class="subject-card-foot" style="margin-top:14px;">
              <div class="tabular-nums" style="font-size:12px;color:var(--text-muted);">
                ${
                  rec.plays > 0
                    ? `<span style="font-weight:600;color:var(--emerald-text);">Skor: ${rec.score}</span> · <span>${rec.accuracy}%</span>`
                    : `<span>Easy · Medium · Hard</span>`
                }
              </div>

              <div style="display:flex;gap:6px;">
                <button type="button" data-gc-open-lab="${gm.subjectId}" class="btn btn-secondary btn-sm" title="Buka laboratorium ${escapeHtml(sub?.name || '')}">
                  <span>Lab</span>
                </button>
                <button type="button" data-gc-play="${gm.id}" class="btn btn-primary btn-sm">
                  ${iconHtml('Play', 14)}
                  <span>${isCurrent ? 'Sedang Aktif' : 'Mainkan'}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderAchievementsPanelHtml() {
    const g = loadGamification();
    return `
      <div class="lab-grid-12 animate-enter">
        <section class="card col-span-7">
          <h2 style="font-size:16px;font-weight:700;">Lencana Achievement (${g.unlockedAchievements.length}/${ACHIEVEMENTS.length})</h2>
          <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
            Selesaikan tantangan di seluruh 5 mata pelajaran untuk membuka lencana dan bonus XP.
          </p>
          <div class="grid-2" style="margin-top:14px;gap:10px;">
            ${ACHIEVEMENTS.map((ach) => {
              const unlocked = g.unlockedAchievements.includes(ach.id);
              return `
                <div class="achievement-card ${unlocked ? 'is-unlocked' : ''}">
                  <div class="subject-icon-box" style="width:36px;height:36px;border-color:${
                    unlocked ? 'var(--emerald-border)' : 'var(--border-hairline)'
                  };background:${unlocked ? 'var(--bg-surface)' : 'var(--bg-subtle)'};color:${
                    unlocked ? 'var(--emerald-text)' : 'var(--text-muted)'
                  };">
                    ${iconHtml('Trophy', 16)}
                  </div>
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:6px;">
                      <p style="font-size:13px;font-weight:700;">${escapeHtml(ach.title)}</p>
                      <span class="font-mono tabular-nums" style="font-size:11px;font-weight:600;color:${
                        unlocked ? 'var(--emerald-text)' : 'var(--text-muted)'
                      };">+${ach.xpReward} XP</span>
                    </div>
                    <p style="margin-top:2px;font-size:12px;color:var(--text-secondary);line-height:1.45;">${escapeHtml(ach.description)}</p>
                    <p style="margin-top:4px;font-size:11px;font-weight:600;color:${
                      unlocked ? 'var(--emerald-text)' : 'var(--text-muted)'
                    };">${unlocked ? 'Tercapai' : `Terkunci · ${escapeHtml(ach.category)}`}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card col-span-5" style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <h2 style="font-size:16px;font-weight:700;">Riwayat &amp; Rekor 15 Game</h2>
            <p style="margin-top:2px;font-size:12px;color:var(--text-muted);">
              Skor terbaik dan akurasi dari setiap permainan Anda.
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:520px;overflow-y:auto;">
            ${GAME_CATALOG.map((gm) => {
              const rec = g.bestGameScores[gm.id] || { score: 0, accuracy: 0, plays: 0 };
              return `
                <div class="subcard" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                  <div style="min-width:0;">
                    <p style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(gm.title)}</p>
                    <p class="accent-${gm.subjectId}" style="font-size:11px;font-weight:600;">${escapeHtml(gm.subjectName)} · ${rec.plays || 0}× main</p>
                  </div>
                  <strong class="font-mono tabular-nums" style="flex-shrink:0;">${rec.score} pts · ${rec.accuracy}%</strong>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function launchGame(gameId) {
    const meta = GAME_CATALOG.find((g) => g.id === gameId);
    const mountFn = GAME_MOUNT_MAP[gameId];
    if (!meta || typeof mountFn !== 'function') return;

    stopActiveGame();
    activeGameId = gameId;

    const stageWrap = rootEl.querySelector('#gc-active-stage-wrap');
    const stageMount = rootEl.querySelector('#gc-active-stage');
    const stageTitle = rootEl.querySelector('#gc-stage-title');
    const stageSub = rootEl.querySelector('#gc-stage-sub');
    const stageLabBtn = rootEl.querySelector('#gc-stage-open-lab');

    if (stageWrap && stageMount) {
      stageWrap.classList.remove('hidden');
      if (stageTitle) stageTitle.textContent = meta.title;
      if (stageSub) stageSub.textContent = `${meta.subjectName} · ${meta.mechanic} · ${meta.topic}`;
      if (stageLabBtn) stageLabBtn.setAttribute('data-gc-open-lab', meta.subjectId);

      activeGameCleanup = mountFn(stageMount, () => {
        ctx.actions.markCompleted(meta.subjectId);
      });
      refreshCatalogGrid();
      stageWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function closeActiveGame() {
    stopActiveGame();
    activeGameId = null;
    rootEl.querySelector('#gc-active-stage-wrap')?.classList.add('hidden');
    const stageMount = rootEl.querySelector('#gc-active-stage');
    if (stageMount) stageMount.innerHTML = '';
    refreshCatalogGrid();
  }

  function refreshHud() {
    const hudEl = rootEl.querySelector('#gc-hud-host');
    if (hudEl) hudEl.innerHTML = renderHudHtml();
  }

  function refreshCatalogGrid() {
    const gridEl = rootEl.querySelector('#gc-catalog-grid');
    if (gridEl) {
      gridEl.innerHTML = renderCatalogCardsHtml();
      bindCardButtons(gridEl);
    }
  }

  function bindCardButtons(scopeEl) {
    scopeEl.querySelectorAll('[data-gc-play]').forEach((btn) => {
      btn.addEventListener('click', () => launchGame(btn.getAttribute('data-gc-play')));
    });
    scopeEl.querySelectorAll('[data-gc-open-lab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-gc-open-lab');
        if (subId) ctx.actions.navigate(subId);
      });
    });
  }

  function renderMain() {
    stopActiveGame();
    const filterButtons = [
      { id: 'all', label: 'Semua (15)' },
      { id: 'biology', label: 'Biologi (3)' },
      { id: 'physics', label: 'Fisika (3)' },
      { id: 'chemistry', label: 'Kimia (3)' },
      { id: 'mathematics', label: 'Matematika (3)' },
      { id: 'informatics', label: 'Informatika (3)' },
    ];

    rootEl.innerHTML = `
      <div class="page-container animate-enter">
        <div class="lab-header">
          <div class="lab-header-top">
            <button type="button" class="btn btn-secondary btn-sm" id="gc-back-btn">
              ${iconHtml('ArrowLeft', 14)}
              <span>Kembali ke Beranda</span>
            </button>
            <span class="font-mono" style="font-size:12px;font-weight:600;color:var(--cyan-text);">15 Game · 5 Mata Pelajaran</span>
          </div>

          <div class="lab-title-row">
            <div class="subject-icon-box" style="width:48px;height:48px;background:var(--cyan-soft);border-color:var(--cyan-border);color:var(--cyan-text);">
              ${iconHtml('Gamepad2', 24)}
            </div>
            <div>
              <p class="section-kicker" style="color:var(--cyan-text);">DIGIQUEST · Digital Exploration, Learning &amp; Challenge</p>
              <h1 class="lab-title">Game Center DIGIQUEST</h1>
              <p class="lab-intro">
                Pilih 15 game edukasi dengan mekanisme berbeda untuk menguji pemahaman Biologi, Fisika, Kimia, Matematika, dan Informatika pada tingkat Easy, Medium, dan Hard.
              </p>
            </div>
          </div>
        </div>

        <section class="card" id="gc-hud-host">
          ${renderHudHtml()}
        </section>

        <div class="tab-bar" role="tablist" aria-label="Tampilan Game Center">
          <button type="button" role="tab" aria-selected="${activeTab === 'arena'}" data-gc-tab="arena" class="tab-btn ${
            activeTab === 'arena' ? 'is-active-cyan' : ''
          }">Arena Game (15 Game)</button>
          <button type="button" role="tab" aria-selected="${activeTab === 'achievements'}" data-gc-tab="achievements" class="tab-btn ${
            activeTab === 'achievements' ? 'is-active-cyan' : ''
          }">Pencapaian &amp; Rekor</button>
        </div>

        <section id="gc-active-stage-wrap" class="card hidden" style="border-color:var(--cyan-border);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid var(--border-hairline);">
            <div>
              <p id="gc-stage-sub" style="font-size:12px;font-weight:600;color:var(--cyan-text);"></p>
              <h2 id="gc-stage-title" style="font-size:19px;font-weight:700;"></h2>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" id="gc-stage-open-lab" data-gc-open-lab="physics" class="btn btn-secondary btn-sm">
                <span>Buka Materi Lab</span>
                ${iconHtml('ArrowRight', 14)}
              </button>
              <button type="button" id="gc-stage-close" class="btn btn-secondary btn-sm">
                ${iconHtml('X', 14)}
                <span>Tutup Game</span>
              </button>
            </div>
          </div>
          <div id="gc-active-stage"></div>
        </section>

        ${
          activeTab === 'arena'
            ? `
          <section style="display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <div style="display:flex;flex-wrap:wrap;gap:8px;" role="group" aria-label="Filter mata pelajaran game">
                ${filterButtons
                  .map(
                    (fb) => `
                  <button type="button" data-gc-filter="${fb.id}" class="btn btn-secondary btn-sm ${
                      subjectFilter === fb.id ? 'is-active' : ''
                    }">${escapeHtml(fb.label)}</button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div id="gc-catalog-grid" class="subjects-grid">
              ${renderCatalogCardsHtml()}
            </div>
          </section>
        `
            : `<section id="gc-achievements-host">${renderAchievementsPanelHtml()}</section>`
        }
      </div>
    `;

    rootEl.querySelector('#gc-back-btn')?.addEventListener('click', () => ctx.actions.navigate('home'));
    rootEl.querySelector('#gc-stage-close')?.addEventListener('click', closeActiveGame);
    rootEl.querySelector('#gc-stage-open-lab')?.addEventListener('click', (e) => {
      const subId = e.currentTarget.getAttribute('data-gc-open-lab');
      if (subId) ctx.actions.navigate(subId);
    });

    rootEl.querySelectorAll('[data-gc-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-gc-tab');
        activeGameId = null;
        renderMain();
      });
    });

    rootEl.querySelectorAll('[data-gc-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        subjectFilter = btn.getAttribute('data-gc-filter');
        rootEl.querySelectorAll('[data-gc-filter]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-gc-filter') === subjectFilter)
        );
        refreshCatalogGrid();
      });
    });

    const gridEl = rootEl.querySelector('#gc-catalog-grid');
    if (gridEl) bindCardButtons(gridEl);
  }

  renderMain();

  const unsubscribe = subscribeGamification(() => {
    refreshHud();
    if (activeTab === 'arena') {
      refreshCatalogGrid();
    } else {
      const achHost = rootEl.querySelector('#gc-achievements-host');
      if (achHost) achHost.innerHTML = renderAchievementsPanelHtml();
    }
  });

  return () => {
    unsubscribe();
    stopActiveGame();
  };
}
