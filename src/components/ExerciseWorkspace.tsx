import { go } from '@codemirror/lang-go';
import { oneDark } from '@codemirror/theme-one-dark';
import CodeMirror from '@uiw/react-codemirror';
import React, { useCallback, useEffect, useState } from 'react';
import { ALL_EXERCISES, CHAPTERS } from '../data/curriculum';
import { formatGoCode, runGoCode } from '../utils/goRunner';
import type { CheckResult, Exercise, PlayerProgress, RunResult } from '../types';

interface ExerciseWorkspaceProps {
  exercise: Exercise;
  progress: PlayerProgress;
  onSaveCode: (exerciseId: string, code: string) => void;
  onCompleteExercise: (exerciseId: string, xp: number) => void;
  onRecordCompilerError: () => void;
  onSelectExercise: (exerciseId: string) => void;
  onBackToMap: () => void;
}

export const ExerciseWorkspace: React.FC<ExerciseWorkspaceProps> = ({
  exercise,
  progress,
  onSaveCode,
  onCompleteExercise,
  onRecordCompilerError,
  onSelectExercise,
  onBackToMap,
}) => {
  const initialCode = progress.savedCode[exercise.id] ?? exercise.starterCode;
  const [code, setCode] = useState(initialCode);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [checks, setChecks] = useState<CheckResult[] | null>(null);
  const [justPassed, setJustPassed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [mobileTab, setMobileTab] = useState<'brief' | 'code'>('brief');

  const chapter = CHAPTERS.find((c) => c.id === exercise.chapterId);
  const currentIndex = ALL_EXERCISES.findIndex((e) => e.id === exercise.id);
  const prevExercise = currentIndex > 0 ? ALL_EXERCISES[currentIndex - 1] : null;
  const nextExercise =
    currentIndex < ALL_EXERCISES.length - 1 ? ALL_EXERCISES[currentIndex + 1] : null;
  const isCompleted = progress.completedIds.includes(exercise.id);

  const handleCodeChange = (value: string) => {
    setCode(value);
    onSaveCode(exercise.id, value);
  };

  const handleRun = useCallback(async () => {
    if (running) return;
    setRunning(true);
    setJustPassed(false);

    try {
      const data = await runGoCode(code);
      setRunResult(data);

      if (!data.ok) {
        onRecordCompilerError();
        setChecks(
          exercise.instructions.map((label) => ({
            label,
            ok: false,
          }))
        );
      } else {
        const validation = exercise.validate(data.stdout, code);
        setChecks(validation.checks);
        if (validation.passed) {
          setJustPassed(true);
          onCompleteExercise(exercise.id, exercise.xp);
        }
      }
    } catch {
      setRunResult({
        ok: false,
        stdout: '',
        stderr: 'Could not reach the local Go runner server on /api/run.',
        exitCode: 1,
        durationMs: 0,
      });
    } finally {
      setRunning(false);
    }
  }, [code, exercise, onCompleteExercise, onRecordCompilerError, running]);

  // Cmd+Enter / Ctrl+Enter shortcut to run
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        void handleRun();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRun]);

  const handleReset = () => {
    setCode(exercise.starterCode);
    onSaveCode(exercise.id, exercise.starterCode);
    setRunResult(null);
    setChecks(null);
    setJustPassed(false);
  };

  const handleLoadSolution = () => {
    setCode(exercise.solutionCode);
    onSaveCode(exercise.id, exercise.solutionCode);
  };

  const handleFormat = async () => {
    const formatted = await formatGoCode(code);
    if (formatted !== null) {
      setCode(formatted);
      onSaveCode(exercise.id, formatted);
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5 lg:h-[calc(100vh-74px)] lg:flex-row">
      {/* Mobile Pane Switcher */}
      <div className="flex gap-2 rounded-xl border-2 border-[#232F4B] bg-[#141C2E] p-1.5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('brief')}
          className={`flex-1 min-h-[44px] rounded-lg text-xs font-bold transition-colors ${
            mobileTab === 'brief'
              ? 'bg-[#00ADD8] text-[#071018]'
              : 'text-[#CBD5E1] hover:text-white'
          }`}
        >
          Quest Brief ({exercise.number})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('code')}
          className={`flex-1 min-h-[44px] rounded-lg text-xs font-bold transition-colors ${
            mobileTab === 'code'
              ? 'bg-[#00ADD8] text-[#071018]'
              : 'text-[#CBD5E1] hover:text-white'
          }`}
        >
          Code &amp; Run
        </button>
      </div>

      {/* Left Pane: Quest Lore & Instructions */}
      <aside
        className={`rpg-card w-full flex-col justify-between overflow-y-auto rounded-xl p-5 lg:flex lg:w-[44%] ${
          mobileTab === 'brief' ? 'flex' : 'hidden'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232F4B] pb-3">
            <button
              type="button"
              onClick={onBackToMap}
              className="text-xs font-semibold text-[#94A3B8] hover:text-[#00ADD8]"
            >
              &larr; World Map
            </button>
            <div className="flex items-center gap-2">
              {isCompleted && (
                <span className="font-pixel rounded bg-[#34D399]/20 px-2 py-0.5 text-[10px] text-[#34D399]">
                  COMPLETED
                </span>
              )}
              <span className="font-pixel rounded bg-[#FBBF24]/20 px-2 py-0.5 text-[10px] text-[#FBBF24]">
                +{exercise.xp} XP
              </span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-semibold text-[#00ADD8]">
              Chapter {chapter?.number}: {chapter?.title}
            </p>
            <h1 className="font-pixel mt-1 text-xl text-white">
              {exercise.number} {exercise.title}
            </h1>
          </div>

          {/* Lore */}
          <p className="mt-3 rounded-lg border border-[#232F4B] bg-[#0B101B] p-3.5 text-sm italic leading-relaxed text-[#CBD5E1]">
            {exercise.lore}
          </p>

          {/* Concept */}
          <div className="mt-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-pixel text-xs text-[#FBBF24]">Concept</h2>
              {exercise.docUrl && (
                <a
                  href={exercise.docUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#00ADD8] hover:underline"
                >
                  {exercise.docLabel ?? 'Go Docs'} ↗
                </a>
              )}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
              {exercise.concept}
            </p>
            {exercise.codeExample && (
              <pre className="font-mono-code mt-2.5 overflow-x-auto rounded-lg border border-[#232F4B] bg-[#0B101B] p-3 text-xs leading-relaxed text-[#7DD3FC]">
                <code>{exercise.codeExample}</code>
              </pre>
            )}
          </div>

          {/* Instructions / Objectives */}
          <div className="mt-5">
            <h2 className="font-pixel text-xs text-[#34D399]">Mission Objectives</h2>
            <ul className="mt-2 space-y-2">
              {exercise.instructions.map((inst, idx) => {
                const check = checks?.[idx];
                const isOk = check?.ok ?? false;
                return (
                  <li
                    key={inst}
                    className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-sm ${
                      isOk
                        ? 'border-[#34D399]/50 bg-[#0F2421] text-[#D1FAE5]'
                        : 'border-[#232F4B] bg-[#0B101B]/60 text-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`font-pixel mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] ${
                        isOk
                          ? 'bg-[#34D399] text-[#071018]'
                          : 'bg-[#1D2842] text-[#94A3B8]'
                      }`}
                    >
                      {isOk ? 'OK' : idx + 1}
                    </span>
                    <span>{inst}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Hint & Solution Controls */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="min-h-[38px] rounded-lg border border-[#232F4B] bg-[#0B101B] px-3 py-1.5 text-xs font-semibold text-[#CBD5E1] hover:border-[#FBBF24]"
            >
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            <button
              type="button"
              onClick={handleLoadSolution}
              className="min-h-[38px] rounded-lg border border-[#232F4B] bg-[#0B101B] px-3 py-1.5 text-xs font-semibold text-[#94A3B8] hover:border-[#00ADD8] hover:text-white"
            >
              Load Solution
            </button>
          </div>

          {showHint && (
            <div className="mt-3 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/10 p-3 text-xs leading-relaxed text-[#FDE68A]">
              <strong className="font-pixel mr-1.5">Hint:</strong>
              {exercise.hint}
            </div>
          )}
        </div>

        {/* Bottom Prev/Next Navigation */}
        <div className="mt-6 flex items-center justify-between border-t border-[#232F4B] pt-4">
          <button
            type="button"
            disabled={!prevExercise}
            onClick={() => prevExercise && onSelectExercise(prevExercise.id)}
            className="min-h-[40px] rounded-lg border border-[#232F4B] bg-[#0B101B] px-3.5 py-2 text-xs font-semibold text-[#CBD5E1] hover:border-[#00ADD8] disabled:opacity-40"
          >
            &larr; Prev
          </button>
          <span className="font-pixel text-xs text-[#94A3B8]">
            {currentIndex + 1} / {ALL_EXERCISES.length}
          </span>
          <button
            type="button"
            disabled={!nextExercise}
            onClick={() => nextExercise && onSelectExercise(nextExercise.id)}
            className="min-h-[40px] rounded-lg border border-[#232F4B] bg-[#0B101B] px-3.5 py-2 text-xs font-semibold text-[#CBD5E1] hover:border-[#00ADD8] disabled:opacity-40"
          >
            Next &rarr;
          </button>
        </div>
      </aside>

      {/* Right Pane: Code Editor + Terminal */}
      <section
        className={`w-full flex-col gap-4 lg:flex lg:w-[56%] ${
          mobileTab === 'code' ? 'flex' : 'hidden'
        }`}
      >
        {/* Editor Card */}
        <div className="rpg-card flex flex-1 flex-col overflow-hidden rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#232F4B] bg-[#0B101B] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="font-mono-code rounded bg-[#141C2E] px-2.5 py-1 text-xs font-semibold text-[#00ADD8]">
                main.go
              </span>
              <span className="hidden text-xs text-[#64748B] sm:inline">
                Cmd/Ctrl + Enter to run
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleFormat()}
                className="min-h-[36px] rounded-md border border-[#232F4B] px-3 py-1 text-xs font-semibold text-[#CBD5E1] hover:border-[#00ADD8] hover:text-white"
                title="Format with gofmt"
              >
                gofmt
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[36px] rounded-md border border-[#232F4B] px-3 py-1 text-xs font-semibold text-[#94A3B8] hover:text-white"
              >
                Reset
              </button>
              <button
                type="button"
                disabled={running}
                onClick={() => void handleRun()}
                className="rpg-btn min-h-[36px] rounded-md bg-[#00ADD8] px-4 py-1 text-xs font-bold text-[#071018] hover:bg-[#22C1EA] disabled:opacity-60"
              >
                {running ? 'Running...' : 'Run Code'}
              </button>
            </div>
          </div>

          <div className="h-[260px] overflow-auto bg-[#282c34] sm:h-[320px] lg:h-auto lg:min-h-[260px] lg:flex-1">
            <CodeMirror
              value={code}
              height="100%"
              theme={oneDark}
              extensions={[go()]}
              onChange={handleCodeChange}
              basicSetup={{
                lineNumbers: true,
                highlightActiveLineGutter: true,
                foldGutter: false,
                autocompletion: true,
              }}
              className="h-full text-sm"
            />
          </div>
        </div>

        {/* Terminal Output Card */}
        <div className="rpg-card flex h-48 flex-col overflow-hidden rounded-xl sm:h-56">
          <div className="flex items-center justify-between border-b border-[#232F4B] bg-[#0B101B] px-4 py-2">
            <span className="font-pixel text-xs text-[#94A3B8]">Terminal Output</span>
            {runResult && (
              <span className="font-mono-code text-xs text-[#94A3B8]">
                {runResult.ok ? 'Exit 0' : `Exit ${runResult.exitCode}`} ·{' '}
                {runResult.durationMs}ms
              </span>
            )}
          </div>

          <div className="font-mono-code flex-1 overflow-y-auto bg-[#070A12] p-4 text-xs leading-relaxed">
            {running ? (
              <p className="text-[#FBBF24]">Compiling and running main.go...</p>
            ) : !runResult ? (
              <p className="text-[#64748B]">
                Click Run Code or press Cmd/Ctrl + Enter to execute your Go program.
              </p>
            ) : (
              <div className="space-y-3">
                {justPassed && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#34D399]/60 bg-[#0F2421] px-3 py-2 text-[#34D399]">
                    <span className="font-pixel text-xs">
                      Quest Complete! +{exercise.xp} XP
                    </span>
                    {nextExercise && (
                      <button
                        type="button"
                        onClick={() => onSelectExercise(nextExercise.id)}
                        className="rounded bg-[#34D399] px-2.5 py-1 font-sans text-xs font-bold text-[#071018]"
                      >
                        Next: {nextExercise.title} &rarr;
                      </button>
                    )}
                  </div>
                )}

                {runResult.stdout && (
                  <pre className="whitespace-pre-wrap text-[#F1F5F9]">
                    {runResult.stdout}
                  </pre>
                )}

                {runResult.stderr && (
                  <pre className="whitespace-pre-wrap text-[#FB7185]">
                    {runResult.stderr}
                  </pre>
                )}

                {runResult.ok && !runResult.stdout && !runResult.stderr && (
                  <p className="text-[#94A3B8]">(Program exited with no output)</p>
                )}

                {runResult.ok && !justPassed && checks && (
                  <div className="rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/10 p-2.5 text-[#FDE68A]">
                    Compiled cleanly! Next unmet objective:{' '}
                    <strong>{checks.find((c) => !c.ok)?.label ?? 'Check requirements'}</strong>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
