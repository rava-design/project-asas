import { renderBiologyLab } from './biology.js';
import { renderChemistryLab } from './chemistry.js';
import { renderInformaticsLab } from './informatics.js';
import { renderMathematicsLab } from './mathematics.js';
import { renderPhysicsLab } from './physics.js';
import { renderGameCenterView } from './game-center.js';
import {
  GAME_CATALOG,
  computeLevelInfo,
  getGameCenterSummary,
  loadGamification,
  subscribeGamification,
} from './gamification.js';
import {
  SUBJECTS,
  SUBJECT_MAP,
  calculateOverallCompletion,
  escapeHtml,
  iconHtml,
  loadProgress,
  markExperimentCompleted,
  recordLabVisit,
  saveProgress,
  saveQuizResult,
  subjectIconHtml,
  toggleBookmarkProgress,
} from './shared.js';

const LAB_RENDERERS = {
  biology: renderBiologyLab,
  physics: renderPhysicsLab,
  chemistry: renderChemistryLab,
  informatics: renderInformaticsLab,
  mathematics: renderMathematicsLab,
  'game-center': renderGameCenterView,
};

const appState = {
  route: 'home',
  activeTopbar: 'home',
  progress: loadProgress(),
  searchQuery: '',
  onlyBookmarks: false,
  mobileMenuOpen: false,
};

function resolveTopbarKey(route, sectionId) {
  if (route === 'game-center') return 'game-center';
  if (route === 'home') {
    if (
      sectionId === 'daftar-mapel' ||
      sectionId === 'eksperimen-unggulan' ||
      sectionId === 'kemajuan-belajar'
    ) {
      return sectionId;
    }
    return 'home';
  }
  if (SUBJECT_MAP[route]) return 'daftar-mapel';
  return 'home';
}

let activeLabCleanup = null;

function applyThemeClass(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

function getFilteredSubjects(respectBookmarkFilter = false) {
  const q = appState.searchQuery.trim().toLowerCase();
  return SUBJECTS.filter((s) => {
    if (respectBookmarkFilter && appState.onlyBookmarks && !appState.progress.bookmarks.includes(s.id)) {
      return false;
    }
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.labTitle.toLowerCase().includes(q) ||
      s.topic.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.experiments.some((exp) => exp.toLowerCase().includes(q))
    );
  });
}

function renderProgressBarHtml(percent) {
  return `
    <div>
      <div class="progress-meta">
        <span style="color:var(--text-secondary);">Kemajuan Keseluruhan</span>
        <span class="font-mono tabular-nums" style="font-weight:600;color:var(--text-primary);">${percent}%</span>
      </div>
      <div class="progress-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan belajar ${percent} persen">
        <div class="progress-fill" style="width:${percent}%;"></div>
      </div>
    </div>
  `;
}

function renderSidebarProgressInnerHtml() {
  const completion = calculateOverallCompletion(appState.progress);
  const gState = loadGamification();
  const lvl = computeLevelInfo(gState.xp);

  return `
    <p style="font-size:12px;font-weight:600;color:var(--text-primary);">Progres Belajar Kelas X</p>
    <p style="margin-top:2px;font-size:12px;color:var(--text-muted);" class="tabular-nums">
      ${completion.completedCount} dari ${completion.totalMilestones} target tercapai
    </p>
    <div style="margin-top:12px;">
      ${renderProgressBarHtml(completion.percent)}
    </div>
    <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-hairline);display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;">
      <span class="tabular-nums" style="font-weight:600;color:var(--cyan-text);">Lvl ${lvl.level} · ${lvl.xp} XP</span>
      <span class="tabular-nums" style="color:var(--amber-text);font-weight:600;">Streak ${gState.streakDays} hr</span>
    </div>
  `;
}

