/**
 * Pure domain logic for routes, puzzles, cipher extraction, and archive progress state.
 * Decoupled from React/DOM for deterministic unit testing via node:test.
 */

import { MARTA_CIPHER_SOLUTION, MARTA_LETTERS } from '../data/archiveData';

export type ArchiveRoute =
  | '/'
  | '/about'
  | '/history'
  | '/archive'
  | '/news'
  | '/documents/building'
  | '/documents/owner'
  | '/documents/clara'
  | '/documents/marta'
  | '/documents/medical'
  | '/documents/plan'
  | '/archive/room07'
  | '/research'
  | '/room-07'
  | '/visitor'
  | '/404';

const VALID_ROUTES = new Set<string>([
  '/',
  '/about',
  '/history',
  '/archive',
  '/news',
  '/documents/building',
  '/documents/owner',
  '/documents/clara',
  '/documents/marta',
  '/documents/medical',
  '/documents/plan',
  '/archive/room07',
  '/research',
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
  if (VALID_ROUTES.has(withSlash)) {
    return withSlash as ArchiveRoute;
  }
  return '/404';
}

export function extractMartaCipher(): string {
  const chars: string[] = [];
  for (const letter of MARTA_LETTERS) {
    for (const mark of letter.marks) {
      const paragraph = letter.paragraphs[mark.paragraphIndex];
      if (!paragraph) {
        throw new Error(`Missing paragraph ${mark.paragraphIndex} in ${letter.id}`);
      }
      const ch = paragraph[mark.charIndex];
      if (ch !== mark.expectedChar) {
        throw new Error(
          `Cipher mismatch in ${letter.id} p${mark.paragraphIndex}[${mark.charIndex}]: expected "${mark.expectedChar}", got "${ch}"`
        );
      }
      chars.push(ch);
    }
  }
  return chars.join('');
}

export function isRoom07LookupValid(input: string): boolean {
  const normalized = input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/\.html$/i, '')
    .replace(/\/+$/, '');

  return (
    normalized === '/archive/room07' ||
    normalized === 'archive/room07' ||
    normalized === 'room07' ||
    normalized === 'room-07' ||
    normalized === '/room07' ||
    normalized === 'a-0007' ||
    normalized === 'a0007' ||
    normalized === '第七保管室'
  );
}

export function checkClaraContradiction(entryId: string, yearInput?: string): boolean {
  if (entryId === '1898-02-04' || entryId === '1898-02-06') {
    return true;
  }
  if (!yearInput) return false;
  const cleaned = yearInput.trim().replace(/\s+/g, '');
  return (
    cleaned === '1898' ||
    cleaned === '1898年' ||
    cleaned.startsWith('1898年2月') ||
    cleaned.includes('1898/02') ||
    cleaned.includes('1898-02')
  );
}

export function checkMartaCipherAnswer(input: string): boolean {
  const normalized = input
    .trim()
    .replace(/[\s　、。,.「」『』]/g, '');
  return normalized === MARTA_CIPHER_SOLUTION;
}

export function checkPlanRoom07(selectedZone: string): boolean {
  return selectedZone === 'room-07-void';
}

export function checkResearchPassword(input: string): boolean {
  return input.trim().toUpperCase() === 'HAPPINESS';
}

export interface ArchiveProgress {
  discoveredDocs: string[];
  solvedPuzzles: {
    room07Found: boolean;
    claraContradiction: boolean;
    martaCipher: boolean;
    planRoom07: boolean;
    researchUnlocked: boolean;
    heleneReflected: boolean;
  };
  heleneInterpretation: string | null;
  visitedRoom07: boolean;
  finalChoice: string | null;
  completedAt: string | null;
}

export const STORAGE_KEY = 'aea_archive_progress_v1';

export function createInitialProgress(): ArchiveProgress {
  return {
    discoveredDocs: [],
    solvedPuzzles: {
      room07Found: false,
      claraContradiction: false,
      martaCipher: false,
      planRoom07: false,
      researchUnlocked: false,
      heleneReflected: false,
    },
    heleneInterpretation: null,
    visitedRoom07: false,
    finalChoice: null,
    completedAt: null,
  };
}

export function markDocDiscovered(progress: ArchiveProgress, docId: string): ArchiveProgress {
  if (progress.discoveredDocs.includes(docId)) {
    return progress;
  }
  return {
    ...progress,
    discoveredDocs: [...progress.discoveredDocs, docId],
  };
}

export function markPuzzleSolved(
  progress: ArchiveProgress,
  key: keyof ArchiveProgress['solvedPuzzles']
): ArchiveProgress {
  if (progress.solvedPuzzles[key]) {
    return progress;
  }
  return {
    ...progress,
    solvedPuzzles: {
      ...progress.solvedPuzzles,
      [key]: true,
    },
  };
}

export function setHeleneInterpretation(
  progress: ArchiveProgress,
  interpretationId: string
): ArchiveProgress {
  return {
    ...progress,
    heleneInterpretation: interpretationId,
    solvedPuzzles: {
      ...progress.solvedPuzzles,
      heleneReflected: true,
    },
  };
}

export function recordFinalChoice(
  progress: ArchiveProgress,
  choiceId: string,
  timestampIso: string
): ArchiveProgress {
  return {
    ...progress,
    visitedRoom07: true,
    finalChoice: choiceId,
    completedAt: timestampIso,
  };
}

export function countSolvedPuzzles(progress: ArchiveProgress): number {
  return Object.values(progress.solvedPuzzles).filter(Boolean).length;
}

export function parseStoredProgress(raw: string | null): ArchiveProgress {
  const base = createInitialProgress();
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw) as Partial<ArchiveProgress>;
    return {
      discoveredDocs: Array.isArray(parsed.discoveredDocs) ? parsed.discoveredDocs : [],
      solvedPuzzles: {
        room07Found: Boolean(parsed.solvedPuzzles?.room07Found),
        claraContradiction: Boolean(parsed.solvedPuzzles?.claraContradiction),
        martaCipher: Boolean(parsed.solvedPuzzles?.martaCipher),
        planRoom07: Boolean(parsed.solvedPuzzles?.planRoom07),
        researchUnlocked: Boolean(parsed.solvedPuzzles?.researchUnlocked),
        heleneReflected: Boolean(parsed.solvedPuzzles?.heleneReflected),
      },
      heleneInterpretation:
        typeof parsed.heleneInterpretation === 'string' ? parsed.heleneInterpretation : null,
      visitedRoom07: Boolean(parsed.visitedRoom07),
      finalChoice: typeof parsed.finalChoice === 'string' ? parsed.finalChoice : null,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : null,
    };
  } catch {
    return base;
  }
}
