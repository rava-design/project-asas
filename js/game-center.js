import {
  ACHIEVEMENTS,
  GAME_CATALOG,
  GAME_CATEGORIES,
  computeLevelInfo,
  getCategoryProgress,
  getDailyChallengeInfo,
  getGameCenterSummary,
  getLeaderboardEntries,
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
  mountBlockPuzzleGame,
  mountMemoryCardsGame,
  mountWordQuestGame,
} from './games-creative-1.js';
import {
  mountLogicCircuitGame,
  mountNumberRushGame,
  mountPeriodicChallengeGame,
} from './games-creative-2.js';
import {
  mountEscapeLabGame,
  mountScienceCardBattleGame,
} from './games-creative-3.js';
import { mountWordSearchGame } from './games-word-search.js';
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
import { SUBJECT_MAP, escapeHtml, iconHtml } from './shared.js';

export const GAME_MOUNT_MAP = {
  word_quest: mountWordQuestGame,
  block_puzzle: mountBlockPuzzleGame,
  memory_cards: mountMemoryCardsGame,
  number_rush: mountNumberRushGame,
  periodic_challenge: mountPeriodicChallengeGame,
  logic_circuit: mountLogicCircuitGame,
  science_battle: mountScienceCardBattleGame,
  escape_lab: mountEscapeLabGame,
  word_search: mountWordSearchGame,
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

function renderGameThumbnailSvg(game) {
  const id = game.id;
  switch (id) {
    case 'word_quest':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <defs>
          <linearGradient id="wq-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#059669" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#d97706" stop-opacity="0.08"/>
          </linearGradient>
        </defs>
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="url(#wq-bg)"/>
        <g transform="translate(36,15)">
          <rect x="0" y="0" width="30" height="30" rx="6" fill="#059669"/><text x="15" y="20" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">H</text>
          <rect x="34" y="0" width="30" height="30" rx="6" fill="#64748b"/><text x="49" y="20" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">Y</text>
          <rect x="68" y="0" width="30" height="30" rx="6" fill="#d97706"/><text x="83" y="20" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">F</text>
          <rect x="102" y="0" width="30" height="30" rx="6" fill="#059669"/><text x="117" y="20" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">A</text>
          <rect x="136" y="0" width="30" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.5"/><text x="151" y="20" text-anchor="middle" fill="var(--text-primary)" font-size="14" font-weight="800">?</text>
          <rect x="0" y="34" width="30" height="30" rx="6" fill="#059669"/><text x="15" y="54" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">H</text>
          <rect x="34" y="34" width="30" height="30" rx="6" fill="#059669"/><text x="49" y="54" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">I</text>
          <rect x="68" y="34" width="30" height="30" rx="6" fill="#059669"/><text x="83" y="54" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">F</text>
          <rect x="102" y="34" width="30" height="30" rx="6" fill="#059669"/><text x="117" y="54" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">A</text>
          <rect x="136" y="34" width="30" height="30" rx="6" fill="#d97706"/><text x="151" y="54" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">S</text>
          <rect x="14" y="70" width="16" height="8" rx="2" fill="#059669"/>
          <rect x="34" y="70" width="16" height="8" rx="2" fill="#d97706"/>
          <rect x="54" y="70" width="16" height="8" rx="2" fill="#64748b"/>
          <rect x="74" y="70" width="16" height="8" rx="2" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <rect x="94" y="70" width="16" height="8" rx="2" fill="#059669"/>
          <rect x="114" y="70" width="16" height="8" rx="2" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <rect x="134" y="70" width="18" height="8" rx="2" fill="var(--accent-blue-text)"/>
        </g>
      </svg>`;

    case 'block_puzzle':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#2563eb" fill-opacity="0.09"/>
        <g transform="translate(36,12)">
          <rect x="0" y="0" width="104" height="80" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <rect x="8" y="8" width="16" height="16" rx="3" fill="#2563eb"/>
          <rect x="26" y="8" width="16" height="16" rx="3" fill="#2563eb"/>
          <rect x="26" y="26" width="16" height="16" rx="3" fill="#2563eb"/>
          <rect x="8" y="44" width="16" height="16" rx="3" fill="#059669"/>
          <rect x="26" y="44" width="16" height="16" rx="3" fill="#059669"/>
          <rect x="44" y="44" width="16" height="16" rx="3" fill="#059669"/>
          <rect x="62" y="44" width="16" height="16" rx="3" fill="#059669" opacity="0.4" stroke="#059669" stroke-dasharray="2 2"/>
          <rect x="80" y="44" width="16" height="16" rx="3" fill="#059669" opacity="0.4" stroke="#059669" stroke-dasharray="2 2"/>
          <rect x="62" y="18" width="16" height="16" rx="3" fill="#d97706"/>
          <rect x="80" y="18" width="16" height="16" rx="3" fill="#d97706"/>
          <rect x="62" y="62" width="16" height="12" rx="3" fill="#e11d48"/>
          <rect x="80" y="62" width="16" height="12" rx="3" fill="#e11d48"/>
          <g transform="translate(120,16)">
            <rect x="0" y="0" width="48" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>
            <rect x="10" y="10" width="13" height="13" rx="3" fill="#7c3aed"/>
            <rect x="25" y="10" width="13" height="13" rx="3" fill="#7c3aed"/>
            <rect x="10" y="25" width="13" height="13" rx="3" fill="#7c3aed"/>
            <text x="24" y="62" text-anchor="middle" fill="var(--accent-blue-text)" font-size="9.5" font-weight="800">COMBO ×2</text>
          </g>
        </g>
      </svg>`;

    case 'memory_cards':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#059669" fill-opacity="0.09"/>
        <g transform="translate(38,14)">
          <rect x="0" y="6" width="48" height="66" rx="8" fill="var(--bg-surface)" stroke="#059669" stroke-width="2" transform="rotate(-5 24 39)"/>
          <text x="24" y="38" text-anchor="middle" fill="#059669" font-size="14" font-weight="800">H₂O</text>
          <text x="24" y="54" text-anchor="middle" fill="var(--text-secondary)" font-size="8.5" font-weight="700">MOLEKUL</text>
          <rect x="58" y="4" width="48" height="66" rx="8" fill="#2563eb" fill-opacity="0.16" stroke="var(--accent-blue-text)" stroke-width="2"/>
          <text x="82" y="44" text-anchor="middle" fill="var(--accent-blue-text)" font-size="22" font-weight="800">?</text>
          <rect x="116" y="6" width="48" height="66" rx="8" fill="var(--bg-surface)" stroke="#059669" stroke-width="2" transform="rotate(5 140 39)"/>
          <text x="140" y="38" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="800">Kovalen</text>
          <text x="140" y="54" text-anchor="middle" fill="var(--text-secondary)" font-size="8.5" font-weight="700">COCOK</text>
        </g>
      </svg>`;

    case 'number_rush':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#e11d48" fill-opacity="0.09"/>
        <rect x="20" y="14" width="144" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--rose-border)"/>
        <rect x="30" y="24" width="124" height="6" rx="3" fill="#0891b2" opacity="0.25"/>
        <rect x="30" y="24" width="88" height="6" rx="3" fill="#e11d48"/>
        <text x="92" y="52" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800" font-family="monospace">x² − 5x + 6 = ?</text>
        <text x="92" y="75" text-anchor="middle" fill="var(--rose-text)" font-size="10.5" font-weight="800">ARCADE · 4× COMBO</text>
        <g transform="translate(172,16)">
          <rect x="0" y="0" width="22" height="22" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)"/><text x="11" y="15" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800">7</text>
          <rect x="26" y="0" width="22" height="22" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)"/><text x="37" y="15" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800">8</text>
          <rect x="0" y="26" width="22" height="22" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)"/><text x="11" y="41" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800">4</text>
          <rect x="26" y="26" width="22" height="22" rx="5" fill="#e11d48"/><text x="37" y="41" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">5</text>
          <rect x="0" y="52" width="48" height="20" rx="5" fill="#0891b2"/><text x="24" y="65" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">KIRIM</text>
        </g>
      </svg>`;

    case 'periodic_challenge':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#d97706" fill-opacity="0.09"/>
        <g transform="translate(22,15)">
          <rect x="0" y="0" width="18" height="18" rx="3" fill="#059669"/><text x="9" y="12" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">H</text>
          <rect x="176" y="0" width="18" height="18" rx="3" fill="#0891b2"/><text x="185" y="12" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">He</text>
          <rect x="0" y="21" width="18" height="18" rx="3" fill="#e11d48"/><text x="9" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">Li</text>
          <rect x="21" y="21" width="18" height="18" rx="3" fill="#d97706"/><text x="30" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">Be</text>
          <rect x="92" y="21" width="18" height="18" rx="3" fill="#f59e0b"/><text x="101" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">B</text>
          <rect x="113" y="21" width="18" height="18" rx="3" fill="#059669"/><text x="122" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">C</text>
          <rect x="134" y="21" width="18" height="18" rx="3" fill="#059669"/><text x="143" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">N</text>
          <rect x="155" y="21" width="18" height="18" rx="3" fill="#7c3aed"/><text x="164" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">F</text>
          <rect x="176" y="21" width="18" height="18" rx="3" fill="#0891b2"/><text x="185" y="33" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">Ne</text>
          <rect x="0" y="45" width="194" height="28" rx="6" fill="var(--bg-surface)" stroke="var(--amber-border)"/>
          <text x="97" y="63" text-anchor="middle" fill="var(--amber-text)" font-size="11" font-weight="800">118 UNSUR · POSISI &amp; KATEGORI</text>
        </g>
      </svg>`;

    case 'logic_circuit':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#0891b2" fill-opacity="0.09"/>
        <path d="M58 34 H88 M58 70 H88 M142 52 H172" stroke="#0891b2" stroke-width="3" stroke-linecap="round"/>
        <rect x="16" y="20" width="48" height="26" rx="6" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.8"/>
        <text x="40" y="37" text-anchor="middle" fill="var(--cyan-text)" font-size="10" font-weight="800">IN: 1</text>
        <rect x="16" y="56" width="48" height="26" rx="6" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.8"/>
        <text x="40" y="73" text-anchor="middle" fill="var(--cyan-text)" font-size="10" font-weight="800">IN: 1</text>
        <path d="M88 26 H118 A26 26 0 0 1 118 78 H88 Z" fill="#0891b2"/>
        <text x="112" y="56" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">AND</text>
        <rect x="172" y="33" width="52" height="38" rx="7" fill="var(--bg-surface)" stroke="#059669" stroke-width="2"/>
        <text x="198" y="51" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="800">OUT</text>
        <text x="198" y="64" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800" font-family="monospace">HIGH 1</text>
      </svg>`;

    case 'science_battle':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#d97706" fill-opacity="0.09"/>
        <g transform="translate(26,14)">
          <rect x="0" y="4" width="66" height="70" rx="8" fill="var(--bg-surface)" stroke="#059669" stroke-width="2" transform="rotate(-5 33 39)"/>
          <text x="33" y="26" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="800">Natrium</text>
          <text x="33" y="46" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">Na</text>
          <text x="33" y="62" text-anchor="middle" fill="var(--text-secondary)" font-size="9" font-weight="700">PWR 72</text>
          <rect x="122" y="4" width="66" height="70" rx="8" fill="var(--bg-surface)" stroke="#e11d48" stroke-width="2" transform="rotate(5 155 39)"/>
          <text x="155" y="26" text-anchor="middle" fill="#e11d48" font-size="10.5" font-weight="800">GLBB</text>
          <text x="155" y="46" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">a ≠ 0</text>
          <text x="155" y="62" text-anchor="middle" fill="var(--text-secondary)" font-size="9" font-weight="700">AI PWR 85</text>
          <circle cx="94" cy="39" r="16" fill="#d97706"/>
          <text x="94" y="43" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">VS</text>
        </g>
      </svg>`;

    case 'escape_lab':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#059669" fill-opacity="0.09"/>
        <rect x="18" y="14" width="136" height="76" rx="9" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <line x1="28" y1="68" x2="144" y2="68" stroke="var(--border-strong)" stroke-width="1.5"/>
        <circle cx="48" cy="44" r="14" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="1.8"/>
        <text x="48" y="48" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="800">1</text>
        <circle cx="86" cy="40" r="14" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
        <text x="86" y="44" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="800">2</text>
        <circle cx="124" cy="46" r="14" fill="#d97706" fill-opacity="0.2" stroke="#d97706" stroke-width="1.8"/>
        <text x="124" y="50" text-anchor="middle" fill="#d97706" font-size="10.5" font-weight="800">3</text>
        <rect x="164" y="16" width="58" height="72" rx="8" fill="var(--bg-surface)" stroke="#059669" stroke-width="1.8"/>
        <rect x="172" y="24" width="42" height="18" rx="4" fill="var(--bg-muted-input)"/>
        <text x="193" y="37" text-anchor="middle" fill="#059669" font-size="11" font-weight="800" font-family="monospace">423</text>
        <circle cx="180" cy="56" r="4" fill="var(--border-strong)"/><circle cx="193" cy="56" r="4" fill="var(--border-strong)"/><circle cx="206" cy="56" r="4" fill="var(--border-strong)"/>
        <circle cx="180" cy="70" r="4" fill="var(--border-strong)"/><circle cx="193" cy="70" r="4" fill="#059669"/><circle cx="206" cy="70" r="4" fill="var(--border-strong)"/>
      </svg>`;

    case 'word_search':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#2563eb" fill-opacity="0.09"/>
        <g transform="translate(18,12)">
          <rect x="0" y="0" width="118" height="80" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <rect x="8" y="10" width="100" height="17" rx="8.5" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="1.4"/>
          <path d="M21 61 L71 39" stroke="#2563eb" stroke-width="15" stroke-linecap="round" opacity="0.22"/>
          <text x="21" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="800" font-family="monospace">A</text>
          <text x="46" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="800" font-family="monospace">T</text>
          <text x="71" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="800" font-family="monospace">O</text>
          <text x="96" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="800" font-family="monospace">M</text>
          <text x="21" y="42" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" font-family="monospace">K</text>
          <text x="46" y="42" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800" font-family="monospace">E</text>
          <text x="71" y="42" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800" font-family="monospace">L</text>
          <text x="96" y="42" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" font-family="monospace">R</text>
          <text x="21" y="63" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800" font-family="monospace">S</text>
          <text x="46" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" font-family="monospace">N</text>
          <text x="71" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" font-family="monospace">I</text>
          <text x="96" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" font-family="monospace">P</text>
        </g>
        <g transform="translate(146,16)">
          <rect x="0" y="0" width="76" height="72" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="10" y="18" fill="var(--accent-blue-text)" font-size="9" font-weight="800">TARGET</text>
          <text x="10" y="34" fill="#059669" font-size="10" font-weight="800" text-decoration="line-through">ATOM</text>
          <text x="10" y="49" fill="var(--text-primary)" font-size="10" font-weight="700">SEL</text>
          <text x="10" y="63" fill="var(--text-muted)" font-size="8.5" font-weight="600">8 Arah Drag</text>
        </g>
      </svg>`;

    case 'bio_classification':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#059669" fill-opacity="0.09"/>
        <g transform="translate(20,16)">
          <rect x="0" y="0" width="94" height="33" rx="7" fill="var(--bg-surface)" stroke="#059669" stroke-width="1.5"/>
          <circle cx="18" cy="16" r="7" fill="#059669" opacity="0.8"/><text x="32" y="20" fill="var(--text-primary)" font-size="10" font-weight="700">Zygomycota</text>
          <rect x="104" y="0" width="96" height="33" rx="7" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.5"/>
          <rect x="115" y="10" width="10" height="13" rx="5" fill="#0891b2" opacity="0.8"/><text x="132" y="20" fill="var(--text-primary)" font-size="10" font-weight="700">Ascomycota</text>
          <rect x="0" y="40" width="94" height="33" rx="7" fill="var(--bg-surface)" stroke="#d97706" stroke-width="1.5"/>
          <path d="M12 58 C12 49 26 49 26 58 Z" fill="#d97706"/><text x="32" y="60" fill="var(--text-primary)" font-size="10" font-weight="700">Basidiomycota</text>
          <rect x="104" y="40" width="96" height="33" rx="7" fill="var(--bg-surface)" stroke="#64748b" stroke-width="1.5"/>
          <path d="M114 60 L120 49 L126 60" fill="none" stroke="#64748b" stroke-width="2"/><text x="132" y="60" fill="var(--text-primary)" font-size="9.5" font-weight="700">Deuteromycota</text>
        </g>
      </svg>`;

    case 'bio_detective':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#059669" fill-opacity="0.09"/>
        <g transform="translate(24,14)">
          <path d="M16 42 C16 14 70 14 70 42 Z" fill="#059669" opacity="0.88"/>
          <rect x="37" y="42" width="12" height="28" rx="4" fill="#059669" opacity="0.45"/>
          <circle cx="58" cy="40" r="18" fill="var(--bg-surface)" fill-opacity="0.55" stroke="#d97706" stroke-width="2.5"/>
          <line x1="71" y1="53" x2="84" y2="66" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
          <rect x="100" y="6" width="94" height="20" rx="5" fill="var(--bg-surface)" stroke="var(--emerald-border)"/><text x="108" y="19" fill="var(--emerald-text)" font-size="9.5" font-weight="700">01. Hifa &amp; Spora</text>
          <rect x="100" y="30" width="94" height="20" rx="5" fill="var(--bg-surface)" stroke="var(--border-hairline)"/><text x="108" y="43" fill="var(--text-secondary)" font-size="9.5" font-weight="700">02. Habitat Kayu</text>
          <rect x="100" y="54" width="94" height="20" rx="5" fill="var(--bg-surface)" stroke="var(--border-hairline)"/><text x="108" y="67" fill="var(--text-secondary)" font-size="9.5" font-weight="700">03. Spesies Fungi</text>
        </g>
      </svg>`;

    case 'bio_lifecycle':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#059669" fill-opacity="0.09"/>
        <circle cx="120" cy="52" r="32" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="88" y="10" width="64" height="22" rx="6" fill="var(--bg-surface)" stroke="#059669" stroke-width="1.8"/>
        <text x="120" y="24" text-anchor="middle" fill="#059669" font-size="10" font-weight="800">Spora (n)</text>
        <rect x="26" y="58" width="76" height="24" rx="6" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.8"/>
        <text x="64" y="74" text-anchor="middle" fill="#0891b2" font-size="9.5" font-weight="800">Dikariotik n+n</text>
        <rect x="138" y="58" width="76" height="24" rx="6" fill="var(--bg-surface)" stroke="#d97706" stroke-width="1.8"/>
        <text x="176" y="74" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="800">Zigot (2n)</text>
      </svg>`;

    case 'phy_racing':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#2563eb" fill-opacity="0.09"/>
        <rect x="16" y="58" width="208" height="26" rx="5" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <line x1="26" y1="71" x2="212" y2="71" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="6 5"/>
        <rect x="40" y="42" width="46" height="18" rx="5" fill="#2563eb"/>
        <rect x="50" y="34" width="24" height="10" rx="3" fill="#60a5fa"/>
        <circle cx="51" cy="61" r="6" fill="#0f172a"/><circle cx="75" cy="61" r="6" fill="#0f172a"/>
        <line x1="20" y1="49" x2="36" y2="49" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
        <line x1="196" y1="24" x2="196" y2="58" stroke="#e11d48" stroke-width="2.5"/>
        <rect x="196" y="24" width="18" height="12" rx="2" fill="#e11d48"/>
        <text x="120" y="26" text-anchor="middle" fill="var(--accent-blue-text)" font-size="11" font-weight="800" font-family="monospace">s = v₀t + ½at²</text>
      </svg>`;

    case 'phy_simulator':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#2563eb" fill-opacity="0.09"/>
        <rect x="20" y="16" width="92" height="72" rx="9" fill="var(--bg-surface)" stroke="var(--accent-blue-border)"/>
        <text x="32" y="36" fill="var(--text-muted)" font-size="9.5" font-weight="700">v₀ (m/s)</text>
        <rect x="32" y="42" width="68" height="6" rx="3" fill="#2563eb" opacity="0.25"/>
        <rect x="32" y="42" width="42" height="6" rx="3" fill="#2563eb"/><circle cx="74" cy="45" r="5" fill="#2563eb"/>
        <text x="32" y="65" fill="var(--text-muted)" font-size="9.5" font-weight="700">a (m/s²)</text>
        <rect x="32" y="71" width="68" height="6" rx="3" fill="#0891b2" opacity="0.25"/>
        <rect x="32" y="71" width="54" height="6" rx="3" fill="#0891b2"/><circle cx="86" cy="74" r="5" fill="#0891b2"/>
        <rect x="124" y="16" width="96" height="72" rx="9" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <path d="M136 74 Q168 68 206 30" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="206" cy="30" r="4.5" fill="#059669"/>
        <text x="172" y="80" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5" font-weight="700">KALIBRASI GLBB</text>
      </svg>`;

    case 'phy_graph':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#2563eb" fill-opacity="0.09"/>
        <rect x="20" y="14" width="94" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <path d="M32 76 V26 M32 76 H102" stroke="var(--border-strong)" stroke-width="1.5"/>
        <path d="M32 76 Q70 72 98 28" fill="none" stroke="#2563eb" stroke-width="2.5"/>
        <text x="67" y="25" text-anchor="middle" fill="var(--accent-blue-text)" font-size="9.5" font-weight="800">Grafik s-t</text>
        <rect x="126" y="14" width="94" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <path d="M138 76 V26 M138 76 H208" stroke="var(--border-strong)" stroke-width="1.5"/>
        <polygon points="138,76 202,34 202,76" fill="#0891b2" fill-opacity="0.2"/>
        <line x1="138" y1="76" x2="202" y2="34" stroke="#0891b2" stroke-width="2.5"/>
        <text x="173" y="25" text-anchor="middle" fill="var(--cyan-text)" font-size="9.5" font-weight="800">Grafik v-t</text>
      </svg>`;

    case 'chem_periodic':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#d97706" fill-opacity="0.09"/>
        <g transform="translate(26,16)">
          <rect x="0" y="0" width="22" height="22" rx="4" fill="#e11d48" opacity="0.85"/>
          <rect x="26" y="0" width="22" height="22" rx="4" fill="#d97706" opacity="0.85"/>
          <rect x="52" y="0" width="22" height="22" rx="4" fill="#f59e0b" opacity="0.85"/>
          <rect x="78" y="0" width="22" height="22" rx="4" fill="#f59e0b" opacity="0.85"/>
          <rect x="0" y="26" width="22" height="22" rx="4" fill="#e11d48" opacity="0.85"/>
          <rect x="26" y="26" width="22" height="22" rx="4" fill="#d97706" opacity="0.85"/>
          <rect x="52" y="26" width="22" height="22" rx="4" fill="#059669" stroke="#fff" stroke-width="1.8"/>
          <rect x="78" y="26" width="22" height="22" rx="4" fill="#0891b2" opacity="0.85"/>
          <rect x="116" y="0" width="72" height="72" rx="9" fill="var(--bg-surface)" stroke="#d97706" stroke-width="2"/>
          <text x="130" y="18" fill="var(--text-muted)" font-size="9.5" font-weight="700">26</text>
          <text x="152" y="42" text-anchor="middle" fill="#d97706" font-size="22" font-weight="800">Fe</text>
          <text x="152" y="60" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5" font-weight="700">Transisi · d</text>
        </g>
      </svg>`;

    case 'chem_battle':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#d97706" fill-opacity="0.09"/>
        <rect x="20" y="15" width="78" height="74" rx="8" fill="var(--bg-surface)" stroke="#d97706" stroke-width="1.8"/>
        <circle cx="59" cy="44" r="18" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle cx="59" cy="44" r="6" fill="#d97706"/>
        <text x="59" y="78" text-anchor="middle" fill="var(--text-primary)" font-size="10.5" font-weight="800">Na · r = 190 pm</text>
        <rect x="142" y="15" width="78" height="74" rx="8" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.8"/>
        <circle cx="181" cy="44" r="15" fill="none" stroke="#0891b2" stroke-width="1.5"/>
        <circle cx="181" cy="44" r="6" fill="#0891b2"/>
        <text x="181" y="78" text-anchor="middle" fill="var(--text-primary)" font-size="10.5" font-weight="800">Cl · EN 3.16</text>
        <circle cx="120" cy="52" r="14" fill="#e11d48"/>
        <text x="120" y="56" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">VS</text>
      </svg>`;

    case 'chem_bonding':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#d97706" fill-opacity="0.09"/>
        <circle cx="68" cy="52" r="28" fill="var(--bg-surface)" stroke="#d97706" stroke-width="2"/>
        <text x="68" y="57" text-anchor="middle" fill="#d97706" font-size="14" font-weight="800">Na⁺</text>
        <circle cx="172" cy="52" r="28" fill="var(--bg-surface)" stroke="#059669" stroke-width="2"/>
        <text x="172" y="57" text-anchor="middle" fill="#059669" font-size="14" font-weight="800">Cl⁻</text>
        <path d="M98 42 Q120 22 142 42" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <circle cx="120" cy="30" r="4" fill="#2563eb"/>
        <text x="120" y="88" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-weight="800">TRANSFER ELEKTRON OKTET</text>
      </svg>`;

    case 'math_quest':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#e11d48" fill-opacity="0.09"/>
        <rect x="22" y="14" width="196" height="36" rx="8" fill="var(--bg-surface)" stroke="var(--rose-border)"/>
        <text x="120" y="37" text-anchor="middle" fill="var(--text-primary)" font-size="14" font-weight="800" font-family="monospace">D = b² − 4ac</text>
        <rect x="22" y="58" width="60" height="30" rx="6" fill="var(--bg-surface)" stroke="#059669"/><text x="52" y="77" text-anchor="middle" fill="#059669" font-size="11" font-weight="800">D &gt; 0</text>
        <rect x="90" y="58" width="60" height="30" rx="6" fill="var(--bg-surface)" stroke="#d97706"/><text x="120" y="77" text-anchor="middle" fill="#d97706" font-size="11" font-weight="800">D = 0</text>
        <rect x="158" y="58" width="60" height="30" rx="6" fill="var(--bg-surface)" stroke="#e11d48"/><text x="188" y="77" text-anchor="middle" fill="#e11d48" font-size="11" font-weight="800">D &lt; 0</text>
      </svg>`;

    case 'math_parabola':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#e11d48" fill-opacity="0.09"/>
        <rect x="24" y="12" width="192" height="80" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <line x1="120" y1="16" x2="120" y2="88" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="32" y1="68" x2="208" y2="68" stroke="var(--border-strong)" stroke-width="1"/>
        <path d="M52 22 Q120 112 188 22" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M62 20 Q120 114 178 20" fill="none" stroke="#e11d48" stroke-width="2.6"/>
        <circle cx="120" cy="67" r="4" fill="#e11d48"/>
      </svg>`;

    case 'math_roots':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#e11d48" fill-opacity="0.09"/>
        <rect x="20" y="14" width="200" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
        <line x1="32" y1="58" x2="208" y2="58" stroke="var(--border-strong)" stroke-width="2"/>
        <path d="M52 22 Q120 102 188 22" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <circle cx="79" cy="58" r="8" fill="#e11d48" fill-opacity="0.2" stroke="#e11d48" stroke-width="2"/>
        <circle cx="161" cy="58" r="8" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="2"/>
        <text x="79" y="79" text-anchor="middle" fill="#e11d48" font-size="10" font-weight="800">x₁ = -2</text>
        <text x="161" y="79" text-anchor="middle" fill="#059669" font-size="10" font-weight="800">x₂ = 3</text>
      </svg>`;

    case 'conversion':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#0891b2" fill-opacity="0.09"/>
        <rect x="20" y="14" width="90" height="34" rx="7" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.6"/>
        <text x="65" y="35" text-anchor="middle" fill="var(--cyan-text)" font-size="13" font-weight="800" font-family="monospace">1011₂</text>
        <path d="M114 31 H126" stroke="#0891b2" stroke-width="2" stroke-linecap="round"/>
        <rect x="130" y="14" width="90" height="34" rx="7" fill="var(--bg-surface)" stroke="#059669" stroke-width="1.6"/>
        <text x="175" y="35" text-anchor="middle" fill="#059669" font-size="13" font-weight="800" font-family="monospace">11₁₀</text>
        <rect x="20" y="56" width="90" height="34" rx="7" fill="var(--bg-surface)" stroke="#d97706" stroke-width="1.6"/>
        <text x="65" y="77" text-anchor="middle" fill="#d97706" font-size="13" font-weight="800" font-family="monospace">13₈</text>
        <rect x="130" y="56" width="90" height="34" rx="7" fill="var(--bg-surface)" stroke="#2563eb" stroke-width="1.6"/>
        <text x="175" y="77" text-anchor="middle" fill="#2563eb" font-size="13" font-weight="800" font-family="monospace">B₁₆</text>
      </svg>`;

    case 'battle':
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#0891b2" fill-opacity="0.09"/>
        <rect x="34" y="13" width="172" height="78" rx="9" fill="var(--bg-surface)" stroke="var(--cyan-border)"/>
        <text x="136" y="33" text-anchor="end" fill="#d97706" font-size="9.5" font-weight="800" font-family="monospace">carry ¹ ¹</text>
        <text x="150" y="48" text-anchor="end" fill="var(--text-primary)" font-size="13.5" font-weight="800" font-family="monospace">  1 0 1 1₂</text>
        <text x="150" y="64" text-anchor="end" fill="var(--cyan-text)" font-size="13.5" font-weight="800" font-family="monospace">+ 0 1 1 0₂</text>
        <line x1="68" y1="69" x2="156" y2="69" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="150" y="83" text-anchor="end" fill="#059669" font-size="13.5" font-weight="800" font-family="monospace">1 0 0 0 1₂</text>
        <text x="182" y="64" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-weight="800">ALU</text>
      </svg>`;

    case 'builder':
    default:
      return `<svg viewBox="0 0 240 104" class="gc-thumb-svg" aria-hidden="true">
        <rect width="240" height="104" fill="var(--bg-muted-input)"/>
        <rect width="240" height="104" fill="#0891b2" fill-opacity="0.09"/>
        <line x1="62" y1="52" x2="178" y2="52" stroke="#0891b2" stroke-width="2.5"/>
        <rect x="18" y="32" width="52" height="40" rx="7" fill="var(--bg-surface)" stroke="#0891b2" stroke-width="1.8"/>
        <text x="44" y="50" text-anchor="middle" fill="var(--cyan-text)" font-size="9.5" font-weight="800">INPUT</text>
        <text x="44" y="62" text-anchor="middle" fill="var(--text-muted)" font-size="8.5" font-weight="700">Sensor</text>
        <rect x="90" y="22" width="60" height="60" rx="8" fill="#0891b2"/>
        <text x="120" y="47" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">CPU</text>
        <text x="120" y="62" text-anchor="middle" fill="#e0f2fe" font-size="8.5" font-weight="700">ALU · CU</text>
        <rect x="170" y="32" width="52" height="40" rx="7" fill="var(--bg-surface)" stroke="#059669" stroke-width="1.8"/>
        <text x="196" y="50" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="800">OUTPUT</text>
        <text x="196" y="62" text-anchor="middle" fill="var(--text-muted)" font-size="8.5" font-weight="700">Monitor</text>
      </svg>`;
  }
}

/**
 * Helper terpadu untuk menampilkan tab "Game Edukasi" di dalam halaman laboratorium tiap mata pelajaran.
 */
export function mountSubjectGameArena(hostEl, { subjectId, accentActiveClass = 'is-active', onInteract }) {
  const subjectGames = GAME_CATALOG.filter((g) => g.subjectId === subjectId && !g.isCreative);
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
 * Halaman Utama GAME CENTER DIGIQUEST (Creative Mini Games + Subject Games)
 */
export function renderGameCenterView(rootEl, ctx) {
  let categoryFilter = 'all'; // 'all' | 'Puzzle' | 'Arcade' | 'Memory' | 'Strategy' | 'Adventure' | 'Science'
  let collectionFilter = 'all'; // 'all' | 'creative' | 'biology' | 'physics' | 'chemistry' | 'mathematics' | 'informatics'
  let searchQuery = '';
  let activeTab = 'arena'; // 'arena' | 'leaderboard' | 'progress' | 'achievements'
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
          <p style="font-size:11px;color:var(--text-muted);">${summary.subjectsCovered} bidang aktif dimainkan</p>
        </div>
        <div class="gamify-metric">
          <span style="font-size:11px;color:var(--text-muted);">Akumulasi Skor Terbaik</span>
          <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--amber-text);">${summary.totalBestScore} pts</p>
          <p style="font-size:11px;color:var(--text-muted);">${summary.totalPlays} total sesi dimainkan</p>
        </div>
        <div class="gamify-metric">
          <span style="font-size:11px;color:var(--text-muted);">Lencana Achievement</span>
          <p class="font-mono tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;">${g.unlockedAchievements.length}/${ACHIEVEMENTS.length}</p>
          <p style="font-size:11px;color:var(--text-muted);">Streak belajar ${g.streakDays} hari</p>
        </div>
      </div>
      <div style="margin-top:12px;">
        <div class="progress-track">
          <div class="progress-fill" style="width:${lvl.percent}%;background-color:#0891b2;"></div>
        </div>
      </div>
    `;
  }

  function renderDailyBannerHtml() {
    const g = loadGamification();
    const daily = getDailyChallengeInfo(g);
    const gm = daily.game;
    if (!gm) return '';

    return `
      <section class="card gc-daily-banner">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
          <div style="display:flex;align-items:center;gap:14px;min-width:0;flex:1;">
            <div class="subject-icon-box" style="width:46px;height:46px;background:var(--amber-soft);border-color:var(--amber-border);color:var(--amber-text);flex-shrink:0;">
              ${iconHtml('Zap', 22)}
            </div>
            <div style="min-width:0;">
              <p class="font-mono" style="font-size:11.5px;font-weight:700;color:var(--amber-text);">
                DAILY CHALLENGE · ${escapeHtml(daily.date)} · +${daily.bonusXp} BONUS XP
              </p>
              <h2 style="font-size:17px;font-weight:700;margin-top:2px;">
                ${escapeHtml(gm.title)} <span style="font-size:12.5px;font-weight:600;color:var(--text-muted);">(${escapeHtml(gm.category)} · Rekomendasi: ${daily.difficulty.toUpperCase()})</span>
              </h2>
              <p style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
                ${
                  daily.completed
                    ? `Selesai hari ini! Skor ${daily.completion.score} pts (${daily.completion.accuracy}% akurat).`
                    : 'Selesaikan minimal akurasi 50% pada game ini hari ini untuk mengklaim bonus XP dan lencana Daily Quest Finisher.'
                }
              </p>
            </div>
          </div>
          <button type="button" data-gc-play="${gm.id}" class="btn ${daily.completed ? 'btn-secondary' : 'btn-primary'} btn-sm">
            ${iconHtml(daily.completed ? 'CheckCircle2' : 'Play', 14)}
            <span>${daily.completed ? 'Mainkan Ulang' : 'Mainkan Tantangan'}</span>
          </button>
        </div>
      </section>
    `;
  }

  function getFilteredGames() {
    const q = searchQuery.trim().toLowerCase();
    return GAME_CATALOG.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (collectionFilter === 'creative' && !item.isCreative) return false;
      if (collectionFilter !== 'all' && collectionFilter !== 'creative' && item.subjectId !== collectionFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.category} ${item.subjectName} ${item.mechanic} ${item.topic} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCatalogCardsHtml() {
    const g = loadGamification();
    const filtered = getFilteredGames();

    if (filtered.length === 0) {
      return `
        <div class="card" style="grid-column:1 / -1;text-align:center;padding:28px;">
          <p style="font-size:14.5px;font-weight:700;">Tidak ada game yang cocok dengan filter saat ini.</p>
          <p style="margin-top:4px;font-size:12.5px;color:var(--text-muted);">Ubah kategori, mata pelajaran, atau kata kunci pencarian.</p>
        </div>
      `;
    }

    return filtered
      .map((gm) => {
        const sub = SUBJECT_MAP[gm.subjectId];
        const rec = g.bestGameScores[gm.id] || { score: 0, accuracy: 0, plays: 0, difficulty: 'easy' };
        const isCurrent = activeGameId === gm.id;
        return `
          <article class="card gc-game-card ${isCurrent ? 'is-running' : ''}">
            <div>
              <div class="gc-thumb-wrap">
                ${renderGameThumbnailSvg(gm)}
              </div>

              <div style="margin-top:12px;">
                <p style="font-size:11.5px;font-weight:700;color:var(--cyan-text);">
                  ${escapeHtml(gm.category)} · ${escapeHtml(gm.subjectName)}${gm.isCreative ? ' · Koleksi Kreatif' : ''}
                </p>
                <h3 style="margin-top:3px;font-size:16.5px;font-weight:700;line-height:1.25;">${escapeHtml(gm.title)}</h3>
              </div>

              <p style="margin-top:8px;font-size:13px;line-height:1.55;color:var(--text-secondary);">
                ${escapeHtml(gm.description)}
              </p>
              <p style="margin-top:8px;font-size:11.5px;color:var(--text-muted);">
                Mekanisme: <strong style="color:var(--text-primary);">${escapeHtml(gm.mechanic)}</strong> · Easy · Medium · Hard
              </p>
            </div>

            <div class="subject-card-foot" style="margin-top:14px;">
              <div class="tabular-nums" style="font-size:12px;color:var(--text-muted);">
                ${
                  rec.plays > 0
                    ? `<span style="font-weight:700;color:var(--emerald-text);">Rekor: ${rec.score}</span> · <span>${rec.accuracy}%</span> · <span>${rec.plays}×</span>`
                    : `<span>Siap dimainkan</span>`
                }
              </div>

              <div style="display:flex;gap:6px;">
                ${
                  sub
                    ? `<button type="button" data-gc-open-lab="${gm.subjectId}" class="btn btn-secondary btn-sm" title="Buka laboratorium ${escapeHtml(sub.name)}"><span>Lab</span></button>`
                    : ''
                }
                <button type="button" data-gc-play="${gm.id}" class="btn btn-primary btn-sm">
                  ${iconHtml('Play', 14)}
                  <span>${isCurrent ? 'Aktif' : 'Play Now'}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderLeaderboardPanelHtml() {
    const g = loadGamification();
    const rows = getLeaderboardEntries(g);
    const lvl = computeLevelInfo(g.xp);

    return `
      <div class="card animate-enter" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="font-size:17px;font-weight:700;">Leaderboard Skor Terbaik DIGIQUEST</h2>
            <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
              Peringkat rekor tertinggi dari game yang sudah kamu mainkan di perangkat ini (Level ${lvl.level} · ${lvl.xp} XP).
            </p>
          </div>
          <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--amber-text);">${rows.length}/${GAME_CATALOG.length} Game Tercatat</span>
        </div>

        ${
          rows.length === 0
            ? `<div class="subcard" style="padding:22px;text-align:center;">
                <p style="font-size:14px;font-weight:600;">Belum ada skor tercatat di Leaderboard.</p>
                <p style="margin-top:4px;font-size:12.5px;color:var(--text-muted);">Mainkan salah satu mini game di Arena Game untuk mencetak rekor pertamamu!</p>
              </div>`
            : `<div style="overflow-x:auto;">
                <table class="gc-table">
                  <thead>
                    <tr>
                      <th>Peringkat</th>
                      <th>Nama Game</th>
                      <th>Kategori</th>
                      <th>Tingkat</th>
                      <th>Akurasi</th>
                      <th>Sesi</th>
                      <th style="text-align:right;">High Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rows
                      .map(
                        (r, i) => `
                      <tr>
                        <td class="font-mono tabular-nums" style="font-weight:800;color:${
                          i === 0 ? 'var(--amber-text)' : i === 1 ? 'var(--cyan-text)' : i === 2 ? 'var(--emerald-text)' : 'var(--text-muted)'
                        };">#${i + 1}</td>
                        <td>
                          <p style="font-weight:700;">${escapeHtml(r.title)}</p>
                          <p style="font-size:11px;color:var(--text-muted);">${escapeHtml(r.subjectName)}</p>
                        </td>
                        <td>${escapeHtml(r.category)}</td>
                        <td style="text-transform:capitalize;">${escapeHtml(r.difficulty)}</td>
                        <td class="font-mono tabular-nums">${r.accuracy}%</td>
                        <td class="font-mono tabular-nums">${r.plays}×</td>
                        <td class="font-mono tabular-nums" style="text-align:right;font-weight:800;color:var(--emerald-text);">${r.score} pts</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`
        }
      </div>
    `;
  }

  function getCategoryAccentColor(category) {
    const map = {
      Puzzle: '#2563eb',
      Arcade: '#e11d48',
      Memory: '#059669',
      Strategy: '#d97706',
      Adventure: '#7c3aed',
      Science: '#0891b2',
    };
    return map[category] || '#2563eb';
  }

  function formatHistoryDateTime(rec) {
    if (rec?.playedAt) {
      const dt = new Date(rec.playedAt);
      if (!Number.isNaN(dt.getTime())) {
        try {
          const datePart = dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
          const timePart = dt.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
          return `${datePart} · ${timePart}`;
        } catch {
          // Fallback to date string
        }
      }
    }
    if (rec?.date) {
      const parsed = new Date(`${rec.date}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        try {
          return parsed.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        } catch {
          return rec.date;
        }
      }
      return rec.date;
    }
    return 'Tanggal tidak tercatat';
  }

  function formatDifficultyLabel(diff) {
    const val = String(diff || 'easy').toLowerCase();
    if (val === 'hard') return 'Hard';
    if (val === 'medium') return 'Medium';
    return 'Easy';
  }

  function renderProgressHistoryPanelHtml() {
    const g = loadGamification();
    const catStats = getCategoryProgress(g);
    const history = Array.isArray(g.recentRecords) ? g.recentRecords : [];
    const totalPlayedGames = catStats.reduce((sum, c) => sum + c.playedGames, 0);

    return `
      <div class="gc-progress-layout animate-enter">
        <section class="card gc-progress-panel">
          <div class="gc-panel-head">
            <div style="min-width:0;">
              <h2 style="font-size:16.5px;font-weight:700;color:var(--text-primary);">Progres Kategori Permainan</h2>
              <p style="margin-top:3px;font-size:12.5px;color:var(--text-muted);line-height:1.45;">
                Persentase game yang telah kamu selesaikan pada tiap genre edukatif.
              </p>
            </div>
            <span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--cyan-text);flex-shrink:0;">
              ${totalPlayedGames}/${GAME_CATALOG.length} Game
            </span>
          </div>

          <div class="gc-cat-list">
            ${catStats
              .map((c) => {
                const accent = getCategoryAccentColor(c.category);
                return `
                  <div class="subcard gc-cat-item">
                    <div class="gc-cat-top">
                      <strong class="gc-cat-name">${escapeHtml(c.category)}</strong>
                      <span class="gc-cat-pct font-mono tabular-nums" style="color:${accent};">
                        ${c.percent}%
                      </span>
                    </div>

                    <div class="progress-track" role="progressbar" aria-valuenow="${c.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres ${escapeHtml(c.category)}">
                      <div class="progress-fill" style="width:${c.percent}%;background-color:${accent};"></div>
                    </div>

                    <div class="gc-cat-meta">
                      <span class="tabular-nums">${c.playedGames}/${c.totalGames} game dimainkan</span>
                      <span class="font-mono tabular-nums">
                        ${c.playedGames > 0 ? `Skor ${c.totalScore} pts · Akurasi ${c.avgAccuracy}%` : 'Belum ada skor'}
                      </span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <section class="card gc-progress-panel">
          <div class="gc-panel-head">
            <div style="min-width:0;">
              <h2 style="font-size:16.5px;font-weight:700;color:var(--text-primary);">Riwayat Permainan Terbaru</h2>
              <p style="margin-top:3px;font-size:12.5px;color:var(--text-muted);line-height:1.45;">
                Catatan sesi permainan terakhir lengkap dengan skor, status, dan waktu bermain.
              </p>
            </div>
            ${
              history.length > 0
                ? `<span class="font-mono tabular-nums" style="font-size:12px;font-weight:700;color:var(--emerald-text);flex-shrink:0;">${history.length} Sesi</span>`
                : ''
            }
          </div>

          ${
            history.length === 0
              ? `<div class="subcard gc-empty-state">
                  <div class="subject-icon-box" style="width:44px;height:44px;background:var(--cyan-soft);border-color:var(--cyan-border);color:var(--cyan-text);margin:0 auto;">
                    ${iconHtml('Gamepad2', 20)}
                  </div>
                  <p style="margin-top:10px;font-size:14.5px;font-weight:700;color:var(--text-primary);">Belum ada riwayat permainan</p>
                  <p style="margin-top:4px;font-size:12.5px;color:var(--text-muted);max-width:42ch;margin-inline:auto;line-height:1.5;">
                    Selesaikan satu sesi permainan di Arena Game untuk mencatat skor, akurasi, tanggal bermain, serta progres kategori secara otomatis.
                  </p>
                  <div style="margin-top:14px;">
                    <button type="button" data-gc-goto-arena="true" class="btn btn-primary btn-sm">
                      ${iconHtml('Play', 14)}
                      <span>Jelajahi Arena Game</span>
                    </button>
                  </div>
                </div>`
              : `<div class="gc-history-list">
                  ${history
                    .map((rec) => {
                      const statusLabel = rec.status || (rec.accuracy >= 80 ? 'Optimal' : 'Selesai');
                      const dateTimeLabel = formatHistoryDateTime(rec);
                      const comboText = rec.bestCombo && rec.bestCombo > 1 ? ` · Kombo ${rec.bestCombo}×` : '';
                      return `
                        <article class="gc-history-item">
                          <div class="gc-history-main">
                            <p class="gc-history-title">${escapeHtml(rec.gameTitle || rec.gameId || 'Permainan')}</p>
                            <p class="gc-history-meta">
                              <span>${escapeHtml(rec.subjectName || 'DIGIQUEST')}</span>
                              <span aria-hidden="true">·</span>
                              <span>${escapeHtml(formatDifficultyLabel(rec.difficulty))}</span>
                              <span aria-hidden="true">·</span>
                              <span style="color:var(--cyan-text);font-weight:600;">${escapeHtml(statusLabel)}</span>
                              <span aria-hidden="true">·</span>
                              <span class="tabular-nums">${escapeHtml(dateTimeLabel)}</span>
                            </p>
                          </div>
                          <div class="gc-history-stats">
                            <strong class="gc-history-score font-mono tabular-nums">${Number(rec.score || 0)} pts</strong>
                            <span class="gc-history-acc font-mono tabular-nums">${Number(rec.accuracy || 0)}% akurat${escapeHtml(comboText)}</span>
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </section>
      </div>
    `;
  }

  function renderAchievementsPanelHtml() {
    const g = loadGamification();
    return `
      <div class="lab-grid-12 animate-enter">
        <section class="card col-span-8">
          <h2 style="font-size:16px;font-weight:700;">Lencana Achievement (${g.unlockedAchievements.length}/${ACHIEVEMENTS.length})</h2>
          <p style="margin-top:2px;font-size:12.5px;color:var(--text-muted);">
            Selesaikan tantangan mini game kreatif dan laboratorium mata pelajaran untuk membuka semua lencana.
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

        <section class="card col-span-4" style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <h2 style="font-size:16px;font-weight:700;">Rekor ${GAME_CATALOG.length} Game</h2>
            <p style="margin-top:2px;font-size:12px;color:var(--text-muted);">
              Ringkasan skor terbaik dan akurasi tiap game.
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:560px;overflow-y:auto;">
            ${GAME_CATALOG.map((gm) => {
              const rec = g.bestGameScores[gm.id] || { score: 0, accuracy: 0, plays: 0 };
              return `
                <div class="subcard" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                  <div style="min-width:0;">
                    <p style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(gm.title)}</p>
                    <p style="font-size:11px;color:var(--text-muted);">${escapeHtml(gm.category)} · ${rec.plays || 0}× main</p>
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

    if (activeTab !== 'arena') {
      activeTab = 'arena';
      renderMain();
    }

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
      if (stageSub) stageSub.textContent = `${meta.category} · ${meta.subjectName} · ${meta.mechanic}`;
      if (stageLabBtn) {
        const hasSubLab = Boolean(SUBJECT_MAP[meta.subjectId]);
        stageLabBtn.classList.toggle('hidden', !hasSubLab);
        if (hasSubLab) stageLabBtn.setAttribute('data-gc-open-lab', meta.subjectId);
      }

      activeGameCleanup = mountFn(stageMount, () => {
        if (SUBJECT_MAP[meta.subjectId]) {
          ctx.actions.markCompleted(meta.subjectId);
        }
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
    const dailyEl = rootEl.querySelector('#gc-daily-host');
    if (dailyEl) {
      dailyEl.innerHTML = renderDailyBannerHtml();
      bindCardButtons(dailyEl);
    }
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
        if (subId && SUBJECT_MAP[subId]) ctx.actions.navigate(subId);
      });
    });
  }

  function renderMain() {
    stopActiveGame();
    const categoryButtons = [
      { id: 'all', label: `Semua (${GAME_CATALOG.length})` },
      ...GAME_CATEGORIES.map((cat) => ({
        id: cat,
        label: `${cat} (${GAME_CATALOG.filter((g) => g.category === cat).length})`,
      })),
    ];

    const collectionOptions = [
      { id: 'all', label: 'Semua Koleksi' },
      { id: 'creative', label: `Creative Mini Games (${GAME_CATALOG.filter((g) => g.isCreative).length})` },
      { id: 'biology', label: 'Biologi' },
      { id: 'physics', label: 'Fisika' },
      { id: 'chemistry', label: 'Kimia' },
      { id: 'mathematics', label: 'Matematika' },
      { id: 'informatics', label: 'Informatika' },
    ];

    rootEl.innerHTML = `
      <div class="page-container animate-enter">
        <div class="lab-header">
          <div class="lab-header-top">
            <button type="button" class="btn btn-secondary btn-sm" id="gc-back-btn">
              ${iconHtml('ArrowLeft', 14)}
              <span>Kembali ke Beranda</span>
            </button>
            <span class="font-mono" style="font-size:12px;font-weight:600;color:var(--cyan-text);">${GAME_CATALOG.length} Game · ${GAME_CATEGORIES.length} Genre Edukatif</span>
          </div>

          <div class="lab-title-row">
            <div class="subject-icon-box" style="width:48px;height:48px;background:var(--cyan-soft);border-color:var(--cyan-border);color:var(--cyan-text);">
              ${iconHtml('Gamepad2', 24)}
            </div>
            <div>
              <p class="section-kicker" style="color:var(--cyan-text);">DIGIQUEST · Creative Mini Games Collection</p>
              <h1 class="lab-title">Game Center DIGIQUEST</h1>
              <p class="lab-intro">
                Jelajahi ${GAME_CATALOG.length} permainan interaktif mulai dari puzzle kata, block spatial, memory card 3D, arkade hitung cepat, duel kartu strategi, sirkuit logika, hingga escape lab.
              </p>
            </div>
          </div>
        </div>

        <section class="card" id="gc-hud-host">
          ${renderHudHtml()}
        </section>

        <div id="gc-daily-host">
          ${renderDailyBannerHtml()}
        </div>

        <div class="tab-bar" role="tablist" aria-label="Tampilan Game Center">
          <button type="button" role="tab" aria-selected="${activeTab === 'arena'}" data-gc-tab="arena" class="tab-btn ${
            activeTab === 'arena' ? 'is-active-cyan' : ''
          }">Arena Game (${GAME_CATALOG.length})</button>
          <button type="button" role="tab" aria-selected="${activeTab === 'leaderboard'}" data-gc-tab="leaderboard" class="tab-btn ${
            activeTab === 'leaderboard' ? 'is-active-cyan' : ''
          }">Leaderboard</button>
          <button type="button" role="tab" aria-selected="${activeTab === 'progress'}" data-gc-tab="progress" class="tab-btn ${
            activeTab === 'progress' ? 'is-active-cyan' : ''
          }">Riwayat &amp; Progres</button>
          <button type="button" role="tab" aria-selected="${activeTab === 'achievements'}" data-gc-tab="achievements" class="tab-btn ${
            activeTab === 'achievements' ? 'is-active-cyan' : ''
          }">Pencapaian (${ACHIEVEMENTS.length})</button>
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
          <section style="display:flex;flex-direction:column;gap:14px;">
            <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                <div style="display:flex;flex-wrap:wrap;gap:6px;" role="group" aria-label="Filter kategori game">
                  ${categoryButtons
                    .map(
                      (cb) => `
                    <button type="button" data-gc-cat="${cb.id}" class="btn btn-secondary btn-sm ${
                        categoryFilter === cb.id ? 'is-active' : ''
                      }">${escapeHtml(cb.label)}</button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="gc-toolbar-row">
                <div style="display:flex;flex-wrap:wrap;gap:6px;" role="group" aria-label="Filter koleksi dan mapel">
                  ${collectionOptions
                    .map(
                      (opt) => `
                    <button type="button" data-gc-col="${opt.id}" class="btn btn-secondary btn-sm ${
                        collectionFilter === opt.id ? 'is-active' : ''
                      }">${escapeHtml(opt.label)}</button>
                  `
                    )
                    .join('')}
                </div>

                <div class="gc-search-box">
                  ${iconHtml('Search', 14, 'color:var(--text-muted);flex-shrink:0;')}
                  <input
                    type="search"
                    id="gc-search-input"
                    value="${escapeHtml(searchQuery)}"
                    placeholder="Cari mini game atau topik..."
                    aria-label="Cari game di Game Center"
                  />
                </div>
              </div>
            </div>

            <div id="gc-catalog-grid" class="subjects-grid">
              ${renderCatalogCardsHtml()}
            </div>
          </section>
        `
            : activeTab === 'leaderboard'
            ? `<section id="gc-leaderboard-host">${renderLeaderboardPanelHtml()}</section>`
            : activeTab === 'progress'
            ? `<section id="gc-progress-host">${renderProgressHistoryPanelHtml()}</section>`
            : `<section id="gc-achievements-host">${renderAchievementsPanelHtml()}</section>`
        }
      </div>
    `;

    rootEl.querySelector('#gc-back-btn')?.addEventListener('click', () => ctx.actions.navigate('home'));
    rootEl.querySelector('#gc-stage-close')?.addEventListener('click', closeActiveGame);
    rootEl.querySelector('#gc-stage-open-lab')?.addEventListener('click', (e) => {
      const subId = e.currentTarget.getAttribute('data-gc-open-lab');
      if (subId && SUBJECT_MAP[subId]) ctx.actions.navigate(subId);
    });

    rootEl.querySelectorAll('[data-gc-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-gc-tab');
        activeGameId = null;
        renderMain();
      });
    });

    rootEl.querySelectorAll('[data-gc-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        categoryFilter = btn.getAttribute('data-gc-cat');
        rootEl.querySelectorAll('[data-gc-cat]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-gc-cat') === categoryFilter)
        );
        refreshCatalogGrid();
      });
    });

    rootEl.querySelectorAll('[data-gc-col]').forEach((btn) => {
      btn.addEventListener('click', () => {
        collectionFilter = btn.getAttribute('data-gc-col');
        rootEl.querySelectorAll('[data-gc-col]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-gc-col') === collectionFilter)
        );
        refreshCatalogGrid();
      });
    });

    rootEl.querySelector('#gc-search-input')?.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      refreshCatalogGrid();
    });

    const dailyHost = rootEl.querySelector('#gc-daily-host');
    if (dailyHost) bindCardButtons(dailyHost);
    const gridEl = rootEl.querySelector('#gc-catalog-grid');
    if (gridEl) bindCardButtons(gridEl);
    rootEl.querySelectorAll('[data-gc-goto-arena]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = 'arena';
        renderMain();
      });
    });
  }

  renderMain();

  const unsubscribe = subscribeGamification(() => {
    refreshHud();
    if (activeTab === 'arena') {
      refreshCatalogGrid();
    } else if (activeTab === 'leaderboard') {
      const lbHost = rootEl.querySelector('#gc-leaderboard-host');
      if (lbHost) lbHost.innerHTML = renderLeaderboardPanelHtml();
    } else if (activeTab === 'progress') {
      const prHost = rootEl.querySelector('#gc-progress-host');
      if (prHost) {
        prHost.innerHTML = renderProgressHistoryPanelHtml();
        prHost.querySelectorAll('[data-gc-goto-arena]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeTab = 'arena';
            renderMain();
          });
        });
      }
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