function renderSidebarSubjectsHtml() {
  const filtered = getFilteredSubjects(true);
  if (filtered.length === 0) {
    return `
      <p style="padding:12px 10px;font-size:12px;color:var(--text-muted);">
        ${
          appState.onlyBookmarks
            ? 'Belum ada laboratorium favorit.'
            : 'Tidak ada laboratorium yang cocok.'
        }
      </p>
    `;
  }

  return `
    <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;">
      ${filtered
        .map((subject) => {
          const active = appState.route === subject.id;
          const done = Boolean(appState.progress.completedExperiments[subject.id]);
          const bookmarked = appState.progress.bookmarks.includes(subject.id);

          return `
            <li>
              <button
                type="button"
                class="sidebar-item-btn ${active ? 'is-active' : ''}"
                data-nav-route="${subject.id}"
              >
                <span class="sidebar-item-left">
                  <span class="accent-${subject.id}" style="display:flex;flex-shrink:0;">
                    ${subjectIconHtml(subject.id, 16)}
                  </span>
                  <span class="sidebar-item-label">${escapeHtml(subject.name)}</span>
                </span>
                <span class="sidebar-item-icons">
                  ${
                    bookmarked
                      ? `<span style="color:var(--accent-blue-text);display:flex;">${iconHtml('Bookmark', 12, '', true)}</span>`
                      : ''
                  }
                  ${
                    done
                      ? `<span style="color:var(--emerald-text);display:flex;">${iconHtml('CheckCircle2', 14)}</span>`
                      : ''
                  }
                </span>
              </button>
            </li>
          `;
        })
        .join('')}
    </ul>
  `;
}

function renderSidebarBodyHtml(searchInputId) {
  const completion = calculateOverallCompletion(appState.progress);

  return `
    <div class="sidebar-inner">
      <div>
        <div>
          <label for="${searchInputId}" class="sr-only">Cari mata pelajaran atau eksperimen</label>
          <div class="search-box">
            <span class="search-icon">${iconHtml('Search', 15)}</span>
            <input
              id="${searchInputId}"
              type="search"
              class="search-input"
              data-role="sidebar-search"
              value="${escapeHtml(appState.searchQuery)}"
              placeholder="Cari mapel atau simulasi..."
            />
          </div>
        </div>

        <nav aria-label="Menu laboratorium" class="sidebar-nav-list">
          <button
            type="button"
            class="sidebar-item-btn ${appState.route === 'home' ? 'is-active' : ''}"
            data-nav-route="home"
          >
            <span class="sidebar-item-left">
              <span style="display:flex;flex-shrink:0;">${iconHtml('Home', 16)}</span>
              <span class="sidebar-item-label">Beranda Utama</span>
            </span>
          </button>

          <button
            type="button"
            class="sidebar-item-btn ${appState.route === 'game-center' ? 'is-active' : ''}"
            data-nav-route="game-center"
          >
            <span class="sidebar-item-left">
              <span class="accent-informatics" style="display:flex;flex-shrink:0;">${iconHtml('Gamepad2', 16)}</span>
              <span class="sidebar-item-label">Game Center (15)</span>
            </span>
          </button>

          <div class="sidebar-section-header">
            <span>Laboratorium</span>
            <button
              type="button"
              class="bookmark-filter-btn ${appState.onlyBookmarks ? 'is-active' : ''}"
              data-action="toggle-bookmark-filter"
              aria-pressed="${appState.onlyBookmarks}"
            >
              ${iconHtml('Bookmark', 12, '', appState.onlyBookmarks)}
              <span>Favorit</span>
            </button>
          </div>

          <div data-role="sidebar-subject-list">
            ${renderSidebarSubjectsHtml()}
          </div>
        </nav>
      </div>

      <div class="sidebar-progress-box" data-role="sidebar-progress-box">
        ${renderSidebarProgressInnerHtml()}
      </div>
    </div>
  `;
}

