import React from 'react';
import { ALL_EXERCISES, CHAPTERS } from '../data/curriculum';
import type { PlayerProgress } from '../types';
import { PixelGopher } from './PixelIcons';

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
  const completedCount = progress.completedIds.length;
  const totalCount = ALL_EXERCISES.length;
  const overallPercent = Math.round((completedCount / totalCount) * 100);

  const nextIncomplete =
    ALL_EXERCIS