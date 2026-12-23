/**
 * Pure domain logic for Ver.3.0:
 * - Full 29-route normalizer (GitHub Pages hash/subpath compatible)
 * - All 8-stage puzzle validators
 * - Exact Stage 3 composite cipher extractor proving "EAST" (vs scrambled trap "ATES")
 * - Staged effects evaluator (E01–E12)
 * - Unified localStorage state management
 */

import { MARTA_CIPHER_ANSWER, MARTA_LETTERS_V3 } from '../data/archiveData';

export type ArchiveRoute =
  | '/'
  | '/about'
  | '/history'
  | '/people'
  | '/preservation'
  | '/news'
  | '/archive'
  | '/archive/photographs'
  | '/archive/correspondence'
  | '/archive/architecture'
  | '/archive/medical'
  | '/archive/inventory'
  | '/documents/clara'
  | '/documents/marta'
  | '/documents/medical-report'
  | '/documents/plan-a'
  | '/documents/plan-b'
  | '/documents/plan-c'
  | '/documents/alber-note'
  | '/documents/edward-report'
  | '/documents/helene-letter'
  | '/research'
  | '/research/overview'
  | '/research/subjects'
  | '/research/observations'
  | '/research/restricted'
  | '/access-log'
  | '/room-07'
  | '/visitor'
  | '/404';

const VALID_ROUTES = new Set<string>([
  '/',
  '/about',
  '/history',
  '/people',
  '/preservation',
  '/news',
  '/archive',
  '/archive/photographs',
  '/archive/correspondence',
  '/archive/architecture',
  '/archive/medical',
  '/archive/inventory',
  '/documents/clara',
  '/documents/marta',
  '/documents/medical-report',
  '/documents/plan-a',
  '/documents/plan-b',
  '/documents/plan-c',
  '/documents/alber-note',
  '/documents/edward-report',
  '/documents/helene-letter',
  '/research',
  '/research/overview',
  '/research/subjects',
  '/research/observations',
  '/research/restricted',
  '/access-log',
  '/room-07',
  '/visitor',
]);

export function normalizeRoute(raw: string): ArchiveRoute {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/\.html$/i, '')
    .replace(/\/+$/, '');

  const withSlash = cleaned === '' ? '/' : cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (withSlash === '/index') return '/';
  if (withSlash === '/archive/room07') return '/archive/inventory';
  if (withSlash === '/documents/plan') return '/documents/plan-a';
  if (withSlash === '/documents/medical') return '/documents/medical-report';
  if (VALID_ROUTES.has(withSlash)) {
    return withSlash as ArchiveRoute;
  }
  return '/404';
}

/**
 * Verifies Stage 3 composite cipher strictly:
 * Uses receiptCode last digit as 1-based position inside folioTag.
 * Chronological sort (dateIso asc) MUST produce "EAST".
 * Misnumbered registry sort (filingOrderLabel) produces "ATES" (wrong!).
 */
export function extractMartaCipherChronological(): string {
  const ordered = [...MARTA_LETTERS_V3].sort((a, b) => a.dateIso.localeCompare(b.dateIso));
  return ordered
    .map((letter) => {
      const lastDigit = Number(letter.receiptCode.slice(-1));
      if (lastDigit !== letter.extractIndex1Based) {
        throw new Error(`Receipt digit mismatch for ${letter.id}`);
      }
      const ch = letter.folioTag[lastDigit - 1];
      if (ch !== letter.expectedChar) {
        throw new Error(
          `Cipher char mismatch for ${letter.id}: expected ${letter.expectedChar}, got ${ch}`
        );
      }
      return ch;
    })
    .join('');
}

export function extractMartaCipherByWrongOrder(): string {
  const scrambled = [...MARTA_LETTERS_V3].sort((a, b) =>
    a.filingOrderLabel.localeCompare(b.filingOrderLabel)
  );
  return scrambled
    .map((letter) => letter.folioTag[Number(letter.receiptCode.slice(-1)) - 1])
    .join('');
}

