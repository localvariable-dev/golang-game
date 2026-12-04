import React, { useState } from 'react';
import { ALL_EXERCISES, BADGES, getLevelInfo } from '../data/curriculum';
import type { PlayerProgress } from '../types';
import { BadgePixelIcon, PixelGopher } from './PixelIcons';

interface ProfileBadgesProps {
  progress: PlayerProgress;
  onUpdateUsername: (name: string) => void;
  onResetProgress: () => void;
}

export const ProfileBadges: React.FC<ProfileBadgesProps> = ({
  progress,
  onUpdateUsername,
  onResetProgress,
}) => {
  const [nameInput, setNameInput] = useState(progress.username);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const { level, rank, currentLevelXp, nextLevelXp, percent } = getLevelInfo(progress.xp);
  const unlockedCount = BADGES.filter((b) => b.isUnlocked(progress)).length;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onUpdateUsername(trimmed);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Player Card */}
      <section className="rpg-card rounded-xl p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-[#00ADD8]/50 bg-[#0B101B] sm:h-20 sm:w-20">
              <PixelGopher className="h-12 w-12 sm:h-14 sm:w-14" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-pixel truncate text-lg text-white sm:text-2xl">
                  {progress.username}
                </h1>
                <span className="font-pixel shrink-0 rounded bg-[#FBBF24]/20 px-2 py-0.5 text-xs text-[#FBBF24]">
                  Lv.{level} {rank}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#94A3B8] sm:text-sm">
                {progress.completedIds.length} of {ALL_EXERCISES.length} Go quests completed
                {' · '}
                {progress.xp} Total XP
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-2.5 min-w-0 flex-1 max-w-[192px] overflow-hidden rounded-full bg-[#0B101B]">
                  <div
                    className="h-full bg-[#FBBF24] transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="font-pixel shrink-0 text-xs text-[#CBD5E1]">
                  {currentLevelXp}/{nextLevelXp} XP
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveName} className="flex w-full flex-col gap-2 sm:w-auto sm:items-end">
            <label htmlFor="adventurer-name" className="text-xs font-semibold text-[#94A3B8]">
              Adventurer Name
            </label>
            <div className="flex w-full gap-2 sm:w-auto">
              <input
                id="adventurer-name"
                type="text"
                maxLength={24}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="min-h-[44px] min-w-0 flex-1 rounded-lg border-2 border-[#232F4B] bg-[#0B101B] px-3 py-1.5 text-sm text-white focus:border-[#00ADD8] focus:outline-none sm:w-44 sm:flex-initial"
              />
              <button
                type="submit"
                className="rpg-btn min-h-[44px] shrink-0 rounded-lg bg-[#00ADD8] px-4 py-1.5 text-xs font-bold text-[#071018] hover:bg-[#22C1EA]"
              >
                {savedNotice ? 'Saved' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Badges Vault */}
      <section className="mt-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-pixel text-lg text-white">Achievement Badges</h2>
          <span className="font-pixel text-xs text-[#FBBF24]">
            {unlockedCount}/{BADGES.length} Unlocked
          </span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map((badge) => {
            const unlocked = badge.isUnlocked(progress);
            return (
              <div
                key={badge.id}
                className={`rpg-card flex flex-col items-start rounded-xl p-4 transition-opacity ${
                  unlocked ? 'border-[#FBBF24]/50' : 'opacity-65'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#232F4B] bg-[#0B101B]">
                    <BadgePixelIcon
                      icon={badge.icon}
                      unlocked={unlocked}
                      color={badge.color}
                    />
                  </div>
                  <span
                    className={`font-pixel rounded px-2 py-0.5 text-[10px] ${
                      unlocked
                        ? 'bg-[#34D399]/20 text-[#34D399]'
                        : 'bg-[#1D2842] text-[#94A3B8]'
                    }`}
                  >
                    {unlocked ? 'UNLOCKED' : 'LOCKED'}
                  </span>
                </div>
                <h3 className="font-pixel mt-3 text-sm text-white">{badge.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Progress */}
      <section className="mt-10 flex items-center justify-between rounded-xl border border-[#232F4B] bg-[#141C2E]/60 p-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Reset Quest Progress</h3>
          <p className="text-xs text-[#94A3B8]">
            Clears your XP, completed quests, and saved code from this browser.
          </p>
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[40px] rounded-lg border border-[#FB7185]/40 px-3.5 py-2 text-xs font-semibold text-[#FB7185] hover:bg-[#FB7185]/10"
          >
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="min-h-[40px] rounded-lg bg-[#FB7185] px-3.5 py-2 text-xs font-bold text-[#0B101B]"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[40px] rounded-lg border border-[#232F4B] px-3 py-2 text-xs text-[#CBD5E1]"
            >
              Cancel
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
