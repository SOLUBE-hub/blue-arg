import { useCallback, useEffect, useState } from 'react';
import { ArchiveShell } from './components/ArchiveShell';
import {
  AboutPage,
  HistoryPage,
  HomePage,
  NewsPage,
  NotFoundPage,
  PeoplePage,
  PreservationPage,
} from './components/CorePages';
import {
  ArchitectureIndexPage,
  ArchiveCatalogPage,
  CorrespondenceIndexPage,
  InventoryPage,
  MedicalIndexPage,
  PhotographsPage,
} from './components/ArchiveIndexPages';
import {
  AlberNotePage,
  ClaraDiaryPage,
  EdwardReportPage,
  HeleneLetterPage,
  MartaLettersPage,
  MedicalReportPage,
  PlanAPage,
  PlanBPage,
  PlanCPage,
} from './components/DocumentPages';
import {
  AccessLogPage,
  ResearchHubPage,
  ResearchObservationsPage,
  ResearchOverviewPage,
  ResearchRestrictedPage,
  ResearchSubjectsPage,
  SeventhDoorPage,
  VisitorEndingPage,
} from './components/ResearchAndEndingPages';
import {
  ArchiveRoute,
  ArchiveStateV3,
  STATE_STORAGE_KEY_V3,
  StageCompletion,
  createInitialStateV3,
  markStageCleared,
  normalizeRoute,
  parseStoredStateV3,
  recordVisit,
  setFinalEndingChoice,
} from './lib/archiveLogic';
import {
  AudioSettings,
  loadAudioSettings,
  playArchivalSound,
  saveAudioSettings,
  stopAmbience,
  syncAmbience,
} from './lib/audioEngine';

function getInitialRoute(): ArchiveRoute {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash && window.location.hash !== '#') {
    return normalizeRoute(window.location.hash);
  }
  const params = new URLSearchParams(window.location.search);
  const queryRoute = params.get('route');
  if (queryRoute) return normalizeRoute(queryRoute);
  if (window.location.pathname && window.location.pathname !== '/') {
    return normalizeRoute(window.location.pathname);
  }
  return '/';
}

function loadInitialState(): ArchiveStateV3 {
  if (typeof window === 'undefined') return createInitialStateV3();
  try {
    return parseStoredStateV3(window.localStorage.getItem(STATE_STORAGE_KEY_V3));
  } catch {
    return createInitialStateV3();
  }
}

