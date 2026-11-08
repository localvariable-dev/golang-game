import { useCallback, useEffect, useState } from 'react';
import { ExerciseWorkspace } from './components/ExerciseWorkspace';
import { Navbar } from './components/Navbar';
import type { AppView } from './components/Navbar';
import { ProfileBadges } from './components/ProfileBadges';
import { SandboxView } from './components/SandboxView';
import { WorldMap } from './components/WorldMap';
import { ALL_EXERCISES } from './data/curriculum';
import type { PlayerProgress } from './types';

const STORAGE_KEY = 'codedex-go-progress-v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  username: 'Gopher',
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
    const parsed = JSON.parse(raw) as