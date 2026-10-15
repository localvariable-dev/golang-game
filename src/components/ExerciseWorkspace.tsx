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
  const initialCode = progress.savedCode[exercise.id] ?? exercise.starterCod