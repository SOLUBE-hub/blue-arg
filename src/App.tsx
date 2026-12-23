import { useCallback, useEffect, useState } from 'react';
import { ArchiveShell } from './components/ArchiveShell';
import {
  AboutPage,
  ArchiveCatalogPage,
  HistoryPage,
  HomePage,
  NewsPage,
  NotFoundPage,
} from './components/ArchivePages';
import {
  BuildingRecordPage,
  ClaraDiaryPage,
  FloorPlanPage,
  MartaLettersPage,
  MedicalReportPage,
  OwnerRecordPage,
} from './components/DocumentPages';
import {
  HiddenRoom07LookupPage,
  ResearchGatePage,
  SeventhDoorPage,
  VisitorEndingPage,
} from './components/RestrictedPages';
import {
  ArchiveProgress,
  ArchiveRoute,
  STORAGE_KEY,
  createInitialProgress,
  markDocDiscovered,
  markPuzzleSolved,
  normalizeRoute,
  parseStoredProgress,
  recordFinalChoice,
  setHeleneInterpretation,
} from './lib/archiveLogic';

function getInitialRoute(): ArchiveRoute {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash && window.location.hash !== '#') {
    return normalizeRoute(window.location.hash);
  }
  const params = new URLSearchParams(window.location.search);
  const queryRoute = params.get('route');
  if (queryRoute) {
    return normalizeRoute(queryRoute);
  }
  if (window.location.pathname && window.location.pathname !== '/') {
    return normalizeRoute(window.location.pathname);
  }
  return '/';
}

function loadProgress(): ArchiveProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    return parseStoredProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [route, setRoute] = useState<ArchiveRoute>(getInitialRoute);
  const [progress, setProgress] = useState<ArchiveProgress>(loadProgress);

  const persistProgress = useCallback((next: ArchiveProgress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, []);

  const navigate = useCallback((target: ArchiveRoute | string) => {
    const resolved = normalizeRoute(target);
    setRoute(resolved);
    if (typeof window !== 'undefined') {
      const targetHash = `#${resolved}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = normalizeRoute(window.location.hash || '/');
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Automatically record discovered documents and hidden vault visits
  useEffect(() => {
    setProgress((prev) => {
      let next = prev;
      if (route === '/documents/building') next = markDocDiscovered(next, 'A-0001');
      if (route === '/documents/owner') next = markDocDiscovered(next, 'A-0002');
      if (route === '/documents/clara') next = markDocDiscovered(next, 'A-0003');
      if (route === '/documents/marta') next = markDocDiscovered(next, 'A-0004');
      if (route === '/documents/medical') next = markDocDiscovered(next, 'A-0005');
      if (route === '/documents/plan') next = markDocDiscovered(next, 'A-0006');
      if (route === '/archive/room07') {
        next = markDocDiscovered(next, 'A-0007');
        next = markPuzzleSolved(next, 'room07Found');
      }
      if (route === '/room-07' && !next.visitedRoom07) {
        next = { ...next, visitedRoom07: true };
      }
      if (next !== prev) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, [route]);

  const handleSolvePuzzle = useCallback(
    (key: keyof ArchiveProgress['solvedPuzzles']) => {
      persistProgress(markPuzzleSolved(progress, key));
    },
    [progress, persistProgress]
  );

  const handleSelectInterpretation = useCallback(
    (interpretationId: string) => {
      persistProgress(setHeleneInterpretation(progress, interpretationId));
    },
    [progress, persistProgress]
  );

  const handleChooseFinal = useCallback(
    (choiceId: string) => {
      persistProgress(recordFinalChoice(progress, choiceId, new Date().toISOString()));
    },
    [progress, persistProgress]
  );

  const handleResetProgress = useCallback(() => {
    const fresh = createInitialProgress();
    persistProgress(fresh);
  }, [persistProgress]);

  const isVaultTheme = route === '/room-07' || route === '/visitor';

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
        return <AboutPage />;
      case '/history':
        return <HistoryPage onNavigate={navigate} />;
      case '/archive':
        return <ArchiveCatalogPage onNavigate={navigate} progress={progress} />;
      case '/news':
        return <NewsPage onNavigate={navigate} />;
      case '/documents/building':
        return <BuildingRecordPage onNavigate={navigate} />;
      case '/documents/owner':
        return <OwnerRecordPage onNavigate={navigate} />;
      case '/documents/clara':
        return (
          <ClaraDiaryPage
            onNavigate={navigate}
            solved={progress.solvedPuzzles.claraContradiction}
            onSolved={() => handleSolvePuzzle('claraContradiction')}
          />
        );
      case '/documents/marta':
        return (
          <MartaLettersPage
            onNavigate={navigate}
            solved={progress.solvedPuzzles.martaCipher}
            onSolved={() => handleSolvePuzzle('martaCipher')}
          />
        );
      case '/documents/medical':
        return <MedicalReportPage onNavigate={navigate} />;
      case '/documents/plan':
        return (
          <FloorPlanPage
            onNavigate={navigate}
            solved={progress.solvedPuzzles.planRoom07}
            onSolved={() => handleSolvePuzzle('planRoom07')}
          />
        );
      case '/archive/room07':
        return <HiddenRoom07LookupPage onNavigate={navigate} />;
      case '/research':
        return (
          <ResearchGatePage
            unlocked={progress.solvedPuzzles.researchUnlocked}
            onUnlock={() => handleSolvePuzzle('researchUnlocked')}
            onNavigate={navigate}
          />
        );
      case '/room-07':
        return (
          <SeventhDoorPage
            progress={progress}
            onSelectInterpretation={handleSelectInterpretation}
            onNavigate={navigate}
          />
        );
      case '/visitor':
        return (
          <VisitorEndingPage
            progress={progress}
            onChooseFinal={handleChooseFinal}
            onResetProgress={handleResetProgress}
            onNavigate={navigate}
          />
        );
      case '/404':
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <ArchiveShell
      currentRoute={route}
      onNavigate={navigate}
      progress={progress}
      onResetProgress={handleResetProgress}
      isVaultTheme={isVaultTheme}
    >
      {renderPage()}
    </ArchiveShell>
  );
}
