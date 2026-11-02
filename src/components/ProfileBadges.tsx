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
      