export default function App() {
  const [route, setRoute] = useState<ArchiveRoute>(getInitialRoute);
  const [state, setState] = useState<ArchiveStateV3>(loadInitialState);
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(loadAudioSettings);

  const isVaultTheme =
    route === '/room-07' || route === '/visitor' || route === '/access-log';

  const persistState = useCallback((next: ArchiveStateV3) => {
    setState(next);
    try {
      window.localStorage.setItem(STATE_STORAGE_KEY_V3, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }, []);

  const handleUpdateAudio = useCallback((next: AudioSettings) => {
    setAudioSettings(next);
    saveAudioSettings(next);
  }, []);

  // Sync optional low ambience on vault pages only when explicitly opted in
  useEffect(() => {
    syncAmbience(isVaultTheme, audioSettings);
    return () => {
      if (!isVaultTheme) stopAmbience();
    };
  }, [isVaultTheme, audioSettings]);

  const navigate = useCallback(
    (target: ArchiveRoute | string) => {
      const resolved = normalizeRoute(target);
      playArchivalSound('paper', audioSettings);
      setRoute(resolved);
      if (typeof window !== 'undefined') {
        const targetHash = `#${resolved}`;
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [audioSettings]
  );

  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = normalizeRoute(window.location.hash || '/');
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track visited pages, documents, and E01–E12 triggers deterministically
  useEffect(() => {
    setState((prev) => {
      const next = recordVisit(prev, route);
      if (next !== prev) {
        try {
          window.localStorage.setItem(STATE_STORAGE_KEY_V3, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, [route]);

  const handleSolveStage = useCallback(
    (stage: keyof StageCompletion) => {
      playArchivalSound(stage === 's7' ? 'key' : 'typewriter', audioSettings);
      persistState(markStageCleared(state, stage));
    },
    [state, audioSettings, persistState]
  );

  const handleChooseFinal = useCallback(
    (choiceId: string) => {
      playArchivalSound('key', audioSettings);
      persistState(setFinalEndingChoice(state, choiceId, new Date().toISOString()));
    },
    [state, audioSettings, persistState]
  );

  const handleResetState = useCallback(() => {
    persistState(createInitialStateV3());
  }, [persistState]);

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={navigate} state={state} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/history':
        return <HistoryPage onNavigate={navigate} />;
      case '/people':
        return <PeoplePage onNavigate={navigate} />;
      case '/preservation':
        return <PreservationPage onNavigate={navigate} />;
      case '/news':
        return <NewsPage onNavigate={navigate} state={state} />;
      case '/archive':
        return <ArchiveCatalogPage onNavigate={navigate} state={state} />;
      case '/archive/photographs':
        return <PhotographsPage onNavigate={navigate} state={state} />;
      case '/archive/correspondence':
        return <CorrespondenceIndexPage onNavigate={navigate} state={state} />;
      case '/archive/architecture':
        return <ArchitectureIndexPage onNavigate={navigate} state={state} />;
      case '/archive/medical':
        return <MedicalIndexPage onNavigate={navigate} state={state} />;
      case '/archive/inventory':
        return (
          <InventoryPage
            onNavigate={navigate}
            state={state}
            onSolveStage1={() => handleSolveStage('s1')}
          />
        );
      case '/documents/clara':
        return (
          <ClaraDiaryPage
            onNavigate={navigate}
            state={state}
            onSolveStage2={() => handleSolveStage('s2')}
          />
        );
      case '/documents/marta':
        return (
          <MartaLettersPage
            onNavigate={navigate}
            state={state}
            onSolveStage3={() => handleSolveStage('s3')}
          />
        );
      case '/documents/medical-report':
        return <MedicalReportPage onNavigate={navigate} />;
      case '/documents/plan-a':
        return <PlanAPage onNavigate={navigate} />;
      case '/documents/plan-b':
        return <PlanBPage onNavigate={navigate} />;
      case '/documents/plan-c':
        return (
          <PlanCPage
            onNavigate={navigate}
            state={state}
            onSolveStage4={() => handleSolveStage('s4')}
          />
        );
      case '/documents/alber-note':
        return <AlberNotePage onNavigate={navigate} />;
      case '/documents/edward-report':
        return <EdwardReportPage onNavigate={navigate} state={state} />;
      case '/documents/helene-letter':
        return <HeleneLetterPage onNavigate={navigate} />;
      case '/research':
        return <ResearchHubPage onNavigate={navigate} state={state} />;
      case '/research/overview':
        return <ResearchOverviewPage onNavigate={navigate} />;
      case '/research/subjects':
        return (
          <ResearchSubjectsPage
            onNavigate={navigate}
            state={state}
            onSolveStage5={() => handleSolveStage('s5')}
          />
        );
      case '/research/observations':
        return <ResearchObservationsPage onNavigate={navigate} />;
      case '/research/restricted':
        return (
          <ResearchRestrictedPage
            onNavigate={navigate}
            state={state}
            onSolveStage6={() => handleSolveStage('s6')}
            onSolveStage7={() => handleSolveStage('s7')}
          />
        );
      case '/access-log':
        return <AccessLogPage onNavigate={navigate} state={state} />;
      case '/room-07':
        return <SeventhDoorPage onNavigate={navigate} />;
      case '/visitor':
        return (
          <VisitorEndingPage
            state={state}
            onChooseFinal={handleChooseFinal}
            onResetState={handleResetState}
            onNavigate={navigate}
          />
        );
      case '/404':
      default:
        return <NotFoundPage onNavigate={navigate} state={state} />;
    }
  };

  return (
    <ArchiveShell
      currentRoute={route}
      onNavigate={navigate}
      state={state}
      onResetState={handleResetState}
      audioSettings={audioSettings}
      onUpdateAudio={handleUpdateAudio}
      isVaultTheme={isVaultTheme}
    >
      {renderPage()}
    </ArchiveShell>
  );
}
