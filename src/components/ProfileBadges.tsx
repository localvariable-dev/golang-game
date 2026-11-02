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
  const unlockedCount = BADGES.filter((b) =