import React, { useState } from 'react';
import { ALL_EXERCISES, BADGES, getLevelInfo } from '../data/curriculum';
import type { PlayerProgress } from '../types';
import { BadgePixelIcon, PixelGopher } from './PixelIcons';

interface ProfileBadgesProps {
  progress: PlayerProgress;
  onUpdateUsername: (name: string) => void;
  onResetProgress: () => void;
}

export const ProfileBadges: React.FC<P