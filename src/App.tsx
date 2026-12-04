import { useCallback, useEffect, useState } from 'react';
import { ExerciseWorkspace } from './components/ExerciseWorkspace';
import { Navbar } from './components/Navbar';
import type { AppView } from './components/Navbar';
import { ProfileBadges } from './components/ProfileBadges';
import { SandboxView } from './components/SandboxView';
import { WelcomeModal } from './components/WelcomeModal';
import { WorldMap } from './components/WorldMap';
import { ALL_EXERCISES } from './data/curriculum';
import type { PlayerProgress } from './types';

const STORAGE_KEY = 'code-wild-go-progress-v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  username: 'Gopher',
  hasOnboarded: false,
  xp: 0,
  completedIds: [],
  savedCode: {},
  compilerErrorsSeen: 0,
  lastActiveExerciseId: ALL_EXERCISES[0].id,
};

function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      savedCode:
        parsed.savedCode && typeof parsed.savedCode === 'object' ? parsed.savedCode : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function App() {
  const [progress, setProgress] = useState<PlayerProgress>(loadProgress);
  const [activeView, setActiveView] = useState<AppView>('map');
  const [activeExerciseId, setActiveExerciseId] = useState<string>(
    () => loadProgress().lastActiveExerciseId || ALL_EXERCISES[0].id
  );
  const [compilerOk, setCompilerOk] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setCompilerOk(Boolean(data?.ok)))
      .catch(() => setCompilerOk(false));
  }, []);

  const handleSelectExercise = useCallback((exerciseId: string) => {
    setActiveExerciseId(exerciseId);
    setProgress((prev) => ({ ...prev, lastActiveExerciseId: exerciseId }));
    setActiveView('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSaveCode = useCallback((exerciseId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCode: { ...prev.savedCode, [exerciseId]: code },
    }));
  }, []);

  const handleCompleteExercise = useCallback((exerciseId: string, xp: number) => {
    setProgress((prev) => {
      if (prev.completedIds.includes(exerciseId)) {
        return prev;
      }
      return {
        ...prev,
        xp: prev.xp + xp,
        completedIds: [...prev.completedIds, exerciseId],
      };
    });
  }, []);

  const handleRecordCompilerError = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      compilerErrorsSeen: prev.compilerErrorsSeen + 1,
    }));
  }, []);

  const handleUpdateUsername = useCallback((username: string) => {
    setProgress((prev) => ({ ...prev, username, hasOnboarded: true }));
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setActiveExerciseId(ALL_EXERCISES[0].id);
  }, []);

  const activeExercise =
    ALL_EXERCISES.find((e) => e.id === activeExerciseId) ?? ALL_EXERCISES[0];

  return (
    <div className="min-h-screen bg-[#0B101B] text-[#F1F5F9]">
      <Navbar
        activeView={activeView}
        onNavigate={setActiveView}
        progress={progress}
        compilerOk={compilerOk}
      />

      {activeView === 'map' && (
        <WorldMap
          progress={progress}
          onSelectExercise={handleSelectExercise}
          onOpenSandbox={() => setActiveView('sandbox')}
        />
      )}

      {activeView === 'learn' && (
        <ExerciseWorkspace
          key={activeExercise.id}
          exercise={activeExercise}
          progress={progress}
          onSaveCode={handleSaveCode}
          onCompleteExercise={handleCompleteExercise}
          onRecordCompilerError={handleRecordCompilerError}
          onSelectExercise={handleSelectExercise}
          onBackToMap={() => setActiveView('map')}
        />
      )}

      {activeView === 'sandbox' && <SandboxView />}

      {activeView === 'profile' && (
        <ProfileBadges
          progress={progress}
          onUpdateUsername={handleUpdateUsername}
          onResetProgress={handleResetProgress}
        />
      )}

      {!progress.hasOnboarded && (
        <WelcomeModal onSubmitName={handleUpdateUsername} />
      )}
    </div>
  );
}

export default App;
