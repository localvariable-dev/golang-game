export type RankTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface CheckResult {
  label: string;
  ok: boolean;
}

export interface Exercise {
  id: string;
  chapterId: string;
  number: string;
  title: string;
  xp: number;
  isBoss?: boolean;
  lore: string;
  concept: string;
  codeExample?: string;
  instructions: string[];
  starterCode: string;
  solutionCode: string;
  hint: string;
  docUrl?: string;
  docLabel?: string;
  validate: (stdout: string, code: string) => {
    passed: boolean;
    checks: CheckResult[];
  };
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  regionName: string;
  subtitle: string;
  accentColor: string;
  track: 'foundations' | 'idiomatic' | 'web';
  difficulty: 'Beginner' | 'Intermediate' | 'Web Dev';
  exercises: Exercise[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: 'gopher' | 'emerald' | 'shield' | 'anvil' | 'wand' | 'bolt' | 'bug' | 'crown' | 'scroll' | 'layers' | 'prism' | 'globe' | 'filter' | 'server';
  color: string;
  isUnlocked: (progress: PlayerProgress) => boolean;
}

export interface PlayerProgress {
  username: string;
  hasOnboarded: boolean;
  xp: number;
  completedIds: string[];
  savedCode: Record<string, string>;
  compilerErrorsSeen: number;
  lastActiveExerciseId: string;
}

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  exitCode: number;
  durationMs: number;
  timedOut?: boolean;
}
