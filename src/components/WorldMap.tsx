import React from 'react';
import { ALL_EXERCISES, CHAPTERS } from '../data/curriculum';
import type { PlayerProgress } from '../types';
import { PixelGopher } from './PixelIcons';

interface WorldMapProps {
  progress: PlayerProgress;
  onSelectExercise: (exerciseId: string) => void;
  onOpenSandbox: () => void;
}

ex