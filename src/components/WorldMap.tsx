import React, { useState } from 'react';
import { ALL_EXERCISES, CHAPTERS } from '../data/curriculum';
import type { Chapter, PlayerProgress } from '../types';
import { PixelGopher } from './PixelIcons';

type TrackFilter = 'all' | Chapter['track'];

interface WorldMapProps {
  progress: PlayerProgress;
  onSelectExercise: (exerciseId: string) => void;
  onOpenSandbox: () => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  progress,
  onSelectExercise,
  onOpenSandbox,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('all');
  const completedCount = progress.completedIds.length;
  const totalCount = ALL_EXERCISES.length;
  const overallPercent = Math.round((completedCount / totalCount) * 100);

  const visibleChapters =
    selectedTrack === 'all'
      ? CHAPTERS
      : CHAPTERS.filter((c) => c.track === selectedTrack);

  const trackTabs: { id: TrackFilter; label: string }[] = [
    { id: 'all', label: `All (${CHAPTERS.length})` },
    { id: 'foundations', label: '1. Foundations (Ch. 1-5)' },
    { id: 'idiomatic', label: '2. Idiomatic Go (Ch. 6-11)' },
    { id: 'web', label: '3. Go Web Dev (Ch. 12-15)' },
  ];

  const nextIncomplete =
    ALL_EXERCISES.find((ex) => !progress.completedIds.includes(ex.id)) ?? ALL_EXERCISES[0];

  const ctaLabel =
    completedCount === 0
      ? 'Start Chapter 1: First Spell'
      : completedCount === totalCount
      ? 'Replay Final Boss'
      : `Continue ${nextIncomplete.number}: ${nextIncomplete.title}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Quest Banner */}
      <section className="rpg-card relative overflow-hidden rounded-xl p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="font-pixel text-xs text-[#00ADD8]">
              The Legend of Go // {CHAPTERS.length} Regions
            </p>
            <h1 className="font-pixel mt-2 text-2xl leading-snug text-white sm:text-3xl">
              Learn Go Through an Interactive RPG
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              Write real Go code in your browser, format with gofmt, compile with the Go
              toolchain, earn XP, and master Effective Go across {CHAPTERS.length} regions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectExercise(nextIncomplete.id)}
                className="rpg-btn min-h-[44px] rounded-lg bg-[#00ADD8] px-5 py-2.5 text-sm font-bold text-[#071018] hover:bg-[#22C1EA]"
              >
                {ctaLabel}
              </button>
              <button
                type="button"
                onClick={onOpenSandbox}
                className="rpg-btn min-h-[44px] rounded-lg border-2 border-[#2D3B5E] bg-[#1A243B] px-4 py-2.5 text-sm font-semibold text-[#E2E8F0] hover:border-[#00ADD8]"
              >
                Open Go Sandbox
              </button>
            </div>
          </div>

          <div className="flex w-full items-center gap-4 rounded-xl border-2 border-[#232F4B] bg-[#0B101B] p-4 md:w-auto md:min-w-[250px]">
            <PixelGopher className="h-16 w-16 shrink-0" />
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-pixel text-xs text-[#FBBF24]">Quest Log</span>
                <span className="font-pixel text-xs text-[#94A3B8]">
                  {completedCount}/{totalCount}
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#141C2E]">
                <div
                  className="h-full bg-[#34D399] transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-[#94A3B8]">
                {progress.xp} XP earned across {CHAPTERS.length} chapters
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Quest Path */}
      <section aria-label="Go Curriculum Regions" className="mt-10 space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-pixel text-lg text-white">World Map</h2>
            <span className="text-sm text-[#94A3B8]">
              Follow the 3 skill tracks from Go basics to production web APIs
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by skill track">
            {trackTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTrack(tab.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedTrack === tab.id
                    ? 'bg-[#00ADD8] text-[#071018]'
                    : 'border border-[#232F4B] bg-[#141C2E] text-[#CBD5E1] hover:border-[#00ADD8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {visibleChapters.map((chapter) => {
            const chapterDone = chapter.exercises.filter((e) =>
              progress.completedIds.includes(e.id)
            ).length;
            const chapterTotal = chapter.exercises.length;
            const isChapterComplete = chapterDone === chapterTotal;

            return (
              <article
                key={chapter.id}
                className="rpg-card rounded-xl p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#232F4B] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-pixel rounded px-2 py-0.5 text-xs text-[#0B101B]"
                        style={{ backgroundColor: chapter.accentColor }}
                      >
                        Ch. {chapter.number}
                      </span>
                      <span className="text-xs font-semibold tracking-wide text-[#94A3B8]">
                        {chapter.regionName}
                      </span>
                      <span className="rounded border border-[#232F4B] bg-[#0B101B] px-2 py-0.5 text-[11px] font-semibold text-[#CBD5E1]">
                        {chapter.difficulty}
                      </span>
                      {isChapterComplete && (
                        <span className="font-pixel text-xs text-[#34D399]">
                          Cleared
                        </span>
                      )}
                    </div>
                    <h3 className="font-pixel mt-2 text-lg text-white">
                      {chapter.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#94A3B8]">{chapter.subtitle}</p>
                  </div>

                  <div className="shrink-0 text-left sm:text-right">
                    <span className="font-pixel text-xs text-[#CBD5E1]">
                      {chapterDone}/{chapterTotal} Quests
                    </span>
                    <div className="mt-1.5 h-2 w-32 overflow-hidden rounded-full bg-[#0B101B]">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${Math.round((chapterDone / chapterTotal) * 100)}%`,
                          backgroundColor: chapter.accentColor,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quest Nodes */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {chapter.exercises.map((exercise) => {
                    const isDone = progress.completedIds.includes(exercise.id);
                    const isCurrent = nextIncomplete.id === exercise.id && !isDone;

                    return (
                      <button
                        key={exercise.id}
                        type="button"
                        onClick={() => onSelectExercise(exercise.id)}
                        className={`group flex min-h-[60px] w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-lg border-2 px-3.5 py-3 text-left transition-colors sm:px-4 ${
                          isDone
                            ? 'border-[#34D399]/50 bg-[#0F2421] hover:border-[#34D399]'
                            : isCurrent
                            ? 'border-[#00ADD8] bg-[#102436] hover:bg-[#132C42]'
                            : 'border-[#232F4B] bg-[#0B101B] hover:border-[#3B4E7A]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-pixel flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs ${
                              isDone
                                ? 'bg-[#34D399] text-[#071018]'
                                : isCurrent
                                ? 'bg-[#00ADD8] text-[#071018]'
                                : 'bg-[#1D2842] text-[#CBD5E1]'
                            }`}
                          >
                            {isDone ? 'OK' : exercise.number}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-semibold text-white group-hover:text-[#67E8F9]">
                                {exercise.title}
                              </span>
                              {exercise.isBoss && (
                                <span className="font-pixel shrink-0 rounded bg-[#FBBF24]/20 px-1.5 py-0.5 text-[10px] text-[#FBBF24]">
                                  BOSS
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-[#94A3B8]">
                              {isDone
                                ? 'Completed'
                                : isCurrent
                                ? 'Next recommended quest'
                                : 'Available'}
                            </span>
                          </div>
                        </div>

                        <span className="font-pixel shrink-0 text-xs text-[#FBBF24]">
                          +{exercise.xp} XP
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