export function checkStage1(input: string): boolean {
  const norm = input.trim().toUpperCase().replace(/\s+/g, '');
  return norm === 'A-0007' || norm === 'A0007';
}

export function checkStage2(input: string): boolean {
  const norm = input.trim().replace(/\s+/g, '');
  return norm === '1898-02-04' || norm === '1898/02/04' || norm === '1898年2月4日';
}

export function checkStage3(input: string): boolean {
  return input.trim().toUpperCase() === MARTA_CIPHER_ANSWER;
}

export function checkStage4(input: string): boolean {
  const norm = input.trim().replace(/\s+/g, '');
  return norm === '07' || norm === '7' || norm === '第7区画' || norm === '第七保管室';
}

export function checkStage5(input: string): boolean {
  const norm = input.trim().toUpperCase().replace(/\s+/g, '');
  return norm === 'E-04' || norm === 'E04';
}

export function checkStage6(input: string): boolean {
  return input.trim().toUpperCase() === 'HAPPINESS';
}

export interface Stage7Inputs {
  docId: string;
  direction: string;
  roomNo: string;
  subjectId: string;
}

export function checkStage7(inputs: Stage7Inputs): {
  valid: boolean;
  details: { docId: boolean; direction: boolean; roomNo: boolean; subjectId: boolean };
} {
  const details = {
    docId: checkStage1(inputs.docId),
    direction: checkStage3(inputs.direction),
    roomNo: checkStage4(inputs.roomNo),
    subjectId: checkStage5(inputs.subjectId),
  };
  return {
    valid: details.docId && details.direction && details.roomNo && details.subjectId,
    details,
  };
}

export interface StageCompletion {
  s1: boolean; // A-0007
  s2: boolean; // 1898-02-04
  s3: boolean; // EAST
  s4: boolean; // 07
  s5: boolean; // E-04
  s6: boolean; // HAPPINESS
  s7: boolean; // Synthesis lock
  s8: boolean; // Final choice
}

export interface ArchiveStateV3 {
  viewerId: string; // Fictional local identifier (R-001)
  visitedPages: string[];
  viewedDocs: string[];
  stages: StageCompletion;
  authUnlocked: boolean;
  hidden404Seen: boolean;
  triggeredEffects: string[];
  finalChoice: string | null;
  completedAt: string | null;
  revisitedClaraAfterS5: boolean;
}

export const STATE_STORAGE_KEY_V3 = 'aea_archive_state_v3';

export function createInitialStateV3(): ArchiveStateV3 {
  return {
    viewerId: 'R-001',
    visitedPages: [],
    viewedDocs: [],
    stages: {
      s1: false,
      s2: false,
      s3: false,
      s4: false,
      s5: false,
      s6: false,
      s7: false,
      s8: false,
    },
    authUnlocked: false,
    hidden404Seen: false,
    triggeredEffects: [],
    finalChoice: null,
    completedAt: null,
    revisitedClaraAfterS5: false,
  };
}

export function countClearedStages(state: ArchiveStateV3): number {
  return Object.values(state.stages).filter(Boolean).length;
}

export function getNarrativePhase(state: ArchiveStateV3): 1 | 2 | 3 | 4 | 5 {
  if (state.stages.s7 || state.stages.s8) return 5; // 第七の扉
  if (state.stages.s5 || state.stages.s6) return 4; // 介入
  if (state.stages.s3 || state.stages.s4) return 3; // 侵食
  if (state.stages.s1 || state.stages.s2) return 2; // 違和感
  return 1; // 正常
}