function renderSubjectCardHtml(subject) {
  const isBookmarked = appState.progress.bookmarks.includes(subject.id);
  const isCompleted = Boolean(appState.progress.completedExperiments[subject.id]);
  const quizScore = appState.progress.quizScores[subject.id];

  return `
    <article class="card subject-card">
      <div>
        <div class="subject-card-head">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div class="subject-icon-box accent-box-${subject.id}">
              ${subjectIconHtml(subject.id, 20)}
            </div>
            <div style="min-width:0;">
              <div class="subject-card-meta">
                <span class="accent-${subject.id}" style="font-weight:600;">${escapeHtml(subject.name)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(subject.grade)}</span>
              </div>
              <h3 class="subject-card-title">${escapeHtml(subject.labTitle)}</h3>
            </div>
          </div>

          <button
            type="button"
            class="btn-icon ${isBookmarked ? 'is-bookmarked' : ''}"
            data-toggle-bookmark="${subject.id}"
            aria-label="${
              isBookmarked
                ? `Hapus ${escapeHtml(subject.name)} dari favorit`
                : `Simpan ${escapeHtml(subject.name)} ke favorit`
            }"
            aria-pressed="${isBookmarked}"
          >
            ${iconHtml('Bookmark', 16, '', isBookmarked)}
          </button>
        </div>

        <p class="subject-card-desc">${escapeHtml(subject.description)}</p>

        <div class="subject-exp-block">
          <p style="font-size:12px;font-weight:500;color:var(--text-muted);">Eksperimen tersedia</p>
          <ul class="subject-exp-list">
            ${subject.experiments
              .map(
                (exp, idx) => `
              <li class="subject-exp-item">
                <span class="subject-exp-index accent-${subject.id}" aria-hidden="true">0${idx + 1}</span>
                <span>${escapeHtml(exp)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      </div>

      <div class="subject-card-foot">
        <div class="tabular-nums" style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-muted);">
          ${
            isCompleted
              ? `<span style="display:inline-flex;align-items:center;gap:4px;font-weight:600;color:var(--emerald-text);">
                  ${iconHtml('CheckCircle2', 14)}
                  <span>Eksperimen dicoba</span>
                </span>`
              : `<span>~${subject.estimatedMinutes} menit</span>`
          }
          ${
            quizScore
              ? `<span aria-hidden="true">·</span><span>Kuis ${quizScore.score}/${quizScore.total}</span>`
              : ''
          }
        </div>

        <button
          type="button"
          class="btn btn-primary btn-sm"
          data-enter-lab="${subject.id}"
        >
          <span>Masuk Laboratorium</span>
          ${iconHtml('ArrowRight', 14)}
        </button>
      </div>
    </article>
  `;
}

function renderHomeSubjectsAreaHtml() {
  const filtered = getFilteredSubjects(false);
  if (filtered.length === 0) {
    return `
      <div class="card" style="padding:32px;text-align:center;">
        <p style="font-size:14px;font-weight:500;color:var(--text-secondary);">
          Tidak ditemukan mata pelajaran atau eksperimen untuk kata kunci &ldquo;${escapeHtml(appState.searchQuery)}&rdquo;.
        </p>
        <button type="button" class="btn btn-secondary btn-sm" style="margin-top:12px;color:var(--accent-blue-text);" id="home-reset-search">
          Tampilkan Semua Laboratorium
        </button>
      </div>
    `;
  }

  return `
    <div class="subjects-grid">
      ${filtered.map(renderSubjectCardHtml).join('')}
    </div>
  `;
}

function renderHomeView(container) {
  const completion = calculateOverallCompletion(appState.progress);
  const featuredIds = ['physics', 'mathematics', 'chemistry'];
  const recentSubjects = appState.progress.recentLabs.map((id) => SUBJECT_MAP[id]).filter(Boolean);
  const bookmarkedSubjects = appState.progress.bookmarks.map((id) => SUBJECT_MAP[id]).filter(Boolean);

  container.innerHTML = `
    <div class="page-container animate-enter">
      <section class="card hero-grid">
        <div>
          <p class="hero-kicker">DIGIQUEST · Digital Exploration, Learning &amp; Challenge</p>
          <h1 class="hero-title">Eksplorasi Sains dan Matematika Bersama DIGIQUEST</h1>
          <p class="hero-desc">
            DIGIQUEST adalah platform pembelajaran digital interaktif untuk siswa SMA Kelas X yang
            menggabungkan edukasi, eksplorasi visual Biologi, Fisika, Kimia, Informatika, dan
            Matematika melalui simulasi waktu nyata serta tantangan gamifikasi.
          </p>

          <div class="hero-actions">
            <button type="button" class="btn btn-primary" data-enter-lab="physics">
              <span>Mulai Eksperimen Fisika</span>
              ${iconHtml('ArrowRight', 16)}
            </button>
            <button type="button" class="btn btn-secondary" data-enter-lab="game-center">
              ${iconHtml('Gamepad2', 16)}
              <span>Buka Game Center (15 Game)</span>
            </button>
            <a href="#daftar-mapel" class="btn btn-secondary" id="hero-choose-subject">
              Pilih Mata Pelajaran
            </a>
          </div>
        </div>

        <div id="kemajuan-belajar" class="subcard" style="padding:20px;display:flex;flex-direction:column;gap:18px;">
          <div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;">
              <h2 style="font-size:14px;font-weight:600;">Kemajuan Belajar Anda</h2>
              <span class="font-mono tabular-nums" style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">
                ${completion.percent}% selesai
              </span>
            </div>
            <p style="margin-top:4px;font-size:12px;color:var(--text-muted);">
              Selesaikan percobaan dan raih skor kuis minimal 60% di setiap laboratorium.
            </p>
            <div style="margin-top:12px;">
              ${renderProgressBarHtml(completion.percent)}
            </div>
          </div>

          <div style="padding-top:14px;border-top:1px solid var(--border-hairline);">
            <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--text-secondary);">
              <span style="color:var(--text-muted);display:flex;">${iconHtml('Clock', 14)}</span>
              <span>Terakhir Diakses</span>
            </div>
            ${
              recentSubjects.length === 0
                ? `<p style="margin-top:8px;font-size:12px;color:var(--text-muted);">
                    Belum ada laboratorium yang dibuka. Pilih salah satu mata pelajaran di bawah untuk memulai.
                  </p>`
                : `<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;">
                    ${recentSubjects
                      .map(
                        (sub) => `
                      <button type="button" class="btn btn-secondary btn-sm" data-enter-lab="${sub.id}">
                        <span class="accent-${sub.id}" style="display:flex;">${subjectIconHtml(sub.id, 14)}</span>
                        <span>${escapeHtml(sub.name)}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>`
            }
          </div>

          ${
            bookmarkedSubjects.length > 0
              ? `
            <div style="padding-top:14px;border-top:1px solid var(--border-hairline);">
              <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--text-secondary);">
                <span style="color:var(--accent-blue-text);display:flex;">${iconHtml('Bookmark', 14)}</span>
                <span>Laboratorium Favorit</span>
              </div>
              <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:10px;">
                ${bookmarkedSubjects
                  .map(
                    (sub) => `
                  <button
                    type="button"
                    data-enter-lab="${sub.id}"
                    style="border:none;background:transparent;padding:0;font-size:12px;font-weight:600;color:var(--accent-blue-text);text-decoration:underline;text-underline-offset:4px;"
                  >
                    ${escapeHtml(sub.labTitle)}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }
        </div>
      </section>

      <section id="daftar-mapel" style="display:flex;flex-direction:column;gap:20px;">
        <div class="section-header-row">
          <div>
            <p class="section-kicker">Kurikulum SMA Kelas X</p>
            <h2 class="section-title">Pilih Laboratorium Mata Pelajaran</h2>
          </div>

          <div style="width:100%;max-width:288px;">
            <label for="home-subject-search" class="sr-only">Cari laboratorium atau eksperimen</label>
            <div class="search-box">
              <span class="search-icon">${iconHtml('Search', 16)}</span>
              <input
                id="home-subject-search"
                type="search"
                class="search-input"
                style="background-color:var(--bg-surface);font-size:14px;"
                value="${escapeHtml(appState.searchQuery)}"
                placeholder="Cari topik, rumus, atau simulasi..."
              />
            </div>
          </div>
        </div>

        <div id="home-subjects-grid-wrap">
          ${renderHomeSubjectsAreaHtml()}
        </div>
      </section>

      <section id="eksperimen-unggulan" style="display:flex;flex-direction:column;gap:16px;">
        <div>
          <p class="section-kicker">Rekomendasi Mulai Cepat</p>
          <h2 class="section-title">Eksperimen Virtual Unggulan</h2>
        </div>

        <div class="featured-grid">
          ${featuredIds
            .map((id) => {
              const sub = SUBJECT_MAP[id];
              return `
                <button type="button" class="card featured-card" data-enter-lab="${id}">
                  <div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <span class="accent-${id}" style="font-size:12px;font-weight:600;">${escapeHtml(sub.name)}</span>
                      <span style="color:var(--text-muted);display:flex;">${iconHtml('ArrowRight', 16)}</span>
                    </div>
                    <h3 class="featured-card-title">${escapeHtml(sub.experiments[0])}</h3>
                    <p style="margin-top:6px;font-size:12px;line-height:1.6;color:var(--text-secondary);">${escapeHtml(sub.topic)}</p>
                  </div>
                  <p style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">Buka simulasi langsung</p>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>

      ${(() => {
        const gState = loadGamification();
        const lvl = computeLevelInfo(gState.xp);
        const summary = getGameCenterSummary(gState);
        return `
          <section class="card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;border-color:var(--cyan-border);background:linear-gradient(135deg, var(--bg-surface) 0%, var(--cyan-soft) 100%);">
            <div style="max-width:68ch;">
              <p class="section-kicker" style="color:var(--cyan-text);">Game Center DIGIQUEST · ${GAME_CATALOG.length} Tantangan Edukasi</p>
              <h2 class="section-title" style="margin-top:4px;">Uji Pemahaman di Game Center Seluruh Mata Pelajaran</h2>
              <p style="margin-top:6px;font-size:13.5px;line-height:1.6;color:var(--text-secondary);">
                Setiap mata pelajaran memiliki 3 game dengan mekanisme interaktif unik (klasifikasi drag-and-drop, detektif forensik, arena balap kinematika, duel periodik IUPAC, pembangun parabola, hingga rakit arsitektur komputer) pada level Easy, Medium, dan Hard.
              </p>
              <p class="font-mono tabular-nums" style="margin-top:10px;font-size:12px;font-weight:600;color:var(--text-primary);">
                Status Anda: Level ${lvl.level} (${lvl.xp} XP) · ${summary.playedGames}/${summary.totalGames} Game Dicoba · ${gState.unlockedAchievements.length} Achievement
              </p>
            </div>
            <button type="button" class="btn btn-primary" data-enter-lab="game-center">
              ${iconHtml('Gamepad2', 16)}
              <span>Masuk Game Center</span>
              ${iconHtml('ArrowRight', 16)}
            </button>
          </section>
        `;
      })()}
    </div>
  `;

  container.querySelector('#hero-choose-subject')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('home', 'daftar-mapel');
  });

  const homeSearch = container.querySelector('#home-subject-search');
  homeSearch?.addEventListener('input', (e) => {
    handleSearchChange(e.target.value, 'home');
  });
}

function bindHomeDelegation(container) {
  container.addEventListener('click', (e) => {
    if (appState.route !== 'home') return;
    const resetBtn = e.target.closest('#home-reset-search');
    if (resetBtn) {
      handleSearchChange('', 'reset');
      return;
    }

    const bookmarkBtn = e.target.closest('[data-toggle-bookmark]');
    if (bookmarkBtn) {
      const id = bookmarkBtn.getAttribute('data-toggle-bookmark');
      if (id) handleToggleBookmark(id);
      return;
    }

    const enterBtn = e.target.closest('[data-enter-lab]');
    if (enterBtn) {
      const id = enterBtn.getAttribute('data-enter-lab');
      if (id) navigate(id);
    }
  });
}

function updateTopbarUi() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    const isLight = appState.progress.theme === 'light';
    themeBtn.setAttribute(
      'aria-label',
      isLight ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'
    );
    themeBtn.innerHTML = isLight
      ? `${iconHtml('Moon', 14)}<span>Mode Gelap</span>`
      : `${iconHtml('Sun', 14)}<span>Mode Terang</span>`;
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  if (mobileMenuBtn) {
    mobileMenuBtn.setAttribute('aria-expanded', String(appState.mobileMenuOpen));
    mobileMenuBtn.setAttribute(
      'aria-label',
      appState.mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    mobileMenuBtn.innerHTML = iconHtml(appState.mobileMenuOpen ? 'X' : 'Menu', 20);
  }

  document.querySelectorAll('[data-topbar-key]').forEach((btn) => {
    const key = btn.getAttribute('data-topbar-key');
    const isActive = appState.activeTopbar === key;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function updateSidebarUi(preserveFocusedSearch = false) {
  const completion = calculateOverallCompletion(appState.progress);

  document.querySelectorAll('[data-role="sidebar-subject-list"]').forEach((el) => {
    el.innerHTML = renderSidebarSubjectsHtml();
  });

  document.querySelectorAll('[data-nav-route]').forEach((btn) => {
    const r = btn.getAttribute('data-nav-route');
    btn.classList.toggle('is-active', appState.route === r);
  });

  document.querySelectorAll('[data-action="toggle-bookmark-filter"]').forEach((btn) => {
    btn.classList.toggle('is-active', appState.onlyBookmarks);
    btn.setAttribute('aria-pressed', String(appState.onlyBookmarks));
    btn.innerHTML = `${iconHtml('Bookmark', 12, '', appState.onlyBookmarks)}<span>Favorit</span>`;
  });

  document.querySelectorAll('[data-role="sidebar-progress-box"]').forEach((box) => {
    box.innerHTML = renderSidebarProgressInnerHtml();
  });

  if (!preserveFocusedSearch) {
    document.querySelectorAll('[data-role="sidebar-search"]').forEach((input) => {
      if (document.activeElement !== input) {
        input.value = appState.searchQuery;
      }
    });
  }
}

function updateMobileDrawerVisibility() {
  const drawerRoot = document.getElementById('mobile-drawer-root');
  if (drawerRoot) {
    drawerRoot.classList.toggle('hidden', !appState.mobileMenuOpen);
  }
}

function handleSearchChange(nextQuery, source) {
  appState.searchQuery = nextQuery;

  // Sinkronkan input lain tanpa mengganggu input yang sedang fokus
  document.querySelectorAll('[data-role="sidebar-search"]').forEach((input) => {
    if (document.activeElement !== input) {
      input.value = nextQuery;
    }
  });

  const homeSearch = document.getElementById('home-subject-search');
  if (homeSearch && source !== 'home' && document.activeElement !== homeSearch) {
    homeSearch.value = nextQuery;
  }

  updateSidebarUi(true);

  const gridWrap = document.getElementById('home-subjects-grid-wrap');
  if (appState.route === 'home' && gridWrap) {
    gridWrap.innerHTML = renderHomeSubjectsAreaHtml();
  }
}

function handleToggleBookmark(subjectId) {
  appState.progress = toggleBookmarkProgress(appState.progress, subjectId);
  updateSidebarUi();
  if (appState.route === 'home') {
    const mainView = document.getElementById('main-view');
    if (mainView) renderHomeView(mainView);
  }
  return appState.progress;
}

function handleMarkCompleted(subjectId) {
  appState.progress = markExperimentCompleted(appState.progress, subjectId);
  updateSidebarUi();
  return appState.progress;
}

function handleSaveQuizScore(subjectId, score, total) {
  appState.progress = saveQuizResult(appState.progress, subjectId, score, total);
  updateSidebarUi();
  return appState.progress;
}

function handleToggleTheme() {
  appState.progress = {
    ...appState.progress,
    theme: appState.progress.theme === 'light' ? 'dark' : 'light',
  };
  saveProgress(appState.progress);
  applyThemeClass(appState.progress.theme);
  updateTopbarUi();
  window.dispatchEvent(new CustomEvent('digiquest:themechange', { detail: { theme: appState.progress.theme } }));
}

function renderActiveView() {
  const mainView = document.getElementById('main-view');
  if (!mainView) return;

  if (typeof activeLabCleanup === 'function') {
    activeLabCleanup();
    activeLabCleanup = null;
  }

  if (appState.route === 'home') {
    renderHomeView(mainView);
    return;
  }

  const renderer = LAB_RENDERERS[appState.route];
  if (!renderer) {
    appState.route = 'home';
    renderHomeView(mainView);
    return;
  }

  const ctx = {
    subjectId: appState.route,
    getState: () => ({ progress: appState.progress }),
    actions: {
      navigate,
      toggleBookmark: handleToggleBookmark,
      markCompleted: handleMarkCompleted,
      saveQuizScore: handleSaveQuizScore,
    },
  };

  const cleanup = renderer(mainView, ctx);
  if (typeof cleanup === 'function') {
    activeLabCleanup = cleanup;
  }
}

function navigate(nextRoute, sectionId) {
  const prevRoute = appState.route;
  appState.route = nextRoute;
  appState.activeTopbar = resolveTopbarKey(nextRoute, sectionId);
  appState.mobileMenuOpen = false;
  updateMobileDrawerVisibility();

  if (nextRoute !== 'home' && SUBJECT_MAP[nextRoute]) {
    appState.progress = recordLabVisit(appState.progress, nextRoute);
  }

  updateTopbarUi();
  updateSidebarUi();

  const stayingOnHome = prevRoute === 'home' && nextRoute === 'home';
  if (!stayingOnHome) {
    renderActiveView();
  }

  if (nextRoute === 'home' && sectionId) {
    const scrollTarget = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };
    if (stayingOnHome) {
      scrollTarget();
    } else {
      window.setTimeout(scrollTarget, 40);
    }
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function mountShell() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  applyThemeClass(appState.progress.theme);

  appEl.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-brand-group">
          <button
            type="button"
            id="mobile-menu-toggle"
            class="mobile-menu-btn"
            aria-label="Buka menu navigasi"
            aria-expanded="false"
          >
            ${iconHtml('Menu', 20)}
          </button>

          <button type="button" id="brand-home-btn" class="brand-btn" style="display:inline-flex;align-items:center;gap:10px;" aria-label="Beranda DIGIQUEST">
            <img src="/assets/digiquest-mark.svg" alt="" width="26" height="26" style="border-radius:7px;flex-shrink:0;" />
            <span>DIGI<span class="brand-wordmark-accent">QUEST</span></span>
          </button>
        </div>

        <nav aria-label="Navigasi utama" class="topbar-nav">
          <button type="button" class="nav-link-btn is-active" data-topbar-nav="home" data-topbar-key="home">Beranda</button>
          <button type="button" class="nav-link-btn" data-topbar-nav="home" data-topbar-section="daftar-mapel" data-topbar-key="daftar-mapel">Mata Pelajaran</button>
          <button type="button" class="nav-link-btn" data-topbar-nav="game-center" data-topbar-key="game-center">Game Center</button>
          <button type="button" class="nav-link-btn" data-topbar-nav="home" data-topbar-section="eksperimen-unggulan" data-topbar-key="eksperimen-unggulan">Eksperimen</button>
          <button type="button" class="nav-link-btn" data-topbar-nav="home" data-topbar-section="kemajuan-belajar" data-topbar-key="kemajuan-belajar">Kemajuan</button>
        </nav>

        <div style="display:flex;align-items:center;flex-shrink:0;">
          <button type="button" id="theme-toggle-btn" class="theme-btn">
            ${iconHtml(appState.progress.theme === 'light' ? 'Moon' : 'Sun', 14)}
            <span>${appState.progress.theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="app-shell">
      <aside class="desktop-sidebar" aria-label="Bilah navigasi laboratorium">
        <div class="sidebar-sticky" id="desktop-sidebar-host">
          ${renderSidebarBodyHtml('sidebar-search')}
        </div>
      </aside>

      <div id="mobile-drawer-root" class="hidden">
        <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop" aria-hidden="true"></div>
        <aside class="mobile-drawer-panel" aria-label="Navigasi mobile">
          <div class="mobile-drawer-head">
            <span>Navigasi DIGIQUEST</span>
            <button
              type="button"
              id="mobile-drawer-close"
              aria-label="Tutup menu"
              class="btn-icon"
              style="width:36px;height:36px;border-color:transparent;"
            >
              ${iconHtml('X', 20)}
            </button>
          </div>
          <div id="mobile-sidebar-host">
            ${renderSidebarBodyHtml('mobile-sidebar-search')}
          </div>
        </aside>
      </div>

      <div class="main-column">
        <main id="main-view" class="main-content"></main>

        <footer class="site-footer">
          <div class="site-footer-inner">
            <p>DIGIQUEST · Interactive Digital Learning Platform (SMA Kelas X)</p>
            <p>Digital Exploration, Learning &amp; Challenge · Biologi · Fisika · Kimia · Informatika · Matematika</p>
          </div>
        </footer>
      </div>
    </div>
  `;

  // Topbar bindings
  document.getElementById('brand-home-btn')?.addEventListener('click', () => navigate('home'));
  document.getElementById('theme-toggle-btn')?.addEventListener('click', handleToggleTheme);
  document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
    appState.mobileMenuOpen = !appState.mobileMenuOpen;
    updateTopbarUi();
    updateMobileDrawerVisibility();
  });
  document.getElementById('mobile-drawer-backdrop')?.addEventListener('click', () => {
    appState.mobileMenuOpen = false;
    updateTopbarUi();
    updateMobileDrawerVisibility();
  });
  document.getElementById('mobile-drawer-close')?.addEventListener('click', () => {
    appState.mobileMenuOpen = false;
    updateTopbarUi();
    updateMobileDrawerVisibility();
  });

  document.querySelectorAll('[data-topbar-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-topbar-nav') || 'home';
      const section = btn.getAttribute('data-topbar-section') || undefined;
      navigate(target, section);
    });
  });

  // Delegasi klik & input pada kedua host sidebar (desktop & mobile)
  ['desktop-sidebar-host', 'mobile-sidebar-host'].forEach((hostId) => {
    const host = document.getElementById(hostId);
    if (!host) return;

    host.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav-route]');
      if (navBtn) {
        const target = navBtn.getAttribute('data-nav-route');
        if (target) navigate(target);
        return;
      }

      const filterBtn = e.target.closest('[data-action="toggle-bookmark-filter"]');
      if (filterBtn) {
        appState.onlyBookmarks = !appState.onlyBookmarks;
        updateSidebarUi(true);
      }
    });

    host.addEventListener('input', (e) => {
      const target = e.target;
      if (target && target.matches('[data-role="sidebar-search"]')) {
        handleSearchChange(target.value, 'sidebar');
      }
    });
  });

  const mainView = document.getElementById('main-view');
  if (mainView) bindHomeDelegation(mainView);

  if (!document.getElementById('toast-stack')) {
    const stack = document.createElement('div');
    stack.id = 'toast-stack';
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }

  subscribeGamification((_gState, toasts) => {
    updateSidebarUi(true);
    const stack = document.getElementById('toast-stack');
    if (!stack || !toasts || toasts.length === 0) return;
    for (const t of toasts) {
      const item = document.createElement('div');
      item.className = 'toast-item';
      const iconName = t.type === 'achievement' ? 'Trophy' : t.type === 'level' ? 'Zap' : 'CheckCircle2';
      const colorVar = t.type === 'achievement' ? 'var(--amber-text)' : 'var(--emerald-text)';
      item.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span style="color:${colorVar};display:flex;flex-shrink:0;">${iconHtml(iconName, 16)}</span>
          <span style="font-weight:600;">${escapeHtml(t.title)}</span>
        </div>
        ${t.xp ? `<span class="font-mono tabular-nums" style="font-weight:700;color:var(--cyan-text);flex-shrink:0;">+${t.xp} XP</span>` : ''}
      `;
      stack.appendChild(item);
      window.setTimeout(() => {
        item.remove();
      }, 3600);
    }
  });

  updateTopbarUi();
  updateSidebarUi();
  renderActiveView();
}

document.addEventListener('DOMContentLoaded', mountShell);