/** Evaluates active E01–E12 effects strictly from deterministic progression state */
export function getActiveEffects(state: ArchiveStateV3) {
  return {
    E01_claraShift: state.viewedDocs.includes('A-0003'),
    E02_photoCaptionAnomaly: state.viewedDocs.length >= 3,
    E03_unlistedRoom07Link: state.stages.s3,
    E04_404Anomaly: state.stages.s2 || state.hidden404Seen,
    E05_newsAnomaly: state.stages.s4,
    E06_accessLogR001: state.visitedPages.some((p) => p.startsWith('/research')) || state.stages.s5,
    E07_authBanner: state.authUnlocked,
    E08_claraRevisitLine: state.stages.s5,
    E09_edwardWarning: state.stages.s6,
    E10_hideNavInRoom07: state.stages.s7,
    E11_room07Reveal: state.stages.s7,
    E12_endingTailored: Boolean(state.finalChoice),
  };
}

export function recordVisit(state: ArchiveStateV3, route: ArchiveRoute): ArchiveStateV3 {
  let next = state;
  if (!state.visitedPages.includes(route)) {
    next = { ...next, visitedPages: [...next.visitedPages, route] };
  }
  const docMap: Partial<Record<ArchiveRoute, string>> = {
    '/archive/architecture': 'A-0001',
    '/people': 'A-0002',
    '/documents/clara': 'A-0003',
    '/documents/marta': 'A-0004',
    '/documents/medical-report': 'A-0005',
    '/documents/plan-a': 'A-0006',
    '/documents/plan-b': 'A-0006-B',
    '/documents/plan-c': 'A-0006-C',
  };
  const docId = docMap[route];
  if (docId && !next.viewedDocs.includes(docId)) {
    next = { ...next, viewedDocs: [...next.viewedDocs, docId] };
  }
  if (route === '/404' && !next.hidden404Seen) {
    next = { ...next, hidden404Seen: true };
  }
  if (route === '/documents/clara' && next.stages.s5 && !next.revisitedClaraAfterS5) {
    next = { ...next, revisitedClaraAfterS5: true };
  }
  return next;
}

export function markStageCleared(
  state: ArchiveStateV3,
  stage: keyof StageCompletion
): ArchiveStateV3 {
  const already = state.stages[stage];
  if (already && (stage !== 's6' || state.authUnlocked)) return state;
  return {
    ...state,
    stages: { ...state.stages, [stage]: true },
    authUnlocked: stage === 's6' ? true : state.authUnlocked,
  };
}

export function setFinalEndingChoice(
  state: ArchiveStateV3,
  choiceId: string,
  timestampIso: string
): ArchiveStateV3 {
  return {
    ...state,
    finalChoice: choiceId,
    completedAt: timestampIso,
    stages: { ...state.stages, s8: true },
  };
}

export function parseStoredStateV3(raw: string | null): ArchiveStateV3 {
  const base = createInitialStateV3();
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw) as Partial<ArchiveStateV3>;
    return {
      viewerId: 'R-001',
      visitedPages: Array.isArray(parsed.visitedPages) ? parsed.visitedPages : [],
      viewedDocs: Array.isArray(parsed.viewedDocs) ? parsed.viewedDocs : [],
      stages: {
        s1: Boolean(parsed.stages?.s1),
        s2: Boolean(parsed.stages?.s2),
        s3: Boolean(parsed.stages?.s3),
        s4: Boolean(parsed.stages?.s4),
        s5: Boolean(parsed.stages?.s5),
        s6: Boolean(parsed.stages?.s6),
        s7: Boolean(parsed.stages?.s7),
        s8: Boolean(parsed.stages?.s8),
      },
      authUnlocked: Boolean(parsed.authUnlocked),
      hidden404Seen: Boolean(parsed.hidden404Seen),
      triggeredEffects: Array.isArray(parsed.triggeredEffects) ? parsed.triggeredEffects : [],
      finalChoice: typeof parsed.finalChoice === 'string' ? parsed.finalChoice : null,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : null,
      revisitedClaraAfterS5: Boolean(parsed.revisitedClaraAfterS5),
    };
  } catch {
    return base;
  }
}
